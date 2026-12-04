import type { JSX } from 'react';
import { Clock, PAL, r1 } from '../kit';

const R = 46;
const pt = (a: number) => [60 + Math.cos((a * Math.PI) / 180) * R, 60 + Math.sin((a * Math.PI) / 180) * R] as const;
// The arrow goes clockwise from -58 degrees nearly all the way round, to -112 (up, a little left).
const [sx, sy] = pt(-58);
const [ex, ey] = pt(-112);
const ARC = `M${r1(sx)} ${r1(sy)}A${R} ${R} 0 1 1 ${r1(ex)} ${r1(ey)}`;
// The head at -100: pointing clockwise along the circle (the tangent at angle a is a + 90).
const HEAD = (() => {
  const a = -100;
  const [tx, ty] = pt(a);
  const t = ((a + 90) * Math.PI) / 180;
  const n = (a * Math.PI) / 180;
  const back = 12;
  const half = 9;
  const bx = tx - Math.cos(t) * back;
  const by = ty - Math.sin(t) * back;
  return `${r1(tx)} ${r1(ty)} ${r1(bx + Math.cos(n) * half)} ${r1(by + Math.sin(n) * half)} ${r1(bx - Math.cos(n) * half)} ${r1(by - Math.sin(n) * half)}`;
})();

export default {
  // "de klok rond" (literally: the clock round): twenty-four hours, day and night — a wall clock with
  // a thick orange arrow going all the way round it.
  'w.klokrond': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Clock cx={60} cy={60} r={33} hour={10} minute={10} />
      <path d={ARC} fill="none" stroke={PAL.orange} strokeWidth="7" />
      <polygon points={HEAD} fill={PAL.orange} stroke={PAL.orange} strokeWidth="3" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
