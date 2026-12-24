"use client";

import { createContext, use, useState } from "react";
import { useSettings } from "@/components/settings/settings-provider";
import { PROJECTS, type Project } from "@/lib/mock/projects";
import { newKeys } from "@/lib/projects/create";

type ProjectsStore = {
  projects: Project[];
  add: (project: Project) => void;
  replaceKeys: (id: string) => void;
  linkRepo: (id: string, repo: string) => void;
  markTested: (id: string) => void;
  remove: (id: string) => void;
};

const ProjectsContext = createContext<ProjectsStore | null>(null);

// one list for the whole app, so a new or deleted project shows on every page
export function ProjectsProvider({ children }: { children: React.ReactNode }) {
  const { change, log } = useSettings();
  const [projects, setProjects] = useState(PROJECTS);

  const add = (project: Project) => {
    setProjects((current) => [...current, project]);
    log({ action: "project.created", target: project.id, metadata: { name: project.name } });
  };
  const remove = (id: string) => {
    setProjects((current) => current.filter((project) => project.id !== id));
    // its alert rules go with it
    change(({ alertRules }) => ({ alertRules: alertRules.filter((rule) => rule.project !== id) }), { action: "project.deleted", target: id });
  };
  const update = (id: string, patch: Partial<Project>) =>
    setProjects((current) => current.map((project) => (project.id === id ? { ...project, ...patch } : project)));

  const replaceKeys = (id: string) => {
    update(id, newKeys(id));
    log({ action: "key.revoked", metadata: { projectId: id } });
    log({ action: "key.created", metadata: { projectId: id } });
  };
  const linkRepo = (id: string, repo: string) => {
    update(id, { repo, branch: "main" });
    log({ action: "project.updated", target: id, metadata: { repo } });
  };
  const markTested = (id: string) => update(id, { hasTested: true });

  return <ProjectsContext value={{ projects, add, replaceKeys, linkRepo, markTested, remove }}>{children}</ProjectsContext>;
}

export function useProjects() {
  const store = use(ProjectsContext);
  if (!store) throw new Error("useProjects needs a ProjectsProvider above it");
  return store;
}
