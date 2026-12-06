import type { JSX } from 'react';
import { Box, PAL, Tick } from '../kit';
import { Pallet } from './parts';

export default {
  // "de ontvangst": goods in (the place where deliveries come in and are checked) — the loading-dock
  // door, its roller shutter up and the yellow-and-black bumpers at its foot, a pallet of boxes just
  // come in through it, and the blue tick: here the delivery is checked.
  'w.ontvangst': () => (
    <g strokeLinejoin="round">
      {/* The wall and the door opening */}
      <rect x="8" y="12" width="104" height="94" rx="2" fill={PAL.mist} />
      <rect x="18" y="22" width="84" height="84" fill={PAL.slateDark} />
      {/* The shutter, rolled up into the top */}
      <rect x="18" y="22" width="84" height="22" fill={PAL.steel} />
      <path d="M18 27.5H102M18 33H102M18 38.5H102" stroke={PAL.steelDark} strokeWidth="1.4" />
      <rect x="18" y="42" width="84" height="3" fill={PAL.steelDark} />
      {/* The dock bumpers */}
      <rect x="10" y="86" width="8" height="20" fill={PAL.yellow} />
      <rect x="102" y="86" width="8" height="20" fill={PAL.yellow} />
      <path d="M10 92L18 88M10 100L18 96M102 92L110 88M102 100L110 96" stroke={PAL.ink} strokeWidth="3" />
      {/* The pallet of boxes, come in */}
      <Box x={26} y={62} w={30} h={24} depth={9} tape={false} />
      <Box x={58} y={58} w={28} h={28} depth={9} />
      <Pallet x0={20} y0={90} />
      <Tick x={92} y={30} r={14} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
