import { muts, vorstraam } from '../echt/bijplekken';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { MokInHanden } from '../handen';
import { Move, PAL, SKIN } from '../kit';

/** A rising curl of steam (a wavy line) from (x, y) upwards. */
const steam = (x: number, y: number) => `M${x} ${y}q-4 -4 0 -8t0 -8t0 -8`;

export default {
  // "opwarmen": to warm up (in a warm place, after working in the cold) — Jada in her thick navy thermal
  // jacket and a red knitted hat holds a hot drink in both hands, steam rising from it, in the warm
  // break room; behind her a window white with frost: outside it is freezing. On the intro card the steam
  // keeps rising: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.opwarmen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The frosted window behind her */}
      {vorstraam()}
      {/* Jada in her thermal jacket, the warm mug between both hands, the arms from her shoulders */}
      <Bust who="jada" x={62} y={120} scale={0.76} expr="pleased" bare trui={[PAL.navyLight, PAL.navy]} />
      <MokInHanden x={62} y={107} s={0.9} skin={SKIN.jada} sleeve={[PAL.navyLight, PAL.navy]} color={[PAL.orange, PAL.orangeShade]} elbow={[30, 17]} />
      <g transform="translate(-6 4.4)">{muts()}</g>
      {/* The steam from the drink */}
      <Move kind="rise" dy={14}>
        <path d={`${steam(96, 84)}${steam(105, 82)}`} fill="none" stroke={PAL.line} strokeWidth="3" />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
