import Link from "next/link";
import { Sparkline } from "@/components/sparkline";
import { SectionTitle } from "@/components/ui/section-title";
import { StatusDot } from "@/components/ui/status-dot";
import { formatCount } from "@/lib/overview/format";
import type { IssueActivity } from "@/lib/overview/summary";
import { inGroups } from "@/lib/overview/timeline";

const COLUMNS = "md:grid-cols-[minmax(0,1fr)_5rem_4rem_5.5rem] xl:grid-cols-[minmax(0,1fr)_7rem_5rem_5rem_6rem]";

function IssueRow({ activity: { issue, values, events, users } }: { activity: IssueActivity }) {
  return (
    <li className="border-t border-border last:border-b">
      <Link
        href={`/issues/${issue.id}`}
        className={`ring-focus group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 rounded-lg py-3.5 ${COLUMNS}`}
      >
        <span className="min-w-0">
          <span className="flex items-center gap-2.5">
            <StatusDot tone={issue.level} label={issue.level} />
            <span className="truncate font-medium underline-offset-4 group-hover:underline">{issue.type}</span>
            <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">{issue.id}</span>
          </span>
          <span className="mt-1 block truncate pl-4.5 font-mono text-xs text-muted-foreground">{issue.culprit}</span>
        </span>
        <span aria-hidden className="max-xl:hidden">
          <Sparkline data={inGroups(values, 3)} w={112} h={30} fill={false} />
        </span>
        <span className="text-right font-medium tabular-nums">
          {formatCount(events)}
          <span className="block text-xs font-normal text-muted-foreground md:sr-only"> events</span>
        </span>
        <span className="text-right text-muted-foreground tabular-nums max-md:hidden">{formatCount(users)}</span>
        <span className="text-right text-sm text-muted-foreground max-md:hidden">{issue.lastSeen}</span>
      </Link>
    </li>
  );
}

type TopIssuesProps = { issues: IssueActivity[]; project?: string };

export function TopIssues({ issues, project }: TopIssuesProps) {
  const allIssues = (
    <Link href={project ? `/issues?q=is:unresolved+project:${project}` : "/issues"} className="ring-focus -my-2 rounded-md py-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
      {project ? "All open issues" : "All issues"}
    </Link>
  );

  return (
    <section>
      <SectionTitle note="Open issues with the most events" action={allIssues}>
        Fix first
      </SectionTitle>
      {issues.length ? (
        <>
          <div aria-hidden className={`hidden gap-x-6 pb-2.5 text-right text-sm text-muted-foreground md:grid ${COLUMNS}`}>
            <span className="text-left">Issue</span>
            <span className="text-left max-xl:hidden">Trend</span>
            <span>Events</span>
            <span>Users</span>
            <span>Last seen</span>
          </div>
          <ul>
            {issues.map((activity) => (
              <IssueRow key={activity.issue.id} activity={activity} />
            ))}
          </ul>
        </>
      ) : (
        <p className="rounded-xl bg-muted px-5 py-8 text-muted-foreground">No open issues for this selection.</p>
      )}
    </section>
  );
}
