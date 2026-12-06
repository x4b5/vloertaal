import type { JSX } from 'react';
import { PAL, SKIN, Shine } from '../kit';
import { ChildBust } from '../child';

/** The bib round the baby's neck, in the bust's own box (the neck base at (60, 96), the bust's bottom at 134). */
const BIB = 'M47 97Q60 108 73 97L80 100Q88 112 84 124Q78 134 60 134Q42 134 36 124Q32 112 40 100Z';

export default {
  // "het slabbetje": the bib (round 8, 5 December 2026) — a baby sits in a high chair, the tray in
  // front of it, and wears a round red bib tied round its neck, a yellow catch pocket at the bottom.
  // Before, the bib lying flat alone: it read as a helmet or a bowl.
  'w.slabbetje': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The high chair's back behind the baby */}
      <path d="M26 104V24Q26 10 40 10H80Q94 10 94 24V104Z" fill={PAL.green} />
      <path d="M84 10Q94 10 94 24V104H86Z" fill={PAL.greenShade} />
      <ChildBust x={60} y={104} scale={0.78} age="baby" skin={SKIN.bram} hair="baby" tone="blond" expr="joy" shirt={[PAL.sky, PAL.skyShade]} />
      {/* The bib over its chest */}
      <g transform="translate(60 104) scale(0.78) translate(-60 -134)">
        <path d={BIB} fill={PAL.red} />
        <path d="M73 97L80 100Q88 112 84 124Q80 130 72 133Q82 118 76 100Z" fill={PAL.redShade} />
        <path d="M38 118Q60 112 82 118Q80 132 60 134Q40 132 38 118Z" fill={PAL.yellow} />
        <path d="M38 118Q60 112 82 118" fill="none" stroke={PAL.yellowShade} strokeWidth="2.6" />
        <circle cx="74" cy="99" r="3" fill={PAL.white} />
        <Shine d="M42 106Q44 102 48 101" width={2.6} opacity={0.7} />
      </g>
      {/* The tray in front */}
      <rect x="8" y="102" width="104" height="10" rx="2" fill={PAL.white} stroke={PAL.steel} strokeWidth="2" paintOrder="stroke" />
      <rect x="8" y="108" width="104" height="4" rx="1.4" fill={PAL.mist} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
