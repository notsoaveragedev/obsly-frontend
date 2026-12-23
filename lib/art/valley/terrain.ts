import { crest, noise, smoothstep } from "../noise";

// ground distance: z = 1 at our feet, FAR at the last mountains
export const NEAR = 1.1;
export const FAR = 22;

export const riverX = (z: number) => Math.sin(z * 0.62 + 0.5) * 0.12 * z ** 0.95 - 0.12 * z + 0.1;
export const riverWidth = (z: number) => 0.1 + 0.035 * z;

// the one hill that breaks
const BROKEN_HILL = { x: 1.25, z: 4.4, height: 0.74, spreadX: 1.45, spreadZ: 1.5 };

function brokenHill(x: number, z: number) {
  const { x: cx, z: cz, height, spreadX, spreadZ } = BROKEN_HILL;
  return height * Math.exp(-(((x - cx) / spreadX) ** 2) - ((z - cz) / spreadZ) ** 2);
}

export function groundHeight(x: number, z: number) {
  const fromRiver = Math.abs(x - riverX(z)) - riverWidth(z);
  const bank = smoothstep(0, 1.1 + z * 0.16, fromRiver);
  const mountains = smoothstep(7, 17, z);
  const folds = crest(x * 0.4 + 3.1, z * 0.34) ** 1.4 * 0.7 + crest(x * 0.85 + z * 0.3 + 8, z * 0.6) * 0.24 + noise(x * 2.1, z * 1.2) * 0.07;
  const peaks = 0.62 + noise(x * 0.23 + 1.4, z * 0.2) * 0.9;
  const hills = bank * folds * peaks * (0.8 + mountains * 3.1);
  return hills + brokenHill(x, z) * smoothstep(0, 0.6, fromRiver) * (0.7 + crest(x * 1.15 + z * 0.35, z * 0.7) * 0.42);
}

const zigzag = (v: number) => Math.abs((v % 2) - 1) * 2 - 1;

// jagged line down the shaded side of the broken hill
export const fissureX = (z: number) => 1.5 + (z - 3.4) * 0.3 + zigzag(z * 2.3) * 0.07 + zigzag(z * 6.1 + 0.4) * 0.025;
export const FISSURE = { from: 2.75, to: 4.2 };
