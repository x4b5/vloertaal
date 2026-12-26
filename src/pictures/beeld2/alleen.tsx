import type { JSX } from 'react';
import { Bust } from '../bust';
import { kuipstoel, langetafel } from '../echt/tweeentwintigste';

export default {
  // "alleen": alone — Henk sits by himself at the long canteen table, a mug in front of him; the
  // chairs beside him are empty. Not "de familie" (people close together). A memory picture ('hook').
  'w.alleen': () => (
    <g>
      <g transform="translate(66 -.5) scale(1.02) translate(-60 0)">{kuipstoel()}</g>
      <g transform="translate(95 -.5) scale(1.02) translate(-60 0)">{kuipstoel()}</g>
      <g transform="translate(33 -.5) scale(1.02) translate(-60 0)">{kuipstoel()}</g>
      <Bust who="henk" x={34.500} y={76.4} scale={0.6} emotion="sad" bold />
      {langetafel()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
