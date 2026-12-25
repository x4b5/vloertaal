import { lekkan } from '../echt/slotronde4';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

/** A drop with its point up at (x, y), `s` times the size of a 12-tall drop. */
const drop = (x: number, y: number, s = 1) =>
  `M${x} ${y}Q${x + 5 * s} ${y + 7 * s} ${x + 5 * s} ${y + 9.5 * s}A${5 * s} ${5 * s} 0 0 1 ${x - 5 * s} ${y + 9.5 * s}Q${x - 5 * s} ${y + 7 * s} ${x} ${y}Z`;

export default {
  // "lekken": to leak — a white plastic can of chemicals with a crack low in its side: blue drops
  // run out of the crack and fall into a growing puddle on the floor.
  // On the intro card a drop falls from the crack into the puddle (three rounds: it keeps dripping).
  'w.lekken': () => (
    <g>
      {lekkan()}
      {/* The falling drop */}
      <Move kind="drop" dy={-18}>
        <path d={drop(70, 88, 0.6)} fill={PAL.sky} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
