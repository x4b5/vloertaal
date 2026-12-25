import { tilbandAchter, tilbandVoor, tillift } from '../echt/bijdingen';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Pose } from '../poses';

export default {
  // "de tilband": the sling — round 8, 5 December 2026: Henk, the client, sits in the purple padded
  // sling, which hangs by its coloured loops on the hooks of the hoist's spreader bar; the hoist's boom
  // comes over from its mast on the right. Before, the sling laid out flat: unreadable without a client
  // and a hoist.
  'w.tilband': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {tillift()}
      {tilbandAchter()}
      {/* Henk hangs in it, sitting, seen from the side */}
      <Pose who="henk" x={45} y={76} s={0.98} lean={-10} tilt={6} expr="pleased" thighFront
        clothes={[PAL.clay, PAL.clayShade, PAL.clay, PAL.clayShade, PAL.steelDark, PAL.slate]}
        near={[[21, -5], [24, 15]]} far={[[19, -4.4], [21, 15]]}
        nearArm={[[3, -12], [13, -9]]} farArm={[[2, -13], [15, -10]]} />
      {/* The sling: behind his back, under his seat and his thighs */}
      {tilbandVoor()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
