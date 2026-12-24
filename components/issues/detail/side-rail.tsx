"use client";

import { useIssueActions } from "@/components/issues/use-issue-actions";
import { useSettings } from "@/components/settings/settings-provider";
import { Avatar } from "@/components/ui/avatar";
import { BarPlot } from "@/components/ui/bar-plot";
import { PlotRow } from "@/components/ui/plot-frame";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import type { Commit, IssueDetail } from "@/lib/mock/issue-details/types";
import type { Issue } from "@/lib/mock/issues";
import { LATEST_RELEASE } from "@/lib/mock/overview";
import { formatCount } from "@/lib/overview/format";
import { hoursAgo, RANGES, timeline } from "@/lib/overview/timeline";

const [DAY, , WEEK] = RANGES;
// labels that are not a plain word
const LABELS: Record<string, string> = { os: "OS", url: "URL" };
const ALWAYS = { fromHoursAgo: Infinity, toHoursAgo: 0 };

function EventsOverTime({ issue }: { issue: Issue }) {
  const range = hoursAgo(issue.firstSeen) < 24 ? DAY : WEEK;
  const { values, total } = timeline(issue, range, ALWAYS);
  const isFromLatest = issue.release === LATEST_RELEASE.name;

  return (
    <section>
      <SectionTitle note={`${formatCount(total)} events, ${range.label.toLowerCase()}`}>Events over time</SectionTitle>
      <div className={isFromLatest ? "mt-9" : "mt-6"}>
        <BarPlot
          label="Events over time"
          range={range}
          totals={values}
          lead={values}
          mark={isFromLatest ? { label: `${LATEST_RELEASE.name} released`, hoursAgo: LATEST_RELEASE.fromHoursAgo } : undefined}
          isNarrow
          className="h-36"
        >
          {(i) => <PlotRow label="Events" value={formatCount(values[i])} />}
        </BarPlot>
      </div>
    </section>
  );
}

function LikelyCommit({ issue, commit }: { issue: Issue; commit: Commit }) {
  const { assign } = useIssueActions();
  const { people } = useSettings();
  const author = people.find(({ id }) => id === commit.author)!;
  const isAssigned = issue.assignee === author.id;

  return (
    <section>
      <SectionTitle note="The change most likely behind this">Likely commit</SectionTitle>
      <div className="rounded-xl border border-border p-4">
        <p className="font-medium text-pretty">{commit.title}</p>
        <p className="mt-1 font-mono text-xs break-all text-muted-foreground">
          {commit.hash}, {commit.file}
        </p>
        <p className="mt-3 flex items-center gap-2.5 text-sm">
          <Avatar initials={author.initials} src={author.photo} size={28} /> {author.name}
          <span className="text-muted-foreground">{commit.when}</span>
        </p>
        {!author.hasLeft && (
          <Button size="xl" variant="outline" className="mt-4 w-full" disabled={isAssigned} onClick={() => assign([issue.id], author)}>
            {isAssigned ? `Assigned to ${author.name}` : `Assign to ${author.name}`}
          </Button>
        )}
      </div>
    </section>
  );
}

function Details({ issue, tags }: { issue: Issue; tags: IssueDetail["tags"] }) {
  const rows = {
    project: issue.project,
    environment: issue.env,
    "caught by code": issue.handled ? "yes" : "no",
    ...tags,
  };

  return (
    <section>
      <SectionTitle note="From the latest event">Details</SectionTitle>
      <dl className="text-sm">
        {Object.entries(rows).map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 border-t border-border py-2.5 last:border-b">
            <dt className="text-muted-foreground first-letter:uppercase">{LABELS[label] ?? label}</dt>
            <dd className="min-w-0 text-right break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function SideRail({ issue, detail }: { issue: Issue; detail: IssueDetail }) {
  return (
    <aside aria-label="About this issue" className="space-y-10">
      <EventsOverTime issue={issue} />
      <LikelyCommit issue={issue} commit={detail.commit} />
      <Details issue={issue} tags={detail.tags} />
    </aside>
  );
}
