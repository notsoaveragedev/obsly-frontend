"use client";

import { useState } from "react";
import { useProjects } from "@/components/projects/projects-provider";
import { CopyField } from "@/components/setup/copy-field";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { SectionTitle } from "@/components/ui/section-title";
import type { Project } from "@/lib/mock/projects";

export function ProjectKeys({ project }: { project: Project }) {
  const { replaceKeys } = useProjects();
  const [isReplacing, setIsReplacing] = useState(false);
  const [hasNewKeys, setHasNewKeys] = useState(false);

  const replace = () => {
    replaceKeys(project.id);
    setHasNewKeys(true);
  };

  const replaceButton = (
    <Button size="xl" variant="outline" onClick={() => setIsReplacing(true)}>
      Replace keys
    </Button>
  );

  return (
    <section>
      <SectionTitle note={`Only for ${project.name}`} action={replaceButton}>
        Keys
      </SectionTitle>
      <div className="grid gap-5 lg:grid-cols-2">
        <CopyField label="DSN" note="Goes in your app. It can only send events." value={project.dsn} />
        <CopyField key={project.apiKey} label="API key" note="For scripts and builds. Keep it secret." value={project.apiKey} secret />
      </div>
      <p role="status" className="text-sm font-medium not-empty:mt-4">
        {hasNewKeys && "These are the new keys. Put them in your app, the old ones no longer work."}
      </p>
      <ConfirmDialog
        open={isReplacing}
        onOpenChange={setIsReplacing}
        title={`Replace the keys of ${project.name}?`}
        description="The old keys stop working at once. No errors arrive until your app uses the new ones."
        confirmLabel="Replace keys"
        onConfirm={replace}
      />
    </section>
  );
}
