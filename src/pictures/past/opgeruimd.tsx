import type { JSX } from 'react';
import { Ground, PAL, Shine, Sparkle } from '../kit';

export default {
  // "opgeruimd": tidied up — a tool wall over an empty workbench: the hammer, the wrench, the
  // screwdriver and the pliers each hang straight on their own hook, the bench top is bare, and two
  // sparkles say it is done (no tick: that is "gecontroleerd" of the same lesson).
  'w.opgeruimd': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={48} ry={4} />
      {/* The tool wall: a depth edge and the board */}
      <rect x="14" y="17" width="92" height="56" rx="2" fill={PAL.steel} />
      <rect x="14" y="14" width="92" height="56" rx="2" fill={PAL.mist} />
      {/* The hooks */}
      <path d="M27 21V25M47 21V25M69 21V25M91 21V25" stroke={PAL.steelDark} strokeWidth="2.6" />
      {/* The hammer */}
      <rect x="25" y="34" width="5" height="30" rx="1.2" fill={PAL.wood} />
      <rect x="25" y="52" width="5" height="12" rx="1.2" fill={PAL.woodShade} />
      <path d="M18 25H36Q37.6 25 37.6 26.6V33.4Q37.6 35 36 35H18Q16.4 35 16.4 33.4V30L18 25Z" fill={PAL.slate} />
      {/* The wrench: an open jaw at the top, a ring at the bottom */}
      <rect x="44.5" y="32" width="5" height="26" rx="1.2" fill={PAL.steelDark} />
      <path d="M41 25H44.5V31H49.5V25H53V31Q53 35 49 35H45Q41 35 41 31Z" fill={PAL.steelDark} />
      <circle cx="47" cy="61" r="5.2" fill={PAL.steelDark} />
      <circle cx="47" cy="61" r="2.2" fill={PAL.mist} />
      {/* The screwdriver: the yellow handle up, the steel shaft down */}
      <rect x="64" y="25" width="10" height="17" rx="2" fill={PAL.yellow} />
      <rect x="70" y="25" width="4" height="17" rx="1.2" fill={PAL.yellowShade} />
      <rect x="67.3" y="42" width="3.4" height="20" rx="1" fill={PAL.steelDark} />
      {/* The pliers: two red handles, the steel head */}
      <path d="M86 25H96L93.6 38H88.4Z" fill={PAL.steelDark} />
      <path d="M88.4 37L84.4 63M93.6 37L97.6 63" stroke={PAL.red} strokeWidth="4.6" />
      {/* The bench: the top, its front edge, two legs and a shelf, all bare */}
      <rect x="10" y="74" width="100" height="6" rx="1.4" fill={PAL.wood} />
      <rect x="10" y="78" width="100" height="5" rx="1.2" fill={PAL.woodShade} />
      <rect x="16" y="83" width="7" height="22" rx="1" fill={PAL.slate} />
      <rect x="97" y="83" width="7" height="22" rx="1" fill={PAL.slate} />
      <rect x="16" y="94" width="88" height="4" rx="1" fill={PAL.slate} />
      <Shine d="M18 76.6H50" width={2.2} opacity={0.5} />
      <Sparkle x={104} y={12} r={8} />
      <Sparkle x={58} y={88} r={5.5} color={PAL.yellow} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
