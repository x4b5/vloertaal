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
  // "de wachtrij": the queue — four people (Henk, Amina, Bram, Jada) stand one behind the other,
  // all facing right, in a lane between two rows of queue posts with a red belt between them.
  'w.wachtrij': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={100} rx={54} ry={4} />
      {/* The back row of posts and belts */}
      {[12, 41, 70, 99].map((x) => post(x, 92, 24, true))}
      <path d="M12 72H99" stroke={PAL.redShade} strokeWidth="3" />
      {/* The people in the queue, facing right */}
      <Figure who="henk" x={22} y={98} s={0.56} step={0} expr="neutral" />
      <Figure who="amina" x={46} y={98} s={0.56} step={0} expr="neutral" />
      <Figure who="bram" x={70} y={98} s={0.56} step={0} expr="neutral" />
      <Figure who="jada" x={94} y={98} s={0.56} step={0} expr="neutral" />
      {/* The front row of posts and belts */}
      {[10, 40, 70, 100].map((x) => post(x, 106, 26))}
      <path d="M10 84H100" stroke={PAL.red} strokeWidth="3.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
