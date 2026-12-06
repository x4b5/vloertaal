import type { JSX } from 'react';
import { Ground } from '../kit';
import { ReeferTruck } from './parts';

export default {
  // "de koelwagen": the refrigerated truck (a truck that keeps the food cold) — the white cooled lorry
  // of "de koelketen", larger: the blue cab, the white box with a big blue snowflake and the cooling
  // unit on the front top of the box, which tells it from a plain lorry.
  'w.koelwagen': () => (
    <g>
      <Ground cx={60} cy={106} rx={54} ry={4} />
      <g transform="translate(0 2)">
        <ReeferTruck />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
