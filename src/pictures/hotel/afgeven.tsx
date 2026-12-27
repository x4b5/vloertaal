import { Armen, Romp } from '../echt/tafelmens';
import { tafelvlak } from '../echt/aantafel';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';
import { Bust } from '../bust';

export default {
  // "afgeven": to hand in — at the reception desk Amina holds a found brown wallet out over the counter
  // between her thumb and fingers; the receptionist's flat hand, palm up, comes from the right to take it.
  'w.afgeven': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Amina's hand, the wallet by its edge between thumb and fingers (the pinch pose), her arm from
          the shoulder, the elbow behind the counter (6 December 2026) */}
      <Romp who="amina" x={32} y={87} scale={0.56} />
      <Bust who="amina" x={32} y={87} scale={0.56} expr="pleased" reach={[{ side: 'r', pose: 'pinch', x: 51.6, y: 73.5, rotate: 40, scale: 0.6, fore: 15, hold: <>
        <rect x="70" y="46" width="28" height="20" rx="2" fill={PAL.brown} transform="translate(0 2.4)" />
        <rect x="70" y="46" width="28" height="20" rx="2" fill={PAL.cardDark} />
        <path d="M87 46H98V60H91Q87 60 87 56Z" fill={PAL.brown} />
        <circle cx="92.6" cy="53" r="2.2" fill={PAL.brass} />
      </> }]} />
      {tafelvlak()}
      <Armen who="amina" x={32} y={87} wat="l" sleeve={[PAL.green, PAL.greenShade]} />
      {/* The receptionist's flat hand, from the right, palm up, ready to take it */}
      <Hand pose="palm" x={119} y={70} rotate={-90} scale={0.6} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
