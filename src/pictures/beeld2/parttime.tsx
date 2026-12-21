import type { JSX } from 'react';
import { PAL } from '../kit';
import { HardHat } from '../gear';

/** The week strip of "de week" (group27): the left edge, width and step of the 7 day cells (x 14–106). */
const X0 = 14;
const CW = 11.6;
const STEP = 13.4;
const cellX = (i: number) => X0 + i * STEP;
const midX = (i: number) => cellX(i) + CW / 2;
const weekend = (i: number) => i >= 5;
const ROW_Y = 46;
const ROW_H = 32;

/** The calendar sheet of group27: white paper with a depth edge, a red top band and two rings. */
function Sheet({ y, h }: { y: number; h: number }) {
  return (
    <g>
      <rect x="8" y={y + 4} width="104" height={h} rx="9" fill={PAL.paperShade} />
      <rect x="8" y={y} width="104" height={h} rx="9" fill={PAL.white} />
      <path d={`M8 ${y + 9}A9 9 0 0 1 17 ${y}H103A9 9 0 0 1 112 ${y + 9}V${y + 12}H8Z`} fill={PAL.red} />
      <path d={`M80 ${y}H103A9 9 0 0 1 112 ${y + 9}V${y + 12}H80Z`} fill={PAL.redShade} opacity=".6" />
      <rect x="29" y={y - 6} width="6" height="13" rx="3" fill={PAL.slate} />
      <rect x="85" y={y - 6} width="6" height="13" rx="3" fill={PAL.slate} />
    </g>
  );
}

/** The mark under a day (group27): a dot for a working day, a dash for the weekend. */
function DayMark({ i, y }: { i: number; y: number }) {
  return weekend(i) ? (
    <rect x={midX(i) - 4.5} y={y - 1.7} width="9" height="3.4" rx="1.7" fill={PAL.orangeShade} />
  ) : (
    <circle cx={midX(i)} cy={y} r="2.2" fill={PAL.line} />
  );
}

/**
 * The working week of "parttime" and "fulltime": the week strip of "de week", the five working
 * days first; a day you work is orange (the orange of the working hours of "de werkdag") with a
 * small hard hat in it, a day you do not work stays empty. The weekend stays empty in both.
 */
export function WorkWeek({ work }: { work: number[] }) {
  return (
    <g>
      <Sheet y={26} h={70} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) =>
        work.includes(i) ? (
          <g key={i}>
            <rect x={cellX(i)} y={ROW_Y} width={CW} height={ROW_H} rx="2.5" fill={PAL.orangeShade} />
            <rect x={cellX(i)} y={ROW_Y} width={CW} height={ROW_H - 3} rx="2.5" fill={PAL.orange} />
            <HardHat x={midX(i)} y={ROW_Y + ROW_H / 2 + 2} s={0.115} worn />
          </g>
        ) : (
          <rect key={i} x={cellX(i)} y={ROW_Y} width={CW} height={ROW_H} rx="2.5" fill={weekend(i) ? '#ffd9b5' : PAL.mist} />
        ),
      )}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <DayMark key={i} i={i} y={ROW_Y + ROW_H + 6} />)}
    </g>
  );
}

export default {
  // "parttime": part-time (fewer hours a week) — the week strip of "de week": of the five working
  // days only the first three are orange with a hard hat (you work), the other two stay empty, as
  // the weekend. A pair with "fulltime" (all five). A memory picture ('hook').
  'w.parttime': () => <WorkWeek work={[0, 1, 2]} />,
} as Record<string, () => JSX.Element>;
