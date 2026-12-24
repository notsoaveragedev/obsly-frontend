"use client";

import { startTransition } from "react";
import { useRouter } from "next/navigation";
import { useProjects } from "@/components/projects/projects-provider";
import { DangerRow } from "@/components/ui/danger-row";
import { toast } from "@/components/ui/toast";
import type { Project } from "@/lib/mock/projects";

export function DeleteProject({ project: { id, name } }: { project: Project }) {
  const router = useRouter();
  const { remove } = useProjects();

  const deleteProject = () => {
    // together, so this page is gone before its project is
    startTransition(() => {
      router.push("/projects");
      remove(id);
    });
    toast.success(`${name} deleted`);
  };

  return (
    <DangerRow
      title="Delete this project"
      note="Its issues, events, keys and alert rules go with it."
      action="Delete project"
      confirmTitle={`Delete ${name}?`}
      confirmNote="All of its issues, events, keys and alert rules are deleted. This cannot be undone."
      requireText={name}
      onConfirm={deleteProject}
    />
  );
}
