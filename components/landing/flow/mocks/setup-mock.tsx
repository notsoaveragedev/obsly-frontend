import { Check } from "lucide-react";
import { DSN, INSTALL, startFiles, TEST_CODE } from "@/lib/mock/setup";
import { FIRST_STEPS } from "@/lib/setup/steps";
import { AppShell } from "../ui/app-shell";
import { Panel } from "../ui/panel";
import { Tag } from "../ui/tag";

const [START_FILE] = startFiles("nextjs", DSN);

type StepProps = { number: number; title: string; children: React.ReactNode };

function Step({ number, title, children }: StepProps) {
  return (
    <div className="grid grid-cols-[2rem_1fr] gap-x-3 border-t border-(--line) py-4">
      <span className="grid size-7 place-items-center rounded-full bg-(--cobalt-100) font-mono text-xs font-semibold text-(--cobalt-700)">{number}</span>
      <div>
        <p className="leading-7 font-medium">{title}</p>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  );
}

function TerminalPanel() {
  return (
    <div data-layer className="absolute max-lg:hidden top-72 left-0 w-[25rem] rounded-2xl bg-(--night) p-5 font-mono text-[0.8125rem] leading-7 text-white/60 shadow-[0_24px_48px_-16px_rgb(10_14_50/0.5)]">
      <p className="text-white">
        <span className="text-(--cobalt-400)">$</span> {INSTALL.pnpm}
      </p>
      <p>Packages: +1</p>
      <p>Done in 1.2s</p>
      <p className="mt-3 text-white">
        <span className="text-(--cobalt-400)">$</span> pnpm dev
      </p>
      <p>ready on http://localhost:3000</p>
    </div>
  );
}

function StatusPanel() {
  return (
    <Panel isMain title="First event received" className="lg:top-36 lg:right-0 lg:w-80">
      <p className="text-base text-(--ink-soft) lg:text-sm">
        The test error arrived from localhost:3000.
      </p>
      <ul className="mt-4 space-y-3 border-t border-(--line) pt-4 text-base font-medium lg:text-sm">
        {FIRST_STEPS.map(({ id, title }) => (
          <li key={id} className="flex items-center gap-2.5">
            <span className="grid size-5 place-items-center rounded-full bg-(--cobalt) text-white">
              <Check size={12} strokeWidth={3} />
            </span>
            {title}
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function SetupMock() {
  return (
    <>
      <AppShell page="Setup" title="Set up web-storefront" note="Three steps to your first event">
        <Step number={1} title="Install the SDK">
          <Tag className="text-[0.8125rem]">{INSTALL.npm}</Tag>
        </Step>
        <Step number={2} title="Start it with your app">
          <pre className="rounded-xl bg-(--stone) px-4 py-3 font-mono text-xs leading-6">{START_FILE.code}</pre>
        </Step>
        <Step number={3} title="Check that it works">
          <Tag className="text-[0.8125rem]">{TEST_CODE}</Tag>
        </Step>
      </AppShell>
      <TerminalPanel />
      <StatusPanel />
    </>
  );
}
