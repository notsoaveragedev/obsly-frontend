import type { Issue } from "@/lib/mock/issues";
import { RELEASES, TRAFFIC, type Traffic } from "@/lib/mock/overview";
import { hoursAgo, rangeHours, sum, timeline, type Range, type Window } from "./timeline";

export const ALL = "all";

export type Filters = { range: Range; environment: string; release: string };

export type IssueActivity = { issue: Issue; values: number[]; events: number; before: number; users: number };

export type ProjectHealth = { name: string; events: number; crashFree: number; hasOpenError: boolean };

export const isHealthy = ({ hasOpenError }: ProjectHealth) => !hasOpenError;

// some people run into more than one issue and must only count once
const COUNTED_ONCE = 0.85;

const matches = (choice: string, value: string) => choice === ALL || choice === value;

const unique = (values: string[]) => [...new Set(values)];

export const ENVIRONMENTS = unique(TRAFFIC.map((row) => row.environment));

export const releasesIn = (environment: string) =>
  RELEASES.filter((release) => matches(environment, release.environment)).map((release) => release.name);

function toActivity(issue: Issue, range: Range, window: Window): IssueActivity {
  const { values, total, before } = timeline(issue, range, window);
  return { issue, values, before, events: total, users: Math.round((issue.users * total) / issue.events) };
}

// the share of sessions that did not end in an unhandled error
function crashFreeRate(activity: IssueActivity[], traffic: Traffic[], hours: number) {
  const crashes = sum(activity.filter(({ issue }) => !issue.handled).map(({ events }) => events));
  const sessions = sum(traffic.map((row) => row.sessionsPerHour)) * hours;
  return (1 - crashes / sessions) * 100;
}

const isOpenError = ({ issue }: IssueActivity) => issue.level === "error" && issue.status === "unresolved";

// a crash matters more than an error the app caught, and any error more than a warning
const findLead = (open: IssueActivity[]) =>
  open.find((item) => isOpenError(item) && !item.issue.handled) ?? open.find(isOpenError) ?? open.at(0);

function projectHealth(activity: IssueActivity[], traffic: Traffic[], hours: number): ProjectHealth[] {
  return unique(traffic.map((row) => row.project)).map((name) => {
    const own = activity.filter(({ issue }) => issue.project === name);
    const ownTraffic = traffic.filter((row) => row.project === name);
    return {
      name,
      events: sum(own.map(({ events }) => events)),
      crashFree: crashFreeRate(own, ownTraffic, hours),
      hasOpenError: own.some(isOpenError),
    };
  });
}

function countUsers([first, ...others]: IssueActivity[]) {
  if (!first) return 0;
  return first.users + Math.round(sum(others.map(({ users }) => users)) * COUNTED_ONCE);
}

// every number on the overview comes from here, so they always agree with each other
export function getOverview(issues: Issue[], { range, environment, release }: Filters, projects: string[]) {
  const picked = RELEASES.find(({ name }) => name === release);
  const window = picked ?? { fromHoursAgo: Infinity, toHoursAgo: 0 };
  const isIncluded = (env: string) => matches(environment, env) && (!picked || picked.environment === env);

  // a release only had traffic while it was running
  const hours = Math.min(rangeHours(range), window.fromHoursAgo) - window.toHoursAgo;
  const traffic = TRAFFIC.filter((row) => projects.includes(row.project) && isIncluded(row.environment));
  const activity = issues.filter((issue) => isIncluded(issue.env))
    .map((issue) => toActivity(issue, range, window))
    .sort((a, b) => b.events - a.events);

  const seen = activity.filter((item) => item.events > 0);
  const open = seen.filter(({ issue }) => issue.status === "unresolved");
  const events = sum(seen.map((item) => item.events));

  return {
    open,
    lead: findLead(open),
    fresh: open.filter(({ issue }) => hoursAgo(issue.firstSeen) < rangeHours(range)),
    returned: open.filter(({ issue }) => issue.quiet && issue.quiet.toHoursAgo > window.toHoursAgo),
    resolved: activity.filter(({ issue }) => issue.status === "resolved"),
    events,
    eventsBefore: sum(activity.map((item) => item.before)),
    users: countUsers(seen),
    errorRate: (events / (sum(traffic.map((row) => row.requestsPerHour)) * hours)) * 100,
    crashFree: crashFreeRate(seen, traffic, hours),
    totals: Array.from({ length: range.buckets }, (_, i) => sum(seen.map((item) => item.values[i]))),
    projects: projectHealth(seen, traffic, hours),
  };
}

export type Overview = ReturnType<typeof getOverview>;
