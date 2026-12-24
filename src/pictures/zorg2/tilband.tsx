import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Pose } from '../poses';

export default {
  // "de tilband": the sling — round 8, 5 December 2026: Henk, the client, sits in the purple padded
  // sling, which hangs by its coloured loops on the hooks of the hoist's spreader bar; the hoist's boom
  // comes over from its mast on the right. Before, the sling laid out flat: unreadable without a client
  // and a hoist.
  'w.tilband': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={66} cy={107} rx={50} ry={4} />
      {/* The hoist: base on wheels, mast, boom, the strap down to the spreader bar */}
      <path d="M62 101H112" stroke={PAL.steel} strokeWidth="6" />
      <circle cx="64" cy="105" r="3" fill={PAL.slateDark} /><circle cx="108" cy="105" r="3" fill={PAL.slateDark} />
      <path d="M106 100V10H50" fill="none" stroke={PAL.sky} strokeWidth="8" />
      <path d="M52 12V19" stroke={PAL.slate} strokeWidth="3" />
      <rect x="22" y="18" width="56" height="5.4" rx="1.6" fill={PAL.steelDark} />
      {/* The far straps of the sling */}
      <path d="M33 62L27 24M70 72L75 24" stroke={PAL.orangeShade} strokeWidth="3" />
      {/* Henk hangs in it, sitting, seen from the side */}
      <Pose who="henk" x={45} y={76} s={0.98} lean={-10} tilt={6} expr="pleased" thighFront
        clothes={[PAL.clay, PAL.clayShade, PAL.clay, PAL.clayShade, PAL.steelDark, PAL.slate]}
        near={[[21, -5], [24, 15]]} far={[[19, -4.4], [21, 15]]}
        nearArm={[[3, -12], [13, -9]]} farArm={[[2, -13], [15, -10]]} />
      {/* The sling: behind his back, under his seat and his thighs */}
      <path d="M29 53Q26 74 37 84Q46 89 58 82L70 77L68 72L56 74Q46 79 40 72Q35 66 35 55Z" fill={PAL.purple} />
      <path d="M29 53Q26 74 37 84Q46 89 58 82L70 77L69 74.6Q56 80 48 80.6Q34 80 31.600 54.6Z" fill={PAL.purpleShade} opacity=".55" />
      <path d="M30 56L25 24M68 75L76 24" stroke={PAL.orange} strokeWidth="3.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
