import { RUNS_IN, WORKS_WITH } from "@/lib/landing/stack";
import { ToolRow } from "./tool-row";
import { TornEdge } from "./torn-edge";
import "./band.css";

export function StackBand() {
  return (
    <section aria-labelledby="band-title" className="band-scope overflow-x-clip pt-20 lg:pt-36">
      <div className="relative">
        <span aria-hidden className="band-trigger absolute inset-x-0 top-1/2 h-px" />
        <h2 id="band-title" className="band-line">
          Fits what you run
        </h2>
      </div>
      <div className="relative z-10 bg-(--night)">
        <TornEdge side="top" />
        <div className="landing-wrap pt-10 pb-6 lg:pt-16 lg:pb-10">
          <ToolRow label="Watches your code in" tools={RUNS_IN} />
          <ToolRow label="Works with" tools={WORKS_WITH} />
        </div>
        <TornEdge side="bottom" />
      </div>
    </section>
  );
}
