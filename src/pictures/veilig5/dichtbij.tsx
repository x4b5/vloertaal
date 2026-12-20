import type { JSX } from 'react';
import { Box, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "dichtbij": close (near you) — round 8, 5 December 2026: Amina stands on the warehouse floor; one
  // box stands right beside her, big, a green ring round it on the floor: this one is close; a second box
  // stands far away at the back, small. Drawing review 20 December 2026: the green arrow pointing down at
  // the near box is gone (it was the strongest sign and read as "put down"); instead her hand rests on the
  // near box (within reach: close), and the far box stands small on the back line, a long empty floor away.
  'w.dichtbij': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The floor going back to the far wall */}
      <path d="M0 56H120V120H0Z" fill={PAL.mist} />
      <path d="M0 56H120" stroke={PAL.steel} strokeWidth="2" />
      {/* The far box, small at the back */}
      <Box x={98} y={47} w={12} h={10} depth={4} tape={false} />
      {/* The near box beside her, marked */}
      <ellipse cx="72" cy="104" rx="26" ry="6" fill="none" stroke={PAL.green} strokeWidth="3.4" />
      <Box x={56} y={74} w={30} h={28} depth={10} />
      <Figure who="amina" x={32} y={104} s={0.9} step={0.2} expr="pleased" gaze={[1, 0.4]} near={[[17, -54], [25.4, -38]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
