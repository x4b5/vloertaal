import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** The five wheel bolts on the rim, round the hub at (CX, CY). */
const CX = 54;
const CY = 62;
const BOLTS = [0, 72, 144, 216, 288].map((a) => {
  const r = ((a - 90) * Math.PI) / 180;
  return [CX + 15 * Math.cos(r), CY + 15 * Math.sin(r)] as const;
});

/** A hex bolt head seen end on. */
const hex = (x: number, y: number, r: number) => {
  const p = [0, 60, 120, 180, 240, 300].map((a) => `${x + r * Math.cos((a * Math.PI) / 180)} ${y + r * Math.sin((a * Math.PI) / 180)}`);
  return <path d={`M${p.join('L')}Z`} fill={PAL.paper} stroke={PAL.steelDark} strokeWidth="1.4" />;
};

export default {
  // "de wielbout": the wheel bolt — a car wheel from the front: the tyre, the steel rim and on it, round the
  // hub, the five shiny wheel bolts; the cross wrench sits on the top right bolt, about to turn it.
  'w.wielbout': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={54} cy={106} rx={40} ry={4} />
      <circle cx={CX} cy={CY} r="44" fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      <circle cx={CX} cy={CY} r="31" fill={PAL.steel} />
      <circle cx={CX} cy={CY} r="26" fill={PAL.mist} />
      <circle cx={CX} cy={CY} r="7" fill={PAL.steelDark} />
      {BOLTS.map(([x, y], i) => <g key={i}>{hex(x, y, 6.4)}</g>)}
      <Shine d="M30 40Q38 30 50 27" width={3} opacity={0.7} />
      {/* The cross wrench on the top right bolt */}
      <g transform={`translate(${BOLTS[1][0]} ${BOLTS[1][1]}) rotate(-30)`}>
        <path d="M0 0L52 0M0 0L-6 0M0 0L0 -40M0 0L0 22" stroke={PAL.steelDark} strokeWidth="7.5" />
        <path d="M0 0L52 0M0 0L0 -40M0 0L0 22" stroke={PAL.steel} strokeWidth="4.5" />
        <circle r="7" fill={PAL.slate} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
