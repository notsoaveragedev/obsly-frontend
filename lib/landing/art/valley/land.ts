import { clamp, mix, pick, seeded, type Ctx, type PacedPainter } from "../brush";
import { noise, smoothstep } from "../noise";
import { lightColor } from "./colors";
import { FAR, FISSURE, NEAR, fissureX, groundHeight, riverWidth, riverX } from "./terrain";
import { brushSize, lookAt, project, viewFor, type View } from "./view";

const STROKES_PER_SLICE = 250;
const SUN = { x: -0.72, y: 0.55, z: 0.42 };
const HEAT = ["#cb310b", "#e0431c", "#a82708", "#f2512a", "#ff7a45"];
const EMBER = ["#a82708", "#7c1d08", "#0c1552", "#0a0e3a"];
// where the land splits into the two layers that move apart on scroll
const SPLIT = 6.2;

function slopeAt(x: number, z: number) {
  const reach = 0.02 + z * 0.006;
  const dx = (groundHeight(x + reach, z) - groundHeight(x - reach, z)) / (reach * 2);
  const dz = (groundHeight(x, z + reach) - groundHeight(x, z - reach)) / (reach * 2);
  return { dx, dz };
}

function sunlight(x: number, z: number, dx: number, dz: number) {
  const facing = (-dx * SUN.x + SUN.y - dz * SUN.z) / Math.hypot(dx, dz, 1);
  const height = groundHeight(x, z);
  const strata = Math.sin(height * 34 + noise(x * 2, z * 2) * 5) * 0.06;
  const lit = smoothstep(0.08, 0.98, facing + strata);
  const haze = smoothstep(3.5, FAR, z);
  const underfoot = mix(0.3, 1, smoothstep(1.3, 3.6, z));
  return mix(mix(0.02, 0.8, lit) * underfoot, 0.88, haze * 0.72);
}

// 1 on the fissure, 0 where the ground is cold
function heatAt(x: number, z: number) {
  if (z < FISSURE.from || z > FISSURE.to) return 0;
  const ends = Math.sin(Math.PI * ((z - FISSURE.from) / (FISSURE.to - FISSURE.from)));
  return clamp(1 - Math.abs(x - fissureX(z)) / (0.03 + 0.07 * ends)) * ends ** 0.3;
}

type Mark = { px: number; py: number; z: number };

function brush(ctx: Ctx, view: View, { px, py, z }: Mark, random: () => number) {
  const x = ((px - view.w * view.turn) / view.zoom) * z;
  const isWater = Math.abs(x - riverX(z)) < riverWidth(z);
  const { dx, dz } = slopeAt(x, z);
  const steep = Math.hypot(dx, dz);
  const size = brushSize(view) * mix(1.15, 0.5, smoothstep(NEAR, 11, z));
  const reach = (9 + random() * 17) * size;

  // flat ground is brushed along, steep ground is brushed downhill
  const isDownhill = !isWater && random() < smoothstep(0.25, 0.9, steep);
  const stepX = isDownhill ? dx : dz + 0.001;
  const stepZ = isDownhill ? dz : -dx;
  const scale = 0.05 / Math.hypot(stepX, stepZ);
  const end = project(view, x + stepX * scale, groundHeight(x + stepX * scale, z + stepZ * scale), z + stepZ * scale);
  const start = project(view, x, groundHeight(x, z), z);
  const length = Math.hypot(end.px - start.px, end.py - start.py) || 1;
  let runX = isWater ? reach * 1.3 : ((end.px - start.px) / length) * reach;
  let runY = isWater ? 0 : ((end.py - start.py) / length) * reach;

  const shimmer = 0.98 - smoothstep(4.5, 1.6, z) * 0.45 - noise(x * 6, z * 9) * 0.22;
  const heat = heatAt(x, z);
  const isHot = random() < heat ** 0.6;
  if (isHot) {
    runX = (random() - 0.35) * reach * 0.5;
    runY = reach * 0.6;
  }
  ctx.strokeStyle = isHot ? pick(heat > 0.55 ? HEAT : EMBER, random) : lightColor(isWater ? shimmer : sunlight(x, z, dx, dz), random);
  ctx.lineWidth = (2 + random() * 5.5) * size * (isHot ? 0.6 : 1);
  ctx.beginPath();
  ctx.moveTo(px - runX, py - runY);
  ctx.quadraticCurveTo(px, py + (random() - 0.5) * 4, px + runX, py + runY);
  ctx.stroke();
}

function crack(ctx: Ctx, view: View) {
  const points = Array.from({ length: 90 }, (_, i) => {
    const z = mix(FISSURE.from, FISSURE.to, i / 89);
    const x = fissureX(z);
    const width = view.zoom * 0.0034 * Math.sin((Math.PI * i) / 89);
    return { ...project(view, x, groundHeight(x, z), z), width };
  });
  ctx.fillStyle = "#0a0a0c";
  ctx.beginPath();
  for (const { px, py, width } of points) ctx.lineTo(px - width, py);
  for (const { px, py, width } of points.reverse()) ctx.lineTo(px + width, py);
  ctx.fill();
}

function landPainter(from: number, to: number, seed: number, isBroken: boolean): PacedPainter {
  return function* (ctx, w, h) {
    const random = seeded(seed);
    const view = viewFor(w, h);
    const sight = yield* lookAt(view, from, to);

    ctx.lineCap = "round";
    ctx.fillStyle = isBroken ? "#14268f" : "#5b76f6";
    for (let px = 0; px < w; px += 4) ctx.fillRect(px, sight.topAt(px) + 7, 4.5, h);

    const marks: Mark[] = [];
    const count = Math.round((w * h) / (isBroken ? 24 : 15) / brushSize(view));
    for (let i = 0; i < count; i++) {
      const px = random() * w;
      const py = random() * h;
      const z = sight.depthAt(px, py);
      if (z) marks.push({ px, py, z });
      if (i % 4000 === 0) yield 0;
    }
    // far ground first, so every nearer crest is painted over the one behind it
    marks.sort((a, b) => b.z - a.z);

    for (let i = 0; i < marks.length; i++) {
      brush(ctx, view, marks[i], random);
      if (i % STROKES_PER_SLICE === 0) yield i / marks.length;
    }
    if (isBroken) crack(ctx, view);
  };
}

export const paintValleyFar = landPainter(SPLIT, FAR, 23, false);
export const paintValleyNear = landPainter(NEAR, SPLIT * 1.02, 31, true);
