import { vondst } from '../echt/gieten';
import { kratBlauwAchter, kratBlauwVoor } from '../echt/kratten';
import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "de gevonden voorwerpen": lost property — a blue plastic crate with the things that were found
  // sticking out: a folded umbrella with a hooked handle, a phone and a red cap; a white label tag on a
  // string hangs from the crate's handle hole.
  'w.gevonden': () => (
    <g>
      {kratBlauwAchter()}
      {vondst()}
      {kratBlauwVoor()} 
      <g transform="translate(0 -6)">
      <path d="M52 78Q50 82 51 86" fill="none" stroke={PAL.paperShade} strokeWidth="1.4" />
      <path d="M44 88L51 83L58 88V104Q58 106 56 106H46Q44 106 44 104Z" fill={PAL.white} stroke={PAL.line} strokeWidth=".7" transform="rotate(5 51 88)" />
      <path d="M47.4 93.6L54.6 94.2M47 97.6L54.2 98.2M46.8 101.4L51.4 101.8" stroke={PAL.line} strokeWidth="1.4" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
