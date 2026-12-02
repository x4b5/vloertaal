import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/**
 * One foam earplug, its middle (x, y), tilted by `turn` degrees: a soft cylinder, a little wider at the
 * top (the end that goes into the ear) than at the bottom, where the cord is fixed in a small stem.
 */
const plug = (x: number, y: number, turn: number) => (
  <g transform={`rotate(${turn} ${x} ${y})`}>
    <path d={`M${x - 9} ${y - 11}Q${x - 9} ${y - 17} ${x} ${y - 17}Q${x + 9} ${y - 17} ${x + 9} ${y - 11}L${x + 7.5} ${y + 12}Q${x + 7.5} ${y + 15} ${x + 4.5} ${y + 15}H${x - 4.5}Q${x - 7.5} ${y + 15} ${x - 7.5} ${y + 12}Z`} fill={PAL.orange} />
    <path d={`M${x + 3} ${y - 15}Q${x + 9} ${y - 15} ${x + 9} ${y - 11}L${x + 7.5} ${y + 12}Q${x + 7.5} ${y + 15} ${x + 4.5} ${y + 15}H${x + 3}Z`} fill={PAL.orangeShade} />
    <rect x={x - 2.5} y={y + 14} width="5" height="5" rx="1" fill={PAL.steel} />
    <path d={`M${x - 4} ${y - 10}V${y + 4}`} stroke={PAL.orangeLight} strokeWidth="2.6" strokeLinecap="round" />
  </g>
);

export default {
  // "de oordoppen": the earplugs, on the blue round sign that says you must wear them (as in ISO 7010,
  // M003, wear ear protection: there a head with ear muffs). Two orange foam plugs on a cord, on the blue
  // disc with its thin white rim. No text. (Until 29 November 2026 the blue disc with a hard hat was "het
  // gebodsbord".) Style B (2 December 2026): a flat sign, no domed button; plugs with a stem for the cord.
  'w.oordoppen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The depth edge, the white rim and the blue disc */}
      <circle cx="60" cy="63" r="48" fill={PAL.blueShade} />
      <circle cx="60" cy="59" r="48" fill={PAL.white} />
      <circle cx="60" cy="59" r="45" fill={PAL.blue} />
      <path d="M88 24A45 45 0 0 1 60 104A49 49 0 0 0 88 24Z" fill={PAL.blueShade} opacity=".55" />
      {/* The cord between the two plugs */}
      <path d="M43 70Q46 94 60 94Q74 94 77 70" fill="none" stroke={PAL.white} strokeWidth="2.6" />
      {plug(42, 52, -12)}
      {plug(78, 52, 12)}
      <Shine d="M24 46Q30 28 48 20" width={3.4} opacity={0.45} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
