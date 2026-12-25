import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Move, PAL } from '../kit';
import { Bust } from '../bust';

/** A folded hi-vis vest: orange, two silver bands, the V of its neck. */
const vest = (x: number, y: number) => (
  <g>
    <rect x={x - 13} y={y - 8} width="26" height="16" rx="2" fill={PAL.orangeShade} transform="translate(0 1.6)" />
    <rect x={x - 13} y={y - 8} width="26" height="16" rx="2" fill={PAL.orange} />
    <path d={`M${x - 5} ${y - 8}L${x} ${y - 2}L${x + 5} ${y - 8}Z`} fill={PAL.orangeShade} />
    <path d={`M${x - 13} ${y + 1}H${x + 13}M${x - 13} ${y + 5}H${x + 13}`} stroke={PAL.mist} strokeWidth="2" />
  </g>
);

export default {
  // "de aflosser": the relief (the one who takes over the work) — Bram, at the end of his shift, hands his
  // folded hi-vis vest to Jada, who takes over from him: her hand is held out under it; an arrow goes from
  // him to her. On the intro card the vest goes over to her, once and slowly.
  'w.aflosser': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <CurveArrow from={[40, 14]} to={[80, 14]} bend={-12} color={PAL.sky} width={5.4} head={10} />
      {/* The hands, palm up, their arms from the shoulders, the elbows down (6 December 2026): his
          gives, hers takes; the vest lies on them */}
      <Bust who="bram" x={22} y={120} scale={0.68} expr="pleased" reach={[{ side: 'r', pose: 'side', x: 48, y: 104, rotate: 74, mirror: true, scale: 0.46, elbow: [42, 117] }]} />
      <Bust who="jada" x={98} y={120} scale={0.68} expr="pleased" flip reach={[{ side: 'l', pose: 'side', x: 74, y: 105, rotate: -74, scale: 0.46, elbow: [79, 118], over: (
        <Move kind="slow" dx={-10} once>
          {vest(60, 91)}
        </Move>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
