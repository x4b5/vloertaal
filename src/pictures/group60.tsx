import { houtenhamer } from './echt/gerei';
import { handschaaf } from './echt/metaal';
import { hamer } from './echt/dagelijks';
import { houtbeitel } from './echt/klein';
import { handzaag, kapzaag } from './echt/snijden';
import type { JSX } from 'react';
import { Move } from './kit';

/**
 * Word pictures, group 60 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * Lesson "Working with wood" (u.ruwbouw): the carpenter's hand tools. One recipe for all six, like
 * the pincers of group53: each tool lies flat on the card, seen from the side, with a depth edge
 * (the same shape in its shade colour, a little lower and to the right) and no ground shadow. Steel
 * is mid grey with a dark depth edge, so it carries the shape on the white and the dark card.
 *
 *  - the handsaw (de handzaag): a long grey blade tapering from the heel to a narrow tip, big dark
 *    teeth along the bottom, an orange closed handle, rising a little to the right.
 *  - the tenon saw (de kapzaag): a short, deep, straight grey blade with a yellow brass strip along
 *    its back and fine dark teeth, a wooden closed handle, lying level.
 *  - the wood chisel (de houtbeitel): a long wooden handle, a steel ring and a long, narrow steel
 *    blade (narrower than the handle) ending in a light bevel and a white cutting edge, rising to
 *    the right.
 *  - the hand plane (de handschaaf): a long, low red body on a dark sole, a wooden handle leaning
 *    back at the rear, the steel iron leaning back in the middle, a round wooden knob at the front.
 *  - the carpenter's hammer (de timmermanshamer): a long, slim steel head with a square striking
 *    face at one end and a wedge-shaped pen at the other, the light wooden handle through its middle.
 *  - the mallet (de houten hamer): a big square-cornered block of light wood on a thick darker
 *    wooden handle, the handle's end showing on its top.
 *
 * The six stand side by side in a picture choice, so each has its own main shape and colour: a
 * tapering blade with an orange handle, a deep square blade under a yellow strip, a thin stick with
 * a narrow blade, a low red block with two wooden handles, a slim grey head on a light stick, a
 * big wooden block on a dark stick.
 */

export default {
  // "de handzaag": the handsaw — a long grey blade tapering from the heel to a narrow tip, big dark
  // teeth along the bottom, an orange closed handle, rising a little to the right. On the intro
  // card it saws once along its blade: a pull back, then a push forward (as "zagen").
  'w.handzaag': handzaag,

  // "de kapzaag": the tenon saw — a short, deep, straight grey blade with a yellow brass strip along
  // its back, fine dark teeth along the whole bottom and a wooden closed handle, lying level. On
  // the intro card it saws once: a pull back, then a push forward.
  'w.kapzaag': kapzaag,

  // "de houtbeitel": the wood chisel — a long wooden handle, a steel ring, a short neck and a long,
  // narrow steel blade (narrower than the handle) ending in a light bevel and a white cutting edge,
  // rising to the right. On the intro card it is pushed forward along its blade, as it cuts.
  'w.houtbeitel': houtbeitel,

  // "de handschaaf": the hand plane — a long, low red body on a dark sole, a wooden handle leaning
  // back at the rear, the steel iron leaning back in the middle, a round wooden knob at the front.
  // On the intro card it is pushed forward once, as it planes.
  'w.handschaaf': handschaaf,

  'w.timmermanshamer': hamer,

  // "de houten hamer": the mallet — a big square-cornered block of light wood on a thick darker
  // wooden handle, the handle's end showing on its top. On the intro card it swings down once
  // from further back, round the end of its handle.
  'w.houtenhamer': () => (
    <Move kind="turn" turn={-35} at={[62, 106]}>{houtenhamer()}</Move>
  ),
} as Record<string, () => JSX.Element>;
