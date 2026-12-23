import { linePath } from "@/lib/landing/chart";
import { HEATMAP } from "@/lib/landing/flow";
import { TIMINGS } from "@/lib/mock/metrics";
import { cn } from "@/lib/utils";
import { AppShell } from "../ui/app-shell";
import { Panel } from "../ui/panel";
import { Tag } from "../ui/tag";

const LATENCY = TIMINGS[0];
const SPIKE_AT = LATENCY.anomalies[0].i;
const BOX = { w: 770, h: 250, min: 0, max: 4000 };
const LINE_COLORS: Record<string, string> = { p99: "var(--cobalt-deep)", p95: "var(--cobalt)", p50: "var(--cobalt-200)" };
const HEAT_COLORS = ["bg-(--stone)", "bg-(--cobalt-100)", "bg-(--cobalt-200)", "bg-(--cobalt-400)", "bg-(--cobalt)"];

function LatencyChart() {
  const spikeX = (SPIKE_AT / (LATENCY.series[0].data.length - 1)) * BOX.w;
  const spikeY = BOX.h - (LATENCY.series[0].data[SPIKE_AT] / BOX.max) * BOX.h;
  return (
    <svg viewBox={`0 0 ${BOX.w} ${BOX.h + 26}`} className="mt-5 w-full" fill="none" aria-hidden>
      {[0, 1, 2, 3].map((row) => (
        <path key={row} d={`M0 ${(row * BOX.h) / 3}H${BOX.w}`} stroke="var(--line)" strokeDasharray="3 5" />
      ))}
      <rect x={spikeX - 10} width="150" height={BOX.h} fill="var(--stone)" />
      {LATENCY.series.map((line) => (
        <path key={line.key} d={linePath(line.data, BOX)} stroke={LINE_COLORS[line.key]} strokeWidth="2.4" strokeLinejoin="round" />
      ))}
      <circle cx={spikeX} cy={spikeY} r="6" fill="var(--vermilion)" stroke="#fff" strokeWidth="2.5" />
      <text x={spikeX} y={BOX.h + 20} textAnchor="middle" fontSize="12" fill="var(--ink-soft)" fontFamily="var(--font-mono)">
        14:05
      </text>
    </svg>
  );
}

function HeatmapPanel() {
  return (
    <Panel isMain title="Errors by hour" className="lg:top-72 lg:left-0 lg:w-[27rem]">
      <div className="space-y-[3px]">
        {HEATMAP.map(({ day, hours }) => (
          <div key={day} className="flex items-center gap-[3px]">
            <span className="w-9 text-xs text-(--ink-soft)">{day}</span>
            {hours.map(({ level, isSpike }, hour) => (
              <span key={hour} className={cn("aspect-square flex-1 rounded-[3px]", isSpike ? "bg-(--cobalt-deep)" : HEAT_COLORS[level])} />
            ))}
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-(--ink-soft)">Thursday, 14:00 to 17:00 stands out.</p>
    </Panel>
  );
}

function ExplainPanel() {
  return (
    <Panel title="Why did this move?" className="lg:top-32 lg:right-0 lg:w-[21rem]">
      <p className="text-[0.9375rem] leading-relaxed">
        p95 went from 720 ms to 2.3 s at 14:05, the same minute errors rose on /checkout. The database ran out of free connections.
      </p>
      <p className="mt-4 text-xs text-(--ink-soft)">Based on</p>
      <p className="mt-1.5 flex gap-1.5">
        <Tag tone="selected">errors.total</Tag>
        <Tag tone="selected">queue.depth</Tag>
      </p>
    </Panel>
  );
}

export function MetricsMock() {
  return (
    <>
      <AppShell page="Metrics" title={LATENCY.name} note="Production, last 24 hours">
        <div className="flex items-end gap-8">
          <p className="font-mono text-4xl tracking-tight">842ms</p>
          {LATENCY.series.map((line) => (
            <p key={line.key} className="flex items-center gap-2 pb-1 font-mono text-sm text-(--ink-soft)">
              <span className="h-0.5 w-4" style={{ background: LINE_COLORS[line.key] }} /> {line.label}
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
