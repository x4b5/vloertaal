import { roostervloer } from '../echt/figspul2';
import { mest } from '../echt/gewas';
import type { JSX } from 'react';
import { Ground } from '../kit';
import clips from '../mens/clips.json';
import { Veegt } from '../mens/meet';
import { schuif } from './voeren';

export default {
  // "uitmesten": to muck out — Jada pushes the manure over the stable floor with a manure scraper (a
  // long handle, a wide rubber blade on the floor) towards the slatted floor; a heap of brown
  // manure with bits of straw in front of the blade, a smear behind it.
  // On the intro card she pushes the manure to the slats.
  'w.uitmesten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={105} rx={54} ry={3.4} />
      {/* The concrete floor and the slats at the right, with the dark gaps */}
      {roostervloer()}
      {/* Jada with the scraper */}
      <g transform="translate(55 63.4) scale(.4)">{mest()}</g>
      <g transform="translate(9 19) scale(.82)"><Veegt clip={clips.vegen} who="jada" x={4} y={62} ding={schuif} /></g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
