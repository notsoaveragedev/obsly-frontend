"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ActivityCell, YearActivity } from "@/lib/mock/activity";

const SHADES = ["bg-muted", "bg-(--cobalt-100)", "bg-(--cobalt-200)", "bg-(--cobalt-400)", "bg-(--chart-lead)"];
const STEPS = [0, 0.15, 0.35, 0.6];
const GAP = 3;
const MIN_CELL = 11;
const KEYS: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 };

const shadeOf = (count: number, max: number) => SHADES[count ? STEPS.filter((step) => count / max > step).length : 0];

const countIssues = (count: number) => `${count} ${count === 1 ? "issue" : "issues"}`;

type CalendarHeatmapProps = {
  activity: YearActivity;
  hrefOf: (day: ActivityCell) => string;
};

// one column per week: hovering reads a day out, a click or the arrow keys pick it
export function CalendarHeatmap({ activity: { weeks, months }, hrefOf }: CalendarHeatmapProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<ActivityCell | null>(null);
  const [picked, setPicked] = useState<ActivityCell | null>(null);

  // small screens start at the latest weeks
  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, []);

  const days = weeks.flat().filter((day) => day !== null);
  const busiest = days.reduce((top, day) => (day.count > top.count ? day : top));
  const shown = hovered ?? picked;
  const columns = { gridTemplateColumns: `repeat(${weeks.length}, minmax(${MIN_CELL}px, 1fr))`, gap: GAP };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = KEYS[e.key];
    if (!step) return;
    e.preventDefault();
    const from = picked ? days.indexOf(picked) + step : days.length - 1;
    const next = days[Math.min(days.length - 1, Math.max(0, from))];
    setPicked(next);
    e.currentTarget.querySelector(`[data-date="${next.date}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <div>
      <div ref={scroller} className="-mx-1 overflow-x-auto p-1">
        <div className="grid text-xs text-muted-foreground" style={columns}>
          {months.map(({ label, col }) => (
            <span key={label} className="row-start-1 mb-1.5 w-0 whitespace-nowrap" style={{ gridColumnStart: col + 1 }}>
              {label}
            </span>
          ))}
        </div>
        <div
          role="group"
          tabIndex={0}
          aria-label="Active issues by day. Use the arrow keys to pick a day."
          onKeyDown={onKeyDown}
          onPointerLeave={() => setHovered(null)}
          className="ring-focus grid rounded-sm"
          style={columns}
        >
          {weeks.map((week, column) => (
            <div key={column} className="grid" style={{ gap: GAP }}>
              {week.map((day, row) => (
                <span
                  key={row}
                  data-date={day?.date}
                  onPointerEnter={() => setHovered(day)}
                  onClick={() => setPicked(day)}
                  className={cn(
                    "aspect-square rounded-[3px]",
                    day && ["cursor-pointer", shadeOf(day.count, busiest.count)],
                    day && day === shown && "outline-2 outline-foreground",
                  )}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex min-h-10 flex-wrap items-center justify-between gap-x-4 text-sm text-muted-foreground">
        <p aria-live="polite">
          {shown ? (
            <>
              <b className="font-semibold text-foreground">{countIssues(shown.count)}</b> on {shown.label}{" "}
            </>
          ) : (
            `The busiest day was ${busiest.label}, with ${countIssues(busiest.count)}`
          )}
          {picked && shown === picked && (
            <Link href={hrefOf(picked)} className="ring-focus ml-2 inline-block rounded-md py-2 font-medium text-primary underline-offset-4 hover:underline">
              See them
            </Link>
          )}
        </p>
        <p aria-hidden className="flex items-center gap-1.5">
          Fewer
          {SHADES.map((shade) => (
            <span key={shade} className={cn("size-3 rounded-[3px]", shade)} />
          ))}
          More
        </p>
      </div>
    </div>
  );
}
