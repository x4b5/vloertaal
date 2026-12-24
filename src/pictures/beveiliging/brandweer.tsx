import type { JSX } from 'react';
import { Ground, Move, PAL, Shine } from '../kit';
import { brandweer } from '../echt/voertuigen';

/** A wheel at (x, y): tyre, rim, hub. */
const wheel = (x: number, y: number) => (
  <g key={x}>
    <circle cx={x} cy={y} r="10" fill={PAL.tyre} />
    <circle cx={x} cy={y} r="5.2" fill={PAL.steel} />
    <circle cx={x} cy={y} r="2" fill={PAL.steelDark} />
  </g>
);

export default {
  // "de brandweer": the fire brigade (style B, 2 December 2026) — a red fire engine from the side, driving
  // to the right: the crew cab with its slanted windscreen and the blue light bar on its roof, the body
  // with silver roller shutters over the lockers (their horizontal slats), a yellow reflective band, the
  // ladder on the roof, a front bumper and three wheels. A truck with the parts of a fire engine, not a
  // box with three equal windows (which read as a bus).
  // Moves: the fire engine drives in from the left and stops where it is drawn (once).
  'w.brandweer': brandweer,
} as Record<string, () => JSX.Element>;
