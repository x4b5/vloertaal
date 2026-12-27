import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Hand, Move, PAL, SKIN } from '../kit';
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
      {/* Both arms from the shoulders with the elbows down: his hand gives, hers takes, the fingers behind the vest
          and the thumbs over its edge (27 December 2026) */}
      <Bust who="bram" x={21} y={120} scale={0.66} expr="pleased" reach={[{ side: 'r', pose: 'vel', x: 50, y: 100, rotate: 6, scale: 0.46, elbow: [48, 119] }]} />
      <Bust who="jada" x={99} y={120} scale={0.66} expr="pleased" flip reach={[{ side: 'l', pose: 'vel', mirror: true, x: 70, y: 100, rotate: -6, scale: 0.46, elbow: [72, 119], keep: true, hold: (
        <Move kind="slow" dx={-10} once>
          {vest(60, 80)}
        </Move>
      ) }]} />
      <Hand pose="velduim" x={50} y={100} rotate={6} scale={0.51} skin={SKIN.bram} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
