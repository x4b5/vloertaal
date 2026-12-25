import { mes } from '../echt/snijden';
import type { JSX } from 'react';
import { Sparkle, Ground, Hand, PAL, SKIN } from '../kit';

export default {
  // "scherp": sharp — a big kitchen knife lies across the card, its cutting edge up and gleaming
  // (a glint on the edge), and a fingertip comes down from above and stops just short of the edge.
  'w.scherp': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={96} rx={50} ry={4} />
      {/* A cook's knife lying with its edge up */}
      <g transform="translate(0 142) scale(1 -1)">{mes()}</g>
      <Sparkle x={52} y={67} r={9} color={PAL.white} />
      <Sparkle x={52} y={67} r={4.6} color={PAL.yellowShine} />
      {/* The fingertip, stopped just above the edge */}
      <Hand pose="press" x={70} y={16} rotate={180} scale={0.7} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} arm={40} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
