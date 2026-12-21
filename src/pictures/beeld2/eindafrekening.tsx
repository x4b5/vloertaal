import type { JSX, ReactNode } from 'react';
import { PAL, Shade, Shine } from '../kit';

/** A month sheet (as "de maand", group27; the sheet of "per maand"): red top, two rings, 5 weeks of 7 days, from (x, y). */
function MonthSheet({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const cw = (w - 12) / 7;
  const ch = (h - 22) / 5;
  return (
    <g>
      <rect x={x} y={y + 4} width={w} height={h} rx="4" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="4" fill={PAL.white} />
      <path d={`M${x} ${y + 4}A4 4 0 0 1 ${x + 4} ${y}H${x + w - 4}A4 4 0 0 1 ${x + w} ${y + 4}V${y + 12}H${x}Z`} fill={PAL.red} />
      <path d={`M${x + w * 0.7} ${y}H${x + w - 4}A4 4 0 0 1 ${x + w} ${y + 4}V${y + 12}H${x + w * 0.7}Z`} fill={PAL.redShade} opacity=".6" />
      <rect x={x + w * 0.24} y={y - 6} width="5" height="12" rx="1.5" fill={PAL.slate} />
      <rect x={x + w * 0.76 - 5} y={y - 6} width="5" height="12" rx="1.5" fill={PAL.slate} />
      {Array.from({ length: 35 }, (_, i) => (
        <rect key={i} x={x + 6 + (i % 7) * cw + 1} y={y + 17 + Math.floor(i / 7) * ch} width={cw - 2} height={ch - 2.4} rx="0.8" fill={PAL.mist} />
      ))}
    </g>
  );
}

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

/** A gold euro coin seen from the front, centred on (cx, cy) (the coin of "de huur", group34). */
function Coin({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.14} r={r} fill={PAL.yellowShade} />
      <Shade color={PAL.yellowShade} opacity={0.8} at={[cx + r * 1.15, cy, r * 0.5, r * 1.3]}>
        <circle cx={cx} cy={cy} r={r} fill={PAL.yellow} />
      </Shade>
      <EuroSign cx={cx} cy={cy} s={r * 0.44} color={PAL.yellowShade} />
      <Shine d={`M${r1(cx - r * 0.62)} ${r1(cy - r * 0.18)}A${r * 0.66} ${r * 0.66} 0 0 1 ${r1(cx - r * 0.18)} ${r1(cy - r * 0.62)}`} color={PAL.yellowShine} width={Math.max(2.4, r * 0.14)} opacity={0.9} />
    </g>
  );
}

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
