"use client";

import { PlotFrame, type Mark } from "@/components/ui/plot-frame";
import { niceMax } from "@/lib/overview/axis";
import { formatCount } from "@/lib/overview/format";
import { sum, type Range } from "@/lib/overview/timeline";
import { cn } from "@/lib/utils";

type ColumnProps = { lead: number; total: number; max: number; isActive: boolean };

// one bucket: the lead at the bottom, everything else on top
function Column({ lead, total, max, isActive }: ColumnProps) {
  const share = (value: number) => `${(value / max) * 100}%`;
  return (
    <div className={cn("flex h-full flex-1 flex-col justify-end gap-px rounded-sm px-px", isActive && "bg-foreground/6")}>
      {total > lead && <span className="rounded-t-[3px] bg-(--chart-rest)" style={{ height: share(total - lead) }} />}
      {lead > 0 && <span className={cn("bg-(--chart-lead)", total === lead && "rounded-t-[3px]")} style={{ height: share(lead) }} />}
    </div>
  );
}

type BarPlotProps = {
  label: string;
  range: Range;
  totals: number[];
  // the part of each total that is drawn in the strong colour
  lead: number[];
  mark?: Mark;
  isNarrow?: boolean;
  className?: string;
  // what the tooltip says under the time
  children: (index: number) => React.ReactNode;
};

export function BarPlot({ totals, lead, children, ...frame }: BarPlotProps) {
  const max = niceMax(Math.max(...totals));

  return (
    <PlotFrame {...frame} scale={[max, max / 2, 0].map(formatCount)} valueText={(i) => `${totals[i]} events`} tooltip={children}>
      {(active) => (
        <>
          <div className="absolute inset-0 flex">
            {totals.map((total, i) => (
              <Column key={i} lead={lead[i] ?? 0} total={total} max={max} isActive={i === active} />
            ))}
          </div>
          {!sum(totals) && (
            <p className="absolute inset-0 grid place-content-center text-sm text-muted-foreground">
              <span className="bg-background px-3">No errors in this period</span>
            </p>
          )}
        </>
      )}
    </PlotFrame>
  );
}
