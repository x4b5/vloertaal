import { sirene } from '../echt/ambacht';
import type { JSX } from 'react';
import { Motion, Move, PAL } from '../kit';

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
      {sirene()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
