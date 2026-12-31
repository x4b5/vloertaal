import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';
import { Glas } from '../echt/glazen';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "minder": less, fewer — the mirror of "meer" in the Hoeveelheid family: the same glass twice,
  // first well filled, then (after the orange arrow, now pointing down) with much less in it.
  // A memory picture ('hook').
  'w.minder': () => (
    <g>
      <Glas cx={30} base={106} w={38} h={60} level={0.8} />
      <Arrow from={[52, 60]} to={[68, 74]} color={PAL.orange} width={6} head={10} />
      <Film ms={3400} draw={(t) => <Glas cx={90} base={106} w={38} h={60} level={0.25 + Math.round(22 * (1 - zacht(t, 0.14, 0.92))) * 0.025} />} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
