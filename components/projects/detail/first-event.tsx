import Link from "next/link";
import { CodeStep } from "@/components/setup/code-step";
import { SectionTitle } from "@/components/ui/section-title";
import type { Project } from "@/lib/mock/projects";
import { frameworkFor, INSTALL, startFiles } from "@/lib/mock/setup";

// a project without events has nothing to chart, so it shows how to get started instead
export function FirstEvent({ project }: { project: Project }) {
  const guide = (
    <Link
      href={`/onboarding?project=${project.id}`}
      className="ring-focus -my-2 rounded-md py-2 text-sm font-medium whitespace-nowrap text-primary underline-offset-4 hover:underline"
    >
      Full setup
    </Link>
  );

  return (
    <section>
      <SectionTitle note="Errors show up here once the app runs with these two steps" action={guide}>
        Send the first event
      </SectionTitle>
      <div className="space-y-6">
        <CodeStep code={INSTALL.npm} what="install command" picker={<h3 className="font-medium">1. Install the SDK</h3>} />
        {startFiles(frameworkFor(project.platform), project.dsn).map(({ what, code }, i) => (
          <CodeStep key={what} code={code} what={what} picker={i === 0 && <h3 className="font-medium">2. Start it before the rest of your app</h3>} />
        ))}
      </div>
    </section>
  );
}
