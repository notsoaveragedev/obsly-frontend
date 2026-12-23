"use client";

import { useInView } from "@/lib/use-in-view";
import type { Feature } from "./feature-list";
import { FeatureStage } from "./feature-stage";

type FeatureCardProps = Feature & { index: number };

const timeline = (index: number) => `--feature-${index}`;

export function FeatureCard({ index, name, title, titleEnd, body, proof, painting }: FeatureCardProps) {
  const { ref: proofRef, seen } = useInView<HTMLDivElement>("0px 0px -12% 0px");
  return (
    <>
      <span aria-hidden className="feature-marker" style={{ viewTimelineName: timeline(index) }} />
      <article className="feature-card" data-tone={name} style={{ "--next-card": timeline(index + 1) } as React.CSSProperties}>
        <div className="feature-text">
          <h3 className="brand-h3">
            {title} <span className="feature-title-end">{titleEnd}</span>
          </h3>
          <p className="feature-body">{body}</p>
          <div ref={proofRef} data-seen={seen} className="feature-proof-slot">{proof}</div>
        </div>
        <FeatureStage {...painting} />
      </article>
    </>
  );
}
