import type { Issue } from "@/lib/mock/issues";
import { TRAFFIC } from "@/lib/mock/overview";
import { busyness, connectionsInUse, MEASURED_PROJECT, POOL_SIZE, responseTime, type Percentile } from "@/lib/mock/signals";
import { ALL_TIME, sum, timeline, type Range } from "@/lib/overview/timeline";
import type { Unit } from "./format";

export type MetricId = "errors" | "error-rate" | "crash-free" | "response-time" | "connections" | "requests";

export type Metric = {
  id: MetricId;
  name: string;
  note: string;
  unit: Unit;
  // which way is good news; without it, a change is neither good nor bad
  better?: "lower" | "higher";
  // how far from normal is unusual: times as much, or points lower when higher is better
  limit?: number;
  values: number[];
  valuesBefore: number[];
  now: number;
  before: number;
  // `now` is the latest reading instead of a total
  isReading?: boolean;
};

// a number for the chosen range and one for the range before it
type Pair = [now: number[], before: number[]];

const add = (rows: number[][], length: number) => Array.from({ length }, (_, i) => sum(rows.map((row) => row[i])));

function countEvents(issues: Issue[], range: Range): Pair {
  const lines = issues.map((issue) => timeline(issue, range, ALL_TIME));
  return [add(lines.map(({ values }) => values), range.buckets), add(lines.map(({ valuesBefore }) => valuesBefore), range.buckets)];
}

// joins the half hours of every bucket, oldest bucket first
function inBuckets(valueAt: (halfHoursAgo: number) => number, { buckets, hoursPerBucket }: Range): Pair {
  const size = hoursPerBucket * 2;
  const bucket = (bucketsAgo: number) => sum(Array.from({ length: size }, (_, i) => valueAt(bucketsAgo * size + i)));
  const oldest = buckets - 1;
  return [
    Array.from({ length: buckets }, (_, i) => bucket(oldest - i)),
    Array.from({ length: buckets }, (_, i) => bucket(oldest - i + buckets)),
  ];
}

const mapPair = ([now, before]: Pair, change: (value: number) => number): Pair => [now.map(change), before.map(change)];

const share = (part: number, whole: number) => (part / whole) * 100;

const sharePair = (part: Pair, whole: Pair): Pair => [
  part[0].map((value, i) => share(value, whole[0][i])),
  part[1].map((value, i) => share(value, whole[1][i])),
];

const FASTER_THAN: Record<Percentile, string> = { p50: "half of all requests", p95: "95 of 100 requests", p99: "99 of 100 requests" };

type Input = { issues: Issue[]; projects: string[]; range: Range; percentile: Percentile };

export function getMetrics({ issues, projects, range, percentile }: Input): Metric[] {
  const traffic = TRAFFIC.filter((row) => projects.includes(row.project));
  const own = issues.filter((issue) => projects.includes(issue.project));
  const sessionsPerHour = sum(traffic.map((row) => row.sessionsPerHour));
  const requestsPerHour = sum(traffic.map((row) => row.requestsPerHour));

  const errors = countEvents(own, range);
  const crashes = countEvents(own.filter((issue) => !issue.handled), range);
  const sessions = inBuckets((i) => (busyness(i) * sessionsPerHour) / 2, range);
  const requests = inBuckets((i) => (busyness(i) * requestsPerHour) / 2, range);

  const of = ([values, valuesBefore]: Pair) => ({ values, valuesBefore });
  const totals = ([now, before]: Pair) => ({ now: sum(now), before: sum(before) });
  const latest = (valueAt: (halfHoursAgo: number) => number) => ({
    now: valueAt(0),
    before: valueAt(range.buckets * range.hoursPerBucket * 2),
    isReading: true,
  });
  const average = (valueAt: (halfHoursAgo: number) => number) => mapPair(inBuckets(valueAt, range), (value) => value / (range.hoursPerBucket * 2));

  const metrics: Metric[] = [
    { id: "errors", name: "Errors", note: "Every event, handled or not", unit: "count", better: "lower", limit: 3, ...of(errors), ...totals(errors) },
    {
      id: "error-rate",
      name: "Error rate",
      note: "Errors as a share of all requests",
      unit: "percent",
      better: "lower",
      limit: 3,
      ...of(sharePair(errors, requests)),
      now: share(sum(errors[0]), sum(requests[0])),
      before: share(sum(errors[1]), sum(requests[1])),
    },
    {
      id: "crash-free",
      name: "Crash-free sessions",
      note: "Visits that ended without a crash",
      unit: "percent",
      better: "higher",
      limit: 1,
      ...of(mapPair(sharePair(crashes, sessions), (crashed) => 100 - crashed)),
      now: 100 - share(sum(crashes[0]), sum(sessions[0])),
      before: 100 - share(sum(crashes[1]), sum(sessions[1])),
    },
  ];

  if (projects.includes(MEASURED_PROJECT)) {
    const speed = responseTime(percentile);
    metrics.push(
      { id: "response-time", name: "Response time", note: `${MEASURED_PROJECT} answers ${FASTER_THAN[percentile]} faster than this`, unit: "ms", better: "lower", limit: 1.5, ...of(average(speed)), ...latest(speed) },
      {
        id: "connections",
        name: "Database connections",
        note: `In use by ${MEASURED_PROJECT}, out of ${POOL_SIZE}`,
        unit: "count",
        better: "lower",
        limit: 1.5,
        ...of(average(connectionsInUse)),
        ...latest(connectionsInUse),
      },
    );
  }
  metrics.push({
    id: "requests",
    name: "Requests",
    note: "Everything your servers answered",
    unit: "count",
    ...of(mapPair(requests, Math.round)),
    now: Math.round(sum(requests[0])),
    before: Math.round(sum(requests[1])),
  });
  return metrics;
}
