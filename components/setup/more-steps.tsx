"use client";

import { useState } from "react";
import { RepositoryRow } from "@/components/projects/detail/project-repository";
import { CodeStep } from "@/components/setup/code-step";
import { CopyField } from "@/components/setup/copy-field";
import { Segmented } from "@/components/ui/segmented";
import type { Project } from "@/lib/mock/projects";
import { RELEASE_CODE, TRACE_LINES, UPLOADS } from "@/lib/mock/setup";

const TOOLS = Object.keys(UPLOADS).map((name) => ({ value: name, label: name }));

const Words = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</p>
);

export function CodeLinkStep({ project }: { project: Project }) {
  return (
    <>
      <RepositoryRow project={project} />
      <Words>Obsly reads the history to find who last touched the line that failed. It only opens a pull request when you ask for one.</Words>
    </>
  );
}

function ApiKey({ project }: { project: Project }) {
  return (
    <div className="mt-5">
      <CopyField key={project.apiKey} label="OBSLY_API_KEY" note="Set this where your build runs. Never put it in browser code." value={project.apiKey} secret />
    </div>
  );
}

export function SourceMapsStep({ project }: { project: Project }) {
  const [tool, setTool] = useState("Command");
  const { code, note } = UPLOADS[tool];
  return (
    <CodeStep code={code} what="upload code" picker={<Segmented label="Upload with" value={tool} onChange={setTool} options={TOOLS} />}>
      <Words>{note} The maps stay private, only stack traces use them. This step is done after the first upload.</Words>
      <ApiKey project={project} />
    </CodeStep>
  );
}

export function ReleasesStep({ project }: { project: Project }) {
  return (
    <CodeStep code={RELEASE_CODE} what="release command">
      <Words>
        Run it when you deploy, and use the same version as <span className="font-mono text-xs">release</span> in the start code. This step is done after the first release.
      </Words>
      <ApiKey project={project} />
    </CodeStep>
  );
}

export function TracingStep() {
  return (
    <div className="space-y-4">
      <CodeStep code={TRACE_LINES.browser} what="lines to add to the browser start code" />
      <CodeStep code={TRACE_LINES.server} what="line to add to the server start code" />
      <Words>
        The browser then sends a <span className="font-mono text-xs">traceparent</span> header, and both sides show up as one story. This step is done after
        the first request seen on both sides.
      </Words>
    </div>
  );
}
