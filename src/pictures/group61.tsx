import { passerding, tekenvel } from './echt/drieendertigste';
import { merkhout, merklijn, merkplank } from './echt/laatste';
import { hoekboog } from './echt/klusspul';
import { Timmerpotlood, meetplank, verstekhaakje, winkelhaakje, zwaaiBlad, zwaaiHeft } from './echt/klusspul';
import type { JSX } from 'react';
import { Arrow } from './kitMeer';
import { Move, PAL, SKIN, type Pt } from './kit';
import { WritingHand } from './handwerk';

/**
 * Word pictures, group 61 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * Lesson "Marking out" (u.ruwbouw): the carpenter's squares and marking tools, drawn like the tools
 * the owner approved. The three squares are flat tools (like the pincers and the folding ruler):
 * drawn face on with their thickness showing, no ground under them, each in its own shape and with
 * a handle of its own colour. The marking gauge, the compasses and the marking out are drawn in one
 * slanted view (like the tile cutter): a light top, a darker side, a ground shadow.
 *
 *  - the try square (de winkelhaak): a short thick reddish-wood stock standing up on the left, a
 *    long narrow steel blade straight out from its top to the right: a clean ┌.
 *  - the mitre square (de verstekhaak): a long steel blade lying level on top, a narrower blue
 *    stock hanging under its left part, slanting down to the right at 45 degrees: a ‾\ (a 7).
 *  - the sliding bevel (de zwaaihaak): a short orange handle, a long slotted steel blade swung open
 *    to an odd angle from a big brass knob at the handle's end (a V).
 *  - the marking gauge (het kruishout): at work on a light plank seen from above, a wooden cross: a
 *    brown stick lying across the plank, through a dark block (the fence) with a brass screw that
 *    rests against the plank's front edge, and the dark line its pin has scratched along the plank,
 *    parallel to the edge.
 *  - the compasses (de passer): two steel legs from a round joint with a ribbed grip, the needle in the
 *    middle of a dark circle on a sheet of squared paper, the lead on the circle.
 *  - to mark out (aftekenen): a plank seen from above, a hand in an orange sleeve holding a red
 *    pencil, drawing a dark line square across the top of the plank.
 *
 * The six stand side by side in a picture choice, so each has its own main shape and colour:
 * a red and steel ┌, a steel bar with a blue 45 degree leg under it (a 7), a steel blade swung open
 * from an orange handle (a V), a dark block on a plank with a stick and a line, grey legs on a
 * circle, a hand with an orange sleeve and a pencil on a plank.
 */

/** Light end grain and top of the wood. */
const WOOD_LIGHT = '#f0c48a';
/** One unit of depth, going back to the top right (the slant of the approved tile cutter). */
const E: Pt = [0.6, -0.78];

const pts = (p: Pt[]) => p.map(([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join(' ');
/** A point in the room (x right, y down, z back) on the picture. */
const P = (x: number, y: number, z: number): Pt => [x + E[0] * z, y + E[1] * z];

/** A box in the room from x0..x1, y0..y1 (y down), z0..z1 (back): its right side, top and front. */
function Slab({ x0, x1, y0, y1, z0, z1, top, front, side }: {
  x0: number; x1: number; y0: number; y1: number; z0: number; z1: number; top: string; front: string; side: string;
}) {
  const face = (q: Pt[], fill: string) => <polygon points={pts(q)} fill={fill} stroke={fill} strokeWidth="1" strokeLinejoin="round" />;
  return (
    <g>
      {face([P(x1, y0, z0), P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0)], side)}
      {face([P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1)], top)}
      {face([P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0)], front)}
    </g>
  );
}

/** The shadow of something lying on the floor: its footprint at height y, a little to the right. */
const footprint = (x0: number, x1: number, y: number, z0: number, z1: number) => (
  <polygon
    points={pts([P(x0, y, z0), P(x1, y, z0), P(x1, y, z1), P(x0, y, z1)].map(([x, yy]) => [x + 3, yy + 2.5] as Pt))}
    fill="#000"
    opacity=".14"
  />
);

