import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shine } from '../kit';
import { Bust } from '../bust';

export default {
  // "afgeven": to hand in — at the reception desk Amina holds a found brown wallet out over the counter
  // between her thumb and fingers; the receptionist's flat hand, palm up, comes from the right to take it.
  'w.afgeven': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Amina's hand, the wallet by its edge between thumb and fingers (the pinch pose), her arm from
          the shoulder, the elbow behind the counter (6 December 2026) */}
      <Bust who="amina" x={30} y={88} scale={0.58} expr="pleased" reach={[{ side: 'r', pose: 'pinch', x: 51.6, y: 73.5, rotate: 40, scale: 0.6, fore: 15, hold: <>
        <rect x="70" y="46" width="28" height="20" rx="2" fill={PAL.brown} transform="translate(0 2.4)" />
        <rect x="70" y="46" width="28" height="20" rx="2" fill={PAL.cardDark} />
        <path d="M87 46H98V60H91Q87 60 87 56Z" fill={PAL.brown} />
        <circle cx="92.6" cy="53" r="2.2" fill={PAL.brass} />
      </> }]} />
      {/* The counter: a light ledge on a wooden front */}
      <rect x="0" y="84" width="120" height="24" rx="1" fill={PAL.wood} />
      <rect x="96" y="84" width="20" height="24" rx="1" fill={PAL.woodShade} />
      <path d="M30 90V104M60 90V104M90 90V104" stroke={PAL.woodShade} strokeWidth="2" />
      <rect x="0" y="76" width="120" height="9" rx="1.5" fill={PAL.paper} />
      <rect x="0" y="83" width="120" height="3" fill={PAL.paperShade} />
      <Shine d="M8 79.6H40" width={1.6} opacity={1} />
      {/* The receptionist's flat hand, from the right, palm up, ready to take it */}
      <Hand pose="side" x={119} y={70} rotate={-90} scale={0.6} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
