import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** One foam earplug: a rounded orange plug, its middle (x, y), tilted by `turn` degrees. */
const plug = (x: number, y: number, turn: number) => (
  <g transform={`rotate(${turn} ${x} ${y})`}>
    <rect x={x - 9} y={y - 15} width="18" height="30" rx="9" fill={PAL.orangeShade} transform="translate(1.5 2)" />
    <rect x={x - 9} y={y - 15} width="18" height="30" rx="9" fill={PAL.orange} />
    <path d={`M${x - 4} ${y - 9}V${y + 2}`} stroke={PAL.orangeLight} strokeWidth="3" />
  </g>
);

export default {
  // "de oordoppen": the earplugs, on the blue round sign that says you must wear them (as in ISO 7010,
  // M003, wear ear protection: there a head with ear muffs). Two orange foam plugs on a white cord, on
  // the blue disc. No text. (Until 29 November 2026 the blue disc with a hard hat was "het gebodsbord".)
  'w.oordoppen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The depth edge and the blue disc, a darker step on its right */}
      <circle cx="60" cy="63" r="48" fill={PAL.blueShade} />
      <circle cx="60" cy="59" r="48" fill={PAL.blue} />
      <path d="M90 22A48 48 0 0 1 60 107A52 52 0 0 0 90 22Z" fill={PAL.blueShade} opacity=".6" />
      {/* The cord between the two plugs */}
      <path d="M42 66Q44 96 60 94Q76 96 78 66" fill="none" stroke={PAL.white} strokeWidth="3.6" />
      {plug(42, 50, -14)}
      {plug(78, 50, 14)}
      <Shine d="M22 44Q30 22 52 14" width={4} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
