import type { JSX } from 'react';
import { StrangerBust } from '../bust';
import group32 from '../group32';

/**
 * The Belgian town family (be.l.council): the same template as the Dutch one (beeld2/burgemeester.tsx).
 * The difference is the town hall behind: here it is the Belgian "het gemeentehuis" (group32: a bell
 * tower and stepped gables). The Dutch town hall flies the Dutch flag.
 */

/** The town hall of "het gemeentehuis" (Belgium), smaller and up at the back, with its ground at y 84. */
export function BeTownHall() {
  return <g transform="translate(14.4 3.4) scale(0.76)">{group32['be.w.gemeentehuis']()}</g>;
}

export default {
  // "de burgemeester" (Belgium): the mayor. This is the Dutch drawing with the Belgian town hall: in the
  // middle, one man in a suit, the head of the town. A memory picture ('hook'): "de gemeenteraad"
  // is the same town hall with a row of people at a table.
  'be.w.burgemeester': () => (
    <g>
      <BeTownHall />
      <StrangerBust x={60} y={118} scale={0.62} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
