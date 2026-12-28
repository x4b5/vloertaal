import type { JSX } from 'react';
import { PAL, r1 } from '../kit';
import { Bust } from '../bust';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "het gelaatsscherm": the face shield — Bram from the front, and a clear, light-blue see-through
  // visor hanging from a dark band under the brim of his hard hat, down over his whole face to below
  // the chin: you see his face through it.
  // On the intro card the visor comes down from under the brim (once: it is put down once).
  'w.gelaatsscherm': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="bram" x={60} y={126} scale={0.92} expr="neutral" />
      {/* It turns down on its band: from up in front of the hard hat, through edge on, to in front of the face */}
      <Film ms={2600} draw={(t) => (
      <g transform={`translate(0 48) scale(1 ${r1(-7 + 17 * zacht(t, 0.2, 0.8)) / 10}) translate(0 -48)`}>
        {/* The see-through visor: a light tint, a lighter rim, one glint */}
        <path d="M30 50H90L89 86Q88 98 76 100H44Q32 98 31 86Z" fill={PAL.ice} opacity=".2" />
        <path d="M30 50H90L89 86Q88 98 76 100H44Q32 98 31 86Z" fill="none" stroke={PAL.sky} strokeWidth="2.2" />
        <path d="M36 58Q36 78 40 92" fill="none" stroke={PAL.white} strokeWidth="3" opacity=".8" />
      </g>
      )} />
      {/* The dark band it hangs from, under the brim */}
      <rect x="27" y="44" width="66" height="7" rx="1.6" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2" paintOrder="stroke" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
