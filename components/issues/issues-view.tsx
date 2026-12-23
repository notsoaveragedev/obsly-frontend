"use client";

import { useEffect, useRef, useState } from "react";
import { parseISO } from "date-fns";
import { ArrowDownWideNarrow, Download } from "lucide-react";
import { BulkBar } from "@/components/issues/bulk-bar";
import { DateRangeFilter } from "@/components/issues/date-range-filter";
import { ExportMenu } from "@/components/issues/export-menu";
import { IssueList } from "@/components/issues/issue-list";
import { IssueSearch } from "@/components/issues/issue-search";
import { useIssues } from "@/components/issues/issues-provider";
import { useIssueFilters } from "@/components/issues/use-issue-filters";
import { Button } from "@/components/ui/button";
import { MenuPicker } from "@/components/ui/menu-picker";
import { Segmented } from "@/components/ui/segmented";
import { countedBetween, isListed, LISTED_DAYS } from "@/lib/issues/activity";
import type { IssueFilters } from "@/lib/issues/filters";
import { matchesQuery, statusIn, unknownFilter, withStatus } from "@/lib/issues/query";
import { SORTS, sortIssues } from "@/lib/issues/sort";
import type { Issue } from "@/lib/mock/issues";

const STATUSES = [
  { value: "unresolved", label: "Open" },
  { value: "resolved", label: "Resolved" },
  { value: "ignored", label: "Ignored" },
  { value: "all", label: "All" },
];

function findIssues(issues: Issue[], { query, sort, from, to }: IssueFilters) {
  const counted = from && to ? issues.map((issue) => countedBetween(issue, parseISO(from), parseISO(to))) : issues;
  return sortIssues(counted.filter((issue) => issue.events > 0 && matchesQuery(issue, query)), sort);
}

function whyEmpty({ query, to }: IssueFilters) {
  const unknown = unknownFilter(query);
  if (unknown) return `There is no filter called “${unknown}”. Click the search box to see the ones you can use.`;
  if (to && !isListed(parseISO(to))) return `This demo only lists issues from the last ${LISTED_DAYS} days.`;
  return "Nothing matches. Try fewer filters or other dates.";
}

export function IssuesView() {
  const { issues } = useIssues();
  const [filters, setFilters] = useIssueFilters();
  const [picked, setPicked] = useState<string[]>([]);

  const heading = useRef<HTMLHeadingElement>(null);

  const update = (change: Partial<IssueFilters>) => {
    setFilters(change);
    setPicked([]);
  };

  // the bar goes away with the selection, so focus moves to the heading
  const [bulkRuns, setBulkRuns] = useState(0);
  useEffect(() => {
    if (bulkRuns > 0) heading.current?.focus();
  }, [bulkRuns]);

  const finishBulk = () => {
    setPicked([]);
    setBulkRuns((runs) => runs + 1);
  };

  const found = findIssues(issues, filters);
  const elsewhere = findIssues(issues, { ...filters, query: withStatus(filters.query, "all") }).length;
  const selected = found.filter(({ id }) => picked.includes(id));

  return (
    <div className="mx-auto max-w-300">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 ref={heading} tabIndex={-1} className="outline-none text-3xl font-semibold tracking-tight">Issues</h1>
        <div className="flex flex-wrap gap-2">
          <DateRangeFilter from={filters.from} to={filters.to} onChange={update} />
          <ExportMenu
            issues={found}
            trigger={
              <Button size="xl" variant="outline" disabled={!found.length}>
                <Download className="text-muted-foreground" /> Export
              </Button>
            }
          />
        </div>
      </header>

      <div className="mt-6">
        <IssueSearch value={filters.query} onChange={(query) => update({ query })} />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <Segmented label="Status" className="max-sm:w-full" options={STATUSES} value={statusIn(filters.query)} onChange={(status) => update({ query: withStatus(filters.query, status) })} />
        <p aria-live="polite" className="text-sm text-muted-foreground sm:ml-auto">
          {found.length} {found.length === 1 ? "issue" : "issues"}, {filters.from ? "events in these dates" : "events since first seen"}
        </p>
        <MenuPicker label="Sort by" icon={ArrowDownWideNarrow} options={SORTS} value={filters.sort} onChange={(sort) => update({ sort })} />
      </div>

      <div className="mt-6">
        {found.length ? (
          <IssueList issues={found} selected={selected.map(({ id }) => id)} onSelect={setPicked} />
        ) : (
          <div className="rounded-xl bg-muted px-5 py-10 text-center">
            <p className="font-medium">No issues here</p>
            <p className="mx-auto mt-1 max-w-[48ch] text-sm text-muted-foreground">{elsewhere > 0 ? "What you are looking for has another status." : whyEmpty(filters)}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {elsewhere > 0 && (
                <Button size="xl" onClick={() => update({ query: withStatus(filters.query, "all") })}>
                  Show {elsewhere} with another status
                </Button>
              )}
              <Button size="xl" variant="outline" onClick={() => update({ query: "", from: null, to: null })}>
                Clear all filters
              </Button>
            </div>
          </div>
        )}
      </div>
      {selected.length > 0 && <BulkBar issues={selected} onDone={finishBulk} />}
    </div>
  );
}
