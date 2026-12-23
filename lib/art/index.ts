import type { Painter } from "./brush";
import { paintInk, paintWater } from "./cover";
import { paintDusk } from "./dusk";
import { paintFault } from "./fault";
import { paintGather, paintPaper } from "./gather";
import { paintNight } from "./night";
import { paintField, paintPath } from "./path";
import { paintLines, paintStorm } from "./settle";
import { paintStrata } from "./strata";
import { paintStack } from "./stack";
import { paintTrail } from "./trail";
import { paintValleyFar, paintValleyNear } from "./valley/land";
import { paintValleySky } from "./valley/sky";

// fault = the crash, stack = a pale plain, trail = a lit path, strata = calm rock, dusk = into the footer
export const ART = {
  fault: paintFault,
  stack: paintStack,
  trail: paintTrail,
  strata: paintStrata,
  dusk: paintDusk,
  // the hero, back to front
  valleySky: paintValleySky,
  valleyFar: paintValleyFar,
  valleyNear: paintValleyNear,
  // the feature cards: a ground, then the strokes that tell the story
  storm: paintStorm,
  lines: paintLines,
  paper: paintPaper,
  gather: paintGather,
  field: paintField,
  path: paintPath,
  water: paintWater,
  ink: paintInk,
  // the account pages
  night: paintNight,
} satisfies Record<string, Painter>;

export type ArtName = keyof typeof ART;
