/**
 * The part of the picture kit that only the word pictures use: boxes, bubbles, arrows, clocks, marks. Apart from
 * ./kit, which the app needs at the start (the figures), so the start stays small.
 */
import type { ReactNode } from 'react';
import { PAL, Shine, pts, r1, type Pt } from './kit';

/** The shadow of a thing on the ground (`d` its footprint), soft at its edge: dark under the thing, gone a little further out. */
export function Slag({ d }: { d: string }) {
  return (
    <g fill="#1c2a33" stroke="#1c2a33" strokeLinejoin="round">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((w) => (
        <path key={w} d={d} strokeWidth={w} opacity="0.03" />
      ))}
    </g>
  );
}

/** Three "talking" dots for inside a bubble, centred on (cx, cy). */
export function Dots({ cx = 49, cy = 37, color = PAL.line, gap = 13, r = 4.5 }: { cx?: number; cy?: number; color?: string; gap?: number; r?: number }) {
  return (
    <g fill={color}>
      <circle cx={cx - gap} cy={cy} r={r} />
      <circle cx={cx} cy={cy} r={r} />
      <circle cx={cx + gap} cy={cy} r={r} />
    </g>
  );
}

/** A chunky straight arrow from `from` to `to` (the point of the head). */
export function Arrow({ from, to, color = PAL.sky, width = 9, head = 14 }: { from: Pt; to: Pt; color?: string; width?: number; head?: number }) {
  const ang = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const ux = Math.cos(ang);
  const uy = Math.sin(ang);
  const base: Pt = [to[0] - ux * head, to[1] - uy * head];
  const half = head * 0.85;
  const l: Pt = [base[0] - uy * half, base[1] + ux * half];
  const r: Pt = [base[0] + uy * half, base[1] - ux * half];
  return (
    <g>
      <path d={`M${r1(from[0])} ${r1(from[1])}L${r1(base[0] + ux * 2)} ${r1(base[1] + uy * 2)}`} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={pts([to, l, r])} fill={color} stroke={color} strokeWidth="4" strokeLinejoin="round" />
    </g>
  );
}

