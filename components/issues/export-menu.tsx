"use client";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { downloadIssues } from "@/lib/issues/export";
import type { Issue } from "@/lib/mock/issues";

type ExportMenuProps = { trigger: React.ReactElement; issues: Issue[] };

export function ExportMenu({ trigger, issues }: ExportMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={trigger} />
      <DropdownMenuContent align="end" className="min-w-52">
        <DropdownMenuItem onClick={() => downloadIssues(issues, "csv")}>CSV, for a spreadsheet</DropdownMenuItem>
        <DropdownMenuItem onClick={() => downloadIssues(issues, "json")}>JSON, for a script</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
