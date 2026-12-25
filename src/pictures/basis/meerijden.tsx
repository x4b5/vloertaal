import type { JSX } from 'react';
import { Bust } from '../bust';
import { Hand, Ground, Move, PAL, SKIN, Shade, Shine } from '../kit';

export default {
  // "meerijden": to ride along (in someone else's car) — a red car seen from the front: behind the
  // windscreen Henk drives (his hands on the wheel) and Jada rides along next to him, smiling. On the
  // intro card the car comes towards you down the road (once, slowly: a vehicle comes in).
  'w.meerijden': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={48} ry={4} />
      <Move kind="slow" dy={-24} once>
        {/* The wheels under the body */}
        <rect x="18" y="88" width="16" height="16" rx="4" fill={PAL.slateDark} />
        <rect x="86" y="88" width="16" height="16" rx="4" fill={PAL.slateDark} />
        {/* The body */}
        <Shade color={PAL.redShade} opacity={1} at={[110, 70, 18, 40]}>
          <path d="M12 94V70Q12 62 20 60L28 34Q30 26 38 26H82Q90 26 92 34L100 60Q108 62 108 70V94Q108 98 104 98H16Q12 98 12 94Z" fill={PAL.red} />
        </Shade>
        {/* The windscreen with the two people */}
        <path d="M33 32H87L95 60H25Z" fill={PAL.ice} />
        {/* Jada rides along (left), Henk drives (right), the wheel in front of him */}
        <Bust who="jada" x={44} y={60} scale={0.27} expr="pleased" look="r" />
        <Bust who="henk" x={75} y={60} scale={0.27} expr="pleased" look="l" />
        <path d="M65 60A11 7 0 0 1 87 60" fill="none" stroke={PAL.slateDark} strokeWidth="4" />
        <Hand pose="grip" x={66.6} y={58.8} rotate={14} scale={0.24} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} arm={8} />
        <Hand pose="grip" x={85.4} y={58.8} rotate={-14} scale={0.24} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} arm={8} mirror />
        <Shine d="M36 38L38 34" width={3} opacity={0.8} />
        {/* The front: lights, grille, bumper */}
        <ellipse cx="26" cy="72" rx="7" ry="5" fill={PAL.yellowLight} />
        <ellipse cx="94" cy="72" rx="7" ry="5" fill={PAL.yellowLight} />
        <rect x="40" y="68" width="40" height="10" rx="4" fill={PAL.slate} />
        <rect x="12" y="84" width="96" height="8" rx="4" fill={PAL.redShade} />
        <rect x="50" y="85" width="20" height="6" rx="1.6" fill={PAL.paper} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
