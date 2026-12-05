import type { JSX } from 'react';
import { Handshake, PAL, SKIN } from '../kit';
import { Bust } from '../bust';

export default {
  // "zand erover" (literally: sand over it): let it rest, it is forgiven (round 8, 5 December 2026) —
  // after a quarrel: Amina and Henk shake hands, both calm and friendly again; above them the small
  // grey cloud of the quarrel is breaking up into a few wisps.
  'w.zand': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The quarrel's cloud, breaking up */}
      <path d="M44 22Q44 14 52 14Q56 8 62 12Q70 10 72 18Q78 20 74 26H48Q42 26 44 22Z" fill={PAL.mist} />
      <path d="M38 32H48M74 32H84M54 34H66" stroke={PAL.mist} strokeWidth="3" />
      <Bust who="amina" x={34} y={124} scale={0.56} expr="pleased" />
      <Bust who="henk" x={86} y={124} scale={0.56} expr="pleased" flip />
      <Handshake x={60} y={98} s={0.62} left={SKIN.amina} right={SKIN.henk} leftSleeve={[PAL.green, PAL.greenShade]} rightSleeve={[PAL.navyLight, PAL.navy]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
