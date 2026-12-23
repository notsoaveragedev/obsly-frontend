import type { Metric } from "./metrics";

// a run of buckets that is far from normal; `to` is the last one in it
export type Unusual = { from: number; to: number; peak: number; usual: number };

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

// normal is what the metric does most of the time, so the middle value stands for it
export function findUnusual({ values, better, limit }: Metric): Unusual | null {
  if (!limit) return null;
  const usual = median(values);
  const peak = values.indexOf(better === "higher" ? Math.min(...values) : Math.max(...values));

  const distance = (value: number) => (better === "higher" ? usual - value : value - usual);
  const isFar = (value: number) => (better === "higher" ? distance(value) > limit : value > usual * limit);
  if (!isFar(values[peak])) return null;

  // small rises just before the big one are not part of it
  const belongs = (value: number) => isFar(value) && distance(value) > distance(values[peak]) / 4;
  let from = peak;
  let to = peak;
  while (from > 0 && belongs(values[from - 1])) from--;
  while (to < values.length - 1 && belongs(values[to + 1])) to++;
  return { from, to, peak, usual };
}

// the whole period is worse than the one before it, even when no moment in it stands out
export function isWorseOverall({ now, before, better, limit }: Metric) {
  if (!limit) return false;
  return better === "higher" ? before - now > limit : now > before * limit;
}
