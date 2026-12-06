import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "het knipperlicht": the indicator — a blue car seen from the front: windscreen, bonnet, grille, two
  // headlights and at each outer corner a small orange indicator. The one on the left is lit, with short
  // orange rays; the one on the right is off.
  'w.knipperlicht': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={48} ry={4} />
      {/* The wheels under the body */}
      <rect x="20" y="84" width="16" height="20" rx="2.4" fill={PAL.slateDark} />
      <rect x="84" y="84" width="16" height="20" rx="2.4" fill={PAL.slateDark} />
      {/* The cabin and the windscreen */}
      <path d="M32 58L40 34Q41 31 45 31H75Q79 31 80 34L88 58Z" fill={PAL.blue} />
      <path d="M38 56L44 37Q45 35 47 35H73Q75 35 76 37L82 56Z" fill={PAL.ice} />
      <path d="M46 52L54 38" stroke={PAL.white} strokeWidth="2.6" opacity=".7" />
      {/* The mirrors */}
      <rect x="24" y="50" width="10" height="7" rx="2" fill={PAL.blueShade} />
      <rect x="86" y="50" width="10" height="7" rx="2" fill={PAL.blueShade} />
      {/* The body */}
      <path d="M18 64Q18 57 26 56H94Q102 57 102 64V88Q102 92 98 92H22Q18 92 18 88Z" fill={PAL.blue} />
      <path d="M94 56Q102 57 102 64V88Q102 92 98 92H92Z" fill={PAL.blueShade} />
      {/* The grille and the bumper */}
      <rect x="44" y="70" width="32" height="9" rx="2" fill={PAL.slate} />
      <rect x="22" y="84" width="76" height="7" rx="2" fill={PAL.slateDark} />
      {/* The headlights */}
      <path d="M26 66H40V74H28Q26 74 26 72Z" fill={PAL.yellowShine} />
      <path d="M80 66H94V72Q94 74 92 74H80Z" fill={PAL.yellowShine} />
      {/* The indicators: the left one lit, the right one off */}
      <circle cx="21.5" cy="70" r="9" fill={PAL.orangeLight} opacity=".45" />
      <path d="M19 64H26V76H19Q18 76 18 75V65Q18 64 19 64Z" fill={PAL.orange} />
      <path d="M20.6 66.4V73" stroke={PAL.yellowShine} strokeWidth="2" />
      <path d="M94 64H101Q102 64 102 65V75Q102 76 101 76H94Z" fill={PAL.orangeShade} />
      <g stroke={PAL.orange} strokeWidth="3.2">
        <path d="M11 61L6 57" />
        <path d="M10 70H4" />
        <path d="M11 79L6 83" />
      </g>
      <Shine d="M28 60H50" width={2.4} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
