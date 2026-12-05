import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** Which days (0-6, Monday to Sunday) each row works this week; the first row is Bram's. */
const WEEK: number[][] = [
  [0, 1, 2, 3, 4],
  [2, 3, 4, 5, 6],
  [0, 1, 4, 5],
];

export default {
  // "het weekrooster": the weekly roster (who works when this week) — a sheet pinned to the wall: seven
  // day columns under a dark header (the weekend's two a little lighter), and three rows of square day
  // blocks, one row per colleague; Bram stands in front of it, and his row is the orange one with a
  // yellow band behind it. ("het rooster" of l.clock is long bars with faces; this is one week, day by day.)
  'w.weekrooster': () => {
    const col = (d: number) => 30 + d * 11;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* The sheet */}
        <rect x="12" y="8" width="96" height="66" rx="2" fill={PAL.paperShade} transform="translate(0 3)" />
        <rect x="12" y="8" width="96" height="66" rx="2" fill={PAL.white} />
        {Array.from({ length: 7 }, (_, d) => (
          <rect key={d} x={col(d)} y="14" width="9" height="7" rx="1" fill={d > 4 ? PAL.steel : PAL.slate} />
        ))}
        {/* Bram's row, marked */}
        <rect x="15" y="26" width="92" height="15" rx="2" fill={PAL.yellowLight} />
        {WEEK.map((days, r) => (
          <g key={r}>
            <circle cx="22" cy={33.5 + r * 15} r="4" fill={r === 0 ? PAL.orange : PAL.steel} />
            {Array.from({ length: 7 }, (_, d) => (
              <rect key={d} x={col(d)} y={29 + r * 15} width="9" height="9" rx="1" fill={days.includes(d) ? (r === 0 ? PAL.orange : PAL.blueLight) : PAL.paperShade} />
            ))}
          </g>
        ))}
        {/* Bram in front, looking at it */}
        <Bust who="bram" x={28} y={124} scale={0.42} expr="pleased" />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
