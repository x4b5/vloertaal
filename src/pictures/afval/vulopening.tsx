import type { JSX } from 'react';
import { Ground, Move, PAL, Shine } from '../kit';

export default {
  // "de vulopening": the loading opening — the back of a refuse truck seen from behind: the green
  // body, the tailgate with its big dark opening low down (a yellow-and-black edge round it), the
  // rear lights and the tyres; a tied black bin bag goes into the opening.
  // On the intro card the bag drops into the opening (once: the waste is put in).
  'w.vulopening': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      {/* The tyres under the body */}
      <rect x="12" y="84" width="16" height="20" rx="3" fill={PAL.tyre} />
      <rect x="92" y="84" width="16" height="20" rx="3" fill={PAL.tyre} />
      {/* The body and its ribs */}
      <rect x="14" y="12" width="92" height="44" rx="3" fill={PAL.green} />
      <rect x="88" y="12" width="18" height="44" rx="3" fill={PAL.greenShade} />
      <path d="M38 16V52M60 16V52M82 16V52" stroke={PAL.greenShade} strokeWidth="2" />
      {/* The tailgate */}
      <path d="M16 52H104L100 96H20Z" fill={PAL.slate} />
      <path d="M86 52H104L100 96H84Z" fill={PAL.slateDark} />
      {/* The hazard edge and the opening */}
      <rect x="24" y="58" width="72" height="34" rx="2" fill={PAL.yellow} />
      <path d="M30 58L24 64M42 58L32 68M54 58L44 68M66 58L56 68M78 58L68 68M90 58L80 68M96 62L92 68" stroke={PAL.ink} strokeWidth="3.4" />
      <rect x="28" y="66" width="64" height="24" rx="2" fill={PAL.slateDark} />
      <path d="M28 66H92L86 72H34Z" fill={PAL.ink} opacity=".5" />
      {/* The rear lights */}
      <rect x="18" y="40" width="7" height="10" rx="1" fill={PAL.red} />
      <rect x="95" y="40" width="7" height="10" rx="1" fill={PAL.red} />
      <Shine d="M18 18V36" width={3} opacity={0.4} />
      {/* The bin bag going in */}
      <Move kind="drop" dx={-6} dy={-34} once>
        <path d="M44 80Q40 62 56 58L58 52L54 46H66L62 52L64 58Q80 62 76 80Q74 88 60 88Q46 88 44 80Z" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="2.4" paintOrder="stroke" />
        <Shine d="M49 70Q50 64 55 62" color={PAL.steel} width={2.4} opacity={0.9} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
