import type { JSX } from 'react';
import { Ground, Move, PAL, Shade, Shine } from '../kit';

export default {
  // "het glazuur": the glaze (a shiny, glassy layer on a tile or a cup) — a big mug of baked clay: the
  // bottom half still dull terracotta, the top half (and the handle) already glazed, glossy blue with
  // white glints and a few drips running down over the edge; a brush with blue glaze on its tip paints
  // on the next stroke at the edge of the glaze.
  // On the intro card the brush strokes down along the mug (three rounds: you keep brushing).
  'w.glazuur': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={54} cy={104} rx={34} ry={4} />
      {/* The handle, glazed */}
      <path d="M32 48Q16 48 16 60Q16 72 32 72" fill="none" stroke={PAL.skyShade} strokeWidth="8.4" />
      <path d="M32 48Q16 48 16 60Q16 72 32 72" fill="none" stroke={PAL.sky} strokeWidth="5.4" />
      {/* The mug: the dull clay body */}
      <Shade color={PAL.clayShade} opacity={1} at={[80, 78, 12, 40]}>
        <path d="M28 40H78V96Q78 102 72 102H34Q28 102 28 96Z" fill={PAL.clay} />
      </Shade>
      {/* The glaze over the top half, with drips running down over its edge */}
      <Shade color={PAL.skyShade} opacity={1} at={[80, 52, 12, 30]}>
        <path d="M28 40H78V70Q75.6 70 75 74Q74.4 80 72 80Q69.6 80 69 74Q68.6 70 64 70H52Q49.6 70 49 76Q48.4 82 46 82Q43.6 82 43 76Q42.4 70 38 70H28Z" fill={PAL.sky} />
      </Shade>
      {/* The rim and the opening */}
      <ellipse cx="53" cy="40" rx="25" ry="6" fill={PAL.skyShade} />
      <ellipse cx="53" cy="40.6" rx="20.4" ry="4.2" fill={PAL.clayShade} />
      {/* The gloss: white glints on the glaze only */}
      <Shine d="M34 50V64" width={3.6} opacity={0.85} />
      <Shine d="M40 49V54" width={3} opacity={0.75} />
      {/* The brush, its blue tip at the edge of the glaze */}
      <Move kind="from" dy={-22}>
        <g transform="translate(78 70) rotate(-48)">
          <path d="M22 -3.4L50 -2.4Q53 -2.2 53 0Q53 2.2 50 2.4L22 3.4Z" fill={PAL.wood} />
          <path d="M22 0.6L50 0.8Q53 0.6 53 0Q53 2.2 50 2.4L22 3.4Z" fill={PAL.woodShade} />
          <rect x="13" y="-4.6" width="10" height="9.2" rx="1.2" fill={PAL.steel} />
          <rect x="13" y="0.8" width="10" height="3.8" rx="1" fill={PAL.steelDark} opacity=".6" />
          <path d="M14 -4.4L2 -3Q0 -1.6 0 0Q0 1.6 2 3L14 4.4Z" fill={PAL.cardLight} />
          <path d="M6 -3.6L2 -3Q0 -1.6 0 0Q0 1.6 2 3L6 3.6Z" fill={PAL.sky} />
        </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
