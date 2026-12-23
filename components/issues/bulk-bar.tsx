"use client";

import { X } from "lucide-react";
import { AssignMenu } from "@/components/issues/assign-menu";
import { ExportMenu } from "@/components/issues/export-menu";
import { IgnoreMenu } from "@/components/issues/ignore-menu";
import { useIssueActions } from "@/components/issues/use-issue-actions";
import { Button } from "@/components/ui/button";
import type { Issue } from "@/lib/mock/issues";

type BulkBarProps = { issues: Issue[]; onDone: () => void };

// floats over the list while issues are picked
export function BulkBar({ issues, onDone }: BulkBarProps) {
  const { resolve, reopen, ignore, assign } = useIssueActions();
  const ids = issues.map(({ id }) => id);
  const openIds = issues.filter(({ status }) => status === "unresolved").map(({ id }) => id);

  const andClose = (action: () => void) => {
    action();
    onDone();
  };

  return (
    <div
      role="group"
      aria-label="Actions for the picked issues"
      className="sticky bottom-0 z-20 mx-auto mt-6 flex w-fit max-w-full items-center gap-1 max-sm:gap-0 rounded-2xl border border-border bg-popover p-1.5 shadow-xl"
    >
      <p aria-live="polite" className="px-3 text-sm font-medium max-sm:px-2 whitespace-nowrap">
        {issues.length} picked
      </p>
      {openIds.length === 0 ? (
        <Button size="xl" onClick={() => andClose(() => reopen(ids))}>
          Reopen
        </Button>
      ) : (
        <Button size="xl" onClick={() => andClose(() => resolve(openIds))}>
          Resolve
        </Button>
      )}
      <IgnoreMenu onIgnore={(until) => andClose(() => ignore(ids, until))} trigger={<Button size="xl" variant="ghost">Ignore</Button>} />
      <AssignMenu onAssign={(member) => andClose(() => assign(ids, member))} trigger={<Button size="xl" variant="ghost">Assign</Button>} />
      <ExportMenu issues={issues} trigger={<Button size="xl" variant="ghost" className="max-sm:hidden">Export</Button>} />
      <Button size="icon-xl" variant="ghost" aria-label="Clear the selection" onClick={onDone}>
        <X />
      </Button>
    </div>
  );
}
