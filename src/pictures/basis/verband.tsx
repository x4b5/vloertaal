import { gaas } from '../echt/streng';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

const SK = SKIN.bram;

export default {
  // "het verband": the bandage (style B, 2 December 2026) — an open hand whose palm and wrist are wrapped in
  // turns of white gauze that go round it on a slant, each turn over the one before (a grey edge under
  // it, a grey side where it goes round the hand); the top turn runs off to the roll of gauze at the side.
  // Turns that follow the hand, no longer flat white blocks sticking out on both sides.
  'w.verband': () => (
    <g strokeLinejoin="round">
      <Hand pose="open" x={46} y={100} scale={1.6} skin={SK} sleeve={[PAL.blue, PAL.blueShade]} arm={40} />
      {gaas()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
