import { Search } from "lucide-react";
import { ISSUES } from "@/lib/mock/issues";
import { cn } from "@/lib/utils";
import { AppShell } from "../ui/app-shell";
import { Panel } from "../ui/panel";
import { Tag } from "../ui/tag";
import { Trend } from "../ui/trend";

const FILTERS = ["is:unresolved", "release:2.14.0"];
const SUGGESTIONS = [
  { key: "browser:", hint: "safari, chrome, firefox" },
  { key: "environment:", hint: "production, staging" },
  { key: "assignee:", hint: "mara, dev, nobody" },
];
const RETURNED = ISSUES[2];

function IssueTable() {
  return (
    <ul>
      {ISSUES.slice(0, 5).map((issue) => (
        <li key={issue.id} className="grid grid-cols-[1fr_6rem_5rem_4.5rem] items-center gap-5 border-t border-(--line) py-3">
          <div className="min-w-0">
            <p className="flex items-center gap-2">
              <span className={cn("size-2 rounded-full", issue.level === "error" ? "bg-(--vermilion)" : "bg-(--warning)")} />
              <span className="font-medium">{issue.type}</span>
              <Tag>{issue.id}</Tag>
            </p>
            <p className="mt-1 truncate font-mono text-xs text-(--ink-soft)">{issue.culprit}</p>
          </div>
          <Trend values={issue.spark} isError={issue.id === "OBS-4821"} />
          <p className="text-right font-mono text-sm">{issue.events.toLocaleString("en-US")}</p>
          <p className="text-right text-sm text-(--ink-soft)">{issue.users} users</p>
        </li>
      ))}
    </ul>
  );
}

function SearchPanel() {
  return (
    <Panel className="lg:top-64 lg:left-0 lg:w-[25rem]">
      <div className="flex items-center gap-2 rounded-xl border-2 border-(--cobalt) px-3 py-2.5">
        <Search size={16} className="text-(--ink-soft)" />
        {FILTERS.map((filter) => (
          <Tag key={filter} tone="selected" className="text-[0.8125rem]">
            {filter}
          </Tag>
        ))}
        <span className="h-4 w-px bg-(--ink)" />
      </div>
      <ul className="mt-3">
        {SUGGESTIONS.map(({ key, hint }, i) => (
          <li key={key} className={cn("flex justify-between rounded-lg px-3 py-2.5 text-sm", i === 0 && "bg-(--stone)")}>
            <span className="font-mono">{key}</span>
            <span className="text-(--ink-soft)">{hint}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function RegressionPanel() {
  return (
    <Panel title="Back after a release" aside={<Tag>{RETURNED.id}</Tag>} className="lg:top-40 lg:right-0 lg:w-80">
      <p className="text-[0.9375rem] leading-relaxed">
        {RETURNED.type} was marked resolved. It started again after 2.14.0, so it is open once more.
      </p>
      <dl className="mt-4 grid grid-cols-2 border-y border-(--line) py-3">
        <div>
          <dt className="text-xs text-(--ink-soft)">Events</dt>
          <dd className="mt-0.5 font-mono text-lg">{RETURNED.events}</dd>
        </div>
        <div>
          <dt className="text-xs text-(--ink-soft)">Users</dt>
          <dd className="mt-0.5 font-mono text-lg">{RETURNED.users}</dd>
        </div>
      </dl>
      <div className="mt-4 flex gap-2 text-sm font-medium">
        <span className="rounded-lg bg-(--cobalt) px-3.5 py-2 text-white">Assign</span>
        <span className="rounded-lg border border-(--line) px-3.5 py-2">Resolve</span>
      </div>
    </Panel>
  );
}

// the table, redrawn for a phone
function ListPanel() {
  return (
    <Panel isMain title="Issues" aside={<Tag>web-storefront</Tag>} className="lg:hidden">
      <ul>
        {ISSUES.slice(0, 4).map((issue) => (
          <li key={issue.id} className="border-t border-(--line) py-3 last:pb-0">
            <p className="flex items-center gap-2 font-medium">
              <span className={cn("size-2 rounded-full", issue.level === "error" ? "bg-(--vermilion)" : "bg-(--warning)")} />
              {issue.type}
            </p>
            <p className="mt-1 text-sm text-(--ink-soft)">
              {issue.events.toLocaleString("en-US")} events, {issue.users} users
            </p>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function IssuesMock() {
  return (
    <>
      <AppShell page="Issues" title="Issues" note="web-storefront, production">
        <IssueTable />
      </AppShell>
      <SearchPanel />
      <RegressionPanel />
      <ListPanel />
    </>
  );
}
