"use client";

import { useRouter } from "next/navigation";
import { useProjects } from "@/components/projects/projects-provider";
import { RepoDialog } from "@/components/projects/repo-dialog";
import { toast } from "@/components/ui/toast";
import { GITHUB, type Repo } from "@/lib/mock/github";
import { projectFromRepo } from "@/lib/projects/create";

type NewProjectDialogProps = { open: boolean; onOpenChange: (open: boolean) => void };

export function NewProjectDialog({ open, onOpenChange }: NewProjectDialogProps) {
  const router = useRouter();
  const { projects, add } = useProjects();

  const importRepo = (repo: Repo) => {
    const project = projectFromRepo(repo, projects.length);
    add(project);
    router.push(`/projects/${project.id}`);
    toast.success(`${project.name} added`, "Add the SDK to start receiving errors.");
  };

  return (
    <RepoDialog
      open={open}
      onOpenChange={onOpenChange}
      title="New project"
      description={`Pick a repository from ${GITHUB.org} on GitHub. It becomes a project with its own keys.`}
      action="Import"
      onPick={importRepo}
    />
  );
}
