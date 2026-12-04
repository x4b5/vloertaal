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
  'w.tandje': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The small gear, behind */}
      <Shade color={PAL.steelDark} opacity={0.6} at={[SMALL.cx + 22, SMALL.cy + 6, 14, 30]}>
        <path d={gear(SMALL.cx, SMALL.cy, SMALL.ro, SMALL.ri, SMALL.n, SMALL.phase)} fill={PAL.steel} />
      </Shade>
      <circle cx={SMALL.cx} cy={SMALL.cy} r="7" fill={PAL.steelDark} />
      <circle cx={SMALL.cx} cy={SMALL.cy} r="3" fill={PAL.mist} />
      {/* The big gear, with the gap */}
      <Shade color={PAL.steelDark} opacity={0.6} at={[BIG.cx + 38, BIG.cy + 10, 22, 50]}>
        <path d={gear(BIG.cx, BIG.cy, BIG.ro, BIG.ri, BIG.n, BIG.phase, GAP)} fill={PAL.mist} />
      </Shade>
      <circle cx={BIG.cx} cy={BIG.cy} r="17" fill={PAL.paperShade} />
      <circle cx={BIG.cx} cy={BIG.cy} r="10" fill={PAL.steel} />
      <circle cx={BIG.cx} cy={BIG.cy} r="4.4" fill={PAL.slate} />
      <Shine d="M20 76Q19 60 28 50" color={PAL.white} width={3} opacity={0.8} />
      {/* The new tooth going in, with the lines of its way in */}
      <g transform={NEW.transform}>
        <path d={NEW.d} fill={PAL.orange} />
      </g>
      <path d="M31 26.2L27.7 19M22 30.4L18.7 23.2" stroke={PAL.orange} strokeWidth="3" opacity=".8" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
