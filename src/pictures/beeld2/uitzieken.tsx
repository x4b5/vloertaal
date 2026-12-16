import type { JSX } from 'react';
import { Calendar, Ground, PAL, Shine } from '../kit';
import { Bust } from '../bust';

/**
 * The bed of "ziek melden" (group11), seen from the foot end, as in "herstellen"
 * (beeld2/herstellen.tsx): one template for being sick at home.
 */
function BedBack() {
  return (
    <g>
      <Ground cx={48} cy={110} rx={46} ry={4} />
      <path d="M6 92V52Q44 36 82 52V92Z" fill={PAL.wood} />
      <path d="M64 43Q74 46 82 52V92H64Z" fill={PAL.cardDark} opacity=".45" />
      <rect x={0} y={46} width={10} height={64} rx="2" fill={PAL.cardDark} />
      <rect x={78} y={46} width={10} height={64} rx="2" fill={PAL.cardDark} />
      <rect x={12} y={62} width={64} height={22} rx="10" fill={PAL.paperShade} />
      <rect x={12} y={60} width={64} height={20} rx="10" fill={PAL.white} />
    </g>
  );
}

function Blanket() {
  return (
    <g>
      <path d="M4 92Q4 86 10 86H78Q84 86 84 92V104Q84 108 80 108H8Q4 108 4 104Z" fill={PAL.blueLight} />
      <path d="M4 92Q4 86 10 86H78Q84 86 84 92V95H4Z" fill={PAL.white} />
      <path d="M66 95H84V104Q84 108 80 108H66Z" fill={PAL.blue} opacity=".35" />
      <Shine d="M10 100Q24 98 38 99" width={3} opacity={0.5} />
    </g>
  );
}

/** A blue tick drawn over a calendar cell. */
function DayTick({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 4.5} ${y}L${x - 1} ${y + 3.6}L${x + 5} ${y - 4}`} fill="none" stroke={PAL.blue} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />;
}

export default {
  // "uitzieken": to stay home until you are well — Jada rests in bed under the blanket, her eyes
  // closed (the bed of "herstellen" and "ziek melden"); beside it the calendar: day after day is ticked
  // off, she stays in bed until she is well. A memory picture ('hook').
  'w.uitzieken': () => {
    // The calendar's cells (kit Calendar: 4 x 3 cells) at x 68, y 12, 44 x 50.
    const x = 68, y = 14, w = 46, h = 52;
    const cw = (w - 16) / 4, ch = (h - 30) / 3;
    const cell = (i: number) => [x + 8 + (i % 4) * cw + cw / 2, y + 26 + Math.floor(i / 4) * ch + ch / 2] as const;
    return (
      <g>
        <Calendar x={x} y={y} w={w} h={h} mark={-1} header={PAL.sky} headerShade={PAL.skyShade} />
        {[0, 1, 2, 3, 4].map((i) => {
          const [cx, cy] = cell(i);
          return <DayTick key={i} x={cx} y={cy} />;
        })}
        <BedBack />
        <Bust who="jada" x={44} y={108} scale={0.58} emotion="rest" tilt={-10} bold />
        <Blanket />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
