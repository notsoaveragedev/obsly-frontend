import { ActionLink } from "@/components/landing/action-link";
import { PaintedPanel } from "@/components/landing/painted-panel";
import { SIGN_IN, START } from "@/lib/landing/nav";
import { Signals } from "./signals";
import "./closing.css";

export function ClosingSection() {
  return (
    <section aria-labelledby="closing-title" className="relative flex min-h-[46rem] flex-col overflow-clip bg-(--night) lg:min-h-[56rem]">
      <div className="absolute inset-0">
        <PaintedPanel art="dusk" width={1440} height={1000} className="object-fill" />
      </div>
      <Signals />
      <div className="landing-wrap relative pt-8 pb-8 text-white lg:pb-14">
        <h2 id="closing-title" className="landing-h1 max-w-[9.5em]">
          The next crash can explain itself
        </h2>
        <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-white/80 lg:text-xl">
          Add the SDK, break something on purpose and read what comes back.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ActionLink href={START} variant="light">Start free</ActionLink>
          <ActionLink href={SIGN_IN} variant="ghost">
            Sign in
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
