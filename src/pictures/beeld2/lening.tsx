import type { JSX, ReactNode } from 'react';
import { PAL, Shade, Shine, r1, type Pt } from '../kit';

/*
 * The money helpers of the debt and money-each-month words (portie 7, geld): the gold coin and the
 * month sheet of "per maand" (beeld2/permaand.tsx), the coin stack of "de belasting" (group34), kept
 * identical so the family looks the same, plus an envelope, a dashed coin (not paid: not there) and
 * the yellow glow of "what is meant". The other money words of this portion import them from here.
 */

export function EuroSign({ cx, cy, s, color, width }: { cx: number; cy: number; s: number; color: string; width?: number }) {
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

/** A gold euro coin seen from the front, centred on (cx, cy) (the coin of "de huur", group34). */
export function Coin({ cx, cy, r }: { cx: number; cy: number; r: number }) {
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

/** The coin that is not (yet) paid: the same coin as a dashed outline (the dashed outline of "not there"). */
export function DashedCoin({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return <circle cx={cx} cy={cy} r={r} fill="none" stroke={PAL.steel} strokeWidth={Math.max(2.2, r * 0.2)} strokeDasharray={`${r1(r * 0.5)} ${r1(r * 0.34)}`} />;
}

/** A stack of `n` coins seen from the side, bottom centred on (cx, base) (the stack of "de belasting", group34). */
export function CoinStack({ cx, base, n = 4, rx = 13 }: { cx: number; base: number; n?: number; rx?: number }) {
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
            {/* The edge between two coins, so the stack reads as coins, not as a tube */}
            {i > 0 && <path d={`M${cx - rx} ${y - h + 0.2}A${rx} ${ry} 0 0 0 ${cx + rx} ${y - h + 0.2}`} fill="none" stroke="#b07f00" strokeWidth="1.6" />}
          </g>
        );
      })}
    </g>
  );
}

/** A month sheet (as "de maand", group27): red top, two rings, 5 weeks of 7 days, from (x, y) (beeld2/permaand.tsx). */
export function MonthSheet({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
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

/**
 * An open envelope seen from the front (the envelope of "de stempas"): its body from (x, y) to
 * (x + w, y + h), the flap open above it; `children` sit inside, between the back and the front pocket.
 */
export function Envelope({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  const v = y + h * 0.5;
  return (
    <g strokeLinejoin="round">
      <path d={`M${x} ${y + 1}L${x + w / 2} ${r1(y - h * 0.5)}L${x + w} ${y + 1}Z`} fill={PAL.mist} stroke={PAL.mist} strokeWidth="3" />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.paperShade} />
      {children}
      <path d={`M${x} ${y}L${x + w / 2} ${r1(v)}L${x + w} ${y}V${y + h - 2}Q${x + w} ${y + h} ${x + w - 2} ${y + h}H${x + 2}Q${x} ${y + h} ${x} ${y + h - 2}Z`} fill={PAL.white} />
      <path d={`M${x + 1} ${y + 1}L${x + w / 2} ${r1(v)}L${x + w - 1} ${y + 1}`} fill="none" stroke={PAL.paperShade} strokeWidth="2.4" strokeLinecap="round" />
      <path d={`M${r1(x + w * 0.7)} ${y + h}H${x + w - 2}Q${x + w} ${y + h} ${x + w} ${y + h - 2}V${y + 2}L${r1(x + w * 0.7)} ${r1(y + h * 0.36)}Z`} fill={PAL.paperShade} opacity=".7" />
      <Shine d={`M${x + 5} ${r1(y + h * 0.3)}V${r1(y + h - 5)}`} opacity={0.5} width={3} />
    </g>
  );
}

/** The yellow glow of "what is meant" (groupAbstract, docs/tekenstijl.md "Abstracte woorden in families"). */
export const glow = (cx: number, cy: number, rx: number, ry: number) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={PAL.yellowLight} opacity=".85" />;

/** A curved arrow as kit's CurveArrow, with a dashed shaft: the way it still has to go (not there yet). */
export function DashArrow({ from, to, bend = 20, color = PAL.sky, width = 5, head = 11 }: { from: Pt; to: Pt; bend?: number; color?: string; width?: number; head?: number }) {
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2;
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const nx = (to[1] - from[1]) / len;
  const ny = -(to[0] - from[0]) / len;
  const c: Pt = [mx + nx * bend, my + ny * bend];
  const ang = Math.atan2(to[1] - c[1], to[0] - c[0]);
  const ux = Math.cos(ang);
  const uy = Math.sin(ang);
  const base: Pt = [to[0] - ux * head, to[1] - uy * head];
  const half = head * 0.85;
  const p = (q: Pt) => `${r1(q[0])} ${r1(q[1])}`;
  return (
    <g>
      <path d={`M${p(from)}Q${p(c)} ${p(base)}`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={`${r1(width * 1.2)} ${r1(width * 1.5)}`} />
      <polygon points={`${p(to)} ${p([base[0] - uy * half, base[1] + ux * half])} ${p([base[0] + uy * half, base[1] - ux * half])}`} fill={color} stroke={color} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

export default {
  // "de lening": the loan — a signed agreement (lines of text and a signature) with a stack of coins in
  // front of it, and a dashed arrow from the coins back the way they came: this money must go back
  // (dashed: it has not gone back yet). Neutral, no lender in the picture. A memory picture ('hook').
  'w.lening': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="rotate(4 74 56)">
        <rect x="46" y="18" width="58" height="76" rx="3" fill={PAL.paperShade} />
        <rect x="44" y="14" width="58" height="76" rx="3" fill={PAL.white} />
        <path d="M52 26H92M52 35H94M52 44H88M52 53H92" stroke={PAL.line} strokeWidth="2.6" />
        <path d="M64 78H96" stroke={PAL.mist} strokeWidth="2.4" />
        <path d="M66 74Q68 62 72 70Q75 78 79 66Q82 58 84 70Q86 76 92 68" fill="none" stroke={PAL.navy} strokeWidth="2.6" />
      </g>
      <CoinStack cx={36} base={106} n={5} rx={17} />
      <DashArrow from={[26, 50]} to={[14, 16]} bend={-14} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
