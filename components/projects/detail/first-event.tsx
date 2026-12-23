import { CodeBlock } from "@/components/ui/code-block";
import { CopyButton } from "@/components/ui/copy-button";
import { SectionTitle } from "@/components/ui/section-title";
import type { Project } from "@/lib/mock/projects";
import { INSTALL } from "@/lib/mock/setup";

const startCode = ({ platform, dsn }: Project) => `import { Obsly } from "@obsly/sdk/${platform === "React" ? "react" : "node"}";

Obsly.init({
  dsn: "${dsn}",
  environment: "production",
});`;

function Step({ title, what, code }: { title: string; what: string; code: string }) {
  return (
    <li className="min-w-0">
      <div className="mb-2 flex items-center justify-between gap-4">
        <h3 className="font-medium">{title}</h3>
        <CopyButton text={code} label="Copy" what={what} className="min-h-9 px-2.5 text-sm" />
      </div>
      <CodeBlock code={code} />
    </li>
  );
}

// a project without events has nothing to chart, so it shows how to get started instead
export function FirstEvent({ project }: { project: Project }) {
  return (
    <section>
      <SectionTitle note="Errors show up here once the app runs with these two steps">Send the first event</SectionTitle>
      <ol className="space-y-6">
        <Step title="1. Install the SDK" what="install command" code={INSTALL.npm} />
        <Step title="2. Start it before the rest of your app" what="start code" code={startCode(project)} />
      </ol>
    </section>
  );
}
