"use client";

import { useState } from "react";
import Link from "next/link";
import { PaintedPanel } from "@/components/painted-panel";
import { formatValue } from "@/lib/metrics/format";
import type { Explanation } from "@/lib/metrics/explain";
import type { Metric, MetricId } from "@/lib/metrics/metrics";
import { isWorseOverall, type Unusual } from "@/lib/metrics/unusual";
import { ISSUE_DETAILS } from "@/lib/mock/issue-details";
import { bucketName, bucketTime } from "@/lib/overview/axis";
import type { Range } from "@/lib/overview/timeline";

function headlineFor({ id, name, better, values, unit }: Metric, { peak }: Unusual, range: Range) {
  const value = `${formatValue(values[peak], unit)}${id === "errors" ? ` in ${bucketName(range)}` : ""}`;
  return better === "higher" ? `${name} fell to ${value}` : `${name} went up to ${value}`;
}

function reasonsFor({ issue, share, release }: Explanation, id: MetricId, from: string) {
  const counted = id === "crash-free" ? "crashes" : "errors";
  const reasons = [
    share ? `${issue.id} is behind ${Math.round(share)}% of the ${counted} in this window.` : `${issue.id} fits: ${issue.type} in ${issue.culprit}.`,
  ];
  return release ? [`${release} went out just as this began, at ${from}.`, ...reasons] : reasons;
}

function Why({ explanation, id, from }: { explanation: Explanation; id: MetricId; from: string }) {
  const { issue } = explanation;
  const { summary, fix } = ISSUE_DETAILS[issue.id];

  return (
    <div role="status" className="grid gap-x-10 gap-y-5 p-5 sm:p-7 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div>
        <h3 className="font-semibold tracking-tight">The likely cause</h3>
        <p className="mt-2 max-w-[60ch] leading-relaxed text-pretty">{summary}</p>
        <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-pretty text-muted-foreground">
          {issue.status === "resolved" ? (
            "This issue is resolved, so there is nothing left to do."
          ) : (
            <>
              Suggested fix in <span className="font-mono text-xs break-words">{fix.file}</span>. {fix.note}
            </>
          )}
        </p>
      </div>
      <div>
        <h3 className="font-semibold tracking-tight">What points to it</h3>
        <ul className="mt-2">
          {reasonsFor(explanation, id, from).map((reason) => (
            <li key={reason} className="border-t border-border py-2.5 text-sm leading-relaxed last:border-b">
              {reason}
            </li>
          ))}
        </ul>
        <Link
          href={`/issues/${issue.id}`}
          className="ring-focus mt-1.5 -mb-2 inline-block rounded-md py-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Open {issue.id}
        </Link>
      </div>
    </div>
  );
}

type MovementProps = { metric: Metric; unusual: Unusual; explanation: Explanation | null; range: Range };

// what stands out in the chart; the reason is worked out only when someone asks for it
export function Movement({ metric, unusual, explanation, range }: MovementProps) {
  const [isExplained, setIsExplained] = useState(false);
  const from = bucketTime(unusual.from, range);
  const isOver = unusual.to < range.buckets - 1;
  const when = isOver ? `from ${from} to ${bucketTime(unusual.to + 1, range)}` : `since ${from}`;

  return (
    <section aria-label="Unusual movement" className="overflow-hidden rounded-3xl border border-border">
      <div className="brand relative overflow-hidden bg-(--cobalt-deep)!">
        <PaintedPanel art="strata" width={1200} height={220} className="absolute inset-0" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-r from-(--cobalt-deep) via-(--cobalt-deep)/85 via-55% to-(--cobalt-deep)/35 md:to-transparent" />
        <div className="relative flex flex-wrap items-center justify-between gap-x-8 gap-y-4 p-5 text-white sm:p-7">
          <div>
            <h2 className="text-2xl leading-tight font-semibold tracking-tight">{headlineFor(metric, unusual, range)}</h2>
            <p className="mt-1.5 text-white/90">
              Unusual {when}. It is normally around {formatValue(unusual.usual, metric.unit)}.
            </p>
          </div>
          {explanation && (
            <button type="button" aria-expanded={isExplained} onClick={() => setIsExplained((shown) => !shown)} className="brand-button brand-button-light">
              {isExplained ? "Hide the reason" : "Explain this"}
            </button>
          )}
        </div>
      </div>
      {isExplained && explanation && <Why explanation={explanation} id={metric.id} from={from} />}
    </section>
  );
}

// the same place when no moment stands out, so the page still answers the question
export function NoMovement({ metric }: { metric: Metric }) {
  const { name, unit, now, before } = metric;
  return (
    <p className="rounded-3xl border border-border px-5 py-4 text-muted-foreground sm:px-7">
      {isWorseOverall(metric)
        ? `${name} went from ${formatValue(before, unit)} to ${formatValue(now, unit)}. The whole period is different, so no single moment stands out.`
        : "Nothing unusual in this period."}
    </p>
  );
}
