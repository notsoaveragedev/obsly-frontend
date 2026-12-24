"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { PaintedPanel } from "@/components/painted-panel";
import { useProjects } from "@/components/projects/projects-provider";
import { AlertRuleDialog } from "@/components/settings/alert-rule-dialog";
import { AlertRuleRow } from "@/components/settings/alert-rule-row";
import { useSettings } from "@/components/settings/settings-provider";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { SectionTitle } from "@/components/ui/section-title";
import { toast } from "@/components/ui/toast";
import type { AlertRule } from "@/lib/mock/alert-rules";
import type { Project } from "@/lib/mock/projects";
import { useLast } from "@/lib/use-last";

function ProjectGroup({ project, children }: { project: Project; children: React.ReactNode }) {
  return (
    <section>
      <div className="flex items-center gap-3 pb-3">
        <span className="brand block size-9 shrink-0 overflow-hidden rounded-lg bg-(--cobalt-deep)!">
          <PaintedPanel art={project.cover} width={320} height={320} />
        </span>
        <h3 className="min-w-0 truncate font-semibold tracking-tight">{project.name}</h3>
      </div>
      <ul className="border-b border-border">{children}</ul>
    </section>
  );
}

export function AlertRules() {
  const { projects } = useProjects();
  const { alertRules, change } = useSettings();
  const [isAdding, setIsAdding] = useState(false);
  const [editing, setEditing] = useState<AlertRule | null>(null);
  const [deleting, setDeleting] = useState<AlertRule | null>(null);
  const lastEditing = useLast(editing);
  const lastDeleting = useLast(deleting);
  const newRuleButton = useRef<HTMLButtonElement>(null);

  const remove = () => {
    if (!deleting) return;
    change({ alertRules: alertRules.filter(({ id }) => id !== deleting.id) }, { action: "alert_rule.deleted", target: deleting.id });
    toast.success("Alert rule deleted");
  };

  const newRule = (
    <Button size="xl" ref={newRuleButton} disabled={!projects.length} onClick={() => setIsAdding(true)}>
      <Plus /> New rule
    </Button>
  );

  return (
    <section>
      <SectionTitle note="Which errors your team hears about, and how" action={newRule}>
        Alert rules
      </SectionTitle>
      <div className="mt-6 space-y-9">
        {projects.map((project) => {
          const rules = alertRules.filter((rule) => rule.project === project.id);
          return (
            <ProjectGroup key={project.id} project={project}>
              {rules.map((rule) => (
                <AlertRuleRow key={rule.id} rule={rule} onEdit={() => setEditing(rule)} onDelete={() => setDeleting(rule)} />
              ))}
              {!rules.length && <li className="border-t border-border py-4 text-sm text-muted-foreground">No rules yet</li>}
            </ProjectGroup>
          );
        })}
        {!projects.length && <p className="border-t border-border pt-4 text-muted-foreground">Rules belong to a project, so add a project first.</p>}
      </div>
      <AlertRuleDialog open={isAdding} onClose={() => setIsAdding(false)} />
      <AlertRuleDialog open={editing !== null} rule={lastEditing ?? undefined} onClose={() => setEditing(null)} />
      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={`Delete “${lastDeleting?.name}”?`}
        description="Its alerts stop at once. This cannot be undone."
        confirmLabel="Delete rule"
        destructive
        onConfirm={remove}
        focusAfter={newRuleButton}
      />
    </section>
  );
}
