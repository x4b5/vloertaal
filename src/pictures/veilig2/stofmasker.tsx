import { kapje } from '../echt/zorgding';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "het stofmasker": the dust mask — Bram, big, with a white cup mask over his nose and mouth: a round
  // cup with a darker right side, a small blue valve, a metal nose clip and two elastic bands to the back
  // of his head.
  'w.stofmasker': () => (
    <g>
      <Bust who="bram" x={60} y={128} scale={1.02} expr="neutral" />
      {/* The two elastic bands, over the cheek to the back of the head */}
      <path d="M44 74Q39 66 36 61M44 80Q39 83 37.500 86" stroke={PAL.sky} strokeWidth="2.6" fill="none" />
      <g transform="translate(5 9) scale(.92)">{kapje()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
