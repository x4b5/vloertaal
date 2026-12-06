import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "de gasleiding": the gas pipe — on a tiled wall, a pipe painted yellow (in the Netherlands gas pipes
  // are yellow) runs across and bends down, held by steel clips; in it the gas tap: a brass ball valve
  // with its yellow lever handle.
  'w.gasleiding': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The tiled wall */}
      <rect x="4" y="4" width="112" height="112" rx="3" fill={PAL.paper} />
      <path d="M4 32H116M4 60H116M4 88H116M32 4V116M60 4V116M88 4V116" stroke={PAL.paperShade} strokeWidth="2" />
      {/* The pipe: across, and down at the right */}
      <path d="M2 54H80Q90 54 90 64V118" fill="none" stroke={PAL.yellowShade} strokeWidth="10" />
      <path d="M2 52.6H80Q88.6 52.6 88.6 62V118" fill="none" stroke={PAL.yellow} strokeWidth="7" />
      {/* The clips */}
      <rect x="16" y="46" width="6" height="16" rx="1" fill={PAL.steel} />
      <rect x="82" y="86" width="16" height="6" rx="1" fill={PAL.steel} />
      {/* The tap: the brass body and the lever handle */}
      <rect x="40" y="44" width="22" height="20" rx="3" fill={PAL.brass} />
      <rect x="54" y="44" width="8" height="20" rx="2" fill={PAL.yellowDark} opacity=".6" />
      <rect x="47" y="36" width="8" height="10" rx="1" fill={PAL.steel} />
      <path d="M51 38L26 22" stroke={PAL.yellowDark} strokeWidth="9" />
      <path d="M51 37L26 21" stroke={PAL.yellow} strokeWidth="6.6" />
      <Shine d="M8 50H36" color={PAL.yellowShine} width={2} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
