import { PaintedPanel } from "@/components/landing/painted-panel";
import { INSTALL_STEPS } from "@/lib/landing/install";
import { KeyDemo, PackageDemo } from "./step-demos";
import { TestDemo } from "./test-demo";
import "./install.css";

const DEMOS = { package: PackageDemo, key: KeyDemo, test: TestDemo };

function Step({ id, title, body, art }: (typeof INSTALL_STEPS)[number]) {
  const Demo = DEMOS[id];
  return (
    <li className="install-step">
      <div className="install-words">
        <span aria-hidden className="install-track">
          <span className="install-fill" />
        </span>
        <h3 className="mt-5 text-xl font-semibold tracking-tight lg:text-2xl">{title}</h3>
        <p className="mt-2 max-w-[44ch] leading-relaxed text-(--ink-soft)">{body}</p>
      </div>
      <div className="install-frame">
        <PaintedPanel art={art} width={600} height={560} className="absolute inset-0" />
        <div className="install-window">
          <Demo />
        </div>
      </div>
    </li>
  );
}

export function InstallSection() {
  return (
    <section id="install" aria-labelledby="install-title" className="install-scope landing-wrap pt-20 lg:pt-32">
      <h2 id="install-title" className="landing-h2">
        Three steps to your first caught crash
      </h2>
      <ol className="install-stage">
        {INSTALL_STEPS.map((step) => (
          <Step key={step.id} {...step} />
        ))}
      </ol>
    </section>
  );
}
