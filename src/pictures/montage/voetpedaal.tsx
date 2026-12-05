import type { JSX } from 'react';
import { Ground, Move, PAL, Shade, Shine } from '../kit';
import { Boot } from '../gear';

export default {
  // "de voetpedaal": the foot pedal (round 8, 5 December 2026) — seen from the side, big: a heavy
  // yellow foot switch on the floor, a brown work boot stepping into its dark opening onto the ribbed
  // pedal, and a black cable running from its back along the floor to the machine on the right it
  // switches (a grey press with a green lamp). Before, the boot on the pedal alone: a yellow blob at 48 px.
  // On the intro card the boot steps down onto the pedal.
  'w.voetpedaal': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={56} ry={4} />
      {/* The machine on the right: body, work head, lamp */}
      <rect x="94" y="14" width="22" height="90" rx="2" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.6" paintOrder="stroke" />
      <rect x="86" y="26" width="16" height="16" rx="1.6" fill={PAL.steel} />
      <rect x="90" y="42" width="8" height="10" fill={PAL.steelDark} />
      <circle cx="108" cy="22" r="4" fill={PAL.leaf} />
      <rect x="98" y="70" width="14" height="10" rx="1.4" fill={PAL.slateDark} />
      {/* The cable: from the pedal's back along the floor into the machine */}
      <path d="M88 92C92 92 92 101 96 101H100V96" stroke={PAL.slateDark} strokeWidth="4.4" strokeLinecap="round" fill="none" />
      <g transform="translate(8 24) scale(.76)">
        {/* The base */}
        <rect x="36" y="90" width="70" height="13" rx="3" fill={PAL.slateDark} />
        {/* The hood: a big yellow shell over the base, its right side shaded */}
        <Shade color={PAL.yellowShade} opacity={1} at={[110, 64, 20, 44]}>
          <path d="M40 92V50Q40 26 66 26H86Q108 26 108 50V92Z" fill={PAL.yellow} />
        </Shade>
        {/* The opening at the front: dark inside, the ribbed pedal on the floor of it */}
        <path d="M46 92V56Q46 38 62 38Q78 38 78 56V92Z" fill={PAL.slateDark} />
        <path d="M46 92V84L78 80V92Z" fill={PAL.slate} />
        <path d="M50 87.4L75 84.4" stroke={PAL.steel} strokeWidth="2" strokeLinecap="round" />
        {/* The boot, its toe in the opening on the pedal */}
        <Move kind="from" dy={-20}>
          <g transform="translate(20 100) rotate(-12) scale(0.95)">
            <Boot x={-11} y={-63.4} s={0.64} dark />
          </g>
        </Move>
        {/* The hood's front rim again, over the boot */}
        <Shade color={PAL.yellowShade} opacity={1} at={[110, 64, 20, 44]}>
          <path d="M40 92V50Q40 26 66 26H86Q108 26 108 50V92ZM46 92V56Q46 38 62 38Q78 38 78 56V92Z" fill={PAL.yellow} fillRule="evenodd" />
        </Shade>
        <Shine d="M50 34Q56 31 66 31" color={PAL.yellowShine} width={3.4} opacity={0.9} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
