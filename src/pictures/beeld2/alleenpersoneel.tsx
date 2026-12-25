import type { JSX } from 'react';
import { Bust } from '../bust';
import { Motion, Ground, Hand, PAL, SKIN, Shade, Shine } from '../kit';

export default {
  // "alleen voor personeel": staff only — a closed door with a sign on it: a worker in a hard hat and
  // a hi-vis vest (no text). Next to it the card reader: a hand holds the work pass to it and the
  // light goes green. Only people who work here may go in. A memory picture ('hook').
  'w.alleenpersoneel': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={44} cy={106} rx={40} ry={3.6} />
      {/* The door frame and the door */}
      <rect x="8" y="8" width="66" height="98" rx="1.4" fill={PAL.slate} />
      <Shade color={PAL.navyShade} opacity={0.5} at={[74, 60, 14, 60]}>
        <rect x="13" y="13" width="56" height="93" rx="1" fill={PAL.blue} />
      </Shade>
      <rect x="56" y="64" width="11" height="4.4" rx="1.4" fill={PAL.steel} />
      <rect x="58" y="60" width="4.4" height="12" rx="1.4" fill={PAL.steel} />
      <Shine d="M17 18V50" width={2.4} opacity={0.4} />
      {/* The sign: a white plate with a worker on it */}
      <rect x="20" y="22" width="42" height="36" rx="2" fill={PAL.paperShade} />
      <rect x="20" y="19" width="42" height="36" rx="2" fill={PAL.white} />
      <Bust who="bram" x={41} y={55} scale={0.32} expr="neutral" />
      {/* The card reader with its light, green */}
      <rect x="84" y="30" width="22" height="40" rx="3" fill={PAL.slateDark} transform="translate(2 2)" />
      <rect x="84" y="30" width="22" height="40" rx="3" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" paintOrder="stroke" />
      <circle cx="95" cy="39" r="4" fill={PAL.leaf} />
      <Motion x={95} y={39} dir={-90} spread={100} n={3} len={5} gap={9} color={PAL.leaf} width={2.6} />
      {/* The pass held to the reader */}
      <Hand pose="pinch" x={103} y={84} rotate={-10} scale={0.56} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={86} />
      <g transform="rotate(-8 94 58)">
        <rect x="82" y="49" width="24" height="17" rx="2.4" fill={PAL.skyShade} transform="translate(1.4 2)" />
        <rect x="82" y="49" width="24" height="17" rx="2.4" fill={PAL.sky} />
        <rect x="86" y="53" width="7" height="8" rx="1.4" fill={PAL.ice} />
        <path d="M96 55H102M96 60H101" stroke={PAL.ice} strokeWidth="2" />
      </g>
      <Hand pose="knijp" x={103} y={84} rotate={-10} scale={0.56} skin={SKIN.jada} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
