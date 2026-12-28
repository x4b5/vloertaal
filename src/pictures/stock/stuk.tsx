import { blikje } from '../echt/allerlei';
import { stukDoos } from '../echt/allerlei';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "het stuk": the piece (one item: "twaalf stuks" is twelve pieces) — an open tray of tins, eleven
  // left in their rows, and one single tin lifted out in a hand: one piece.
  'w.stuk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {stukDoos()}
      {/* The tin in the hand: drawn first, the hand round it */}
      <g transform="translate(-4 2) rotate(-10 96 46)">
        <g transform="translate(31.700 16) scale(.67)">{blikje()}</g>
        <Hand pose="hold" x={96} y={64} scale={0.66} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} arm={106} mouw={-22} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
