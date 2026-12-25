import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, Move, PAL, Shine } from '../kit';

/** A germ: a small red dot with a darker edge. */
const germ = (x: number, y: number, r = 3) => (
  <g key={`${x}-${y}`}>
    <circle cx={x} cy={y} r={r + 0.8} fill={PAL.redShade} />
    <circle cx={x} cy={y} r={r} fill={PAL.red} />
  </g>
);

export default {
  // "de kruisbesmetting": the cross-contamination (germs going from raw food into food where they should not
  // be) — one wooden cutting board: on its left raw pink chicken with red germ dots on it, on its right sliced
  // green cucumber; a curved arrow goes from the chicken to the cucumber, and red dots now sit on the slices.
  // On the intro card the dots jump over onto the cucumber. Once (it happens, then it is in there).
  'w.kruisbesmetting': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={100} rx={54} ry={4} />
      {/* The cutting board */}
      <path d="M10 92L18 66H110L102 92Z" fill={PAL.wood} />
      <rect x="10" y="92" width="92" height="6" rx="1.4" fill={PAL.woodShade} />
      <path d="M102 92L110 66V72L102 98Z" fill={PAL.woodShade} />
      <Shine d="M22 70H50" width={2} opacity={0.4} />
      {/* The raw chicken */}
      <path d="M22 84Q18 74 30 70Q44 66 52 72Q58 80 48 86Q36 90 22 84Z" fill="#f3b6a6" />
      <path d="M48 86Q36 90 22 84Q34 86 46 82Q54 78 52 72Q58 80 48 86Z" fill="#dc8f7f" />
      {germ(30, 76)}
      {germ(42, 74, 2.6)}
      {germ(38, 82, 2.4)}
      {/* The cucumber slices */}
      {[[72, 80], [84, 76], [96, 80], [80, 86], [92, 87]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y} rx="7" ry="4.4" fill={PAL.greenShade} />
          <ellipse cx={x} cy={y - 0.6} rx="5.6" ry="3.4" fill={PAL.lime} />
        </g>
      ))}
      <CurveArrow from={[38, 58]} to={[82, 60]} bend={22} color={PAL.red} width={5} head={10} />
      {/* The germs that got onto the cucumber */}
      <Move kind="from" dx={-46} dy={-4} once>
        {germ(74, 79, 2.6)}
        {germ(86, 75, 2.6)}
        {germ(92, 86, 2.4)}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
