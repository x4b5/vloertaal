import type { JSX } from 'react';
import { BedBust, BedHead, Lap } from '../bed';
import { Calendar } from '../kitMeer';
import { PAL } from '../kit';

/** A blue tick drawn over a calendar cell. */
function DayTick({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 4.5} ${y}L${x - 1} ${y + 3.6}L${x + 5} ${y - 4}`} fill="none" stroke={PAL.blue} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />;
}

export default {
  // "uitzieken": to stay home until you are well — Jada rests in bed under the blanket, her eyes
  // closed (the bed of "herstellen" and "ziek melden"); beside it the calendar: day after day is ticked
  // off, she stays in bed until she is well. A memory picture ('hook').
  'w.uitzieken': () => {
    // The calendar's cells (kit Calendar: 4 x 3 cells).
    const x = 70, y = 8, w = 46, h = 52;
    const cw = (w - 16) / 4, ch = (h - 30) / 3;
    const cell = (i: number) => [x + 8 + (i % 4) * cw + cw / 2, y + 26 + Math.floor(i / 4) * ch + ch / 2] as const;
    return (
      <g>
        <Calendar x={x} y={y} w={w} h={h} mark={-1} header={PAL.sky} headerShade={PAL.skyShade} />
        {[0, 1, 2, 3, 4].map((i) => {
          const [cx, cy] = cell(i);
          return <DayTick key={i} x={cx} y={cy} />;
        })}
        <BedHead x={2} w={86} />
        <BedBust who="jada" x={43} y={97} scale={0.58} emotion="rest" tilt={-10} bold />
        <Lap x={2} w={86} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
