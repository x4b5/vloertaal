import { AMINA, Vat } from './vak/delen';
import { Strijkt } from './film';
import { veegsel } from './echt/elfde';
import { cementzak } from './echt/negende';
import { mortelkuip } from './echt/slotronde';
import { baksteen } from './echt/maten';
import { handveger } from './echt/werkplaats';
import type { JSX } from 'react';
import { Ground } from './kit';

/**
 * Word pictures, group 58 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * Lesson "Bricklaying" (u.ruwbouw): six things of the bricklayer, drawn like the tiler's tools the
 * owner approved (group53): slanted, a light top, a darker side and a ground shadow.
 *
 *  - the mortar tub (de speciekuip): a wide, low green tub seen from above at an angle, a thick grey
 *    heap of mortar rising above its rim.
 *  - the brick trowel (de metseltroffel): a pointed steel blade flat on the ground with a heap of
 *    grey mortar on it (so it is not the tiler's empty trowel), a cranked neck, a wooden handle.
 *  - the brick (de baksteen): one orange-red brick as a long block, a light top, the long face at the
 *    front and the darker short end on the right.
 *  - the cement (het cement): a grey paper sack, open at the top with a rounded heap of grey powder
 *    in it, a heap of powder at its foot, and on its label a grey heap and grey lines (no bricks, so
 *    it is never the pick for "de baksteen"). Grey, with no header strip, so it is not the brown
 *    tile-adhesive bag (group53).
 *  - the jointer (het voegijzer): big, a wooden handle at the top left, a Z-shaped steel neck and a
 *    long steel rod running into the grey joint of a small piece of wall at the bottom right.
 *  - the hand brush (de handveger): from the side, a wooden back running out into a long handle with
 *    a hanging hole, soft yellow bristles that splay out at the bottom, a little heap of sand.
 *
 * The six stand side by side in a picture choice, so each has its own main shape and colour:
 * a green tub with a grey heap, a pointed grey blade with a cranked neck, an orange-red block (one
 * brick, in 3D), a standing grey sack, a thin rod in a flat brick wall, a wooden back with yellow
 * bristles. The trowel is all broad blade, the jointer is all thin rod over a wall, so the two steel
 * tools do not look alike.
 */

/** The mortar and the cement powder: between PAL.line and PAL.mist (as in group53). */

export default {
  // "de speciekuip": the mortar tub — a wide, low green tub seen at an angle, a thick grey heap of
  // mortar rising above its rim.
  'w.speciekuip': () => mortelkuip(),

  // "de baksteen": the brick — one orange-red brick as a long block: a light top, the long face at
  // the front, the darker short end on the right.
  'w.baksteen': () => baksteen(),

  // "het cement": the cement — a paper sack with a blue band and a drawing of bricks, open at the top
  // with grey powder in it, a heap of powder at its foot.
  'w.cement': () => cementzak(),

  // "de handveger": the hand brush — a wooden hand brush with dark bristles, and dust and crumbs in
  // front of it.
  'w.handveger': () => (
    <g strokeLinejoin="round">
      <Ground cx={58} cy={102} rx={52} ry={4.5} />
      <g transform="translate(24 21) scale(.8)">{veegsel()}</g>
      <Strijkt dx={-16} n={3} ms={3000} op={[-1, -7]}>
      <g transform="translate(-6 12) scale(.88)">
      <g transform="translate(164 -24) scale(-1.25 1.25)">{handveger()}</g>
      <Vat v="veger" op={[33, 79]} as={200} s={1.15} arm={[-34, -60]} wie={AMINA} />
      </g>
      </Strijkt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
