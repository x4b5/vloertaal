import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

export default {
  // "de vlek": the stain — a white tablecloth on a table, seen from above at a slant, with one big
  // brown coffee stain in the middle (a darker ring at its edge) and a few splashes.
  'w.vlek': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The table legs under the cloth */}
      <rect x="20" y="92" width="6" height="14" rx="1" fill={PAL.woodShade} />
      <rect x="94" y="92" width="6" height="14" rx="1" fill={PAL.woodShade} />
      {/* The cloth: the top, then the hanging front with its folds */}
      <path d="M20 20H100L112 70H8Z" fill={PAL.paper} />
      <Shade color={PAL.mist} opacity={1} at={[116, 82, 18, 20]}>
        <path d="M8 70H112V92Q104 96 96 92Q88 96 80 92Q72 96 64 92Q56 96 48 92Q40 96 32 92Q24 96 16 92Q12 94 8 92Z" fill={PAL.paperShade} />
      </Shade>
      <path d="M8.6 70.6H111.4" stroke={PAL.mist} strokeWidth="1.8" />
      <path d="M32 76V88M80 76V88M96 76V88" stroke={PAL.mist} strokeWidth="1.8" />
      <Shine d="M24 28L20 44" width={2.6} opacity={1} />
      {/* The stain: a wide blot with a darker rim */}
      <path d="M34 46Q32 34 48 34Q56 26 66 32Q76 26 82 36Q94 38 88 48Q96 58 82 60Q78 68 66 64Q58 70 50 63Q36 66 38 56Q26 52 34 46Z" fill={PAL.brown} />
      <path d="M41 46Q42 38 53 39Q62 34 70 39Q81 39 80 47Q84 54 75 56Q68 61 60 58Q47 61 44 55Q37 52 41 46Z" fill={PAL.cardDark} />
      <path d="M48 44Q56 41 62 43" stroke={PAL.card} strokeWidth="2.4" opacity=".8" />
      {/* Splashes */}
      <ellipse cx="94" cy="38" rx="3.6" ry="2.4" fill={PAL.brown} />
      <ellipse cx="28" cy="38" rx="2.6" ry="1.8" fill={PAL.brown} />
      <ellipse cx="88" cy="62" rx="2.4" ry="1.6" fill={PAL.brown} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
