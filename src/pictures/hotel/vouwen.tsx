import type { JSX } from 'react';
import { CurveArrow, Hand, PAL, SKIN, Shade } from '../kit';

export default {
  // "vouwen": to fold — a white towel with blue stripes on a table, seen from above. Two hands hold the
  // corners of its right half and lay it over onto the left half: we see the lifted half's grey underside
  // coming over, and a dashed line on the table where it lay. The crease runs down the middle.
  'w.vouwen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The table */}
      <rect x="6" y="14" width="108" height="92" rx="2" fill={PAL.wood} />
      {/* Where the right half lay */}
      <rect x="62" y="26" width="42" height="68" rx="1.5" fill="none" stroke={PAL.cardLight} strokeWidth="2" strokeDasharray="3 4" />
      {/* The flat left half, its stripes near the end */}
      <rect x="18" y="28" width="44" height="66" rx="1.5" fill={PAL.paperShade} transform="translate(0 2.4)" />
      <rect x="18" y="26" width="44" height="68" rx="1.5" fill={PAL.white} />
      <path d="M25 27V93M31 27V93" stroke={PAL.sky} strokeWidth="2.6" />
      {/* The lifted half's shadow on the flat half */}
      <path d="M36 26H30V94H36Z" fill={PAL.line} opacity=".5" />
      {/* The right half, lifted at its far edge and coming over: its underside, the crease at the middle */}
      <Shade color={PAL.mist} opacity={1} at={[62, 60, 10, 70]}>
        <path d="M62 26Q50 22 36 18V102Q50 98 62 94Z" fill={PAL.paperShade} />
      </Shade>
      <path d="M42 20.4V99.6M47.6 22V98" stroke={PAL.sky} strokeWidth="2.4" opacity=".6" />
      <path d="M62 24V96" stroke={PAL.steel} strokeWidth="2" />
      <CurveArrow from={[98, 62]} to={[72, 62]} bend={-16} color={PAL.sky} width={5.4} head={10} />
      {/* The two hands holding the corners */}
      <Hand pose="pinch" x={58.2} y={23.4} rotate={-90} scale={0.6} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} arm={100} />
      <Hand pose="pinch" x={58.2} y={96.6} rotate={-90} mirror scale={0.6} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} arm={100} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
