"use client";

import Link from "next/link";
import { AssignMenu } from "@/components/issues/assign-menu";
import { messageOf, statusLabel, statusTone } from "@/components/issues/status";
import { useIssueActions } from "@/components/issues/use-issue-actions";
import { useSettings } from "@/components/settings/settings-provider";
import { Sparkline } from "@/components/sparkline";
import { Avatar } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { StatusDot } from "@/components/ui/status-dot";
import type { Issue } from "@/lib/mock/issues";
import { formatCount } from "@/lib/overview/format";
import { inGroups, RANGES, timeline } from "@/lib/overview/timeline";
import { cn } from "@/lib/utils";

const WEEK = RANGES[2];
const ALWAYS = { fromHoursAgo: Infinity, toHoursAgo: 0 };

// shared with the header row, so the columns line up
export const COLUMNS = "md:grid-cols-[minmax(0,1fr)_4.5rem_4rem_5rem] xl:grid-cols-[minmax(0,1fr)_7rem_4.5rem_4rem_5rem]";

function Assignee({ issue }: { issue: Issue }) {
  const { assign } = useIssueActions();
  const { members } = useSettings();
  const member = members.find(({ id }) => id === issue.assignee);

  return (
    <AssignMenu
      assignee={issue.assignee}
      onAssign={(next) => assign([issue.id], next)}
      trigger={
        <button
          aria-label={member ? `Assigned to ${member.name}, change` : `Assign ${issue.id}`}
          title={member?.name ?? "Assign"}
          className="ring-focus flex size-10 shrink-0 items-center justify-center rounded-full"
        >
          <Avatar initials={member?.initials ?? ""} src={member?.photo} size={28} tone={member ? undefined : "border border-dashed border-foreground/40"} />
        </button>
      }
    />
  );
}

type IssueRowProps = { issue: Issue; isSelected: boolean; onSelect: () => void };

export function IssueRow({ issue, isSelected, onSelect }: IssueRowProps) {
  const isClosed = issue.status !== "unresolved";

  return (
    <li className={cn("flex items-center border-t border-border last:border-b", isSelected && "bg-(--cobalt-50)")}>
      <Checkbox label={`Select ${issue.id}`} checked={isSelected} onChange={onSelect} />
      <Link
        href={`/issues/${issue.id}`}
        className={cn("ring-focus group grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)] items-center gap-x-6 rounded-lg py-3.5 pl-1", COLUMNS)}
      >
        <span className="min-w-0">
          <span className="flex items-center gap-2.5">
            <StatusDot tone={statusTone(issue)} label={isClosed ? statusLabel(issue) : issue.level} />
            <span className="truncate font-medium underline-offset-4 group-hover:underline">{issue.type}</span>
            <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">{issue.id}</span>
          </span>
          <span className="mt-1 block truncate pl-4.5 text-sm">{messageOf(issue)}</span>
          <span className="mt-1 block truncate pl-4.5 text-xs text-muted-foreground">
            {isClosed && `${statusLabel(issue)}, `}
            {issue.project}, <span className="font-mono">{issue.culprit}</span>
          </span>
          <span className="mt-1.5 block pl-4.5 text-xs text-muted-foreground md:hidden">
            {formatCount(issue.events)} events, {formatCount(issue.users)} users, {issue.lastSeen}
          </span>
        </span>
        <span aria-hidden className="max-xl:hidden">
          <Sparkline data={inGroups(timeline(issue, WEEK, ALWAYS).values, 3)} w={112} h={30} fill={false} />
        </span>
        <span className="text-right font-medium tabular-nums max-md:hidden">
          {formatCount(issue.events)}
          <span className="sr-only"> events</span>
        </span>
        <span className="text-right text-muted-foreground tabular-nums max-md:hidden">
          {formatCount(issue.users)}
          <span className="sr-only"> users</span>
        </span>
        <span className="text-right text-sm text-muted-foreground max-md:hidden">{issue.lastSeen}</span>
      </Link>
      <div className="ml-1 shrink-0 md:ml-4">
        <Assignee issue={issue} />
      </div>
    </li>
  );
}
