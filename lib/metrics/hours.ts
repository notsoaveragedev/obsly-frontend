import { format, startOfDay, subDays } from "date-fns";
import type { Issue } from "@/lib/mock/issues";
import { NOW } from "@/lib/mock/now";
import { ALL_TIME, sum, timeline } from "@/lib/overview/timeline";

export type HourCell = { date: string; day: string; hour: number; events: number };

const DAYS = 7;
const HOURS = (DAYS - 1) * 24 + NOW.getHours();
const FIRST_DAY = subDays(startOfDay(NOW), DAYS - 1);

// errors in every hour since the first of the last seven days began, one row per day
export function errorsByHour(issues: Issue[]): HourCell[][] {
  const range = { value: "hours", label: "", buckets: HOURS, hoursPerBucket: 1 };
  const lines = issues.map((issue) => timeline(issue, range, ALL_TIME).values);

  return Array.from({ length: DAYS }, (_, row) => {
    const date = subDays(FIRST_DAY, -row);
    const hours = Math.min(24, HOURS - row * 24);
    return Array.from({ length: hours }, (_, hour) => ({
      date: format(date, "yyyy-MM-dd"),
      day: format(date, "EEE d"),
      hour,
      events: sum(lines.map((values) => values[row * 24 + hour])),
    }));
  });
}
