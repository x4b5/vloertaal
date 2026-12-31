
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


/* ------------------------------------------------------------------------------------------
 * Hi-vis vest
 * ---------------------------------------------------------------------------------------- */

export { Vest } from './echt/textiel';

/* ------------------------------------------------------------------------------------------
 * Forklift
 * ---------------------------------------------------------------------------------------- */

export { Forklift } from './echt/heffen';
