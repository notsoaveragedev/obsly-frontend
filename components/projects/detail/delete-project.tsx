"use client";

import { startTransition, useState } from "react";
import { useRouter } from "next/navigation";
import { useProjects } from "@/components/projects/projects-provider";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { toast } from "@/components/ui/toast";
import type { Project } from "@/lib/mock/projects";

export function DeleteProject({ project: { id, name } }: { project: Project }) {
  const router = useRouter();
  const { remove } = useProjects();
  const [isDeleting, setIsDeleting] = useState(false);

  const deleteProject = () => {
    // together, so this page is gone before its project is
    startTransition(() => {
      router.push("/projects");
      remove(id);
    });
    toast.success(`${name} deleted`);
  };

  return (
    <section className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
      <div>
        <h2 className="font-semibold tracking-tight">Delete this project</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">Its issues, events and keys go with it.</p>
      </div>
      <Button size="xl" variant="outline" className="text-danger hover:text-danger" onClick={() => setIsDeleting(true)}>
        Delete project
      </Button>
      <ConfirmDialog
        open={isDeleting}
        onOpenChange={setIsDeleting}
        title={`Delete ${name}?`}
        description="All of its issues, events and keys are deleted. This cannot be undone."
        confirmLabel="Delete project"
        destructive
        requireText={name}
        onConfirm={deleteProject}
      />
    </section>
  );
}
