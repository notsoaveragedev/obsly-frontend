"use client";

import { useReducedMotion } from "motion/react";
import { useInView } from "@/components/landing/use-in-view";
import { AskBox } from "./ask-box";
import { QuestionList } from "./question-list";
import { useAskDemo } from "./use-ask-demo";
import "./ask.css";

export function AskSection() {
  const { ref, inView } = useInView<HTMLElement>("-25% 0px");
  const isStill = useReducedMotion() ?? false;
  const demo = useAskDemo(inView, isStill);

  return (
    <section ref={ref} id="ask" aria-labelledby="ask-title" className="bg-(--stone) py-20 lg:py-32">
      <div className="landing-wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 id="ask-title" className="landing-h2">
            Still unsure? <br className="max-sm:hidden" />
            Ask the crash.
          </h2>
          <p className="max-w-[36ch] text-lg leading-relaxed text-(--ink-soft)">
            Answers come from that issue&apos;s events, breadcrumbs and code. Pick a question or write your own.
          </p>
        </div>
        <div className="mt-10 grid overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_60px_-30px_rgb(10_14_50/0.35)] lg:mt-14 lg:grid-cols-[17rem_1fr]">
          <QuestionList demo={demo} />
          <AskBox demo={demo} />
        </div>
      </div>
    </section>
  );
}
