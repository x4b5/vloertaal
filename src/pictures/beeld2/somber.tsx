import type { JSX } from 'react';
import { Calendar } from '../kitMeer';
import { PAL, Shine } from '../kit';
import { Bust } from '../bust';

/** A small grey cloud for one day of the calendar, centred on (x, y), `w` wide. */
function DayCloud({ x, y, w }: { x: number; y: number; w: number }) {
  const k = w / 20;
  return (
    <path
      transform={`translate(${x} ${y}) scale(${k})`}
      d="M-8 6A5 5 0 0 1 -7 -2A6 6 0 0 1 3 -5A5.5 5.5 0 0 1 9 0A4.5 4.5 0 0 1 8 6Z"
      fill={PAL.steel}
    />
  );
}

export default {
  // "somber": low, down (sad for a long time) — Jada, sad, her head bowed; beside her a calendar of
  // which every day is a grey cloud: not one bad day, but day after day. Not the rain cloud over
  // the head of "niet fijn", not the empty battery of "moe". A memory picture ('hook').
  'w.somber': () => {
    const [x, y, w, h] = [64, 12, 46, 56];
    const cw = (w - 16) / 4;
    const ch = (h - 30) / 3;
    return (
      <g>
        <Bust who="jada" x={38} y={130} scale={0.86} emotion="sad" tilt={-9} bold />
        <Calendar x={x} y={y} w={w} h={h} mark={-1} header={PAL.steel} headerShade={PAL.steelDark} />
        {Array.from({ length: 12 }, (_, i) => (
          <DayCloud key={i} x={x + 8 + (i % 4) * cw + cw / 2} y={y + 26 + Math.floor(i / 4) * ch + ch / 2} w={cw * 1.02} />
        ))}
        <Shine d={`M${x + 4} ${y + 6}H${x + 14}`} width={2.4} opacity={0.5} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
