import type { Issue } from "@/lib/mock/issues";
import { RELEASES, TRAFFIC } from "@/lib/mock/overview";
import { ALL, getOverview } from "@/lib/overview/summary";
import { hoursAgo, rangeHours, type Range, type Window } from "@/lib/overview/timeline";

export type ReleaseHealth = {
  name: string;
  environment: string;
  fromHoursAgo: number;
  toHoursAgo: number;
  crashFree: number;
  eventsPerHour: number;
  newIssues: number;
  cameBack: number;
  // the release before it, when this one crashes clearly more often
  worseThan?: string;
};

const CLEARLY = 0.5;

// a release is judged on everything that is kept, so its verdict never depends on the chosen time range
const ALL_DATA: Range = { value: "14d", label: "Last 14 days", buckets: 14, hoursPerBucket: 24 };

const isDuring = (hours: number, { fromHoursAgo, toHoursAgo }: Window) => hours <= fromHoursAgo && hours > toHoursAgo;

function healthOf(release: (typeof RELEASES)[number], issues: Issue[], projects: string[]): ReleaseHealth {
  const overview = getOverview(issues, { range: ALL_DATA, environment: ALL, release: release.name }, projects);
  const own = issues.filter(({ env }) => env === release.environment);

  return {
    ...release,
    crashFree: overview.crashFree,
    eventsPerHour: overview.events / (Math.min(rangeHours(ALL_DATA), release.fromHoursAgo) - release.toHoursAgo),
    newIssues: own.filter(({ firstSeen }) => isDuring(hoursAgo(firstSeen), release)).length,
    cameBack: own.filter(({ quiet }) => quiet && isDuring(quiet.toHoursAgo, release)).length,
  };
}

// newest first, only the releases these projects really ran
export function getReleases(issues: Issue[], projects: string[]): ReleaseHealth[] {
  const environments = TRAFFIC.filter((row) => projects.includes(row.project)).map((row) => row.environment);
  const releases = RELEASES.filter(({ environment }) => environments.includes(environment)).map((release) =>
    healthOf(release, issues, projects),
  );
  return releases.map((release, i) => {
    const previous = releases.slice(i + 1).find(({ environment }) => environment === release.environment);
    const isWorse = previous && release.crashFree < previous.crashFree - CLEARLY;
    return isWorse ? { ...release, worseThan: previous.name } : release;
  });
}
