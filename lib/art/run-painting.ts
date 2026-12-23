import type { PacedPainter } from "./brush";

// keeps each task short, so painting never blocks a scroll or a click
const TASK_MS = 6;

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

// with seconds the strokes land at that pace, without it they land as fast as the budget allows
export function runPainting(strokes: ReturnType<PacedPainter>, seconds: number, onDone: () => void) {
  const start = performance.now();
  let frame = requestAnimationFrame(paint);

  function paint(now: number) {
    const elapsed = Math.max(0, now - start) / 1000;
    const goal = elapsed < seconds ? easeInOut(elapsed / seconds) : 1;
    const deadline = performance.now() + TASK_MS;
    let progress = 0;
    while (progress <= goal && performance.now() < deadline) {
      const step = strokes.next();
      if (step.done) return onDone();
      progress = step.value ?? 0;
    }
    frame = requestAnimationFrame(paint);
  }

  return () => cancelAnimationFrame(frame);
}
