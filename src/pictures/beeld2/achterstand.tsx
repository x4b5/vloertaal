import type { JSX } from 'react';
import { PAL } from '../kit';
import { Coin, DashedCoin, EuroSign, MonthSheet } from './lening';

/** A past month at half size: the sheet of "per maand" with a dashed coin (not paid) and a small red dot. */
const PastMonth = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y}) scale(0.56)`}>
    <MonthSheet x={0} y={0} w={60} h={66} />
    <circle cx={30} cy={40} r={21} fill={PAL.white} />
    <DashedCoin cx={30} cy={40} r={17} />
    <EuroSign cx={31} cy={40} s={7.5} color={PAL.steelDark} width={3.6} />
    <circle cx={56} cy={4} r={9} fill={PAL.white} />
    <circle cx={56} cy={4} r={6.5} fill={PAL.red} />
  </g>
);

export default {
  // "de achterstand": the arrears — a row of month sheets of "per maand": the two past months, small, each
  // with a dashed coin (the payment that is not there) and a small red dot; the current month big, with its coin, at the
  // end of the row. A memory picture ('hook').
  'w.achterstand': () => (
    <g>
      <PastMonth x={4} y={62} />
      <PastMonth x={40} y={62} />
      <MonthSheet x={77} y={40} w={38} h={62} />
      <Coin cx={96} cy={77} r={13} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
