"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Clock, FolderKanban } from "lucide-react";
import { useIssues } from "@/components/issues/issues-provider";
import { Breakdown } from "@/components/metrics/breakdown";
import { HourHeatmap } from "@/components/metrics/hour-heatmap";
import { MetricChart } from "@/components/metrics/metric-chart";
import { MetricList } from "@/components/metrics/metric-list";
import { Movement, NoMovement } from "@/components/metrics/movement";
import { ReleaseHealth } from "@/components/metrics/release-health";
import { useProjects } from "@/components/projects/projects-provider";
import { MenuPicker } from "@/components/ui/menu-picker";
import { explain } from "@/lib/metrics/explain";
import { errorsByHour } from "@/lib/metrics/hours";
import { getMetrics, type MetricId } from "@/lib/metrics/metrics";
import { getReleases } from "@/lib/metrics/releases";
import { findUnusual } from "@/lib/metrics/unusual";
import { LATEST_RELEASE } from "@/lib/mock/overview";
import type { Percentile } from "@/lib/mock/signals";
import { ALL } from "@/lib/overview/summary";
import { RANGES } from "@/lib/overview/timeline";
import { environmentsOf } from "@/lib/projects/health";

export function MetricsView() {
  const { issues: allIssues } = useIssues();
  const { projects } = useProjects();
  const [range, setRange] = useState(RANGES[0]);
  const [project, setProject] = useState(ALL);
  const selected = useSearchParams().get("metric");
  const [percentile, setPercentile] = useState<Percentile>("p95");

  // kept in the address, so a chart can be linked to
  const select = (id: MetricId) => window.history.replaceState(null, "", `/metrics?metric=${id}`);

  // a project that never sent anything has nothing to measure
  const measured = projects.map(({ id }) => id).filter((id) => environmentsOf(id).length > 0);
  const chosen = project === ALL ? measured : [project];
  const issues = allIssues.filter((issue) => chosen.includes(issue.project));

  if (!measured.length) {
    return (
      <div className="mx-auto max-w-300">
        <h1 className="text-3xl font-semibold tracking-tight">Metrics</h1>
        <div className="mt-7 rounded-xl bg-muted px-5 py-10 text-center">
          <p className="font-medium">Nothing to measure yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Charts appear once a project sends its first event.</p>
        </div>
      </div>
    );
  }

  const metrics = getMetrics({ issues, projects: chosen, range, percentile });
  const metric = metrics.find(({ id }) => id === selected) ?? metrics[0];
  const unusual = findUnusual(metric);
  const releases = getReleases(issues, chosen);

  return (
    <div className="mx-auto max-w-300">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Metrics</h1>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          <MenuPicker
            label="Time range"
            icon={Clock}
            value={range.value}
            onChange={(value) => setRange(RANGES.find((item) => item.value === value) ?? RANGES[0])}
            options={RANGES}
          />
          <MenuPicker
            label="Project"
            icon={FolderKanban}
            value={project}
            onChange={setProject}
            options={[{ value: ALL, label: "All projects" }, ...measured.map((id) => ({ value: id, label: id }))]}
          />
        </div>
      </header>

      <div className="mt-6 space-y-5">
        <div className="grid rounded-3xl border border-border max-lg:divide-y max-lg:divide-border lg:grid-cols-[17rem_minmax(0,1fr)] lg:divide-x lg:divide-border">
          <MetricList metrics={metrics} selected={metric.id} onSelect={select} />
          <MetricChart
            metric={metric}
            unusual={unusual}
            range={range}
            hasRelease={releases.some(({ name }) => name === LATEST_RELEASE.name)}
            percentile={percentile}
            onPercentile={setPercentile}
          />
        </div>
        {unusual ? (
          <Movement
            key={`${metric.id}-${range.value}-${project}`}
            metric={metric}
            unusual={unusual}
            explanation={explain(metric, unusual, issues, range)}
            range={range}
          />
        ) : (
          metric.limit && <NoMovement metric={metric} />
        )}
      </div>

      <div className="mt-10 space-y-10">
        <ReleaseHealth releases={releases} />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-10 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <HourHeatmap key={project} days={errorsByHour(issues)} />
          <Breakdown issues={issues} range={range} />
        </div>
      </div>
    </div>
  );
}
