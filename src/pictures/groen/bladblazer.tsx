import type { JSX } from 'react';
import { Blazer } from '../echt/snijden';
import { Move, PAL, Hand, SKIN } from '../kit';

/** A leaf from its stalk at (x, y), `len` long, pointing `deg` degrees (0 = right), with its midrib. */
const leaf = (x: number, y: number, len: number, deg: number, c: string, rib: string) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${deg})`}>
    <path d={`M0 0Q${len * 0.45} ${-len * 0.38} ${len} 0Q${len * 0.45} ${len * 0.38} 0 0Z`} fill={c} />
    <path d={`M2 0H${len * 0.8}`} stroke={rib} strokeWidth="1.4" />
  </g>
);

export default {
  // "de bladblazer": the leaf blower — a hand holds an orange motor body by its dark handle, a long dark blow tube
  // down to the left, and autumn leaves flying out of its end with lines of air.
  // On the intro card the leaves are blown out of the tube (three rounds: the machine at work).
  'w.bladblazer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="60" cy="105" rx="48" ry="3.4" fill="#000" opacity=".14" />
      <g transform="translate(4 20) scale(.84)">{Blazer()}</g>
      <Hand pose="stang" x={77} y={29.500} rotate={176} scale={0.6} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={60} />
      {/* The air and the leaves blown out of the tube */}
      <path d="M26 86L14 94M30 94L20 102" stroke={PAL.ice} strokeWidth="3.4" />
      {/* Each leaf flies out from the mouth of the tube (36, 85) to where it is */}
      <Move kind="from" dx={24} dy={15}>{leaf(12, 70, 16, -150, PAL.orange, PAL.orangeShade)}</Move>
      <Move kind="from" dx={22} dy={-15}>{leaf(14, 100, 15, 160, PAL.yellow, PAL.yellowShade)}</Move>
      <Move kind="from" dx={10} dy={27}>{leaf(26, 58, 14, -120, PAL.clay, PAL.clayShade)}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
