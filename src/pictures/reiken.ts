import type { Reach } from './bustBody';

/**
 * Both hands up in fright (27 December 2026: before, `arms="raised"` drew two stumps without an elbow): the arms of a
 * `Bust` at (x, y) with this scale, from the shoulders, the elbows down and out, the open palms beside the face.
 */
export const handenOp = (x: number, y: number, k: number): Reach[] => (['l', 'r'] as const).map((side) => {
  const m = side === 'l' ? -1 : 1;
  return { side, pose: 'open', x: x + m * 48 * k, y: y - 40 * k, rotate: m * 6, scale: 0.8 * k, mirror: side === 'l', elbow: [x + m * 52 * k, y - 13 * k] };
});
