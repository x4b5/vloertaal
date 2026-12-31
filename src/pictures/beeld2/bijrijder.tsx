import { Arrow } from '../kitMeer';
import { Inzittend } from '../basis/inzittend';
import { Auto } from '../echt/voertuigen';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "de bijrijder": the passenger (next to the driver) — the red car of "meerijden" seen from the
  // front, standing still: behind the windscreen Henk drives (his hands on the wheel) and Jada sits
  // next to him; a yellow glow behind Jada (the Wie family's "who is meant"). A memory picture
  // ('hook'): it shares its template with "meerijden", only the glow is new.
  'w.bijrijder': () => (
    <g>
      <Ground cx={60} cy={95} rx={52} ry={6} />
      <Auto kleur={PAL.red} x={60} y={102} s={1.02} />
      <Inzittend who="henk" raam="M55.6 58.7L66.3 56L73.2 55.2L86.6 66.5L78.9 68.8L64.3 71.8Z" x={69} y={66.5} s={0.125} />
      <Inzittend who="jada" raam="M40.1 67.4L42.7 56.5L47.8 57.1L51.7 60.3L59.2 71.3Z" x={46.6} y={67} s={0.125} />
      {/* This seat: beside the driver */}
      <Arrow from={[45, 16]} to={[45, 42]} color={PAL.orange} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
