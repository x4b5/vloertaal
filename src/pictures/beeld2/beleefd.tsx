import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { Figure } from '../bust';

export default {
  // "beleefd": polite — Bram holds the door open for Amina; she walks through, and they look at each
  // other with a friendly smile. A memory picture ('hook'): the gloss says the meaning.
  'w.beleefd': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={105} rx={52} ry={4} />
      {/* The door frame and the bright room behind it */}
      <rect x="30" y="18" width="40" height="88" rx="2" fill={PAL.slate} />
      <rect x="35" y="23" width="30" height="83" fill={PAL.ice} />
      <Shine d="M39 28V44" width={2.6} opacity={0.7} />
      {/* The door leaf, swung open towards us on its hinges at the right */}
      <path d="M65 23L80 16V112L65 106Z" fill={PAL.blue} />
      <path d="M77 17.4L80 16V112L77 110.8Z" fill={PAL.blueShade} />
      <Figure who="amina" x={46} y={105} s={0.74} step={0.7} expr="pleased" gaze={[1, 0]} />
      <Figure who="bram" x={98} y={105} s={0.74} step={0.1} left expr="pleased" gaze={[1, 0.15]}
        near={[[13, -58], [21, -55]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
