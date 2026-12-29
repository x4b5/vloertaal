import { pakt } from '../mens/meet';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { Blazer } from '../echt/snijden';
import { PAL, r1 } from '../kit';
import { Film } from '../film';

/** A leaf from its stalk at (x, y), `len` long, pointing `deg` degrees (0 = right), with its midrib. */
const leaf = (x: number, y: number, len: number, deg: number, c: string, rib: string) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${deg})`}>
    <path d={`M0 0Q${len * 0.45} ${-len * 0.38} ${len} 0Q${len * 0.45} ${len * 0.38} 0 0Z`} fill={c} />
    <path d={`M2 0H${len * 0.8}`} stroke={rib} strokeWidth="1.4" />
  </g>
);

/** His hand over the handle of the blower: we see its back. */
const BLAAS = pakt('bram', 'rug', [25, -49], 180);

export default {
  // "de bladblazer": the leaf blower — a hand holds an orange motor body by its dark handle, a long dark blow tube
  // down to the left, and autumn leaves flying out of its end with lines of air.
  // On the intro card the leaves are blown out of the tube (three rounds: the machine at work).
  'w.bladblazer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="60" cy="105" rx="48" ry="3.4" fill="#000" opacity=".14" />
      <g transform="translate(17.500 51.500) scale(.52)">{Blazer()}</g>
      <Figure who="bram" x={84} y={106} s={0.95} step={0.4} left expr="neutral" gaze={[1, 0.8]} hand={false} near={[[15, -58], BLAAS.pols]}>{BLAAS.hand}</Figure>
      {/* The air and the leaves blown out of the tube */}
      <Film ms={3800} draw={(t) => (
        <>
          <path d="M27 94L16 91M28 101L15 104" stroke={PAL.ice} strokeWidth="3.4" strokeDasharray={t < 1 ? '6 5' : undefined} strokeDashoffset={r1(-99 * t)} />
          {/* Each leaf is blown up out of the mouth of the tube (33, 99), tumbling, twice */}
          {([[12, 70, 16, -150, PAL.orange, PAL.orangeShade], [14, 97, 15, 160, PAL.yellow, PAL.yellowShade], [26, 58, 14, -120, PAL.clay, PAL.clayShade]] as const).map(([x, y, l, h, a, b], i) => {
            const q = t >= 1 ? 1 : (t * 2 + [0, 0.34, 0.6][i]) % 1;
            const ver = t > 0.5 + (1 - [0, 0.34, 0.6][i]) / 2 - 0.001 && i ? 1 : q;
            const u = 1 - (1 - ver) ** 1.7;
            return <g key={x} opacity={ver < 0.06 ? 0 : 1} transform={`translate(${r1((33 - x) * (1 - u))} ${r1((97 - y) * (1 - u * u))}) rotate(${r1(-200 * (1 - u))} ${x} ${y})`}>{leaf(x, y, l, h, a, b)}</g>;
          })}
        </>
      )} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
