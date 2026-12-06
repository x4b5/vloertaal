import type { JSX } from 'react';
import { CurveArrow, Hand, Move, PAL, SKIN } from '../kit';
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
      <Bust who="bram" x={27} y={114} scale={0.7} expr="pleased" />
      <Bust who="jada" x={93} y={114} scale={0.7} expr="pleased" flip />
      <CurveArrow from={[40, 14]} to={[80, 14]} bend={-12} color={PAL.sky} width={5.4} head={10} />
      {/* The hands: his gives, hers takes */}
      <Hand pose="side" x={34} y={102} rotate={90} mirror scale={0.46} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={18} />
      <Hand pose="side" x={86} y={102} rotate={-90} scale={0.46} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={18} />
      <Move kind="slow" dx={-10} once>
        {vest(60, 91)}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
