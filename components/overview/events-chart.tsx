import { BarPlot } from "@/components/ui/bar-plot";
import { PlotRow } from "@/components/ui/plot-frame";
import { SectionTitle } from "@/components/ui/section-title";
import { LATEST_RELEASE } from "@/lib/mock/overview";
import { formatCount } from "@/lib/overview/format";
import { releasesIn, ALL, type Filters, type Overview } from "@/lib/overview/summary";
import { cn } from "@/lib/utils";

function LegendItem({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <span className={cn("size-2.5 rounded-[3px]", color)} /> {children}
    </li>
  );
}

type EventsChartProps = { overview: Overview; filters: Filters };

export function EventsChart({ overview, filters }: EventsChartProps) {
  const { range, environment, release } = filters;
  const { totals, lead, events, eventsBefore } = overview;

  const hasRelease = events > 0 && releasesIn(environment).includes(LATEST_RELEASE.name) && (release === ALL || release === LATEST_RELEASE.name);
  const note =
    range.value === "24h" && release === ALL ? `${formatCount(events)} events, ${formatCount(eventsBefore)} the day before` : `${formatCount(events)} events`;

  const legend = lead && (
    <ul className="flex flex-wrap justify-end gap-x-4 gap-y-1 pt-0.5 text-sm text-muted-foreground">
      <LegendItem color="bg-(--chart-lead)">{lead.issue.id}</LegendItem>
      {events > lead.events && <LegendItem color="bg-(--chart-rest)">Everything else</LegendItem>}
    </ul>
  );

  return (
    <section>
      <SectionTitle note={note} action={legend}>
        Errors over time
      </SectionTitle>
      <div className="mt-9">
        <BarPlot
          label="Errors over time"
          range={range}
          totals={totals}
          lead={lead?.values ?? []}
          mark={hasRelease ? { label: `${LATEST_RELEASE.name} released`, hoursAgo: LATEST_RELEASE.fromHoursAgo } : undefined}
        >
          {(i) => (
            <>
              {lead && <PlotRow label={lead.issue.id} value={formatCount(lead.values[i])} />}
              <PlotRow label="All events" value={formatCount(totals[i])} />
            </>
          )}
        </BarPlot>
      </div>
    </section>
  );
}
