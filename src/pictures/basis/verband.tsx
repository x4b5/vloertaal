import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shine } from '../kit';

const SK = SKIN.bram;

/** One turn of gauze round the hand: from its left edge (24, y) up a little to the right edge (69). */
const turn = (y: number, h = 11) => `M24 ${y}Q46 ${y + 2} 69 ${y - 8}V${y - 8 + h}Q46 ${y + 2 + h} 24 ${y + h}Z`;
/** The right third of a turn, where it goes round the side of the hand, out of the light. */
const side = (y: number, h = 11) => `M56 ${y - 2.4}Q63 ${y - 4.6} 69 ${y - 8}V${y - 8 + h}Q63 ${y - 4.6 + h} 56 ${y - 2.4 + h}Z`;

export default {
  // "het verband": the bandage (style B, 2 December 2026) — an open hand whose palm and wrist are wrapped in
  // turns of white gauze that go round it on a slant, each turn over the one before (a grey edge under
  // it, a grey side where it goes round the hand); the top turn runs off to the roll of gauze at the side.
  // Turns that follow the hand, no longer flat white blocks sticking out on both sides.
  'w.verband': () => (
    <g strokeLinejoin="round">
      <Hand pose="open" x={46} y={116} scale={1.6} skin={SK} />
      {/* The roll, standing on its side, and the loose end from the top turn to it */}
      <path d="M66 70L90 64V78L66 81Z" fill={PAL.paperShade} />
      <ellipse cx="96" cy="66" rx="14" ry="14" fill={PAL.line} />
      <ellipse cx="94" cy="64" rx="14" ry="14" fill={PAL.paper} />
      <circle cx="94" cy="64" r="9" fill="none" stroke={PAL.paperShade} strokeWidth="1.8" />
      <circle cx="94" cy="64" r="3.8" fill={PAL.mist} />
      {/* The turns round the palm and the wrist, the lowest first */}
      {[110, 100, 90, 80].map((y) => (
        <g key={y}>
          <path d={turn(y)} fill={PAL.line} transform="translate(0 2.6)" />
          <path d={turn(y)} fill={PAL.paper} />
          <path d={side(y)} fill={PAL.paperShade} />
        </g>
      ))}
      <Shine d="M28 84Q38 85 46 84" color={PAL.ice} width={2.4} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
