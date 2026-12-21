import type { JSX } from 'react';
import { PAL } from '../kit';

/** The day of "vanmiddag" (beeld2/vanmiddag.tsx): the horizon line and the sun's path over it as
 *  a dashed arc, morning on the left, evening on the right. */
const H = 96;
const R = 48;
const CX = 60;

export default {
  // "vanavond": this evening, tonight — the day of "vanmiddag": the horizon line with the sun's
  // path (dashed). Now the sun sets at its right end, half under the line, in an orange-red evening
  // sky; on the left the moon and a first star come up. The thing (the orange dot) sits on the line
  // by the setting sun. A memory picture ('hook').
  'w.vanavond': () => (
    <g strokeLinecap="round">
      {/* The evening sky: an orange-red glow round the setting sun */}
      <path d="M62 96A28 28 0 0 1 118 96Z" fill="#ffd9b5" />
      <path d="M68 96A22 22 0 0 1 112 96Z" fill={PAL.redLight} />
      <path d={`M${CX - R} ${H}A${R} ${R} 0 0 1 ${CX + R} ${H}`} fill="none" stroke={PAL.line} strokeWidth="2.6" strokeDasharray="5 5" />
      {/* The sun going down */}
      <path d="M90 74V68M75 81L71 77M105 81L109 77" stroke={PAL.orange} strokeWidth="4" />
      <path d="M77 96A13 13 0 0 1 103 96Z" fill={PAL.orange} />
      <path d="M90 96V83A13 13 0 0 1 103 96Z" fill={PAL.orangeShade} opacity=".45" />
      <path d="M6 96H114" stroke={PAL.line} strokeWidth="4" />
      {/* The moon and a first star */}
      <circle cx={28} cy={36} r={13} fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="2.6" paintOrder="stroke" />
      <path d="M30 26.5A9.6 9.6 0 1 0 34.6 43.8A7.6 7.6 0 1 1 30 26.5Z" fill={PAL.yellowLight} />
      <path d="M58 22L60 27L65 29L60 31L58 36L56 31L51 29L56 27Z" fill={PAL.yellowLight} stroke={PAL.yellowShade} strokeWidth="1.4" strokeLinejoin="round" />
      {/* The thing: the orange dot on the evening */}
      <circle cx={62} cy={H} r={9} fill={PAL.orange} stroke={PAL.white} strokeWidth="3" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
