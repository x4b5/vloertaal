import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

/** A queue post: a round foot, a steel post and its cap, at (x, ground y), `h` tall. */
const post = (x: number, y: number, h: number, far = false) => (
  <g key={`${x}-${y}`}>
    <ellipse cx={x} cy={y} rx="5" ry="1.6" fill={far ? PAL.steel : PAL.steelDark} />
    <rect x={x - 1.6} y={y - h} width="3.2" height={h} rx="1" fill={far ? PAL.mist : PAL.steel} />
    <rect x={x - 2.4} y={y - h - 2} width="4.8" height="4" rx="1" fill={far ? PAL.steel : PAL.steelDark} />
  </g>
);

export default {
  // "de wachtrij": the queue — four people (Jada, Bram, Amina, Henk) stand one behind the other in a
  // lane that runs away from us to the right, between two rows of queue posts with a red belt.
  'w.wachtrij': () => (
    <g strokeLinecap="round" strokeLinejoin="round" transform="translate(59 70) scale(1.14) translate(-54 -66)">
      <Ground cx={58} cy={96} rx={42} ry={8} />
      {/* The back row of posts and its belt */}
      <path d="M12 74L40 66L66 58.6L90 52" fill="none" stroke={PAL.redShade} strokeWidth="2.6" />
      {[[12, 94, 20], [40, 84, 18], [66, 75, 16], [90, 67, 15]].map(([x, y, h]) => post(x, y, h, true))}
      {/* The people in the queue, the nearest at the front */}
      <Figure who="henk" x={90} y={78} s={0.38} step={0} expr="neutral" />
      <Figure who="amina" x={72} y={85} s={0.45} step={0} expr="neutral" />
      <Figure who="bram" x={52} y={94} s={0.52} step={0} expr="neutral" />
      <Figure who="jada" x={30} y={104} s={0.6} step={0} expr="neutral" />
      {/* The front row of posts and its belt */}
      <path d="M48 86L74 78L98 70.4" fill="none" stroke={PAL.red} strokeWidth="3.4" />
      {[[48, 108, 22], [74, 98, 20], [98, 89, 18]].map(([x, y, h]) => post(x, y, h))}
    </g>
  ),
} as Record<string, () => JSX.Element>;
