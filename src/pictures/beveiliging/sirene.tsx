import type { JSX } from 'react';
import { Motion, Move, PAL, Shade, Shine } from '../kit';

export default {
  // "de sirene": the siren (style B, 2 December 2026) — the evacuation siren on the wall, seen from the
  // front: a round red sounder on its square wall plate, with the dark round grille of its horn, and on
  // top the red flashing light with its rays; red sound lines go out to both sides. Not a bell ("het
  // alarm") and not the square box with the button ("de brandmelder"). Until then a red horn on a wall
  // bracket, pointing sideways, which read as a megaphone.
  // On the intro card the sound lines go out of the siren to both sides, three rounds (they move, they
  // never flash).
  'w.sirene': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The sound, to both sides */}
      <Move kind="from" dx={10}>
        <Motion x={30} y={76} dir={180} spread={70} n={3} len={10} gap={6} color={PAL.red} width={5} />
      </Move>
      <Move kind="from" dx={-10}>
        <Motion x={90} y={76} dir={0} spread={70} n={3} len={10} gap={6} color={PAL.red} width={5} />
      </Move>
      {/* The flashing light on top: its rays, the dome and its base */}
      <path d="M36 27L28 21M84 27L92 21M60 13V6" stroke={PAL.red} strokeWidth="4.4" />
      <path d="M44 44V34Q44 19 60 19Q76 19 76 34V44Z" fill={PAL.red} />
      <path d="M66 20.4Q76 23.5 76 34V44H68Z" fill={PAL.redShade} />
      <path d="M51 39V33Q51 26.5 57 25" stroke={PAL.redLight} strokeWidth="3" fill="none" opacity=".9" />
      <rect x="40" y="42" width="40" height="7" rx="1.5" fill={PAL.slate} />
      {/* The square wall plate behind the sounder */}
      <rect x="36" y="52" width="48" height="48" rx="2" fill={PAL.steel} />
      <rect x="70" y="52" width="14" height="48" rx="2" fill={PAL.steelDark} />
      {/* The sounder and the grille of its horn */}
      <Shade color={PAL.redShade} opacity={1} at={[92, 76, 16, 32]}>
        <circle cx="60" cy="76" r="27" fill={PAL.red} />
      </Shade>
      <circle cx="60" cy="76" r="19" fill={PAL.slateDark} />
      <circle cx="60" cy="76" r="12.5" fill="none" stroke={PAL.slate} strokeWidth="3" />
      <circle cx="60" cy="76" r="6" fill={PAL.slate} />
      <Shine d="M38 68Q41 56 52 52" width={3} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
