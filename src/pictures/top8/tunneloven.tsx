import { ovenwagen } from '../echt/werkplaats';
import { tunneloven } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move } from '../kit';

export default {
  // "de tunneloven": the tunnel kiln (a long oven; the products ride slowly through it) — a long, low kiln
  // seen from the side, open at both ends; through its wall three small glowing windows show the carts
  // inside. On the rails a row of carts with stacks of tiles: one going in on the left, one coming out on
  // the right (the tiles now baked a darker clay). An arrow over it shows the way through.
  // On the intro card the cart rides slowly into the kiln (three rounds: the carts keep going in).
  'w.tunneloven': () => (
    <g>
      {tunneloven()}
      <Move kind="slow" dx={-20} dy={-5}>
        {ovenwagen()}
      </Move>
      <Arrow from={[16, 14]} to={[100, 34]} width={5} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
