import { roerlat, verfemmer, verfrand } from './echt/slotronde';
import { penseel, verfstreek } from './echt/huiselijk';
import { kwastje, vaatje } from './echt/plaatsen';
import type { JSX } from 'react';
import { Ground, Move, PAL, Shade, Shine } from './kit';
import { kwast } from './echt/spullen';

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

/** Blue paint (de verf, de roerstok, the brush tips, the kettle): base, shade, highlight. */
const PAINT = [PAL.sky, PAL.skyShade, PAL.ice] as const;

/** A drip of paint hanging from y `top`: `w` wide there, narrowing, ending in a round drop. */
const drip = (x: number, top: number, len: number, w: number) => {
  const [n, r, b] = [w * 0.24, w * 0.34, top + len];
  return `M${x - w * 1.1} ${top - 1}Q${x} ${top + 4} ${x + w * 1.1} ${top - 1}C${x + w * 0.6} ${top + 3} ${x + n} ${top + 5} ${x + n} ${top + len * 0.5}` +
    `C${x + n} ${b - 5} ${x + r} ${b - 3} ${x + r} ${b + 1}C${x + r} ${b + 6} ${x - r} ${b + 6} ${x - r} ${b + 1}C${x - r} ${b - 3} ${x - n} ${b - 5} ${x - n} ${top + len * 0.5}C${x - n} ${top + 5} ${x - w * 0.6} ${top + 3} ${x - w * 1.1} ${top - 1}Z`;
};

/** An ellipse as a closed path (for shapes with a hole, filled with evenodd). */
const oval = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy}A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}Z`;

export default {
  // "de verf": the paint — an open grey paint tin full to the brim with blue paint, a curl of light
  // on the paint, the paint running over the front rim in drips; a bail handle with a wooden grip.
  'w.verf': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={103} rx={40} ry={4.5} />
      {/* The bail handle, behind the tin, with a wooden grip */}
      <path d="M23 54Q17 14 60 14Q103 14 97 54" fill="none" stroke={PAL.steel} strokeWidth="4.4" strokeLinecap="round" />
      <rect x="46" y="9.5" width="28" height="9" rx="4.5" fill={PAL.wood} />
      {/* The tin */}
      <Shade color={PAL.steel} opacity={0.9} at={[102, 74, 18, 44]}>
        <path d="M22 50V92A38 10 0 0 0 98 92V50Z" fill={PAL.mist} />
      </Shade>
      <circle cx="23" cy="56" r="4" fill={PAL.slate} />
      <circle cx="97" cy="56" r="4" fill={PAL.slate} />
      {/* The open top: the rim, the paint filling it, running over the front */}
      <ellipse cx="60" cy="50" rx="38" ry="11.5" fill={PAL.steel} />
      <ellipse cx="60" cy="49.5" rx="34" ry="9" fill={PAINT[0]} />
      <path d={drip(36, 55, 24, 10)} fill={PAINT[0]} />
      <path d={drip(57, 57, 13, 9)} fill={PAINT[0]} />
      <path d={drip(81, 54, 32, 10)} fill={PAINT[1]} />
      <Shine d="M38 48Q46 43.5 60 43.5" color={PAINT[2]} width={3.4} opacity={1} />
      <Shine d="M30 72V88" width={4} opacity={0.75} />
    </g>
  ),

  // "de kwast": the paintbrush — a wide flat brush lying level: a tall block of light bristles on
  // the left with a blue dipped tip, a steel band narrowing to a long wooden handle with a hole.
  'w.kwast': kwast,

  // "het penseel": the small brush for corners — a green handle, thick at the band and tapering to
  // its end, a steel band and a flat tuft that flares out, its tip in blue; a stroke of blue paint
  // runs from the tip, so it is a brush and not a pen.
  // On the intro card: the brush moves along and paints the stroke behind it.
  'w.penseel': () => (
    <g>
      <Move kind="grow" grow={0.1}>{verfstreek()}</Move>
      <Move kind="from" dx={-44} dy={6}>
        <g transform="translate(0 -4) rotate(-42 60 60)">{penseel()}</g>
      </Move>
    </g>
  ),

  // "de roerstok": the stirring stick (round 8, 5 December 2026) — a flat wooden slat standing
  // slanted in an open bucket of blue paint, an orange arrow going round it over the paint: stirring.
  // Before, the slat alone with the arrow: without a bucket it read as a screw.
  // On the intro card the slat swings through the paint, as the arrow goes.
  'w.roerstok': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {verfemmer()}
      {/* The back half of the stirring arrow, behind the slat */}
      <path d="M36 46A26 7 0 0 1 86 46" fill="none" stroke={PAL.orange} strokeWidth="5" />
      {/* The slat, standing in the paint */}
      <Move kind="turn" turn={-18} at={[62, 66]}>
        {roerlat()}
      </Move>
      {/* The paint closing round the slat, and the front half of the arrow with its head */}
      <ellipse cx="61" cy="65" rx="8" ry="2.4" fill={PAINT[1]} />
      <path d="M86 46A26 7 0 0 1 44 52.6" fill="none" stroke={PAL.orange} strokeWidth="5" />
      <polygon points="46,45 32,52 46,59" fill={PAL.orange} stroke={PAL.orange} strokeWidth="2.6" />
      {/* The rim in front */}
      {verfrand()}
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
