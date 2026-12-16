import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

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

/** A month sheet (as "de maand", group27): red top, two rings, 5 weeks of 7 days, from (x, y). */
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

export default {
  // "per maand": per month — two month sheets, one behind the other, and on each, at the same place, one gold coin:
  // every month you pay this once (the premium of the health insurance).
  'w.permaand': () => (
    <g>
      <MonthSheet x={34} y={12} w={74} h={60} />
      <Coin cx={96} cy={33} r={12.5} />
      <MonthSheet x={10} y={44} w={74} h={60} />
      <Coin cx={72} cy={65} r={12.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
