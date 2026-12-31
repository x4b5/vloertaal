import { mes } from '../echt/snijden';
import type { JSX } from 'react';
import { Sparkle, Hand, PAL, SKIN } from '../kit';

export default {
  // "scherp": sharp — a big kitchen knife lies across the card, its cutting edge down and gleaming
  // (a glint on the edge), and a fingertip comes up from below and stops just short of the edge.
  'w.scherp': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* A cook's knife, its cutting edge down */}
      <g transform="translate(0 -26)">{mes()}</g>
      <Sparkle x={34} y={49} r={9} color={PAL.white} />
      <Sparkle x={34} y={49} r={4.6} color={PAL.yellowShine} />
      {/* The fingertip, stopped just under the edge */}
      <Hand pose="press" x={64} y={92} scale={0.8} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} arm={40} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
