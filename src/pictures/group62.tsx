import { muurplug } from './echt/veertiende';
import { spijkerInHout } from './echt/dertiende';
import { schroevendraaier } from './echt/tangen';
import { bitje } from './echt/werktuig';
import { accuboor, boormachine } from './echt/gereedschap';
import { type JSX } from 'react';

/**
 * Word pictures, group 62 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * Lesson "Drills and screws" (u.ruwbouw): the drills and the small things that go with them. One
 * recipe for the lesson: solid parts get a light top and a darker side; the drills and the nail
 * stand on a soft ground shadow, the tools that lie down get a shadow that turns with them and a
 * dark depth edge under the silhouette. No part that tells two pictures apart is drawn in a dark
 * slate, so every picture reads on the dark card too.
 *
 *  - the cordless drill (de accuboor): an orange drill from the side, a short bit, a grip ending in
 *    a wide orange foot with a grey battery block clicked under it.
 *  - the power drill (de boormachine): a long blue drill with a long bit and a narrow grip with no
 *    battery; a thick grey cable drops from the grip and lies in two loops on the floor.
 *  - the screwdriver bit (het bitje): one short, fat steel bit, big, lying on the floor: its six-sided
 *    end turned to us, a six-sided shank with a groove, a thin neck and a big cross tip; small in
 *    front of it the yellow bit holder (a handle with a six-sided socket) it clicks into.
 *  - the wall plug (de plug): one big red plug lying on the floor: barbs on its body, a split at
 *    the front, a round collar with a steel screw going into its hole.
 *  - the screwdriver (de schroevendraaier): a long screwdriver from the side, lying on the floor:
 *    a fat green handle with grip grooves, a steel ferrule, a long thin shaft and a cross tip.
 *  - the nail (de spijker): one big steel nail standing half hammered into a block of wood: a flat
 *    head and a smooth shank (no thread: that is "de schroef").
 *
 * The six stand side by side in a picture choice, so each has its own shape and colour: an orange
 * drill on a battery, a blue drill with a coiled cable, a stubby steel hex bit by a small yellow handle, a
 * red ribbed plug with a screw in it, a green handle on a long steel shaft, a nail upright in wood.
 */

export default {
  // "de accuboor": the cordless drill — one orange drill with a short bit; the grip ends in a wide
  // orange foot with a grey battery clicked under it.
  // On the intro card the bit turns: its grooves run along it (BitAndChuck).
  'w.accuboor': accuboor,

  // "de boormachine": the power drill with a cable — a long blue drill with a long bit and a narrow
  // grip without a battery; a thick grey cable drops from the grip and lies coiled on the floor.
  // On the intro card the bit turns: its grooves run along it (BitAndChuck).
  'w.boormachine': boormachine,

  // "het bitje": the screwdriver bit — one short, fat steel bit, big, lying on the floor: its
  // six-sided end turned to us, the six-sided shank with a groove round it, a narrow neck and a big
  // cross tip (four wings round a dark cross); small beside it the handle it clicks into: a yellow
  // bit holder with an open six-sided socket, so the bit reads as the tip of a screwdriver.
  'w.bitje': bitje,

  'w.plug': () => muurplug(),

  // "de schroevendraaier": the screwdriver — a long screwdriver seen from the side, lying on the
  // floor: a fat green handle with grip grooves, a steel ferrule, a long thin shaft, a cross tip.
  'w.schroevendraaier': () => schroevendraaier(),

  // "de spijker": the nail — one big steel nail standing half hammered into a block of wood: a
  // round flat head, a smooth shank (no thread: that is "de schroef") going into the wood.
  'w.spijker': () => spijkerInHout(),
} as Record<string, () => JSX.Element>;
