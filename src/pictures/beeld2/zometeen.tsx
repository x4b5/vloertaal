import type { JSX, ReactNode } from 'react';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';

/** The time line of the Tijd family (groupAbstract.tsx, kept identical): past left, future right;
 *  a clock stands on "now" (x 58). */
const NOW = 58;
const LINE = 86;
function TimeLine({ children }: { children?: ReactNode }) {
  return (
    <g>
      <rect x={8} y={LINE - 4} width={98} height={8} rx={4} fill={PAL.line} />
      <path d={`M100 ${LINE - 12}L116 ${LINE}L100 ${LINE + 12}Z`} fill={PAL.line} stroke={PAL.line} strokeWidth="3" strokeLinejoin="round" />
      <path d={[20, 39, 77, 96].map((x) => `M${x} ${LINE + 8}V${LINE + 14}`).join('')} stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
      <path d={`M${NOW} 56V${LINE}`} stroke={PAL.steelDark} strokeWidth="3.4" strokeLinecap="round" />
      <Clock cx={NOW} cy={38} r={19} hour={10} minute={10} />
      <circle cx={NOW} cy={LINE} r={7} fill={PAL.yellow} stroke={PAL.white} strokeWidth="3" />
      {children}
    </g>
  );
}

/** The thing on the time line: an orange dot (groupAbstract.tsx). */
function Dot({ x }: { x: number }) {
  return <circle cx={x} cy={LINE} r={9} fill={PAL.orange} stroke={PAL.white} strokeWidth="3" />;
}

/** A pie wedge on the clock face from minute m0 to minute m1: a few minutes on. */
function Minutes({ cx, cy, r, m0, m1 }: { cx: number; cy: number; r: number; m0: number; m1: number }) {
  const p = (m: number) => {
    const a = (m / 60) * 2 * Math.PI - Math.PI / 2;
    return `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  };
  return <path d={`M${cx} ${cy}L${p(m0)}A${r} ${r} 0 0 1 ${p(m1)}Z`} fill={PAL.orangeLight} opacity=".75" />;
}

export default {
  // "zo meteen": in a moment — the time line of "nu", "meteen" and "straks". The thing (the orange
  // dot) is just after now: further on than "meteen" (on now, with a flash), nearer than "straks"
  // (with the small sun). On the clock of now an orange wedge of a few minutes: only that long.
  // A memory picture ('hook').
  'w.zometeen': () => (
    <TimeLine>
      <Clock cx={NOW} cy={38} r={19} hour={10} minute={10} face={<Minutes cx={NOW} cy={38} r={16.5} m0={10} m1={22} />} />
      <Dot x={79} />
    </TimeLine>
  ),
} as Record<string, () => JSX.Element>;
