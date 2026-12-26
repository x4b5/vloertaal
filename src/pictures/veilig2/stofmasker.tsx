import type { JSX } from 'react';
import { Bust } from '../bust';
import { kapje } from '../echt/zorgding';

export default {
  // "het stofmasker": the dust mask, on Bram: a white cup that closes on the bridge of his nose, his cheeks and
  // under his chin, a metal nose clip, a small blue valve, two bands round his head. No bigger than nose, mouth and
  // chin together (the owner, 26 December 2026: the old one hung over his collar, its bands beside his neck).
  'w.stofmasker': () => (
    <g>
      <Bust who="bram" x={60} y={128} scale={1.02} expr="neutral" />
      {kapje()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
