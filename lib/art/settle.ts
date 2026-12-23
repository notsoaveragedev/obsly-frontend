import { addGrain, mix, pick, seeded, TAU, type PacedPainter } from "./brush";
import { noise, smoothstep } from "./noise";

const STORM = ["#0c1552", "#101f7a", "#14268f", "#2340dc", "#3e5cf5", "#8ea4ff", "#ffffff", "#dfe6ff"];
const HEAT = ["#cb310b", "#a82708", "#f2512a"];
const CALM = ["#ffffff", "#f7f4ee", "#f1f4ff", "#ffffff", "#e0e7ff"];
const LINES = ["#2340dc", "#1f3acb", "#3553ee", "#1a2fa8", "#101f7a", "#6d86f5"];
const STROKES_PER_SLICE = 250;

const ROWS = 9;
const ROW_ENDS = [0.9, 0.82, 0.88, 0.52, 0.86, 0.91, 0.78, 0.87, 0.44];

// 0 in the storm, 1 where everything lies flat
const calmAt = (x: number, y: number) => smoothstep(0.3, 0.6, y - x * 0.1 + noise(x * 3, y * 3) * 0.12);

export const paintStorm: PacedPainter = function* (ctx, w, h) {
  const random = seeded(64);
  ctx.fillStyle = "#e0e7ff";
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";
  const count = Math.round((w * h) / 20);
  for (let i = 0; i < count; i++) {
    const x = random();
    const y = random();
    const calm = calmAt(x, y);
    const swirl = noise(x * 2.6 + 5, y * 3.1) * TAU * 1.7 + noise(x * 7, y * 7) * 1.6;
    const angle = mix(swirl, 0, calm);
    const reach = mix(9, 24, calm) * (0.5 + random());
    // the heat runs along one thread of the storm
    const thread = Math.abs(noise(x * 2.6 + 5, y * 3.1) - 0.5) < 0.035;
    const isHot = thread && Math.hypot(x - 0.6, y - 0.2) < 0.2 && random() < 0.75;
    const tone = Math.floor(noise(x * 4.2, y * 4.2 + 9) * 6.5 + random() * 2);
    const isSettled = random() < calm;
    ctx.strokeStyle = isHot ? pick(HEAT, random) : isSettled ? pick(CALM, random) : STORM[Math.min(tone, STORM.length - 1)];
    ctx.lineWidth = 1.5 + random() * (isSettled ? 6 : 5);
    const bend = (1 - calm) * (random() - 0.5) * 22;
    ctx.beginPath();
    ctx.moveTo(x * w - Math.cos(angle) * reach, y * h - Math.sin(angle) * reach);
    ctx.quadraticCurveTo(x * w - Math.sin(angle) * bend, y * h + Math.cos(angle) * bend, x * w + Math.cos(angle) * reach, y * h + Math.sin(angle) * reach);
    ctx.stroke();
    if (i % STROKES_PER_SLICE === 0) yield i / count;
  }
  addGrain(ctx, w, h, 0.02);
};

// the storm comes down as nine ruled lines, written one after another
export const paintLines: PacedPainter = function* (ctx, w, h) {
  const random = seeded(8);
  ctx.lineCap = "round";
  for (let row = 0; row < ROWS; row++) {
    const y = mix(0.56, 0.93, row / (ROWS - 1)) * h;
    const loose = (1 - row / (ROWS - 1)) ** 2;
    const from = 0.1 * w;
    const to = ROW_ENDS[row] * w;
    for (let x = from; x < to; x += 5) {
      for (let bristle = 0; bristle < 4; bristle++) {
        const wave = Math.sin(x * 0.021 + row) * 13 * loose;
        const reach = 9 + random() * 13;
        const px = Math.min(x + random() * 6, to - reach);
        const py = y + wave + (random() - 0.5) * 13;
        const slope = Math.cos(x * 0.021 + row) * 13 * 0.021 * loose;
        ctx.strokeStyle = pick(LINES, random);
        ctx.lineWidth = 1 + random() * 3;
        ctx.beginPath();
        ctx.moveTo(px - reach, py - slope * reach);
        ctx.lineTo(px + reach, py + slope * reach);
        ctx.stroke();
      }
      yield (row + (x - from) / (to - from)) / ROWS;
    }
  }
};
