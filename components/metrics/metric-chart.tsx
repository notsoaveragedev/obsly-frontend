import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LinePlot } from "@/components/ui/line-plot";
import { PlotRow } from "@/components/ui/plot-frame";
import { Segmented } from "@/components/ui/segmented";
import { downloadMetric } from "@/lib/metrics/export";
import { formatValue } from "@/lib/metrics/format";
import type { Metric } from "@/lib/metrics/metrics";
import { scaleOf } from "@/lib/metrics/scale";
import type { Unusual } from "@/lib/metrics/unusual";
import { LATEST_RELEASE } from "@/lib/mock/overview";
import type { Percentile } from "@/lib/mock/signals";
import type { Range } from "@/lib/overview/timeline";

const PERCENTILES: { value: Percentile; label: string; meaning: string }[] = [
  { value: "p50", label: "p50", meaning: "Half of all requests are faster than this" },
  { value: "p95", label: "p95", meaning: "95 of 100 requests are faster than this" },
  { value: "p99", label: "p99", meaning: "99 of 100 requests are faster than this" },
];

const PERIOD_BEFORE: Record<string, string> = { "24h": "the day before", "3d": "the 3 days before", "7d": "the 7 days before" };
const AGO: Record<string, string> = { "24h": "a day ago", "3d": "3 days ago", "7d": "7 days ago" };

function LineKey({ isBefore, children }: { isBefore?: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <span className={isBefore ? "w-5 border-t-2 border-dashed border-(--chart-rest)" : "w-5 border-t-2 border-(--chart-lead)"} /> {children}
    </li>
  );
}

type MetricChartProps = {
  metric: Metric;
  unusual: Unusual | null;
  range: Range;
  hasRelease: boolean;
  percentile: Percentile;
  onPercentile: (percentile: Percentile) => void;
};

export function MetricChart({ metric, unusual, range, hasRelease, percentile, onPercentile }: MetricChartProps) {
  const { id, name, unit, values, valuesBefore, now, before, isReading } = metric;
  const format = (value: number) => formatValue(value, unit);
  const isTiming = id === "response-time";
  const note = isTiming ? PERCENTILES.find(({ value }) => value === percentile)?.meaning : metric.note;
  const periodBefore = PERIOD_BEFORE[range.value];
  const compared = isReading ? AGO[range.value] : periodBefore;

  return (
    <section aria-label={name} className="min-w-0 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div>
          <h2 className="text-lg leading-tight font-semibold tracking-tight">{name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{note}</p>
        </div>
        <div className="flex items-center gap-2">
          {isTiming && <Segmented value={percentile} onChange={(value) => onPercentile(value as Percentile)} options={PERCENTILES} />}
          <Button size="icon-xl" variant="outline" aria-label={`Download ${name} as CSV`} onClick={() => downloadMetric(metric, range)}>
            <Download />
          </Button>
        </div>
      </div>

      <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
        <span className="text-4xl leading-none font-semibold tracking-tight tabular-nums">{format(now)}</span>
        <span className="text-sm text-muted-foreground">
          {format(now) === format(before) ? `same as ${compared}` : `${format(before)} ${compared}`}
        </span>
      </p>

      <div className="mt-10">
        <LinePlot
          label={name}
          range={range}
          values={values}
          before={valuesBefore}
          {...scaleOf(metric)}
          band={unusual ?? undefined}
          mark={hasRelease ? { label: `${LATEST_RELEASE.name} released`, hoursAgo: LATEST_RELEASE.fromHoursAgo } : undefined}
          className="h-64"
          format={format}
        >
          {(i) => (
            <>
              <PlotRow label="This period" value={format(values[i])} />
              <PlotRow label="Before" value={format(valuesBefore[i])} />
            </>
          )}
        </LinePlot>
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
        <LineKey>{range.label}</LineKey>
        <LineKey isBefore>{periodBefore[0].toUpperCase() + periodBefore.slice(1)}</LineKey>
      </ul>
    </section>
  );
}
