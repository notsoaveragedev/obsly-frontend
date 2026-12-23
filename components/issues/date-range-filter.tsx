"use client";

import { useState } from "react";
import { format, parseISO, startOfMonth, startOfYear, subDays } from "date-fns";
import { CalendarDays, ChevronDown } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { NOW } from "@/lib/mock/now";

const PRESETS = [
  { label: "Today", from: NOW },
  { label: "Last 7 days", from: subDays(NOW, 6) },
  { label: "This month", from: startOfMonth(NOW) },
  { label: "This year", from: startOfYear(NOW) },
];

const toIso = (day: Date) => format(day, "yyyy-MM-dd");

function labelFor(from: string | null, to: string | null) {
  if (!from || !to) return "Any time";
  const last = format(parseISO(to), "MMM d, yyyy");
  return from === to ? last : `${format(parseISO(from), "MMM d")} to ${last}`;
}

type Dates = { from: string | null; to: string | null };

export function DateRangeFilter({ from, to, onChange }: Dates & { onChange: (dates: Dates) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState<DateRange>();

  const onOpenChange = (open: boolean) => {
    if (open) setDraft(from && to ? { from: parseISO(from), to: parseISO(to) } : undefined);
    setIsOpen(open);
  };

  const apply = (dates: Dates) => {
    onChange(dates);
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={onOpenChange}>
      <PopoverTrigger
        render={
          <Button size="xl" variant="outline">
            <CalendarDays className="text-muted-foreground" /> {labelFor(from, to)} <ChevronDown className="text-muted-foreground" />
          </Button>
        }
      />
      <PopoverContent align="end" className="flex max-w-[calc(100vw-2rem)] rounded-2xl max-sm:flex-col">
        <div className="flex gap-1 p-2 max-sm:flex-wrap max-sm:border-b sm:w-40 sm:flex-col sm:border-r border-border">
          {PRESETS.map((preset) => (
            <Button
              key={preset.label}
              variant="ghost"
              size="xl"
              className="sm:justify-start"
              onClick={() => apply({ from: toIso(preset.from), to: toIso(NOW) })}
            >
              {preset.label}
            </Button>
          ))}
          <Button variant="ghost" size="xl" className="sm:justify-start" onClick={() => apply({ from: null, to: null })}>
            Any time
          </Button>
        </div>

        <div className="p-3">
          <Calendar
            className="mx-auto w-fit"
            mode="range"
            today={NOW}
            endMonth={NOW}
            disabled={{ after: NOW }}
            selected={draft}
            onSelect={setDraft}
            defaultMonth={draft?.from ?? NOW}
          />
          <Button
            size="xl"
            className="mt-3 w-full"
            disabled={!draft?.from}
            onClick={() => draft?.from && apply({ from: toIso(draft.from), to: toIso(draft.to ?? draft.from) })}
          >
            Show these days
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
