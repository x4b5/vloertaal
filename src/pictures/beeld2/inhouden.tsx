import type { JSX } from 'react';
import { CurveArrow, Ground, PAL, Shade } from '../kit';
import { Coin } from './lening';
import { Payslip } from './tekort';

/** A small house, its base centred on (x, y): `s` = 1 is 42 wide (the house of "de huur", group34). */
function House({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shade color={PAL.paperShade} opacity={1} at={[30, -18, 14, 30]}>
        <rect x="-21" y="-32" width="42" height="32" rx="2" fill={PAL.paper} />
      </Shade>
      <path d="M-27 -29L0 -54L27 -29Z" fill={PAL.clay} stroke={PAL.clay} strokeWidth="4" strokeLinejoin="round" />
      <path d="M0 -54L27 -29H0Z" fill={PAL.clayShade} stroke={PAL.clayShade} strokeWidth="4" strokeLinejoin="round" />
      <rect x="-6" y="-19" width="12" height="19" rx="2" fill={PAL.wood} />
      <rect x="-17" y="-24" width="9" height="9" rx="1.5" fill={PAL.sky} />
      <rect x="9" y="-24" width="9" height="9" rx="1.5" fill={PAL.sky} />
    </g>
  );
}

export default {
  // "inhouden": to take off (from your pay) — the payslip of "de loonstrook" with a dashed cut round a coin at
  // its foot: that part is cut off and goes (a red arrow) to a small house, the rent the employer keeps back.
  // A memory picture ('hook').
  'w.inhouden': () => (
    <g>
      <Payslip x={4} y={24} s={0.72}>
        {/* Where the coin was cut off: its dashed outline on the total */}
        <circle cx={76} cy={90} r={11} fill={PAL.paper} stroke={PAL.steel} strokeWidth="2.6" strokeDasharray="4.6 4" strokeLinecap="round" />
      </Payslip>
      <Coin cx={60} cy={96} r={11} />
      <CurveArrow from={[70, 88]} to={[84, 66]} bend={8} color={PAL.red} width={5} head={9} />
      <Ground cx={92} cy={59} rx={20} ry={3.2} />
      <House x={92} y={58} s={0.78} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
