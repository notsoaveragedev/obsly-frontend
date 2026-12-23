import { addGrain, pick, seeded, type Painter } from "./brush";

const LAYERS = [
  ["#2340dc", "#2946e6", "#1f3acb"],
  ["#1a2fa8", "#1d35ba", "#1f3acb"],
  ["#3553ee", "#2946e6", "#4562f2"],
  ["#2340dc", "#1f3acb", "#2946e6"],
  ["#5b76f6", "#4562f2", "#6d86f5"],
  ["#1f3acb", "#1a2fa8", "#2340dc"],
];
const LAYER_HEIGHT = 62;

const fold = (x: number, w: number) => Math.sin((x / w) * 6 + 0.9) * 46 + Math.sin((x / w) * 14) * 9;

export const paintStrata: Painter = (ctx, w, h) => {
  const random = seeded(21);
  ctx.fillStyle = "#2340dc";
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";
  for (let i = 0; i < (w * h) / 34; i++) {
    const x = random() * (w + 80) - 40;
    const y = random() * (h + 20) - 10;
    const slope = (fold(x + 8, w) - fold(x - 8, w)) / 16;
    const layer = Math.floor((y - fold(x, w) + 200 + random() * 12) / LAYER_HEIGHT);
    const reach = 14 + random() * 30;
    ctx.strokeStyle = pick(LAYERS[layer % LAYERS.length], random);
    ctx.lineWidth = 2 + random() * 6;
    ctx.beginPath();
    ctx.moveTo(x - reach, y - slope * reach);
    ctx.lineTo(x + reach, y + slope * reach);
    ctx.stroke();
  }
  addGrain(ctx, w, h, 0.12);
};
