import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL, Shine } from '../kit';

/** A drinking glass, filled to `level` (0 to 1) (the Hoeveelheid family, ../groupAbstract.tsx). */
function Glass({ cx, base = 104, w = 44, h = 66, level }: { cx: number; base?: number; w?: number; h?: number; level: number }) {
  const a = w / 2;
  const b = w * 0.36;
  const top = base - h;
  const half = (f: number) => b + (a - b) * f;
  const cup = (f: number) => {
    const y = base - h * f;
    const x0 = half(f);
    return `M${cx - x0} ${y}H${cx + x0}L${cx + b} ${base - 4}Q${cx + b} ${base} ${cx + b - 4} ${base}H${cx - b + 4}Q${cx - b} ${base} ${cx - b} ${base - 4}Z`;
  };
  return (
    <g>
      <ellipse cx={cx} cy={base + 1} rx={a * 0.9} ry={4} fill={PAL.paperShade} />
      <path d={cup(1)} fill={PAL.ice} opacity=".55" />
      {level > 0 && <path d={cup(Math.min(level, 1))} fill={PAL.sky} />}
      <path d={cup(1)} fill="none" stroke={PAL.skyShade} strokeWidth="2.4" strokeLinejoin="round" />
      <Shine d={`M${cx - a * 0.62} ${top + h * 0.2}L${cx - b * 0.7} ${base - h * 0.18}`} width={3} opacity={0.75} />
    </g>
  );
}

export default {
  // "minder": less, fewer — the mirror of "meer" in the Hoeveelheid family: the same glass twice,
  // first well filled, then (after the orange arrow, now pointing down) with much less in it.
  // A memory picture ('hook').
  'w.minder': () => (
    <g>
      <Glass cx={30} base={106} w={38} h={60} level={0.8} />
      <Arrow from={[52, 60]} to={[68, 74]} color={PAL.orange} width={6} head={10} />
      <Glass cx={90} base={106} w={38} h={60} level={0.25} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
