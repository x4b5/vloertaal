import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

/** A wheel: the tyre with a steel hub. */
const wheel = (cx: number) => (
  <g>
    <circle cx={cx} cy="98" r="7" fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
    <circle cx={cx} cy="98" r="3" fill={PAL.steel} />
  </g>
);

export default {
  // "de hoogwerker": the aerial work platform — a scissor lift seen from the side: an orange base on
  // four wheels, the yellow scissor arms crossed twice, and on top a deck with a yellow railing; Bram
  // in his hi-vis vest and hard hat stands in the basket, his hands on the top rail.
  'w.hoogwerker': () => (
    <g>
      <Ground cx={60} cy={105} rx={44} ry={3.5} />
      {/* The base on its wheels */}
      <rect x="24" y="83" width="72" height="13" rx="1.5" fill={PAL.orange} />
      <rect x="24" y="90" width="72" height="6" rx="1" fill={PAL.orangeShade} />
      <rect x="30" y="85.6" width="16" height="2.8" rx="1" fill={PAL.orangeShade} />
      {wheel(34)}
      {wheel(86)}
      {/* The scissor arms: two crosses, the back arms darker */}
      <g strokeWidth="5" strokeLinecap="round">
        <path d="M32 83L88 71.5M32 71.5L88 60" stroke={PAL.yellowShade} />
        <path d="M32 71.5L88 83M32 60L88 71.5" stroke={PAL.yellow} />
      </g>
      <g fill={PAL.steelDark}>
        {[[60, 77.2], [60, 65.8], [32, 71.5], [88, 71.5], [32, 83], [88, 83], [32, 60], [88, 60]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />)}
      </g>
      {/* The deck */}
      <rect x="20" y="55" width="80" height="5.4" rx="1" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.4" paintOrder="stroke" />
      {/* The worker in the basket */}
      <Figure who="bram" x={54} y={55} s={0.46} step={0.2} expr="neutral" near={[[14, -64], [22, -59]]} far={[[8, -64], [16, -59]]} />
      {/* The basket: posts, top rail, middle rail, toe board */}
      {[23, 60, 97].map((x) => <rect key={x} x={x - 2} y="28" width="4" height="27" rx=".8" fill={PAL.yellow} />)}
      <rect x="21" y="27" width="78" height="4.4" rx="1" fill={PAL.yellow} />
      <rect x="21" y="29.6" width="78" height="1.8" fill={PAL.yellowShade} />
      <rect x="21" y="39.6" width="78" height="3.4" rx=".8" fill={PAL.yellow} />
      <rect x="21" y="41.6" width="78" height="1.4" fill={PAL.yellowShade} />
      <rect x="21" y="49" width="78" height="6" rx=".8" fill={PAL.orange} />
      <rect x="21" y="52.4" width="78" height="2.6" fill={PAL.orangeShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
