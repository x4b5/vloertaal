import type { JSX } from 'react';
import { GRIP, Ground, Hand, PAL, SKIN, Shade, Shine } from '../kit';

export default {
  // "de gehaktmolen": the mincer (a machine that grinds meat) — a steel mincer seen from the side: the
  // motor body, the feed tray on top, the barrel with its round perforated plate where the mince comes
  // out in strands into a tray. The safe way: a hand pushes the meat down with the white pusher in the
  // throat, never with fingers.
  'w.gehaktmolen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      {/* The motor body */}
      <Shade color={PAL.steel} opacity={0.8} at={[76, 90, 8, 30]}>
        <rect x="14" y="70" width="60" height="36" rx="2" fill={PAL.mist} />
      </Shade>
      <circle cx="26" cy="86" r="4" fill={PAL.green} />
      <circle cx="26" cy="98" r="4" fill={PAL.red} />
      {/* The barrel and the plate */}
      <rect x="38" y="54" width="52" height="16" rx="2" fill={PAL.steel} />
      <rect x="38" y="54" width="52" height="5" rx="2" fill={PAL.mist} />
      <rect x="88" y="50" width="8" height="24" rx="2" fill={PAL.steelDark} />
      {/* The mince coming out into the tray */}
      <path d="M97 56Q102 64 99 74M97 62Q104 68 103 76M96 68Q99 72 106 77" fill="none" stroke={PAL.red} strokeWidth="2.6" />
      <path d="M90 76H118L114 88H94Z" fill={PAL.slate} />
      <path d="M94 76Q104 70 114 76Z" fill={PAL.red} />
      {/* The feed tray and the throat */}
      <path d="M46 40H56V54H46Z" fill={PAL.steel} />
      <path d="M16 34H86L80 42H22Z" fill={PAL.mist} />
      <path d="M22 42H80" stroke={PAL.steel} strokeWidth="2" />
      <path d="M28 34Q30 28 36 30Q38 26 42 30L44 34Z" fill={PAL.red} />
      {/* The pusher in the throat: white, a T-grip on top, gripped by the hand */}
      <rect x="46" y="26" width="10" height="16" fill={PAL.paper} />
      <rect x="53" y="26" width="3" height="16" fill={PAL.paperShade} />
      <rect x={51 - 15} y={11 - GRIP[1] * 0.66 - 4} width="30" height="8" rx="2" fill={PAL.paperShade} />
      <Hand pose="grip" x={51} y={11} rotate={180} scale={0.66} skin={SKIN.henk} sleeve={[PAL.paper, PAL.paperShade]} arm={40} />
      <Shine d="M18 74V100" width={2.4} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
