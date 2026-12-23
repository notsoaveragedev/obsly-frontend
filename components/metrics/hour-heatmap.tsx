"use client";

import { useState } from "react";
import Link from "next/link";
import { HeatScale, softShadeOf } from "@/components/ui/heat-scale";
import { SectionTitle } from "@/components/ui/section-title";
import type { HourCell } from "@/lib/metrics/hours";
import { formatCount } from "@/lib/overview/format";
import { cn } from "@/lib/utils";

const HOUR_LABELS = [0, 6, 12, 18];
const COLUMNS = { gridTemplateColumns: "3.5rem repeat(24, minmax(0, 1fr))" };
const STEPS: Record<string, [row: number, hour: number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };

const clock = (hour: number) => `${String(hour % 24).padStart(2, "0")}:00`;
const isSame = (a: HourCell, b: HourCell | null) => a.date === b?.date && a.hour === b.hour;
const timeOf = ({ day, hour }: HourCell) => `${day}, ${clock(hour)} to ${clock(hour + 1)}`;

export function HourHeatmap({ days }: { days: HourCell[][] }) {
  const [hovered, setHovered] = useState<HourCell | null>(null);
  const [picked, setPicked] = useState<HourCell | null>(null);

  const busiest = days.flat().reduce((top, cell) => (cell.events > top.events ? cell : top));
  const shown = hovered ?? picked;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = STEPS[e.key];
    if (!step) return;
    e.preventDefault();
    if (!picked) return setPicked(busiest);
    const row = days.findIndex((cells) => cells[0].date === picked.date);
    setPicked(days[row + step[0]]?.[picked.hour + step[1]] ?? picked);
  };

  return (
    <section>
      <SectionTitle note="Errors in each hour of the last 7 days">When they happen</SectionTitle>
      <div
        role="group"
        tabIndex={0}
        aria-label="Errors by hour. Use the arrow keys to pick an hour."
        onKeyDown={onKeyDown}
        onPointerLeave={() => setHovered(null)}
        className="ring-focus grid gap-0.75 rounded-sm"
      >
        {days.map((cells) => (
          <div key={cells[0].date} className="grid items-center gap-0.75" style={COLUMNS}>
            <span className="text-xs text-muted-foreground">{cells[0].day}</span>
            {cells.map((cell) => (
              <span
                key={cell.hour}
                onPointerEnter={() => setHovered(cell)}
                onClick={() => setPicked(cell)}
                className={cn(
                  "h-6 cursor-pointer rounded-[3px] sm:h-7",
                  softShadeOf(cell.events, busiest.events),
                  isSame(cell, shown) && "outline-2 outline-foreground",
                )}
              />
            ))}
          </div>
        ))}
        <div aria-hidden className="grid gap-0.75 text-xs text-muted-foreground" style={COLUMNS}>
          {HOUR_LABELS.map((hour) => (
            <span key={hour} className="w-0" style={{ gridColumnStart: hour + 2 }}>
              {clock(hour)}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-2 flex min-h-10 flex-wrap items-center justify-between gap-x-4 text-sm text-muted-foreground">
        <p aria-live="polite">
          {shown ? (
            <>
              <b className="font-semibold text-foreground">{formatCount(shown.events)}</b> on {timeOf(shown)}
            </>
          ) : (
            busiest.events ? `The busiest hour was ${timeOf(busiest)}, with ${formatCount(busiest.events)}` : "No errors in the last 7 days"
          )}
          {picked && shown === picked && (
            <Link
              href={`/issues?from=${picked.date}&to=${picked.date}`}
              className="ring-focus ml-2 inline-block rounded-md py-2 font-medium text-primary underline-offset-4 hover:underline"
            >
              See that day
            </Link>
          )}
        </p>
        <HeatScale />
      </div>
    </section>
  );
}
