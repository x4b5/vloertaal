import type { JSX } from 'react';
import { steek, zeskant } from '../echt/sleutels';
import { Ground, Move } from '../kit';

export default {
  // "de steeksleutel": the open-end spanner — a long chrome spanner rising to the top right, an open U-jaw at
  // the bottom-left end and the bigger jaw at the top right round a light hex nut (proud of the jaw) with the bolt end in it.
  'w.steeksleutel': () => (
    <g>
      <Ground cx={62} cy={106} rx={46} ry={4} />
      <g transform="translate(85 32) rotate(140)">
        {zeskant()}
        <Move kind="turn" turn={-35} at={[0, 0]}>{steek()}</Move>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
