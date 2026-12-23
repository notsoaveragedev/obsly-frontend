"use client";

import { createContext, use, useState } from "react";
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
  const [projects, setProjects] = useState(PROJECTS);

  const add = (project: Project) => setProjects((current) => [...current, project]);
  const remove = (id: string) => setProjects((current) => current.filter((project) => project.id !== id));
  const update = (id: string, patch: Partial<Project>) =>
    setProjects((current) => current.map((project) => (project.id === id ? { ...project, ...patch } : project)));

  const replaceKeys = (id: string) => update(id, newKeys(id));
  const linkRepo = (id: string, repo: string) => update(id, { repo, branch: "main" });
  const markTested = (id: string) => update(id, { hasTested: true });

  return <ProjectsContext value={{ projects, add, replaceKeys, linkRepo, markTested, remove }}>{children}</ProjectsContext>;
}

export function useProjects() {
  const store = use(ProjectsContext);
  if (!store) throw new Error("useProjects needs a ProjectsProvider above it");
  return store;
}
