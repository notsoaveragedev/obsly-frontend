"use client";

import { useState } from "react";
import { DSN, FRAMEWORKS, INSTALL, startFiles, type Framework } from "@/lib/mock/setup";
import { ChoiceTabs } from "./choice-tabs";
import { CodeLines } from "./code-lines";
import { CopyText } from "./copy-text";

const MANAGERS = Object.keys(INSTALL).map((name) => ({ value: name, label: name }));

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
  const [framework, setFramework] = useState<Framework>("nextjs");
  const [{ code }] = startFiles(framework, DSN);
  return (
    <>
      <div className="flex items-center justify-between border-b border-(--line) p-3">
        <ChoiceTabs label="Framework" options={FRAMEWORKS} value={framework} onChange={(value) => setFramework(value as Framework)} />
        <CopyText text={code} />
      </div>
      <div className="min-h-[18.5rem]">
        <CodeLines code={code} />
      </div>
    </>
  );
}
