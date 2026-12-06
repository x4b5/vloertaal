import type { JSX } from 'react';
import { PAL, Shine } from '../kit';
import { Knife } from './parts';

export default {
  // "de aanzetstaal": the sharpening steel (a steel rod that keeps a knife sharp) — the long round
  // steel with its fine lengthwise grooves, the guard and the black handle with a ring, held up
  // slanting; the blade of the knife is drawn along it near the tip.
  'w.aanzetstaal': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The rod, from the handle at the bottom left to the tip at the top right */}
      <path d="M38 82L98 18" stroke={PAL.steel} strokeWidth="9" />
      <path d="M38 82L98 18" stroke={PAL.mist} strokeWidth="5" />
      <path d="M42 74L90 23" stroke={PAL.steel} strokeWidth="1.3" className="pic-fine" />
      <Shine d="M44 72L94 19" width={1.6} opacity={0.9} />
      {/* The guard and the handle with its ring */}
      {/* (a steel rim under the black handle, so it reads on the dark card) */}
      <path d="M28 76L44 92" stroke={PAL.steel} strokeWidth="9" />
      <path d="M36 84L18 104" stroke={PAL.steel} strokeWidth="16" />
      <path d="M28 76L44 92" stroke={PAL.slate} strokeWidth="6" />
      <path d="M36 84L18 104" stroke={PAL.slateDark} strokeWidth="13" />
      <path d="M33 87L21 101" stroke={PAL.slate} strokeWidth="3" />
      <circle cx="14" cy="109" r="5" fill="none" stroke={PAL.steelDark} strokeWidth="2.6" />
      {/* The knife drawn along it */}
      <Knife x={70} y={58} rot={-24} s={0.62} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
