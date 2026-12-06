import type { JSX } from 'react';
import { Ground, PAL, Shine, type Pt } from './kit';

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

/** A lighter step of the cardboard / wood colour (tekenstijl.md palette table). */
const WOOD_TOP = '#f0c48a';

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
  const top: Pt[] = [[x, y], [x + w, y], [x + w + dx, y + dy], [x + dx, y + dy]];
  const side: Pt[] = [[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]];
  const edges = {
    length: `M${x} ${y + h}H${x + w}`,
    width: `M${x + w} ${y}L${x + w + dx} ${y + dy}`,
    height: `M${x + w} ${y}V${y + h}`,
  };
  return (
    <g>
      <Ground cx={64} cy={90} rx={48} ry={6} />
      <polygon points={pts(side)} fill={PAL.cardDark} stroke={PAL.cardDark} strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points={pts(top)} fill={WOOD_TOP} stroke={WOOD_TOP} strokeWidth="1.5" strokeLinejoin="round" />
      <rect x={x} y={y} width={w} height={h} fill={PAL.card} />
      <path d={edges[edge]} stroke={PAL.sky} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** A slanted grid face: corner o, step u along one side (n times), step v along the other (m times). */
function Grid({ o, u, v, n, m, fill, line, width = 1.8 }: { o: Pt; u: Pt; v: Pt; n: number; m: number; fill: string; line: string; width?: number }) {
  const at = (i: number, j: number): Pt => [o[0] + u[0] * i + v[0] * j, o[1] + u[1] * i + v[1] * j];
  const lines: string[] = [];
  for (let i = 1; i < n; i += 1) lines.push(`M${pts([at(i, 0)])}L${pts([at(i, m)])}`);
  for (let j = 1; j < m; j += 1) lines.push(`M${pts([at(0, j)])}L${pts([at(n, j)])}`);
  return (
    <g>
      <polygon points={pts([at(0, 0), at(n, 0), at(n, m), at(0, m)])} fill={fill} stroke={fill} strokeWidth="1.2" strokeLinejoin="round" />
      <path d={lines.join('')} stroke={line} strokeWidth={width} strokeLinecap="round" />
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
  'w.oppervlakte': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The floor, its hatched surface */}
      <rect x="14" y="16" width="80" height="64" rx="1" fill={PAL.ice} />
      <g stroke={PAL.sky} strokeWidth="2">
        {Array.from({ length: 9 }, (_, i) => {
          const k = 14 + i * 16;
          return <path key={k} d={`M${Math.max(14, k - 64)} ${16 + Math.min(64, k - 14)}L${Math.min(94, k)} ${16 + Math.max(0, k - 94)}`} />;
        })}
      </g>
      <rect x="14" y="16" width="80" height="64" rx="1" fill="none" stroke={PAL.navy} strokeWidth="3" />
      {/* Length (under it) and width (beside it) */}
      <path d="M16 94H92M104 18V78" stroke={PAL.slate} strokeWidth="3.4" />
      <path d="M22 89L15 94L22 99M86 89L93 94L86 99M99 24L104 17L109 24M99 72L104 79L109 72" fill="none" stroke={PAL.slate} strokeWidth="3.4" />
      <path d="M14 86V102M94 86V102M98 16H112M98 80H112" stroke={PAL.line} strokeWidth="1.6" />
    </g>
  ),

  // "de inhoud": the volume — the same block, but solid and filled, built up of sky-blue unit cubes
  // (a grid on its three faces: length times width times height), with three orange measuring arrows
  // along the outside: the length under the front, the height at the left, the width along the side.
  'w.inhoud': () => {
    const { x, y, w, h, dx, dy } = B;
    const nx = 4;
    const ny = 2;
    const nz = 2;
    return (
      <g transform="translate(62 62) scale(0.9) translate(-60 -62)">
        <Ground cx={64} cy={90} rx={48} ry={6} />
        {/* The side, the top and the front, each with the lines of the unit cubes */}
        <Grid o={[x + w, y + h]} u={[dx / nz, dy / nz]} v={[0, -h / ny]} n={nz} m={ny} fill={PAL.skyShade} line={PAL.sky} width={1.8} />
        <Grid o={[x, y]} u={[w / nx, 0]} v={[dx / nz, dy / nz]} n={nx} m={nz} fill={PAL.ice} line={PAL.sky} width={1.8} />
        <Grid o={[x, y + h]} u={[w / nx, 0]} v={[0, -h / ny]} n={nx} m={ny} fill={PAL.sky} line={PAL.skyShade} width={1.8} />
        <Shine d={`M${x + 4} ${y + 5}V${y + 14}`} color={PAL.ice} width={2.6} opacity={0.9} />
        {/* The three measures */}
        <DimArrow a={[x, y + h + 10]} b={[x + w, y + h + 10]} color={PAL.orange} width={4.4} head={8} />
        <DimArrow a={[x - 7, y + h]} b={[x - 7, y]} color={PAL.orange} width={4.4} head={8} />
        <DimArrow a={[x + w + 7, y + h + 4]} b={[x + w + dx + 7, y + h + dy + 4]} color={PAL.orange} width={4.4} head={8} />
      </g>
    );
  },

  // "de centimeter": the centimetre — a plain yellow ruler with a few marks; one centimetre, between
  // two long marks, is spanned by a sky double arrow standing on those marks.
  'w.centimeter': () => (
    <g>
      <rect x="16" y="62" width="88" height="26" rx="3" fill={PAL.yellowShade} />
      <rect x="16" y="58" width="88" height="26" rx="3" fill={PAL.yellow} />
      {/* Long marks at the whole centimetres, short ones at the halves */}
      <path d="M44 58V78M76 58V78" stroke={PAL.ink} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M28 58V68M60 58V68M92 58V68" stroke={PAL.ink} strokeWidth="2.6" strokeLinecap="round" />
      {/* The one centimetre */}
      <path d="M44 34V56M76 34V56" stroke={PAL.sky} strokeWidth="3" strokeLinecap="round" />
      <DimArrow a={[45, 42]} b={[75, 42]} width={6} head={10} />
      <Shine d="M22 78H34" color={PAL.yellowShine} width={3} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
