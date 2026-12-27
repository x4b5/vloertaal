import { vlekje } from '../echt/achter';
import { KrabHand } from '../handen';
import type { JSX } from 'react';
import { Mouw, Onderarm } from '../onderarm';
import { Motion, PAL, SKIN, Move } from '../kit';

export default {
  // "krabben": to scratch (round 8, 5 December 2026) — your own itch: a bare forearm comes in from the
  // bottom left out of a green sleeve, a few red itchy spots on it; the other hand, fingers curled,
  // scratches over it with its nails, short motion lines to and fro beside the fingers. (Before: a cat
  // clawing an arm, which read as "the cat" and was a grey blot at 48 px.)
  // On the intro card the hand scratches to and fro.
  'w.krabben': () => {
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* The itchy forearm, wrist to the right, with its sleeve from the bottom left */}
        <Onderarm from={[2, 102]} to={[90, 73]} scale={0.84} skin={SKIN.amina} />
        <Mouw from={[-14, 107]} to={[24, 94.6]} w={25} cloth={[PAL.green, PAL.greenShade]} />
        {/* Red itchy spots */}
        {[[46, 84], [54, 88], [62, 79], [39, 90], [70, 82]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>{vlekje()}</g>)}
        {/* The scratching hand from above, the curled fingers' nails on the skin */}
        <Move kind="wave" turn={8} at={[66, -10]}><KrabHand x={56} y={82} s={0.78} rotate={16} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} /></Move>
        <Motion x={32} y={70} dir={200} spread={30} n={2} len={8} gap={6} color={PAL.line} width={3} />
        <Motion x={80} y={62} dir={-20} spread={30} n={2} len={8} gap={6} color={PAL.line} width={3} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
