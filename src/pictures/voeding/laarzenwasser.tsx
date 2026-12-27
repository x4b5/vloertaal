import { spatwater } from '../echt/achtste';
import { laarzen } from '../echt/spullen';
import { wasser } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Move, Hand, PAL, SKIN } from '../kit';

export default {
  // "de laarzenwasser": the boot washer (brushes that clean your boots) — a steel trough with blue brush rollers, green
  // rubber boots scrubbed between them, water on the brushes, a fist round the rail.
  // On the intro card the boots move along over the brushes: three rounds (back and forth, as you scrub).
  'w.laarzenwasser': () => (
    <g>
      {wasser()}
      <Move kind="from" dx={-14}>
        <g transform="translate(36 24) scale(.52)">{laarzen()}</g>
      </Move>
      {spatwater()}
      <Hand pose="grip" x={82} y={3.500} rotate={184} scale={0.6} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} arm={20} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
