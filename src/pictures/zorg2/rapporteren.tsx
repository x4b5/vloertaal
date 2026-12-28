import type { JSX } from 'react';
import { PAL, r1, Shine, SKIN } from '../kit';
import { WritingHand } from '../handwerk';
import { Film } from '../film';
import { recht, zacht } from '../gang';

export default {
  // "rapporteren": to report (write down what you saw) — the carer's hand writes with a pen on a report
  // sheet: at the top an eye (what you saw), then lines of writing; the pen is on the last line.
  // On the intro card the pen writes along the last line (three rounds).
  'w.rapporteren': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="rotate(-6 54 60)">
        {/* The sheet with a depth edge */}
        <rect x="16" y="14" width="68" height="92" rx="5" fill={PAL.paperShade} transform="translate(3 3)" />
        <rect x="16" y="14" width="68" height="92" rx="5" fill={PAL.white} />
        {/* The eye: what you saw */}
        <circle cx="34" cy="32" r="11" fill={PAL.sky} />
        <path d="M25 32Q34 23 43 32Q34 41 25 32Z" fill={PAL.white} />
        <circle cx="34" cy="32" r="3.6" fill={PAL.ink} />
        <path d="M52 28H74M52 36H68" stroke={PAL.line} strokeWidth="2.8" />
        <path d="M26 54H74M26 64H72" stroke={PAL.line} strokeWidth="2.8" />
        <Shine d="M20 96V50" color={PAL.ice} width={2.4} opacity={0.8} />
      </g>
      {/* The hand with the pen, at the end of the last line */}
      <Film ms={3600} draw={(t) => {
        // Two lines: the first, back to the margin, then the last one
        const [a, om, b] = [48 * recht(t, 0.04, 0.54), zacht(t, 0.54, 0.64), 22 * recht(t, 0.64, 0.94)];
        const [x, y] = [26 + a * (1 - om) + b, 74 + 10 * om - 3 * Math.sin(Math.PI * om)];
        const [c, s] = [Math.cos(-6 * Math.PI / 180), Math.sin(-6 * Math.PI / 180)];
        return (
          <>
            <path transform="rotate(-6 54 60)" d={`M26 74H${r1(26 + a)}${b ? `M26 84H${r1(26 + b)}` : ''}`} stroke={PAL.line} strokeWidth="2.8" />
            <WritingHand x={r1(54 + (x - 54) * c - (y - 60) * s)} y={r1(60 + (x - 54) * s + (y - 60) * c + (t < 1 ? 0.9 * Math.sin(t * 90) * (1 - om * (b ? 0 : 1)) : 0))} scale={0.74} skin={SKIN.jada} sleeve={[PAL.sky, PAL.skyShade]} arm={130} />
          </>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
