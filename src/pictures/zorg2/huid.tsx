import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shine } from '../kit';

const [SK, SKS] = SKIN.amina;

export default {
  // "de huid": the skin — a big bare forearm and hand lying across the picture; a finger from above points
  // at the skin of the forearm, where a ring marks a patch of it with its fine lines.
  'w.huid': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The forearm (a sleeve at the left) and the hand */}
      <rect x="2" y="62" width="22" height="38" rx="4" fill={PAL.green} />
      <rect x="20" y="62" width="6" height="38" rx="2" fill={PAL.greenShade} />
      <path d="M24 64Q52 66 78 74V89.6Q52 97 24 98Z" fill={SK} />
      <path d="M24 90Q52 91 78 85.4V89.6Q52 97 24 98Z" fill={SKS} />
      <Hand pose="side" x={76} y={81.6} rotate={90} scale={0.92} skin={SKIN.amina} />
      <Shine d="M30 68Q46 68 62 71" color={PAL.white} width={2.4} opacity={0.35} />
      {/* The patch of skin, ringed, with its fine lines */}
      <circle cx="50" cy="80" r="11" fill="none" stroke={PAL.sky} strokeWidth="2.6" />
      <path d="M42 77Q46 75 50 77Q54 79 58 77M42 83Q46 81 50 83Q54 85 58 83" fill="none" stroke={SKS} strokeWidth="1.4" />
      {/* The finger pointing at it */}
      <Hand pose="point" x={50} y={40} rotate={180} scale={0.6} skin={SKIN.henk} sleeve={[PAL.white, PAL.paperShade]} arm={86} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
