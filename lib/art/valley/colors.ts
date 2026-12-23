import { clamp } from "../brush";

// dark to light, one family
const RAMP = [
  "#0c1552", "#101f7a", "#14268f", "#1a2fa8", "#1f3acb", "#2340dc", "#3553ee", "#5b76f6",
  "#859bfa", "#a9baff", "#c3d0ff", "#dfe6ff", "#f1f4ff", "#ffffff",
];
const WARM_WHITE = ["#f2f2ef", "#f7f4ee", "#ffffff"];

export function lightColor(value: number, random: () => number) {
  const index = clamp(value + (random() - 0.5) * 0.13) * (RAMP.length - 1);
  if (index > 11.2 && random() < 0.4) return WARM_WHITE[Math.floor(random() * WARM_WHITE.length)];
  return RAMP[Math.round(index)];
}
