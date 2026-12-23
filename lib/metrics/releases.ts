import type { Issue } from "@/lib/mock/issues";
import { RELEASES, TRAFFIC } from "@/lib/mock/overview";
import { ALL, getOverview } from "@/lib/overview/summary";
import { hoursAgo, rangeHours, type Range } from "@/lib/overview/timeline";

export type ReleaseHealth = {
  name: string;
  environment: string;
  fromHoursAgo: number;
  toHoursAgo: number;
  crashFree: number;
  eventsPerHour: number;
  isNew: number;
  cameBack: number;
  // the release before it, when this one crashes clearly more often
  worseThan?: string;
};

const CLEARLY = 0.5;

function healthOf(release: (typeof RELEASES)[number], issues: Issue[], range: Range, projects: string[]): ReleaseHealth {
  const { fromHoursAgo, toHoursAgo } = release;
  const overview = getOverview(issues, { range, environment: ALL, release: release.name }, projects);
  const startedDuring = ({ env, firstSeen }: Issue) =>
    env === release.environment && hoursAgo(firstSeen) <= fromHoursAgo && hoursAgo(firstSeen) > toHoursAgo;

  return {
    ...release,
    crashFree: overview.crashFree,
    eventsPerHour: overview.events / (Math.min(rangeHours(range), fromHoursAgo) - toHoursAgo),
    isNew: issues.filter(startedDuring).length,
    cameBack: overview.returned.length,
  };
}

// newest first, only the releases these projects really ran
export function getReleases(issues: Issue[], range: Range, projects: string[]): ReleaseHealth[] {
  const environments = TRAFFIC.filter((row) => projects.includes(row.project)).map((row) => row.environment);
  const releases = RELEASES.filter(({ environment }) => environments.includes(environment)).map((release) =>
    healthOf(release, issues, range, projects),
  );
  return releases.map((release, i) => {
    const previous = releases.slice(i + 1).find(({ environment }) => environment === release.environment);
    const isWorse = previous && release.crashFree < previous.crashFree - CLEARLY;
    return isWorse ? { ...release, worseThan: previous.name } : release;
  });
}
