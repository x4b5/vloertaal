import type { JSX } from 'react';
import { Cross, Ground, PAL, Shade, Shine } from '../kit';
import { Figure } from '../bust';

export default {
  // "de staking": the strike — a city bus standing still with a red cross badge on it (it does not
  // run), and in front of it a worker holding up a picket sign on a stick (no text: a red-edged
  // board with grey lines).
  'w.staking': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={64} cy={104} rx={50} ry={4} />
      {/* The bus, from the side, its front to the left */}
      <rect x="38" y="34" width="74" height="58" rx="3" fill={PAL.redShade} transform="translate(0 2)" />
      <Shade color={PAL.redShade} opacity={1} at={[76, 98, 50, 12]}>
        <rect x="38" y="34" width="74" height="58" rx="3" fill={PAL.red} />
      </Shade>
      {/* The windscreen, the door, the side windows */}
      <path d="M40 44Q40 40 44 40H50V70H40Z" fill={PAL.ice} />
      <rect x="54" y="42" width="13" height="46" rx="1.2" fill={PAL.slate} />
      <path d="M60.5 44V86" stroke={PAL.ice} strokeWidth="1.6" opacity=".5" />
      <rect x="56" y="44" width="3.6" height="40" rx="1" fill={PAL.ice} />
      <rect x="61.4" y="44" width="3.6" height="40" rx="1" fill={PAL.ice} />
      <rect x="70" y="42" width="40" height="22" rx="1.6" fill={PAL.ice} />
      <path d="M90 42V64" stroke={PAL.red} strokeWidth="2.6" />
      <Shine d="M73 46H80" width={2.4} opacity={0.8} />
      <rect x="70" y="70" width="40" height="4" rx="1" fill={PAL.paper} opacity=".85" />
      {/* The wheels */}
      <circle cx="52" cy="93" r="10.4" fill={PAL.redShade} />
      <circle cx="98" cy="93" r="10.4" fill={PAL.redShade} />
      <circle cx="52" cy="94" r="8.6" fill={PAL.tyre} />
      <circle cx="98" cy="94" r="8.6" fill={PAL.tyre} />
      <circle cx="52" cy="94" r="3.4" fill={PAL.steel} />
      <circle cx="98" cy="94" r="3.4" fill={PAL.steel} />
      {/* It does not run */}
      <Cross x={96} y={26} r={14} />
      {/* The striker with the picket sign: the stick, the board with its depth edge, grey lines for its words */}
      <g transform="rotate(-5 35 50)">
      <path d="M35 50V30" stroke={PAL.woodShade} strokeWidth="3.4" />
      <rect x="13" y="12.6" width="44" height="21" rx="1.4" fill={PAL.paperShade} />
      <rect x="13" y="10" width="44" height="21" rx="1.4" fill={PAL.white} />
      <path d="M14.4 10H55.6Q57 10 57 11.4V29.6Q57 31 55.6 31H14.4Q13 31 13 29.6V11.4Q13 10 14.4 10ZM16.4 13.4V27.6H53.6V13.4Z" fill={PAL.red} fillRule="evenodd" />
      <path d="M21 18H49M21 24H42" stroke={PAL.line} strokeWidth="3" />
      </g>
      <Figure who="amina" x={26} y={104} s={0.7} step={0.15} expr="neutral" near={[[17, -82], [13, -78]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
