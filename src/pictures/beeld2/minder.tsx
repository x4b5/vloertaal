import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';
import { Glas } from '../echt/glazen';

export default {
  // "minder": less, fewer — the mirror of "meer" in the Hoeveelheid family: the same glass twice,
  // first well filled, then (after the orange arrow, now pointing down) with much less in it.
  // A memory picture ('hook').
  'w.minder': () => (
    <g>
      <Glas cx={30} base={106} w={38} h={60} level={0.8} />
      <Arrow from={[52, 60]} to={[68, 74]} color={PAL.orange} width={6} head={10} />
      <Glas cx={90} base={106} w={38} h={60} level={0.25} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
