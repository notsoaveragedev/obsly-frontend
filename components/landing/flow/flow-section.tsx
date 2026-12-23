"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useInView } from "@/components/landing/use-in-view";
import { FLOW_TABS } from "@/lib/landing/flow";
import { wrap } from "@/lib/landing/tab-strip";
import { cn } from "@/lib/utils";
import { Stage } from "./stage";
import { TabStrip } from "./tab-strip";
import "./flow.css";

const DWELL = 7000;

export function FlowSection() {
  const { ref, inView } = useInView<HTMLDivElement>("-20% 0px");
  const isStill = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isHeld, setIsHeld] = useState(false);
  const [isChosen, setIsChosen] = useState(false);
  const active = wrap(index, FLOW_TABS.length);
  const isPlaying = inView && !isStill && !isHeld && !isChosen;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => setIndex(index + 1), DWELL);
    return () => clearTimeout(timer);
  }, [index, isPlaying]);

  // once someone picks a tab, the tour stops for good
  const select = (next: number) => {
    setIsChosen(true);
    setIndex(next);
  };

  return (
    <section id="flow" aria-labelledby="flow-title" className="overflow-x-clip py-20 lg:py-36">
      <div
        ref={ref}
        data-paused={!inView}
        onPointerEnter={() => setIsHeld(true)}
        onPointerLeave={() => setIsHeld(false)}
        onFocus={() => setIsHeld(true)}
        onBlur={() => setIsHeld(false)}
      >
        <div className="landing-wrap text-center">
          <h2 id="flow-title" className="landing-h2 mx-auto max-w-[13em]">
            From first alert to a drafted fix
          </h2>
          <div className="mx-auto mt-6 mb-8 grid max-w-[34ch] text-lg text-(--ink-soft) lg:max-w-none lg:text-xl">
            {FLOW_TABS.map(({ id, summary }, i) => (
              <p key={id} aria-hidden={i !== active} className={cn("flow-summary text-balance col-start-1 row-start-1", i === active && "flow-summary-on")}>
                {summary}
              </p>
            ))}
          </div>
        </div>
        <TabStrip active={index} onSelect={select} panelId="flow-panel" />
        <Stage id="flow-panel" active={active} />
      </div>
    </section>
  );
}
