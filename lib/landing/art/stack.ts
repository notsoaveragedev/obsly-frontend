import { addGrain, pick, seeded, type Painter } from "./brush";

const STONE = ["#f2f2ef", "#ffffff", "#e6e5e0", "#f8f8f6"];
const SHADE = ["#d6d5cf", "#e0dfd9", "#cbcac4", "#dfe6ff"];
const INK_BLUE = ["#2340dc", "#1a2fa8", "#3553ee", "#6d86f5"];
const HAZE = ["#bfccff", "#d3dcff", "#e0e7ff", "#a9baff"];

const swell = (x: number, y: number) => Math.sin(x * 3.1 + y * 5) * 0.018 + Math.sin(x * 7.3 + 1) * 0.006;
const seam = (x: number) => 0.4 - x * 0.12 + Math.sin(x * 4.4) * 0.03;

function colorsAt(x: number, depth: number, random: () => number) {
  const below = depth - seam(x);
  const width = 0.035 + x * 0.05;
  if (below > 0 && below < width) return INK_BLUE;
  if (below > -0.03 && below < width + 0.07) return HAZE;
  return Math.sin(depth * 46) + random() * 0.9 > 0.75 ? SHADE : STONE;
}

// a pale plain in long flat layers, with one band of blue where the ground opens
export const paintStack: Painter = (ctx, w, h) => {
  const random = seeded(33);
  ctx.fillStyle = "#e6e5e0";
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";
  for (let i = 0; i < (w * h) / 18; i++) {
    const x = random();
    const y = random();
    const depth = y - swell(x, y) + (random() - 0.5) * 0.014;
    const reach = (18 + random() * 52) / w;
    ctx.strokeStyle = pick(colorsAt(x, depth, random), random);
    ctx.lineWidth = 0.8 + random() * 3;
    ctx.beginPath();
    ctx.moveTo((x - reach) * w, (y + swell(x - reach, y) - swell(x, y)) * h);
    ctx.lineTo((x + reach) * w, (y + swell(x + reach, y) - swell(x, y)) * h);
    ctx.stroke();
  }
  addGrain(ctx, w, h, 0.1);
};
