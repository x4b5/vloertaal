import type { JSX } from 'react';
import { Kop } from '../leven/kop';
import { Bust } from '../bust';
import { PAL } from '../kit';

/** A heart, centred near (x, y), `s` times 1. */
const heart = (x: number, y: number, s: number) =>
  `M${x} ${y - 4 * s}C${x} ${y - 12 * s} ${x - 14 * s} ${y - 12 * s} ${x - 14 * s} ${y - 2 * s}C${x - 14 * s} ${y + 6 * s} ${x} ${y + 12 * s} ${x} ${y + 14 * s}C${x} ${y + 12 * s} ${x + 14 * s} ${y + 6 * s} ${x + 14 * s} ${y - 2 * s}C${x + 14 * s} ${y - 12 * s} ${x} ${y - 12 * s} ${x} ${y - 4 * s}Z`;

export default {
  // "de mantelzorger": the family carer — Amina, in her own clothes (no uniform), stands close beside her
  // old father Henk in his purple cardigan, her hand on his shoulder; a red heart above them.
  'w.mantelzorger': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={heart(60, 22, 0.95)} fill={PAL.redShade} transform="translate(1.5 2)" />
      <path d={heart(60, 22, 0.95)} fill={PAL.red} />
      {/* Henk, her old father, in his cardigan */}
      <g transform="translate(91 127) scale(0.73) translate(-60 -134)">
        <path d="M18 134C18 104 35 92 60 92C85 92 102 104 102 134Z" fill={PAL.purple} />
        <path d="M50 92L60 116L70 92Z" fill={PAL.paper} />
        <path d="M50 92L60 116L70 92" fill="none" stroke={PAL.purpleShade} strokeWidth="3" />
        <path d="M86 102C95 108 102 118 102 134H86Z" fill={PAL.purpleShade} opacity=".6" />
        <Kop who="henk" expr="pleased" />
      </g>
      {/* Amina, his daughter, her hand on his near shoulder */}
      <Bust who="amina" x={29} y={127} scale={0.73} expr="pleased" reach={[{ side: 'r', pose: 'side', x: 55, y: 107, rotate: 72, scale: 0.6, elbow: [48, 124] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
