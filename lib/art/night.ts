import { addGrain, clamp, mix, pick, seeded, type Ctx, type PacedPainter } from "./brush";
import { noise } from "./noise";

// from the glow outwards
const SKY = [
  ["#ffffff", "#f7f4ee", "#ffffff"],
  ["#dfe6ff", "#ffffff", "#c3d0ff"],
  ["#8ea4ff", "#a9baff", "#6d86f5"],
  ["#3e5cf5", "#5b76f6", "#2f4ff0"],
  ["#2340dc", "#1f3acb", "#2f4ff0"],
  ["#1a2fa8", "#16288f", "#1f3acb"],
  ["#101f7a", "#14268f", "#0f1c6c"],
];
const HILLS = ["#0b1450", "#091040", "#101f7a", "#0c1552"];
const WATER = ["#1a2fa8", "#16288f", "#1f3acb", "#101f7a"];
const DEEP = ["#101f7a", "#0f1c6c", "#0c1552"];
const SHINE = ["#ffffff", "#dfe6ff", "#a9baff", "#6d86f5"];

const HEAT = ["#cb310b", "#f2512a", "#a82708", "#ff7a45"];

const SHORE = 0.55;
const CRACK_X = 0.27;
const GLOW = { x: 0.6, y: 0.27 };

const ridge = (x: number) => SHORE - 0.035 - noise(x * 3.2 + 4, 2) * 0.1 - noise(x * 11, 8) * 0.022;

function line(ctx: Ctx, x: number, y: number, angle: number, reach: number) {
  ctx.beginPath();
  ctx.moveTo(x - Math.cos(angle) * reach, y - Math.sin(angle) * reach);
  ctx.lineTo(x + Math.cos(angle) * reach, y + Math.sin(angle) * reach);
  ctx.stroke();
}

// wind that circles the light and straightens out far from it
function skyStroke(ctx: Ctx, w: number, h: number, random: () => number) {
  const x = random() * w;
  const y = random() * h * SHORE;
  const dx = x - GLOW.x * w;
  const dy = (y - GLOW.y * h) * 1.15;
  const distance = Math.hypot(dx, dy) / w;
  const wobble = (noise(x * 0.008, y * 0.011) - 0.5) * 0.16;
  const ring = Math.sin(distance * 44) * 0.55;
  const tone = clamp(Math.round((distance + wobble) * 11.5 + ring + random() * 0.8 - 0.5), 0, SKY.length - 1);
  const around = Math.atan2(dy, dx) + Math.PI / 2;
  const wind = (noise(x * 0.004, y * 0.006) - 0.5) * 1.2;
  const pull = clamp(1.25 - distance * 1.5);
  const angle = Math.atan2(mix(Math.sin(wind), Math.sin(around), pull), mix(Math.cos(wind), Math.cos(around), pull));
  ctx.strokeStyle = pick(SKY[tone], random);
  ctx.lineWidth = 1.6 + random() * 4.6;
  line(ctx, x, y, angle, Math.min(7 + random() * 15, 3 + distance * w * 0.5));
}

function hillStroke(ctx: Ctx, w: number, h: number, random: () => number) {
  const x = random();
  const top = ridge(x);
  const y = mix(top, SHORE + 0.004, random());
  const slope = Math.atan2((ridge(x + 0.01) - ridge(x - 0.01)) * h, 0.02 * w);
  const isLit = y - top < 0.008 && Math.abs(x - GLOW.x) < 0.3 && random() < 0.6;
  ctx.strokeStyle = isLit ? "#6d86f5" : pick(HILLS, random);
  ctx.lineWidth = 1.4 + random() * 3.4;
  line(ctx, x * w, y * h, slope + (isLit ? 0 : 0.5), 4 + random() * 8);
}

// the light comes back in broken pieces on the water
function waterStroke(ctx: Ctx, w: number, h: number, random: () => number) {
  const x = random();
  const depth = random();
  const spread = mix(0.05, 0.2, depth);
  const offset = Math.abs(x - GLOW.x + Math.sin(depth * 30) * 0.018) / spread;
  const isShine = random() < (1 - offset) * mix(0.95, -0.25, depth) * (0.6 + Math.sin(depth * 95) * 0.4);
  const nearness = mix(0.5, 1.5, depth);
  ctx.strokeStyle = pick(isShine ? SHINE : random() < depth * 1.5 ? DEEP : WATER, random);
  ctx.lineWidth = (1.2 + random() * 4) * nearness;
  const reach = (isShine ? 5 + random() * 14 : 12 + random() * 26) * nearness;
  line(ctx, x * w, mix(SHORE, 1.01, depth ** 1.15) * h, Math.sin(x * 9 + depth * 14) * 0.06, reach);
}

// the one thing that broke, and its reflection
function* paintCrack(ctx: Ctx, w: number, h: number, random: () => number) {
  const top = ridge(CRACK_X) + 0.006;
  const crackX = (t: number) => (CRACK_X + Math.sin(t * 9) * 0.007 + t * 0.022) * w;
  for (let i = 0; i < 150; i++) {
    const t = random();
    ctx.strokeStyle = pick(HEAT, random);
    ctx.lineWidth = 1.2 + random() * 2.6;
    line(ctx, crackX(t) + (random() - 0.5) * 11 * Math.sin(t * 3), mix(top, SHORE - 0.006, t) * h, 1.2 + random() * 0.7, 2 + random() * 5);
  }
  ctx.strokeStyle = "#0a0a0c";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let t = 0; t <= 1; t += 0.05) ctx.lineTo(crackX(t) + Math.sin(t * 31) * 2, mix(top, SHORE - 0.004, t) * h);
  ctx.stroke();
  for (let i = 0; i < 16; i++) {
    const depth = random() ** 1.6;
    ctx.strokeStyle = pick(HEAT, random);
    ctx.lineWidth = 1.2 + random() * 1.8;
    line(ctx, crackX(1) + (random() - 0.5) * 26, (SHORE + 0.012 + depth * 0.09) * h, 0, 3 + random() * 7);
  }
  yield 1;
}

// a calm lake after the crash, lit by one bright ring of sky
export const paintNight: PacedPainter = function* (ctx, w, h) {
  const random = seeded(41);
  ctx.fillStyle = "#101f7a";
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";
  const layers = [
    { stroke: skyStroke, count: Math.round((w * h) / 28), share: 0.55 },
    { stroke: waterStroke, count: Math.round((w * h) / 48), share: 0.35 },
    { stroke: hillStroke, count: Math.round(w * 6), share: 0.1 },
  ];
  let done = 0;
  for (const { stroke, count, share } of layers) {
    for (let i = 0; i < count; i++) {
      stroke(ctx, w, h, random);
      if (i % 120 === 0) yield done + (i / count) * share;
    }
    done += share;
  }
  yield* paintCrack(ctx, w, h, random);
  addGrain(ctx, w, h, 0.08);
};
