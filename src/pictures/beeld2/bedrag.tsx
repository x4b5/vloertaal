import { MuntStapel } from '../echt/vast';
import type { JSX } from 'react';
import { Payslip } from './tekort';

export default {
  // "het bedrag": the amount (of money) — the payslip of "de loonstrook" with one amount line in the
  // yellow glow of "what is meant"; the glow runs on past the slip to a small stack of coins: that line is
  // this much money. A memory picture ('hook').
  'w.bedrag': () => (
    <g>
      <Payslip x={6} y={10} s={0.94} glow={1} glowTo={118} />
      <MuntStapel cx={100} base={66} n={3} rx={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
