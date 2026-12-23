// what the servers measured, for any half hour of the last two weeks; 0 is the latest one
import { NOW } from "@/lib/mock/now";
import { series } from "@/lib/series";

const DAY = 48;
const RELEASED = 8; // 2.14.0 went out eight half hours ago

export const MEASURED_PROJECT = "checkout-api";
export const POOL_SIZE = 20;

const hourOf = (halfHoursAgo: number) => NOW.getHours() - halfHoursAgo / 2;

const DAYS = Array.from({ length: 14 }, (_, day) => {
  const weights = series(DAY, 100, 14, day + 3).map((noise, i) => noise * (1 + 0.45 * Math.sin(((hourOf(i) - 9) / 24) * 2 * Math.PI)));
  const average = weights.reduce((sum, weight) => sum + weight, 0) / DAY;
  return weights.map((weight) => weight / average);
});

// how busy it was, where 1 is an average half hour of that day
export const busyness = (halfHoursAgo: number) => DAYS[Math.floor(halfHoursAgo / DAY)][halfHoursAgo % DAY];

export type Percentile = "p50" | "p95" | "p99";

const NOISE = series(14 * DAY, 20, 36, 5).map((value) => value - 20);
// right after the release, oldest first
const SPIKE = [1470, 860, 360, 140, 50, 20, 0, 0];

// it crept up for three days, jumped with the release and settled higher
function slowRequest(halfHoursAgo: number) {
  if (halfHoursAgo === 0) return 842;
  const isAfter = halfHoursAgo < RELEASED;
  const age = Math.min(1, (halfHoursAgo - RELEASED) / (3 * DAY - RELEASED));
  const base = isAfter ? 830 : 720 - 110 * age;
  // whole days ago is what people compare with, so those stay exact
  const noise = halfHoursAgo % DAY === 0 ? 0 : NOISE[halfHoursAgo];
  return base + noise + (isAfter ? SPIKE[RELEASED - 1 - halfHoursAgo] : 0);
}

const SCALE: Record<Percentile, number> = { p50: 0.25, p95: 1, p99: 1.7 };

export const responseTime = (percentile: Percentile) => (halfHoursAgo: number) => Math.round(slowRequest(halfHoursAgo) * SCALE[percentile]);

const FREE = series(14 * DAY, 9, 4, 17);

export const connectionsInUse = (halfHoursAgo: number) =>
  halfHoursAgo < RELEASED ? POOL_SIZE - (halfHoursAgo % 3 === 1 ? 1 : 0) : POOL_SIZE - FREE[halfHoursAgo];
