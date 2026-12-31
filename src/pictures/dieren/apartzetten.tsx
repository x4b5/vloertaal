import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Hond } from '../echt/dieren';

/** The back of a pen, from x0 to x1, behind the animals: a galvanised steel gate (two rails between
 *  two posts), its feet on y 104. Grey, so it stays apart from the brown dogs in front of it. */
const pen = (x0: number, x1: number) => (
  <g>
    <path d={`M${x0} 66H${x1}M${x0} 82H${x1}`} stroke={PAL.steel} strokeWidth="3.6" />
    <path d={`M${x0} 62V104M${x1} 62V104`} stroke={PAL.steelDark} strokeWidth="4.4" />
  </g>
);

export default {
  // "apart zetten": to put apart — two dogs together in a pen on the left (the steel gate behind
  // them); one dog on its own in a pen of its own on the right; a bold blue arrow curves over from the
  // pair to it.
  'w.apartzetten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={36} cy={104} rx={30} ry={3.4} />
      <Ground cx={95} cy={104} rx={18} ry={3.4} />
      {pen(6, 66)}
      {pen(78, 112)}
      <Hond x={25} y={98.6} s={0.36} jas="#80522a" />
      <Hond x={45} y={104} s={0.38} />
      <Hond x={93} y={104} s={0.4} />
      <CurveArrow from={[30, 44]} to={[90, 50]} bend={18} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
