import { seeded } from "@/lib/art/brush";

const WIDTH = 1440;
const STEP = 9;

// a jagged line across the top, closed off along the bottom
export function tornPath(seed: number, base: number, roughness: number, height: number) {
  const random = seeded(seed);
  let path = `M0 ${height}`;
  for (let x = 0; x <= WIDTH + STEP; x += STEP) {
    const wave = Math.sin(x * 0.011 + seed) * 5 + Math.sin(x * 0.037) * 2.5;
    path += `L${x} ${(base + wave + (random() - 0.5) * roughness).toFixed(1)}`;
  }
  return `${path}L${WIDTH + STEP} ${height}Z`;
}
