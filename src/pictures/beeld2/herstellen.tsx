import type { JSX } from 'react';
import { BedBust, BedHead, Lap } from '../bed';
import { CurveArrow } from '../kitMeer';
import { Sparkle, PAL } from '../kit';

export default {
  // "herstellen": to recover, to get well again — Bram sits up in the bed of "ziek melden", under the
  // blanket, and smiles again; a green arrow goes up beside him (from low back up to well). A memory
  // picture ('hook'): the bed says "still at home", the arrow says "getting better".
  'w.herstellen': () => (
    <g>
      <BedHead x={2} w={88} />
      <BedBust who="bram" x={46} y={96} scale={0.62} expr="pleased" bold />
      <Lap x={2} w={88} />
      <CurveArrow from={[100, 84]} to={[103, 20]} bend={-6} color={PAL.ok} width={7} head={13} />
      <Sparkle x={18} y={22} r={6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
