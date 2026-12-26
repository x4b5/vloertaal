import { stenenboog } from './echt/elfde';

import { cilinder, winkelhaak } from './echt/vakdingen';
import { geo, gradenboog } from './echt/maten';
import type { JSX } from 'react';
import { PAL, Shine } from './kit';

/**
 * Word pictures, group 65 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * Numbers (u.numbers), the lesson "Angles and round shapes". The words are drawn as the shapes
 * themselves (not as a tool or a building that has them), in the box of the approved tile
 * drawings: a flat shape is a cut-out with its depth edge in the shade colour under it and one
 * shine on the top left; the one solid (the cylinder) stands in the slanted view with a light top,
 * a darker right side and a ground shadow. Six silhouettes and six colours, so none can be taken
 * for another: a navy L, an orange quarter split in two, an ice-blue triangle, a purple curved band
 * on a dotted circle, a red upright block and a yellow leaning four-sided shape.
 *
 *  - de hoek: the angle — two navy bars meeting at a right angle (an L), a green arc in the
 *    corner between them.
 *  - de graad: the degree — a right angle split by a third line into two equal orange parts (the
 *    size of an angle, counted in degrees).
 *  - de geodriehoek: the set square with a protractor — a flat ice-blue triangle on its long
 *    side, a half-round scale with a few ticks inside and ruler marks along the bottom.
 *  - de boog: the arc, the curve — one thick purple piece of a circle, the rest of the circle
 *    dotted around it.
 *  - de cilinder: the cylinder — a red round block standing up, a light top, a darker right side,
 *    and the hidden back edge of its bottom dashed in a light line, as in a maths drawing of a solid.
 *  - het parallellogram: the parallelogram — one flat yellow shape, taller than wide, leaning to
 *    the right, its depth edge straight under it (a cut-out seen from the front, not a tile seen
 *    from above).
 */

/** The approved depth edge of a flat cut-out: the same shape in its shade colour, moved down. */
const DEPTH = 'translate(0 4)';

export default {
  // "de hoek": the angle — a navy L (two bars at a right angle) with a green arc in its corner. The navy rim
  // for the dark card (docs/tekenstijl.md, 5 December 2026).
  'w.hoek': () => {
    const arc = 'M66 80A32 32 0 0 0 34 48';
    return (
      <g strokeLinejoin="round">
        {winkelhaak()}
        <path d={arc} fill="none" stroke={PAL.leafShade} strokeWidth="7" strokeLinecap="round" transform="translate(0 3)" />
        <path d={arc} fill="none" stroke={PAL.leaf} strokeWidth="7" strokeLinecap="round" />
      </g>
    );
  },

  // "de graad": the degree — a right angle split by a middle line into two equal orange parts.
  'w.graad': () => gradenboog(),

  // "de geodriehoek": the set square with a protractor — a flat ice-blue triangle, a half-round
  // scale with a few ticks inside and ruler marks along the long side.
  'w.geodriehoek': () => geo(),

  // "de boog": the arc — a brick arch over a passage, the curve itself marked in purple.
  'w.boog': () => stenenboog(),

  // "de cilinder": the cylinder — a red round block, a light top, its hidden bottom edge dashed.
  'w.cilinder': () => cilinder(),

  // "het parallellogram": the parallelogram — a flat yellow shape, taller than wide, leaning right.
  'w.parallellogram': () => {
    const shape = '46,24 102,24 74,92 18,92';
    return (
      <g strokeLinejoin="round">
        <polygon points={shape} fill={PAL.yellowShade} stroke={PAL.yellowShade} strokeWidth="4" transform={DEPTH} />
        <polygon points={shape} fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="4" />
        <Shine d="M35 64L46 37" color={PAL.yellowShine} width={3.6} opacity={0.9} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
