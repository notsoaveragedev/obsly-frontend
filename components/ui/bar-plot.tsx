"use client";

import { useState } from "react";
import { axisTicks, bucketLabel, niceMax } from "@/lib/overview/axis";
import { formatCount } from "@/lib/overview/format";
import { rangeHours, sum, type Range } from "@/lib/overview/timeline";
import { cn } from "@/lib/utils";

type Mark = { label: string; hoursAgo: number };

type ColumnProps = { lead: number; total: number; max: number; isActive: boolean; onEnter: () => void };

// one bucket: the lead at the bottom, everything else on top
function Column({ lead, total, max, isActive, onEnter }: ColumnProps) {
  const share = (value: number) => `${(value / max) * 100}%`;
  return (
    <div onPointerEnter={onEnter} className={cn("flex h-full flex-1 flex-col justify-end gap-px rounded-sm px-px", isActive && "bg-foreground/6")}>
      {total > lead && <span className="rounded-t-[3px] bg-(--chart-rest)" style={{ height: share(total - lead) }} />}
      {lead > 0 && <span className={cn("bg-(--chart-lead)", total === lead && "rounded-t-[3px]")} style={{ height: share(lead) }} />}
    </div>
  );
}

function MarkLine({ label, hoursAgo, hours }: Mark & { hours: number }) {
  return (
    <div className="pointer-events-none absolute -top-1.5 bottom-0 border-l border-foreground/45" style={{ left: `${(1 - hoursAgo / hours) * 100}%` }}>
      <span className="absolute -top-5 right-0 text-xs whitespace-nowrap text-muted-foreground">{label}</span>
    </div>
  );
}

// sits beside the bar, on whichever side has more room
function tooltipPosition(index: number, buckets: number) {
  const isLeftHalf = index < buckets / 2;
  const gap = "0.5rem";
  return isLeftHalf
    ? { left: `calc(${((index + 1) / buckets) * 100}% + ${gap})` }
    : { right: `calc(${(1 - index / buckets) * 100}% + ${gap})` };
}

type BarPlotProps = {
  label: string;
  range: Range;
  totals: number[];
  // the part of each total that is drawn in the strong colour
  lead: number[];
  mark?: Mark;
  // on a narrow chart only every second label fits
  isNarrow?: boolean;
  className?: string;
  // what the tooltip says under the time
  children: (index: number) => React.ReactNode;
};

export function BarPlot({ label, range, totals, lead, mark, isNarrow, className = "h-60", children }: BarPlotProps) {
  const [active, setActive] = useState<number | null>(null);
  const max = niceMax(Math.max(...totals));
  const last = range.buckets - 1;
  const ticks = axisTicks(range).filter((_, i) => !isNarrow || i % 2 === 0);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setActive((current) => Math.min(last, Math.max(0, (current ?? last) + step)));
  };

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
      <div className={cn("flex flex-col justify-between text-right text-xs text-muted-foreground tabular-nums", className)}>
        {[max, max / 2, 0].map((value) => (
          <span key={value} className="-my-2 leading-4">
            {formatCount(value)}
          </span>
        ))}
      </div>

      <div
        role="slider"
        tabIndex={0}
        aria-label={`${label}, use the arrow keys to read each bar`}
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={active ?? last}
        aria-valuetext={`${bucketLabel(active ?? last, range)}: ${totals[active ?? last]} events`}
        onKeyDown={onKeyDown}
        onFocus={() => setActive((current) => current ?? last)}
        onBlur={() => setActive(null)}
        onPointerLeave={() => setActive(null)}
        className={cn("ring-focus relative touch-pan-y rounded-md", className)}
      >
        <div aria-hidden className="absolute inset-0 flex flex-col justify-between">
          {[0, 1, 2].map((line) => (
            <span key={line} className="h-px bg-[hsl(var(--grid))]" />
          ))}
        </div>
        {mark && <MarkLine {...mark} hours={rangeHours(range)} />}
        <div className="absolute inset-0 flex">
          {totals.map((total, i) => (
            <Column key={i} lead={lead[i] ?? 0} total={total} max={max} isActive={i === active} onEnter={() => setActive(i)} />
          ))}
        </div>

        {!sum(totals) && <p className="absolute inset-0 grid place-content-center text-sm text-muted-foreground"><span className="bg-background px-3">No errors in this period</span></p>}

        {active !== null && (
          <div
            className="pointer-events-none absolute top-3 z-10 w-44 rounded-xl border border-border bg-popover p-3 text-sm shadow-lg"
            style={tooltipPosition(active, range.buckets)}
          >
            <p className="mb-1.5 text-xs text-muted-foreground">{bucketLabel(active, range)}</p>
            {children(active)}
          </div>
        )}
      </div>

      <div className="relative col-start-2 mt-2.5 h-4 text-xs whitespace-nowrap text-muted-foreground">
        {ticks.map(({ label: tick, position }) => (
          <span key={tick} className="absolute -translate-x-1/2 last:data-end:-translate-x-full" data-end={position === 100 || undefined} style={{ left: `${position}%` }}>
            {tick}
          </span>
        ))}
      </div>
    </div>
  );
}

export function PlotRow({ label, value }: { label: string; value: number }) {
  return (
    <p className="mt-1 flex justify-between">
      {label} <b className="font-semibold">{formatCount(value)}</b>
    </p>
  );
}
