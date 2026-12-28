import type { JSX } from 'react';
import { PAL, r1 } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

/** A box on the form: a white square with a grey frame (a form's box is a line). */
const box = (x: number, y: number, s: number) => (
  <rect x={x} y={y} width={s} height={s} rx="2.4" fill={PAL.white} stroke={PAL.line} strokeWidth="3" />
);

export default {
  // "aankruisen": to tick (to put a cross in a box) — a form with three big boxes, each with a line
  // after it; a blue pen has just put a bold cross in the middle box, the other two stay empty.
  // On the intro card the pen comes to the middle box, then the cross appears (once: one choice).
  'w.aankruisen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The form: a depth edge and the sheet */}
      <rect x="10" y="16" width="80" height="90" rx="4" fill={PAL.paperShade} />
      <rect x="10" y="12" width="80" height="90" rx="4" fill={PAL.white} />
      {[22, 48, 74].map((y) => (
        <g key={y}>
          {box(20, y, 18)}
          <path d={`M46 ${y + 9}H${y === 48 ? 72 : 78}`} stroke={PAL.line} strokeWidth="3" />
        </g>
      ))}
      {/* The cross in the middle box comes out of the pen: one stroke, the pen up, the other */}
      <Film ms={2800} draw={(t) => {
        const [a, b, c] = [zacht(t, 0.14, 0.4), zacht(t, 0.44, 0.58), zacht(t, 0.62, 0.9)];
        const ver = 1 - zacht(t, 0, 0.14);
        return (
          <>
            {a > 0 && <path d={`M35 51L${r1(35 - 12 * a)} ${r1(51 + 12 * a)}`} stroke={PAL.blueShade} strokeWidth="5.4" />}
            {c > 0 && <path d={`M23 51L${r1(23 + 12 * c)} ${r1(51 + 12 * c)}`} stroke={PAL.blueShade} strokeWidth="5.4" />}
            <g transform={`translate(${r1(35 - 12 * a + 13 * c + 12 * ver)} ${r1(51 + 12 * a - 12 * b + 13 * c + 8 * ver - 4 * Math.sin(Math.PI * b))}) rotate(36)`}>
              <path d="M0 0L10 -4.6V4.6Z" fill={PAL.mist} />
              <path d="M0 0L3.4 -1.6V1.6Z" fill={PAL.ink} />
              <rect x="10" y="-4.8" width="54" height="9.6" rx="2.2" fill={PAL.blue} />
              <rect x="10" y="0.8" width="54" height="4" rx="1.6" fill={PAL.blueShade} />
              <rect x="60" y="-5.2" width="11" height="10.4" rx="2.6" fill={PAL.slate} />
              <rect x="44" y="-8" width="18" height="3.4" rx="1.6" fill={PAL.slate} />
            </g>
          </>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
