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
  const isFar = (value: number) => (better === "higher" ? value < usual - limit : value > usual * limit);

  const peak = values.indexOf(better === "higher" ? Math.min(...values) : Math.max(...values));
  if (!isFar(values[peak])) return null;

  let from = peak;
  let to = peak;
  while (from > 0 && isFar(values[from - 1])) from--;
  while (to < values.length - 1 && isFar(values[to + 1])) to++;
  return { from, to, peak, usual };
}
