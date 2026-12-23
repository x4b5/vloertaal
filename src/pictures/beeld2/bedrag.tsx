import type { JSX } from 'react';
import { PAL } from '../kit';
import { Payslip } from './tekort';

/** A stack of `n` coins seen from the side, bottom centred on (cx, base). `ghost`: faded (gone). (The stack of "bruto" and "netto", group34.) */
function CoinStack({ cx, base, n = 4, rx = 13, ghost = false }: { cx: number; base: number; n?: number; rx?: number; ghost?: boolean }) {
  const ry = rx * 0.38;
  const h = 7;
  return (
    <g opacity={ghost ? 0.28 : 1}>
      {Array.from({ length: n }, (_, i) => {
        const y = base - ry - i * h;
        return (
          <g key={i}>
            <path d={`M${cx - rx} ${y - h}V${y}A${rx} ${ry} 0 0 0 ${cx + rx} ${y}V${y - h}Z`} fill={PAL.yellowShade} />
            <path d={`M${cx + rx * 0.45} ${y + ry * 0.9}A${rx} ${ry} 0 0 0 ${cx + rx} ${y}V${y - h}H${cx + rx * 0.45}Z`} fill="#c48f00" opacity=".6" />
            <ellipse cx={cx} cy={y - h} rx={rx} ry={ry} fill={PAL.yellow} />
            {/* The edge between two coins, so the stack reads as coins, not as a tube */}
            {i > 0 && <path d={`M${cx - rx} ${y - h + 0.2}A${rx} ${ry} 0 0 0 ${cx + rx} ${y - h + 0.2}`} fill="none" stroke="#b07f00" strokeWidth="1.6" />}
          </g>
        );
      })}
    </g>
  );
}

export default {
  // "het bedrag": the amount (of money) — the payslip of "de loonstrook" with one amount line in the
  // yellow glow of "what is meant"; the glow runs on past the slip to a small stack of coins: that line is
  // this much money. A memory picture ('hook').
  'w.bedrag': () => (
    <g>
      <Payslip x={6} y={10} s={0.94} glow={1} glowTo={118} />
      <CoinStack cx={100} base={66} n={3} rx={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
