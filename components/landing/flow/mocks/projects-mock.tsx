import { GitBranch } from "lucide-react";
import { ISSUES } from "@/lib/mock/issues";
import { PROJECTS } from "@/lib/mock/projects";
import { MEMBERS } from "@/lib/mock/settings";
import { formatCount, formatPercent } from "@/lib/overview/format";
import { RANGES } from "@/lib/overview/timeline";
import { getProjectOverview, stateOf } from "@/lib/projects/health";
import { cn } from "@/lib/utils";
import { AppShell } from "../ui/app-shell";
import { Panel } from "../ui/panel";
import { Tag } from "../ui/tag";

const STOREFRONT = PROJECTS[0];

function ProjectCard({ project }: { project: (typeof PROJECTS)[number] }) {
  const overview = getProjectOverview(ISSUES, project.id, RANGES[0]);
  return (
    <div className="rounded-xl border border-(--line) p-5">
      <p className="flex items-center gap-2 font-medium">
        {project.name}
        <span className={cn("size-2 rounded-full", stateOf(overview) === "healthy" ? "bg-(--resolved)" : "bg-(--warning)")} />
        <Tag className="ml-auto">{project.platform}</Tag>
      </p>
      <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-(--ink-soft)">
        <GitBranch size={13} /> {project.repo ?? "No repo linked"}
      </p>
      <div className="mt-6 grid grid-cols-2 border-t border-(--line) pt-4">
        <p className="font-mono text-lg">
          {formatCount(overview.events)} <span className="font-sans text-xs text-(--ink-soft)">events today</span>
        </p>
        <p className="font-mono text-lg">
          {formatPercent(overview.errorRate, 2)} <span className="font-sans text-xs text-(--ink-soft)">error rate</span>
        </p>
      </div>
    </div>
  );
}

function KeyPanel() {
  return (
    <Panel title="web-storefront key" className="lg:top-80 lg:left-0 lg:w-[26rem]">
      <p className="truncate rounded-xl bg-(--stone) px-3.5 py-3 font-mono text-[0.8125rem]">{STOREFRONT.dsn}</p>
      <div className="mt-4 flex gap-2 text-sm font-medium">
        <span className="rounded-lg bg-(--cobalt) px-3.5 py-2 text-white">Copy key</span>
        <span className="rounded-lg border border-(--line) px-3.5 py-2">Replace key</span>
      </div>
      <p className="mt-4 text-sm text-(--ink-soft)">Replacing a key stops the old one from sending events.</p>
    </Panel>
  );
}

function PeoplePanel() {
  return (
    <Panel isMain title="People" aside={<Tag>{MEMBERS.length} members</Tag>} className="lg:top-32 lg:right-0 lg:w-[21.5rem]">
      <ul>
        {MEMBERS.map((member) => (
          <li key={member.id} className="flex items-center gap-3 border-t border-(--line) py-2.5 text-base lg:text-sm">
            <span className="grid size-8 place-items-center rounded-full bg-(--cobalt-100) text-xs font-semibold text-(--cobalt-700)">{member.initials}</span>
            <span className="font-medium">{member.name}</span>
            <span className="ml-auto text-(--ink-soft)">{member.role}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function ProjectsMock() {
  return (
    <>
      <AppShell page="Projects" title="Projects" note="4 projects in Acme Inc">
        <div className="grid grid-cols-2 gap-4">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </AppShell>
      <KeyPanel />
      <PeoplePanel />
    </>
  );
}
