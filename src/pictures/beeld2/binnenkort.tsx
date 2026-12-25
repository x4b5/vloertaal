import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL, Shade } from '../kit';

/** The week strip of group27 ("de week", "volgende week"), kept identical: 7 day cells, Monday
 *  first, a dot under a working day and a dash under the weekend. */
const X0 = 14;
const CW = 11.6;
const STEP = 13.4;
const cellX = (i: number) => X0 + i * STEP;
const midX = (i: number) => cellX(i) + CW / 2;
const weekend = (i: number) => i >= 5;
const EMPTY = PAL.mist;
const EMPTY_WE = '#ffd9b5';
const FILL_WE_SHADE = PAL.orangeShade;

/** The calendar sheet: white paper with a depth edge, a red top band and two rings. */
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

/** The mark under a day: a dot for a working day, a dash for the weekend. */
function DayMark({ i, y }: { i: number; y: number }) {
  return weekend(i) ? (
    <rect x={midX(i) - 4.5} y={y - 1.7} width="9" height="3.4" rx="1.7" fill={FILL_WE_SHADE} />
  ) : (
    <circle cx={midX(i)} cy={y} r="2.2" fill={PAL.line} />
  );
}

/** A small sun (today): yellow disc with short rays (group27). */
function Sun({ cx, cy, r = 5 }: { cx: number; cy: number; r?: number }) {
  const rays = Array.from({ length: 8 }, (_, k) => {
    const a = (k * Math.PI) / 4;
    const o = r * 1.4;
    const e = r * 1.85;
    return `M${(cx + Math.cos(a) * o).toFixed(1)} ${(cy + Math.sin(a) * o).toFixed(1)}L${(cx + Math.cos(a) * e).toFixed(1)} ${(cy + Math.sin(a) * e).toFixed(1)}`;
  });
  return (
    <g>
      <path d={rays.join('')} stroke={PAL.orange} strokeWidth={Math.max(1.8, r * 0.3)} strokeLinecap="round" />
      <Shade color={PAL.orange} opacity={0.45} at={[cx + r * 1.1, cy, r * 0.55, r * 1.3]}>
        <circle cx={cx} cy={cy} r={r} fill={PAL.yellow} />
      </Shade>
    </g>
  );
}

const ROW_Y = 50;
const ROW_H = 32;
const TODAY = 1;
const THING = 4;

export default {
  // "binnenkort": soon — the week strip of "de week": today (the sun of "volgende week") in the
  // yellow glow of what is meant, and a few days on, still this week, the thing (the orange dot of
  // the Tijd family); a short arrow jumps there. Not the time line of "straks" (later today): days.
  // A memory picture ('hook').
  'w.binnenkort': () => (
    <g>
      <Sheet y={30} h={70} />
      <ellipse cx={midX(TODAY)} cy={ROW_Y + ROW_H / 2} rx={13} ry={24} fill={PAL.yellowLight} opacity=".85" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={cellX(i)} y={ROW_Y} width={CW} height={ROW_H} rx="2.5" fill={weekend(i) ? EMPTY_WE : EMPTY} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <DayMark key={i} i={i} y={ROW_Y + ROW_H + 6} />)}
      <Sun cx={midX(TODAY)} cy={ROW_Y + ROW_H / 2} r={4.4} />
      <circle cx={midX(THING)} cy={ROW_Y + ROW_H / 2} r={7.5} fill={PAL.orange} stroke={PAL.white} strokeWidth="2.6" />
      <CurveArrow from={[midX(TODAY) + 2, 22]} to={[midX(THING), 24]} bend={10} color={PAL.orange} width={5} head={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
