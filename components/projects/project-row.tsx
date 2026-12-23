import Link from "next/link";
import { PaintedPanel } from "@/components/painted-panel";
import type { Project } from "@/lib/mock/projects";
import { formatCount, formatPercent } from "@/lib/overview/format";
import type { Overview } from "@/lib/overview/summary";
import { describeProject } from "@/lib/projects/health";

function describeErrors({ events, open }: Overview) {
  if (!events) return "No errors";
  const issues = open.length > 0 && `${formatCount(open.length)} open ${open.length === 1 ? "issue" : "issues"}`;
  return [issues, `${formatCount(events)} events`].filter(Boolean).join(", ");
}

type ProjectRowProps = { project: Project; overview?: Overview };

// a project that needs nothing from you; without an overview it has not sent anything yet
export function ProjectRow({ project, overview }: ProjectRowProps) {
  return (
    <li className="border-t border-border last:border-b">
      <Link href={`/projects/${project.id}`} className="ring-focus group flex items-center gap-4 rounded-lg py-4">
        <span className="block size-14 shrink-0 overflow-hidden rounded-xl">
          <span className="brand block size-full bg-(--cobalt-deep)!">
            <PaintedPanel art={project.cover} width={320} height={320} />
          </span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium underline-offset-4 group-hover:underline">{project.name}</span>
          <span className="mt-0.5 block truncate text-sm text-muted-foreground">{describeProject(project)}</span>
        </span>
        {overview ? (
          <span className="text-right">
            <span className="block text-lg font-semibold tracking-tight tabular-nums">
              {formatPercent(overview.crashFree, 1)}
              <span className="sr-only"> crash-free</span>
            </span>
            <span className="block text-sm text-muted-foreground">{describeErrors(overview)}</span>
          </span>
        ) : (
          <span className="text-sm font-medium text-primary">Finish setup</span>
        )}
      </Link>
    </li>
  );
}
