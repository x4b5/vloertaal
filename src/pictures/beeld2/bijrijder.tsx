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
      <Inzittend who="henk" raam="M55.9 56.0L72.2 53.0L86.5 60.9L63.5 65.2Z" x={68.8} y={62.8} s={0.115} />
      <Inzittend who="jada" raam="M39.6 63.2L42.2 55.4L46.8 55.6L51.2 57.0L55.6 65.1Z" x={45.2} y={64.0} s={0.115} />
      {/* This seat: beside the driver */}
      <Arrow from={[45, 16]} to={[45, 42]} color={PAL.orange} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
