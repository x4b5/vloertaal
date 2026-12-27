import { Armen, Romp } from '../echt/tafelmens';
import { leuning, mokBlauw, mokRood, tafelvlak } from '../echt/aantafel';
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
      <g transform="translate(32 52) scale(0.84)">{leuning()}</g>
      <g transform="translate(88 52) scale(0.84)">{leuning()}</g>
      <Romp who="jada" x={32} y={84} scale={0.54} />
      <Romp who="bram" x={88} y={84} scale={0.54} />
      <Bust who="jada" x={32} y={84} scale={0.54} expr="joy" squint tilt={8} bold />
      <Bust who="bram" bare trui={[PAL.blue, PAL.blueShade]} x={88} y={84} scale={0.54} expr="joy" squint tilt={-8} flip bold />
      {tafelvlak()}
      <Armen who="jada" x={32} k={0.54} mok={mokBlauw()} />
      <Armen who="bram" x={88} k={0.54} sleeve={[PAL.blue, PAL.blueShade]} mok={mokRood()} />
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
