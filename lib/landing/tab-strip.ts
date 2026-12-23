const GAP = 8;

export const wrap = (index: number, count: number) => ((index % count) + count) % count;

// distance from the middle of the active tab to the middle of another one
export function tabOffset(index: number, active: number, widths: number[]) {
  const step = index > active ? 1 : -1;
  const width = (i: number) => widths[wrap(i, widths.length)];
  let offset = 0;
  for (let i = active; i !== index; i += step) offset += step * (width(i) / 2 + GAP + width(i + step) / 2);
  return offset;
}

export function nearestTab(indexes: number[], active: number, widths: number[], dragged: number) {
  const distance = (index: number) => Math.abs(tabOffset(index, active, widths) + dragged);
  return indexes.reduce((best, index) => (distance(index) < distance(best) ? index : best));
}
