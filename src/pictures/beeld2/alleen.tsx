import { leuning, mokWit, Mouwarm, tafelvlak } from '../echt/aantafel';
import { Bust } from '../bust';
import { PAL, SKIN } from '../kit';
import type { JSX } from 'react';

export default {
  // "alleen": alone — Henk sits by himself at a canteen table with his coffee, looking down; the chair on
  // the other side of the table is empty.
  'w.alleen': () => (
    <g>
      <g transform="translate(15 66) scale(0.6)">{leuning()}</g>
      <g transform="translate(105 66) scale(0.6)">{leuning()}</g>
      <g transform="translate(60 60) scale(1)">{leuning()}</g>
      <Bust who="henk" x={60} y={98} scale={0.62} emotion="sad" gaze={[0, 1]} tilt={4} bold />
      {tafelvlak()}
      <g transform="translate(60 107) scale(1.05)">{mokWit()}</g>
      <Mouwarm from={[41, 81.5]} elbow={[29, 99]} to={[43, 103]} w={12.5} pose="side" rotate={78} scale={0.4} mirror skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} />
      <Mouwarm from={[79, 81.5]} elbow={[91, 99]} to={[77, 103]} w={12.5} pose="side" rotate={-78} scale={0.4} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
