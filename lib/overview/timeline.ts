import type { Issue } from "@/lib/mock/issues";
import { series } from "@/lib/series";

export type Range = { value: string; label: string; buckets: number; hoursPerBucket: number };

export const RANGES: Range[] = [
  { value: "24h", label: "Last 24 hours", buckets: 48, hoursPerBucket: 0.5 },
  { value: "3d", label: "Last 3 days", buckets: 36, hoursPerBucket: 2 },
  { value: "7d", label: "Last 7 days", buckets: 42, hoursPerBucket: 4 },
];

export const rangeHours = (range: Range) => range.buckets * range.hoursPerBucket;

// only events between these two moments count
export type Window = { fromHoursAgo: number; toHoursAgo: number };

const HALF_HOURS = 14 * 24 * 2;
const ageOf = (halfHour: number) => (HALF_HOURS - 1 - halfHour) / 2;
const UNIT_HOURS: Record<string, number> = { s: 1 / 3600, m: 1 / 60, h: 1, d: 24 };

// "4h ago" becomes 4
export function hoursAgo(text: string) {
  const [, amount, unit] = text.match(/(\d+)([smhd])/) ?? ["", "0", "h"];
  return Number(amount) * UNIT_HOURS[unit];
}

function wasActive(issue: Issue, age: number) {
  if (age >= hoursAgo(issue.firstSeen) || age < Math.floor(hoursAgo(issue.lastSeen))) return false;
  return !issue.quiet || age >= issue.quiet.fromHoursAgo || age < issue.quiet.toHoursAgo;
}

// spreads an issue's events over the last two weeks, oldest half hour first
function halfHours(issue: Issue) {
  const noise = series(HALF_HOURS, 30, 24, Number(issue.id.slice(4)));
  const weights = noise.map((value, i) => (wasActive(issue, ageOf(i)) ? value + 8 : 0));
  const total = weights.reduce((sum, weight) => sum + weight, 0);

  let seen = 0;
  let counted = 0;
  return weights.map((weight) => {
    seen += weight;
    const count = Math.round((seen / total) * issue.events) - counted;
    counted += count;
    return count;
  });
}

// events per bucket for the chosen range, plus the total of the range before it
export function timeline(issue: Issue, { buckets, hoursPerBucket }: Range, { fromHoursAgo, toHoursAgo }: Window) {
  const size = hoursPerBucket * 2;
  const counts = halfHours(issue).map((count, i) => (ageOf(i) < fromHoursAgo && ageOf(i) >= toHoursAgo ? count : 0));
  const start = HALF_HOURS - buckets * size;
  const values = Array.from({ length: buckets }, (_, i) => sum(counts.slice(start + i * size, start + (i + 1) * size)));
  return { values, total: sum(values), before: sum(counts.slice(start - buckets * size, start)) };
}

// adds neighbours together, so a tiny chart shows the shape and not the noise
export const inGroups = (values: number[], size: number) =>
  Array.from({ length: Math.ceil(values.length / size) }, (_, i) => sum(values.slice(i * size, (i + 1) * size)));

export const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
