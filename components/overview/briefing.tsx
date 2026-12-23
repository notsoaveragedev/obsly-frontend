import Link from "next/link";
import { PaintedPanel } from "@/components/painted-panel";
import { BRIEFS, CALM_BRIEF } from "@/lib/mock/overview";
import type { Issue } from "@/lib/mock/issues";
import type { IssueActivity, Overview } from "@/lib/overview/summary";
import type { Range } from "@/lib/overview/timeline";

type NoteProps = { label: string; items: IssueActivity[]; empty: string; href?: string; describe: (activity: IssueActivity) => string };

// one line of the summary: what is new, what came back, what stopped
function Note({ label, items, empty, href = "/issues", describe }: NoteProps) {
  const [first] = items;

  return (
    <li className="flex flex-1 flex-col justify-center px-5 py-4 sm:px-6">
      <p className="flex justify-between text-sm text-muted-foreground">
        {label}
        {items.length > 1 && (
          <Link href={href} className="ring-focus rounded-sm font-medium text-primary underline-offset-4 hover:underline">
            All {items.length}
          </Link>
        )}
      </p>
      {first ? (
        <Link href={`/issues/${first.issue.id}`} className="ring-focus group mt-1 rounded-md">
          <span className="flex items-baseline gap-2">
            <span className="truncate font-semibold tracking-tight underline-offset-4 group-hover:underline">{first.issue.type}</span>
            <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">{first.issue.id}</span>
          </span>
          <span className="mt-0.5 block text-sm text-muted-foreground">{describe(first)}</span>
        </Link>
      ) : (
        <p className="mt-1 font-medium text-muted-foreground">{empty}</p>
      )}
    </li>
  );
}

function getBrief(lead?: Issue) {
  if (!lead) return CALM_BRIEF;
  return BRIEFS[lead.id] ?? { title: `${lead.type} is the biggest problem`, body: lead.title };
}

type BriefingProps = { overview: Overview; range: Range };

// the painting tells the state before the words do: a fault when something broke, night when it is quiet
export function Briefing({ overview, range }: BriefingProps) {
  const lead = overview.lead?.issue;
  const brief = getBrief(lead);
  const art = lead?.level === "error" ? "fault" : "night";
  const period = range.label.toLowerCase();

  return (
    <section aria-label="Summary" className="grid overflow-hidden rounded-3xl border border-border lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
      <div className="brand relative flex min-h-80 items-end overflow-hidden">
        <PaintedPanel key={art} art={art} width={820} height={400} seconds={1.2} className="absolute inset-0" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-(--cobalt-deep) via-(--cobalt-deep)/88 via-65% to-(--cobalt-deep)/40 sm:bg-linear-to-r sm:from-(--cobalt-deep)/95 sm:via-(--cobalt-deep)/90 sm:via-68% sm:to-transparent sm:to-100% lg:via-82% xl:via-50% xl:to-82%" />
        <div className="relative p-5 text-white sm:p-7">
          <h2 className="max-w-[18ch] text-3xl leading-[1.04] font-semibold tracking-tight sm:text-[2.5rem]">{brief.title}</h2>
          <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-white/90">{brief.body}</p>
          {lead && (
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link href={`/issues/${lead.id}`} className="brand-button brand-button-light">
                Open {lead.id}
              </Link>
              <Link href="/metrics" className="brand-button brand-button-ghost">
                See metrics
              </Link>
            </div>
          )}
        </div>
      </div>
      <ul className="flex flex-col divide-y divide-border">
        <Note label="New" items={overview.fresh} empty={`Nothing in the ${period}`} describe={({ issue }) => `First seen ${issue.firstSeen}`} />
        <Note
          label="Came back"
          items={overview.returned}
          empty="No resolved issue returned"
          describe={({ issue }) => `Started again after ${issue.release}`}
        />
        <Note label="Resolved" href="/issues?q=is:resolved" items={overview.resolved} empty="Nothing to report" describe={({ issue }) => `Last seen ${issue.lastSeen}`} />
      </ul>
    </section>
  );
}
