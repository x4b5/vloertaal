import { Children, cloneElement, isValidElement, type JSX, type ReactElement, type ReactNode } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, Move, PAL } from '../kit';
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
      <g transform="translate(39.6 36.4) scale(0.64)">{still(opgeruimd['w.opgeruimd']())}</g>
      {/* Bram's own shadow on the floor, as in "aflossen" */}
      <Ground cx={31} cy={105} rx={17} ry={3} />
      <Figure who="bram" x={30} y={104} s={0.8} step={0.8} left gaze={[-1, 0]} near={[[13.6, -59], [14.2, -46]]}>
        <path d="M13 -46Q15.5 -51.4 18 -46" fill="none" stroke={PAL.brown} strokeWidth="1.8" />
        <path d="M11.4 -46H20.6Q22 -46 22 -44.6V-33.4Q22 -32 20.6 -32H11.4Q10 -32 10 -33.4V-44.6Q10 -46 11.4 -46Z" fill={PAL.brown} />
        <path d="M10 -40.6H22" stroke="#4e2d18" strokeWidth="1.3" />
      </Figure>
      <Arrow from={[42, 11]} to={[12, 11]} color={PAL.sky} width={5.6} head={8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
