"use client";

import { useState } from "react";
import { SectionTitle } from "@/components/ui/section-title";
import { LATEST_RELEASE } from "@/lib/mock/overview";
import { axisTicks, bucketLabel, niceMax } from "@/lib/overview/axis";
import { formatCount } from "@/lib/overview/format";
import { releasesIn, ALL, type Filters, type Overview } from "@/lib/overview/summary";
import { rangeHours } from "@/lib/overview/timeline";
import { cn } from "@/lib/utils";

const LEAD = "bg-(--chart-lead)";
const REST = "bg-(--chart-rest)";

function LegendItem({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <span className={cn("size-2.5 rounded-[3px]", color)} /> {children}
    </li>
  );
}

type ColumnProps = { lead: number; total: number; max: number; isActive: boolean; onEnter: () => void };

// one bucket: the biggest issue at the bottom, everything else on top
function Column({ lead, total, max, isActive, onEnter }: ColumnProps) {
  const share = (value: number) => `${(value / max) * 100}%`;
  return (
    <div onPointerEnter={onEnter} className={cn("flex h-full flex-1 flex-col justify-end gap-px rounded-sm px-px", isActive && "bg-foreground/6")}>
      {total > lead && <span className={cn("rounded-t-[3px]", REST)} style={{ height: share(total - lead) }} />}
      {lead > 0 && <span className={cn(LEAD, total === lead && "rounded-t-[3px]")} style={{ height: share(lead) }} />}
    </div>
  );
}

function ReleaseMark({ hours }: { hours: number }) {
  return (
    <div className="pointer-events-none absolute -top-1.5 bottom-0 border-l border-foreground/45" style={{ left: `${(1 - LATEST_RELEASE.fromHoursAgo / hours) * 100}%` }}>
      <span className="absolute -top-5 right-0 text-xs whitespace-nowrap text-muted-foreground">{LATEST_RELEASE.name} released</span>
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

type EventsChartProps = { overview: Overview; filters: Filters };

export function EventsChart({ overview, filters }: EventsChartProps) {
  const { range, environment, release } = filters;
  const { totals, lead, events, eventsBefore } = overview;
  const [active, setActive] = useState<number | null>(null);

  const max = niceMax(Math.max(...totals));
  const last = range.buckets - 1;
  const leadAt = (i: number) => lead?.values[i] ?? 0;
  const hasRelease = releasesIn(environment).includes(LATEST_RELEASE.name) && (release === ALL || release === LATEST_RELEASE.name);
  const note =
    range.value === "24h" && release === ALL ? `${formatCount(events)} events, ${formatCount(eventsBefore)} the day before` : `${formatCount(events)} events`;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setActive((current) => Math.min(last, Math.max(0, (current ?? last) + step)));
  };

  const legend = lead && (
    <ul className="flex flex-wrap justify-end gap-x-4 gap-y-1 pt-0.5 text-sm text-muted-foreground">
      <LegendItem color={LEAD}>{lead.issue.id}</LegendItem>
      {events > lead.events && <LegendItem color={REST}>Everything else</LegendItem>}
    </ul>
  );

  return (
    <section>
      <SectionTitle note={note} action={legend}>
        Errors over time
      </SectionTitle>

      <div className="mt-9 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
        <div className="flex h-60 flex-col justify-between text-right text-xs text-muted-foreground tabular-nums">
          {[max, max / 2, 0].map((value) => (
            <span key={value} className="-my-2 leading-4">
              {formatCount(value)}
            </span>
          ))}
        </div>

        <div
          role="slider"
          tabIndex={0}
          aria-label="Errors over time, use the arrow keys to read each bar"
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={active ?? last}
          aria-valuetext={`${bucketLabel(active ?? last, range)}: ${totals[active ?? last]} events`}
          onKeyDown={onKeyDown}
          onFocus={() => setActive((current) => current ?? last)}
          onBlur={() => setActive(null)}
          onPointerLeave={() => setActive(null)}
          className="ring-focus relative h-60 touch-pan-y rounded-md"
        >
          <div aria-hidden className="absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2].map((line) => (
              <span key={line} className="h-px bg-[hsl(var(--grid))]" />
            ))}
          </div>
          {hasRelease && <ReleaseMark hours={rangeHours(range)} />}
          <div className="absolute inset-0 flex">
            {totals.map((total, i) => (
              <Column key={i} lead={leadAt(i)} total={total} max={max} isActive={i === active} onEnter={() => setActive(i)} />
            ))}
          </div>

          {!events && <p className="absolute inset-0 grid place-content-center text-sm text-muted-foreground">No errors in this period</p>}

          {active !== null && (
            <div
              className="pointer-events-none absolute top-3 z-10 w-44 rounded-xl border border-border bg-popover p-3 text-sm shadow-lg"
              style={tooltipPosition(active, range.buckets)}
            >
              <p className="text-xs text-muted-foreground">{bucketLabel(active, range)}</p>
              {lead && (
                <p className="mt-1.5 flex justify-between">
                  {lead.issue.id} <b className="font-semibold">{formatCount(leadAt(active))}</b>
                </p>
              )}
              <p className="mt-1 flex justify-between">
                All events <b className="font-semibold">{formatCount(totals[active])}</b>
              </p>
            </div>
          )}
        </div>

        <div className="relative col-start-2 mt-2.5 h-4 text-xs whitespace-nowrap text-muted-foreground">
          {axisTicks(range).map(({ label, position }) => (
            <span key={label} className="absolute -translate-x-1/2 last:data-end:-translate-x-full" data-end={position === 100 || undefined} style={{ left: `${position}%` }}>
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
