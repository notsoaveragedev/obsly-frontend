import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";
import { StatusDot } from "@/components/ui/status-dot";
import type { Project } from "@/lib/mock/projects";
import { formatCount, formatPercent } from "@/lib/overview/format";
import { isHealthy, type ProjectHealth as Health } from "@/lib/overview/summary";
import { environmentsOf } from "@/lib/projects/health";

function describe(events: number) {
  if (!events) return "no errors";
  return `${formatCount(events)} ${events === 1 ? "event" : "events"}`;
}

type RowProps = { project: Project; dot: React.ReactNode; note: string; children: React.ReactNode };

function Row({ project: { id, name, platform }, dot, note, children }: RowProps) {
  return (
    <li className="border-t border-border last:border-b">
      <Link href={`/projects/${id}`} className="ring-focus group flex items-center gap-3 rounded-lg py-3.5">
        {dot}
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium underline-offset-4 group-hover:underline">{name}</span>
          <span className="block text-sm text-muted-foreground">
            {platform}, {note}
          </span>
        </span>
        {children}
      </Link>
    </li>
  );
}

function ActiveRow({ project, health }: { project: Project; health: Health }) {
  const isFine = isHealthy(health);
  return (
    <Row
      project={project}
      dot={<StatusDot tone={isFine ? "ok" : "warning"} label={isFine ? "Healthy" : "Needs attention"} />}
      note={describe(health.events)}
    >
      <span className="text-lg font-semibold tracking-tight tabular-nums">{formatPercent(health.crashFree, 1)}</span>
    </Row>
  );
}

function WaitingRow({ project }: { project: Project }) {
  return (
    <Row project={project} dot={<StatusDot tone="off" label="Waiting" />} note="nothing sent yet">
      <span className="text-sm font-medium text-primary">Finish setup</span>
    </Row>
  );
}

type ProjectHealthProps = { projects: Project[]; health: Health[] };

export function ProjectHealth({ projects, health }: ProjectHealthProps) {
  const healthOf = (project: Project) => health.find(({ name }) => name === project.id);
  const waiting = projects.filter(({ id }) => !environmentsOf(id).length);

  return (
    <section>
      <SectionTitle note="Sessions that ended without a crash">Projects</SectionTitle>
      <ul>
        {projects.map((project) => {
          const own = healthOf(project);
          return own && <ActiveRow key={project.id} project={project} health={own} />;
        })}
        {waiting.map((project) => (
          <WaitingRow key={project.id} project={project} />
        ))}
      </ul>
    </section>
  );
}
