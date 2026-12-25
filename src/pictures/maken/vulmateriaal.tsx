import { kussenLos, kussensAchter, kussensVoor } from '../echt/streng';
import type { JSX } from 'react';
import { Ground, PAL, r1 } from '../kit';

/** The depth axis of the slanted view (as group55): one unit of depth goes this far right and up. */
const DX = 0.6;
const DY = -0.8;
/** The light top step of the cardboard (the flaps' inside). */
const CARD_TOP = '#f0c48a';

/** The box: front bottom left corner, width, depth and height. */
const BOX = { x: 20, y: 104, w: 62, d: 20, h: 32 };

type P = [number, number];
const poly = (...p: P[]) => `M${p.map(([a, b]) => `${r1(a)} ${r1(b)}`).join('L')}Z`;

export default {
  // "het vulmateriaal": packing material — an open cardboard box heaped high with light-blue air
  // cushions (pillows with sealed ends); an orange product just shows between them, one cushion hangs
  // over the front rim and one has fallen out onto the floor beside the box.
  'w.vulmateriaal': () => {
    const { x, y, w, d, h } = BOX;
    const ox = d * DX;
    const oy = d * DY;
    const top = y - h;
    return (
      <g strokeLinejoin="round">
        <Ground cx={60} cy={104} rx={47} ry={4.5} />
        {/* Back flap standing up, and the dark inside of the box */}
        <path d={poly([x + ox, top + oy], [x + w + ox, top + oy], [x + w + ox - 3, top + oy - 16], [x + ox - 3, top + oy - 16])} fill={PAL.cardShade} />
        <path d={poly([x, top], [x + w, top], [x + w + ox, top + oy], [x + ox, top + oy])} fill={PAL.cardDark} />
        {/* The back row of cushions */}
        {kussensAchter()}
        {/* The product, just showing in a gap between the cushions */}
        <path d={poly([53, 40], [64, 40], [64 + 4, 40 - 5.2], [53 + 4, 40 - 5.2])} fill={PAL.orangeLight} />
        <path d={poly([64, 40], [68, 34.8], [68, 48], [64, 52])} fill={PAL.orangeShade} />
        <rect x="53" y="40" width="11" height="12" fill={PAL.orange} />
        {/* The front row, down in the box round the product */}
        {kussensVoor()}
        {/* Right side and front of the box */}
        <path d={poly([x + w, y], [x + w, top], [x + w + ox, top + oy], [x + w + ox, y + oy])} fill={PAL.cardShade} />
        <rect x={x} y={top} width={w} height={h} rx="2" fill={PAL.card} />
        <path d={`M${x + 3} ${top + 2.2}H${x + w - 3}`} stroke="#f6d3a2" strokeWidth="2" strokeLinecap="round" />
        {/* Front flap folded out towards the viewer */}
        <path d={poly([x, top], [x + w, top], [x + w - 4, top + 9], [x + 4, top + 9])} fill={CARD_TOP} />
        {kussenLos()}
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
