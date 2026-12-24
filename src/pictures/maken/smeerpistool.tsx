import type { JSX } from 'react';
import { Ground, Hand, Move, PAL, SKIN, Shine, r1 } from '../kit';

/** The depth axis of the slanted view (as in group55): one unit of depth goes this far right and up. */
const DX = 0.6;
const DY = -0.8;
/** The grease: a darker step of the hard-hat yellow, yellow-brown, and one step darker for its shade. */
const GREASE = PAL.yellowShade;
const GREASE_SHADE = '#b98a00';

const pts = (p: [number, number][]) => p.map(([a, b]) => `${r1(a)},${r1(b)}`).join(' ');

/** The bearing block of the machine: front x BX..BX+BW, top edge at BY, bottom at the ground, depth BD. */
const BX = 70;
const BW = 36;
const BY = 84;
const BB = 104;
const BD = 12;
const top = (x: number, d: number): [number, number] => [x + d * DX, BY + d * DY];
/** The grease nipple stands in the middle of the block's top. */
const [NX, NY] = top(BX + BW / 2, BD / 2);

export default {
  // "het smeerpistool": the grease gun — a hand holds the pistol grip of a grease gun and squeezes its lever:
  // the long blue barrel with its T-handle at the back, the steel head, and from the head a black hose goes
  // down to the grease nipple on a steel bearing block of a machine, yellow-brown grease swelling out there.
  'w.smeerpistool': () => (
    <g strokeLinejoin="round">
      <Ground cx={86} cy={104} rx={26} ry={4} />
      {/* The bearing block: its shaded right side, the light top, the front with the shaft end */}
      <polygon points={pts([[BX + BW, BB], [BX + BW, BY], top(BX + BW, BD), [BX + BW + BD * DX, BB + BD * DY]])} fill={PAL.slate} />
      <polygon points={pts([[BX, BY], [BX + BW, BY], top(BX + BW, BD), top(BX, BD)])} fill={PAL.mist} />
      <rect x={BX} y={BY} width={BW} height={BB - BY} fill={PAL.steel} />
      <circle cx={BX + BW / 2} cy={95} r="6" fill={PAL.mist} />
      <circle cx={BX + BW / 2} cy={95} r="2.8" fill={PAL.slate} />
      {/* The nipple, and the hose's coupler on it */}
      <rect x={NX - 3.5} y={NY - 6} width="7" height="6" rx="1" fill={PAL.slateDark} />
      <path d={`M80 40Q104 40 ${NX} ${NY - 30}V${NY - 16}`} fill="none" stroke={PAL.ink} strokeWidth="4.4" strokeLinecap="round" />
      <path d={`M80 40Q104 40 ${NX} ${NY - 30}`} fill="none" stroke={PAL.slate} strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
      <rect x={NX - 5} y={NY - 18} width="10" height="11" rx="2.5" fill={PAL.steel} />
      {/* The grease swelling out around the coupler */}
      <Move kind="sag" grow={0.2}>
        <path
          d={`M${NX - 10} ${NY - 4}Q${NX - 11} ${NY - 10} ${NX - 5} ${NY - 10}H${NX + 5}Q${NX + 11} ${NY - 10} ${NX + 10} ${NY - 4}Q${NX + 9} ${NY - 1} ${NX} ${NY - 1}Q${NX - 9} ${NY - 1} ${NX - 10} ${NY - 4}Z`}
          fill={GREASE}
        />
        <path d={`M${NX + 3} ${NY - 2}Q${NX + 9} ${NY - 2} ${NX + 10} ${NY - 5}`} stroke={GREASE_SHADE} strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d={`M${NX - 7} ${NY - 6}Q${NX - 6} ${NY - 8.5} ${NX - 3} ${NY - 8.5}`} stroke={PAL.yellowLight} strokeWidth="2" strokeLinecap="round" fill="none" />
      </Move>
      {/* The barrel: base, the dark underside, the light top; the T-handle at the back */}
      <path d="M8 26V46M8 36H14" stroke={PAL.steel} strokeWidth="4.4" strokeLinecap="round" />
      <rect x="14" y="26" width="48" height="20" rx="3" fill={PAL.blue} />
      <rect x="14" y="39" width="48" height="7" rx="3" fill={PAL.blueShade} />
      <Shine d="M20 30.6H54" width={3} opacity={0.55} />
      <rect x="12" y="24" width="5" height="24" rx="2" fill={PAL.slate} />
      {/* The steel head, the lever in front, the pistol grip under it */}
      <path d="M62 46H74L70 76H58Z" fill={PAL.slateDark} />
      <path d="M76 44L84 72" stroke={PAL.steel} strokeWidth="4.4" strokeLinecap="round" />
      <rect x="60" y="22" width="22" height="26" rx="4" fill={PAL.mist} />
      <rect x="72" y="22" width="10" height="26" rx="3" fill={PAL.steel} />
      {/* The hand round the grip and the lever */}
      <Hand pose="grip" x={56} y={67} rotate={78} scale={0.56} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={110} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
