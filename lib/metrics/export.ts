import { download } from "@/lib/download";
import { bucketLabel } from "@/lib/overview/axis";
import type { Range } from "@/lib/overview/timeline";
import type { Metric } from "./metrics";

const digits = (value: number) => Number(value.toFixed(3));

export function downloadMetric({ id, name, values, valuesBefore }: Metric, range: Range) {
  const rows = values.map((value, i) => [bucketLabel(i, range), digits(value), digits(valuesBefore[i])].join(","));
  download(`obsly-${id}-${range.value}.csv`, [`time,${name},the period before`, ...rows].join("\n"), "text/csv");
}
