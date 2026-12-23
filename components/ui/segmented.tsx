"use client";

import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

type SegmentedProps = {
  // names the group for screen readers
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

// compact toggle for mutually-exclusive filters (status, tabs)
export function Segmented({ label, options, value, onChange, className }: SegmentedProps) {
  return (
    <div role="group" aria-label={label} className={cn("inline-flex items-center gap-0.5 rounded-xl bg-muted p-1", className)}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          aria-pressed={value === opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            "ring-focus h-8 flex-1 rounded-lg px-3 whitespace-nowrap text-sm font-medium transition-colors",
            value === opt.value
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
