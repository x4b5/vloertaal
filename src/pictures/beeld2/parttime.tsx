import { KalenderBlad } from '../kitMeer';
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
const Sheet = ({ y, h }: { y: number; h: number }) => <KalenderBlad x={8} y={y} w={104} h={h} kop={12} cols={0} />;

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
