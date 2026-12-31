import { blikje, stukDoosVoor } from '../echt/allerlei';
import { stukDoos } from '../echt/allerlei';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';
import { Langs } from '../film';

export default {
  // "het stuk": the piece (one item: "twaalf stuks" is twelve pieces) — an open tray of tins, eleven
  // left in their rows, and one single tin lifted out in a hand: one piece.
  'w.stuk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {stukDoos()}
      {/* The tin in the hand: drawn first, the hand round it. It comes out of the empty place in the corner */}
      <Langs ms={2600} at={[96, 46]} weg={[[0, -17, 25, 10], [0.14, -17, 25, 10], [0.55, -12, 0, 6]]}>
      <g transform="translate(-4 2) rotate(-10 96 46)">
        <g transform="translate(31.700 16) scale(.67)">{blikje()}</g>
        <Hand pose="hold" x={96} y={64} scale={0.66} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} arm={106} mouw={-22} />
      </g>
      </Langs>
      {stukDoosVoor()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
