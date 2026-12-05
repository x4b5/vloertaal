import type { JSX } from 'react';
import { Bust, StrangerBust } from '../bust';
import { Hand, Move, PAL, SKIN, limb } from '../kit';
import { HardHat } from '../gear';

/** A gold coin, seen a little from the side. */
const coin = (x: number, y: number) => (
  <g>
    <ellipse cx={x} cy={y + 2.4} rx="9" ry="8" fill={PAL.yellowShade} />
    <ellipse cx={x} cy={y} rx="9" ry="8" fill={PAL.yellow} />
    <ellipse cx={x} cy={y} rx="5" ry="4.2" fill="none" stroke={PAL.yellowShade} strokeWidth="1.6" />
  </g>
);

export default {
  // "de tussenpersoon": the middleman (someone who arranges work for money) — a man in a dark suit (no
  // face: a stranger, not one of the cast; style B: StrangerBust) holds up a yellow hard hat, the job; Amina, on the left, has
  // to give him a coin for it, his other hand open for the money. On the intro card the coin goes from
  // her to his open hand (once: she pays him).
  'w.tussenpersoon': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The middleman (style B: the stranger in his suit, no face): one arm up with the hard hat
          (the job), the other hand open for the money */}
      <StrangerBust x={84} y={124} scale={0.56} />
      <path d={limb([100, 104], [104, 56], 9, 7.4)} fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      {/* The fist round the brim of the hard hat (5 December 2026, pose "grip") */}
      <HardHat x={99} y={49.5} s={0.32} />
      <Hand pose="grip" x={104} y={56.2} scale={0.45} skin={SKIN.henk} />
      <path d={limb([72, 106], [62, 86], 9, 7.4)} fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      <Hand pose="open" x={63} y={88} rotate={-58} scale={0.42} skin={SKIN.henk} mirror />
      {/* Amina, who must pay */}
      <Bust who="amina" x={34} y={124} scale={0.54} expr="disappointed" />
      {/* The coin, going into his hand */}
      <Move kind="slow" dx={-24} dy={32} once>
        {coin(57, 60)}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
