import { spaarpot } from '../echt/vijfentwintigste';
import type { JSX } from 'react';
import { Bust } from '../bust';

export default {
  // "het pensioen": the pension (money for when you are old) — grey-haired Henk, pleased and relaxed,
  // next to a big glass jar that has filled up with gold coins over the years.
  'w.pensioen': () => (
    <g strokeLinejoin="round">
      <Bust who="henk" x={79.6} y={127} scale={0.66} expr="joy" bold />
      {spaarpot()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
