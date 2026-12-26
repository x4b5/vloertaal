import { grasstrook } from '../echt/figspul2';
import { bosmaaier } from '../echt/tuin';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

/** One blade of grass rooted at (x, y): h tall, its tip leaning `lean` units sideways, w wide at the root. */
const blade = (x: number, y: number, h: number, lean: number, w = 7) =>
  `M${x - w / 2} ${y}Q${x - w / 4 + lean * 0.2} ${y - h * 0.6} ${x + lean} ${y - h}Q${x + w / 4 + lean * 0.45} ${y - h * 0.55} ${x + w / 2} ${y}Z`;

export default {
  // "de bosmaaier": the brush cutter — a long straight shaft from an orange motor (top right) down to a
  // round cutting disc under an orange guard (bottom left), a wide handlebar across the middle; tufts of
  // tall grass round the disc.
  // On the intro card the whole tool sweeps across the grass from the left (three rounds: the tool at work).
  'w.bosmaaier': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The grass at the disc */}
      <g transform="translate(-6 40) scale(.72 .6)">{grasstrook()}</g>
      {[[12, 24, -3], [20, 30, 3], [46, 28, 4], [54, 22, -3]].map(([x, h, l]) => (
        <path key={x} d={blade(x, 101, h, l)} fill={PAL.green} />
      ))}
      <Move kind="turn" turn={25} at={[80, 40]}>
        {bosmaaier()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
