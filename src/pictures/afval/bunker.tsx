import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

/** The bays: the left edge of each wall's front face (8 wide), seen from the front. */
const WALLS = [10, 40, 70, 100];

/** One wall of stacked concrete blocks between two bays: its top, its side going back, its front. */
const wall = (x: number) => (
  <g key={x}>
    <path d={`M${x + 8} 62L${x + 11} 52V92L${x + 8} 104Z`} fill={PAL.steel} />
    <path d={`M${x} 62L${x + 3} 52H${x + 11}L${x + 8} 62Z`} fill={PAL.white} />
    <rect x={x} y="62" width="8" height="42" fill={PAL.mist} />
    <path d={`M${x} 83H${x + 8}`} stroke={PAL.steel} strokeWidth="1.6" />
  </g>
);

export default {
  // "de bunker": the bay — seen from the front on the yard: a back wall and four short walls of big
  // grey concrete blocks make three open bays side by side, each with one kind of waste: broken
  // stone on the left, a big heap of wooden planks in the middle, green garden waste on the right.
  'w.bunker': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={54} ry={4} />
      {/* The back wall of blocks and the concrete floor */}
      <rect x="13" y="42" width="94" height="52" fill={PAL.paperShade} />
      <rect x="13" y="38" width="94" height="4" fill={PAL.paper} />
      <path d="M13 59H107M13 76H107M28 42V59M58 42V59M88 42V59M43 59V76M73 59V76M28 76V94M58 76V94M88 76V94" stroke={PAL.mist} strokeWidth="1.6" />
      <path d="M11 92H109L108 104H10Z" fill={PAL.mist} />
      {/* Left bay: broken stone */}
      <path d="M17 104Q18 80 28 76Q38 76 41 90V104Z" fill={PAL.steel} />
      <g fill={PAL.steelDark}>
        <path d="M21 96L27 90L32 95L27 101Z" />
        <path d="M30 82L36 80L39 88L32 89Z" />
      </g>
      {/* Middle bay: the heap of planks */}
      <path d="M46 104Q44 70 52 60Q60 52 68 60Q76 70 74 104Z" fill={PAL.cardShade} />
      <g stroke={PAL.card} strokeWidth="5">
        <path d="M49 98L71 78" />
        <path d="M49 78L71 96" />
        <path d="M54 62L66 84" />
      </g>
      <path d="M50 88L70 66" stroke={PAL.cardLight} strokeWidth="5" />
      {/* Right bay: green waste */}
      <path d="M78 104Q78 76 89 72Q100 76 101 104Z" fill={PAL.leafShade} />
      <g fill={PAL.leaf}>
        <path d="M82 94Q86 86 92 88Q88 94 82 94Z" />
        <path d="M84 80Q88 74 94 76Q90 82 84 80Z" />
        <path d="M90 88Q96 84 98 90Q94 93 90 88Z" />
        <path d="M86 102Q92 94 98 98Q92 104 86 102Z" />
      </g>
      {/* The walls in front */}
      {WALLS.map(wall)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
