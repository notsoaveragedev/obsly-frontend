"use client";

import { useRef, useState } from "react";
import { ChevronsUpDown, Plus, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useProjects } from "@/components/projects/projects-provider";
import { useSettings } from "@/components/settings/settings-provider";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { Modal } from "@/components/ui/modal";
import { OrgMark } from "@/components/ui/org-mark";
import { toast } from "@/components/ui/toast";
import { ORGS, type Org } from "@/lib/mock/orgs";

const countOf = (projects: number) => `${projects} ${projects === 1 ? "project" : "projects"}`;

export function OrgSwitcher() {
  const { projects } = useProjects();
  const { org: mine } = useSettings();
  const [savedOrgs, setOrgs] = useState<Org[]>(ORGS);
  const [orgId, setOrgId] = useState(ORGS[0].id);
  const [createOpen, setCreateOpen] = useState(false);
  const [name, setName] = useState("");
  const nameInput = useRef<HTMLInputElement>(null);
  // the sample projects and settings belong to the first organization
  const orgs = savedOrgs.map((org) => (org.id === ORGS[0].id ? { ...org, name: mine.name, logo: mine.logo, projects: projects.length } : org));
  const current = orgs.find((o) => o.id === orgId) ?? orgs[0];

  const createOrg = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const id = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "org";
    const org: Org = { id, name: trimmed, plan: "Free", projects: 0 };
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
          <OrgMark name={current.name} logo={current.logo} />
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
                <OrgMark name={org.name} logo={org.logo} />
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

      <Modal open={createOpen} onOpenChange={setCreateOpen} title="New organization" description="Organizations keep projects, members and billing separate." focusFirst={nameInput}>
        <InputField
          ref={nameInput}
          label="Organization name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Acme Inc"
          onKeyDown={(e) => e.key === "Enter" && createOrg()}
        />
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="secondary" size="xl" onClick={() => setCreateOpen(false)}>
            Cancel
          </Button>
          <Button size="xl" disabled={!name.trim()} onClick={createOrg}>
            Create organization
          </Button>
        </div>
      </Modal>
    </>
  );
}
