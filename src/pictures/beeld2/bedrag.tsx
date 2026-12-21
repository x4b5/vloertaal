import type { JSX, ReactNode } from 'react';
import { PAL, Shade } from '../kit';

const r1 = (n: number) => Math.round(n * 10) / 10;

function EuroSign({ cx, cy, s, color, width }: { cx: number; cy: number; s: number; color: string; width?: number }) {
  const w = width ?? Math.max(2.4, s * 0.32);
  const ox = cx + s * 0.2;
  const a = (55 * Math.PI) / 180;
  const sx = r1(ox + Math.cos(a) * s);
  const sy = Math.sin(a) * s;
  return (
    <path
      d={`M${sx} ${r1(cy - sy)}A${s} ${s} 0 1 0 ${sx} ${r1(cy + sy)}M${r1(ox - s * 1.35)} ${r1(cy - s * 0.24)}H${r1(ox + s * 0.15)}M${r1(ox - s * 1.35)} ${r1(cy + s * 0.24)}H${r1(ox + s * 0.05)}`}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
    />
  );
}

/**
 * The payslip of "de loonstrook" (group10), drawn the same, placed with its top left at (x, y) and
 * scaled by `s` (64 x 94 at s 1). `glow`: the yellow glow of "what is meant" behind one amount line
 * (0-3), `glowTo` its right end in the slip's own units (past the slip's edge to reach a thing beside it).
 * `under` is drawn on the paper before the lines, `children` over everything, both in the slip's own units (x 28-92, y 10-104).
 */
function Payslip({ x, y, s = 1, glow, glowTo = 88, under, children }: { x: number; y: number; s?: number; glow?: number; glowTo?: number; under?: ReactNode; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-28 -10)`}>
      <rect x={28} y={14} width={64} height={94} rx="5" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[96, 57, 12, 94]}>
        <rect x={28} y={10} width={64} height={94} rx="5" fill={PAL.paper} />
      </Shade>
      {glow !== undefined && <rect x={31} y={46 + glow * 10 - 6} width={glowTo - 31} height={12} rx="6" fill={PAL.yellowLight} opacity=".85" />}
      {under}
      <circle cx="44" cy="27" r="9" fill={PAL.yellow} />
      <EuroSign cx={44} cy={27} s={4.2} color={PAL.yellowShade} />
      <path d="M60 23h24M60 31h16" stroke={PAL.navy} strokeWidth={3.4} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path d={`M36 ${46 + i * 10}H${[54, 50, 56, 48][i]}`} stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
          <path d={`M${[70, 74, 68, 72][i]} ${46 + i * 10}H84`} stroke={PAL.steel} strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <rect x="34" y="84" width="52" height="12" rx="4" fill={PAL.lime} />
      <path d="M40 90H52M68 90H82" stroke={PAL.okShade} strokeWidth="3.4" strokeLinecap="round" />
      {children}
    </g>
  );
}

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
