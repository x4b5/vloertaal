import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "de meubels": the furniture — three pieces of a living room together: a tall wooden cupboard with
  // two doors on the left, a blue sofa, and a low wooden coffee table in front of it.
  'w.meubels': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={54} ry={4} />
      {/* The cupboard */}
      <rect x="8" y="22" width="36" height="80" rx="1.6" fill={PAL.wood} />
      <rect x="36" y="22" width="8" height="80" rx="1.4" fill={PAL.woodShade} />
      <path d="M22 28V96" stroke={PAL.woodShade} strokeWidth="1.6" />
      <rect x="6" y="19" width="40" height="5" rx="1" fill={PAL.woodShade} />
      <circle cx="18" cy="60" r="1.8" fill={PAL.brass} />
      <circle cx="26" cy="60" r="1.8" fill={PAL.brass} />
      <rect x="10" y="102" width="4" height="4" fill={PAL.brown} />
      <rect x="36" y="102" width="4" height="4" fill={PAL.brown} />
      {/* The sofa: back, seat cushions, arms, legs */}
      <rect x="54" y="50" width="56" height="30" rx="3" fill={PAL.blueShade} />
      <rect x="54" y="72" width="56" height="18" rx="2" fill={PAL.blue} />
      <path d="M82 74V88" stroke={PAL.blueShade} strokeWidth="1.6" />
      <rect x="48" y="62" width="10" height="30" rx="3" fill={PAL.blue} />
      <rect x="106" y="62" width="10" height="30" rx="3" fill={PAL.blueShade} />
      <rect x="54" y="92" width="4" height="6" fill={PAL.slate} />
      <rect x="106" y="92" width="4" height="6" fill={PAL.slate} />
      {/* The coffee table */}
      <rect x="58" y="88" width="40" height="5" rx="1" fill={PAL.cardLight} />
      <rect x="58" y="92" width="40" height="2" fill={PAL.card} />
      <rect x="61" y="93" width="4" height="12" fill={PAL.card} />
      <rect x="91" y="93" width="4" height="12" fill={PAL.card} />
      <Shine d="M12 28V50" color={PAL.cardLight} width={2.4} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
