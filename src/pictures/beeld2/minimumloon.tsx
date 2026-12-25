import type { JSX } from 'react';
import { PAL, Shine } from '../kit';
import { Clock } from '../kitMeer';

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
  // "het minimumloon": the minimum wage — the clock of "het uurloon" (one hour of work) and a stack of
  // coins standing on a thick floor bar: the pay for an hour never goes under this floor. A memory picture ('hook').
  'w.minimumloon': () => (
    <g>
      <Clock cx={36} cy={42} r={24} hour={1} minute={0} />
      <CoinStack cx={82} base={92} n={6} rx={18} />
      {/* The floor: a thick steel bar (light enough to read on the dark card too) */}
      <rect x="10" y="94" width="100" height="14" rx="3" fill={PAL.steelDark} />
      <rect x="10" y="91" width="100" height="14" rx="3" fill={PAL.steel} />
      <Shine d="M15 94.6H60" color={PAL.silver} width={2.4} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
