import type { JSX } from 'react';
import { Arrow, Hand, Move, PAL, PINCH, SKIN, Shine, type Pt } from './kit';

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
 *  - the compasses (de passer): two thick steel legs from a dark hinge with a red handle, the needle
 *    in the middle of a dark circle on a small light-blue sheet, a short red pencil on the circle.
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
/** A darker step of terracotta: the side of the try square's reddish-wood stock. */
const CLAY_DARK = '#9c4322';
/** A light tint for paper, so it never carries the silhouette in white. */
const TINT = '#e3f5ff';
/** One unit of depth, going back to the top right (the slant of the approved tile cutter). */
const E: Pt = [0.6, -0.78];
/** Light from the top left: a face turned this way gets the top colour, the others the side colour. */
const LIGHT: Pt = [-0.6, -0.8];

const pts = (p: Pt[]) => p.map(([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join(' ');
/** The depth shift for something `t` deep. */
const dz = (t: number): Pt => [E[0] * t, E[1] * t];
/** A point in the room (x right, y down, z back) on the picture. */
const P = (x: number, y: number, z: number): Pt => [x + E[0] * z, y + E[1] * z];

/** A bar from a to b (its centre line), `w` wide, as four corners. */
const bar = (a: Pt, b: Pt, w: number): Pt[] => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const nx = (-(b[1] - a[1]) / len) * (w / 2);
  const ny = ((b[0] - a[0]) / len) * (w / 2);
  return [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]];
};


/**
 * A flat convex shape `p` standing up, given thickness `d` (its depth shift): the faces along its
 * edges that turn to the viewer, light where they face the light, then the front.
 */
function Extrude({ p, d, front, top, side }: { p: Pt[]; d: Pt; front: string; top: string; side: string }) {
  const cx = p.reduce((s, q) => s + q[0], 0) / p.length;
  const cy = p.reduce((s, q) => s + q[1], 0) / p.length;
  const faces = p.flatMap((a, i) => {
    const b = p[(i + 1) % p.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    let n: Pt = [(b[1] - a[1]) / len, -(b[0] - a[0]) / len];
    if (n[0] * ((a[0] + b[0]) / 2 - cx) + n[1] * ((a[1] + b[1]) / 2 - cy) < 0) n = [-n[0], -n[1]];
    if (n[0] * d[0] + n[1] * d[1] <= 0) return [];
    const fill = n[0] * LIGHT[0] + n[1] * LIGHT[1] > 0.3 ? top : side;
    const quad: Pt[] = [a, b, [b[0] + d[0], b[1] + d[1]], [a[0] + d[0], a[1] + d[1]]];
    return [<polygon key={i} points={pts(quad)} fill={fill} stroke={fill} strokeWidth="1.2" strokeLinejoin="round" />];
  });
  return (
    <g>
      {faces}
      <polygon points={pts(p)} fill={front} stroke={front} strokeWidth="1.2" strokeLinejoin="round" />
    </g>
  );
}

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

/** A brass rivet or screw head at (x, y). */
const Rivet = ({ x, y, r = 3.4 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={PAL.yellowShade} />
    <circle cx={x - 0.6} cy={y - 0.6} r={r * 0.62} fill={PAL.yellow} />
  </g>
);

/** A red pencil, its point at `tip`, lying along `ang` degrees (0 = the point on the left). */
function Pencil({ tip, ang, len = 52 }: { tip: Pt; ang: number; len?: number }) {
  return (
    <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${ang})`}>
      <rect x="11" y="-4.5" width={len - 11} height="9" rx="2.5" fill={PAL.redShade} />
      <path d={`M11 -4.5H${len - 2.5}Q${len} -4.5 ${len} -2V0H11Z`} fill={PAL.red} />
      <path d="M11 -4.5V4.5L0 0Z" fill={PAL.card} stroke={PAL.card} strokeWidth="1" strokeLinejoin="round" />
      <path d="M11 -4.5V0H0Z" fill={WOOD_LIGHT} />
      <path d="M4.2 -1.7V1.7L-0.5 0Z" fill={PAL.ink} stroke={PAL.ink} strokeWidth="1" strokeLinejoin="round" />
    </g>
  );
}

/** A point on the circle of radius r round c, at `deg` degrees (0 = right, negative = up). */
const onArc = (c: Pt, r: number, deg: number): Pt => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] + r * Math.sin((deg * Math.PI) / 180)];

/** The steel faces of a thin blade (front, light top edge, dark side edge). */
const STEEL = { d: dz(3), front: PAL.steel, top: PAL.mist, side: PAL.slate };

/** The plank the three squares are used on, seen from above: its light top and its front edge (at y 78). */
const OnPlank = () => (
  <g>
    <rect x="9" y="30" width="108" height="62" rx="2" fill="#000" opacity=".12" />
    <rect x="4" y="24" width="112" height="56" rx="1.5" fill={WOOD_LIGHT} />
    <rect x="4" y="78" width="112" height="10" rx="1.5" fill={PAL.card} />
    <path className="pic-fine" d="M10 40H40M60 52H110M14 64H50" stroke={PAL.card} strokeWidth="1.4" opacity=".7" />
  </g>
);

export default {
  // "de winkelhaak": the try square (round 8, 5 December 2026) — at work on a plank seen from above:
  // the reddish-wood stock lies against the plank's front edge, the steel blade goes straight across
  // the plank, and a red pencil has drawn a dark line along it, square to the edge: a small square
  // mark sits in the corner between line and edge. Before, the square alone: two blocks in a corner.
  'w.winkelhaak': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <OnPlank />
      {/* The pencil line along the blade, and the square mark in its corner */}
      <path d="M43 78V30" stroke={PAL.slateDark} strokeWidth="3.4" />
      <path d="M43 68H53V78" fill="none" stroke={PAL.slateDark} strokeWidth="2.4" />
      {/* The steel blade across the plank, then the stock against the edge */}
      <rect x="28" y="14" width="13" height="72" rx="1.4" fill={PAL.steel} stroke={PAL.slate} strokeWidth="1.6" paintOrder="stroke" />
      <Shine d="M31 20V76" width={2.4} />
      <rect x="20" y="78" width="60" height="16" rx="2" fill={PAL.clay} stroke={CLAY_DARK} strokeWidth="2" paintOrder="stroke" />
      <rect x="20" y="88" width="60" height="6" rx="1.6" fill={PAL.clayShade} />
      <Rivet x={34} y={85} />
      <Rivet x={66} y={85} />
      <Pencil tip={[43, 34]} ang={-58} len={50} />
    </g>
  ),

  // "de verstekhaak": the mitre square (round 8, 5 December 2026) — on the same plank: the blue stock
  // lies against the front edge, the steel blade goes off from it slanting at 45 degrees, and a red
  // pencil has drawn the slanting line along it; a small arc marks the 45 degree angle at the edge.
  'w.verstekhaak': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <OnPlank />
      {/* The slanting pencil line and the arc of its angle */}
      <path d="M74 78L30 34" stroke={PAL.slateDark} strokeWidth="3.4" />
      <path d="M60 78A14 14 0 0 1 64.1 68.1" fill="none" stroke={PAL.slateDark} strokeWidth="2.4" />
      {/* The blade at 45 degrees, then the stock */}
      <polygon points={pts(bar([62, 86], [20, 44], 13))} fill={PAL.steel} stroke={PAL.slate} strokeWidth="1.6" paintOrder="stroke" />
      <Shine d="M24 44L58 78" width={2.4} />
      <rect x="54" y="78" width="54" height="16" rx="2" fill={PAL.blue} stroke={PAL.blueShade} strokeWidth="2" paintOrder="stroke" />
      <rect x="54" y="88" width="54" height="6" rx="1.6" fill={PAL.blueShade} />
      <Rivet x={68} y={85} />
      <Rivet x={96} y={85} />
      <Pencil tip={[34, 38]} ang={-45} len={50} />
    </g>
  ),

  // "de zwaaihaak": the sliding bevel (round 8, 5 December 2026) — on the same plank: the orange
  // handle lies against the front edge, the slotted steel blade stands open from its end at an odd
  // angle, held by a big brass wing nut; a two-headed arc arrow between handle and blade: you set the
  // angle you want. No pencil: the tool you set, not the line.
  // On the intro card the blade swings open round the wing nut to its angle.
  'w.zwaaihaak': () => {
    const pivot: Pt = [26, 86];
    const ang = -62;
    const end = onArc(pivot, 76, ang);
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <OnPlank />
        {/* The arc arrow between handle and blade, a head at both ends */}
        <path d={`M${pts([onArc(pivot, 40, -8)])}A40 40 0 0 0 ${pts([onArc(pivot, 40, ang + 10)])}`} fill="none" stroke={PAL.sky} strokeWidth="5" />
        <polygon points={pts([onArc(pivot, 40, -2), onArc(pivot, 31, -12), onArc(pivot, 49, -12)])} fill={PAL.sky} stroke={PAL.sky} strokeWidth="2" />
        <polygon points={pts([onArc(pivot, 40, ang + 4), onArc(pivot, 31, ang + 14), onArc(pivot, 49, ang + 14)])} fill={PAL.sky} stroke={PAL.sky} strokeWidth="2" />
        <Move kind="turn" turn={44} at={pivot}>
          <polygon points={pts(bar(pivot, end, 13))} fill={PAL.steel} stroke={PAL.slate} strokeWidth="1.6" paintOrder="stroke" />
          <path d={`M${pts([onArc(pivot, 22, ang)])}L${pts([onArc(pivot, 62, ang)])}`} stroke={PAL.slateDark} strokeWidth="4" />
        </Move>
        {/* The handle against the edge */}
        <rect x="18" y="78" width="88" height="16" rx="2" fill={PAL.orange} stroke={PAL.orangeShade} strokeWidth="2" paintOrder="stroke" />
        <rect x="18" y="88" width="88" height="6" rx="1.6" fill={PAL.orangeShade} />
        {/* The big brass wing nut that locks the angle */}
        <path d={`M${pivot[0] - 3} ${pivot[1] - 2}Q${pivot[0] - 18} ${pivot[1] - 14} ${pivot[0] - 16} ${pivot[1] + 2}Q${pivot[0] - 14} ${pivot[1] + 10} ${pivot[0] - 3} ${pivot[1] + 4}Z`} fill={PAL.yellowShade} />
        <path d={`M${pivot[0] + 3} ${pivot[1] - 2}Q${pivot[0] + 18} ${pivot[1] - 14} ${pivot[0] + 16} ${pivot[1] + 2}Q${pivot[0] + 14} ${pivot[1] + 10} ${pivot[0] + 3} ${pivot[1] + 4}Z`} fill={PAL.yellow} />
        <circle cx={pivot[0]} cy={pivot[1]} r="6.4" fill={PAL.yellowShade} />
        <circle cx={pivot[0] - 1} cy={pivot[1] - 1} r="4.2" fill={PAL.yellow} />
      </g>
    );
  },

  // "het kruishout": the marking gauge — at work on a plank, seen from above: the light plank with its
  // front edge towards us, the gauge lying across it as a dark wooden cross (kruis-hout): a stick from
  // the back of the plank to past its front edge, through a wide block (the fence) that rests against
  // the plank's front edge, a brass screw that locks it. The dark line the stick's steel pin has
  // scratched runs along the plank, parallel to the edge, from the left end to the pin.
  // An arrow over the plank shows the way it goes (round 8, 5 December 2026: the line it leaves must read).
  // On the intro card: the gauge slides along the plank from the left, scratching its line.
  'w.kruishout': () => {
    const gx = 76;
    const line = 47;
    return (
      <g>
        {/* The shadow and the plank: its top seen from above, its front edge */}
        <rect x="15" y="40" width="96" height="58" rx="2" fill="#000" opacity=".12" />
        <rect x="10" y="34" width="96" height="46" rx="1.5" fill={WOOD_LIGHT} />
        <rect x="10" y="78" width="96" height="12" rx="1.5" fill={PAL.card} />
        <rect x="10" y="78" width="96" height="2.4" fill={PAL.cardShade} opacity=".6" />
        <path className="pic-fine" d="M16 58H60M30 68H98M22 40.5H52" stroke={PAL.card} strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
        {/* The scratched line, from the plank's left end up to the pin */}
        <Move kind="grow" grow={0.25}>
          <path d={`M14 ${line}H${gx}`} stroke={PAL.ink} strokeWidth="4.2" strokeLinecap="round" />
        </Move>
        {/* The way it goes: along the edge, to the right */}
        <Arrow from={[14, 22]} to={[72, 22]} color={PAL.sky} width={6} head={11} />
        <Move kind="from" dx={-30}>
          {/* The stick: lying on the plank from just behind the line to past the front edge */}
          <rect x={gx - 6} y="38" width="12" height="70" rx="1.5" fill={PAL.woodShade} stroke={PAL.brown} strokeWidth="1.6" paintOrder="stroke" />
          <rect x={gx - 6} y="38" width="5" height="70" rx="1.2" fill={PAL.wood} />
          {/* The steel pin under the stick's end, on the line */}
          <circle cx={gx} cy={line} r="2.6" fill={PAL.mist} stroke={PAL.steelDark} strokeWidth="1.2" />
          {/* The fence: a wide block against the plank's front edge (its top, then its front face) */}
          <rect x={gx - 24} y="76" width="48" height="12" rx="1.5" fill={PAL.cardDark} stroke={PAL.wood} strokeWidth="2" paintOrder="stroke" />
          <rect x={gx - 24} y="87" width="48" height="13" rx="1.5" fill={PAL.brown} stroke={PAL.wood} strokeWidth="2" paintOrder="stroke" />
          <path d={`M${gx - 21} 79H${gx - 6}`} stroke={PAL.wood} strokeWidth="2.2" strokeLinecap="round" opacity=".9" />
          {/* The stick's end coming out through the fence */}
          <rect x={gx - 6} y="100" width="12" height="7" rx="1.2" fill={PAL.woodShade} stroke={PAL.brown} strokeWidth="1.6" paintOrder="stroke" />
          {/* The brass screw that locks the fence on the stick */}
          <Rivet x={gx + 15} y={82} r={4.6} />
        </Move>
      </g>
    );
  },

  // "de passer": the compasses — two thick steel legs from a hinge with a red handle on top, the
  // needle leg standing in the middle of a dark circle, the pencil leg on the circle it has drawn.
  'w.passer': () => {
    const c: Pt = [52, 88];
    const ax: Pt = [24, 0];
    const ay: Pt = [7, -9.5];
    const at = (deg: number): Pt => {
      const t = (deg * Math.PI) / 180;
      return [c[0] + ax[0] * Math.cos(t) + ay[0] * Math.sin(t), c[1] + ax[1] * Math.cos(t) + ay[1] * Math.sin(t)];
    };
    const circle = Array.from({ length: 41 }, (_, i) => at(25 + i * 8.4));
    const pen = at(25);
    const hinge: Pt = [64, 26];
    const needle: Pt = [c[0], c[1] - 6];
    const lead: Pt = [pen[0] - 3.4, pen[1] - 20];
    const legD = dz(3.4);
    const sheet: Pt[] = [[20, 102], [80, 102], [96, 76], [36, 76]];
    return (
      <g>
        <polygon points={pts(sheet.map(([x, y]) => [x, y + 3] as Pt))} fill={PAL.ice} stroke={PAL.ice} strokeWidth="2" strokeLinejoin="round" />
        <polygon points={pts(sheet)} fill={TINT} stroke={TINT} strokeWidth="2" strokeLinejoin="round" />
        {/* The circle: the last stretch the pencil drew grows towards it */}
        <polyline points={pts(circle.slice(3))} fill="none" stroke={PAL.slate} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        <Move kind="grow" grow={0.05}>
          <polyline points={pts(circle.slice(0, 4).reverse())} fill="none" stroke={PAL.slate} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        </Move>
        {/* The compasses turn round the needle point, the pencil drawing the arc */}
        <Move kind="turn" turn={-20} at={c}>
          {/* The needle leg */}
          <Extrude p={bar(hinge, needle, 13)} {...STEEL} d={legD} />
          <path d={`M${needle[0]} ${needle[1] - 2}L${pts([c])}`} stroke={PAL.slateDark} strokeWidth="3" strokeLinecap="round" />
          {/* The pencil leg, holding a short red pencil at its foot */}
          <Extrude p={bar(hinge, lead, 13)} {...STEEL} d={legD} />
          <Pencil tip={pen} ang={-98} len={24} />
          <Shine d={`M${hinge[0] - 6} ${hinge[1] + 14}L${hinge[0] - 10} ${hinge[1] + 36}`} width={2.6} />
          {/* Handle and hinge */}
          <rect x={hinge[0] - 5} y={hinge[1] - 19} width="10" height="15" rx="3.5" fill={PAL.red} />
          <rect x={hinge[0] + 0.6} y={hinge[1] - 19} width="4.4" height="15" rx="2" fill={PAL.redShade} />
          <circle cx={hinge[0]} cy={hinge[1]} r="10" fill={PAL.slate} />
          <circle cx={hinge[0] - 2} cy={hinge[1] - 2} r="3.6" fill={PAL.steel} />
        </Move>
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
    const ang = -64;
    const t = (ang * Math.PI) / 180;
    // The hand holds the pencil between thumb and index finger (hands of 5 December 2026, pose
    // "pinch"): PINCH of the hand's box lies on the pencil, 21 from its point; turned so the pencil
    // runs through the pinch as in the kit.
    const pin: Pt = [tip[0] + Math.cos(t) * 21, tip[1] + Math.sin(t) * 21];
    const s = 0.88;
    const rot = ang - 62;
    const r = (rot * Math.PI) / 180;
    const wrist: Pt = [pin[0] - s * (PINCH[0] * Math.cos(r) - PINCH[1] * Math.sin(r)), pin[1] - s * (PINCH[0] * Math.sin(r) + PINCH[1] * Math.cos(r))];
    return (
      <g>
        {footprint(plank.x0, plank.x1, plank.y1, plank.z0, plank.z1)}
        <Slab {...plank} top={WOOD_LIGHT} front={PAL.card} side={PAL.cardShade} />
        {/* The pencil line: from the left edge to the point, square across the plank */}
        <Move kind="grow" grow={0.25}>
          <path d={`M${pts([P(plank.x0 + 1, plank.y0, lz)])}L${pts([tip])}`} stroke={PAL.slate} strokeWidth="3.4" strokeLinecap="round" />
        </Move>
        <Move kind="from" dx={-32}>
          <Pencil tip={tip} ang={ang} len={50} />
          {/* The hand round the pencil, the arm in an orange sleeve going off to the right */}
          <Hand pose="pinch" x={wrist[0]} y={wrist[1]} rotate={rot} scale={s} skin={SKIN.bram} sleeve={[PAL.orange, PAL.orangeShade]} />
        </Move>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
