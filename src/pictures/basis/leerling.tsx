import { KindPlaats, KindSchrijft } from '../echt/tafelmens';
import { tafelvlak } from '../echt/aantafel';
import { schrift } from '../echt/veilig';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { ChildBust } from '../child';

export default {
  // "de leerling": the student (at school) — a school child (the style-B child of child.tsx) with the straps of a backpack, at a
  // school desk, writing in an exercise book with a big yellow pencil.
  'w.leerling': () => {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* The school child (child.tsx) on her chair in a sky-blue sweater, with the purple straps of a backpack */}
        <KindPlaats x={58} k={0.8} y={82} kleur={PAL.sky}>
          <ChildBust x={58} y={82} scale={0.8} skin={SKIN.amina} hair="tails" tone="dark" look={[0.2, 1]} shirt={[PAL.sky, PAL.skyShade]} />
          <path d="M45.6 55.4L45 87M70.4 55.4L71 87" stroke={PAL.purple} strokeWidth="4.6" />
        </KindPlaats>
        {tafelvlak()}
        <g transform="translate(-6 29.400) scale(1 .85)">{schrift()}</g>
        <KindSchrijft x={58} k={0.8} y={82} skin={SKIN.amina} sleeve={[PAL.sky, PAL.skyShade]} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
