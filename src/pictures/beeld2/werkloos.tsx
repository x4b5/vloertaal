import { JobCard } from '../gedeeld';
import type { JSX } from 'react';
import { Cross } from '../kitMeer';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "werkloos": unemployed — Jada, worried, says it in a bubble: the job card of "de werkzoekende"
  // (a sheet with the hard hat) with a red cross over it: no job. A memory picture ('hook'): the
  // gloss says the meaning; "de werkzoekende" of the same lesson is Amina looking for work.
  'w.werkloos': () => (
    <g>
      <Bubble x={58} y={10} w={54} h={50} naar={[51.7, 76, 68]} zak={5}>
        <JobCard x={67} y={15} s={1.12} />
        <Cross x={99} y={47} r={10.5} />
      </Bubble>
      <Bust who="jada" x={38} y={122} scale={0.76} emotion="worried" bold />
    </g>
  ),
} as Record<string, () => JSX.Element>;
