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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { toast } from "@/components/ui/toast";
import { ORGS, type Org } from "@/lib/mock/orgs";

// avatar with the org initial on the brand gradient
function OrgMark({ initial }: { initial: string }) {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-linear-to-br from-primary to-purple-500 text-[0.75rem] font-bold text-white">
      {initial}
    </span>
  );
}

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
    toast.success("Organization created", `${trimmed} is ready — you're now switched to it.`);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger className="ring-focus flex w-full items-center gap-2.5 rounded-lg border border-border bg-card px-2.5 py-2 text-left transition-colors hover:bg-accent aria-expanded:border-primary/40 aria-expanded:bg-accent">
          <OrgMark initial={current.initial} />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[0.78125rem] font-semibold">{current.name}</div>
            <div className="truncate text-[0.65625rem] text-muted-foreground">
              {current.plan} · {current.projects} projects
            </div>
          </div>
          <ChevronsUpDown size={14} className="shrink-0 text-muted-foreground" />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="start" className="w-54">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Organizations</DropdownMenuLabel>
            {orgs.map((org) => (
              <DropdownMenuItem key={org.id} onClick={() => setOrgId(org.id)}>
                <OrgMark initial={org.initial} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[0.78125rem] font-medium">{org.name}</div>
                  <div className="truncate text-[0.65625rem] text-muted-foreground">{org.plan}</div>
                </div>
                {org.id === orgId ? (
                  <Check size={15} className="text-primary" />
                ) : (
                  <Badge tone="muted" className="text-[0.625rem]">
                    {org.projects}
                  </Badge>
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-foreground/85" onClick={() => setCreateOpen(true)}>
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-dashed border-border text-muted-foreground">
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
                <Dialog.Title className="text-[0.9375rem] font-semibold">New organization</Dialog.Title>
                <Dialog.Description className="mt-0.5 text-[0.8125rem] text-muted-foreground">
                  Organizations keep projects, members and billing separate.
                </Dialog.Description>
              </div>
              <Dialog.Close className="ring-focus -mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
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
              <Button variant="secondary" size="sm" onClick={() => setCreateOpen(false)}>
                Cancel
              </Button>
              <Button size="sm" disabled={!name.trim()} onClick={createOrg}>
                Create organization
              </Button>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
