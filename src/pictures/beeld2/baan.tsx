import { JobCard } from '../gedeeld';
import type { JSX } from 'react';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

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
