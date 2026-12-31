import { sirene } from '../echt/ambacht';
import type { JSX } from 'react';
import { Motion, Move, PAL, r1 } from '../kit';
import { Film } from '../film';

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
      <Film ms={4200} draw={(t) => {
        // The lamp turns in its dome: the light comes round from left to right, the rays with it
        const h = t * Math.PI * 10;
        const licht = (x: number) => (t >= 1 ? 1 : r1(Math.max(0.15, Math.cos(h - x)) * 10) / 10);
        return (
          <>
            <g stroke={PAL.red} strokeWidth="4.4"><path d="M36 27L28 21" opacity={licht(-1.2)} /><path d="M60 13V6" opacity={licht(0)} /><path d="M84 27L92 21" opacity={licht(1.2)} /></g>
            {sirene()}
            {t < 1 && Math.cos(h) > 0 && <ellipse cx={r1(60 + 11 * Math.sin(h))} cy="33" rx={r1(1 + 4 * Math.cos(h))} ry="9" fill="#fff3b8" opacity=".85" />}
          </>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
