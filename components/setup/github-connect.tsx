"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { GitBranch, Check, Plus, Lock, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { GitHubMark } from "@/components/brand-marks";
import { StepNum } from "@/components/setup/step-num";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { REPOS } from "@/lib/mock/setup";
import { IMPORTABLE_REPOS } from "@/lib/mock/github";

type RepoState = "idle" | "connecting" | "connected";
type Slot = { role: string; suggested: string; platform: string; branch: string };

function RepoSlot({ role, suggested, platform, branch, initialState = "idle" }: Slot & { initialState?: RepoState }) {
  const [state, setState] = useState<RepoState>(initialState);
  const connect = () => {
    setState("connecting");
    window.setTimeout(() => {
      setState("connected");
      toast.success("Repository linked", `${suggested} is now connected.`);
    }, 1200);
  };
  const connected = state === "connected";

  return (
    <div className={cn("rounded-lg border p-3.5 transition-colors", connected ? "border-ok/30 bg-ok/4" : "border-border bg-muted/40")}>
      <div className="flex items-center gap-3">
        <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", connected ? "bg-ok/12 text-ok" : "bg-card text-foreground")}>
          <GitHubMark size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[0.78125rem] font-semibold">{role}</span>
            <Badge tone="outline">{platform}</Badge>
          </div>
          <div className="mt-0.5 flex items-center gap-2 font-mono text-[0.71875rem] text-muted-foreground">
            <span className={connected ? "text-foreground/80" : ""}>{suggested}</span>
            {connected && (
              <span className="flex items-center gap-1">
                <GitBranch size={11} /> {branch}
              </span>
            )}
          </div>
        </div>
        {connected ? (
          <Badge tone="ok" dot>
            linked
          </Badge>
        ) : (
          <Button size="sm" variant={state === "connecting" ? "secondary" : "default"} onClick={connect} disabled={state === "connecting"}>
            {state === "connecting" ? (
              <>
                <Spinner size={14} /> Connecting
              </>
            ) : (
              <>
                <GitHubMark size={13} /> Connect
              </>
            )}
          </Button>
        )}
      </div>
      {connected && (
        <div className="mt-3 flex items-center gap-2 border-t border-border pt-2.5 text-[0.71875rem] text-muted-foreground">
          <Check size={13} className="text-ok" /> Stack traces from this service now link straight to the source line.
        </div>
      )}
    </div>
  );
}

function AddRepoDialog({ open, onOpenChange, taken, onAdd }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  taken: string[];
  onAdd: (slot: Slot) => void;
}) {
  const available = IMPORTABLE_REPOS.filter((r) => !taken.includes(r.full));

  const add = (full: string, language: string) => {
    const name = full.split("/")[1] ?? full;
    onAdd({ role: name, suggested: full, platform: language, branch: "main" });
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-90 bg-black/55 backdrop-blur-[2px] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-100 flex max-h-[calc(100vh-4rem)] w-[calc(100vw-2rem)] max-w-115 -translate-x-1/2 -translate-y-1/2 flex-col rounded-xl border border-border bg-popover shadow-2xl outline-none transition-[transform,opacity] duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          <div className="flex items-start justify-between gap-4 p-5 pb-3">
            <div>
              <Dialog.Title className="text-[0.9375rem] font-semibold">Add a repository</Dialog.Title>
              <Dialog.Description className="mt-0.5 text-[0.8125rem] text-muted-foreground">
                Link another repo so its stack traces map to source.
              </Dialog.Description>
            </div>
            <Dialog.Close className="ring-focus -mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
              <X size={16} />
            </Dialog.Close>
          </div>

          <div className="flex-1 space-y-1.5 overflow-y-auto px-5 pb-5">
            {available.map((r) => (
              <button
                key={r.full}
                onClick={() => add(r.full, r.language)}
                className="flex w-full items-center gap-3 rounded-lg border border-border p-2.5 text-left transition-colors hover:bg-accent"
              >
                <GitHubMark size={16} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate font-mono text-[0.78125rem] font-medium">{r.full}</span>
                    {r.private && <Lock size={11} className="shrink-0 text-muted-foreground" />}
                  </div>
                  <div className="text-[0.6875rem] text-muted-foreground">
                    {r.language} · pushed {r.pushedAgo}
                  </div>
                </div>
                <Plus size={15} className="text-muted-foreground" />
              </button>
            ))}
            {available.length === 0 && (
              <div className="py-8 text-center text-[0.8125rem] text-muted-foreground">All available repositories are already linked.</div>
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function GithubConnect() {
  const [repos, setRepos] = useState<Slot[]>(REPOS);
  const [addOpen, setAddOpen] = useState(false);

  const addRepo = (slot: Slot) => {
    setRepos((xs) => [...xs, slot]);
    toast.success("Repository linked", `${slot.suggested} is now connected.`);
  };

  return (
    <Card className="p-5">
      <div className="flex items-center gap-3">
        <StepNum n={4} />
        <div className="text-sm font-semibold">Connect your source code</div>
        <Badge tone="muted" className="ml-auto">
          Recommended
        </Badge>
      </div>
      <div className="mt-4 pl-9">
        <p className="mb-3.5 text-[0.78125rem] text-muted-foreground">
          Link your GitHub repositories so Obsly can map every error to the exact file, commit and pull request — for both
          your frontend and backend.
        </p>
        <div className="space-y-2.5">
          {repos.map((r) => (
            <RepoSlot key={r.suggested} {...r} initialState={REPOS.includes(r) ? "idle" : "connected"} />
          ))}
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="mt-3 flex items-center gap-1.5 text-[0.75rem] font-medium text-primary hover:underline"
        >
          <Plus size={13} /> Add another repository
        </button>
      </div>

      <AddRepoDialog open={addOpen} onOpenChange={setAddOpen} taken={repos.map((r) => r.suggested)} onAdd={addRepo} />
    </Card>
  );
}
