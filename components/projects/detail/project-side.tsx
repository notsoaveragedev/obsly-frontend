import Link from "next/link";
import { ProjectRepository } from "@/components/projects/detail/project-repository";
import { Avatar } from "@/components/ui/avatar";
import { SectionTitle } from "@/components/ui/section-title";
import type { Project } from "@/lib/mock/projects";
import { MEMBERS } from "@/lib/mock/settings";

function People({ projectId }: { projectId: string }) {
  // owners see every project, even one added a minute ago
  const members = MEMBERS.filter((member) => member.role === "Owner" || member.projects.includes(projectId));
  const manage = (
    <Link href="/settings" className="ring-focus -my-2 rounded-md py-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
      Manage
    </Link>
  );

  return (
    <section>
      <SectionTitle action={manage}>People</SectionTitle>
      <ul>
        {members.map(({ id, name, role, initials }) => (
          <li key={id} className="flex items-center gap-3 border-t border-border py-2.5 text-sm last:border-b">
            <Avatar initials={initials} size={28} />
            <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
            <span className="text-muted-foreground">{role}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectSide({ project }: { project: Project }) {
  return (
    <aside aria-label="About this project" className="space-y-10">
      <ProjectRepository project={project} />
      <People projectId={project.id} />
    </aside>
  );
}
