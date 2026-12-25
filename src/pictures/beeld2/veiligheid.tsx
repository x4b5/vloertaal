import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de veiligheid": safety — Bram in his safety gear (hard hat, hi-vis vest), calm and content, and
  // the green tick badge of "veilig". A memory picture ('hook'), one family with "beschermen" and
  // "voorkomen" (the same Bram, the same place).
  'w.veiligheid': () => (
    <g>
      <Bust who="bram" x={74} y={128} scale={0.7} expr="pleased" bold />
      <Tick x={28} y={40} r={17} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
