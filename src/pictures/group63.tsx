import { Strijkt } from './film';
import { kruisdraaier, plattedraaier } from './echt/twaalfde';
import { bevestigen } from './echt/derde';
import { ring, zeskant } from './echt/sleutels';
import { lijmblok, lijmfles, lijmstreep } from './echt/handdingen';
import { inbussleutel } from './echt/snijden';
import type { JSX } from 'react';
import { CurveArrow, Tick } from './kitMeer';
import { Hand, Move, PAL, SKIN } from './kit';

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
  // "bevestigen": to fix, attach firmly to a wall — a hand presses a wooden board flat against a brick
  // wall; one screw is all the way in, the second goes in along a sky-blue arrow, and a tick: it sits
  // firm. On the intro card the second screw goes into the wall, along the arrow.
  'w.bevestigen': bevestigen,

  // "vastzetten": to tighten — from the front: a ring spanner round the hex nut on a bolt in a blue steel
  // plate, its handle out to the lower right; a sky-blue arrow goes round the nut clockwise, and a tick:
  // now it is tight. On the intro card the spanner turns the nut clockwise into place.
  'w.vastzetten': () => {
    return (
      <g>
        {/* The steel plate */}
        <rect x="10" y="22" width="68" height="72" rx="2" fill={PAL.navy} transform="translate(4 4)" />
        <rect x="10" y="22" width="68" height="72" rx="2" fill={PAL.blue} />
        <circle cx="20" cy="84" r="3" fill={PAL.blueShade} />
        <circle cx="68" cy="32" r="3" fill={PAL.blueShade} />
        <Strijkt zaag n={2} ms={3000} turn={-34} at={[42, 56]}>
          {/* The nut and the ring spanner round it, a fist on its handle */}
          <g transform="translate(42 56) rotate(45)">{zeskant()}{ring()}</g>
          <Hand pose="grip" x={66.7} y={96.7} rotate={45} scale={0.85} skin={SKIN.bram} sleeve={[PAL.blueLight, PAL.blue]} arm={70} />
        </Strijkt>
        {/* Clockwise round the nut */}
        <CurveArrow from={[16, 40]} to={[50, 22]} bend={14} color={PAL.sky} width={6} head={11} />
        <Tick x={98} y={24} r={13} />
      </g>
    );
  },

  // "lijmen": to glue — a hand holds a fat white glue bottle by its end, nozzle down; a thick line
  // of white glue runs along the top of a darker wooden block to the nozzle. On the intro card the
  // bottle moves to the right and the line of glue runs out behind it.
  'w.lijmen': () => {
    return (
      <g>
        {lijmblok()}
        {/* The line of glue, ending at the nozzle */}
        <Move kind="grow" grow={0.15}>{lijmstreep()}</Move>
        <Move kind="slow" dx={-30}>
          {lijmfles()}
          <Hand pose="hold" x={104} y={31} rotate={-76} scale={0.8} skin={SKIN.henk} sleeve={[PAL.green, PAL.greenShade]} />
        </Move>
      </g>
    );
  },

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
