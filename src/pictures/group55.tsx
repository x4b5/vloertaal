import { spackmes } from './echt/tweeendertigste';
import './handwerk';
import { spaanMetSpecie } from './echt/ambacht';
import type { JSX } from 'react';
import { Arrow } from './kitMeer';
import { Ground, PAL, Shine, r1 } from './kit';

/**
 * Word pictures, group 55 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The lesson "Plastering" (u.afbouw): six tools of the plasterer. Where depth makes a tool clearer
 * it gets the slanted view of the approved tiling tools (a light top, a darker front and right
 * side, a shadow on the ground); the filling knife is flat, straight on.
 *
 *  - the plastering trowel (de stucspaan): a big flat grey steel plate seen at an angle, its thin
 *    edge showing, an arched wooden grip on two dark posts, a lump of plaster on its front corner
 *    (redrawn 20 November 2026 at the owner's request).
 *  - the hawk (de oplegspaan): a square blue board with a big heap of grey plaster on it, standing
 *    on the dark round handle under its middle.
 *  - the filling knife (het spackmes): straight on, a very wide grey blade across the top, a dark
 *    riveted neck and an orange handle with a hanging hole pointing down.
 *  - the straightedge (de rei): a long aluminium bar laid across a freshly plastered wall, the
 *    plaster smooth below it and still rough above, an orange arrow: it is pulled up (redrawn
 *    20 November 2026 at the owner's request).
 *  - the sponge float (de sponsspaan): seen from the side, a long thin green plate with a thick
 *    yellow sponge under it and a tall green arched grip on top.
 *  - the corner bead (het hoekprofiel): the perforated steel angle on the corner of a block wall,
 *    the lower part already plastered over, only its straight nose showing on the corner.
 *
 * The six stand side by side in a picture choice, so each has its own main shape and colour:
 * a big grey plate with a brown arch, a blue square on a stalk, a wide grey blade on an orange
 * handle, a long grey bar on a slant, a green and yellow float, and the corner of a wall with a perforated angle on it.
 */

/** The depth axis of the slanted view: one unit of depth goes this far right and up. */
const DX = 0.6;
const DY = -0.8;

const pts = (p: [number, number][]) => p.map(([a, b]) => `${a},${b}`).join(' ');

/** Fresh plaster on the trowel: a warm off-white. */
const PLASTER = '#e8dccb';
/** Rough plaster and the wall's side: one step darker. */
const PLASTER_DARK = '#cdbda6';

export default {
  // "de oplegspaan": the hawk — a square blue board with a big heap of grey plaster on it, standing
  // on the dark round handle under its middle.
  'w.oplegspaan': spaanMetSpecie,

  'w.spackmes': () => spackmes(),

  'w.hoekprofiel': () => {
    // The corner of a wall in the slanted view: the front face, the right face going back, the top.
    const [x0, x1, top, bottom, d] = [18, 60, 34, 104, 28];
    const [ox, oy] = [d * DX, d * DY];
    // The plaster covers the wall from the floor up to here; above it the bare blocks and the bead.
    const pl = 70;
    // The bead's wings: WF wide on the front, WD deep on the right face.
    const [wf, wd] = [11, 11];
    const [wx, wy] = [wd * DX, wd * DY];
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={60} cy={105} rx={48} ry={3.6} />
        {/* The bare blockwork: the front, the right face in shade, the top */}
        <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={PAL.mist} />
        <polygon points={pts([[x1, top], [x1 + ox, top + oy], [x1 + ox, bottom + oy], [x1, bottom]])} fill={PAL.steel} />
        <polygon points={pts([[x0, top], [x1, top], [x1 + ox, top + oy], [x0 + ox, top + oy]])} fill={PAL.paperShade} />
        <path d={`M${x0} ${top + 13}H${x1}M${x0} ${top + 26}H${x1}M38 ${top}V${top + 13}M28 ${top + 13}V${top + 26}M48 ${top + 13}V${top + 26}`} stroke={PAL.line} strokeWidth="1.6" />
        <path d={`M${x1} ${top + 13}L${x1 + ox} ${top + 13 + oy}M${x1} ${top + 26}L${x1 + ox} ${top + 26 + oy}`} stroke={PAL.steelDark} strokeWidth="1.6" />
        {/* The corner bead on the corner: a perforated steel wing on each face */}
        <rect x={x1 - wf} y={top} width={wf} height={bottom - top} fill={PAL.line} />
        <polygon points={pts([[x1, top], [x1 + wx, top + wy], [x1 + wx, bottom + wy], [x1, bottom]])} fill={PAL.steelDark} />
        {[42, 52, 62].map((y) => (
          <g key={y}>
            <ellipse cx={x1 - wf / 2} cy={y} rx={2.2} ry={3} fill={PAL.slate} />
            <ellipse cx={r1(x1 + wx / 2)} cy={r1(y + wy / 2)} rx={1.6} ry={3} fill={PAL.slateDark} />
          </g>
        ))}
        {/* The plaster over it all, from the floor up: on the front, on the right face, its top edge */}
        <rect x={x0} y={pl} width={x1 - x0} height={bottom - pl} fill={PLASTER} />
        <polygon points={pts([[x1, pl], [x1 + ox, pl + oy], [x1 + ox, bottom + oy], [x1, bottom]])} fill={PLASTER_DARK} />
        <path d={`M${x0} ${pl}H${x1}L${x1 + ox} ${pl + oy}`} fill="none" stroke={PAL.white} strokeWidth="2.2" />
        {/* The bead's rounded nose: a straight, light line on the corner, also through the plaster */}
        <path d={`M${x1} ${top + 1}V${bottom - 1}`} stroke={PAL.paper} strokeWidth="3.6" />
        <Shine d={`M${x0 + 5} ${pl + 8}V${pl + 26}`} width={2.6} opacity={0.7} />
        {/* The arrow points at the bead on the corner */}
        <Arrow from={[104, 96]} to={[72, 74]} color={PAL.orange} width={6} head={10} />
      </g>
    );
  },

} as Record<string, () => JSX.Element>;
