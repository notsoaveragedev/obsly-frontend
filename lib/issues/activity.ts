import type { Issue } from "@/lib/mock/issues";
import { NOW } from "@/lib/mock/now";
import { timeline } from "@/lib/overview/timeline";

const HOUR = 3_600_000;
const TWO_WEEKS = { value: "14d", label: "Last 14 days", buckets: 14, hoursPerBucket: 24 };

// how far back the sample issues go
export const LISTED_DAYS = 8;

export const isListed = (day: Date) => NOW.getTime() - day.getTime() < LISTED_DAYS * 24 * HOUR;

// events from the start of one day to the end of another
export function eventsBetween(issue: Issue, firstDay: Date, lastDay: Date) {
  const fromHoursAgo = (NOW.getTime() - firstDay.getTime()) / HOUR;
  const toHoursAgo = (NOW.getTime() - lastDay.getTime()) / HOUR - 24;
  return timeline(issue, TWO_WEEKS, { fromHoursAgo, toHoursAgo }).total;
}

// the same issue, counted only in those days
export function countedBetween(issue: Issue, firstDay: Date, lastDay: Date): Issue {
  const events = eventsBetween(issue, firstDay, lastDay);
  return { ...issue, events, users: Math.ceil((issue.users * events) / issue.events) };
}
