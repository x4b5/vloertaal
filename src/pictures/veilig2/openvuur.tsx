import type { JSX } from 'react';
import { Move, PAL, Shade, Shine } from '../kit';

export default {
  // "open vuur": open fire — a big flame from a plain lighter: a blue lighter body with a steel wind hood
  // (its holes), the striker wheel and the gas button, and a tall orange flame with a yellow core above it.
  // Style B (2 December 2026): a slim body with small corners, as a real lighter, no rounded block.
  // Once and slowly: the flame comes up from the lighter (it is lit).
  'w.openvuur': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The flame */}
      <Move kind="sag" grow={0.3} once>
        <path d="M60 8C70 22 80 32 80 48C80 60 71 68 60 68C49 68 40 60 40 48C40 38 46 32 50 24C52 32 54 36 56 38C56 28 56 18 60 8Z" fill={PAL.orange} />
        <path d="M60 34C66 42 70 46 70 54C70 61 66 66 60 66C54 66 50 61 50 54C50 48 55 42 60 34Z" fill={PAL.yellow} />
        <path d="M60 50C63 54 64 56 64 59C64 62 62 64 60 64C58 64 56 62 56 59C56 56 58 54 60 50Z" fill={PAL.yellowShine} />
      </Move>
      {/* The wind hood with its holes, the wheel and the gas button */}
      <rect x="48" y="66" width="20" height="13" rx="1" fill={PAL.mist} />
      <rect x="62" y="66" width="6" height="13" rx="1" fill={PAL.steel} />
      <path d="M52 70V75M56 70V75" stroke={PAL.steel} strokeWidth="2" />
      <circle cx="72" cy="71" r="5.4" fill={PAL.slate} />
      <path d="M69.5 68.5L74.5 73.5M69.5 73.5L74.5 68.5" stroke={PAL.slateDark} strokeWidth="1.3" />
      <rect x="66" y="77" width="12" height="5" rx="1" fill={PAL.slateDark} />
      {/* The lighter body */}
      <Shade color={PAL.blueShade} opacity={1} at={[78, 94, 7, 20]}>
        <path d="M46 79H74V104Q74 108 70 108H50Q46 108 46 104Z" fill={PAL.blue} />
      </Shade>
      <Shine d="M51 84V102" width={3} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
