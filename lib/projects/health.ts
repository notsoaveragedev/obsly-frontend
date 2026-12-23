import type { Issue } from "@/lib/mock/issues";
import type { Project } from "@/lib/mock/projects";
import { TRAFFIC } from "@/lib/mock/overview";
import { ALL, getOverview, isHealthy, type Overview } from "@/lib/overview/summary";
import type { Range } from "@/lib/overview/timeline";

export const environmentsOf = (project: string) => TRAFFIC.filter((row) => row.project === project).map((row) => row.environment);

export const describeProject = ({ id, platform }: Project) => [platform, environmentsOf(id).join(" and ")].filter(Boolean).join(", ");

export type ProjectState = "waiting" | "attention" | "healthy";

// the overview's own numbers, for a single project
export function getProjectOverview(issues: Issue[], project: string, range: Range) {
  const own = issues.filter((issue) => issue.project === project);
  return getOverview(own, { range, environment: ALL, release: ALL }, [project]);
}

export function stateOf({ projects: [health] }: Overview): ProjectState {
  if (!health) return "waiting";
  return isHealthy(health) ? "healthy" : "attention";
}
