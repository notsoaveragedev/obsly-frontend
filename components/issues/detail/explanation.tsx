import { PaintedPanel } from "@/components/painted-panel";
import type { IssueDetail } from "@/lib/mock/issue-details/types";
import type { Issue } from "@/lib/mock/issues";
import { formatCount } from "@/lib/overview/format";

type ExplanationProps = { issue: Issue; detail: IssueDetail };

// the first thing to read: what happened and who it hurts, in plain words
export function Explanation({ issue, detail }: ExplanationProps) {
  const isBreaking = issue.status === "unresolved" && issue.level === "error";
  const art = isBreaking ? "fault" : "night";

  const facts = [
    { label: "Events", value: formatCount(issue.events) },
    { label: "People affected", value: formatCount(issue.users) },
    { label: "First seen", value: issue.firstSeen },
    { label: "Last seen", value: issue.lastSeen },
    { label: "Latest release", value: issue.release },
  ];

  return (
    <section aria-labelledby="what-happened" className="overflow-hidden rounded-3xl border border-border">
      <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,14rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <div className="p-5 sm:p-7">
          <h2 id="what-happened" className="text-lg font-semibold tracking-tight">
            What happened
          </h2>
          <p className="mt-3 max-w-[58ch] text-lg leading-relaxed text-pretty">{detail.summary}</p>
          <p className="mt-3 max-w-[58ch] leading-relaxed text-pretty text-muted-foreground">{detail.impact}</p>
        </div>
        <div className="brand relative h-28 overflow-hidden max-sm:order-first sm:h-auto">
          <PaintedPanel key={art} art={art} width={520} height={400} seconds={1.2} className="absolute inset-0" />
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-px border-t border-border bg-border sm:grid-cols-5">
        {facts.map(({ label, value }) => (
          <div key={label} className="bg-background px-5 py-4 max-sm:last:col-span-2 sm:first:pl-7">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 text-xl font-semibold tracking-tight tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
