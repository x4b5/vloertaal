import { tassencontrole } from '../echt/achtste';
import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de tassencontrole": the bag check — an open brown shoulder bag with its flap folded back and a few
  // things inside (a bottle, a box), and a big magnifying glass looking into it. On the intro card the
  // glass moves across the opening: three rounds (looking through the bag).
  'w.tassencontrole': () => (
    <g className="pic-glad">{tassencontrole(<g strokeLinejoin="round">
      <Ground cx={52} cy={105} rx={40} ry={4} />
      {/* Inside: the back wall and what is in the bag */}
      <path d="M16 62H88L84 70H20Z" fill={PAL.brown} />
      <rect x="30" y="44" width="10" height="24" rx="2" fill={PAL.green} />
      <rect x="32" y="40" width="6" height="6" rx="1.4" fill={PAL.greenShade} />
      <rect x="46" y="50" width="20" height="18" rx="2" fill={PAL.yellow} />
      <rect x="60" y="50" width="6" height="18" fill={PAL.yellowShade} />
      <rect x="70" y="54" width="10" height="14" rx="2" fill={PAL.red} />
      {/* The bag body */}
      <Shade color={PAL.cardDark} opacity={1} at={[94, 88, 12, 26]}>
        <path d="M14 66H90L94 100Q94 104 90 104H14Q10 104 10 100Z" fill={PAL.wood} />
      </Shade>
      {/* The flap folded back over the front */}
      <path d="M14 66H90L86 80Q52 88 18 80Z" fill={PAL.cardDark} />
      {/* The strap, hanging down over the front */}
      <path d="M24 82Q28 99 52 99Q76 99 80 82" fill="none" stroke={PAL.brown} strokeWidth="4" strokeLinecap="round" />
      <rect x="47" y="80" width="10" height="7" rx="2" fill={PAL.yellow} />
      <Shine d="M16 88V98" width={2.6} opacity={0.4} />
    </g>)}</g>
  ),
} as Record<string, () => JSX.Element>;
