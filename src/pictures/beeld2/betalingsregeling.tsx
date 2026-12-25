import { MuntStapel } from '../echt/vast';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL } from '../kit';
import { Coin, MonthSheet } from './lening';

/** The month sheet of "per maand" at half size, with one coin on it. */
const Month = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y}) scale(0.53)`}>
    <MonthSheet x={0} y={0} w={60} h={66} />
    <Coin cx={30} cy={42} r={17} />
  </g>
);

export default {
  // "de betalingsregeling": the payment plan — one big stack of coins (the debt) at the top, and an arrow
  // down to a row of three month sheets of "per maand", each with one single coin on it: the debt is paid
  // in small parts, one each month. A memory picture ('hook').
  'w.betalingsregeling': () => (
    <g>
      <MuntStapel cx={30} base={56} n={6} rx={17} />
      <CurveArrow from={[56, 22]} to={[94, 52]} bend={-14} color={PAL.sky} width={6} head={10} />
      <Month x={10} y={66} />
      <Month x={44} y={66} />
      <Month x={78} y={66} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
