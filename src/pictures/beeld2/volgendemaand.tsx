import { Zon } from '../echt/vast';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL } from '../kit';

/** A month sheet (as "de maand", group27; the MonthSheet of beeld2/permaand.tsx): red top, two
 *  rings, 5 weeks of 7 days, from (x, y). Here the days can be `filled` in (sky, as "de maand"). */
function MonthSheet({ x, y, w, h, filled = false }: { x: number; y: number; w: number; h: number; filled?: boolean }) {
  const cw = (w - 12) / 7;
  const ch = (h - 22) / 5;
  return (
    <g>
      <rect x={x} y={y + 4} width={w} height={h} rx="4" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="4" fill={PAL.white} />
      <path d={`M${x} ${y + 4}A4 4 0 0 1 ${x + 4} ${y}H${x + w - 4}A4 4 0 0 1 ${x + w} ${y + 4}V${y + 12}H${x}Z`} fill={PAL.red} />
      <path d={`M${x + w * 0.7} ${y}H${x + w - 4}A4 4 0 0 1 ${x + w} ${y + 4}V${y + 12}H${x + w * 0.7}Z`} fill={PAL.redShade} opacity=".6" />
      <rect x={x + w * 0.24} y={y - 6} width="5" height="12" rx="1.5" fill={PAL.slate} />
      <rect x={x + w * 0.76 - 5} y={y - 6} width="5" height="12" rx="1.5" fill={PAL.slate} />
      {Array.from({ length: 35 }, (_, i) => (
        <rect
          key={i}
          x={x + 6 + (i % 7) * cw + 1}
          y={y + 17 + Math.floor(i / 7) * ch}
          width={cw - 2}
          height={ch - 2.4}
          rx="0.8"
          fill={!filled ? PAL.mist : i % 7 >= 5 ? PAL.orange : PAL.sky}
        />
      ))}
    </g>
  );
}

export default {
  // "volgende maand": next month — as "volgende week", but with the month sheets of "de maand": this
  // month (left, empty, the sun on today), an arrow, and the next month (right, in the yellow glow
  // of what is meant, all filled in). No coins: that is "per maand". A memory picture ('hook').
  'w.volgendemaand': () => (
    <g>
      <rect x={58} y={14} width={58} height={82} rx={14} fill={PAL.yellowLight} opacity=".85" />
      <MonthSheet x={6} y={34} w={46} h={52} />
      <Zon cx={6 + 6 + (46 - 12) / 7 * 2.5} cy={34 + 17 + (52 - 22) / 5 * 1.5 - 1.2} r={4.4} />
      <MonthSheet x={63} y={26} w={48} h={60} filled />
      <CurveArrow from={[30, 26]} to={[60, 16]} bend={12} color={PAL.navy} width={5} head={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
