"use client";

import { PaintedPanel } from "@/components/painted-panel";
import { useInView } from "@/lib/use-in-view";
import { fissureLine, riverLane } from "./river";

// phones get their own picture instead of a slice of the wide one
const PICTURES = [
  { name: "wide", width: 1600, height: 780 },
  { name: "tall", width: 440, height: 490 },
];
const GLINTS = [
  { lane: -0.55, seconds: 15, delay: -4 },
  { lane: 0.1, seconds: 19, delay: -13 },
  { lane: 0.6, seconds: 23, delay: -8 },
];

export function HeroStage() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      role="img"
      aria-label="A painting of a wide blue valley. A bright river winds towards us between the hills, and one hill in shadow is split by a thin red fissure."
      className="hero-stage"
      data-paused={!inView}
    >
      {PICTURES.map(({ name, ...size }) => (
        <div key={name} className="hero-picture" data-picture={name}>
          <div className="hero-layer hero-layer-sky">
            <PaintedPanel art="valleySky" {...size} seconds={0.9} className="hero-clouds object-top" />
          </div>
          <div className="hero-layer hero-layer-far">
            <PaintedPanel art="valleyFar" {...size} seconds={1.5} className="object-top" />
          </div>
          <div className="hero-layer hero-layer-near">
            <PaintedPanel art="valleyNear" {...size} seconds={2.1} className="object-top" />
            <svg viewBox={`0 0 ${size.width} ${size.height}`} preserveAspectRatio="xMidYMin slice" className="hero-current" fill="none">
              {GLINTS.map(({ lane, seconds, delay }) => (
                <path
                  key={lane}
                  d={riverLane(size, lane)}
                  pathLength="100"
                  className="hero-glint"
                  style={{ animationDuration: `${seconds}s`, animationDelay: `${delay}s` }}
                />
              ))}
              <path d={fissureLine(size)} pathLength="100" className="hero-ember" />
            </svg>
          </div>
        </div>
      ))}
      <div className="hero-light" />
    </div>
  );
}
