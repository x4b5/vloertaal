import { uitzendwinkel } from '../echt/figspul2';
import { fabriek } from '../echt/plekken';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "de inlener": the hirer (the company where the agency sends you to work) — a big factory with a
  // sawtooth roof and a chimney, and, small at its side, the agency's shop (striped awning, a job card
  // in the window); Bram walks from the agency to the factory, an orange arrow over him: there you go
  // to work (round 8, 5 December 2026: without him the arrow was abstract).
  'w.inlener': () => (
    <g strokeLinejoin="round">
      <Ground cx={64} cy={105} rx={50} ry={4} />
      <g transform="translate(32 6) scale(.84)">{fabriek()}</g>
      {/* The agency, small at the side */}
      {uitzendwinkel()}
      {/* From the agency to the factory */}
      <CurveArrow from={[20, 58]} to={[56, 34]} bend={12} color={PAL.orange} width={6} head={11} />
      {/* Bram on his way there */}
      <Figure who="bram" x={50} y={109} s={0.46} step={0.75} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
