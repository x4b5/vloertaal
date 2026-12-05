import type { JSX } from 'react';
import { Ground, Hand, Move, PAL, SKIN, Shade, Shine } from '../kit';

/** The drain hole in the bottom of the oil pan. */
const HX = 42;
const HY = 40;

/** The drain plug, big: the hex head with its copper ring, the threaded shank pointing up. Centre of the head at (x, y). */
const plug = (x: number, y: number) => (
  <g>
    <rect x={x - 6} y={y - 30} width="12" height="24" rx="2" fill={PAL.mist} />
    <rect x={x + 1} y={y - 30} width="5" height="24" fill={PAL.steel} />
    {[-26, -20, -14].map((d) => <path key={d} d={`M${x - 5} ${y + d + 2}L${x + 5} ${y + d - 1}`} stroke={PAL.steelDark} strokeWidth="1.6" strokeLinecap="round" />)}
    <rect x={x - 11} y={y - 7} width="22" height="5" rx="1" fill={PAL.clay} />
    <path d={`M${x - 11} ${y - 2}H${x + 11}V${y + 8}H${x - 11}Z`} fill={PAL.steel} />
    <path d={`M${x - 4} ${y - 2}V${y + 8}M${x + 4} ${y - 2}V${y + 8}`} stroke={PAL.steelDark} strokeWidth="1.4" />
  </g>
);

export default {
  // "de aftapplug": the drain plug — the steel oil pan under the car, seen from the side: its drain hole is
  // open and the old oil runs out into a black catch tray on the floor; the plug itself, just screwed out,
  // is held up beside it between finger and thumb (the hex head, the copper ring, the thread).
  'w.aftapplug': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={44} cy={104} rx={34} ry={4} />
      {/* The underside of the car and the oil pan */}
      <rect x="4" y="10" width="76" height="10" rx="1" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.4" paintOrder="stroke" />
      <Shade color={PAL.steelDark} opacity={0.5} at={[78, 34, 12, 20]}>
        <path d="M12 20H74L70 38Q69 42 64 42H22Q17 42 16 38Z" fill={PAL.steel} />
      </Shade>
      <rect x={HX - 7} y={HY - 2} width="14" height="5" rx="1" fill={PAL.steelDark} />
      <Shine d="M18 26H34" width={2.6} opacity={0.6} />
      {/* The oil running out into the catch tray */}
      <path d={`M${HX} ${HY + 3}V90`} stroke={PAL.yellowShade} strokeWidth="5" />
      <Move kind="drop" dy={-24}>
        <path d={`M${HX} 62Q${HX + 5} 68 ${HX + 5} 71A5 5 0 0 1 ${HX - 5} 71Q${HX - 5} 68 ${HX} 62Z`} fill={PAL.yellowShade} />
      </Move>
      <path d="M14 88H72L68 102H18Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.4" paintOrder="stroke" />
      <ellipse cx="43" cy="89" rx="26" ry="3" fill={PAL.yellowShade} />
      {/* The plug, held up */}
      {plug(96, 71)}
      <Hand pose="pinch" x={88} y={106} rotate={0} scale={0.9} skin={SKIN.amina} sleeve={[PAL.blue, PAL.blueShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
