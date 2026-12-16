import { Children, cloneElement, isValidElement, type JSX, type ReactElement, type ReactNode } from 'react';
import { Ground, Move } from '../kit';
import { StrangerBust } from '../bust';
import group10 from '../group10';

/**
 * The town family (l.council): de burgemeester and de gemeenteraad share one template: the town hall
 * of "de gemeente" behind, the people of the town in front. What changes is who stands there: one man
 * on his own in the middle (the mayor), or a row of people at a long table (the council). No mayor's
 * chain: it is a symbol you must learn first (docs/tekenstijl.md "Geheugenplaatjes").
 */

/** The same drawing standing still: a moving part (Move) drawn where it ends, as a plain group (as in groupBeeld.tsx). */
function still(node: ReactNode): ReactNode {
  if (Array.isArray(node)) return Children.map(node, still);
  if (!isValidElement(node)) return node;
  const el = node as ReactElement<{ children?: ReactNode }>;
  if (el.type === Move) return <g>{still(el.props.children)}</g>;
  return el.props.children === undefined ? el : cloneElement(el, undefined, still(el.props.children));
}

/** The town hall of "de gemeente", standing still (its flag does not blow), smaller and up at the back. */
export function TownHall() {
  return (
    <g>
      <Ground cx={60} cy={84} rx={44} ry={3.5} />
      <g transform="translate(14.6 4) scale(0.76)">{still(group10['w.gemeente']())}</g>
    </g>
  );
}

export default {
  // "de burgemeester": the mayor — the template of the town (see above): the town hall of "de
  // gemeente", and in front of it, in the middle, one man in a suit: the head of the town. A memory
  // picture ('hook'): "de gemeenteraad" is the same town hall with a row of people at a table.
  'w.burgemeester': () => (
    <g>
      <TownHall />
      <StrangerBust x={60} y={118} scale={0.62} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
