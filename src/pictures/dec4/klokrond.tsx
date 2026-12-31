import type { JSX } from 'react';
import { PAL, r1 } from '../kit';
import { Clock } from '../kitMeer';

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

// Day and night on the ring (5 December 2026: "de klok rond werken" is day and night without
// stopping): a small sun in a light disc low on the left, a small moon in a night disc low on the right.
const [sunX, sunY] = pt(148);
const [moonX, moonY] = pt(32);
const SUN_RAYS = Array.from({ length: 8 }, (_, k) => {
  const a = (k * Math.PI) / 4;
  return `M${r1(sunX + Math.cos(a) * 7.5)} ${r1(sunY + Math.sin(a) * 7.5)}L${r1(sunX + Math.cos(a) * 10.5)} ${r1(sunY + Math.sin(a) * 10.5)}`;
}).join('');
const MOON = (() => {
  const r = 7;
  const x = moonX - 1;
  const y = moonY;
  return `M${r1(x + r * 0.15)} ${r1(y - r)}A${r} ${r} 0 1 0 ${r1(x + r * 0.95)} ${r1(y + r * 0.35)}A${r1(r * 0.82)} ${r1(r * 0.82)} 0 0 1 ${r1(x + r * 0.15)} ${r1(y - r)}Z`;
})();

export default {
  // "de klok rond werken" (literally: to work the clock round): day and night without stopping — a
  // wall clock with a thick orange arrow going all the way round it, and a sun and a moon on the ring.
  'w.klokrond': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Clock cx={60} cy={60} r={33} hour={10} minute={10} />
      <path d={ARC} fill="none" stroke={PAL.orange} strokeWidth="7" />
      <polygon points={HEAD} fill={PAL.orange} stroke={PAL.orange} strokeWidth="3" />
      <circle cx={r1(sunX)} cy={r1(sunY)} r={13} fill={PAL.yellowShine} stroke={PAL.orange} strokeWidth="3" />
      <path d={SUN_RAYS} stroke={PAL.orange} strokeWidth="2.6" />
      <circle cx={r1(sunX)} cy={r1(sunY)} r={5.5} fill={PAL.yellow} />
      <circle cx={r1(moonX)} cy={r1(moonY)} r={13} fill={PAL.navy} stroke={PAL.orange} strokeWidth="3" />
      <path d={MOON} fill={PAL.yellow} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
