"use client";

import { Clock, Server, Tag } from "lucide-react";
import { MenuPicker } from "@/components/ui/menu-picker";
import { ALL, ENVIRONMENTS, releasesIn, type Filters } from "@/lib/overview/summary";
import { RANGES } from "@/lib/overview/timeline";

type OverviewFiltersProps = { filters: Filters; onChange: (filters: Filters) => void };

const withAll = (label: string, short: string, values: string[]) => [
  { value: ALL, label, short },
  ...values.map((value) => ({ value, label: value })),
];

// one row that applies to everything on the page
export function OverviewFilters({ filters, onChange }: OverviewFiltersProps) {
  const setRange = (value: string) => onChange({ ...filters, range: RANGES.find((range) => range.value === value) ?? RANGES[0] });

  const setEnvironment = (environment: string) => {
    const isStillThere = releasesIn(environment).includes(filters.release);
    onChange({ ...filters, environment, release: isStillThere ? filters.release : ALL });
  };

  return (
    <div className="flex flex-wrap gap-1.5 sm:gap-2">
      <MenuPicker label="Time range" icon={Clock} value={filters.range.value} onChange={setRange} options={RANGES} />
      <MenuPicker
        label="Environment"
        icon={Server}
        value={filters.environment}
        onChange={setEnvironment}
        options={withAll("All environments", "Environment", ENVIRONMENTS)}
      />
      <MenuPicker
        label="Release"
        icon={Tag}
        value={filters.release}
        onChange={(release) => onChange({ ...filters, release })}
        options={withAll("All releases", "Release", releasesIn(filters.environment))}
      />
    </div>
  );
}
