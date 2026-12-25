import { Children, cloneElement, isValidElement, type JSX, type ReactElement, type ReactNode } from 'react';
import { Ground, Move } from '../kit';
import { Bubble } from '../kitMeer';
import { Figure } from '../bust';
import { machine as Machine } from '../echt/apparaten';
import group7 from '../group7';

/** The same drawing standing still (as `Reuse` in groupBeeld.tsx): a Move drawn where it ends. */
function still(node: ReactNode): ReactNode {
  if (Array.isArray(node)) return Children.map(node, still);
  if (!isValidElement(node)) return node;
  const el = node as ReactElement<{ children?: ReactNode }>;
  if (el.type === Move) return <g>{still(el.props.children)}</g>;
  return el.props.children === undefined ? el : cloneElement(el, undefined, still(el.props.children));
}

export default {
  // "de overdracht": the handover — at the machine, Bram (his shift is over) tells Jada (the next
  // shift) what happened: his bubble holds the broken machine of "de storing". The same scene as
  // "aflossen", where Bram goes. A memory picture ('hook').
  'w.overdracht': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      <g transform="translate(36 52) scale(0.5)"><Machine /></g>
      <Figure who="jada" x={98} y={104} s={0.8} step={0} left expr="neutral" />
      <Figure who="bram" x={21} y={104} s={0.8} step={0} expr="neutral" near={[[15, -59], [23, -51]]} />
      <Bubble x={34} y={4} w={52} h={38} naar={[27.2, 36.9, 44]}>
        <g transform="translate(43 2) scale(0.34)">{still(group7['w.storing']())}</g>
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
