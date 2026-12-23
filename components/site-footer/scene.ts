// long-exposure light trails circling a lone tree, drawn in code at the size it is shown
export type Ctx = CanvasRenderingContext2D;
export type Paint = (ctx: Ctx, w: number, h: number) => void;
export type Frame = (ctx: Ctx, w: number, h: number, seconds: number) => void;

const TAU = Math.PI * 2;

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// keeps strokes and figures in proportion from phone to desktop
const unit = (w: number, h: number) => clamp(Math.sqrt(w * h) / 950, 0.42, 1.5);

// seeded random numbers, so every repaint draws the same scene
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COLOR_STOPS: [number, [number, number, number]][] = [
  [0, [255, 52, 34]],
  [0.15, [255, 60, 36]],
  [0.25, [255, 128, 60]],
  [0.33, [255, 226, 205]],
  [0.4, [214, 228, 255]],
  [0.52, [104, 142, 255]],
  [0.72, [44, 74, 220]],
  [1, [20, 30, 120]],
];
function ringColor(n: number): [number, number, number] {
  for (let i = 1; i < COLOR_STOPS.length; i++) {
    if (n <= COLOR_STOPS[i][0]) {
      const [a, ca] = COLOR_STOPS[i - 1];
      const [b, cb] = COLOR_STOPS[i];
      const t = (n - a) / (b - a);
      return [mix(ca[0], cb[0], t), mix(ca[1], cb[1], t), mix(ca[2], cb[2], t)] as [number, number, number];
    }
  }
  return COLOR_STOPS[COLOR_STOPS.length - 1][1];
}

type Ring = { r: number; w: number; a: number; c: string; dash: number[]; phase: number; speed: number };
let ringCache: { key: string; rings: Ring[] } | null = null;
function getRings(w: number, h: number) {
  const key = `${w}x${h}`;
  if (ringCache?.key === key) return ringCache.rings;
  const r = rng(31);
  const R = Math.max(w * 0.62, h * 0.9);
  const rings: Ring[] = [];
  let rad = 5;
  while (rad < R * 1.15) {
    const n = rad / R;
    const [cr, cg, cb] = ringColor(Math.min(1, n));
    const fade = n > 0.85 ? clamp(1 - (n - 0.85) / 0.3) : 1;
    const bright = n > 0.27 && n < 0.43 ? 1 : 0.7;
    const seg = 60 + r() * 400;
    rings.push({
      r: rad,
      w: (0.5 + r() * 1.1) * (0.7 + n),
      a: (0.18 + r() * 0.5) * fade * bright,
      c: `${cr | 0},${cg | 0},${cb | 0}`,
      dash: r() < 0.25 ? [seg, 6 + r() * 40] : [],
      phase: r() * 1000,
      speed: 0.04 + r() * 0.05,
    });
    rad += 0.9 + r() * 2.2 * (0.5 + n);
  }
  ringCache = { key, rings };
  return rings;
}
const getCenter = (w: number, h: number) => ({ cx: w * 0.5, cy: h * (w < 700 ? 0.66 : 0.72), k: 0.16 });

export const paintGround: Paint = (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#0A0A0C");
  g.addColorStop(0.6, "#08080A");
  g.addColorStop(1, "#050506");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // faint ground glow under the rings
  const { cx, cy, k } = getCenter(w, h);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, k * 1.6);
  const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.6);
  rg.addColorStop(0, "rgba(255,70,40,0.16)");
  rg.addColorStop(0.4, "rgba(80,110,255,0.08)");
  rg.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(0, 0, w * 0.6, 0, TAU);
  ctx.fill();
  ctx.restore();
};

