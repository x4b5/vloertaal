import type { JSX } from 'react';
import { PAL, Shade } from '../kit';
import { Bust } from '../bust';

/** The handheld scanner of "de scanner" (group4), small: yellow body, dark front, a screen with two lines. */
function Scanner({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shade color={PAL.yellowShade} opacity={1} at={[24, 30, 6, 30]}>
        <rect x="0" y="0" width="24" height="34" rx="5" fill={PAL.yellow} />
      </Shade>
      <rect x="2.6" y="2.6" width="18.8" height="29" rx="3.6" fill={PAL.slate} />
      <rect x="5" y="5.6" width="14" height="11" rx="1.4" fill={PAL.ice} />
      <path d="M7.4 9.4H16M7.4 13H13.4" stroke={PAL.sky} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="8" y="20" width="8" height="4" rx="1" fill={PAL.yellow} />
      <rect x="9" y="-3" width="6" height="4" rx="1" fill={PAL.red} />
    </g>
  );
}

/**
 * A small wall calendar in the look of the kit's Calendar (red header, two rings, grey day cells),
 * with fewer, larger cells so the first day, marked red, still shows at 48 px. The kit's Calendar
 * keeps a 20-unit header, which left cells of 2 units at this size.
 */
function FirstDayCalendar({ x, y }: { x: number; y: number }) {
  const w = 32;
  const h = 32;
  return (
    <g>
      <rect x={x} y={y + 2.4} width={w} height={h} rx="2" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
      <path d={`M${x} ${y + 2}A2 2 0 0 1 ${x + 2} ${y}H${x + w - 2}A2 2 0 0 1 ${x + w} ${y + 2}V${y + 9}H${x}Z`} fill={PAL.red} />
      <path d={`M${x + w * 0.7} ${y}H${x + w - 2}A2 2 0 0 1 ${x + w} ${y + 2}V${y + 9}H${x + w * 0.7}Z`} fill={PAL.redShade} opacity=".6" />
      <rect x={x + w * 0.26} y={y - 4} width="3.6" height="9" rx="1.2" fill={PAL.slate} />
      <rect x={x + w * 0.74 - 3.6} y={y - 4} width="3.6" height="9" rx="1.2" fill={PAL.slate} />
      {Array.from({ length: 6 }, (_, i) => {
        const cx = x + 6 + (i % 3) * 10;
        const cy = y + 15.6 + Math.floor(i / 3) * 10;
        return i === 0 ? (
          <circle key={i} cx={cx} cy={cy} r={4.4} fill={PAL.red} />
        ) : (
          <rect key={i} x={cx - 3.4} y={cy - 2.6} width="6.8" height="5.2" rx="1" fill={PAL.mist} />
        );
      })}
    </g>
  );
}

export default {
  // "inwerken": to show a new colleague the work (in the first days) — Bram holds up the scanner and
  // shows how it works; Jada, new, watches closely; at the top the calendar with the first day
  // marked: her first day. A memory picture ('hook').
  'w.inwerken': () => (
    <g>
      <g transform="translate(3 -6)">
        <FirstDayCalendar x={77} y={12} />
      </g>
      <g transform="translate(-12 -22.4) scale(1.2)">
        <Bust who="jada" x={90} y={124} scale={0.56} bold expr="thinking" flip />
        <Bust who="bram" x={31} y={122} scale={0.6} bold expr="pleased" reach={[{ side: 'r', pose: 'hold', x: 58, y: 88, rotate: 8, scale: 0.42, elbow: [60, 118], keep: true, hold: <Scanner x={47} y={46} s={0.92} /> }]} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
