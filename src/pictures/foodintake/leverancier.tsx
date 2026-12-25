import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Box, Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de leverancier": the supplier (the company that sends the goods) — the supplier's building, a
  // factory hall with a saw-tooth roof and a loading door, and a box going out of it on a sky-blue arrow:
  // the company that sends.
  'w.leverancier': () => (
    <g strokeLinejoin="round">
      <Ground cx={58} cy={104} rx={52} ry={4} />
      {/* The hall */}
      <Shade color={PAL.paperShade} opacity={1} at={[80, 80, 8, 40]}>
        <rect x="10" y="48" width="70" height="56" fill={PAL.paper} />
      </Shade>
      <path d="M8 50L8 34L26 46V34L44 46V34L62 46V34L82 48V50Z" fill={PAL.blue} />
      <path d="M26 34V46M44 34V46M62 34V46" stroke={PAL.blueShade} strokeWidth="2.4" />
      {/* Chimney */}
      <rect x="66" y="16" width="9" height="26" fill={PAL.clay} />
      <rect x="66" y="16" width="9" height="4" fill={PAL.clayShade} />
      {/* Windows and the loading door */}
      <rect x="16" y="58" width="16" height="10" rx="1" fill={PAL.ice} />
      <rect x="38" y="58" width="16" height="10" rx="1" fill={PAL.ice} />
      <rect x="42" y="76" width="30" height="28" fill={PAL.steel} />
      <path d="M42 82H72M42 88H72M42 94H72M42 100H72" stroke={PAL.steelDark} strokeWidth="1.4" />
      <rect x="14" y="76" width="20" height="10" rx="1" fill={PAL.orange} />
      <Shine d="M14 52H40" opacity={0.9} width={2.4} />
      {/* A box goes out */}
      <Box x={84} y={80} w={22} h={20} depth={7} />
      <Arrow from={[80, 60]} to={[112, 60]} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
