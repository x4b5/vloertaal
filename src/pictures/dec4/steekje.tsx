import type { JSX } from 'react';
import { Motion, PAL } from '../kit';

/** A knitted stitch: a V of two short strokes, its point at (x, y). */
const vee = (x: number, y: number) => `M${x - 4} ${y - 6}L${x} ${y}L${x + 4} ${y - 6}`;

const COLS = [34, 44, 54, 64, 74];
const ROWS = [50, 60, 70, 80];

export default {
  // "een steekje laten vallen" (literally: to drop a little stitch): to make a small slip — a piece of
  // knitting on its needle, a row of loops on the needle; at the needle's tip one loop has slipped
  // off and falls, and the column under the empty place has run (a ladder).
  'w.steekje': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The second needle, behind, crossing the first at the right */}
      <path d="M104 50L80 14" stroke={PAL.steelDark} strokeWidth="4" />
      <circle cx="105.6" cy="52.4" r="4.6" fill={PAL.redShade} />
      {/* The knitting: the piece, with its columns of stitches */}
      <path d="M28 38H82V88Q82 90 80 90H30Q28 90 28 88Z" fill={PAL.purple} />
      <path d="M74 38H82V88Q82 90 80 90H74Z" fill={PAL.purpleShade} />
      <path d={COLS.filter((x) => x !== 64).flatMap((x) => ROWS.map((y) => vee(x, y))).join('')} fill="none" stroke={PAL.purpleShade} strokeWidth="2" />
      {/* The ladder where the stitch ran: bars across an open column */}
      <rect x="59.6" y="38" width="8.8" height="52" fill={PAL.purpleShade} />
      <path d="M60 46H68M60 54H68M60 62H68M60 70H68M60 78H68M60 86H68" stroke={PAL.purpleLight} strokeWidth="1.8" />
      {/* The first needle with the loops on it */}
      <path d="M12 32L98 32" stroke={PAL.steel} strokeWidth="4" />
      <path d="M98 32L106 32" stroke={PAL.steel} strokeWidth="2.4" />
      <circle cx="11" cy="32" r="5" fill={PAL.red} />
      {[34, 44, 54, 74].map((x) => (
        <path key={x} d={`M${x - 4} 40Q${x - 4.6} 26 ${x} 26Q${x + 4.6} 26 ${x + 4} 40`} fill="none" stroke={PAL.purple} strokeWidth="3.4" />
      ))}
      {/* The dropped loop, falling */}
      <path d="M86 88Q85 72 91 72Q97 72 96 88" fill="none" stroke={PAL.purple} strokeWidth="3.6" />
      <Motion x={91} y={66} dir={-90} spread={50} n={3} len={7} gap={2} color={PAL.line} width={3} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
