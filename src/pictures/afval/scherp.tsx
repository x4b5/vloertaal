import type { JSX } from 'react';
import { Ground, Hand, PAL, SKIN, Sparkle } from '../kit';

export default {
  // "scherp": sharp — a big kitchen knife lies across the card, its cutting edge up and gleaming
  // (a glint on the edge), and a fingertip comes down from above and stops just short of the edge.
  'w.scherp': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={96} rx={50} ry={4} />
      {/* The handle: black, with a steel rim so it reads on the dark card, two rivets */}
      <rect x="8" y="72" width="36" height="14" rx="3" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="2.4" paintOrder="stroke" />
      <circle cx="18" cy="79" r="2" fill={PAL.steel} />
      <circle cx="34" cy="79" r="2" fill={PAL.steel} />
      <rect x="43" y="70" width="6" height="18" rx="1" fill={PAL.steelDark} />
      {/* The blade: spine below, the bevel and the bright edge on top, to a point on the right */}
      <path d="M49 88H92L113 68Q100 62 84 62H49Z" fill={PAL.mist} />
      <path d="M49 88H92L113 68L104 72L90 80H49Z" fill={PAL.steel} />
      <path d="M49 62H84Q100 62 113 68" fill="none" stroke={PAL.white} strokeWidth="2.6" />
      <Sparkle x={86} y={62} r={10} color={PAL.white} />
      <Sparkle x={86} y={62} r={5} color={PAL.yellowShine} />
      {/* The fingertip, stopped just above the edge */}
      <Hand pose="press" x={70} y={16} rotate={180} scale={0.7} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} arm={40} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
