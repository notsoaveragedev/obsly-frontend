"use client";

import { useMemo, useState } from "react";
import { CalendarHeatmap } from "@/components/ui/calendar-heatmap";
import { MenuPicker } from "@/components/ui/menu-picker";
import { SectionTitle } from "@/components/ui/section-title";
import { YEARS, yearActivity } from "@/lib/mock/activity";

const YEAR_OPTIONS = YEARS.map((year) => ({ value: String(year), label: String(year) }));

export function IssueFrequency() {
  const [year, setYear] = useState(YEAR_OPTIONS[0].value);
  const activity = useMemo(() => yearActivity(Number(year)), [year]);

  return (
    <section>
      <SectionTitle
        note="How many different issues had errors each day, across every project"
        action={<MenuPicker label="Year" value={year} onChange={setYear} options={YEAR_OPTIONS} />}
      >
        Active issues by day
      </SectionTitle>
      <CalendarHeatmap key={year} activity={activity} hrefOf={({ date }) => `/issues?from=${date}&to=${date}`} />
    </section>
  );
}
