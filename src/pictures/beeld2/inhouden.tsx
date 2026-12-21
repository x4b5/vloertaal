import type { JSX, ReactNode } from 'react';
import { CurveArrow, Ground, PAL, Shade, Shine } from '../kit';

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
