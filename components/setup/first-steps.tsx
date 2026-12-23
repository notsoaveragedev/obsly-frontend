"use client";

import { useState } from "react";
import { CodeStep } from "@/components/setup/code-step";
import { Segmented } from "@/components/ui/segmented";
import type { Project } from "@/lib/mock/projects";
import { FRAMEWORKS, frameworkFor, hasSdk, INIT_OPTIONS, INSTALL, startFiles, TEST_CODE, type Framework } from "@/lib/mock/setup";

const MANAGERS = Object.keys(INSTALL).map((name) => ({ value: name, label: name }));

export function InstallStep() {
  const [manager, setManager] = useState("npm");
  return (
    <CodeStep code={INSTALL[manager]} what="install command" picker={<Segmented label="Package manager" value={manager} onChange={setManager} options={MANAGERS} />} />
  );
}

export function StartStep({ project }: { project: Project }) {
  const [framework, setFramework] = useState(frameworkFor(project.platform));
  const picker = <Segmented label="Framework" value={framework} onChange={(value) => setFramework(value as Framework)} options={FRAMEWORKS} />;

  return (
    <>
      {!hasSdk(project.platform) && (
        <p className="mb-3 text-sm leading-relaxed">There is no SDK made for {project.platform} yet, so this is the closest one.</p>
      )}
      <div className="space-y-4">
        {startFiles(framework, project.dsn).map(({ what, code }, i) => (
          <CodeStep key={what} code={code} what={what} picker={i === 0 && picker} />
        ))}
      </div>
      <h4 className="mt-6 text-sm font-medium">Options you may want</h4>
      <dl className="mt-2">
        {INIT_OPTIONS.map(({ name, note }) => (
          <div key={name} className="grid gap-x-6 gap-y-0.5 border-t border-border py-2.5 text-sm last:border-b sm:grid-cols-[8rem_minmax(0,1fr)]">
            <dt className="font-mono text-[0.8125rem] leading-5">{name}</dt>
            <dd className="text-muted-foreground">{note}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

const NOTHING_ARRIVED = [
  "Restart the app, so it picks up the start code.",
  "Check that the key in your app belongs to this project.",
  "Turn off your ad blocker for the app, it can stop the request.",
];

export function TestStep() {
  return (
    <CodeStep code={TEST_CODE} what="test code">
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Put it right after the start code, run the app once, then take it out again.</p>
      <h4 className="mt-6 text-sm font-medium">If nothing arrives</h4>
      <ul className="mt-2">
        {NOTHING_ARRIVED.map((check) => (
          <li key={check} className="border-t border-border py-2.5 text-sm leading-relaxed text-muted-foreground last:border-b">
            {check}
          </li>
        ))}
      </ul>
    </CodeStep>
  );
}
