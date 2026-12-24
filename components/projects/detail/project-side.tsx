import Link from "next/link";
import { ProjectRepository } from "@/components/projects/detail/project-repository";
import { useSettings } from "@/components/settings/settings-provider";
import { Avatar } from "@/components/ui/avatar";
import { SectionTitle } from "@/components/ui/section-title";
import type { Project } from "@/lib/mock/projects";
import { canSee } from "@/lib/settings/members";

function ManageLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} aria-label={label} className="ring-focus -my-2 rounded-md py-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
      Manage
    </Link>
  );
}

function Alerts({ projectId }: { projectId: string }) {
  const rules = useSettings().alertRules.filter(({ project }) => project === projectId);

  return (
    <section>
      <SectionTitle action={<ManageLink href="/settings/alerts" label="Manage alert rules" />}>Alert rules</SectionTitle>
      <ul>
        {rules.map(({ id, name, isActive }) => (
          <li key={id} className="flex items-center gap-3 border-t border-border py-2.5 text-sm last:border-b">
            <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
            <span className="text-muted-foreground">{isActive ? "On" : "Off"}</span>
          </li>
        ))}
        {!rules.length && <li className="border-y border-border py-2.5 text-sm text-muted-foreground">No rules yet</li>}
      </ul>
    </section>
  );
}

function People({ projectId }: { projectId: string }) {
  const members = useSettings().members.filter((member) => canSee(member, projectId));

  return (
    <section>
      <SectionTitle action={<ManageLink href="/settings/members" label="Manage people" />}>People</SectionTitle>
      <ul>
        {members.map(({ id, name, role, initials, photo }) => (
          <li key={id} className="flex items-center gap-3 border-t border-border py-2.5 text-sm last:border-b">
            <Avatar initials={initials} src={photo} size={28} />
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
      <Alerts projectId={project.id} />
      <People projectId={project.id} />
    </aside>
  );
}
