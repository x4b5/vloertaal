import type { JSX } from 'react';
import { Ground, Hand, PAL, r1, Shade, Shine, SKIN } from '../kit';
import { DOUGH } from './parts';
import { Film } from '../film';

export default {
  // "het deeg": the dough — a wide, soft lump of dough slumping on a floured wooden board, flour on
  // it, and a baker's flat hand pressing into its top to knead it (a dent where the heel goes in); the
  // steel dough scraper beside it.
  'w.deeg': () => (
    <Film ms={4200} draw={(t) => {
      // The heels of the hands push the dough away, then it is folded back: four times
      const d = t >= 1 ? 0 : (1 - Math.cos(t * Math.PI * 8)) / 2;
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          <Ground cx={60} cy={108} rx={55} ry={4} />
          {/* The floured board */}
          <path d="M4 98L16 68H104L116 98Z" fill={PAL.wood} />
          <path d="M4 98H116V105H4Z" fill={PAL.woodShade} />
          <path d="M16 92Q14 78 34 74Q60 68 86 74Q106 78 104 92Q84 98 60 97Q34 98 16 92Z" fill="#f6efe2" opacity=".85" />
          <g transform={`translate(60 94) scale(${(1 + 0.09 * d).toFixed(3)} ${(1 - 0.13 * d).toFixed(3)}) translate(-60 -94)`}>
          {/* The dough: one round, soft ball that gives way under the two hands (25 December 2026) */}
          <path d="M22 90Q60 99 98 90Q92 97 60 97.4Q28 97 22 90Z" fill="#8a6a44" opacity=".35" />
          <Shade color={DOUGH.shade} opacity={0.9} at={[84, 92, 40, 26]}>
            <path d="M20 80C20 66 29 56 40 53C46 51.4 50 56 54.6 56.6Q60 57.4 65.4 56.6C70 56 74 51.4 80 53C91 56 100 66 100 80C100 90 84 94 60 94C36 94 20 90 20 80Z" fill={DOUGH.base} />
          </Shade>
          <path d="M52 60Q60 66 68 60M34 88Q58 92 84 88M46 70Q50 75 49 81M74 70Q70 75 71 81" fill="none" stroke={DOUGH.shade} strokeWidth="1.8" />
          <Shine d="M25 78Q26 67 35 60" color={DOUGH.light} width={3.4} opacity={0.9} />
          </g>
          <g transform={`translate(0 ${r1(5.5 * d)})`}>
          {/* The two hands kneading it: the heels in the dough, the fingers over its top */}
          <Hand pose="side" x={22} y={27} rotate={146} scale={0.86} mirror skin={SKIN.amina} sleeve={['#f4f7f9', '#d3dde3']} />
          <Hand pose="side" x={98} y={27} rotate={-146} scale={0.86} skin={SKIN.amina} sleeve={['#f4f7f9', '#d3dde3']} />
          </g>
          <g fill="#fff" opacity=".9">
            <circle cx="28" cy="93" r="1.4" /><circle cx="92" cy="94" r="1.6" /><circle cx="102" cy="88" r="1.2" /><circle cx="18" cy="86" r="1.2" />
          </g>
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
