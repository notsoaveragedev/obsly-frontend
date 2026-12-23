export type Ctx = CanvasRenderingContext2D;
// paints a few strokes at a time and yields how far along it is, from 0 to 1
export type PacedPainter = (ctx: Ctx, w: number, h: number) => Generator<number | undefined, void>;
export type Painter = ((ctx: Ctx, w: number, h: number) => void) | PacedPainter;

export const TAU = Math.PI * 2;
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

// seeded, so every visit paints the same picture
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick<T>(items: T[], random: () => number): T {
  return items[Math.floor(random() * items.length)];
}

function noiseTile(strength: number) {
  const size = 200;
  const tile = document.createElement("canvas");
  tile.width = size;
  tile.height = size;
  const ctx = tile.getContext("2d")!;
  const image = ctx.createImageData(size, size);
  const random = seeded(99);
  for (let i = 0; i < image.data.length; i += 4) {
    const value = random() < 0.5 ? 0 : 255;
    image.data[i] = value;
    image.data[i + 1] = value;
    image.data[i + 2] = value;
    image.data[i + 3] = random() * 255 * strength;
  }
  ctx.putImageData(image, 0, 0);
  return tile;
}

export function addGrain(ctx: Ctx, w: number, h: number, strength = 0.16) {
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  ctx.scale(0.5, 0.5);
  ctx.fillStyle = ctx.createPattern(noiseTile(strength * 3), "repeat")!;
  ctx.fillRect(0, 0, w * 2, h * 2);
  ctx.restore();
}

// dark gaps between dots, like a coarse print screen
export function addHalftone(ctx: Ctx, w: number, h: number, color: string, pitch = 3.5) {
  const tile = document.createElement("canvas");
  const size = Math.round(pitch * 8);
  tile.width = size;
  tile.height = size;
  const g = tile.getContext("2d")!;
  g.fillStyle = color;
  g.fillRect(0, 0, size, size);
  g.globalCompositeOperation = "destination-out";
  g.beginPath();
  g.arc(size / 2, size / 2, size * 0.46, 0, TAU);
  g.fill();
  ctx.save();
  ctx.scale(1 / 8, 1 / 8);
  ctx.fillStyle = ctx.createPattern(tile, "repeat")!;
  ctx.fillRect(0, 0, w * 8, h * 8);
  ctx.restore();
}
