import { fabriek } from '../echt/plekken';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, PAL, Shade } from '../kit';
import { Figure } from '../bust';

export default {
  // "de inlener": the hirer (the company where the agency sends you to work) — a big factory with a
  // sawtooth roof and a chimney, and, small at its side, the agency's shop (striped awning, a job card
  // in the window); Bram walks from the agency to the factory, an orange arrow over him: there you go
  // to work (round 8, 5 December 2026: without him the arrow was abstract).
  'w.inlener': () => (
    <g strokeLinejoin="round">
      <Ground cx={64} cy={105} rx={50} ry={4} />
      <g transform="translate(48 33) scale(.67)">{fabriek()}</g>
      {/* The agency, small at the side */}
      <Shade color={PAL.paperShade} opacity={1} at={[44, 92, 6, 20]}>
        <rect x="12" y="78" width="30" height="26" rx="2" fill={PAL.paper} />
      </Shade>
      <path d="M10 72H44L42 80H12Z" fill={PAL.orange} />
      <path d="M17 72L16 80M27 72V80M37 72L38 80" stroke={PAL.white} strokeWidth="3.4" />
      <rect x="16" y="84" width="22" height="13" rx="1.5" fill={PAL.ice} />
      <rect x="23" y="86" width="8" height="9" rx="1" fill={PAL.yellow} />
      {/* From the agency to the factory */}
      <CurveArrow from={[26, 60]} to={[66, 40]} bend={12} color={PAL.orange} width={6} head={11} />
      {/* Bram on his way there */}
      <Figure who="bram" x={52} y={104} s={0.6} step={0.75} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
