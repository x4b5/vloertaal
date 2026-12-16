import { Children, cloneElement, isValidElement, type JSX, type ReactElement, type ReactNode } from 'react';
import { Arrow, Move, PAL } from '../kit';
import { Figure } from '../bust';
import opgeruimd from '../past/opgeruimd';

/** The same drawing standing still (as `Reuse` in groupBeeld.tsx): a Move drawn where it ends. */
function still(node: ReactNode): ReactNode {
  if (Array.isArray(node)) return Children.map(node, still);
  if (!isValidElement(node)) return node;
  const el = node as ReactElement<{ children?: ReactNode }>;
  if (el.type === Move) return <g>{still(el.props.children)}</g>;
  return el.props.children === undefined ? el : cloneElement(el, undefined, still(el.props.children));
}

export default {
  // "achterlaten": to leave behind (how you leave your place) — Bram goes home with his bag (the
  // arrow out) and leaves his place tidy: the bare workbench and the tool wall of "opgeruimd",
  // every tool on its hook, with the sparkles. A memory picture ('hook').
  'w.achterlaten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(33 30) scale(0.7)">{still(opgeruimd['w.opgeruimd']())}</g>
      <Figure who="bram" x={24} y={104} s={0.8} step={0.8} left gaze={[-1, 0]} near={[[13.6, -59], [14.2, -46]]}>
        <path d="M15.4 -46Q18 -52 21 -46" fill="none" stroke={PAL.brown} strokeWidth="1.8" />
        <path d="M11.4 -46H25.6Q27 -46 27 -44.6V-33.4Q27 -32 25.6 -32H11.4Q10 -32 10 -33.4V-44.6Q10 -46 11.4 -46Z" fill={PAL.brown} />
        <path d="M10 -40.6H27" stroke="#4e2d18" strokeWidth="1.3" />
      </Figure>
      <Arrow from={[40, 14]} to={[10, 14]} color={PAL.sky} width={7} head={11} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
