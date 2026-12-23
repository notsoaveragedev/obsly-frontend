import { Sparkline } from "@/components/sparkline";
import { formatValue } from "@/lib/metrics/format";
import type { Metric, MetricId } from "@/lib/metrics/metrics";
import { scaleOf } from "@/lib/metrics/scale";
import { findUnusual } from "@/lib/metrics/unusual";
import { cn } from "@/lib/utils";

type MetricListProps = { metrics: Metric[]; selected: MetricId; onSelect: (id: MetricId) => void };

// every metric at a glance; picking one draws it large
export function MetricList({ metrics, selected, onSelect }: MetricListProps) {
  return (
    <ul className="grid grid-cols-2 gap-1 p-2 lg:grid-cols-1 lg:content-start">
      {metrics.map((metric) => {
        const { id, name, unit, now, values } = metric;
        const isSelected = id === selected;
        return (
          <li key={id}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(id)}
              className={cn(
                "ring-focus flex h-full w-full items-center gap-3 rounded-2xl px-3.5 py-3 text-left transition-colors",
                isSelected ? "bg-(--cobalt-100)" : "hover:bg-accent",
              )}
            >
              <span className="min-w-0 flex-1">
                <span className={cn("block text-sm", isSelected ? "text-foreground" : "text-muted-foreground")}>{name}</span>
                <span className="mt-0.5 flex items-center gap-2 text-xl leading-tight font-semibold tracking-tight tabular-nums">
                  {formatValue(now, unit)}
                  {findUnusual(metric) && (
                    <span className="size-2 rounded-full bg-(--vermilion)">
                      <span className="sr-only">, moved in an unusual way</span>
                    </span>
                  )}
                </span>
              </span>
              <span aria-hidden className="max-lg:hidden">
                <Sparkline data={values.map((value) => value - scaleOf(metric).min)} w={72} h={28} fill={false} />
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
