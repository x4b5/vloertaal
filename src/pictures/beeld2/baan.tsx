import type { JSX } from 'react';
import { PAL, Shade } from '../kit';
import { Bubble } from '../kitMeer';
import { HardHat } from '../gear';
import { Bust } from '../bust';

/** The job card of "de werkzoekende" and "werkloos": a sheet with the hard hat on top and two
 *  lines; (x, y) = top left, 28 x 32 at s 1. */
function JobCard({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="0" y="3" width="28" height="32" rx="2" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[32, 16, 8, 32]}>
        <rect x="0" y="0" width="28" height="32" rx="2" fill={PAL.paper} />
      </Shade>
      <HardHat x={14} y={16} s={0.22} />
      <path d="M6 23h16M6 28h11" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "de baan": the job — Jada, pleased, says it in a bubble: the job card of "de werkzoekende" (a
  // sheet with the hard hat), now hers. A pair with "werkloos": the same Jada and bubble, there
  // worried and with a red cross over the card. A memory picture ('hook'): the gloss says the
  // meaning; "zoeken" of the same lesson is the magnifying glass.
  'w.baan': () => (
    <g>
      <Bubble x={58} y={10} w={54} h={50} naar={[51.7, 76, 68]} zak={5}>
        <JobCard x={67} y={15} s={1.28} />
      </Bubble>
      <Bust who="jada" x={38} y={122} scale={0.76} emotion="proud" bold />
    </g>
  ),
} as Record<string, () => JSX.Element>;
