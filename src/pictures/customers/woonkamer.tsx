import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de woonkamer": the living room — a sofa with two cushions on a rug, a floor lamp with a
  // fabric shade on its left and a potted plant on its right: a home, not an office.
  'w.woonkamer': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The rug */}
      <path d="M14 98H106L112 108H8Z" fill={PAL.purpleLight} opacity=".7" />
      <Ground cx={60} cy={99} rx={40} ry={3.4} />
      {/* The floor lamp: foot, pole, shade and its light */}
      <path d="M17 100H25" stroke={PAL.slate} strokeWidth="4" />
      <path d="M21 100V30" stroke={PAL.steelDark} strokeWidth="2.6" />
      <path d="M13 32L16 14H26L29 32Z" fill={PAL.yellowLight} />
      <path d="M24 14H26L29 32H25Z" fill={PAL.yellowShade} opacity=".55" />
      {/* The sofa: back, arms, seat cushions, legs */}
      <rect x="34" y="92" width="4" height="7" rx="1" fill={PAL.brown} />
      <rect x="90" y="92" width="4" height="7" rx="1" fill={PAL.brown} />
      <Shade color={PAL.blueShade} opacity={1} at={[100, 70, 12, 40]}>
        <path d="M34 50Q34 46 38 46H90Q94 46 94 50V80H34Z" fill={PAL.blue} />
      </Shade>
      <rect x="38" y="74" width="26" height="12" rx="2" fill={PAL.blueLight} />
      <rect x="64" y="74" width="26" height="12" rx="2" fill={PAL.blueLight} />
      <path d="M64 75V85" stroke={PAL.blue} strokeWidth="1.6" />
      <rect x="34" y="84" width="60" height="9" rx="1.5" fill={PAL.blueShade} />
      <rect x="28" y="64" width="12" height="29" rx="2" fill={PAL.blue} />
      <rect x="88" y="64" width="12" height="29" rx="2" fill={PAL.blueShade} />
      {/* Two cushions leaning on the back */}
      <path d="M44 74L42 58Q42 55 45 55.4L58 57Q61 57.4 60.6 60.4L59 74Z" fill={PAL.yellow} />
      <path d="M56 57.2L58 57Q61 57.4 60.6 60.4L59 74H55Z" fill={PAL.yellowShade} />
      <path d="M70 74L69 59Q69 56 72 56.2L84 56.8Q87 57 86.8 60L86 74Z" fill={PAL.orange} />
      <path d="M82 56.6L84 56.8Q87 57 86.8 60L86 74H81Z" fill={PAL.orangeShade} />
      <Shine d="M38 52H60" color={PAL.blueLight} width={2.6} opacity={0.8} />
      {/* The plant in its pot */}
      <g transform="translate(-3 0)">
      <path d="M104 72Q94 58 98 46M104 72Q106 54 112 44M104 72Q100 60 92 56M104 72Q110 62 114 60" fill="none" stroke={PAL.leafShade} strokeWidth="2.2" />
      <ellipse cx="97" cy="45" rx="3.6" ry="7" fill={PAL.leaf} transform="rotate(-10 97 45)" />
      <ellipse cx="111" cy="44" rx="3.4" ry="7" fill={PAL.leaf} transform="rotate(24 111 44)" />
      <ellipse cx="92" cy="56" rx="3.4" ry="6.4" fill={PAL.leafShade} transform="rotate(-56 92 56)" />
      <ellipse cx="113" cy="59" rx="3" ry="6" fill={PAL.leafShade} transform="rotate(60 113 59)" />
      <path d="M96 74H112L110 99H98Z" fill={PAL.clay} />
      <path d="M106 74H112L110 99H105Z" fill={PAL.clayShade} />
      <rect x="95" y="71" width="18" height="5" rx="1" fill={PAL.clayLight} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
