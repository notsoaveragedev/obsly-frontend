import { mix, pick, type Ctx } from "./brush";

export type Point = { x: number; y: number };
export type Curve = (t: number) => Point;

type BristleOptions = { width: number; colors: string[]; steps?: number; dryness?: number };

export function slopeOf(curve: Curve, t: number) {
  const a = curve(t - 0.004);
  const b = curve(t + 0.004);
  const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return { x: (b.x - a.x) / length, y: (b.y - a.y) / length };
}

// one loaded brush pulled along a curve; every bristle starts, runs dry and lifts on its own
export function* pullBrush(ctx: Ctx, curve: Curve, random: () => number, options: BristleOptions) {
  const { width, colors, steps = 60, dryness = 0.14 } = options;
  const bristles = Array.from({ length: Math.round(width * 1.5) }, () => ({
    offset: (random() - 0.5) * width,
    start: random() ** 2 * dryness * 0.5,
    end: 1 - random() ** 1.6 * dryness,
    color: pick(colors, random),
    size: 1 + random() * 3.4,
  }));
  const at = (offset: number, t: number) => {
    const { x, y } = curve(t);
    const slope = slopeOf(curve, t);
    return { x: x - slope.y * offset, y: y + slope.x * offset };
  };

  for (let step = 0; step < steps; step++) {
    const from = step / steps;
    const to = (step + 1.3) / steps;
    for (const { offset, start, end, color, size } of bristles) {
      if (to < start || from > end) continue;
      const pressed = offset * mix(0.82, 1, Math.min(1, from * 6));
      const a = at(pressed, Math.max(from, start));
      const b = at(pressed, Math.min(to, end));
      ctx.strokeStyle = color;
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    yield step / steps;
  }
}
