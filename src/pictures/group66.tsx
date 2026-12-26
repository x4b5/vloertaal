import { inhoudsbak, laatsteBlokje } from './echt/vijftiende';
import { vloervlak } from './echt/vakdingen';
import { duimstok, houtblok } from './echt/maten';
import type { JSX } from 'react';
import { PAL, type Pt } from './kit';

/**
 * Word pictures, group 66 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * "Length, area and volume" (u.numbers):
 *
 *  - de lengte: a long wooden block, a sky double arrow lying flat across its long front face; its long bottom edge in sky.
 *  - de breedte: the same block, the double arrow lying on its top face, from the front edge to the back edge.
 *  - de hoogte: the same block, the double arrow standing upright on its front face, from the bottom to the top.
 *  - de oppervlakte: a flat floor of light-blue tiles in rows, seen at a slant (length times width).
 *  - de inhoud: the same block, solid, built of sky-blue unit cubes, with three orange measuring arrows (length, width, height).
 *  - de centimeter: a plain yellow ruler with a few marks; one centimetre between two long marks is spanned by a sky arrow above it.
 *
 * Six silhouettes and colours: wood + flat arrow, wood + slanting arrow, wood + upright arrow,
 * flat blue grid, a blue block of cubes with three orange arrows, yellow strip with arrow.
 */

const pts = (p: Pt[]) => p.map(([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join(' ');

/** A double-headed dimension arrow from a to b. */
function DimArrow({ a, b, color = PAL.sky, width = 6.5, head = 11 }: { a: Pt; b: Pt; color?: string; width?: number; head?: number }) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const ux = (b[0] - a[0]) / len;
  const uy = (b[1] - a[1]) / len;
  const half = head * 0.78;
  const tip = (p: Pt, s: number): Pt[] => {
    const base: Pt = [p[0] - s * ux * head, p[1] - s * uy * head];
    return [p, [base[0] - uy * half, base[1] + ux * half], [base[0] + uy * half, base[1] - ux * half]];
  };
  return (
    <g>
      <path d={`M${a[0] + ux * head * 0.8} ${a[1] + uy * head * 0.8}L${b[0] - ux * head * 0.8} ${b[1] - uy * head * 0.8}`} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={pts(tip(a, -1))} fill={color} stroke={color} strokeWidth="3" strokeLinejoin="round" />
      <polygon points={pts(tip(b, 1))} fill={color} stroke={color} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

/** The wooden block of lengte, breedte and hoogte (and the size of the block of inhoud): front x 14–80, y 49–89, 30 deep (to x 104). */
const B = { x: 14, y: 49, w: 66, h: 40, dx: 24, dy: -18 };

/** The point a fraction `f` of the way from the block's front edge to its back edge, `along` units from the left. */
const back = (along: number, f: number): Pt => [B.x + along + B.dx * f, B.y + B.dy * f];

/** The block, with the measured edge `edge` drawn in sky blue. */
function Block({ edge }: { edge: 'length' | 'width' | 'height' }) {
  const { x, y, w, h, dx, dy } = B;
  const edges = {
    length: `M${x} ${y + h}H${x + w}`,
    width: `M${x + w} ${y}L${x + w + dx} ${y + dy}`,
    height: `M${x + w} ${y}V${y + h}`,
  };
  return (
    <g>
      {houtblok()}
      <path d={edges[edge]} stroke={PAL.sky} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "de lengte": the length — the long wooden block, a double arrow lying across its long front face.
  'w.lengte': () => (
    <g>
      <Block edge="length" />
      <DimArrow a={[B.x + 4, B.y + B.h / 2]} b={[B.x + B.w - 4, B.y + B.h / 2]} width={7} head={12} />
    </g>
  ),

  // "de breedte": the width — the same block, the double arrow lying on its top face, front edge to back edge.
  'w.breedte': () => (
    <g>
      <Block edge="width" />
      <DimArrow a={back(B.w / 2, -0.12)} b={back(B.w / 2, 1.12)} width={7} head={10} />
    </g>
  ),

  // "de hoogte": the height — the same block, the double arrow standing upright on its front face.
  'w.hoogte': () => (
    <g>
      <Block edge="height" />
      <DimArrow a={[B.x + B.w / 2, B.y + 4]} b={[B.x + B.w / 2, B.y + B.h - 4]} width={7} head={12} />
    </g>
  ),

  // "de oppervlakte": the area — a floor seen straight from above, its whole surface hatched in blue, with
  // a dimension arrow along its length and one along its width: length times width is the area.
  'w.oppervlakte': () => vloervlak(),

  // "de inhoud": the volume — the same block, but solid and filled, built up of sky-blue unit cubes
  // (a grid on its three faces: length times width times height), with three orange measuring arrows
  // along the outside: the length under the front, the height at the left, the width along the side.
  'w.inhoud': () => (
    <g>
      {inhoudsbak()}
      {laatsteBlokje()}
    </g>
  ),

  // "de centimeter": the centimetre — a plain yellow ruler with a few marks; one centimetre, between
  // two long marks, is spanned by a sky double arrow standing on those marks.
  'w.centimeter': () => (
    <g>
      {duimstok()}
      {/* The one centimetre */}
      <path d="M44 32V56M76 32V56" stroke={PAL.sky} strokeWidth="2.4" strokeLinecap="round" />
      <DimArrow a={[45, 42]} b={[75, 42]} width={6} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
