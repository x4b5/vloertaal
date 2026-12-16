import type { JSX } from 'react';
import { CurveArrow, Ground, PAL, Shine, Sparkle } from '../kit';
import { Bust } from '../bust';

/**
 * The bed of "ziek melden" (group11), seen from the foot end: headboard with posts and a pillow.
 * The same bed as in "uitzieken" (beeld2/uitzieken.tsx): one template for being sick at home.
 */
function BedBack() {
  return (
    <g>
      <Ground cx={56} cy={110} rx={50} ry={4} />
      <path d="M10 90V46Q54 28 98 46V90Z" fill={PAL.wood} />
      <path d="M78 36Q90 40 98 46V90H78Z" fill={PAL.cardDark} opacity=".45" />
      <rect x={4} y={40} width={10} height={70} rx="2" fill={PAL.cardDark} />
      <rect x={94} y={40} width={10} height={70} rx="2" fill={PAL.cardDark} />
      <rect x={18} y={56} width={72} height={24} rx="10" fill={PAL.paperShade} />
      <rect x={18} y={54} width={72} height={22} rx="10" fill={PAL.white} />
    </g>
  );
}

function Blanket() {
  return (
    <g>
      <path d="M8 90Q8 84 14 84H94Q100 84 100 90V104Q100 108 96 108H12Q8 108 8 104Z" fill={PAL.blueLight} />
      <path d="M8 90Q8 84 14 84H94Q100 84 100 90V93H8Z" fill={PAL.white} />
      <path d="M80 93H100V104Q100 108 96 108H80Z" fill={PAL.blue} opacity=".35" />
      <Shine d="M14 98Q30 96 46 97" width={3} opacity={0.5} />
    </g>
  );
}

export default {
  // "herstellen": to recover, to get well again — Bram sits up in the bed of "ziek melden", under the
  // blanket, and smiles again; a green arrow goes up beside him (from low back up to well). A memory
  // picture ('hook'): the bed says "still at home", the arrow says "getting better".
  'w.herstellen': () => (
    <g>
      <BedBack />
      <Bust who="bram" x={54} y={106} scale={0.62} expr="pleased" bold />
      <Blanket />
      <CurveArrow from={[104, 82]} to={[108, 16]} bend={-8} color={PAL.ok} width={8} head={14} />
      <Sparkle x={20} y={22} r={6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
