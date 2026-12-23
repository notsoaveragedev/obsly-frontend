import type { Overview } from "@/lib/overview/summary";
import { formatCount, formatPercent } from "@/lib/overview/format";

function getStats({ crashFree, errorRate, events, users, open, lead, fresh, returned }: Overview) {
  const fromLead = (value: number) => `${formatCount(value)} from ${lead?.issue.id}`;
  const withoutLead = events ? "all from resolved issues" : "none in this period";

  return [
    { label: "Crash-free sessions", value: formatPercent(crashFree, 1), note: "ended without a crash" },
    { label: "Error rate", value: formatPercent(errorRate, 2), note: "of all requests" },
    { label: "Events", value: formatCount(events), note: lead ? fromLead(lead.events) : withoutLead },
    { label: "Users affected", value: formatCount(users), note: lead ? fromLead(lead.users) : withoutLead },
    { label: "Open issues", value: formatCount(open.length), note: `${fresh.length} new, ${returned.length} came back` },
  ];
}

export function StatBand({ overview }: { overview: Overview }) {
  return (
    <dl className="mt-6 grid grid-cols-2 gap-y-6 sm:grid-cols-6 xl:grid-cols-5">
      {getStats(overview).map(({ label, value, note }) => (
        <div key={label} className="pr-3 first:max-sm:col-span-2 sm:col-span-2 sm:nth-[-n+2]:col-span-3 xl:col-span-1! xl:border-l xl:border-border xl:pl-5 xl:first:border-l-0 xl:first:pl-0">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="mt-1.5">
            <span className="block text-3xl leading-none font-semibold tracking-tight">{value}</span>
            <span className="mt-2 block text-sm text-muted-foreground">{note}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
