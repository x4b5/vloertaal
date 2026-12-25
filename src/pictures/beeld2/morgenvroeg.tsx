import type { JSX } from 'react';
import { CalPage, CurveArrow } from '../kitMeer';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';

export default {
  // "morgenvroeg": tomorrow morning, early — the calendar of "morgen" (today ringed, an arrow to the
  // next day, filled in), and at its foot the red alarm clock of "de rusttijd" at six o'clock: early.
  // A memory picture ('hook').
  'w.morgenvroeg': () => (
    <g>
      <CalPage
        x={14}
        y={14}
        h={74}
        cell={(i, cx, cy, r) =>
          i === 5 ? <circle cx={cx} cy={cy} r={r} fill="none" stroke={PAL.line} strokeWidth="3" /> : i === 6 ? <circle cx={cx} cy={cy} r={r} fill={PAL.sky} /> : null
        }
      />
      <CurveArrow from={[47, 48]} to={[74, 48]} bend={18} color={PAL.orange} width={7} head={12} />
      <Clock cx={91} cy={91} r={17} hour={6} minute={15} rim={PAL.red} rimShade={PAL.redShade} bells />
    </g>
  ),
} as Record<string, () => JSX.Element>;
