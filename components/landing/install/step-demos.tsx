"use client";

import { useState } from "react";
import { INIT_SNIPPETS, INSTALL } from "@/lib/mock/setup";
import { ChoiceTabs } from "./choice-tabs";
import { CodeLines } from "./code-lines";
import { CopyText } from "./copy-text";

const MANAGERS = Object.keys(INSTALL).map((name) => ({ value: name, label: name }));
const FRAMEWORKS = [
  { value: "nextjs", label: "Next.js" },
  { value: "node", label: "Node" },
  { value: "react", label: "React" },
];

export function PackageDemo() {
  const [manager, setManager] = useState("npm");
  return (
    <>
      <div className="border-b border-(--line) p-3">
        <ChoiceTabs label="Package manager" options={MANAGERS} value={manager} onChange={setManager} />
      </div>
      <div className="p-4 lg:p-5">
        <p className="mb-5 font-mono text-[0.9375rem] whitespace-nowrap">
          <span className="text-(--cobalt)">$</span> {INSTALL[manager]}
        </p>
        <CopyText text={INSTALL[manager]} />
      </div>
    </>
  );
}

export function KeyDemo() {
  const [framework, setFramework] = useState("nextjs");
  const code = INIT_SNIPPETS[framework];
  return (
    <>
      <div className="flex items-center justify-between border-b border-(--line) p-3">
        <ChoiceTabs label="Framework" options={FRAMEWORKS} value={framework} onChange={setFramework} />
        <CopyText text={code} />
      </div>
      <div className="min-h-[18.5rem]">
        <CodeLines code={code} />
      </div>
    </>
  );
}
