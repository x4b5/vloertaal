import type { JSX } from 'react';
import { PAL, Shade } from '../kit';

/** The calendar sheet of group27: white paper with a depth edge, a red top band and two rings. */
function Sheet({ y, h }: { y: number; h: number }) {
  return (
    <g>
      <rect x="8" y={y + 4} width="104" height={h} rx="9" fill={PAL.paperShade} />
      <rect x="8" y={y} width="104" height={h} rx="9" fill={PAL.white} />
      <path d={`M8 ${y + 9}A9 9 0 0 1 17 ${y}H103A9 9 0 0 1 112 ${y + 9}V${y + 12}H8Z`} fill={PAL.red} />
      <path d={`M80 ${y}H103A9 9 0 0 1 112 ${y + 9}V${y + 12}H80Z`} fill={PAL.redShade} opacity=".6" />
      <rect x="29" y={y - 6} width="6" height="13" rx="3" fill={PAL.slate} />
      <rect x="85" y={y - 6} width="6" height="13" rx="3" fill={PAL.slate} />
    </g>
  );
}

/** A small sun (group27): yellow disc with short rays. */
function Sun({ cx, cy, r = 5 }: { cx: number; cy: number; r?: number }) {
  const rays = Array.from({ length: 8 }, (_, k) => {
    const a = (k * Math.PI) / 4;
    const o = r * 1.4;
    const e = r * 1.85;
    return `M${(cx + Math.cos(a) * o).toFixed(1)} ${(cy + Math.sin(a) * o).toFixed(1)}L${(cx + Math.cos(a) * e).toFixed(1)} ${(cy + Math.sin(a) * e).toFixed(1)}`;
  });
  return (
    <g>
      <path d={rays.join('')} stroke={PAL.orange} strokeWidth={Math.max(1.8, r * 0.3)} strokeLinecap="round" />
      <Shade color={PAL.orange} opacity={0.45} at={[cx + r * 1.1, cy, r * 0.55, r * 1.3]}>
        <circle cx={cx} cy={cy} r={r} fill={PAL.yellow} />
      </Shade>
    </g>
  );
}

/** Twelve month columns across the sheet (x 14–106). */
const X0 = 14.4;
const STEP = 7.7;
const CW = 6.6;
const colX = (m: number) => X0 + m * STEP;
const BASE = 96;
const CRATE = 6.6;
/** Crates of harvest per month: none outside the season, a tall pile in the summer weeks. */
const PILE = [0, 0, 0, 0, 3, 6, 6, 4, 0, 0, 0, 0];

export default {
  // "het seizoen": the season (the weeks with a lot of work in the field) — a year on one
  // calendar sheet, twelve thin month columns side by side (no names or digits): most stay a low
  // empty strip, but a run of summer months is piled high with crates of strawberries, the sun
  // over them. A memory picture ('hook').
  'w.seizoen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Sheet y={16} h={88} />
      {PILE.map((n, m) =>
        n === 0 ? (
          <rect key={m} x={colX(m)} y={BASE - 6} width={CW} height="6" rx="1.4" fill={PAL.mist} />
        ) : (
          <g key={m}>
            {Array.from({ length: n }, (_, k) => {
              const y = BASE - (k + 1) * CRATE;
              return (
                <g key={k}>
                  <rect x={colX(m)} y={y} width={CW} height={CRATE} rx="1" fill={PAL.cardShade} />
                  <rect x={colX(m)} y={y} width={CW} height={CRATE - 1.6} rx="1" fill={PAL.card} />
                </g>
              );
            })}
            {/* The strawberries heaped on the top crate */}
            <circle cx={colX(m) + CW * 0.28} cy={BASE - n * CRATE - 1} r="2" fill={PAL.red} />
            <circle cx={colX(m) + CW * 0.72} cy={BASE - n * CRATE - 1} r="2" fill={PAL.red} />
          </g>
        ),
      )}
      <Sun cx={colX(5) + STEP / 2 + CW / 2 - 0.5} cy={41} r={4.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
