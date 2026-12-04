import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** A barrier post: a weighted black foot, a pole with red and white bands, a cap. Foot at (x, 104). */
function Post({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 11} 104L${x - 8} 97H${x + 8}L${x + 11} 104Z`} fill={PAL.slate} />
      <path d={`M${x + 3} 97H${x + 8}L${x + 11} 104H${x + 4}Z`} fill={PAL.slateDark} />
      <rect x={x - 3.4} y={30} width={6.8} height={68} rx={1} fill={PAL.paper} />
      {[32, 52, 72].map((y) => <rect key={y} x={x - 3.4} y={y + 6} width={6.8} height={10} fill={PAL.red} />)}
      <rect x={x + 0.8} y={30} width={2.6} height={68} fill="#000" opacity=".14" />
      <rect x={x - 4.6} y={26} width={9.2} height={6} rx={1.2} fill={PAL.slate} />
    </g>
  );
}

/** A red and white barrier tape from (x1, y1) to (x2, y2), sagging a little: a depth edge, the red, the white blocks. */
function Tape({ x1, x2, y, sag }: { x1: number; x2: number; y: number; sag: number }) {
  const d = `M${x1} ${y}Q${(x1 + x2) / 2} ${y + sag} ${x2} ${y}`;
  return (
    <g fill="none">
      <path d={d} stroke={PAL.redShade} strokeWidth="9" transform="translate(0 2.6)" />
      <path d={d} stroke={PAL.red} strokeWidth="9" />
      <path d={d} stroke={PAL.paper} strokeWidth="9" strokeDasharray="7 7" strokeLinecap="butt" />
    </g>
  );
}

export default {
  // "afzetten": to close off — a corridor closed: two barrier posts on their weighted feet, with red
  // and white barrier tape stretched between them, two rows high. No person, no arrow (that is
  // "omlopen" of the same lesson).
  'w.afzetten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={52} ry={3.6} />
      <Tape x1={22} x2={98} y={42} sag={8} />
      <Tape x1={22} x2={98} y={70} sag={8} />
      <Post x={20} />
      <Post x={100} />
      <Shine d="M16.6 36V60" width={1.6} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
