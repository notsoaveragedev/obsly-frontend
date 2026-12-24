import { addDays, addMonths, differenceInDays, format, subDays } from "date-fns";
import type { Issue } from "@/lib/mock/issues";
import { NOW } from "@/lib/mock/now";
import type { Project } from "@/lib/mock/projects";
import { PLAN } from "@/lib/mock/settings";
import { formatCount } from "@/lib/overview/format";
import { ALL_TIME, sum, timeline, type Range } from "@/lib/overview/timeline";

const DAYS_SO_FAR = 14;
const PERIOD: Range = { value: "period", label: "This month", buckets: DAYS_SO_FAR, hoursPerBucket: 24 };
const start = subDays(NOW, DAYS_SO_FAR);
const end = addMonths(start, 1);
const day = (date: Date) => format(date, "MMM d");

export const PERIOD_START = day(start);

// the same events the other pages count, since the month began
export function getUsage(issues: Issue[], projects: Project[]) {
  const rows = projects
    .map(({ id, name }) => {
      const perDay = issues.filter((issue) => issue.project === id).map((issue) => timeline(issue, PERIOD, ALL_TIME).values);
      return { id, name, events: sum(perDay.flat()), today: sum(perDay.map((days) => days.at(-1)!)) };
    })
    .sort((a, b) => b.events - a.events);
  return { rows, used: sum(rows.map(({ events }) => events)), today: sum(rows.map(({ today }) => today)) };
}

// what happens if every day is like the last one
export function forecast(used: number, today: number) {
  const left = PLAN.events - used;
  if (left <= 0) return `The month is used up. New events are dropped until ${day(end)}, when the count starts again.`;

  const expected = used + today * differenceInDays(end, NOW);
  if (expected <= PLAN.events) return `At today's pace you reach about ${formatCount(expected)} by ${day(end)}, when the count starts again.`;
  return `At today's pace you reach the limit around ${day(addDays(NOW, left / today))}. After that, new events are dropped until ${day(end)}.`;
}
