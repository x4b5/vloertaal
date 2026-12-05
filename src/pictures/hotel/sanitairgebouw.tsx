import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "het sanitairgebouw": the toilet and shower block of a campsite — a low wooden building under a
  // flat roof, a door, and beside it two blue signs with white pictograms only: a shower head with
  // its spray, and a tap with a drop (no letters).
  'w.sanitairgebouw': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={52} ry={3.6} />
      {/* The wooden walls in vertical boards, the right end in shade */}
      <rect x="16" y="40" width="88" height="64" fill={PAL.wood} />
      <rect x="94" y="40" width="10" height="64" fill={PAL.woodShade} />
      <path d="M26 46V104M36 46V104M56 46V104M66 46V104M76 46V104M86 46V104" stroke={PAL.woodShade} strokeWidth="1.4" />
      {/* A strip of frosted windows high up */}
      <rect x="22" y="47" width="30" height="7" rx="1" fill={PAL.ice} />
      <path d="M37 47V54" stroke={PAL.wood} strokeWidth="2" />
      {/* The flat roof with its overhang */}
      <rect x="10" y="33" width="100" height="9" rx="1.4" fill={PAL.steelDark} />
      <rect x="10" y="40" width="100" height="3" fill={PAL.slate} />
      {/* The door, its handle and the step */}
      <rect x="24" y="60" width="22" height="44" rx="1" fill={PAL.green} />
      <rect x="40" y="60" width="6" height="44" fill={PAL.greenShade} />
      <rect x="40" y="80" width="4" height="5" rx="1" fill={PAL.steel} />
      <rect x="20" y="101" width="30" height="4" rx="1" fill={PAL.mist} />
      {/* The shower sign: the pipe, the head and the spray */}
      <rect x="54" y="60" width="22" height="24" rx="2" fill={PAL.blueShade} transform="translate(0 2)" />
      <rect x="54" y="60" width="22" height="24" rx="2" fill={PAL.blue} />
      <path d="M59 80V68Q59 64 63 64H67" fill="none" stroke={PAL.white} strokeWidth="2.6" />
      <path d="M65 65L72 68.6L69.6 72Z" fill={PAL.white} stroke={PAL.white} strokeWidth="1.6" />
      <path d="M67 75.6L66 78.6M70.6 75.6L70.4 78.8M73.6 74.6L74.6 77.4" stroke={PAL.white} strokeWidth="1.8" />
      {/* The tap sign: the tap and a drop */}
      <rect x="80" y="60" width="22" height="24" rx="2" fill={PAL.blueShade} transform="translate(0 2)" />
      <rect x="80" y="60" width="22" height="24" rx="2" fill={PAL.blue} />
      <path d="M84 69H93Q96 69 96 72V73" fill="none" stroke={PAL.white} strokeWidth="3.4" />
      <path d="M89 69V65.4M86 64.6H92" stroke={PAL.white} strokeWidth="2.4" />
      <path d="M96 76.4Q98.4 79.6 98.4 80.8A2.4 2.4 0 0 1 93.6 80.8Q93.6 79.6 96 76.4Z" fill={PAL.white} />
      <Shine d="M20 60V90" color={PAL.cardLight} width={2.4} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
