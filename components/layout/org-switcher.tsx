"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronsUpDown, Plus, Check, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { toast } from "@/components/ui/toast";
import { ORGS, type Org } from "@/lib/mock/orgs";

// the org initial on a cobalt square
function OrgMark({ initial }: { initial: string }) {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
      {initial}
    </span>
  );
}

const countOf = (projects: number) => `${projects} ${projects === 1 ? "project" : "projects"}`;

export function OrgSwitcher() {
  const [orgs, setOrgs] = useState<Org[]>(ORGS);
  const [orgId, setOrgId] = useState(ORGS[0].id);
  const [createOpen, setCreateOpen] = useState(false);
  const [name, setName] = useState("");
  const current = orgs.find((o) => o.id === orgId) ?? orgs[0];

  const createOrg = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const id = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "org";
    const org: Org = { id, name: trimmed, plan: "Free", projects: 0, initial: trimmed[0].toUpperCase() };
    setOrgs((xs) => [...xs, org]);
    setOrgId(id);
    setName("");
    setCreateOpen(false);
    toast.success("Organization created", `${trimmed} is ready, and you are in it now.`);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger className="ring-focus flex w-full items-center gap-2.5 rounded-xl border border-border bg-background p-2 pr-3 text-left transition-colors hover:border-foreground/25 aria-expanded:border-foreground/25">
          <OrgMark initial={current.initial} />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">{current.name}</div>
            <div className="truncate text-xs text-muted-foreground">
              {current.plan} plan, {countOf(current.projects)}
            </div>
          </div>
          <ChevronsUpDown size={14} className="shrink-0 text-muted-foreground" />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="start" className="w-58">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Organizations</DropdownMenuLabel>
            {orgs.map((org) => (
              <DropdownMenuItem key={org.id} onClick={() => setOrgId(org.id)}>
                <OrgMark initial={org.initial} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{org.name}</div>
                  <div className="truncate text-xs text-muted-foreground">
                    {org.plan} plan, {countOf(org.projects)}
                  </div>
                </div>
                {org.id === orgId && <Check size={16} className="text-primary" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setCreateOpen(true)}>
            <span className="flex size-8 items-center justify-center rounded-lg border border-dashed border-border text-muted-foreground">
              <Plus size={14} />
            </span>
            New organization
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog.Root open={createOpen} onOpenChange={setCreateOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-90 bg-black/55 backdrop-blur-[2px] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <Dialog.Popup className="fixed left-1/2 top-1/2 z-100 w-[calc(100vw-2rem)] max-w-100 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-popover p-5 shadow-2xl outline-none transition-[transform,opacity] duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Dialog.Title className="text-lg font-semibold tracking-tight">New organization</Dialog.Title>
                <Dialog.Description className="mt-0.5 text-sm text-muted-foreground">
                  Organizations keep projects, members and billing separate.
                </Dialog.Description>
              </div>
              <Dialog.Close aria-label="Close" className="ring-focus -mr-1 -mt-1 flex size-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                <X size={16} />
              </Dialog.Close>
            </div>
            <div className="mt-4">
              <InputField
                label="Organization name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Acme Inc"
                autoFocus
                onKeyDown={(e) => e.key === "Enter" && createOrg()}
              />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <Button variant="secondary" size="lg" onClick={() => setCreateOpen(false)}>
                Cancel
              </Button>
              <Button size="lg" disabled={!name.trim()} onClick={createOrg}>
                Create organization
              </Button>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
