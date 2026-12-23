import { formatCount, formatPercent } from "@/lib/overview/format";

export type Unit = "count" | "percent" | "ms";

const formatMs = (value: number) => (value >= 1000 ? `${(value / 1000).toFixed(1)} s` : `${Math.round(value)} ms`);

export function formatValue(value: number, unit: Unit) {
  if (unit === "ms") return formatMs(value);
  if (unit === "percent") return formatPercent(value, value > 50 ? 1 : 2);
  return formatCount(Math.round(value));
}
