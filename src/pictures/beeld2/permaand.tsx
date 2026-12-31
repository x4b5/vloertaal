import type { JSX } from 'react';
import { Coin, MonthSheet } from './lening';

export default {
  // "per maand": per month — two month sheets, one behind the other, and on each, at the same place, one gold coin:
  // every month you pay this once (the premium of the health insurance).
  'w.permaand': () => (
    <g>
      <MonthSheet x={34} y={12} w={74} h={60} />
      <Coin cx={96} cy={33} r={12.5} />
      <MonthSheet x={10} y={44} w={74} h={60} />
      <Coin cx={72} cy={65} r={12.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
