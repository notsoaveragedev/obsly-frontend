import { softShadeOf } from "@/components/ui/heat-scale";
import { linePath } from "@/lib/chart";
import { formatValue } from "@/lib/metrics/format";
import { errorsByHour } from "@/lib/metrics/hours";
import { getMetrics } from "@/lib/metrics/metrics";
import { ISSUES } from "@/lib/mock/issues";
import { MEASURED_PROJECT, type Percentile } from "@/lib/mock/signals";
import { RANGES } from "@/lib/overview/timeline";
import { cn } from "@/lib/utils";
import { AppShell } from "../ui/app-shell";
import { Panel } from "../ui/panel";
import { Tag } from "../ui/tag";

const BOX = { w: 770, h: 250, min: 0, max: 4000 };
const LINES: { percentile: Percentile; color: string }[] = [
  { percentile: "p99", color: "var(--cobalt-deep)" },
  { percentile: "p95", color: "var(--cobalt)" },
  { percentile: "p50", color: "var(--cobalt-200)" },
];

const SHOWN_HOURS = 10;

// the same numbers the app shows
const responseTimes = LINES.map((line) => {
  const metrics = getMetrics({ issues: [], projects: [MEASURED_PROJECT], range: RANGES[0], percentile: line.percentile });
  const { now, values } = metrics.find(({ id }) => id === "response-time")!;
  return { ...line, now, values: values.slice(-SHOWN_HOURS * 2) };
});
const [slowest, slow] = responseTimes;
const PEAK_AT = slowest.values.indexOf(Math.max(...slowest.values));

const DAYS = errorsByHour(ISSUES);
const BUSIEST = Math.max(...DAYS.flat().map(({ events }) => events));

function LatencyChart() {
  const peakX = (PEAK_AT / (slowest.values.length - 1)) * BOX.w;
  const peakY = BOX.h - (slowest.values[PEAK_AT] / BOX.max) * BOX.h;
  return (
    <svg viewBox={`0 0 ${BOX.w} ${BOX.h + 26}`} className="mt-5 w-full" fill="none" aria-hidden>
      {[0, 1, 2, 3].map((row) => (
        <path key={row} d={`M0 ${(row * BOX.h) / 3}H${BOX.w}`} stroke="var(--line)" strokeDasharray="3 5" />
      ))}
      <rect x={peakX - 10} width="110" height={BOX.h} fill="var(--stone)" />
      {responseTimes.map(({ percentile, color, values }) => (
        <path key={percentile} d={linePath(values, BOX)} stroke={color} strokeWidth="2.4" strokeLinejoin="round" />
      ))}
      <circle cx={peakX} cy={peakY} r="6" fill="var(--vermilion)" stroke="#fff" strokeWidth="2.5" />
      <text x={peakX} y={BOX.h + 20} textAnchor="middle" fontSize="12" fill="var(--ink-soft)" fontFamily="var(--font-mono)">
        14:00
      </text>
    </svg>
  );
}

function HeatmapPanel() {
  return (
    <Panel isMain title="Errors by hour" className="lg:top-72 lg:left-0 lg:w-[27rem]">
      <div className="space-y-[3px]">
        {DAYS.map((cells) => (
          <div key={cells[0].date} className="grid grid-cols-[2.75rem_repeat(24,minmax(0,1fr))] items-center gap-[3px]">
            <span className="text-xs whitespace-nowrap text-(--ink-soft)">{cells[0].day}</span>
            {cells.map(({ hour, events }) => (
              <span key={hour} className={cn("aspect-square rounded-[3px]", softShadeOf(events, BUSIEST))} />
            ))}
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-(--ink-soft)">Wednesday from 14:00 stands out.</p>
    </Panel>
  );
}

function ExplainPanel() {
  return (
    <Panel title="Why did this move?" className="lg:top-32 lg:right-0 lg:w-[21rem]">
      <p className="text-[0.9375rem] leading-relaxed">
        p95 went up to 2.3 s at 14:00, as 2.14.0 went out. The database ran out of free connections, so requests had to wait.
      </p>
      <p className="mt-4 text-xs text-(--ink-soft)">Based on</p>
      <p className="mt-1.5 flex gap-1.5">
        <Tag tone="selected">OBS-4790</Tag>
        <Tag tone="selected">2.14.0</Tag>
      </p>
    </Panel>
  );
}

export function MetricsMock() {
  return (
    <>
      <AppShell page="Metrics" title="Response time" note={`${MEASURED_PROJECT}, last ${SHOWN_HOURS} hours`}>
        <div className="flex items-end gap-8">
          <p className="text-4xl font-semibold tracking-tight">{formatValue(slow.now, "ms")}</p>
          {responseTimes.map(({ percentile, color }) => (
            <p key={percentile} className="flex items-center gap-2 pb-1 font-mono text-sm text-(--ink-soft)">
              <span className="h-0.5 w-4" style={{ background: color }} /> {percentile}
            </p>
          ))}
        </div>
        <LatencyChart />
      </AppShell>
      <HeatmapPanel />
      <ExplainPanel />
    </>
  );
}
