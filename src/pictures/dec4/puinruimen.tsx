import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** A broken piece of brick: its top (lit), its front and its shaded side, as three polygons. */
const brick = (top: string, front: string, side: string, key: string) => (
  <g key={key}>
    <path d={side} fill={PAL.clayShade} />
    <path d={front} fill={PAL.clay} />
    <path d={top} fill={PAL.clayLight} />
  </g>
);

export default {
  // "puin ruimen" (literally: to clear rubble): to clean up the mess — a heap of broken bricks with
  // grey bits of mortar, and a shovel pushed in under it, a few pieces already on its blade.
  'w.puinruimen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={104} rx={52} ry={4} />
      {/* The heap: broken bricks and bits of mortar */}
      {brick('M14 88L24 84L36 86L28 90Z', 'M14 88L28 90V102L14 100Z', 'M28 90L36 86V98L28 102Z', 'a')}
      {brick('M34 90L44 86L56 88L48 92Z', 'M34 90L48 92V103L34 102Z', 'M48 92L56 88V100L48 103Z', 'b')}
      {brick('M22 74L32 70L42 73L32 77Z', 'M22 74L32 77L34 89L22 86Z', 'M32 77L42 73L44 84L34 89Z', 'c')}
      {brick('M40 74L50 70L58 74L48 78Z', 'M40 74L48 78L48 89L42 87Z', 'M48 78L58 74V86L48 89Z', 'd')}
      <path d="M30 62L38 58L44 62L36 66Z" fill={PAL.clayLight} />
      <path d="M30 62L36 66V72L30 70Z" fill={PAL.clay} />
      <path d="M36 66L44 62V68L36 72Z" fill={PAL.clayShade} />
      <path d="M12 102L16 96H20L22 102ZM56 102L58 97L63 98L64 103Z" fill={PAL.mist} />
      <path d="M44 70L47 66L51 68L49 71Z" fill={PAL.steel} />
      {/* The shovel: the blade pushed in at the foot of the heap, pieces on it, the handle up */}
      <path d="M58 92L84 86L90 100L64 104Z" fill={PAL.steel} />
      <path d="M58 92L84 86L85 89L59 95Z" fill={PAL.steelDark} />
      {brick('M64 92L72 89L78 91L70 94Z', 'M64 92L70 94V99L64 98Z', 'M70 94L78 91V96L70 99Z', 'e')}
      <path d="M86 92L100 36" stroke={PAL.wood} strokeWidth="5.4" />
      <path d="M89 80L86 92" stroke={PAL.steelDark} strokeWidth="6" />
      <path d="M100 36L101.6 29.6" stroke={PAL.slate} strokeWidth="5" />
      <path d="M94.6 28.4L108.6 31" stroke={PAL.slate} strokeWidth="5.4" />
      <Shine d="M96 46L99 34" width={1.8} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
