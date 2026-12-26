import { PolitiePet } from '../echt/streng';
import { straat } from '../echt/werktuig';
import type { JSX } from 'react';
import { politie } from '../echt/voertuigen';
import { JAS } from '../leven/vreemde';
import { Bust, StrangerBust } from '../bust';

export default {
  // "aanhouden": to hold someone (until the police come) — Henk, the guard in his navy uniform (right),
  // holds a man in a dark jumper (left; the stranger, StrangerBust) firmly by the upper arm; a blue police light
  // (top left) says the police are on their way.
  // On the intro card Henk's hand comes to the person's arm and takes hold. Once (it happens once).
  'w.aanhouden': () => {
    return (
      <g strokeLinejoin="round">
        {/* The police are coming */}
        <g transform="translate(0 7)">{straat()}</g>
        <g transform="translate(26 2) scale(.5)">{politie()}</g>
        {/* The person he holds: a stranger, not one of the cast */}
        <StrangerBust x={34} y={124} scale={0.58} emotion="worried" trui={JAS} />
        {/* Henk, the guard: his arm from his own shoulder, bent at the elbow, his hand round the person's upper arm */}
        <Bust who="henk" x={89} y={123} scale={0.58} expr="neutral" bold reach={[{ side: 'l', pose: 'rand', x: 64, y: 113, rotate: -78, scale: 0.52, elbow: [77, 124], move: { kind: 'from', dx: 16, once: true } }]} />
        <PolitiePet x={89} y={123} scale={0.58} links />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
