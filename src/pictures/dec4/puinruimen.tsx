import type { JSX } from 'react';
import { puinhoop } from '../echt/slotronde4';
import { schepMetPuin } from '../echt/eenendertigste';
import { schep } from '../afval/opscheppen';
import { Ground } from '../kit';
import clips from '../mens/clips.json';
import { Veegt } from '../mens/meet';

export default {
  // "puin ruimen" (literally: to clear rubble): to clean up the mess: Bram lifts a shovel with broken bricks
  // off the heap.
  'w.puinruimen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={95} cy={108} rx={20} ry={3} />
      <g transform="translate(-4 22) scale(.8)">{puinhoop()}</g>
      <g transform="translate(117 10.6) scale(-.9 .9)"><Veegt clip={clips.vegen} who="bram" x={6} y={62} traag={1.3} steel={[3, 22, -2, 14]} recht={2} ding={(q, h) => schep(q, h, schepMetPuin())} /></g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
