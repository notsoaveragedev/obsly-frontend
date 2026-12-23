import { mix } from "./brush";

function hash(x: number, y: number) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

const ease = (t: number) => t * t * (3 - 2 * t);

// smooth random hills between 0 and 1
export function noise(x: number, y: number) {
  const cellX = Math.floor(x);
  const cellY = Math.floor(y);
  const u = ease(x - cellX);
  const v = ease(y - cellY);
  const top = mix(hash(cellX, cellY), hash(cellX + 1, cellY), u);
  const bottom = mix(hash(cellX, cellY + 1), hash(cellX + 1, cellY + 1), u);
  return mix(top, bottom, v);
}

// sharp crests instead of round bumps
export const crest = (x: number, y: number) => 1 - Math.abs(noise(x, y) * 2 - 1);

export function smoothstep(from: number, to: number, v: number) {
  const t = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return ease(t);
}
