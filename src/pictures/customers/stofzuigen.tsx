import { Figure } from '../bust';
import { Ground, r1 } from '../kit';
import { Film } from '../film';
import { stofzuiger } from '../echt/huiselijk';
import type { JSX } from 'react';

export default {
  // "stofzuigen": to vacuum — an upright vacuum cleaner (handle, a purple body with its dust bag,
  // the wide floor head on the floor) leaning back as it is pushed; in front of its head a few
  // grey dust specks are pulled in (lines towards the mouth). Not "de stofzuiger", the red
  // canister standing still.
  // On the intro card she pushes it away and pulls it back, twice, her body going along.
  'w.stofzuigen': () => (
    <Film ms={3400} draw={(t) => {
      // How far it is pulled in: away at the start and at the end, near her in between
      const d = 16 * (1 - Math.cos(t * 4 * Math.PI)) / 2;
      return (
        <g>
          <Ground cx={92} cy={107} rx={22} ry={3} />
          <g transform={`translate(${r1(16 + d)} 51.500) scale(.53)`}>{stofzuiger()}</g>
          <g transform={`translate(${r1(d * 0.22)} 0)`}>
            <Figure who="amina" x={96} y={107} s={1} step={0.45} left expr="neutral" gaze={[1, 1]} near={[[13 - d * 0.5, -57 + d * 0.35], [23 - d * 0.78, -47]]} />
          </g>
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
