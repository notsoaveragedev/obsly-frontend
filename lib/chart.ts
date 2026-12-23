type Box = { w: number; h: number; min: number; max: number };

export function linePath(values: number[], { w, h, min, max }: Box) {
  return values
    .map((value, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - ((value - min) / (max - min)) * h;
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join("");
}
