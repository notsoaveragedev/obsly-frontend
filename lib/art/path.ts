import { addGrain, clamp, mix, pick, seeded, type Ctx, type PacedPainter } from "./brush";
import { slopeOf, type Curve, type Point } from "./bristles";
import { noise } from "./noise";

const FIELD = [
  ["#0c1552", "#101f7a", "#0f1c6c"],
  ["#101f7a", "#14268f", "#1a2fa8"],
  ["#1a2fa8", "#1f3acb", "#2340dc"],
  ["#2340dc", "#3553ee", "#2946e6"],
  ["#3e5cf5", "#5b76f6", "#6d86f5"],
];
const EDGE = ["#8ea4ff", "#a9baff", "#5b76f6", "#bfccff"];
const LIGHT = ["#ffffff", "#f7f4ee", "#ffffff", "#dfe6ff", "#c3d0ff"];
const HEAT = ["#cb310b", "#a82708", "#f2512a"];
const EMBER = ["#a82708", "#7c1d08", "#0c1552"];
const SAMPLES = 90;

// comes in at our feet, winds uphill and gets thinner with distance
const walk = (w: number, h: number): Curve => (t) => ({
  x: w * (0.3 + t * 0.34 + Math.sin(t * 8.4 + 0.3) * 0.27 * (1 - t * 0.62)),
  y: h * mix(1.04, 0.2, Math.max(t, 0) ** 0.82),
});
const pathWidth = (t: number, w: number) => w * mix(0.1, 0.018, t ** 0.8);

export const paintField: PacedPainter = function* (ctx, w, h) {
  const random = seeded(33);
  const curve = walk(w, h);
  const samples = Array.from({ length: SAMPLES }, (_, i) => ({ ...curve(i / SAMPLES), slope: slopeOf(curve, i / SAMPLES) }));
  ctx.fillStyle = "#14268f";
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";
  const count = Math.round((w * h) / 19);
  for (let i = 0; i < count; i++) {
    const x = random() * w;
    const y = random() * h;
    let nearest = samples[0];
    let distance = Infinity;
    for (const sample of samples) {
      const away = Math.hypot(sample.x - x, (sample.y - y) * 1.5);
      if (away < distance) [nearest, distance] = [sample, away];
    }
    // the field bends around the path and calms down away from it
    const close = clamp(1 - distance / (w * 0.42));
    const furrow = Math.sin(distance * 0.16) * 0.7;
    const tone = clamp(Math.round(close * 2.2 + furrow + noise(x * 0.012, y * 0.012) * 2.4 - 0.4 + random() * 0.8), 0, 4);
    const angle = Math.atan2(nearest.slope.y, nearest.slope.x) + (noise(x * 0.007, y * 0.007) - 0.5) * 1.5;
    const reach = (7 + random() * 13) * mix(0.6, 1.25, y / h);
    ctx.strokeStyle = pick(FIELD[tone], random);
    ctx.lineWidth = (1.6 + random() * 5) * mix(0.65, 1.2, y / h);
    ctx.beginPath();
    ctx.moveTo(x - Math.cos(angle) * reach, y - Math.sin(angle) * reach);
    ctx.lineTo(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach);
    ctx.stroke();
    if (i % 150 === 0) yield i / count;
  }
  addGrain(ctx, w, h, 0.03);
};

// the ground splits where the path stops
function* paintBreak(ctx: Ctx, at: Point, w: number, random: () => number) {
  const crack = Array.from({ length: 10 }, (_, i) => {
    const along = (i + random() * 0.8) / 4.9 - 1;
    return {
      x: at.x + along * w * 0.17,
      y: at.y - along * w * 0.035 + (random() - 0.5) * 13,
      open: 0.3 + 3.6 * Math.max(0, 1 - along * along),
    };
  });
  for (let i = 0; i < 260; i++) {
    const from = Math.floor(random() * 9);
    const t = random();
    const open = mix(crack[from].open, crack[from + 1].open, t);
    const x = mix(crack[from].x, crack[from + 1].x, t);
    const y = mix(crack[from].y, crack[from + 1].y, t) + (random() + random() - 1) * open * 3.4;
    const slope = (crack[from + 1].y - crack[from].y) / (crack[from + 1].x - crack[from].x);
    const reach = 2 + random() * 5;
    ctx.strokeStyle = pick(open > 1.6 ? HEAT : EMBER, random);
    ctx.lineWidth = 1 + random() * 2;
    ctx.beginPath();
    ctx.moveTo(x - reach, y - slope * reach);
    ctx.lineTo(x + reach, y + slope * reach);
    ctx.stroke();
    yield 0.88 + i / 2200;
  }
  ctx.fillStyle = "#0a0a0c";
  ctx.beginPath();
  for (const { x, y, open } of crack) ctx.lineTo(x, y - open * 0.6);
  for (const { x, y, open } of crack.reverse()) ctx.lineTo(x, y + open * 0.6);
  ctx.fill();
}

export const paintPath: PacedPainter = function* (ctx, w, h) {
  const random = seeded(27);
  const curve = walk(w, h);
  ctx.lineCap = "round";
  const count = 2000;
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const { x, y } = curve(t);
    const slope = slopeOf(curve, t);
    const side = (random() - 0.5) * 1.25;
    const offset = side * pathWidth(t, w);
    const reach = mix(17, 5, t) * (0.5 + random() * 0.8);
    ctx.strokeStyle = pick(Math.abs(side) + random() * 0.2 > 0.55 ? EDGE : LIGHT, random);
    ctx.lineWidth = mix(5.5, 2, t) * (0.4 + random() * 0.8);
    ctx.beginPath();
    ctx.moveTo(x - slope.y * offset - slope.x * reach, y + slope.x * offset - slope.y * reach);
    ctx.lineTo(x - slope.y * offset + slope.x * reach, y + slope.x * offset + slope.y * reach);
    ctx.stroke();
    yield t * 0.88;
  }
  yield* paintBreak(ctx, curve(0.985), w, random);
};
