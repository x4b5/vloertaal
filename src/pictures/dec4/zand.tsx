import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

/** Sand: the light colour of cardboard's lid, its shade the cardboard itself. */
const SAND = PAL.cardLight;
const SAND_SHADE = PAL.card;

export default {
  // "zand erover" (literally: sand over it): let it rest, forget it — a small shovel tipping a stream
  // of sand onto a heap; under the heap only the corner of something broken still shows.
  'w.zand': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={54} cy={104} rx={46} ry={4} />
      {/* The broken thing being covered: the corner of a red crate */}
      <path d="M68 90L78 84L84 96L74 100Z" fill={PAL.red} />
      <path d="M78 84L84 96L86 94L80 82Z" fill={PAL.redShade} />
      {/* The heap of sand */}
      <Shade color={SAND_SHADE} opacity={1} at={[90, 96, 26, 30]}>
        <path d="M10 102Q18 82 36 72Q50 64 60 70Q72 78 82 94Q86 100 90 102Z" fill={SAND} />
      </Shade>
      <path d="M22 92Q28 84 34 82M44 88Q48 84 52 84" fill="none" stroke={SAND_SHADE} strokeWidth="1.6" />
      {/* The stream of sand, and a few grains on their way */}
      <path d="M68 40Q62 52 60 68L54 68Q58 52 64 38Z" fill={SAND} />
      <path d="M66 40Q62 52 60 68L57.6 68Q60 52 64.6 39.4Z" fill={SAND_SHADE} />
      {[[70, 54], [52, 58], [72, 64], [50, 46]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill={SAND_SHADE} />)}
      {/* The shovel: its blade tipped down to the left, the handle up to the right */}
      <path d="M58 32L80 20L92 36L74 46Q66 48 62 42Z" fill={PAL.steel} />
      <path d="M80 20L92 36L86 39.4L76 24Z" fill={PAL.steelDark} />
      <path d="M62 40Q66 44 72 42" fill="none" stroke={SAND} strokeWidth="3" />
      <path d="M87 29L104 16" stroke={PAL.wood} strokeWidth="6" />
      <path d="M100 19L109 12" stroke={PAL.slate} strokeWidth="8" />
      <Shine d="M64 34L76 27" width={2.4} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
