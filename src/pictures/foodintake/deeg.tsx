import type { JSX } from 'react';
import { Ground, Hand, PAL, SKIN, Shade, Shine } from '../kit';
import { DOUGH } from './parts';

export default {
  // "het deeg": the dough — a wide, soft lump of dough slumping on a floured wooden board, flour on
  // it, and a baker's flat hand pressing into its top to knead it (a dent where the heel goes in); the
  // steel dough scraper beside it.
  'w.deeg': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={54} ry={4} />
      {/* The board */}
      <path d="M6 96L18 70H114L102 96Z" fill={PAL.wood} />
      <path d="M6 96H102V102H6Z" fill={PAL.woodShade} />
      <path d="M102 96L114 70V76L102 102Z" fill={PAL.woodShade} />
      <path d="M12 92Q30 84 60 88Q88 84 104 88L102 94H10Z" fill={PAL.paper} opacity=".85" />
      {/* The dough */}
      <g transform="translate(0 90) scale(1 1.36) translate(0 -90)">
      <Shade color={DOUGH.shade} opacity={0.8} at={[108, 90, 30, 40]}>
        <path d="M16 90C6 90 8 74 18 66C26 56 36 52 44 56C50 60 56 60 62 54C78 42 100 52 106 70C110 84 106 90 96 90Z" fill={DOUGH.base} />
      </Shade>
      <path d="M38 88Q60 92 84 88" fill="none" stroke={DOUGH.shade} strokeWidth="2" />
      <Shine d="M16 74Q20 64 30 60" color={DOUGH.light} width={3.4} opacity={0.9} />
      <g fill={PAL.white} opacity=".9">
        <circle cx="74" cy="56" r="1.6" /><circle cx="84" cy="62" r="1.4" /><circle cx="70" cy="66" r="1.4" /><circle cx="92" cy="70" r="1.6" /><circle cx="28" cy="70" r="1.4" />
      </g>
      </g>
      {/* A hand kneading it: the flat hand pressing into its top */}
      <Hand pose="side" x={14} y={26} rotate={114} scale={0.9} skin={SKIN.amina} sleeve={[PAL.paper, PAL.paperShade]} />
      {/* The dough scraper */}
      <path d="M96 78L108 74L110 84L98 88Z" fill={PAL.mist} />
      <path d="M106 72L113 69L115 80L108 83Z" fill={PAL.slate} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
