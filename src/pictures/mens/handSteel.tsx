import type { ReactNode } from 'react';
import { r1, type Pt } from '../kit';
import { toward } from '../licht';
import steel from './handSteel.json';

/**
 * The grip `steel` of ./handen.json (the thumb flat on the handle, the fingers round it from below) for a figure in
 * a picture of the first screen, which cannot wait for all the grips (tests/handSteel.test.ts: the two are the same).
 * As `pakt` (./meet.tsx): the point `bij` of a handle at the angle `h` lies in the hand, `hs` is its size. Gives the
 * wrist, where the figure's arm ends without a hand, and the hand itself, to draw after what it holds.
 */
export function steelHand(bij: Pt, h: number, hs: number, [s, d]: [string, string]): { pols: Pt; hand: ReactNode } {
  const [p, q, r] = steel.ding;
  const a = ((h - r) * Math.PI) / 180, c = Math.cos(a), z = Math.sin(a);
  const pols: Pt = [r1(bij[0] - (p * c - q * z) * hs), r1(bij[1] - (p * z + q * c) * hs)];
  return {
    pols,
    hand: (
      <g className="echt" transform={`translate(${pols[0]} ${pols[1]}) rotate(${r1(h - r)}) scale(${hs.toFixed(3)})`}>
        <path d={steel.vorm} fill={s} />
        <path d={steel.licht} fill={toward(s, [255, 246, 230], 0.3)} />
        <path d={steel.sch1} fill={d} opacity=".6" />
        <path d={steel.sch2} fill={toward(d, [60, 20, 10], 0.3)} opacity=".55" />
        <path d={steel.lijn} fill={toward(d, [50, 16, 8], 0.5)} opacity=".7" />
      </g>
    ),
  };
}
