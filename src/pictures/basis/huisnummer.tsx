import { huisgevel, nummerbord } from '../echt/eenendertigste';
import type { JSX } from 'react';

export default {
  // "het huisnummer": the house number (style B, 2 December 2026) — the front of a house: brick wall under
  // the edge of the roof and its gutter, the front door with a letterbox and a door handle, and next to
  // the door the blue enamel number plate with a white rim, as on Dutch houses, with the number 12 in
  // white strokes. A house number is one of the three cases where a picture shows digits (docs/tekenstijl.md
  // "No text in pictures": the number exception); before, two white blocks, and before that a white
  // plate with two dark slots, which looked like a wall socket.
  'w.huisnummer': () => (
    <g>
      {huisgevel()}
      {nummerbord()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
