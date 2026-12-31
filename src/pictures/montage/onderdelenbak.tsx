import { onderdelen } from '../echt/tiende';
import type { JSX } from 'react';
import { Ground, PAL, Shine, r1 } from '../kit';

/** The depth axis of the slanted view: one unit of depth goes this far right and up. */
const DX = 0.6;
const DY = -0.8;

/** The bin: front bottom left corner, width, depth, the height at the back and of the low front wall. */
const OX = 16;
const OY = 100;
const W = 64;
const D = 34;
const BACK = 50;
const FRONT = 26;

type P = [number, number];
const iso = (u: number, v: number, z = 0): P => [r1(OX + u + v * DX), r1(OY - z + v * DY)];
const quad = (...p: P[]) => `M${p.map(([x, y]) => `${x} ${y}`).join('L')}Z`;

export default {
  // "de onderdelenbak": the parts bin — a blue plastic stacking bin, high at the back and with a low
  // open front (a grip lip and a label slot), full of bolts with their thread, nuts and washers.
  'w.onderdelenbak': () => (
    <g strokeLinejoin="round">
      <Ground cx={64} cy={102} rx={46} ry={4.5} />
      {/* The right side wall, outside: rising from the low front to the high back */}
      <path d={quad(iso(W, 0), iso(W, D), iso(W, D, BACK), iso(W, 0, FRONT))} fill={PAL.blueShade} />
      {/* The inside: back wall (dark) and the inner face of the left wall */}
      <path d={quad(iso(0, 0, FRONT), iso(0, D, BACK), iso(W, D, BACK), iso(W, 0, FRONT))} fill={PAL.navy} />
      <path d={quad(iso(0, 0, FRONT), iso(0, D, BACK), iso(0, D, 6), iso(0, 0, 6))} fill={PAL.blueShade} />
      {/* The top edges of the walls (lit) */}
      <path d={`M${iso(0, 0, FRONT).join(' ')}L${iso(0, D, BACK).join(' ')}L${iso(W, D, BACK).join(' ')}L${iso(W, 0, FRONT).join(' ')}`} stroke={PAL.blueLight} strokeWidth="3" fill="none" strokeLinecap="round" />
      {onderdelen()}
      {/* The low front wall with its lip, the label slot */}
      <path d={quad(iso(0, 0), iso(W, 0), iso(W, 0, FRONT), iso(0, 0, FRONT))} fill={PAL.blue} />
      <path d={quad(iso(-2, -3, FRONT - 1), iso(W + 2, -3, FRONT - 1), iso(W + 2, 0, FRONT + 1), iso(-2, 0, FRONT + 1))} fill={PAL.blueLight} />
      <rect x={iso(14, 0)[0]} y={iso(0, 0, FRONT - 7)[1]} width="36" height="13" rx="2" fill={PAL.blueShade} />
      <rect x={iso(16, 0)[0]} y={iso(0, 0, FRONT - 9)[1]} width="32" height="9" rx="1.5" fill={PAL.paper} />
      <path d={`M${iso(20, 0)[0]} ${iso(0, 0, FRONT - 13.5)[1]}H${iso(38, 0)[0]}`} stroke={PAL.line} strokeWidth="1.8" strokeLinecap="round" />
      <Shine d={`M${iso(3, 0, 5)[0]} ${iso(0, 0, 5)[1]}V${iso(0, 0, FRONT - 8)[1]}`} width={2.8} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
