import type { JSX } from 'react';
import { Ground, PAL, Shade } from '../kit';
import { Figure } from '../bust';

/** A door in its steel frame, the leaf's left edge at x: `fill` / `shade` the leaf, `glass` a small window in it. */
const door = (x: number, fill: string, shade: string, glass: boolean) => (
  <g>
    <rect x={x - 3} y="20" width="30" height="82" rx="1.5" fill={PAL.steel} />
    <Shade color={shade} opacity={1} at={[x + 26, 60, 6, 44]}>
      <rect x={x} y="24" width="24" height="78" rx="1.2" fill={fill} />
    </Shade>
    {glass && <rect x={x + 6} y="32" width="12" height="16" rx="1.2" fill={PAL.ice} />}
    <rect x={x + 3} y="62" width="3.4" height="11" rx="1.2" fill={PAL.slateDark} />
  </g>
);

export default {
  // "de hygiënesluis": the hygiene lock (the room where you get clean before you go in) — round 8,
  // 5 December 2026: only the way in: a green door to the production hall, a wash basin with its tap
  // right in front of it, and Bram walking up to it, past the basin, to go through. Before, a whole room
  // with two doors, brushes and an arrow: at 48 px a grey-green blot.
  'w.hygienesluis': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={54} ry={4} />
      {/* The wall, and the green door in it */}
      <rect x="4" y="10" width="112" height="96" fill={PAL.paper} />
      {door(78, PAL.green, PAL.greenShade, true)}
      {/* The wash basin on its stand, the tap over it */}
      <path d="M48 46V38Q48 34 54 34H60" fill="none" stroke={PAL.steel} strokeWidth="3.6" />
      <path d="M40 52H72L68 64H44Z" fill={PAL.paperShade} stroke={PAL.steel} strokeWidth="1.6" paintOrder="stroke" />
      <path d="M40 52H72L70.4 56.6H41.6Z" fill={PAL.white} />
      <rect x="53" y="64" width="6" height="40" rx="1.2" fill={PAL.steel} />
      <path d="M48 47V50" stroke={PAL.sky} strokeWidth="2.4" />
      {/* Bram on his way in */}
      <Figure who="bram" x={26} y={104} s={0.86} step={0.3} near={[[12, -50], [24.4, -57.6]]} far={[[13, -51], [27, -57]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
