"use client";

import { useMemo, useState } from "react";
import { Briefing } from "@/components/overview/briefing";
import { EventsChart } from "@/components/overview/events-chart";
import { IssueFrequency } from "@/components/overview/issue-frequency";
import { OverviewFilters } from "@/components/overview/overview-filters";
import { ProjectHealth } from "@/components/overview/project-health";
import { StatBand } from "@/components/overview/stat-band";
import { Suggestions } from "@/components/overview/suggestions";
import { TopIssues } from "@/components/overview/top-issues";
import { useIssues } from "@/components/issues/issues-provider";
import { useProjects } from "@/components/projects/projects-provider";
import { ALL, getOverview, type Filters } from "@/lib/overview/summary";
import { RANGES } from "@/lib/overview/timeline";

export function OverviewView() {
  const { issues } = useIssues();
  const { projects } = useProjects();
  const [filters, setFilters] = useState<Filters>({ range: RANGES[0], environment: ALL, release: ALL });
  const overview = useMemo(() => getOverview(issues, filters, projects.map(({ id }) => id)), [issues, filters, projects]);

  return (
    <div className="mx-auto max-w-300">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Overview</h1>
        <OverviewFilters filters={filters} onChange={setFilters} />
      </header>

      <div className="mt-6 space-y-10">
        <div>
          <Briefing overview={overview} range={filters.range} />
          <StatBand overview={overview} />
        </div>
        <div className="grid gap-x-12 gap-y-10 xl:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
          <EventsChart overview={overview} filters={filters} />
          <ProjectHealth health={overview.projects} projects={projects} />
        </div>
        <TopIssues issues={overview.open} />
        <Suggestions projects={projects} />
        <IssueFrequency />
      </div>
    </div>
  );
}
