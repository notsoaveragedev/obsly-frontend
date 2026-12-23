import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PaintedPanel } from "@/components/painted-panel";
import { StatusDot } from "@/components/ui/status-dot";
import { BRIEFS } from "@/lib/mock/overview";
import type { Project } from "@/lib/mock/projects";
import { formatCount, formatPercent } from "@/lib/overview/format";
import type { Overview } from "@/lib/overview/summary";
import { inGroups } from "@/lib/overview/timeline";
import { describeProject } from "@/lib/projects/health";

// the shape of the last day, without an axis
function DayBars({ totals }: { totals: number[] }) {
  const max = Math.max(...totals, 1);
  return (
    <div aria-hidden className="flex h-16 items-end gap-[3px] border-b border-border">
      {totals.map((total, i) => (
        <span key={i} className="flex-1 rounded-t-[3px] bg-(--chart-lead)" style={{ height: `${(total / max) * 100}%` }} />
      ))}
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-xl font-semibold tracking-tight tabular-nums">{value}</dd>
    </div>
  );
}

type ProjectPanelProps = { project: Project; overview: Overview };

// a project in trouble: how bad it is, and the one issue to open first
export function ProjectPanel({ project, overview }: ProjectPanelProps) {
  const { lead, events, open, totals, crashFree } = overview;

  return (
    <li className="overflow-hidden rounded-3xl border border-border">
      <div className="brand h-32 overflow-hidden sm:h-40">
        <PaintedPanel art={project.cover} width={640} height={320} />
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-xl font-semibold tracking-tight">
          <Link href={`/projects/${project.id}`} className="ring-focus rounded-sm underline-offset-4 hover:underline">
            {project.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{describeProject(project)}</p>

        <dl className="mt-5 grid grid-cols-3 gap-4">
          <Fact label="Crash-free" value={formatPercent(crashFree, 1)} />
          <Fact label="Events" value={formatCount(events)} />
          <Fact label="Open issues" value={formatCount(open.length)} />
        </dl>
        <div className="mt-5">
          <DayBars totals={inGroups(totals, 2)} />
        </div>

        {lead && (
          <Link href={`/issues/${lead.issue.id}`} className="ring-focus group mt-5 -mb-1 flex min-h-12 items-center gap-3 rounded-lg">
            <StatusDot tone={lead.issue.level} label={lead.issue.level} />
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-pretty underline-offset-4 group-hover:underline">{BRIEFS[lead.issue.id]?.title ?? lead.issue.type}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">
                Fix <span className="font-mono text-xs">{lead.issue.id}</span> first
              </span>
            </span>
            <ChevronRight size={17} className="shrink-0 text-muted-foreground" />
          </Link>
        )}
      </div>
    </li>
  );
}
