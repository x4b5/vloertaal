import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de bedrijfspas": the company ID card — Bram holds up the card on his lanyard to show it: a white card
  // with the company's orange mark, a photo of a face (a head and shoulders, no features) and two grey
  // lines for his name.
  'w.bedrijfspas': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust
        who="bram" x={44} y={128} scale={0.66} expr="pleased"
        reach={[
          {
            side: 'r', pose: 'pinch', x: 81, y: 101, rotate: 6, scale: 0.6, elbow: [94, 122],
            hold: (
              <g transform="translate(9 3)">
                {/* The lanyard's loop hangs down behind the card */}
                <path d="M69 48C60 34 49 41 51 56C52.6 68 55 80 60 88C63 92 66 88 65 80" fill="none" stroke={PAL.sky} strokeWidth="2.6" />
                <rect x="58" y="50" width="46" height="32" rx="2" fill={PAL.paperShade} transform="translate(1.6 2)" />
                <rect x="58" y="50" width="46" height="32" rx="2" fill={PAL.white} />
                <rect x="66" y="47" width="10" height="5" rx="1" fill={PAL.steel} />
                {/* The photo */}
                <rect x="62" y="56" width="16" height="20" rx="1" fill={PAL.ice} />
                <circle cx="70" cy="63" r="4.6" fill={PAL.skyShade} />
                <path d="M63 76Q63 69 70 69Q77 69 77 76Z" fill={PAL.skyShade} />
                {/* The company mark and the name lines */}
                <rect x="88" y="55" width="11" height="9" rx="1.4" fill={PAL.orange} />
                <path d="M83 70H99M83 76H95" stroke={PAL.line} strokeWidth="2.4" />
              </g>
            ),
          },
        ]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
