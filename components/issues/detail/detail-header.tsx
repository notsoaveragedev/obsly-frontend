"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { BellOff, Check, ChevronLeft, Download, Ellipsis, MessageCircleQuestion, RotateCcw } from "lucide-react";
import { AssignMenu } from "@/components/issues/assign-menu";
import { ExportMenu } from "@/components/issues/export-menu";
import { IgnoreMenu } from "@/components/issues/ignore-menu";
import { useIssues } from "@/components/issues/issues-provider";
import { messageOf, statusLabel, statusTone } from "@/components/issues/status";
import { useIssueActions } from "@/components/issues/use-issue-actions";
import { Avatar } from "@/components/ui/avatar";
import { useSettings } from "@/components/settings/settings-provider";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { StatusDot } from "@/components/ui/status-dot";
import { toast } from "@/components/ui/toast";
import type { Issue } from "@/lib/mock/issues";

const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied");
  } catch {
    toast.error("The link could not be copied", "Copy it from the address bar instead.");
  }
};

type DetailHeaderProps = { issue: Issue; onAsk: () => void };

function Actions({ issue, onAsk }: DetailHeaderProps) {
  const { resolve, resolveInNextRelease, ignore, reopen, assign } = useIssueActions();
  const ids = [issue.id];
  const { members } = useSettings();
  const member = members.find(({ id }) => id === issue.assignee);

  // the pressed button disappears when the status changes, so focus moves to the one that replaces it
  const main = useRef<HTMLButtonElement>(null);
  const shownStatus = useRef(issue.status);
  useEffect(() => {
    if (shownStatus.current !== issue.status) main.current?.focus();
    shownStatus.current = issue.status;
  }, [issue.status]);

  return (
    <div className="flex flex-wrap gap-2">
      {issue.status === "unresolved" ? (
        <>
          <Button ref={main} size="xl" onClick={() => resolve(ids)}>
            <Check /> Resolve
          </Button>
          <IgnoreMenu
            onIgnore={(until) => ignore(ids, until)}
            trigger={
              <Button size="xl" variant="outline">
                <BellOff className="text-muted-foreground" /> Ignore
              </Button>
            }
          />
        </>
      ) : (
        <Button ref={main} size="xl" variant="outline" onClick={() => reopen(ids)}>
          <RotateCcw className="text-muted-foreground" /> Reopen
        </Button>
      )}
      <AssignMenu
        assignee={issue.assignee}
        onAssign={(next) => assign(ids, next)}
        trigger={
          <Button size="xl" variant="outline">
            <Avatar initials={member?.initials ?? ""} src={member?.photo} size={22} tone={member ? undefined : "border border-dashed border-foreground/40"} />
            {member?.name ?? "Assign"}
          </Button>
        }
      />
      <Button size="xl" variant="outline" onClick={onAsk}>
        <MessageCircleQuestion className="text-muted-foreground" /> Ask
      </Button>
      <ExportMenu
        issues={[issue]}
        trigger={
          <Button size="icon-xl" variant="outline" aria-label="Export this issue">
            <Download className="text-muted-foreground" />
          </Button>
        }
      />
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button size="icon-xl" variant="outline" aria-label="More actions">
              <Ellipsis className="text-muted-foreground" />
            </Button>
          }
        />
        <DropdownMenuContent align="end" className="min-w-56">
          {issue.status === "unresolved" && (
            <DropdownMenuItem onClick={() => resolveInNextRelease(ids)}>Resolve in the next release</DropdownMenuItem>
          )}
          <DropdownMenuItem onClick={copyLink}>Copy link</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export function DetailHeader({ issue, onAsk }: DetailHeaderProps) {
  const { listHref } = useIssues();

  return (
    <header>
      <Link
        href={listHref}
        className="ring-focus -ml-1 inline-flex h-10 items-center gap-1 rounded-lg pr-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronLeft size={17} /> All issues
      </Link>
      <div className="mt-2 space-y-5">
        <div>
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted-foreground">
            <StatusDot tone={statusTone(issue)} label={issue.level} />
            <span className="font-medium text-foreground">{statusLabel(issue)}</span>
            <span className="font-mono text-xs">{issue.id}</span>
            <span>{issue.project}</span>
            <span>{issue.env}</span>
          </p>
          <h1 className="mt-2 text-2xl leading-tight font-semibold tracking-tight text-balance break-words sm:text-3xl">{messageOf(issue)}</h1>
          <p className="mt-2 text-sm break-words text-muted-foreground">
            {issue.type} in <span className="font-mono">{issue.culprit.replace(" in ", ", ")}</span>
          </p>
        </div>
        <Actions issue={issue} onAsk={onAsk} />
      </div>
    </header>
  );
}