export const drawTrails: Frame = (ctx, w, h, t) => {
  const { cx, cy, k } = getCenter(w, h);
  const rings = getRings(w, h);
  ctx.globalCompositeOperation = "lighter";
  for (const ring of rings) {
    ctx.strokeStyle = `rgba(${ring.c},${ring.a})`;
    ctx.lineWidth = ring.w;
    ctx.setLineDash(ring.dash);
    if (ring.dash.length) ctx.lineDashOffset = -(ring.phase + t * ring.speed * ring.r);
    ctx.beginPath();
    ctx.ellipse(cx, cy, ring.r, ring.r * k, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.globalCompositeOperation = "source-over";
};

export const paintTree: Paint = (ctx, w, h) => {
  const u = unit(w, h);
  const r = rng(41);
  const { cx, cy, k } = getCenter(w, h);
  const H = h * (w < 700 ? 0.28 : 0.24);
  const tips: [number, number][] = [];
  ctx.lineCap = "round";
  const branch = (x: number, y: number, a: number, len: number, wd: number, d: number) => {
    const ex = x + Math.cos(a) * len;
    const ey = y + Math.sin(a) * len;
    ctx.strokeStyle = `rgba(${40 + d * 6},${30 + d * 4},${30 + d * 4},1)`;
    ctx.lineWidth = wd;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a + 0.3) * len * 0.5, y + Math.sin(a + 0.3) * len * 0.5, ex, ey);
    ctx.stroke();
    if (d >= 7 || len < 4 * u) {
      tips.push([ex, ey]);
      return;
    }
    const n = d < 2 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const spread = 0.35 + r() * 0.35;
      branch(ex, ey, a + (i - (n - 1) / 2) * spread * 1.4 + (r() - 0.5) * 0.3, len * (0.68 + r() * 0.12), wd * 0.66, d + 1);
    }
  };
  branch(cx, cy, -Math.PI / 2, H * 0.3, 7 * u, 0);
  // the crown: a cloud of tiny coloured specks filling the canopy volume
  ctx.globalCompositeOperation = "lighter";
  const ccx = cx;
  const ccy = cy - H * 0.62;
  const rx = H * 0.85;
  const ry = H * 0.42;
  const specks = Math.round(9000 * Math.min(1.4, u));
  for (let i = 0; i < specks; i++) {
    const a = r() * TAU;
    const d = Math.pow(r(), 0.55);
    const x = ccx + Math.cos(a) * rx * d;
    const y = ccy + Math.sin(a) * ry * d * (Math.sin(a) > 0 ? 0.8 : 1);
    const pick = r();
    const col = pick < 0.5 ? "200,205,215" : pick < 0.65 ? "255,80,60" : pick < 0.8 ? "110,150,255" : pick < 0.9 ? "120,220,170" : "255,200,110";
    ctx.fillStyle = `rgba(${col},${(0.12 + r() * 0.5) * (1 - d * 0.55)})`;
    ctx.fillRect(x, y, 0.9 * u, 0.9 * u);
  }
  for (const [tx, ty] of tips) {
    ctx.fillStyle = "rgba(255,240,225,0.5)";
    ctx.fillRect(tx, ty, 1.2 * u, 1.2 * u);
  }
  ctx.globalCompositeOperation = "source-over";
  // a person standing on the trails, with the path they walked in
  const fx = cx - w * 0.16;
  const fy = cy + w * 0.1 * k * 2.2;
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.lineWidth = 1 * u;
  ctx.beginPath();
  ctx.moveTo(fx, fy);
  ctx.lineTo(fx - w * 0.2, h + 4);
  ctx.stroke();
  ctx.fillStyle = "#050506";
  const fs = 1.1 * u;
  ctx.beginPath();
  ctx.arc(fx, fy - 15 * fs, 2.1 * fs, 0, TAU);
  ctx.fill();
  ctx.fillRect(fx - 2 * fs, fy - 13 * fs, 4 * fs, 8 * fs);
  ctx.fillRect(fx - 1.8 * fs, fy - 5.5 * fs, 1.5 * fs, 5.5 * fs);
  ctx.fillRect(fx + 0.3 * fs, fy - 5.5 * fs, 1.5 * fs, 5.5 * fs);
};
