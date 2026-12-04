import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

export default {
  // "het servet": the napkin — a red cloth napkin folded in four, lying a little turned next to a white
  // plate: soft corners, the cross of its folds, and one top corner turned back to show the lighter
  // underside of the cloth. A fork lies on it.
  'w.servet': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The plate behind, on the left */}
      <ellipse cx="28" cy="52" rx="24" ry="15" fill={PAL.steel} />
      <Shade color={PAL.mist} opacity={1} at={[48, 48, 12, 16]}>
        <ellipse cx="28" cy="49.6" rx="24" ry="15" fill={PAL.paper} />
      </Shade>
      <ellipse cx="28" cy="49.6" rx="19.6" ry="12" fill="none" stroke={PAL.blueLight} strokeWidth="1.8" />
      <ellipse cx="28" cy="50" rx="13" ry="7.6" fill={PAL.paperShade} />
      {/* The napkin's thin edge (the cloth folded on itself) */}
      <path d="M22 80Q20 84 24 85L88 101Q92 102 94 98L110 62Q111 60 110 58L108 62L92 96Q90 99 86 98L26 83Q22 82 22 80Z" fill={PAL.redShade} />
      {/* The top, with soft corners */}
      <Shade color={PAL.redShade} opacity={0.55} at={[116, 86, 26, 40]}>
        <path d="M24 78Q21 76 23 72L41 34Q43 30 47 31L105 51Q110 53 108 58L92 92Q90 96 86 95L28 80Z" fill={PAL.red} />
      </Shade>
      {/* The folds: a crease along and across */}
      <path d="M34 54L98 74M66 42L56 87" stroke={PAL.redShade} strokeWidth="1.6" opacity=".8" />
      {/* The top corner turned back: the lighter underside of the cloth */}
      <path d="M45 31.4L66 38.8Q56 44 47 49Z" fill="#e47a70" />
      <path d="M66 38.8Q56 44 47 49" fill="none" stroke={PAL.redShade} strokeWidth="1.6" />
      {/* The fork, lying on it */}
      <g transform="rotate(68 66 66)">
        <path d="M66 70V104" stroke={PAL.slate} strokeWidth="5.6" opacity=".3" transform="translate(2 1)" />
        <path d="M66 70V104" stroke={PAL.steel} strokeWidth="5" />
        <path d="M60 36V46Q60 53 66 55Q72 53 72 46V36" fill="none" stroke={PAL.steel} strokeWidth="2.8" />
        <path d="M64 36V50M68 36V50" stroke={PAL.steel} strokeWidth="2.4" />
        <path d="M66 54V72" stroke={PAL.steel} strokeWidth="3.8" />
        <path d="M65 76V98" stroke={PAL.mist} strokeWidth="1.6" />
      </g>
      <Shine d="M28 70L33 59" width={2.6} opacity={0.45} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
