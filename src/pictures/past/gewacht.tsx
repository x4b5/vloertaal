import type { JSX } from 'react';
import { Bust } from '../bust';
import { BUST_SLEEVE, Clock, Ground, PAL, SKIN, limb } from '../kit';

export default {
  // "gewacht": waited — Amina sits on a wooden crate, her hands on her knees, next to the wall
  // clock: three quarters of an hour have gone by (marked light orange on the dial), and still she sits.
  'w.gewacht': () => {
    const [sleeve, cuff] = BUST_SLEEVE.amina;
    const [skin] = SKIN.amina;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <Ground cx={46} cy={105} rx={40} ry={4} />
        {/* The clock: the time gone by marked light orange */}
        <Clock cx={92} cy={32} r={19} hour={8} minute={45} face={<path d="M92 32V15.5A16.5 16.5 0 1 1 75.5 32Z" fill={PAL.orangeLight} opacity=".7" />} />
        {/* The crate */}
        <rect x="14" y="72" width="62" height="33" rx="1.4" fill={PAL.wood} />
        <rect x="64" y="72" width="12" height="33" rx="1" fill={PAL.woodShade} />
        <path d="M16 83H74M16 94H74" stroke={PAL.woodShade} strokeWidth="2" />
        {/* Her legs: the knees towards us, the shins down the crate, work shoes */}
        <rect x="25" y="70" width="40" height="11" rx="2" fill={PAL.navyLight} />
        <rect x="47" y="70" width="18" height="11" rx="2" fill={PAL.navy} />
        <path d={limb([35, 79], [34, 99], 12, 9)} fill={PAL.navyLight} />
        <path d={limb([55, 79], [56, 99], 12, 9)} fill={PAL.navy} />
        <path d="M26 98H40Q42 98 42 100V104H26Z" fill={PAL.slate} />
        <path d="M50 98H64V104H48V100Q48 98 50 98Z" fill={PAL.slate} />
        <Bust who="amina" x={45} y={74} scale={0.54} expr="neutral" />
        {/* Her forearms on her knees, the hands resting on them */}
        <path d={limb([19, 68], [33, 75], 8, 7)} fill={sleeve} />
        <path d={limb([71, 68], [57, 75], 8, 7)} fill={sleeve} />
        <path d={limb([30, 73.6], [33, 75], 7.4, 7)} fill={cuff} />
        <path d={limb([60, 73.6], [57, 75], 7.4, 7)} fill={cuff} />
        <path d={limb([34, 75.4], [40, 77], 7, 5.6)} fill={skin} />
        <path d={limb([56, 75.4], [50, 77], 7, 5.6)} fill={skin} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
