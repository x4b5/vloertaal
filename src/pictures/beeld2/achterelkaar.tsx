import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "achter elkaar": in a row, one after the other ("zes dagen achter elkaar gewerkt") — a wall
  // calendar with a week in each row; in the top row six working days one after the other are
  // orange (the orange of the working hours on the clock of "de werkdag" and "eerder weg"), joined
  // without a gap; the seventh day is free. A memory picture ('hook').
  'w.achterelkaar': () => {
    const x = 8;
    const y = 18;
    const w = 104;
    const h = 84;
    const cw = (w - 12) / 7;
    const cx = (i: number) => x + 6 + i * cw + cw / 2;
    const rows = [y + 40, y + 66];
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <rect x={x} y={y + 4} width={w} height={h} rx="2" fill={PAL.paperShade} />
        <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
        <path d={`M${x} ${y + 2}A2 2 0 0 1 ${x + 2} ${y}H${x + w - 2}A2 2 0 0 1 ${x + w} ${y + 2}V${y + 20}H${x}Z`} fill={PAL.red} />
        <path d={`M${x + w * 0.7} ${y}H${x + w - 2}A2 2 0 0 1 ${x + w} ${y + 2}V${y + 20}H${x + w * 0.7}Z`} fill={PAL.redShade} opacity=".6" />
        <rect x={x + w * 0.26} y={y - 6} width="5" height="13" rx="1.5" fill={PAL.slate} />
        <rect x={x + w * 0.74 - 5} y={y - 6} width="5" height="13" rx="1.5" fill={PAL.slate} />
        {/* The second week: plain days */}
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x={cx(i) - 4.6} y={rows[1] - 4.6} width="9.2" height="9.2" rx="1" fill={PAL.mist} />
        ))}
        {/* The first week: six orange days joined in one row, the seventh free */}
        <rect x={cx(0)} y={rows[0] - 2.6} width={cx(5) - cx(0)} height="5.2" fill={PAL.orangeShade} />
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={cx(i) - 5.2} y={rows[0] - 5.2} width="10.4" height="10.4" rx="1.4" fill={PAL.orange} />
        ))}
        <rect x={cx(6) - 4.6} y={rows[0] - 4.6} width="9.2" height="9.2" rx="1" fill={PAL.mist} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
