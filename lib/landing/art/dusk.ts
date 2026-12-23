import { addGrain, clamp, pick, seeded, type Painter } from "./brush";

// page white at the top, footer black at the bottom, cobalt on the way
const BANDS = [
  { until: 0.1, colors: ["#ffffff", "#ffffff", "#f8f9ff"] },
  { until: 0.17, colors: ["#f1f4ff", "#ffffff", "#e0e7ff"] },
  { until: 0.24, colors: ["#bfccff", "#d3dcff", "#a9baff"] },
  { until: 0.31, colors: ["#6d86f5", "#859bfa", "#5b76f6"] },
  { until: 0.4, colors: ["#2340dc", "#2f4ff0", "#3553ee"] },
  { until: 0.5, colors: ["#1a2fa8", "#1f3acb", "#1c32b4"] },
  { until: 0.64, colors: ["#101f7a", "#14268f", "#0f1c6c"] },
  { until: 0.79, colors: ["#0b1450", "#0d185e", "#091040"] },
  { until: 0.93, colors: ["#090c26", "#0a0b1a", "#080a1e"] },
  { until: Infinity, colors: ["#0a0a0c", "#0a0a0c", "#0a0a10"] },
];

// below this the painting fades into the footer colour
const SETTLE = 0.88;

// waves settle into flat lines as the light goes
export function duskWave(x: number, depth: number) {
  const calm = clamp(1 - depth) ** 1.4;
  return (Math.sin(x * 5.2 + 0.4) * 0.05 + Math.sin(x * 11 + 2) * 0.012) * calm;
}

export const paintDusk: Painter = (ctx, w, h) => {
  const random = seeded(52);
  const ground = ctx.createLinearGradient(0, 0, 0, h);
  ground.addColorStop(0.14, "#ffffff");
  ground.addColorStop(0.36, "#2340dc");
  ground.addColorStop(0.6, "#101f7a");
  ground.addColorStop(SETTLE, "#0a0a0c");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";
  for (let i = 0; i < (w * h) / 30; i++) {
    const x = random();
    const y = random();
    const depth = y - duskWave(x, y) + (random() - 0.5) * 0.03;
    const reach = (14 + random() * 34) / w;
    ctx.strokeStyle = pick(BANDS.find((band) => depth < band.until)!.colors, random);
    ctx.lineWidth = 1.5 + random() * 6;
    ctx.beginPath();
    ctx.moveTo((x - reach) * w, (y + duskWave(x - reach, y) - duskWave(x, y)) * h);
    ctx.lineTo((x + reach) * w, (y + duskWave(x + reach, y) - duskWave(x, y)) * h);
    ctx.stroke();
  }
  addGrain(ctx, w, h * 0.72, 0.1);

  const settle = ctx.createLinearGradient(0, h * SETTLE, 0, h);
  settle.addColorStop(0, "rgba(10, 10, 12, 0)");
  settle.addColorStop(0.8, "rgba(10, 10, 12, 1)");
  ctx.fillStyle = settle;
  ctx.fillRect(0, h * SETTLE, w, h * (1 - SETTLE));
};
