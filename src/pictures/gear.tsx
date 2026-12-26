import { werkschoen } from './echt/zesde';
import { r1 } from './kit';

// The hard hat lives in the kit (a unit banner on the first screen has it). Import all gear from here.
export { HardHat } from './kitMeer';
export { Glove } from './echt/handschoen';

/**
 * Work gear for the word pictures, in style B "Volwassener" (docs/tekenstijl.md, 2 December 2026):
 * the hard hat (drawn in ./kit.tsx), the work glove, the safety boot, the hi-vis vest and the forklift. One drawing each,
 * so a helmet is the same helmet in every picture of the app.
 *
 * Each block carries the details that say WHICH thing it is (the harness and ratchet under a hard
 * hat, the grip coating on a glove's palm, the steel toe cap of a boot, the silver bands and ID
 * holder of a vest, the mast chain and counterweight of a forklift) and leaves out what only
 * decorates. Detail lines are at least 1.2 units in the shape's own shade colour; below about 40 %
 * of their full size the blocks drop the finest details, so a small icon stays clean.
 */

/* ------------------------------------------------------------------------------------------
 * Work glove
 * ---------------------------------------------------------------------------------------- */

/** The kind of glove: what it protects against decides what it looks like. */

/* ------------------------------------------------------------------------------------------
 * Safety boot
 * ---------------------------------------------------------------------------------------- */

/**
 * A leather safety boot seen from the side, toe to the right: padded collar and pull tab, laces in
 * eyelets, a silver steel toe cap, a yellow welt and a thick sole with a heel and deep tread (what
 * makes it a safety boot and not a shoe). Drawn in the 120 box, 90 wide and 81 tall at s = 1, with
 * its top left corner (the pull tab) near (16, 18); (x, y) moves it, s scales it from (0, 0).
 * `dark` gives the second boot of a pair, a step darker.
 */
export function Boot({ x = 0, y = 0, s = 1, dark = false }: { x?: number; y?: number; s?: number; dark?: boolean }) {
  return <g transform={`translate(${r1(x)} ${r1(y)}) scale(${s})`}>{werkschoen(dark)}</g>;
}

/* ------------------------------------------------------------------------------------------
 * Hi-vis vest
 * ---------------------------------------------------------------------------------------- */

export { Vest } from './echt/textiel';

/* ------------------------------------------------------------------------------------------
 * Forklift
 * ---------------------------------------------------------------------------------------- */

export { Forklift } from './echt/heffen';
