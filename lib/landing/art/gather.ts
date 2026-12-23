import { clamp, mix, pick, seeded, type PacedPainter } from "./brush";
import { pullBrush, slopeOf, type Curve } from "./bristles";
import { noise } from "./noise";

const PAPER = ["#ffffff", "#f7f4ee", "#f1f4ff", "#ffffff", "#f2f2ef", "#e8edff"];
const MARKS = ["#2340dc", "#3e5cf5", "#1a2fa8", "#6d86f5", "#101f7a"];
const LOADED = ["#2340dc", "#2340dc", "#1f3acb", "#1a2fa8", "#101f7a", "#3553ee", "#8ea4ff"];
const MARK_COUNT = 520;

// one long sweep: down from the top left, round, and out to the right
const sweep = (w: number, h: number): Curve => (t) => ({
  x: w * (0.17 + t * 0.71 + t * t * 0.02),
  y: h * (0.41 + 0.35 * Math.sin(t * 2.25)),
});

export const paintPaper: PacedPainter = function* (ctx, w, h) {
  const random = seeded(15);
  ctx.fillStyle = "#f7f6f2";
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";
  const count = Math.round((w * h) / 40);
  for (let i = 0; i < count; i++) {
    const x = random() * w;
    const y = random() * h;
    const lean = (noise(x * 0.004, y * 0.004) - 0.3) * 1.3;
    const reach = 12 + random() * 26;
    ctx.strokeStyle = pick(PAPER, random);
    ctx.lineWidth = 2 + random() * 7;
    ctx.beginPath();
    ctx.moveTo(x - reach, y - lean * reach);
    ctx.lineTo(x + reach, y + lean * reach);
    ctx.stroke();
    if (i % 250 === 0) yield i / count;
  }
};

export const paintGather: PacedPainter = function* (ctx, w, h) {
  const random = seeded(40);
  const curve = sweep(w, h);
  const mouth = curve(0.04);
  const heading = slopeOf(curve, 0.04);
  ctx.lineCap = "round";

  // the scattered marks come in from far away, turn, and close ranks
  const marks = Array.from({ length: MARK_COUNT }, () => {
    const away = random() ** 0.75;
    const angle = mix(-2.9, 0.25, random());
    return { away, x: mouth.x + Math.cos(angle) * away * w * 0.9, y: mouth.y + Math.sin(angle) * away * h * 0.5 };
  }).sort((a, b) => b.away - a.away);
  for (let i = 0; i < marks.length; i++) {
    const { x, y, away } = marks[i];
    const pull = Math.atan2(mouth.y - y, mouth.x - x);
    const angle = mix(Math.atan2(heading.y, heading.x), pull, clamp(away * 2.4)) + (random() - 0.5) * away * 1.7;
    const reach = 4 + random() * 7;
    ctx.strokeStyle = pick(MARKS, random);
    ctx.lineWidth = 2.5 + random() * 4;
    ctx.beginPath();
    ctx.moveTo(x - Math.cos(angle) * reach, y - Math.sin(angle) * reach);
    ctx.lineTo(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach);
    ctx.stroke();
    yield (i / marks.length) * 0.5;
  }
  for (const along of pullBrush(ctx, curve, random, { width: w * 0.25, colors: LOADED, steps: 90, dryness: 0.26 })) yield 0.5 + along * 0.5;
};
