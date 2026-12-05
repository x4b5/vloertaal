import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "de jas": the coat — a red winter coat on its own, front view (the coat of the lost boy in
  // "verdwaald"): a hood behind a stand-up collar, a zip down the front with its pull, two pockets
  // with flaps, a band at the hem and cuffs at the ends of the sleeves.
  'w.jas': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The hood, folded down behind the collar, its dark inside */}
      <path d="M40 26Q38 10 60 9Q82 10 80 26Q60 32 40 26Z" fill={PAL.redShade} />
      <path d="M46 24Q46 15 60 14.4Q74 15 74 24Q60 28 46 24Z" fill={PAL.slate} />
      {/* The sleeves, a little out from the body, with their cuffs */}
      <path d="M38 27L30 31Q27 33 26 37L14 88L30 92L38 54Z" fill={PAL.red} />
      <path d="M15.6 81.4L31.2 85.6L30 92L14 88Z" fill={PAL.redShade} />
      <path d="M82 27L90 31Q93 33 94 37L106 88L90 92L82 54Z" fill={PAL.redShade} />
      <path d="M104.4 81.4L88.8 85.6L90 92L106 88Z" fill="#000" opacity=".16" />
      {/* The body, its shade side and the band at the hem */}
      <path d="M44 22L36 27Q31 30 32 36L34 100Q34 104 38 104H82Q86 104 86 100L88 36Q89 30 84 27L76 22Z" fill={PAL.red} />
      <path d="M74 23L84 27Q89 30 88 36L86 100Q86 104 82 104H76Z" fill={PAL.redShade} />
      <path d="M34 96H86V100Q86 104 82 104H38Q34 104 34 100Z" fill={PAL.redShade} />
      {/* The stand-up collar round the neck */}
      <path d="M44 19Q60 26 76 19V27Q60 34 44 27Z" fill={PAL.red} />
      <path d="M68 23.4Q72.6 21.6 76 19V27Q72.6 29.4 68 31Z" fill={PAL.redShade} />
      {/* The zip and its pull */}
      <path d="M60 32V104" stroke={PAL.redShade} strokeWidth="3.4" />
      <path d="M60 32V104" stroke={PAL.steel} strokeWidth="1.4" />
      <rect x="57.6" y="36" width="4.8" height="8" rx="1.2" fill={PAL.steelDark} />
      {/* The pockets with their flaps */}
      <path d="M39 72H53L52 77H40Z" fill={PAL.redShade} />
      <path d="M67 72H81L80 77H68Z" fill="#000" opacity=".16" />
      <path d="M41 80V90M79 80V90" stroke={PAL.redShade} strokeWidth="1.6" />
      <Shine d="M38 40Q38 33 44 30" color={PAL.redLight} width={3} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
