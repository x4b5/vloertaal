import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';

/** A letter block (no letter): a navy tile on a light tint; `keep` = a part the short form keeps (yellow). */
const block = (x: number, y: number, keep = false, k = 1) => (
  <g key={`${x}-${y}`}>
    <rect x={x} y={y + 2.4 * k} width={11 * k} height={16 * k} rx="1.6" fill={keep ? PAL.yellowShade : PAL.navyShade} />
    <rect x={x} y={y} width={11 * k} height={16 * k} rx="1.6" fill={keep ? PAL.yellow : PAL.navyLight} />
  </g>
);

export default {
  // "de afkorting": the abbreviation — a long word (a long row of letter blocks, no letters), an
  // arrow down, and the short form: only two blocks, the two yellow ones of the long word. A
  // memory picture ('hook'): the gloss says it; on the payslip many words are short like this.
  'w.afkorting': () => (
    <g>
      {/* The long word */}
      <rect x="8" y="12" width="104" height="30" rx="3" fill="#e3f5ff" />
      {Array.from({ length: 8 }, (_, i) => block(12 + i * 12.6, 19, i === 0 || i === 4))}
      <Arrow from={[60, 50]} to={[60, 74]} color={PAL.sky} width={8} head={12} />
      {/* The short form */}
      <rect x="38" y="78" width="44" height="30" rx="3" fill="#e3f5ff" />
      {block(43, 83, true, 1.2)}
      {block(63, 83, true, 1.2)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
