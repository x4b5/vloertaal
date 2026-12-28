import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "de aansprakelijkheidsverzekering" (a memory picture): the umbrella of an insurance over a television with a
  // broken screen, the thing of someone else that you knocked over.
  'w.aansprakelijkheidsverzekering': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={111} rx={42} ry={4} />
      {/* The umbrella: the stick behind the television, five panels */}
      <path d="M60 14V72" stroke={PAL.slate} strokeWidth="3.4" />
      <path d="M60 8V14" stroke={PAL.slate} strokeWidth="4" />
      <path d="M8 54Q12 14 60 12Q108 14 112 54Q103 46 94 54Q85 46 77 54Q69 46 60 54Q51 46 43 54Q35 46 26 54Q17 46 8 54Z" fill={PAL.blue} />
      <path d="M60 12Q30 20 26 54Q35 46 43 54Q45 26 60 12ZM60 12Q90 20 94 54Q85 46 77 54Q75 26 60 12Z" fill={PAL.blueShade} />
      {/* The television with its broken screen */}
      <path d="M44 108H76L70 101H50Z" fill={PAL.slateDark} />
      <rect x="24" y="62" width="72" height="42" rx="2" fill={PAL.slateDark} />
      <rect x="27" y="65" width="66" height="36" rx="1" fill={PAL.navy} />
      <path d="M66 80L56 65M66 80L80 65M66 80L93 84M66 80L74 101M66 80L50 101M66 80L27 78" fill="none" stroke={PAL.ice} strokeWidth="1.8" />
      <path d="M58 72L72 73L78 82L70 89L60 88L55 79Z" fill="none" stroke={PAL.ice} strokeWidth="1.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
