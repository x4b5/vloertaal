import { Figure } from '../bust';
import { Ground, Move } from '../kit';
import { stofzuiger } from '../echt/huiselijk';
import type { JSX } from 'react';

export default {
  // "stofzuigen": to vacuum — an upright vacuum cleaner (handle, a purple body with its dust bag,
  // the wide floor head on the floor) leaning back as it is pushed; in front of its head a few
  // grey dust specks are pulled in (lines towards the mouth). Not "de stofzuiger", the red
  // canister standing still.
  // On the intro card she pushes the vacuum cleaner forward over the floor.
  'w.stofzuigen': () => (
    <g>
      <Move kind="from" dx={26}>
      <Ground cx={92} cy={107} rx={22} ry={3} />
      <g transform="translate(16 51.500) scale(.53)">{stofzuiger()}</g>
      <Figure who="amina" x={96} y={107} s={1} step={0.45} left expr="neutral" gaze={[1, 1]} near={[[13, -57], [23, -47]]} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
