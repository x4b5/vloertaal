import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

/** A queue post seen from the side: a flat round foot, a steel post and a dark cap, at (x, ground y). */
const post = (x: number, y: number, h: number) => (
  <g key={x}>
    <rect x={x - 5.5} y={y - 3} width="11" height="3" rx="1" fill={PAL.steelDark} />
    <rect x={x - 1.8} y={y - h} width="3.6" height={h} rx="1" fill={PAL.steel} />
    <rect x={x - 2.8} y={y - h - 3} width="5.6" height="5" rx="1" fill={PAL.steelDark} />
  </g>
);

export default {
  // "de wachtrij": the queue — four people stand one behind the other in a line that runs from the
  // front right back to the left, all facing the gate at the front (a post with a closed red and
  // white arm); a row of queue posts with a red belt runs along the line in front of them.
  'w.wachtrij': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={100} rx={52} ry={7} />
      {/* The gate at the front: a post with a closed red and white arm across the way */}
      <rect x="102" y="46" width="7" height="60" rx="1" fill={PAL.steelDark} />
      <rect x="106" y="46" width="3" height="60" rx="1" fill={PAL.slate} opacity=".45" />
      <rect x="99" y="103" width="13" height="3" rx="1" fill={PAL.slate} />
      <path d="M102 64H88" stroke={PAL.red} strokeWidth="5" strokeLinecap="butt" />
      <path d="M97 64H92" stroke={PAL.white} strokeWidth="5" strokeLinecap="butt" />
      <circle cx="105.5" cy="64" r="3" fill={PAL.slate} />
      {/* The people in the queue, the last one furthest back, the first one at the gate */}
      <Figure who="henk" x={24} y={84} s={0.5} step={0} expr="neutral" />
      <Figure who="amina" x={40} y={90} s={0.57} step={0} expr="neutral" />
      <Figure who="bram" x={57} y={97} s={0.65} step={0} expr="neutral" />
      <Figure who="jada" x={76} y={105} s={0.74} step={0} expr="neutral" />
      {/* The belt in front of them, along the line, between the posts */}
      <path d="M16 78.4Q30 82 44 80.4Q57 84.4 70 84.4" fill="none" stroke={PAL.red} strokeWidth="3.6" />
      {post(16, 96, 18)}
      {post(44, 103, 23)}
      {post(70, 109, 25)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
