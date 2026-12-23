import { addGrain, clamp, mix, pick, seeded, type Painter } from "./brush";

// far to near
const FIELD = [
  ["#3553ee", "#2340dc", "#4562f2"],
  ["#2340dc", "#1f3acb", "#1a2fa8"],
  ["#1a2fa8", "#16288f", "#1c32b4"],
  ["#101f7a", "#14268f", "#0f1c6c"],
  ["#0b1450", "#101f7a", "#091040"],
];
const LIGHT = ["#ffffff", "#e0e7ff", "#bfccff", "#f2f2ef"];
const EDGE = ["#6d86f5", "#859bfa", "#5b76f6"];
const HORIZON = 0.16;

const pathX = (y: number) => 0.6 + Math.sin(y * 5.4 + 0.5) * mix(0.05, 0.3, y);
const pathWidth = (y: number) => mix(0.006, 0.12, clamp((y - HORIZON) / (1 - HORIZON)) ** 1.5);

// a path of light crossing a dark field, drawn along its own direction
export const paintTrail: Painter = (ctx, w, h) => {
  const random = seeded(64);
  ctx.fillStyle = "#101f7a";
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = "round";
  for (let i = 0; i < (w * h) / 22; i++) {
    const x = random() * 1.1 - 0.05;
    const y = random() * 1.04 - 0.02;
    const offset = Math.abs(x - pathX(y)) / pathWidth(y) + (random() - 0.5) * 0.5;
    const onPath = y > HORIZON && offset < 1.5;
    const row = clamp(y + Math.sin(x * 5 + 1) * 0.04 + (random() - 0.5) * 0.08, 0, 0.99);
    const pathColors = offset < 0.95 ? LIGHT : EDGE;
    ctx.strokeStyle = pick(onPath ? pathColors : FIELD[Math.floor(row * FIELD.length)], random);

    const nearness = mix(0.55, 1.2, clamp(y));
    const reach = (onPath ? 6 + random() * 16 : 12 + random() * 30) * nearness;
    const angle = onPath ? Math.atan2(0.02 * h, (pathX(y + 0.01) - pathX(y - 0.01)) * w) : Math.sin(x * 5 + y * 6) * 0.22;
    ctx.lineWidth = (1.2 + random() * 5) * nearness;
    ctx.beginPath();
    ctx.moveTo(x * w - Math.cos(angle) * reach, y * h - Math.sin(angle) * reach);
    ctx.lineTo(x * w + Math.cos(angle) * reach, y * h + Math.sin(angle) * reach);
    ctx.stroke();
  }
  addGrain(ctx, w, h, 0.12);
};
