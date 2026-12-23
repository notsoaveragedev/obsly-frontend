"use client";

import { useReducedMotion } from "motion/react";
import { useInView } from "@/components/landing/use-in-view";
import { CrashWindow } from "./crash-window";
import { PaintedPanel } from "@/components/landing/painted-panel";
import { ShopperPhone } from "./shopper-phone";
import { useExplainDemo } from "./use-explain-demo";

export function Collage() {
  const { ref, inView } = useInView<HTMLDivElement>("-15% 0px");
  const isStill = useReducedMotion();
  const demo = useExplainDemo(inView && !isStill);

  return (
    <div ref={ref} data-paused={!inView} className="explain-collage relative mx-auto h-[35rem] w-[min(82vw,25rem)] lg:h-auto lg:aspect-[5/7] lg:w-[min(30rem,53vh,37vw)]">
      <div className="explain-panel explain-panel-trail">
        <PaintedPanel art="trail" />
      </div>
      <div className="explain-panel explain-panel-fault">
        <PaintedPanel art="fault" />
      </div>
      <div className="explain-panel explain-panel-stack">
        <PaintedPanel art="stack" />
      </div>
      <CrashWindow demo={demo} />
      <div className="explain-phone absolute -right-[6%] -bottom-[7%] w-[26%] lg:w-[30%] lg:-right-[18%] lg:bottom-[-4%]">
        <ShopperPhone phase={demo.phase} />
      </div>
    </div>
  );
}
