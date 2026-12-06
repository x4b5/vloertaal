import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

export default {
  // "het naambordje": the name sign — up close: a brass name plate screwed to the brick wall beside a
  // front door (only the door's edge and its white frame on the left), with a small person's head and
  // shoulders on its left and the name as two dark lines (no letters); the doorbell under it.
  'w.naambordje': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The brick wall */}
      <rect x="10" y="10" width="100" height="100" rx="3" fill={PAL.clay} />
      <path d="M40 26H110M40 44H110M40 62H110M40 80H110M40 98H110M60 10V26M90 10V26M74 26V44M104 26V44M60 44V62M90 44V62M74 62V80M104 62V80M60 80V98M90 80V98M74 98V110" stroke={PAL.clayShade} strokeWidth="1.6" />
      {/* The door's edge in its white frame */}
      <rect x="10" y="10" width="30" height="100" fill={PAL.paper} />
      <rect x="10" y="10" width="24" height="100" fill={PAL.green} />
      <rect x="28" y="10" width="6" height="100" fill={PAL.greenShade} />
      <rect x="20" y="58" width="12" height="4" rx="1" fill={PAL.slate} />
      {/* The plate: depth edge, face, screws */}
      <rect x="46" y="36" width="60" height="32" rx="2" fill={PAL.yellowDark} transform="translate(0 3)" />
      <Shade color={PAL.yellowShade} opacity={1} at={[112, 52, 14, 30]}>
        <rect x="46" y="36" width="60" height="32" rx="2" fill={PAL.yellowLight} />
      </Shade>
      <circle cx="50.5" cy="40.5" r="1.6" fill={PAL.yellowDark} />
      <circle cx="101.5" cy="63.5" r="1.6" fill={PAL.yellowDark} />
      {/* The person on the plate, and the name as two lines */}
      <circle cx="61" cy="47" r="5" fill={PAL.ink} />
      <path d="M52 63Q52 54 61 54Q70 54 70 63Z" fill={PAL.ink} />
      <path d="M76 47H98M76 57H92" stroke={PAL.ink} strokeWidth="4" />
      <Shine d="M50 46Q50 40 55 39" width={2.2} opacity={0.9} color={PAL.yellowShine} />
      {/* The doorbell */}
      <rect x="68" y="80" width="16" height="16" rx="2" fill={PAL.paperShade} />
      <rect x="68" y="78" width="16" height="16" rx="2" fill={PAL.paper} />
      <circle cx="76" cy="86" r="4.4" fill={PAL.steel} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
