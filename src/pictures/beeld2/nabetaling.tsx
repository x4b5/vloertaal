import { NoCoin } from '../gedeeld';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL } from '../kit';
import { Coin, MonthSheet } from './lening';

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
