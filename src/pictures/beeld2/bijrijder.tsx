import type { JSX } from 'react';
import { Bust } from '../bust';
import { Hand, Ground, PAL, SKIN, Shade, Shine } from '../kit';

export default {
  // "de bijrijder": the passenger (next to the driver) — the red car of "meerijden" seen from the
  // front, standing still: behind the windscreen Henk drives (his hands on the wheel) and Jada sits
  // next to him; a yellow glow behind Jada (the Wie family's "who is meant"). A memory picture
  // ('hook'): it shares its template with "meerijden", only the glow is new.
  'w.bijrijder': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <clipPath id="bijrijder-screen">
          <path d="M33 30H87L95 60H25Z" />
        </clipPath>
      </defs>
      <Ground cx={60} cy={105} rx={48} ry={4} />
      {/* The wheels under the body */}
      <rect x="18" y="88" width="16" height="16" rx="4" fill={PAL.slateDark} />
      <rect x="86" y="88" width="16" height="16" rx="4" fill={PAL.slateDark} />
      {/* The body */}
      <Shade color={PAL.redShade} opacity={1} at={[110, 70, 18, 40]}>
        <path d="M12 94V70Q12 62 20 60L28 34Q30 26 38 26H82Q90 26 92 34L100 60Q108 62 108 70V94Q108 98 104 98H16Q12 98 12 94Z" fill={PAL.red} />
      </Shade>
      {/* The windscreen, with the glow behind the passenger seat */}
      <path d="M33 32H87L95 60H25Z" fill={PAL.ice} />
      <g clipPath="url(#bijrijder-screen)">
        <ellipse cx="43" cy="47" rx="18" ry="19" fill={PAL.yellowLight} />
        <ellipse cx="43" cy="47" rx="12" ry="13" fill={PAL.yellowShine} opacity=".7" />
      </g>
      {/* Jada rides along (left), Henk drives (right), the wheel in front of him */}
      <Bust who="jada" x={44} y={60} scale={0.27} expr="pleased" look="r" />
      <Bust who="henk" x={75} y={60} scale={0.27} expr="pleased" look="l" />
      <path d="M65 60A11 7 0 0 1 87 60" fill="none" stroke={PAL.slateDark} strokeWidth="4" />
      <Hand pose="grip" x={66.6} y={58.8} rotate={14} scale={0.24} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} arm={8} />
      <Hand pose="grip" x={85.4} y={58.8} rotate={-14} scale={0.24} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} arm={8} mirror />
      <Shine d="M84 36L86 40" width={3} opacity={0.8} />
      {/* The front: lights, grille, bumper */}
      <ellipse cx="26" cy="72" rx="7" ry="5" fill={PAL.yellowLight} />
      <ellipse cx="94" cy="72" rx="7" ry="5" fill={PAL.yellowLight} />
      <rect x="40" y="68" width="40" height="10" rx="4" fill={PAL.slate} />
      <rect x="12" y="84" width="96" height="8" rx="4" fill={PAL.redShade} />
      <rect x="50" y="85" width="20" height="6" rx="1.6" fill={PAL.paper} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
