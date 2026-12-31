import { kamerbord, kamermuur } from '../echt/tweeendertigste';
import type { JSX } from 'react';

/** The strokes of 1 and 2, as on the house-number plate (basis/huisnummer.tsx), copied so this picture does not pull in that group. */
const bord = kamerbord(['M-5 -8L2 -13V13', 'M-8 -6Q-8 -13 0 -13Q8 -13 8 -6Q8 0 0 5L-9 13H9']);

export default {
  // "het kamernummer": the room number — the wall beside a closed door from nearby, a little from the side, with the
  // room's blue enamel plate on it (white rim, as the house number). The number is 12 in white strokes: the owner
  // allowed digits here too (docs/tekenstijl.md).
  'w.kamernummer': () => (
    <g>
      {kamermuur()}
      {bord()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
