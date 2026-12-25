import { vuilniswagenachter } from '../echt/slotronde2';
import type { JSX } from 'react';
import { Move, PAL, Shine } from '../kit';

export default {
  // "de vulopening": the loading opening — the back of a refuse truck seen from behind: the green
  // body, the tailgate with its big dark opening low down (a yellow-and-black edge round it), the
  // rear lights and the tyres; a tied black bin bag goes into the opening.
  // On the intro card the bag drops into the opening (once: the waste is put in).
  'w.vulopening': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {vuilniswagenachter()}
      {/* The bin bag going in */}
      <Move kind="drop" dx={-6} dy={-34} once>
        <path d="M44 80Q40 62 56 58L58 52L54 46H66L62 52L64 58Q80 62 76 80Q74 88 60 88Q46 88 44 80Z" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="2.4" paintOrder="stroke" />
        <Shine d="M49 70Q50 64 55 62" color={PAL.steel} width={2.4} opacity={0.9} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
