import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL } from '../kit';
import { Coin, EuroSign, MonthSheet } from './lening';

/** A coin that is not there: only its dashed outline and a faint euro sign (dashed = not (yet) there, docs/tekenstijl.md). */
function NoCoin({ cx, cy, r, fill = 'none' }: { cx: number; cy: number; r: number; fill?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={PAL.steel} strokeWidth={Math.max(2, r * 0.2)} strokeDasharray={`${(r * 0.42).toFixed(1)} ${(r * 0.36).toFixed(1)}`} strokeLinecap="round" />
      <g opacity=".7"><EuroSign cx={cx} cy={cy} s={r * 0.44} color={PAL.steel} /></g>
    </g>
  );
}

export default {
  // "de nabetaling": the back pay — the month sheets of "per maand": on last month's sheet the coin is
  // only a dashed outline (it was missing); a green arrow goes to this month's sheet, where that coin now
  // arrives, solid. A memory picture ('hook').
  'w.nabetaling': () => (
    <g>
      <MonthSheet x={6} y={14} w={56} h={50} />
      <NoCoin cx={42} cy={44} r={11} fill={PAL.white} />
      <MonthSheet x={58} y={54} w={56} h={50} />
      <Coin cx={94} cy={84} r={11} />
      <CurveArrow from={[24, 74]} to={[50, 94]} bend={12} color={PAL.green} width={5} head={9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
