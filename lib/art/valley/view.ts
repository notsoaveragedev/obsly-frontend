import { clamp } from "../brush";
import { groundHeight } from "./terrain";

export type View = {
  w: number;
  h: number;
  horizon: number; // share of the height
  eye: number; // height above the river
  zoom: number;
  turn: number; // moves the vanishing point sideways
};

const COLUMN = 4;
const STEPS = 300;

// one picture for wide screens, a tighter one for phones
export function viewFor(w: number, h: number): View {
  if (w > h * 1.3) return { w, h, horizon: 0.36, eye: 1.25, zoom: h * 0.95, turn: 0.47 };
  return { w, h, horizon: 0.36, eye: 1.2, zoom: h * 0.8, turn: 0.4 };
}

// a small canvas needs a smaller brush
export const brushSize = (view: View) => clamp(view.h / 740, 0.66, 1.2);

export function project(view: View, x: number, y: number, z: number) {
  return {
    px: view.w * view.turn + (x / z) * view.zoom,
    py: view.h * view.horizon + ((view.eye - y) / z) * view.zoom,
  };
}

export type Sight = { depthAt: (px: number, py: number) => number; topAt: (px: number) => number };

// walks every column from near to far and remembers which ground is visible at each height
export function* lookAt(view: View, from: number, to: number): Generator<undefined, Sight> {
  const columns = Math.ceil(view.w / COLUMN) + 1;
  const rows = Math.ceil(view.h / COLUMN) + 1;
  const depth = new Float32Array(columns * rows);
  const top = new Float32Array(columns);
  const ratio = (to / from) ** (1 / STEPS);

  for (let column = 0; column < columns; column++) {
    const side = (column * COLUMN - view.w * view.turn) / view.zoom;
    let filled = rows;
    for (let step = 0, z = from; step <= STEPS && filled > 0; step++, z *= ratio) {
      const { py } = project(view, 0, groundHeight(side * z, z), z);
      const row = Math.max(0, Math.floor(py / COLUMN));
      while (filled > row) depth[--filled * columns + column] = z;
    }
    top[column] = filled * COLUMN;
    if (column % 16 === 0) yield;
  }

  const columnOf = (px: number) => Math.min(columns - 1, Math.max(0, Math.round(px / COLUMN)));
  return {
    depthAt: (px, py) => depth[Math.min(rows - 1, Math.max(0, Math.floor(py / COLUMN))) * columns + columnOf(px)],
    topAt: (px) => top[columnOf(px)],
  };
}
