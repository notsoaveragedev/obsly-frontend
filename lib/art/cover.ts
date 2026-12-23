import { addGrain, clamp, mix, pick, seeded, type Ctx, type PacedPainter } from "./brush";
import { pullBrush } from "./bristles";
import { noise } from "./noise";

// still water with light on it, dark to bright
const WATER = [
  ["#0c1552", "#101f7a", "#14268f"],
  ["#1a2fa8", "#1f3acb", "#14268f"],
  ["#2340dc", "#3e5cf5", "#3553ee"],
  ["#5b76f6", "#6d86f5", "#8ea4ff"],
  ["#a9baff", "#bfccff", "#dfe6ff"],
  ["#ffffff", "#f7f4ee", "#f2f2ef"],
];
const REEDS = ["#0c1552", "#101f7a", "#1a2fa8", "#101f7a", "#2340dc", "#6d86f5"];
const INK = ["#0a0a0c", "#0a0a0c", "#0c0e1c", "#0a0c18", "#141a3c"];
const BARS = [
  { y: 0.2, from: 0.1, to: 0.74, tilt: -0.03 },
  { y: 0.37, from: 0.3, to: 0.92, tilt: -0.018 },
  { y: 0.66, from: 0.08, to: 0.6, tilt: 0.02 },
  { y: 0.82, from: 0.22, to: 0.84, tilt: -0.024 },
];

// tall grass in the two dark corners
function* paintReeds(ctx: Ctx, w: number, h: number, random: () => number) {
  for (let i = 0; i < 620; i++) {
    const isLeft = random() < 0.6;
    const inward = random() ** 1.5;
    const x = w * (isLeft ? inward * 0.42 : 1 - inward * 0.3);
    const root = h * (isLeft ? 1.02 : 0.42) - random() * h * 0.05;
    const height = h * (0.14 + random() * 0.26) * (1.05 - inward);
    ctx.strokeStyle = pick(REEDS, random);
    ctx.lineWidth = 1.4 + random() * 3;
    ctx.beginPath();
    ctx.moveTo(x, root - random() * height * 0.5);
    ctx.quadraticCurveTo(x, root - height * 0.6, x + (random() - 0.35) * 46, root - height);
    ctx.stroke();
    if (i % 100 === 0) yield 0.99;
  }
}

export const paintWater: PacedPainter = function* (ctx, w, h) {
  const random = seeded(58);
  ctx.fillStyle = "#6d86f5";
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";
  const count = Math.round((w * h) / 18);
  for (let i = 0; i < count; i++) {
    const x = random();
    const y = random();
    const bend = Math.sin(x * 5 + y * 3) * 0.05;
    const ripple = noise(x * 2.6, (y + bend) * 17);
    const patch = noise(x * 2.1 + 7, (y + bend) * 3.4 + 3);
    const sunPath = clamp(1 - Math.abs(x - 0.6 + Math.sin(y * 8) * 0.07) * (3.6 - y * 1.8));
    const value = clamp(ripple * 0.42 + patch * 0.62 + sunPath * 0.5 - 0.3);
    const px = x * w;
    const py = y * h;
    const reach = 6 + random() * 17;
    const lean = Math.cos(x * 5 + y * 3) * -0.3;
    ctx.strokeStyle = pick(WATER[Math.min(5, Math.floor(value * 5.4 + random() * 0.9))], random);
    ctx.lineWidth = 1.6 + random() * mix(3, 5.5, y);
    ctx.beginPath();
    ctx.moveTo(px - reach, py - lean * reach);
    ctx.lineTo(px + reach, py + lean * reach);
    ctx.stroke();
    if (i % 200 === 0) yield i / count;
  }
  yield* paintReeds(ctx, w, h, random);
  addGrain(ctx, w, h, 0.02);
};

export const paintInk: PacedPainter = function* (ctx, w, h) {
  const random = seeded(5);
  ctx.lineCap = "round";
  for (let bar = 0; bar < BARS.length; bar++) {
    const { y, from, to, tilt } = BARS[bar];
    const curve = (t: number) => ({ x: w * mix(from, to, t), y: h * (y + tilt * t) + Math.sin(t * 3 + bar) * 3 });
    for (const along of pullBrush(ctx, curve, random, { width: h * 0.092, colors: INK, steps: 40, dryness: 0.22 })) {
      yield (bar + along) / BARS.length;
    }
  }
};
