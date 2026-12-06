import type { JSX } from 'react';
import { Ground, Hand, Move, PAL, SKIN, Shine, r1 } from '../kit';

/** The depth axis of the slanted view (as group55): one unit of depth goes this far right and up. */
const DX = 0.6;
const DY = -0.8;
/** The light top step of alarm red (the rag's lit fold), one step over PAL.red. */
const RED_TOP = '#ec6a52';
/** The deepest fold of the rag, one step under PAL.redShade. */
const RED_DEEP = '#7e2416';

/** The steel plate: front bottom left corner, width, depth and thickness. */
const PLATE = { x: 8, y: 100, w: 76, d: 44, t: 8 };

type P = [number, number];
const poly = (...p: P[]) => `M${p.map(([a, b]) => `${r1(a)} ${r1(b)}`).join('L')}Z`;

/** A point on the plate's top face: u along the width, v into the depth (both 0..1). */
const top = (u: number, v: number): P => {
  const { x, y, w, d, t } = PLATE;
  return [x + u * w + v * d * DX, y - t + v * d * DY];
};
/** A straight line between two points. */
const line = (a: P, b: P) => `M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}`;
/** A path through points on the top face, as smooth quadratic curves through midpoints. */
const blob = (uv: P[]) => {
  const p = uv.map(([u, v]) => top(u, v));
  const mid = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(p[p.length - 1], p[0]);
  const segs = p.map((q, i) => {
    const m = mid(q, p[(i + 1) % p.length]);
    return `Q${r1(q[0])} ${r1(q[1])} ${r1(m[0])} ${r1(m[1])}`;
  });
  return `M${r1(start[0])} ${r1(start[1])}${segs.join('')}Z`;
};

export default {
  // "de poetsdoek": the cleaning rag — a hand, flat on a crumpled red shop rag, wipes an oily steel machine
  // plate: the left half behind it wiped clean and shiny, the right half still black with oil.
  'w.poetsdoek': () => {
    const { x, y, w, d, t } = PLATE;
    const ox = d * DX;
    const oy = d * DY;
    return (
      <g strokeLinejoin="round">
        <Ground cx={58} cy={102} rx={50} ry={4.5} />
        {/* The steel plate: light top, front edge, shaded right side */}
        <path d={poly([x + w, y], [x + w, y - t], [x + w + ox, y - t + oy], [x + w + ox, y + oy])} fill={PAL.slate} />
        <path d={poly([x, y - t], [x + w, y - t], [x + w + ox, y - t + oy], [x + ox, y - t + oy])} fill={PAL.mist} />
        <rect x={x} y={y - t} width={w} height={t} fill={PAL.steel} />
        {/* The oil still on the right half, running off the front edge */}
        <path
          d={blob([[0.56, 0.1], [0.7, 0.04], [0.86, 0.08], [0.97, 0.05], [0.99, 0.5], [0.97, 0.95], [0.8, 0.93], [0.62, 0.96], [0.55, 0.78], [0.6, 0.55], [0.54, 0.32]])}
          fill={PAL.slateDark}
        />
        <path d={`M${r1(top(0.9, 0)[0])} ${y - t}V${y - 1}`} stroke={PAL.slateDark} strokeWidth="4" strokeLinecap="round" />
        <Shine d={line(top(0.84, 0.75), top(0.95, 0.75))} width={2.6} opacity={0.3} />
        {/* The wiped half: clean steel, two shine streaks */}
        <Move kind="grow" grow={0.1}>
          <Shine d={line(top(0.1, 0.8), top(0.34, 0.8))} width={3.4} opacity={0.9} />
          <Shine d={line(top(0.04, 0.5), top(0.16, 0.5))} width={3.4} opacity={0.9} />
        </Move>
        {/* The rag, crumpled under the flat hand, the hand wiping with it */}
        <Move kind="from" dx={-26}>
          <path d={blob([[0.2, 0.12], [0.42, 0.06], [0.62, 0.14], [0.64, 0.46], [0.6, 0.8], [0.4, 0.86], [0.24, 0.8], [0.18, 0.46]])} fill={PAL.redShade} transform="translate(0 2.4)" />
          <path d={blob([[0.2, 0.12], [0.42, 0.06], [0.62, 0.14], [0.64, 0.46], [0.6, 0.8], [0.4, 0.86], [0.24, 0.8], [0.18, 0.46]])} fill={PAL.red} />
          <path d={`${line(top(0.26, 0.3), top(0.5, 0.22))}${line(top(0.3, 0.62), top(0.56, 0.6))}`} stroke={RED_TOP} strokeWidth="2.4" strokeLinecap="round" />
          <path d={`${line(top(0.24, 0.5), top(0.44, 0.44))}`} stroke={RED_DEEP} strokeWidth="2" strokeLinecap="round" />
          <Hand pose="side" x={30} y={84} rotate={74} scale={0.56} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={30} />
        </Move>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
