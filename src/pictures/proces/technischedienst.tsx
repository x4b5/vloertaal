import { draaier, schakelkast } from '../echt/figspul2';
import { gereedschapskist } from '../echt/gerei';
import type { JSX } from 'react';
import { Ground } from '../kit';
import { Figure } from '../bust';
import { gewricht } from '../gang';
import { pakt } from '../mens/meet';

/** His hand round the handle of the screwdriver: we see its back. */
const DRAAI = pakt('bram', 'rug', [30.6, -64], 156);

export default {
  // "de technische dienst": the maintenance department (round 8, 5 December 2026) — Bram, the
  // technician, has opened the side panel of a grey machine: the panel hangs open on its hinges, the
  // cogs and wires inside show, and he reaches in with a screwdriver; his red toolbox stands open at
  // his feet. Before, Amina and Bram stiff beside a door: it read as "team".
  'w.technischedienst': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={56} ry={4} />
      {/* The machine and its open inside */}
      {schakelkast()}
      {/* Bram reaching in with the screwdriver */}
      <Figure who="bram" x={84} y={104} s={0.92} step={0.3} left expr="thinking" gaze={[1, 0.5]} hand={false} near={[gewricht([10, -73], DRAAI.pols, 15, 14, -1), DRAAI.pols]}>
        <g transform="translate(26 -62) rotate(-24) scale(.8 1)">
          <g transform="translate(0 -60)">{draaier()}</g>
        </g>
        {DRAAI.hand}
      </Figure>
      {/* The red toolbox, open, at his feet */}
      <g transform="translate(86 78) scale(.26)">{gereedschapskist()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
