import type { JSX } from 'react';
import { puinhoop } from '../echt/slotronde4';
import { schepMetPuin } from '../echt/eenendertigste';
import { Figure } from '../bust';
import { Ground, r1 } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "puin ruimen" (literally: to clear rubble): to clean up the mess: Bram lifts a shovel with broken bricks
  // off the heap.
  'w.puinruimen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={95} cy={108} rx={20} ry={3} />
      <g transform="translate(-4 22) scale(.8)">{puinhoop()}</g>
      <Film ms={3600} draw={(t) => {
        // The shovel goes into the heap, low, and comes up with the rubble; the far hand on the grip is what it turns about
        const laag = (1 - zacht(t, 0.34, 0.86)) * 19;
        const duw = 5 * (zacht(t, 0.06, 0.3) - 1);
        const h = laag * Math.PI / 180;
        const voor: [number, number] = [r1(2 + 21 * Math.cos(h) + 5 * Math.sin(h) + duw), r1(-45 + 21 * Math.sin(h) - 5 * Math.cos(h))];
        return (
      <Figure who="bram" x={96} y={108} s={1} step={0.5} left expr="neutral" gaze={[1, 1]} near={[[r1(12 + duw * 0.500 - laag * 0.15), r1(-57 + laag * 0.2)], voor]} far={[[r1(-8 + duw * 0.500), -57], [r1(2 + duw), -45]]}>
        <g transform={`translate(${r1(duw)} 0) rotate(${r1(laag)} 2 -45) translate(3.500 -45) rotate(-13)`}>{schepMetPuin()}</g>
      </Figure>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
