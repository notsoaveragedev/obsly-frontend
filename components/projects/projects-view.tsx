"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { useIssues } from "@/components/issues/issues-provider";
import { NewProjectDialog } from "@/components/projects/new-project-dialog";
import { ProjectPanel } from "@/components/projects/project-panel";
import { ProjectRow } from "@/components/projects/project-row";
import { useProjects } from "@/components/projects/projects-provider";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import { RANGES } from "@/lib/overview/timeline";
import { getProjectOverview, stateOf, type ProjectState } from "@/lib/projects/health";

const [DAY] = RANGES;

export function ProjectsView() {
  const { projects } = useProjects();
  const { issues } = useIssues();
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);

  const all = projects.map((project) => {
    const overview = getProjectOverview(issues, project.id, DAY);
    return { project, overview, state: stateOf(overview) };
  });
  const inState = (state: ProjectState) => all.filter((item) => item.state === state);
  const [waiting, attention, healthy] = [inState("waiting"), inState("attention"), inState("healthy")];

  return (
    <div className="mx-auto max-w-300">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
        <Button size="xl" onClick={() => setIsAdding(true)}>
          <Plus /> New project
        </Button>
      </header>

      <div className="mt-7 space-y-10">
        {waiting.length > 0 && (
          <section>
            <SectionTitle note="They have keys, but have not sent anything yet">Waiting for a first event</SectionTitle>
            <ul>
              {waiting.map(({ project }) => (
                <ProjectRow key={project.id} project={project} />
              ))}
            </ul>
          </section>
        )}
        {attention.length > 0 && (
          <section>
            <SectionTitle note="Open errors from the last 24 hours">Needs attention</SectionTitle>
            <ul className="grid gap-5 lg:grid-cols-2">
              {attention.map(({ project, overview }) => (
                <ProjectPanel key={project.id} project={project} overview={overview} />
              ))}
            </ul>
          </section>
        )}
        {healthy.length > 0 && (
          <section>
            <SectionTitle note="Sessions without a crash, last 24 hours">Running fine</SectionTitle>
            <ul>
              {healthy.map(({ project, overview }) => (
                <ProjectRow key={project.id} project={project} overview={overview} />
              ))}
            </ul>
          </section>
        )}
        {!projects.length && (
          <div className="rounded-xl bg-muted px-5 py-10 text-center">
            <p className="font-medium">No projects yet</p>
            <p className="mt-1 text-sm text-muted-foreground">Add a repository to start receiving errors.</p>
          </div>
        )}
      </div>
      <NewProjectDialog open={isAdding} onOpenChange={setIsAdding} onAdded={(id) => router.push(`/projects/${id}`)} />
    </div>
  );
}
