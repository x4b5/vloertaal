import { Huis, PANNEN, WIT } from '../echt/huis';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Coin } from './lening';
import { Payslip } from './tekort';

/** A small house, its base centred on (x, y): `s` = 1 is 42 wide (the house of "de huur", group34). */
const House = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <Huis x={x} y={y} s={s * 0.88} muur={WIT} dak={PANNEN} deur={PAL.wood} />;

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
