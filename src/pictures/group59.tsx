import { lagenmaatlat } from './echt/tweeendertigste';
import { metseltouw } from './echt/vierde';

import { klosmuur, profielmuur } from './echt/slotronde';
import { kopSteen, strekSteen } from './echt/maten';
import type { JSX } from 'react';
import { Arrow } from './kitMeer';
import { PAL } from './kit';

/**
 * Word pictures, group 59 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * Lesson "A straight wall" (u.ruwbouw): how a bricklayer keeps a wall straight and level, drawn like
 * the tools the owner approved (group53, group58): one object, large, slanted, a light top, a darker
 * side and a shadow.
 *
 *  - the brick line (het metseltouw): a thick orange string pulled tight and level between two
 *    wooden L-shaped line blocks that face each other, a few turns wound round each block.
 *  - the line block (de klos): one wooden block hooked over the corner of a brick wall, string wound
 *    round it and pulled tight from it along the front of the wall (round 7, 5 December 2026).
 *  - the gauge rod (de lagenmaatlat): a tall wooden lath upright against the front of a brick wall,
 *    its marks level with the bed joints (round 7, 5 December 2026).
 *  - the corner profile (het profiel): one tall grey steel post standing at the end of a low brick
 *    wall, a mark on the post at every joint of the wall.
 *  - the header (de kop): one brick seen end-on, its short end facing us, a blue arrow pointing at it.
 *  - the stretcher (de strek): one brick seen from the side, its long side facing us, a blue arrow
 *    pointing at it.
 *
 * The six stand side by side in a picture choice, so each has its own main shape: a long level line
 * between two small blocks, one wooden block on the corner of a wall with the string along it, a
 * striped wooden lath in front of a tall wall, a tall grey post beside a low wall, and one brick with either its small end or its long side
 * towards us.
 */

export default {
  // "het metseltouw": the brick line — an orange string pulled tight between the two higher ends of a
  // half-built wall, a wooden block at each end; the next brick is laid along it.
  'w.metseltouw': metseltouw,

  // "de klos": the line block (round 7, 5 December 2026) — at the corner of a brick wall going back
  // to the left, one wooden block hooked over the corner (its foot on the top of the wall, its leg
  // down along the end), the orange string wound round its leg and pulled tight from it along the
  // front of the wall, level, to the far corner off the card: the line for the next course. Before,
  // the block alone, which read as a boot.
  'w.klos': () => klosmuur(),

  // "de lagenmaatlat": the gauge rod (round 7, 5 December 2026) — a tall wooden lath held upright
  // against the front of a brick wall, its dark marks exactly level with the wall's bed joints, one
  // mark for every course; a hole at its foot. "Het profiel" is a steel post at the end of a low
  // wall; this lath stands in front of a wall as tall as itself. Before, a lath without a wall.
  'w.lagenmaatlat': () => lagenmaatlat(),

  // "het profiel": the corner profile — one tall blue post (a strong colour, so it stands out from the
  // wall) at the end of a low brick wall, a mark on the post at every joint of the wall, and the orange
  // mason's line tied to it at the next course, pulled along the wall.
  'w.profiel': () => profielmuur(),

  // "de kop": the header — one brick seen end-on, its long side going back into the picture: the short
  // end towards us is the kop, in a lighter tint and ringed in blue, and a blue arrow points straight at it.
  'w.kop': () => (
    <g>
      {kopSteen()}
      <path d="M35.2 67H76V93H35.2Z" fill="none" stroke={PAL.sky} strokeWidth="2.6" strokeLinejoin="round" />
      <Arrow from={[4, 80]} to={[31, 80]} color={PAL.sky} width={7} head={11} />
    </g>
  ),

  // "de strek": the stretcher — one brick from the side, its long side towards us, an arrow at it.
  'w.strek': () => (
    <g>
      {strekSteen()}
      <path d="M10.4 49H84V72.4H10.4Z" fill="none" stroke={PAL.sky} strokeWidth="2.6" strokeLinejoin="round" />
      <Arrow from={[47, 112]} to={[47, 77]} color={PAL.sky} width={7} head={11} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
