import { SKIN } from '../kit';
import { leuning, mokBlauw, mokRood, Mouwarm, tafelvlak } from '../echt/aantafel';
import { hanglamp } from '../echt/werktuig';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "gezellig": cosy, nice together — Jada and Bram sit close together at the break table under a warm
  // lamp, a mug of coffee each and a plate of biscuits between them, and laugh together.
  'w.gezellig': () => (
    <g>
      {/* The lamp over the table and its warm glow */}
      {hanglamp()}
      <g transform="translate(32 62) scale(0.84)">{leuning()}</g>
      <g transform="translate(88 62) scale(0.84)">{leuning()}</g>
      <Bust who="jada" x={32} y={98} scale={0.54} expr="joy" squint tilt={8} bold />
      <Bust who="bram" bare trui={[PAL.blue, PAL.blueShade]} x={88} y={98} scale={0.54} expr="joy" squint tilt={-8} flip bold />
      {tafelvlak()}
      <g transform="translate(32 109) scale(0.86)">{mokBlauw()}</g>
      <Mouwarm from={[16, 84]} elbow={[7, 99]} to={[18, 105]} w={10.5} pose="side" rotate={78} scale={0.33} mirror skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} />
      <Mouwarm from={[48, 84]} elbow={[54, 97]} to={[46, 105]} w={10.5} pose="side" rotate={-78} scale={0.33} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} />
      <g transform="translate(88 109) scale(0.86)">{mokRood()}</g>
      <Mouwarm from={[72, 84]} elbow={[66, 97]} to={[74, 105]} w={10.5} pose="side" rotate={78} scale={0.33} mirror skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
      <Mouwarm from={[104, 84]} elbow={[113, 99]} to={[102, 105]} w={10.5} pose="side" rotate={-78} scale={0.33} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
      {/* The plate of biscuits */}
      <g transform="translate(0 16.500)">
      <ellipse cx="60" cy="95" rx="11" ry="3.6" fill={PAL.steel} />
      <ellipse cx="60" cy="94" rx="11" ry="3.6" fill={PAL.white} />
      <ellipse cx="56" cy="92.500" rx="5" ry="2.2" fill={PAL.cardShade} /><ellipse cx="56" cy="91.700" rx="5" ry="2.2" fill={PAL.card} />
      <ellipse cx="64" cy="92.500" rx="5" ry="2.2" fill={PAL.cardShade} /><ellipse cx="64" cy="91.700" rx="5" ry="2.2" fill={PAL.card} />
      <ellipse cx="60" cy="90" rx="5" ry="2.2" fill={PAL.cardShade} /><ellipse cx="60" cy="89.200" rx="5" ry="2.2" fill={PAL.cardLight} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
