import type { JSX } from 'react';
import { Arrow, Box, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "dichtbij": close (near you) — round 8, 5 December 2026: Amina stands on the warehouse floor; one
  // box stands right beside her, big, a green ring round it on the floor and a green arrow pointing at
  // it: this one is close; a second box stands far away at the back, small. Before, a box in her arms
  // with two arrows: "close" did not read.
  'w.dichtbij': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The floor going back to the far wall */}
      <path d="M0 56H120V120H0Z" fill={PAL.mist} />
      <path d="M0 56H120" stroke={PAL.steel} strokeWidth="2" />
      {/* The far box, small at the back */}
      <Box x={98} y={50} w={10} h={8} depth={4} tape={false} />
      {/* The near box beside her, marked */}
      <ellipse cx="72" cy="104" rx="26" ry="6" fill="none" stroke={PAL.green} strokeWidth="3.4" />
      <Box x={56} y={74} w={30} h={28} depth={10} />
      <Arrow from={[74, 30]} to={[74, 58]} color={PAL.green} width={7} head={12} />
      <Figure who="amina" x={32} y={104} s={0.9} step={0.2} expr="pleased" gaze={[1, 0.4]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
