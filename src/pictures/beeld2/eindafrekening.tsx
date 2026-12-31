import type { JSX } from 'react';
import { PAL } from '../kit';
import { Coin, MonthSheet } from './lening';
import { Payslip } from './tekort';

export default {
  // "de eindafrekening": the final pay (your last pay when a job ends) — the month sheet of "per maand"
  // with its last day ringed in red, the payslip of "de loonstrook" with a coin in front of it, and the open
  // door of "de laatste werkdag": the last pay when you go. A memory picture ('hook').
  'w.eindafrekening': () => (
    <g>
      <MonthSheet x={6} y={12} w={66} h={56} />
      {/* The last day of the month, ringed in red */}
      <circle cx={62.1} cy={58.4} r={5.6} fill="none" stroke={PAL.red} strokeWidth="3" />
      {/* The open door: its frame, the light outside, the door leaf swung open */}
      <rect x="84" y="40" width="26" height="66" rx="1.2" fill={PAL.slate} />
      <rect x="88" y="44" width="18" height="62" fill={PAL.yellowShine} />
      <path d="M88 44L98 49V101L88 106Z" fill={PAL.wood} />
      <path d="M95.6 48V102" stroke={PAL.woodShade} strokeWidth="1.4" />
      <circle cx="96.4" cy="76" r="1.6" fill={PAL.slateDark} />
      <Payslip x={16} y={58} s={0.5} />
      <Coin cx={52} cy={98} r={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
