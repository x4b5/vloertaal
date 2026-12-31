import type { JSX } from 'react';
import { CurveArrow, Tick } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Kettle } from '../stock/parts';

export default {
  // "de garantie": the guarantee — on the left the broken kettle of "defect" (light off, a crack) with
  // its receipt beside it, a round arrow over to the right, and there a new kettle with a green tick: it
  // must work, or you get it repaired or a new one. A memory picture ('hook').
  'w.garantie': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={52} ry={4} />
      <Kettle x={30} y={102} s={1} light={false} />
      <path d="M26 56L31 63L26 70L31 77L27 84" fill="none" stroke={PAL.slate} strokeWidth="2" />
      {/* The receipt: a white slip with a torn edge and lines */}
      <g transform="rotate(8 56 86)">
        <path d="M48 70H64V100L62 98L60 100L58 98L56 100L54 98L52 100L50 98L48 100Z" fill={PAL.paperShade} transform="translate(1.5 2)" />
        <path d="M48 70H64V100L62 98L60 100L58 98L56 100L54 98L52 100L50 98L48 100Z" fill={PAL.white} />
        <path d="M51 76H61M51 81H59M51 86H61M51 92H61" stroke={PAL.line} strokeWidth="1.6" />
      </g>
      <CurveArrow from={[30, 36]} to={[82, 32]} bend={16} color={PAL.sky} width={6} head={10} />
      <Kettle x={88} y={102} s={1} />
      <Tick x={102} y={40} r={11} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
