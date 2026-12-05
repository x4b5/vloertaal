import type { JSX } from 'react';
import { Move, PAL, Shine } from '../kit';

/** The wasp's black, and its lighter top. */
const BLACK = PAL.slateDark;

export default {
  // "de sluipwesp": the parasitic wasp — a big slender black wasp with clear wings and long antennae
  // bends its long abdomen down and stings its tip into a green aphid on a leaf (it lays its egg in it).
  // On the intro card: the wasp flies in from the top left to the aphid. Once, slowly.
  'w.sluipwesp': () => (
    <g strokeLinejoin="round">
      {/* The leaf under the aphid */}
      <path d="M56 110C66 92 90 86 114 92C106 108 82 114 56 110Z" fill={PAL.green} />
      <path d="M58 109C74 101 94 95 112 93" fill="none" stroke={PAL.greenShade} strokeWidth="2" strokeLinecap="round" />
      {/* The aphid */}
      <path d="M86 88L82 80M98 87L100 79M86 103L82 107M98 103L101 107" stroke={PAL.slate} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="93" cy="95" rx="14" ry="10" fill={PAL.leaf} />
      <ellipse cx="91.4" cy="93.4" rx="11.6" ry="7.8" fill={PAL.lime} />
      <circle cx="80" cy="96" r="5.6" fill={PAL.lime} />
      <circle cx="78.4" cy="95" r="1.5" fill={PAL.ink} />
      <Move kind="slow" dx={-34} dy={-26} once>
      <g transform="translate(86 87) scale(1.16) translate(-72 -82)">
      {/* The wasp's legs */}
      <path
        d="M42 50L32 60L30 70M47 54L44 68L46 78M51 55L58 66L56 76"
        fill="none"
        stroke={BLACK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* The clear wings, up from its back */}
      <ellipse cx="56" cy="30" rx="22" ry="8" fill={PAL.ice} opacity=".55" transform="rotate(-32 56 30)" />
      <ellipse cx="62" cy="40" rx="17" ry="6.5" fill={PAL.ice} opacity=".55" transform="rotate(-12 62 40)" />
      <path d="M44 42L70 21M46 45L77 37" stroke={PAL.skyShade} strokeWidth="1.3" strokeLinecap="round" opacity=".6" />
      {/* The long antennae */}
      <path d="M28 36C22 26 18 20 12 18M30 34C30 24 32 18 28 12" fill="none" stroke={BLACK} strokeWidth="2" strokeLinecap="round" />
      {/* Head, thorax, the thin waist, and the long abdomen bending down to the aphid */}
      <circle cx="31" cy="40" r="6" fill={BLACK} />
      <ellipse cx="44" cy="47" rx="9" ry="6.5" fill={BLACK} transform="rotate(25 44 47)" />
      <path d="M51 51L56 56" stroke={BLACK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M55 54C64 54 72 62 70 72C68 78 64 76 61 70C58 64 54 60 55 54Z" fill={BLACK} />
      <path d="M68 75L72 82" stroke={BLACK} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="29" cy="39" r="1.6" fill={PAL.white} opacity=".8" />
      <Shine d="M40 43Q43 41 47 42" color={PAL.white} width={2} opacity={0.5} />
      </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
