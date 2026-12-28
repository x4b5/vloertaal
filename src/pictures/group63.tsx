import { kruisdraaier, plattedraaier } from './echt/twaalfde';
import { inbussleutel } from './echt/snijden';
import type { JSX } from 'react';

/**
 * Word pictures, group 63 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * Lesson "Fixing things" (u.ruwbouw): fixing, tightening and gluing, and the hand tools for it, drawn
 * like the tools the owner approved (group53, group58 to group61): solid things get a slanted view
 * with a light top, a darker side and a ground shadow; a tool that is a bare bar keeps it flat.
 *
 *  - to fix (bevestigen): a hand presses a wooden board flat on a red brick wall; both screws are in
 *    the board, and short lines at one say it has just gone in (no drill: that is "boren").
 *  - to tighten (vastzetten): a hand from the left turns a nut down on its bolt in a lying orange
 *    steel plate, and a sky-blue arrow goes over it clockwise (no spanner: that is "de moersleutel").
 *  - to glue (lijmen): a hand squeezes a white glue bottle with an orange nozzle and a wood-coloured
 *    band; a straight line of white glue runs along the top of a wooden block to the nozzle.
 *  - the Allen key (de inbussleutel): one big L of six-sided bar, the long arm about twice the short
 *    one, a purple coating with the bare steel ends showing, a six-sided face at each end.
 *  - the Phillips and the flat screwdriver (./echt/twaalfde.tsx): a yellow and a red one upright in a
 *    screw in a plank, with the head of that screw from above in a round picture beside it.
 *
 * The six stand side by side in a picture choice, so each has its own main shape and colour: a red
 * wall with a hand on a board, an orange plate with a fist and a round arrow, a white bottle in a
 * hand over wood, a purple L, and two screwdrivers with their own handle colour, tip and screw head
 * (a point in a cross, a flat tip in one slot). The three verbs each have a hand doing the action.
 */

/* ------------------------------------------------------------------------------------------
 * Hands and the nut (vastzetten, lijmen)
 * ---------------------------------------------------------------------------------------- */

/* ------------------------------------------------------------------------------------------
 * The Allen key: a six-sided bar bent into an L
 * ---------------------------------------------------------------------------------------- */

export default {
  // "de inbussleutel": the Allen key — one big L of six-sided bar, the long arm longer than the
  // short one, in three facets, a purple coating with the bare steel ends, a six-sided end face.
  'w.inbussleutel': inbussleutel,

  // "de kruisschroevendraaier": the Phillips screwdriver — a yellow one with a pointed tip, in a
  // screw with a cross in a plank.
  'w.kruisschroevendraaier': () => kruisdraaier(),

  // "de platte schroevendraaier": the flat screwdriver — a red one with a long thin shaft and a
  // straight flat tip, in a screw with one slot in a plank.
  'w.platteschroevendraaier': () => plattedraaier(),
} as Record<string, () => JSX.Element>;
