import { MuntStapel } from '../echt/vast';
import { Biljet } from '../echt/biljet';
import type { JSX } from 'react';
import { Calendar } from '../kitMeer';
import { PAL } from '../kit';

export default {
  // "de betaaldag": the payday — a big calendar page with one day ringed in green, and on it a
  // stack of gold coins and a banknote: the day the pay comes in.
  'w.betaaldag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Calendar x={10} y={16} w={82} h={84} mark={6} header={PAL.ok} />
      {/* The banknote behind the coins */}
      <Biljet cx={92} cy={82} w={44} rot={-10} kleur="oranje" />
      {/* The coin stack */}
      <ellipse cx="88" cy="108" rx="18" ry="4" fill="#000" opacity=".14" />
      <MuntStapel cx={90} base={109} n={4} rx={14} step={6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
