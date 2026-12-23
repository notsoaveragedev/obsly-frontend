"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Clock } from "lucide-react";
import { useIssues } from "@/components/issues/issues-provider";
import { EventsChart } from "@/components/overview/events-chart";
import { StatBand } from "@/components/overview/stat-band";
import { TopIssues } from "@/components/overview/top-issues";
import { DeleteProject } from "@/components/projects/detail/delete-project";
import { FirstEvent } from "@/components/projects/detail/first-event";
import { ProjectBanner } from "@/components/projects/detail/project-banner";
import { ProjectKeys } from "@/components/projects/detail/project-keys";
import { ProjectSide } from "@/components/projects/detail/project-side";
import { useProjects } from "@/components/projects/projects-provider";
import { MenuPicker } from "@/components/ui/menu-picker";
import { Missing } from "@/components/ui/missing";
import { ALL } from "@/lib/overview/summary";
import { RANGES } from "@/lib/overview/timeline";
import { getProjectOverview, stateOf } from "@/lib/projects/health";

export function ProjectDetailView({ id }: { id: string }) {
  const { projects } = useProjects();
  const { issues } = useIssues();
  const [range, setRange] = useState(RANGES[0]);
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return <Missing title="This project does not exist" note="Check the name in the address, or find it in the list." href="/projects" label="All projects" />;
  }

  const overview = getProjectOverview(issues, id, range);
  const state = stateOf(overview);
  const isWaiting = state === "waiting";

  return (
    <div className="mx-auto max-w-300">
      <div className="flex min-h-10 items-center justify-between gap-4">
        <Link
          href="/projects"
          className="ring-focus -ml-1 inline-flex h-10 items-center gap-1 rounded-lg pr-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft size={17} /> All projects
        </Link>
        {!isWaiting && (
          <MenuPicker
            label="Time range"
            icon={Clock}
            value={range.value}
            onChange={(value) => setRange(RANGES.find((item) => item.value === value) ?? RANGES[0])}
            options={RANGES}
          />
        )}
      </div>

      <div className="mt-3">
        <ProjectBanner project={project} overview={overview} state={state} />
        {!isWaiting && <StatBand overview={overview} />}
      </div>

      <div className="mt-10 space-y-10">
        <div className="grid gap-x-12 gap-y-10 grid-cols-[minmax(0,1fr)] xl:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
          {isWaiting ? <FirstEvent project={project} /> : <EventsChart overview={overview} filters={{ range, environment: ALL, release: ALL }} />}
          <ProjectSide project={project} />
        </div>
        {overview.open.length > 0 && <TopIssues issues={overview.open} project={id} />}
        <ProjectKeys project={project} />
        <DeleteProject project={project} />
      </div>
    </div>
  );
}
