import { Munt } from '../echt/vast';
import type { JSX } from 'react';
import { Sparkle, Ground, PAL, Shade } from '../kit';

/** A stack of `n` coins seen from the side, bottom centred on (cx, base). */
function CoinStack({ cx, base, n = 4, rx = 13 }: { cx: number; base: number; n?: number; rx?: number }) {
  const ry = rx * 0.38;
  const h = 7;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const y = base - ry - i * h;
        return (
          <g key={i}>
            <path d={`M${cx - rx} ${y - h}V${y}A${rx} ${ry} 0 0 0 ${cx + rx} ${y}V${y - h}Z`} fill={PAL.yellowShade} />
            <path d={`M${cx + rx * 0.45} ${y + ry * 0.9}A${rx} ${ry} 0 0 0 ${cx + rx} ${y}V${y - h}H${cx + rx * 0.45}Z`} fill="#c48f00" opacity=".6" />
            <ellipse cx={cx} cy={y - h} rx={rx} ry={ry} fill={PAL.yellow} />
            {i > 0 && <path d={`M${cx - rx} ${y - h + 0.2}A${rx} ${ry} 0 0 0 ${cx + rx} ${y - h + 0.2}`} fill="none" stroke="#b07f00" strokeWidth="1.6" />}
          </g>
        );
      })}
    </g>
  );
}

export default {
  // "het brutoloon": the gross pay (your pay before tax and deductions) — the payslip with its top
  // amount marked, and next to it the whole tall stack of coins, nothing taken off yet (a sparkle).
  'w.brutoloon': () => (
    <g strokeLinejoin="round">
      <Ground cx={78} cy={106} rx={30} ry={4} />
      {/* The payslip */}
      <rect x="10" y="16" width="56" height="86" rx="5" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[70, 56, 12, 86]}>
        <rect x="10" y="12" width="56" height="86" rx="5" fill={PAL.paper} />
      </Shade>
      <Munt cx={24} cy={27} r={8} />
      <path d="M36 24H56M36 31H50" stroke={PAL.navy} strokeWidth="3" strokeLinecap="round" />
      {/* The gross amount, marked: the top row, the biggest */}
      <rect x="14" y="42" width="48" height="14" rx="4" fill={PAL.yellowLight} />
      <path d="M19 49H30M40 49H57" stroke={PAL.yellowShade} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M18 66H34M46 66H58M18 76H30M46 76H58M18 86H36M46 86H58" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
      {/* The whole stack */}
      <CoinStack cx={80} base={106} n={11} rx={20} />
      <Sparkle x={104} y={18} r={8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
