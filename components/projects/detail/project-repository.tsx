"use client";

import { useState } from "react";
import { GitHubMark } from "@/components/brand-marks";
import { useProjects } from "@/components/projects/projects-provider";
import { RepoDialog } from "@/components/projects/repo-dialog";
import { SectionTitle } from "@/components/ui/section-title";
import type { Project } from "@/lib/mock/projects";

// the linked repository, and a way to pick another one
export function RepositoryRow({ project: { id, name, repo, branch } }: { project: Project }) {
  const { linkRepo } = useProjects();
  const [isPicking, setIsPicking] = useState(false);

  return (
    <div className="flex items-center gap-3 border-y border-border py-3.5">
      <GitHubMark size={20} />
      <div className="min-w-0 flex-1">
        <p className="font-medium break-words">{repo ?? "No repository yet"}</p>
        <p className="text-sm text-muted-foreground">{repo ? `${branch} branch` : "Obsly cannot suggest a commit"}</p>
      </div>
      <button
        type="button"
        aria-label={repo ? "Change repository" : "Link a repository"}
        onClick={() => setIsPicking(true)}
        className="ring-focus -my-2 rounded-md py-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        {repo ? "Change" : "Link"}
      </button>
      <RepoDialog
        open={isPicking}
        onOpenChange={setIsPicking}
        title={`Link a repository to ${name}`}
        description="Obsly reads its commits to find the change behind an error."
        action="Link"
        onPick={(picked) => linkRepo(id, picked.full)}
      />
    </div>
  );
}

export function ProjectRepository({ project }: { project: Project }) {
  return (
    <section>
      <SectionTitle note="Used to find the commit behind an error">Repository</SectionTitle>
      <RepositoryRow project={project} />
    </section>
  );
}
