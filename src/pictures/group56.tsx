import { verfblik } from './echt/zevenentwintigste';
import { kwastje, vaatje } from './echt/plaatsen';
import type { JSX } from 'react';
import { Ground, PAL, Shine } from './kit';

/**
 * Word pictures, group 56 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The lesson "Painting" (u.afbouw): six things of the painter. Things with depth are drawn in
 * three dimensions (a slanted view with a light top, a darker side and a ground shadow) like the
 * approved tiling tools; the two brushes are flat, like the approved pencil and pincers.
 *
 *  - the paint (de verf): an open grey paint tin full to the brim with blue paint, the paint running
 *    over the front rim in drips, a wire bail handle with a wooden grip.
 *  - the paintbrush (de kwast): a wide flat brush lying level: a block of
 *    light bristles narrowing to a straight blue-dipped edge, a steel band, a long wooden handle.
 *  - the small brush (het penseel): a green handle tapering to its end, slanting down to the right, a
 *    steel band and a flat flaring tuft with a blue tip, a stroke of blue paint running from it.
 *  - the stirring stick (de roerstok): one bare flat wooden slat, no pot, its lower end dipped in
 *    blue paint with a drop hanging from it, a curved arrow round the dipped end for the stirring.
 *  - the masking tape (de tape): a yellow roll lying flat, seen from above, with a cardboard core and
 *    a real hole through it; the loose end peels off the side and runs out to the right, torn.
 *  - the paint kettle (het strijkvaatje): a small squat red pot with straight sides, blue paint in it
 *    and running over the front rim, a brush standing in it, a steel ear with a ring on each side,
 *    gripped by a hand (improved by hand on 20 November 2026: the empty pot read as a cooking pan).
 *
 * The six stand side by side in a picture choice, so each has its own main shape and colour:
 * a grey tin full of blue paint, a wide brush lying level, a slanting green brush with a paint
 * stroke, a bare wooden slat, a yellow ring with a tail, a red pot with paint and a brush, in a hand.
 */

/** An ellipse as a closed path (for shapes with a hole, filled with evenodd). */
const oval = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy}A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}Z`;

export default {
  // "de verf": the paint — an open grey paint tin full to the brim with blue paint, a curl of light
  // on the paint, the paint running over the front rim in drips; a bail handle with a wooden grip.
  'w.verf': () => (
    <g strokeLinejoin="round">
      {verfblik()}
    </g>
  ),

  // "de tape": the masking tape — a yellow roll lying flat, seen from above, with a cardboard core
  // and a hole right through it; the loose end peels off the side and runs out to the right, torn.
  'w.tape': () => (
    <g strokeLinejoin="round">
      <Ground cx={56} cy={67} rx={36} ry={24} />
      {/* The side of the roll, with the hole open through it */}
      <path
        d="M12 50A36 24 0 0 1 84 50V62A36 24 0 0 1 12 62Z M35.3 56A15.5 10.5 0 0 0 60.7 56A15.5 10.5 0 0 0 35.3 56Z"
        fill={PAL.yellowShade}
        fillRule="evenodd"
      />
      {/* The inside wall of the core, seen through the hole */}
      <path d={`${oval(48, 50, 15.5, 10.5)} M35.3 56A15.5 10.5 0 0 0 60.7 56A15.5 10.5 0 0 0 35.3 56Z`} fill={PAL.cardDark} fillRule="evenodd" />
      {/* The top of the roll, then the cardboard core round the hole */}
      <path d={`${oval(48, 50, 36, 24)} ${oval(48, 50, 19.5, 13)}`} fill={PAL.yellow} fillRule="evenodd" />
      <path d={`${oval(48, 50, 19.5, 13)} ${oval(48, 50, 15.5, 10.5)}`} fill={PAL.card} fillRule="evenodd" />
      {/* The loose end, peeling off the side and running out to the right, its end torn */}
      <path d="M81.8 58.2C92 59 100 66 106 73L103.5 75L107.5 76.8L104 78.5L107 80.5C99 80 90 75 81.8 70.2Z" fill={PAL.yellow} />
      <Shine d="M18 42Q24 31 38 28" color={PAL.yellowShine} width={3.6} opacity={0.9} />
    </g>
  ),

  // "het strijkvaatje": the paint kettle — a small, squat red pot with straight sides and an empty dark
  // inside, a steel ear with a ring on each side of the rim, gripped at its side by a hand,
  // the thumb over its front, the way a painter holds it.
  'w.strijkvaatje': () => (
    <g strokeLinejoin="round">
      <Ground cx={63} cy={106} rx={34} ry={3.6} />
      <g transform="translate(5 28)">
        {kwastje()}
        {vaatje()}
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
