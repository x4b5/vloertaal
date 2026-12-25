import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, PAL } from '../kit';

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
  // "de loonsverhoging": the pay rise — two stacks of coins, the second one taller, and a green arrow up
  // from the first to the second: the pay goes up. A memory picture ('hook').
  'w.loonsverhoging': () => (
    <g>
      <Ground cx={60} cy={106} rx={50} ry={4} />
      <CoinStack cx={32} base={106} n={4} rx={19} />
      <CoinStack cx={86} base={106} n={10} rx={19} />
      <CurveArrow from={[26, 60]} to={[62, 24]} bend={14} color={PAL.green} width={6} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
