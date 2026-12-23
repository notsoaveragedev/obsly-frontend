import { clamp, mix, seeded, type PacedPainter } from "../brush";
import { noise, smoothstep } from "../noise";
import { lightColor } from "./colors";
import { brushSize, viewFor } from "./view";

const STROKES_PER_SLICE = 300;

// long banks of cloud that lean with the wind
function weather(x: number, y: number) {
  const warp = noise(x * 1.3 + 4, y * 1.8) * 1.1;
  return noise(x * 0.9 + warp, y * 5.2 - x * 0.7 + warp) * 0.62 + noise(x * 2.6 + warp * 2, y * 13 - x * 1.6) * 0.38;
}

function wind(x: number, y: number) {
  return clamp((weather(x - 0.05, y) - weather(x + 0.05, y)) * 1.6 + 0.12, -0.35, 0.5);
}

export const paintValleySky: PacedPainter = function* (ctx, w, h) {
  const random = seeded(11);
  const view = viewFor(w, h);
  const skyline = h * (view.horizon + 0.06);
  const aspect = w / h;
  ctx.fillStyle = "#c3d0ff";
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";

  const size = brushSize(view);
  const count = Math.round((w * skyline) / 30 / size);
  for (let i = 0; i < count; i++) {
    const px = random() * w;
    const py = random() * skyline;
    const x = (px / w) * aspect;
    const y = py / skyline;
    const cloud = smoothstep(0.3, 0.74, weather(x, y));
    const glow = clamp(1 - Math.hypot((px / w - view.turn + 0.06) * 1.5, (y - 1) * 1.1));
    const open = mix(0.44, 0.8, y ** 1.2);
    const value = clamp(mix(open, mix(0.86, 1, y), cloud) + glow * 0.32);
    const reach = size * mix(26, 12, y) * (0.6 + random() * 0.9);
    const lean = wind(x, y) * mix(1.6, 0.5, y);
    ctx.strokeStyle = lightColor(value, random);
    ctx.lineWidth = size * mix(7.5, 3, y) * (0.4 + random() * 0.8);
    ctx.beginPath();
    ctx.moveTo(px - reach, py + lean * reach);
    ctx.quadraticCurveTo(px, py - 2, px + reach, py - lean * reach);
    ctx.stroke();
    if (i % STROKES_PER_SLICE === 0) yield i / count;
  }
};
