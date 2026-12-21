import type { JSX, ReactNode } from 'react';
import { Hand, PAL, Shade, Shine, SKIN } from '../kit';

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

/** A coin that is not there: only its dashed outline and a faint euro sign (dashed = not (yet) there, docs/tekenstijl.md). */
function NoCoin({ cx, cy, r, fill = 'none' }: { cx: number; cy: number; r: number; fill?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={PAL.steel} strokeWidth={Math.max(2, r * 0.2)} strokeDasharray={`${(r * 0.42).toFixed(1)} ${(r * 0.36).toFixed(1)}`} strokeLinecap="round" />
      <g opacity=".7"><EuroSign cx={cx} cy={cy} s={r * 0.44} color={PAL.steel} /></g>
    </g>
  );
}

export default {
  // "het tekort": the shortfall (money that is missing) — the payslip of "de loonstrook", and an open
  // hand with the coins in a row; the last coin is only a dashed outline: that money is missing. A memory picture ('hook').
  'w.tekort': () => (
    <g>
      <Payslip x={6} y={6} s={0.66} />
      <Hand pose="side" x={116} y={112} rotate={-78} scale={1.15} skin={SKIN.amina} sleeve={[PAL.blue, PAL.blueShade]} arm={30} />
      <Coin cx={66} cy={78} r={10} />
      <Coin cx={85} cy={80} r={10} />
      <NoCoin cx={104} cy={82} r={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
