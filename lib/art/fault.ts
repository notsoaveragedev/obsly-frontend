import { addGrain, addHalftone, clamp, mix, pick, seeded, type Ctx, type Painter } from "./brush";

// each layer of rock is one group of brush colours
const LAYERS = [
  ["#16257f", "#101f7a", "#1c30a0"],
  ["#2340dc", "#2f4ff0", "#1d37c4"],
  ["#dfe6ff", "#ffffff", "#c3d0ff"],
  ["#2340dc", "#3e5cf5", "#1a2fae"],
  ["#0c1552", "#101f7a", "#141f6b"],
  ["#8ea4ff", "#b6c5ff", "#6f8bff"],
  ["#1d37c4", "#2340dc", "#101f7a"],
  ["#f2f2ef", "#ffffff", "#dfe6ff"],
];
const HEAT = ["#cb310b", "#f2512a", "#ff7a45", "#a82708", "#ffffff", "#ffd9cd"];

const LAYER_HEIGHT = 74;
const DROP = 118;
const HEAT_REACH = 0.17;

const faultX = (y: number, w: number, h: number) =>
  mix(w * 0.7, w * 0.4, y / h) + Math.sin(y * 0.021) * w * 0.035;

const fold = (x: number, w: number) => Math.sin((x / w) * 4.2 + 0.6) * 34 + Math.sin((x / w) * 9) * 9;

function layerColors(depth: number) {
  const index = Math.floor(depth / LAYER_HEIGHT);
  return LAYERS[((index % LAYERS.length) + LAYERS.length) % LAYERS.length];
}

function stroke(ctx: Ctx, w: number, h: number, random: () => number) {
  const x = random() * (w + 80) - 40;
  const y = random() * (h + 80) - 40;
  const offset = x - faultX(y, w, h);
  const isDropped = offset > 0;
  const depth = y - fold(x, w) - (isDropped ? DROP : 0) + (random() - 0.5) * 9;
  const closeness = clamp(1 - Math.abs(offset) / (w * HEAT_REACH));
  const isHot = random() < closeness ** 1.45;

  const length = 16 + random() * 46;
  const slope = (fold(x + 8, w) - fold(x - 8, w)) / 16;
  const lean = isHot ? 2.1 + random() * 0.9 : slope;
  const run = isHot ? length * 0.3 : length;

  ctx.strokeStyle = pick(isHot ? HEAT : layerColors(depth), random);
  ctx.globalAlpha = 0.72 + random() * 0.28;
  ctx.lineWidth = 1.6 + random() * (isHot ? 5.5 : 6.5);
  ctx.beginPath();
  ctx.moveTo(x - run / 2, y - (lean * run) / 2);
  ctx.quadraticCurveTo(x, y + (random() - 0.5) * 5, x + run / 2, y + (lean * run) / 2);
  ctx.stroke();
}

function crack(ctx: Ctx, w: number, h: number) {
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#0a0a0c";
  ctx.beginPath();
  for (let y = -10; y <= h + 10; y += 6) {
    const jag = Math.sin(y * 0.37) * 2.5 + Math.sin(y * 0.11) * 4;
    ctx.lineTo(faultX(y, w, h) + jag - 3 - (y / h) * 5, y);
  }
  for (let y = h + 10; y >= -10; y -= 6) {
    const jag = Math.sin(y * 0.41 + 2) * 2.5 + Math.sin(y * 0.09) * 4;
    ctx.lineTo(faultX(y, w, h) + jag + 2 + (y / h) * 6, y);
  }
  ctx.fill();
}

export const paintFault: Painter = (ctx, w, h) => {
  const random = seeded(77);
  ctx.fillStyle = "#101f7a";
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";
  const strokes = Math.round((w * h) / 26);
  for (let i = 0; i < strokes; i++) stroke(ctx, w, h, random);
  crack(ctx, w, h);
  addHalftone(ctx, w, h, "rgba(10, 14, 50, 0.2)");
  addGrain(ctx, w, h, 0.13);
};