export default {
  // "de winkelhaak": the try square (round 8, 5 December 2026) — at work on a plank seen from above:
  // the reddish-wood stock lies against the plank's front edge, the steel blade goes straight across
  // the plank, and a red pencil has drawn a dark line along it, square to the edge: a small square
  // mark sits in the corner between line and edge. Before, the square alone: two blocks in a corner.
  'w.winkelhaak': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {meetplank()}
      <path d="M44.6 77V30" stroke="#39434a" strokeWidth="1.8" />
      {winkelhaakje()}
      <Timmerpotlood x={45} y={38} h={-52} />
    </g>
  ),
  'w.verstekhaak': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {meetplank()}
      <path d="M78 77.5L30 29.5" stroke="#39434a" strokeWidth="1.8" />
      {verstekhaakje()}
      <Timmerpotlood x={43} y={42.4} h={-34} />
    </g>
  ),
  'w.zwaaihaak': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {meetplank()}
      {hoekboog()}
      <Move kind="turn" turn={44} at={[26, 86]}>
        {zwaaiBlad()}
      </Move>
      {zwaaiHeft()}
    </g>
  ),
  'w.kruishout': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {merkplank()}
      {/* The line the pin scratches */}
      <Move kind="grow" grow={0.25}>{merklijn()}</Move>
      <Arrow from={[22, 16]} to={[80, 28]} color={PAL.sky} width={6} head={11} />
      <Move kind="from" dx={-30} dy={-6}>{merkhout()}</Move>
    </g>
  ),
  'w.passer': () => {
    const c: Pt = [52, 88];
    const ax: Pt = [24, 0];
    const ay: Pt = [7, -9.5];
    const at = (deg: number): Pt => {
      const t = (deg * Math.PI) / 180;
      return [c[0] + ax[0] * Math.cos(t) + ay[0] * Math.sin(t), c[1] + ax[1] * Math.cos(t) + ay[1] * Math.sin(t)];
    };
    const circle = Array.from({ length: 41 }, (_, i) => at(25 + i * 8.4));
    return (
      <g>
        {tekenvel()}
        {/* The circle: the last stretch the lead drew grows towards it */}
        <polyline points={pts(circle.slice(3))} fill="none" stroke="#39434a" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        <Move kind="grow" grow={0.05}>
          <polyline points={pts(circle.slice(0, 4).reverse())} fill="none" stroke="#39434a" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        </Move>
        {/* The compasses turn round the needle point, the lead drawing the arc */}
        <Move kind="turn" turn={-20} at={c}>{passerding()}</Move>
      </g>
    );
  },

  // "aftekenen": to mark out, draw where you will cut — a plank seen from above; a hand in an
  // orange sleeve holds a red pencil and draws a dark line square across the top of the plank.
  // On the intro card: the hand draws the pencil across the plank from the left, the line growing behind it.
  'w.aftekenen': () => {
    const plank = { x0: 12, x1: 72, y0: 84, y1: 95, z0: 0, z1: 44 };
    const lz = 22;
    const tip = P(56, plank.y0, lz);
    return (
      <g>
        {footprint(plank.x0, plank.x1, plank.y1, plank.z0, plank.z1)}
        <Slab {...plank} top={WOOD_LIGHT} front={PAL.card} side={PAL.cardShade} />
        {/* The pencil line: from the left edge to the point, square across the plank */}
        <Move kind="grow" grow={0.25}>
          <path d={`M${pts([P(plank.x0 + 1, plank.y0, lz)])}L${pts([tip])}`} stroke={PAL.slate} strokeWidth="3.4" strokeLinecap="round" />
        </Move>
        <Move kind="from" dx={-32}>
          {/* The hand writing with the pencil, the arm in an orange sleeve going off to the right */}
          <WritingHand x={tip[0]} y={tip[1]} scale={0.78} skin={SKIN.bram} sleeve={[PAL.orange, PAL.orangeShade]} arm={90} pen={[PAL.red, PAL.redShade]} tip={PAL.card} />
        </Move>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
