import { aansteker, aanstekervlam } from '../echt/veertiende';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "open vuur": open fire — a big flame from a plain lighter: a blue lighter body with a steel wind hood
  // (its holes), the striker wheel and the gas button, and a tall orange flame with a yellow core above it.
  // Style B (2 December 2026): a slim body with small corners, as a real lighter, no rounded block.
  // Once and slowly: the flame comes up from the lighter (it is lit).
  'w.openvuur': () => (
    <g>
      <Move kind="sag" grow={0.3} once>{aanstekervlam()}</Move>
      {aansteker()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
