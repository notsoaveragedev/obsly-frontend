import Link from "next/link";
import { PaintedPanel } from "@/components/painted-panel";
import { BRIEFS } from "@/lib/mock/overview";
import type { Project } from "@/lib/mock/projects";
import type { Overview } from "@/lib/overview/summary";
import { describeProject, type ProjectState } from "@/lib/projects/health";

type ProjectBannerProps = { project: Project; overview: Overview; state: ProjectState };

function sentenceFor({ project, overview: { lead }, state }: ProjectBannerProps) {
  if (state === "waiting") return `Added ${project.createdAt}. It has not sent anything yet.`;
  if (!lead) return "Nothing is open here.";
  return `${BRIEFS[lead.issue.id]?.title ?? lead.issue.type}.`;
}

// the project's own painting, with its name on it
export function ProjectBanner(props: ProjectBannerProps) {
  const { project, overview } = props;
  const { lead, resolved } = overview;
  const hasIssues = Boolean(lead) || resolved.length > 0;

  return (
    <header className="brand relative flex min-h-72 items-end overflow-hidden rounded-3xl bg-(--cobalt-deep)!">
      <PaintedPanel art={project.cover} width={1200} height={400} className="absolute inset-0" />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-(--cobalt-deep) via-(--cobalt-deep)/85 via-60% to-(--cobalt-deep)/20 md:bg-linear-to-r md:via-(--cobalt-deep)/88 md:via-40% md:to-transparent md:to-80%"
      />
      <div className="relative p-5 text-white sm:p-7">
        <p className="text-sm text-white/90">{describeProject(project)}</p>
        <h1 className="mt-1 text-3xl leading-tight font-semibold tracking-tight break-words sm:text-[2.5rem]">{project.name}</h1>
        <p className="mt-2 max-w-[42ch] text-base leading-relaxed text-white/90">{sentenceFor(props)}</p>
        {hasIssues && (
          <div className="mt-5 flex flex-wrap gap-2.5">
            {lead && (
              <Link href={`/issues/${lead.issue.id}`} className="brand-button brand-button-light">
                Open {lead.issue.id}
              </Link>
            )}
            <Link href={`/issues?q=project:${project.id}`} className="brand-button brand-button-ghost">
              All its issues
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
