import type { JSX } from 'react';
import { puinhoop } from '../echt/slotronde4';
import { schepMetPuin } from '../echt/eenendertigste';
import { Figure } from '../bust';
import { Ground } from '../kit';

export default {
  // "puin ruimen" (literally: to clear rubble): to clean up the mess: Bram lifts a shovel with broken bricks
  // off the heap.
  'w.puinruimen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={95} cy={108} rx={20} ry={3} />
      <g transform="translate(-4 22) scale(.8)">{puinhoop()}</g>
      <Figure who="bram" x={96} y={108} s={1} step={0.5} left expr="neutral" gaze={[1, 1]} near={[[12, -57], [23, -50]]} far={[[-8, -57], [2, -45]]}>
        <g transform="translate(3.500 -45) rotate(-13)">{schepMetPuin()}</g>
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
