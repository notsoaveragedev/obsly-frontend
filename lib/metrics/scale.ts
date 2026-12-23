import { niceMax } from "@/lib/overview/axis";
import type { Metric } from "./metrics";

const LEAST = { count: 4, percent: 0.1, ms: 100 };

// starts at zero, except for shares that live close to 100%
export function scaleOf({ values, valuesBefore, unit, better }: Metric) {
  const all = [...values, ...valuesBefore];
  if (better === "higher") return { min: 100 - niceMax((100 - Math.min(...all)) * 1.1, 1), max: 100 };
  return { min: 0, max: niceMax(Math.max(...all), LEAST[unit]) };
}
