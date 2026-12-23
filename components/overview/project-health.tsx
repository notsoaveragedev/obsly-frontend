import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";
import { StatusDot } from "@/components/ui/status-dot";
import { PROJECTS } from "@/lib/mock/projects";
import { formatCount, formatPercent } from "@/lib/overview/format";
import type { ProjectHealth as Health } from "@/lib/overview/summary";

const HEALTHY_FROM = 99.5;

const platformOf = (name: string) => PROJECTS.find((project) => project.name === name)?.platform;

function describe(events: number) {
  if (!events) return "no errors";
  return `${formatCount(events)} ${events === 1 ? "event" : "events"}`;
}

export function ProjectHealth({ projects }: { projects: Health[] }) {
  return (
    <section>
      <SectionTitle note="Sessions that ended without a crash">Projects</SectionTitle>
      <ul>
        {projects.map(({ name, events, crashFree, hasNewCrash }) => {
          const isHealthy = crashFree >= HEALTHY_FROM && !hasNewCrash;
          return (
            <li key={name} className="border-t border-border last:border-b">
              <Link href={`/projects/${name}`} className="ring-focus group flex items-center gap-3 rounded-lg py-3.5">
                <StatusDot tone={isHealthy ? "ok" : "warning"} label={isHealthy ? "Healthy" : "Needs attention"} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium underline-offset-4 group-hover:underline">{name}</span>
                  <span className="block text-sm text-muted-foreground">
                    {platformOf(name)}, {describe(events)}
                  </span>
                </span>
                <span className="text-lg font-semibold tracking-tight tabular-nums">{formatPercent(crashFree, 1)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
