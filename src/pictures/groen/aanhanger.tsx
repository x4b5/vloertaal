import { Rol } from '../echt/bouw';
import type { JSX } from 'react';
import { Ground, Move, PAL, Shine, r1 } from '../kit';
import { Kruin } from '../echt/groen';

/** The depth axis of the slanted view: one unit of depth goes this far right and up. */
const DX = 0.6;
const DY = -0.8;

export default {
  // "de aanhanger": the trailer — an open box trailer with grey steel sides on one wheel, a drawbar with a
  // coupling to the left, red lights at the back, and a load of green branches sticking out of it.
  // On the intro card: the trailer rolls in from the right, drawbar first, and stops. Once, slowly.
  'w.aanhanger': () => {
    const d = 22;
    const ox = r1(d * DX);
    const oy = r1(d * DY);
    return (
      <g strokeLinejoin="round">
        <Ground cx={60} cy={104} rx={52} ry={4} />
        <Move kind="slow" dx={44} once>
        {/* The drawbar, the coupling and the small jockey wheel */}
        <path d="M24 82L6 90" stroke={PAL.slate} strokeWidth="5" strokeLinecap="round" />
        <circle cx="8" cy="89" r="4.4" fill={PAL.slateDark} />
        <path d="M16 86V98" stroke={PAL.slate} strokeWidth="3" strokeLinecap="round" />
        <circle cx="16" cy="100" r="3.6" fill={PAL.ink} />
        {/* The inside of the box (behind the load) */}
        <path d={`M22 56H100L${100 + ox} ${56 + oy}H${22 + ox}Z`} fill={PAL.slate} />
        {/* The load of branches */}
        <path d="M30 56L20 34M44 56L40 24M64 56L70 22M84 56L98 30" stroke={PAL.cardDark} strokeWidth="3.4" strokeLinecap="round" />
        <Kruin bollen={[[24, 38, 10], [40, 27, 12], [58, 34, 12], [73, 25, 12], [92, 33, 11], [82, 44, 10], [48, 42, 10]]} />
        {/* The box: front side and right end */}
        <path d={`M100 56L${100 + ox} ${56 + oy}V${84 + oy}L100 84Z`} fill={PAL.steel} />
        <rect x="22" y="56" width="78" height="28" rx="2" fill={PAL.mist} />
        <path d="M24 70H98" stroke={PAL.paperShade} strokeWidth="2" strokeLinecap="round" />
        <rect x="22" y="56" width="78" height="4" rx="1.6" fill={PAL.paper} />
        <rect x="92" y="74" width="7" height="6" rx="1.6" fill={PAL.red} />
        <Shine d="M28 64H56" width={2.4} opacity={0.9} />
        {/* The mudguard and the wheel */}
        <path d="M46 86A14 14 0 0 1 74 86Z" fill={PAL.slate} />
        <circle cx="60" cy="92" r="11" fill={PAL.ink} />
        <circle cx="60" cy="92" r="4.4" fill={PAL.steel} />
        {/* Four wheel nuts, so you see the wheel roll */}
        <g transform="translate(60 92)"><Rol>{[0, 90, 180, 270].map((h) => <circle key={h} cy="-7" r="1.3" transform={`rotate(${h})`} fill={PAL.steel} />)}</Rol></g>
        </Move>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
