import { FISSURE, fissureX, groundHeight, riverWidth, riverX } from "@/lib/landing/art/valley/terrain";
import { project, viewFor } from "@/lib/landing/art/valley/view";

const POINTS = 48;

type Size = { width: number; height: number };

function linePath(size: Size, from: number, to: number, xAt: (z: number) => number) {
  const view = viewFor(size.width, size.height);
  const points = Array.from({ length: POINTS + 1 }, (_, i) => {
    const z = from * (to / from) ** (i / POINTS);
    const x = xAt(z);
    const { px, py } = project(view, x, groundHeight(x, z), z);
    return `${px.toFixed(1)} ${py.toFixed(1)}`;
  });
  return `M${points.join("L")}`;
}

// lane runs from -1 on one bank to 1 on the other
export const riverLane = (size: Size, lane: number) => linePath(size, 5.4, 2, (z) => riverX(z) + riverWidth(z) * lane);
export const fissureLine = (size: Size) => linePath(size, FISSURE.to - 0.15, FISSURE.from + 0.15, fissureX);
