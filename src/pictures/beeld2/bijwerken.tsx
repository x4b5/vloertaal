import { Children, cloneElement, isValidElement, type JSX, type ReactElement, type ReactNode } from 'react';
import { Move, PAL, r1 } from '../kit';
import group10 from '../group10';

/** The same drawing standing still (as `Reuse` in groupBeeld.tsx): a Move drawn where it ends. */
function still(node: ReactNode): ReactNode {
  if (Array.isArray(node)) return Children.map(node, still);
  if (!isValidElement(node)) return node;
  const el = node as ReactElement<{ children?: ReactNode }>;
  if (el.type === Move) return <g>{still(el.props.children)}</g>;
  return el.props.children === undefined ? el : cloneElement(el, undefined, still(el.props.children));
}

/** Two green arrows going round (cx, cy) on a white disc: the sign of "de update" (beeld2/update.tsx). */
function UpdateSign({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const ar = r * 0.58;
  const head = r * 0.36;
  const arc = (a0: number, a1: number) => {
    const p = (a: number) => [cx + Math.cos((a * Math.PI) / 180) * ar, cy + Math.sin((a * Math.PI) / 180) * ar];
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    const t = ((a1 + 90) * Math.PI) / 180;
    const ux = Math.cos(t);
    const uy = Math.sin(t);
    const tip = [x1 + ux * head * 0.9, y1 + uy * head * 0.9];
    const l = [x1 - uy * head * 0.8, y1 + ux * head * 0.8];
    const rr = [x1 + uy * head * 0.8, y1 - ux * head * 0.8];
    return (
      <g key={a0}>
        <path d={`M${r1(x0)} ${r1(y0)}A${r1(ar)} ${r1(ar)} 0 0 1 ${r1(x1)} ${r1(y1)}`} fill="none" stroke={PAL.ok} strokeWidth={r * 0.22} strokeLinecap="round" />
        <polygon points={[tip, l, rr].map(([a, b]) => `${r1(a)},${r1(b)}`).join(' ')} fill={PAL.ok} stroke={PAL.ok} strokeWidth="2" strokeLinejoin="round" />
      </g>
    );
  };
  return (
    <g>
      <circle cx={cx} cy={cy + 3} r={r} fill={PAL.okShade} />
      <circle cx={cx} cy={cy} r={r} fill={PAL.white} />
      {arc(-150, -20)}
      {arc(30, 160)}
    </g>
  );
}

export default {
  // "bijwerken": to update (your CV) — the CV of "het cv" (Jada's photo and her lines), a pencil has
  // just written one new blue line at the bottom, and the green round arrows of "de update" sit in the
  // corner: the paper is made up to date. A memory picture ('hook'): the gloss says the meaning.
  'w.bijwerken': () => (
    <g strokeLinejoin="round">
      <g transform="translate(-6 0)">{still(group10['w.cv']())}</g>
      {/* The new line, written in blue under the others */}
      <path d="M26.4 95.2H60" stroke={PAL.sky} strokeWidth="4" strokeLinecap="round" />
      {/* The pencil, its tip at the end of the new line, leaning up to the right as in a writing hand */}
      <g transform="translate(61 94.6) rotate(-52) scale(1.25)">
        <path d="M0 0L9 -4V4Z" fill={PAL.card} />
        <path d="M0 0L3 -1.4V1.4Z" fill={PAL.ink} />
        <rect x={9} y={-4} width={36} height={8} rx="1.5" fill={PAL.yellow} />
        <rect x={9} y={1} width={36} height={3} fill={PAL.yellowShade} />
        <rect x={43} y={-4} width={8} height={8} rx="2" fill={PAL.redLight} />
      </g>
      <UpdateSign cx={92} cy={22} r={15} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
