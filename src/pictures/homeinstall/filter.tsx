import { filterNieuw, filterVuil } from '../echt/handdingen';
import type { JSX } from 'react';
import { Mouw } from '../onderarm';
import { PAL, Hand, SKIN } from '../kit';

export default {
  // "het filter": the filter — a dusty grey ventilation filter (a frame round folded material, clumps of
  // dust on it) held up in two hands, and behind it a clean white one, the new filter.
  'w.filter': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {filterNieuw()}
      {[[34, false], [74, true]].map(([x, m]) => <Hand key={+x} pose="vel" x={+x} y={104} scale={0.74} skin={SKIN.bram} mirror={!!m} />)}
      {filterVuil()}
      {[[34, false], [74, true]].map(([x, m]) => (
        <g key={+x}>
          <Mouw from={[+x, 136]} to={[+x, 103]} w={18} cloth={[PAL.blue, PAL.blueShade]} />
          <Hand pose="velduim" x={+x} y={104} scale={0.74} skin={SKIN.bram} mirror={!!m} />
        </g>
      ))}
    </g>
  ),
} as Record<string, () => JSX.Element>;
