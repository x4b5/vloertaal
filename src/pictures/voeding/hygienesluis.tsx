import { sluismuur, wasbakje } from '../echt/figspul';
import type { JSX } from 'react';
import { Ground } from '../kit';
import { Figure } from '../bust';

export default {
  // "de hygiënesluis": the hygiene lock (the room where you get clean before you go in) — round 8,
  // 5 December 2026: only the way in: a green door to the production hall, a wash basin with its tap
  // right in front of it, and Bram walking up to it, past the basin, to go through. Before, a whole room
  // with two doors, brushes and an arrow: at 48 px a grey-green blot.
  'w.hygienesluis': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={54} ry={4} />
      {/* The wall, and the green door in it */}
      {sluismuur()}
      {/* The wash basin on its stand, the tap over it */}
      <g transform="translate(-5.5 0)">{wasbakje()}</g>
      {/* Bram on his way in */}
      <Figure who="bram" x={29} y={104} s={0.86} step={0.3} near={[[9, -55], [20.8, -58.4]]} far={[[11, -55], [23.4, -58]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
