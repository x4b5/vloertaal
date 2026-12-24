import { KrabHand } from '../handen';
import type { JSX } from 'react';
import { Hand, Motion, PAL, SKIN, limb } from '../kit';

export default {
  // "krabben": to scratch (round 8, 5 December 2026) — your own itch: a bare forearm comes in from the
  // bottom left out of a green sleeve, a few red itchy spots on it; the other hand, fingers curled,
  // scratches over it with its nails, short motion lines to and fro beside the fingers. (Before: a cat
  // clawing an arm, which read as "the cat" and was a grey blot at 48 px.)
  'w.krabben': () => {
    const [skin, skinShade] = SKIN.amina;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* The itchy forearm, wrist to the right, with its sleeve from the bottom left */}
        <path d={limb([6, 100], [96, 70], 24, 15)} fill={skin} />
        <path d="M30 100L92 79" stroke={skinShade} strokeWidth="2.6" />
        <Hand pose="side" x={95} y={70} rotate={70} scale={0.78} skin={SKIN.amina} />
        <path d={limb([-6, 106], [24, 96], 28, 27)} fill={PAL.green} />
        <path d={limb([18, 98], [26, 95], 27.4, 27)} fill={PAL.greenShade} />
        {/* Red itchy spots */}
        <g fill={PAL.red} opacity=".75">
          <circle cx="46" cy="84" r="2.4" />
          <circle cx="54" cy="88" r="2" />
          <circle cx="60" cy="80" r="2.2" />
          <circle cx="40" cy="90" r="1.8" />
        </g>
        {/* The scratching hand from above, the curled fingers' nails on the skin */}
        <KrabHand x={56} y={82} s={0.78} rotate={16} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
        <Motion x={32} y={70} dir={200} spread={30} n={2} len={8} gap={6} color={PAL.line} width={3} />
        <Motion x={80} y={62} dir={-20} spread={30} n={2} len={8} gap={6} color={PAL.line} width={3} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
