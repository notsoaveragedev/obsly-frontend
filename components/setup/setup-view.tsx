"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { FolderKanban, Plus } from "lucide-react";
import { NewProjectDialog } from "@/components/projects/new-project-dialog";
import { useProjects } from "@/components/projects/projects-provider";
import { SetupBanner } from "@/components/setup/setup-banner";
import { StepList } from "@/components/setup/step-list";
import { Button } from "@/components/ui/button";
import { MenuPicker } from "@/components/ui/menu-picker";
import type { Project } from "@/lib/mock/projects";
import { doneSteps, isLive, nextStep, type StepId } from "@/lib/setup/steps";

function ProjectSetup({ project }: { project: Project }) {
  const { markTested } = useProjects();
  const done = doneSteps(project);
  const next = nextStep(done);
  const [open, setOpen] = useState<StepId[]>(next ? [next.id] : []);
  const toggle = (id: StepId) => setOpen((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));

  return (
    <div className="mt-6 space-y-10">
      <SetupBanner project={project} done={done.length} onArrive={() => markTested(project.id)} />
      <StepList project={project} done={done} open={open} onToggle={toggle} />
    </div>
  );
}

export function SetupView() {
  const { projects } = useProjects();
  const picked = useSearchParams().get("project");
  const [isAdding, setIsAdding] = useState(false);

  // someone who comes here without a choice most likely has one left to finish
  const project =
    projects.find(({ id }) => id === picked) ??
    projects.findLast((item) => !isLive(item)) ??
    projects.find((item) => nextStep(doneSteps(item))) ??
    projects[0];

  // kept in the address, so a reload or a shared link opens the same project
  const pick = (id: string) => window.history.replaceState(null, "", `/onboarding?project=${id}`);

  return (
    <div className="mx-auto max-w-300">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Setup</h1>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {project && (
            <MenuPicker
              label="Project"
              icon={FolderKanban}
              value={project.id}
              onChange={pick}
              options={projects.map(({ id, name }) => ({ value: id, label: name }))}
            />
          )}
          <Button size="xl" variant="outline" onClick={() => setIsAdding(true)}>
            <Plus /> New project
          </Button>
        </div>
      </header>

      {project ? (
        <ProjectSetup key={project.id} project={project} />
      ) : (
        <div className="mt-7 rounded-xl bg-muted px-5 py-10 text-center">
          <p className="font-medium">No projects yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Add a repository and its setup steps appear here.</p>
        </div>
      )}
      <NewProjectDialog open={isAdding} onOpenChange={setIsAdding} onAdded={pick} />
    </div>
  );
}
