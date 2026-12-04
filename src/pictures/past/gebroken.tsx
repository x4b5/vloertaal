import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

/** A light glass tint, with the sky blue as its edge (so it reads on the white card). */
const GLASS = '#e3f5ff';

/** A shard of glass lying on the floor: the piece and its darker edge underneath. */
const shard = (d: string, key: string) => (
  <g key={key}>
    <path d={d} fill={PAL.sky} transform="translate(0 2)" />
    <path d={d} fill={GLASS} />
  </g>
);

export default {
  // "gebroken": broken — a drinking glass broken in two on the floor: the bottom half still
  // standing with a jagged edge, the top half with its round rim lying on its side next to it,
  // small pieces round them and a little water spilt.
  'w.gebroken': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={103} rx={52} ry={5} />
      {/* A little water on the floor */}
      <ellipse cx="58" cy="101" rx="36" ry="5" fill={PAL.ice} opacity=".7" />
      {/* The bottom of the glass, standing, with a jagged top */}
      <Shade color={PAL.sky} opacity={0.45} at={[58, 80, 7, 30]}>
        <path d="M22 54L28 60L33 50L38 58L44 49L49 57L54 52L58 56L54 98Q53.6 101 50.6 101H29.4Q26.4 101 26 98Z" fill={GLASS} />
      </Shade>
      <path d="M22 54L28 60L33 50L38 58L44 49L49 57L54 52L58 56" fill="none" stroke={PAL.sky} strokeWidth="1.8" />
      <path d="M26.6 92H53.4" stroke={PAL.ice} strokeWidth="2.2" />
      <Shine d="M29 64L31 90" width={3} opacity={0.9} />
      {/* The top of the glass, lying on its side: the round rim to the right, the jagged edge left */}
      <g transform="rotate(-6 88 86)">
        <Shade color={PAL.sky} opacity={0.4} at={[88, 100, 30, 8]}>
          <path d="M66 74L71 79L67 84L72 89L67 94L71 99L110 101V73Z" fill={GLASS} />
        </Shade>
        <path d="M66 74L71 79L67 84L72 89L67 94L71 99" fill="none" stroke={PAL.sky} strokeWidth="1.8" />
        <ellipse cx="110" cy="87" rx="5" ry="14" fill={PAL.ice} />
        <ellipse cx="110" cy="87" rx="2.6" ry="10" fill={GLASS} />
        <Shine d="M76 77H100" width={2.6} opacity={0.9} />
      </g>
      {/* Small pieces */}
      {shard('M8 98L16 90L22 97L14 102Z', 'a')}
      {shard('M60 102L68 99L66 106Z', 'b')}
      {shard('M34 106L41 103L42 108Z', 'c')}
    </g>
  ),
} as Record<string, () => JSX.Element>;
