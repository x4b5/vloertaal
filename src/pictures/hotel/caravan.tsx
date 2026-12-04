import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de caravan": the touring caravan — a white caravan seen from the side, towing end on the left:
  // a sloping front with a wide window, a blue stripe along the side, the door with its own small
  // window and handle, a side window, a roof light, one wheel under its arch, the drawbar with the
  // hitch and the jockey wheel, and a corner steady at the back.
  'w.caravan': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={50} ry={3.6} />
      {/* The drawbar with the hitch head and the jockey wheel */}
      <path d="M30 86L13 92" stroke={PAL.steelDark} strokeWidth="4" />
      <rect x="8" y="88.6" width="9" height="6" rx="1.6" fill={PAL.slate} />
      <path d="M19 90V99" stroke={PAL.steel} strokeWidth="3" />
      <circle cx="19" cy="100.6" r="3.4" fill={PAL.tyre} />
      {/* The corner steady at the back */}
      <path d="M102 90L104 104" stroke={PAL.steelDark} strokeWidth="2.6" />
      {/* The body: white, the lower panel and the right end in shade */}
      <Shade color={PAL.paperShade} opacity={1} at={[118, 64, 12, 40]}>
        <path d="M24 60Q26 40 40 38H102Q108 38 108 44V88Q108 92 104 92H28Q24 92 24 88Z" fill={PAL.paper} />
      </Shade>
      <path d="M24 78H108V88Q108 92 104 92H28Q24 92 24 88Z" fill={PAL.mist} />
      {/* The roof edge and the roof light */}
      <path d="M38 38.6H102Q106.6 38.6 107.4 43" fill="none" stroke={PAL.steel} strokeWidth="2.4" />
      <rect x="60" y="33" width="14" height="5" rx="1" fill={PAL.steel} />
      {/* The blue stripe along the side */}
      <path d="M24.6 70H108V75H24.4Z" fill={PAL.sky} />
      {/* The front window, the side window */}
      <path d="M28 60Q29.6 48 38 47H50V62H28Z" fill={PAL.slate} />
      <path d="M33 58Q34 51 39 50" fill="none" stroke={PAL.ice} strokeWidth="2" opacity=".8" />
      <rect x="84" y="48" width="17" height="14" rx="1.6" fill={PAL.slate} />
      <path d="M88 58L94 51" stroke={PAL.ice} strokeWidth="2" opacity=".8" />
      {/* The door with its small window and handle */}
      <rect x="58" y="46" width="18" height="44" rx="1.6" fill={PAL.paperShade} />
      <path d="M58 70H76V75H58Z" fill={PAL.skyShade} />
      <rect x="62" y="50" width="10" height="10" rx="1.4" fill={PAL.slate} />
      <rect x="70" y="78" width="4" height="3" rx=".8" fill={PAL.steelDark} />
      {/* The wheel under its arch */}
      <path d="M36 92A13 13 0 0 1 62 92Z" fill={PAL.slate} />
      <circle cx="49" cy="95" r="9" fill={PAL.tyre} />
      <circle cx="49" cy="95" r="4" fill={PAL.steel} />
      <Shine d="M30 52Q32 44 38 42" width={2.6} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
