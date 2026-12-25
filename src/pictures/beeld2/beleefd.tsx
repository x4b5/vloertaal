import { voordeurOpen } from '../echt/bijmensen';
import type { JSX } from 'react';
import { Ground } from '../kit';
import { Figure } from '../bust';

export default {
  // "beleefd": polite — Bram holds the door open for Amina; she walks through, and they look at each
  // other with a friendly smile. A memory picture ('hook'): the gloss says the meaning.
  'w.beleefd': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={105} rx={52} ry={4} />
      {/* The open front door, the light of the hall behind it */}
      <g transform="translate(-33 0)">{voordeurOpen()}</g>
      <Figure who="amina" x={46} y={105} s={0.74} step={0.7} expr="pleased" gaze={[1, 0]} />
      <Figure who="bram" x={98} y={105} s={0.74} step={0.1} left expr="pleased" gaze={[1, 0.15]}
        near={[[13, -58], [21, -55]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
