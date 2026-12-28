import { spatwater } from '../echt/achtste';
import { laarzen } from '../echt/spullen';
import { wasser } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Hand, PAL, r1, SKIN } from '../kit';
import { Film } from '../film';

export default {
  // "de laarzenwasser": the boot washer (brushes that clean your boots) — a steel trough with blue brush rollers, green
  // rubber boots scrubbed between them, water on the brushes, a fist round the rail.
  // On the intro card the boots move along over the brushes: three rounds (back and forth, as you scrub).
  'w.laarzenwasser': () => (
    <g>
      {wasser()}
      <Film ms={3600} draw={(t) => (
      <g transform={`translate(${r1(5 * Math.sin(t * Math.PI * 6))} ${r1(-Math.abs(Math.sin(t * Math.PI * 6)))})`}>
        <g transform="translate(36 24) scale(.52)">{laarzen()}</g>
      </g>
      )} />
      <Film ms={3600} draw={(t) => <g transform={`translate(0 ${r1(3 * ((t * 7) % 1))})`} opacity={t >= 1 ? 1 : r1(1 - ((t * 7) % 1) * 0.7)}>{spatwater()}</g>} />
      <Hand pose="grip" x={82} y={3.500} rotate={184} scale={0.6} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} arm={20} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
