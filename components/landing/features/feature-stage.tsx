import type { ArtName } from "@/lib/art";
import { PaintedPanel } from "@/components/painted-panel";

const SIZE = { width: 560, height: 675 };

export type FeaturePainting = { ground: ArtName; strokes: ArtName; seconds: number; label: string };

// the ground is ready early, the strokes that tell the story land once the card is in view
export function FeatureStage({ ground, strokes, seconds, label }: FeaturePainting) {
  return (
    <div role="img" aria-label={label} className="feature-stage">
      <div className="feature-canvas">
        <PaintedPanel art={ground} {...SIZE} />
      </div>
      <div className="feature-canvas">
        <PaintedPanel art={strokes} {...SIZE} seconds={seconds} margin="-22% 0px" className="feature-strokes" />
      </div>
    </div>
  );
}
