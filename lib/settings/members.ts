import type { Project } from "@/lib/mock/projects";
import type { Access, Member } from "@/lib/mock/settings";

export const OWNER = "Owner";

// an owner sees every project, whatever is chosen for them
export const canSee = ({ role, access }: Member, projectId: string) => role === OWNER || access === "all" || access.includes(projectId);

export function describeAccess(access: Access, projects: Project[]) {
  if (access === "all") return "All projects";
  const names = projects.filter(({ id }) => access.includes(id)).map(({ name }) => name);
  if (names.length < 2) return names[0] ?? "No projects";
  return `${names.length} projects`;
}

// an organization can never be left without an owner
export const isOnlyOwner = ({ id, role }: Member, members: Member[]) =>
  role === OWNER && !members.some((member) => member.role === OWNER && member.id !== id);

export const initialsOf = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(([letter]) => letter.toUpperCase())
    .join("");
