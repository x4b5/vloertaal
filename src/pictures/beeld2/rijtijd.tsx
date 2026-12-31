import type { JSX } from 'react';
import { PAL, Shine, r1 } from '../kit';
import { Clock } from '../kitMeer';

/** A thick arc on a clock face from hour `a` to hour `b` (clockwise), centred on (cx, cy), radius r. */
function arc(cx: number, cy: number, r: number, a: number, b: number): string {
  const at = (h: number) => {
    const t = ((h * 30 - 90) * Math.PI) / 180;
    return `${r1(cx + Math.cos(t) * r)} ${r1(cy + Math.sin(t) * r)}`;
  };
  const span = (((b - a) % 12) + 12) % 12;
  return `M${at(a)}A${r} ${r} 0 ${span > 6 ? 1 : 0} 1 ${at(b)}`;
}

/** A steering wheel seen from the driver's seat: a thick dark rim, three spokes and a hub. */
function SteeringWheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx + 1.5} cy={cy + 2.5} r={r} fill="none" stroke={PAL.slateDark} strokeWidth={r * 0.26} />
      <path d={`M${cx - r} ${cy}L${cx} ${cy + r * 0.12}L${cx + r} ${cy}M${cx} ${cy + r * 0.12}V${cy + r}`} fill="none" stroke={PAL.slate} strokeWidth={r * 0.22} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={PAL.slate} strokeWidth={r * 0.26} />
      <circle cx={cx} cy={cy + r * 0.08} r={r * 0.34} fill={PAL.slateDark} />
      <circle cx={cx} cy={cy + r * 0.04} r={r * 0.3} fill={PAL.slate} />
      <Shine d={`M${r1(cx - r * 0.82)} ${r1(cy - r * 0.5)}A${r} ${r} 0 0 1 ${r1(cx - r * 0.3)} ${r1(cy - r * 0.95)}`} width={2.6} opacity={0.35} />
    </g>
  );
}

export default {
  // "de rijtijd": the driving time (the hours you may drive) — a big clock with a thick green band
  // along its edge from eight to twelve (the hours you may drive: the green of "mogen"), and a lorry's steering wheel in front
  // of it. Not the black box of "de tachograaf", not the alarm clock and bed of "de rusttijd", not
  // the orange slice of "de uren". A memory picture ('hook').
  'w.rijtijd': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Clock cx={72} cy={46} r={36} hour={10} minute={0}
        face={<path d={arc(72, 46, 25.5, 8, 12)} fill="none" stroke={PAL.green} strokeWidth="9" strokeLinecap="butt" />} />
      <SteeringWheel cx={36} cy={82} r={23} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