/** A curved arrow: a quadratic curve bent `bend` units to the left of the travel direction. */
export function CurveArrow({ from, to, bend = 20, color = PAL.sky, width = 8, head = 13 }: {
  from: Pt; to: Pt; bend?: number; color?: string; width?: number; head?: number;
}) {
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
  return (
    <g>
      <path d={`M${r1(from[0])} ${r1(from[1])}Q${r1(c[0])} ${r1(c[1])} ${r1(base[0] + ux * 2)} ${r1(base[1] + uy * 2)}`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon
        points={pts([to, [base[0] - uy * half, base[1] + ux * half], [base[0] + uy * half, base[1] - ux * half]])}
        fill={color}
        stroke={color}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** A wall-calendar page: red header with rings, a grid of days, one day ringed. */
export function Calendar({ x = 24, y = 22, w = 72, h = 76, mark = 9, header = PAL.red, headerShade = PAL.redShade }: {
  x?: number; y?: number; w?: number; h?: number;
  /** Which cell (0-11) is marked; -1 for none. */
  mark?: number;
  header?: string; headerShade?: string;
}) {
  const cw = (w - 16) / 4;
  const ch = (h - 30) / 3;
  return (
    <g>
      <rect x={x} y={y + 4} width={w} height={h} rx="2" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
      <path d={`M${x} ${y + 2}A2 2 0 0 1 ${x + 2} ${y}H${x + w - 2}A2 2 0 0 1 ${x + w} ${y + 2}V${y + 20}H${x}Z`} fill={header} />
      <path d={`M${x + w * 0.7} ${y}H${x + w - 2}A2 2 0 0 1 ${x + w} ${y + 2}V${y + 20}H${x + w * 0.7}Z`} fill={headerShade} opacity=".6" />
      {/* The two rings it hangs by */}
      <rect x={x + w * 0.26} y={y - 6} width="5" height="13" rx="1.5" fill={PAL.slate} />
      <rect x={x + w * 0.74 - 5} y={y - 6} width="5" height="13" rx="1.5" fill={PAL.slate} />
      {Array.from({ length: 12 }, (_, i) => {
        const cx = x + 8 + (i % 4) * cw + cw / 2;
        const cy = y + 26 + Math.floor(i / 4) * ch + ch / 2;
        return i === mark ? (
          <circle key={i} cx={cx} cy={cy} r={Math.min(cw, ch) * 0.46} fill={header} />
        ) : (
          <rect key={i} x={cx - cw * 0.28} y={cy - ch * 0.22} width={cw * 0.56} height={ch * 0.44} rx="1" fill={PAL.mist} />
        );
      })}
    </g>
  );
}

export function Tick({ x = 60, y = 60, r = 30, color = PAL.blue, shade = PAL.blueShade }: { x?: number; y?: number; r?: number; color?: string; shade?: string }) {
  return (
    <g>
      <circle cx={x} cy={y + r * 0.1} r={r} fill={shade} />
      <circle cx={x} cy={y} r={r} fill={color} />
      <path d={`M${x - r * 0.42} ${y + r * 0.02}L${x - r * 0.1} ${y + r * 0.34}L${x + r * 0.46} ${y - r * 0.3}`} fill="none" stroke={PAL.white} strokeWidth={r * 0.24} strokeLinecap="round" strokeLinejoin="round" />
      <Shine d={`M${x - r * 0.66} ${y - r * 0.32}A${r * 0.74} ${r * 0.74} 0 0 1 ${x - r * 0.28} ${y - r * 0.68}`} width={r * 0.12} opacity={0.45} />
    </g>
  );
}

export function Cross({ x = 60, y = 60, r = 30, color = PAL.slate, shade = PAL.slateDark }: { x?: number; y?: number; r?: number; color?: string; shade?: string }) {
  const k = r * 0.34;
  return (
    <g>
      <circle cx={x} cy={y + r * 0.1} r={r} fill={shade} />
      <circle cx={x} cy={y} r={r} fill={color} />
      <path d={`M${x - k} ${y - k}L${x + k} ${y + k}M${x + k} ${y - k}L${x - k} ${y + k}`} stroke={PAL.white} strokeWidth={r * 0.24} strokeLinecap="round" />
      <Shine d={`M${x - r * 0.66} ${y - r * 0.32}A${r * 0.74} ${r * 0.74} 0 0 1 ${x - r * 0.28} ${y - r * 0.68}`} width={r * 0.12} opacity={0.45} />
    </g>
  );
}

/** An exclamation mark drawn as a shape, centred on (x, y), `size` tall. */
export function ExclaimMark({ x = 60, y = 60, size = 40, color = PAL.red }: { x?: number; y?: number; size?: number; color?: string }) {
  const s = size / 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -17V4" stroke={color} strokeWidth="8" strokeLinecap="round" />
      <circle cx="0" cy="15" r="4.6" fill={color} />
    </g>
  );
}

/** A wall-calendar page with a 4 x 3 grid of days; `cell(i, cx, cy, r)` may draw a cell itself.
 *  The one of "morgen", "vandaag" and "tot morgen": the same calendar wherever a day is meant. */
export function CalPage({ x = 14, y = 22, w = 92, h = 80, cell }: {
  x?: number; y?: number; w?: number; h?: number;
  cell?: (i: number, cx: number, cy: number, r: number) => ReactNode | null;
}) {
  const cw = (w - 14) / 4;
  const ch = (h - 32) / 3;
  const r = Math.min(cw, ch) * 0.5;
  return (
    <g>
      <rect x={x} y={y + 5} width={w} height={h} rx="10" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="10" fill={PAL.white} />
      <path d={`M${x} ${y + 10}A10 10 0 0 1 ${x + 10} ${y}H${x + w - 10}A10 10 0 0 1 ${x + w} ${y + 10}V${y + 22}H${x}Z`} fill={PAL.red} />
      <path d={`M${x + w * 0.7} ${y}H${x + w - 10}A10 10 0 0 1 ${x + w} ${y + 10}V${y + 22}H${x + w * 0.7}Z`} fill={PAL.redShade} opacity=".6" />
      <rect x={x + w * 0.24} y={y - 7} width="7" height="15" rx="3.5" fill={PAL.slate} />
      <rect x={x + w * 0.76 - 7} y={y - 7} width="7" height="15" rx="3.5" fill={PAL.slate} />
      {Array.from({ length: 12 }, (_, i) => {
        const cx = x + 7 + (i % 4) * cw + cw / 2;
        const cy = y + 27 + Math.floor(i / 4) * ch + ch / 2;
        const own = cell?.(i, cx, cy, r);
        return own ? <g key={i}>{own}</g> : <rect key={i} x={cx - cw * 0.3} y={cy - ch * 0.24} width={cw * 0.6} height={ch * 0.48} rx="2.5" fill={PAL.mist} />;
      })}
    </g>
  );
}

