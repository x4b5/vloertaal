import { Children, cloneElement, isValidElement, type JSX, type ReactElement, type ReactNode } from 'react';
import { Arrow, Ground, Hand, Move, PAL, SKIN } from '../kit';
import { Figure } from '../bust';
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
  // "aflossen": to take over from someone — Jada of the next shift stands at the machine and waves;
  // Bram walks away with his bag, his shift is done (the arrow out). A memory picture ('hook').
  'w.aflossen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      <g transform="translate(36 52) scale(0.5)">{still(group7['w.machine']())}</g>
      <Figure who="jada" x={98} y={104} s={0.8} step={0.2} left near={[[17, -62], [20, -74]]} />
      {/* Her waving hand, open, so the raised arm does not read as a stick */}
      <Hand pose="open" x={82} y={45} rotate={-14} scale={0.17} skin={SKIN.jada} />
      <Figure who="bram" x={22} y={104} s={0.8} step={0.8} left gaze={[-1, 0]} near={[[13.6, -59], [14.2, -46]]}>
        <path d="M15.4 -46Q18 -52 21 -46" fill="none" stroke={PAL.brown} strokeWidth="1.8" />
        <path d="M11.4 -46H25.6Q27 -46 27 -44.6V-33.4Q27 -32 25.6 -32H11.4Q10 -32 10 -33.4V-44.6Q10 -46 11.4 -46Z" fill={PAL.brown} />
        <path d="M10 -40.6H27" stroke="#4e2d18" strokeWidth="1.3" />
      </Figure>
      <Arrow from={[38, 13]} to={[10, 13]} color={PAL.sky} width={7} head={11} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
