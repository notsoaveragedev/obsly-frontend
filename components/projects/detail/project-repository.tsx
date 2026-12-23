"use client";

import { useState } from "react";
import { GitHubMark } from "@/components/brand-marks";
import { useProjects } from "@/components/projects/projects-provider";
import { RepoDialog } from "@/components/projects/repo-dialog";
import { SectionTitle } from "@/components/ui/section-title";
import type { Project } from "@/lib/mock/projects";

export function ProjectRepository({ project: { id, name, repo, branch } }: { project: Project }) {
  const { linkRepo } = useProjects();
  const [isPicking, setIsPicking] = useState(false);

  const pickButton = (
    <button
      type="button"
      aria-label={repo ? "Change repository" : "Link a repository"}
      onClick={() => setIsPicking(true)}
      className="ring-focus -my-2 rounded-md py-2 text-sm font-medium whitespace-nowrap text-primary underline-offset-4 hover:underline"
    >
      {repo ? "Change" : "Link a repository"}
    </button>
  );

  return (
    <section>
      <SectionTitle note="Used to find the commit behind an error" action={pickButton}>
        Repository
      </SectionTitle>
      <div className="flex items-center gap-3 border-y border-border py-3.5">
        <GitHubMark size={20} />
        {repo ? (
          <div className="min-w-0 flex-1">
            <p className="font-medium break-words">{repo}</p>
            <p className="text-sm text-muted-foreground">{branch} branch</p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">None linked, so Obsly cannot suggest a commit.</p>
        )}
      </div>
      <RepoDialog
        open={isPicking}
        onOpenChange={setIsPicking}
        title={`Link a repository to ${name}`}
        description="Obsly reads its commits to find the change behind an error."
        action="Link"
        onPick={(picked) => linkRepo(id, picked.full)}
      />
    </section>
  );
}
