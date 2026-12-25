import { Munt } from '../echt/vast';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL, Shade } from '../kit';

export default {
  // "de inhouding": the deduction (money taken off your pay) — a payslip with one row marked red with a
  // minus, and a coin that leaves it along a red arrow: this money comes off your pay. On the intro
  // card the coin goes out of the payslip, once (it is taken off).
  'w.inhouding': () => (
    <g strokeLinejoin="round">
      {/* The payslip */}
      <rect x="12" y="14" width="58" height="92" rx="5" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[74, 58, 12, 90]}>
        <rect x="12" y="10" width="58" height="92" rx="5" fill={PAL.paper} />
      </Shade>
      <circle cx="26" cy="24" r="7" fill={PAL.yellow} />
      <path d="M38 21H58M38 28H52" stroke={PAL.navy} strokeWidth="3" strokeLinecap="round" />
      <path d="M20 42H40M50 42H62M20 52H36M50 52H62" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
      {/* The deduction row, in red, with a minus */}
      <rect x="16" y="60" width="50" height="14" rx="4" fill={PAL.redLight} />
      <path d="M22 67H32" stroke={PAL.red} strokeWidth="4" strokeLinecap="round" />
      <path d="M44 67H60" stroke={PAL.red} strokeWidth="3" strokeLinecap="round" />
      <rect x="16" y="82" width="50" height="12" rx="4" fill={PAL.lime} />
      <path d="M22 88H34M48 88H60" stroke={PAL.okShade} strokeWidth="3" strokeLinecap="round" />
      {/* The coin goes off */}
      <Arrow from={[68, 67]} to={[106, 48]} color={PAL.red} width={6} head={11} />
      <Move kind="from" dx={-46} dy={10} once>
        <Munt cx={92} cy={82} r={16} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
