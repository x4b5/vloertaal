import { schaarHek, schaarOnder, schaarVloer } from '../echt/laatste';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { Film } from '../film';
import { zacht } from '../gang';
import { r1 } from '../kit';

export default {
  // "de hoogwerker": the aerial work platform — a scissor lift seen from the side: an orange base on
  // four wheels, the yellow scissor arms crossed twice, and on top a deck with a yellow railing; Bram
  // in his hi-vis vest and hard hat stands in the basket, his hands on the top rail.
  'w.hoogwerker': () => (
    <Film ms={4200} draw={(t) => {
      // Up slowly, the platform level all the way
      const h = 20 + Math.round(24 * zacht(t, 0.06, 0.94));
      const [x, y] = schaarVloer(h);
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {schaarOnder(h)}
          <Figure who="bram" x={r1(x - 5)} y={r1(y)} s={0.46} step={0.2} expr="neutral" near={[[14, -64], [22, -59]]} far={[[8, -64], [16, -59]]} />
          {schaarHek(h)}
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
