import { muurstuk } from '../echt/kratten';
import type { JSX } from 'react';
import { PAL } from '../kit';

/**
 * The strokes of a digit, centred on (0, 0): about 18 wide and 26 tall, the same strokes as the
 * number labels of l.counting (src/pictures/group35.tsx). Kept here, so this picture does not pull
 * in that group.
 */
const DIGIT: Readonly<Record<string, string>> = {
  '1': 'M-5 -8L2 -13V13',
  '2': 'M-8 -6Q-8 -13 0 -13Q8 -13 8 -6Q8 0 0 5L-9 13H9',
};

export default {
  // "het huisnummer": the house number (style B, 2 December 2026) — the front of a house: brick wall under
  // the edge of the roof and its gutter, the front door with a letterbox and a door handle, and next to
  // the door the blue enamel number plate with a white rim, as on Dutch houses, with the number 12 in
  // white strokes. A house number is one of the three cases where a picture shows digits (docs/tekenstijl.md
  // "No text in pictures": the number exception); before, two white blocks, and before that a white
  // plate with two dark slots, which looked like a wall socket.
  'w.huisnummer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {muurstuk()}
      {/* The front door in its frame: a window, the letterbox and the handle */}
      <rect x="14" y="40" width="34" height="70" rx="1" fill={PAL.paper} />
      <rect x="18" y="44" width="26" height="66" rx="1" fill={PAL.blueShade} />
      <rect x="21" y="48" width="20" height="18" rx="1" fill={PAL.ice} opacity=".8" />
      <rect x="23" y="78" width="16" height="4" rx="1" fill={PAL.yellowShade} />
      <rect x="36" y="88" width="5" height="3" rx="1" fill={PAL.yellow} />
      <g transform="translate(37 32) scale(.46)">
      {/* The number plate: blue enamel, a white rim, the number 12 */}
      <rect x="55" y="35" width="53" height="42" rx="3" fill={PAL.navyShade} transform="translate(0 3)" />
      <rect x="55" y="35" width="53" height="42" rx="3" fill={PAL.blue} />
      <rect x="58.5" y="38.5" width="46" height="35" rx="2" fill="none" stroke={PAL.white} strokeWidth="2" />
      {(['1', '2'] as const).map((d, i) => (
        <path
          key={d}
          d={DIGIT[d]}
          transform={`translate(${i ? 91 : 71.5} 56) scale(0.92)`}
          fill="none"
          stroke={PAL.white}
          strokeWidth="5.4"
        />
      ))}
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
