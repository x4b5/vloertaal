import { tandje } from '../echt/dagelijks';
import type { JSX } from 'react';
import { PAL, Shade, Shine, r1 } from '../kit';

/** The point at angle a (degrees) and radius r round (cx, cy). */
const at = (cx: number, cy: number, r: number, a: number) => {
  const t = (a * Math.PI) / 180;
  return `${r1(cx + Math.cos(t) * r)} ${r1(cy + Math.sin(t) * r)}`;
};

/**
 * A gear as one path: n teeth round a body of radius ri, out to ro; the first tooth at `phase`
 * degrees. The tooth at index `skip` is left out (the gap where the new tooth goes).
 */
function gear(cx: number, cy: number, ro: number, ri: number, n: number, phase: number, skip = -1) {
  const step = 360 / n;
  const parts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = phase + i * step;
    if (i === skip) {
      parts.push(at(cx, cy, ri, a - step * 0.27), at(cx, cy, ri, a + step * 0.27));
    } else {
      parts.push(at(cx, cy, ri, a - step * 0.27), at(cx, cy, ro, a - step * 0.15), at(cx, cy, ro, a + step * 0.15), at(cx, cy, ri, a + step * 0.27));
    }
  }
  return `M${parts.join('L')}Z`;
}

/** One tooth on its own, at angle a, pushed `out` units out of its place. */
function tooth(cx: number, cy: number, ro: number, ri: number, n: number, a: number, out: number) {
  const step = 360 / n;
  const t = (a * Math.PI) / 180;
  const ox = Math.cos(t) * out;
  const oy = Math.sin(t) * out;
  const pts = [at(cx, cy, ri - 2, a - step * 0.27), at(cx, cy, ro, a - step * 0.15), at(cx, cy, ro, a + step * 0.15), at(cx, cy, ri - 2, a + step * 0.27)];
  return { d: `M${pts.join('L')}Z`, transform: `translate(${r1(ox)} ${r1(oy)})` };
}

// The big gear (with the gap) and the small one, their teeth in mesh along the line between them.
const BIG = { cx: 46, cy: 70, ro: 36, ri: 28, n: 12, phase: 5 };
const SMALL = { cx: 86, cy: 37, ro: 21, ri: 15, n: 8, phase: 5 };
const GAP = 8; // the tooth at 5 + 8 x 30 = 245 degrees: up and a little left
const NEW = tooth(BIG.cx, BIG.cy, BIG.ro, BIG.ri, BIG.n, BIG.phase + GAP * 30, 5);

export default {
  // "een tandje bijzetten" (literally: to put on a little tooth): to go a notch faster — two gears in
  // mesh; the big one misses one tooth, and the new tooth, in orange, is going into that gap.
  'w.tandje': tandje,
} as Record<string, () => JSX.Element>;
