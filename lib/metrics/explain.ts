import type { Issue } from "@/lib/mock/issues";
import { LATEST_RELEASE } from "@/lib/mock/overview";
import { MEASURED_PROJECT } from "@/lib/mock/signals";
import { ALL_TIME, sum, timeline, type Range } from "@/lib/overview/timeline";
import type { Metric, MetricId } from "./metrics";
import type { Unusual } from "./unusual";

// the open connections that never came back, which slows every answer down
const SLOW_CAUSE = "OBS-4790";
const SPEED_METRICS: MetricId[] = ["response-time", "connections"];

export type Explanation = { issue: Issue; share?: number; release?: string };

function startsWithRelease(from: number, { buckets, hoursPerBucket }: Range) {
  const startedAgo = (buckets - from) * hoursPerBucket;
  return LATEST_RELEASE.fromHoursAgo <= startedAgo && LATEST_RELEASE.fromHoursAgo > startedAgo - hoursPerBucket;
}

// stands in for a real model: finds the issue behind the change, and the release that came with it
export function explain(metric: Metric, { from, to }: Unusual, issues: Issue[], range: Range): Explanation | null {
  const release = startsWithRelease(from, range) ? LATEST_RELEASE.name : undefined;

  if (SPEED_METRICS.includes(metric.id)) {
    const issue = issues.find(({ id, project }) => id === SLOW_CAUSE && project === MEASURED_PROJECT);
    return issue ? { issue, release } : null;
  }

  const counted = issues
    .filter((issue) => metric.id !== "crash-free" || !issue.handled)
    .map((issue) => ({ issue, events: sum(timeline(issue, range, ALL_TIME).values.slice(from, to + 1)) }))
    .sort((a, b) => b.events - a.events);
  const [lead] = counted;
  if (!lead?.events) return null;
  return { issue: lead.issue, share: (lead.events / sum(counted.map(({ events }) => events))) * 100, release };
}
