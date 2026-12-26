import { snijplankKip } from '../echt/vijftiende';
import type { JSX } from 'react';
import { ziektekiem } from '../echt/eenentwintigste';
import { CurveArrow } from '../kitMeer';
import { Move, PAL } from '../kit';

/** A germ, seen much too large: `r` is its size. */
const germ = (x: number, y: number, r = 3) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${(r * 0.42).toFixed(2)})`}>{ziektekiem()}</g>;

export default {
  // "de kruisbesmetting": the cross-contamination (germs going from raw food into food where they should not
  // be) — one wooden cutting board: on its left raw pink chicken with red germ dots on it, on its right sliced
  // green cucumber; a curved arrow goes from the chicken to the cucumber, and red dots now sit on the slices.
  // On the intro card the dots jump over onto the cucumber. Once (it happens, then it is in there).
  'w.kruisbesmetting': () => (
    <g strokeLinejoin="round">
      {snijplankKip()}
      {germ(30, 76)}
      {germ(42, 74, 2.6)}
      {germ(38, 82, 2.4)}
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
