import type { JSX } from 'react';
import { Ground, PAL, SKIN, Shine, limb } from '../kit';
import { ChildBust } from '../child';

/** The bib round the baby's neck, in the bust's own box (the neck base at (60, 96), the bust's bottom at 134). */
const BIB = 'M47 97Q60 108 73 97L80 100Q88 112 84 124Q78 134 60 134Q42 134 36 124Q32 112 40 100Z';

export default {
  // "het slabbetje": the bib (round 8, 5 December 2026) — a baby sits in a high chair, the tray in
  // front of it, and wears a round red bib tied round its neck, a yellow catch pocket at the bottom.
  // Before, the bib lying flat alone: it read as a helmet or a bowl.
  'w.slabbetje': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The wooden high chair of "de kinderstoel": legs, foot rest, and a back no wider than the baby
          (24 December 2026: the green slab behind it did not read as a chair) */}
      <Ground cx={60} cy={112} rx={44} ry={3.4} />
      <path d="M40 90L30 110M80 90L90 110" stroke={PAL.cardDark} strokeWidth="5" />
      <path d="M35 90L18 111" stroke={PAL.card} strokeWidth="6.4" />
      <path d="M85 90L102 111" stroke={PAL.cardShade} strokeWidth="6.4" />
      <path d="M28 102H92" stroke={PAL.cardShade} strokeWidth="5" />
      <path d="M32 86V34Q32 22 44 22H76Q88 22 88 34V86Z" fill={PAL.card} />
      <path d="M78 22Q88 23 88 34V86H80V34Q80 25 78 22Z" fill={PAL.cardShade} />
      <path d="M40 86V36Q40 30 46 30H74Q80 30 80 36V86Z" fill={PAL.cardShade} opacity=".55" />
      <g transform="translate(60 84) scale(0.88) translate(-60 -104)">
      <ChildBust x={60} y={104} scale={0.78} age="baby" skin={SKIN.bram} hair="baby" tone="blond" expr="joy" shirt={[PAL.sky, PAL.skyShade]} />
      {/* The bib over its chest */}
      <g transform="translate(60 104) scale(0.78) translate(-60 -134)">
        <path d={BIB} fill={PAL.red} />
        <path d="M73 97L80 100Q88 112 84 124Q80 130 72 133Q82 118 76 100Z" fill={PAL.redShade} />
        <circle cx="50" cy="120" r="4" fill={PAL.orange} />
        <path d="M58 128Q62 124 66 128" fill="none" stroke={PAL.orange} strokeWidth="3.4" />
        <circle cx="74" cy="99" r="3" fill={PAL.white} />
        <Shine d="M42 106Q44 102 48 101" width={2.6} opacity={0.7} />
      </g>
      </g>
      {/* Its arms, the hands on the tray */}
      {[-1, 1].map((m) => (
        <g key={m} transform={`translate(60 0) scale(${m} 1)`}>
          <path d={limb([19, 69], [25, 80], 9, 7.6)} fill={m < 0 ? PAL.sky : PAL.skyShade} />
          <circle cx="25.6" cy="81.4" r="4" fill={SKIN.bram[0]} />
        </g>
      ))}
      {/* The tray in front */}
      <rect x="18" y="82" width="84" height="9" rx="2" fill={PAL.white} stroke={PAL.steel} strokeWidth="1.6" paintOrder="stroke" />
      <rect x="18" y="87" width="84" height="4" rx="1.4" fill={PAL.mist} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
