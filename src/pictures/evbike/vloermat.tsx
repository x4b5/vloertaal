import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "de vloermat": the floor mat — the open driver's door of a red car (the door swung open on the right,
  // the seat and the pedals inside), and a black rubber floor mat with ridges being pulled out over the
  // sill by a hand.
  'w.vloermat': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The car's side round the door opening: roof, pillar, sill */}
      <path d="M4 22Q4 14 12 14H84L96 30V100H4Z" fill={PAL.red} />
      <path d="M84 14L96 30V100H86Z" fill={PAL.redShade} />
      {/* The opening and the inside */}
      <path d="M14 22H80L86 32V88H14Z" fill={PAL.slateDark} />
      {/* The seat */}
      <path d="M18 30Q18 26 22 26H30Q34 26 33 30L30 64H18Z" fill={PAL.slate} />
      <path d="M18 62Q18 58 22 58H50Q54 58 54 62V68Q54 72 50 72H18Z" fill={PAL.slate} />
      {/* The pedals */}
      <path d="M70 40L74 66M80 40L82 66" stroke={PAL.steel} strokeWidth="2.6" />
      <rect x="70" y="64" width="8" height="5" rx="1" fill={PAL.mist} />
      <rect x="79" y="64" width="7" height="5" rx="1" fill={PAL.mist} />
      {/* The sill and the wheel arch below */}
      <rect x="4" y="88" width="92" height="10" fill={PAL.red} />
      <rect x="4" y="96" width="92" height="4" fill={PAL.redShade} />
      {/* The open door, swung towards us */}
      <path d="M96 14L114 6V104L96 98Z" fill={PAL.red} />
      <path d="M98 18L112 12V44L98 46Z" fill={PAL.ice} />
      <path d="M96 14L114 6V104L96 98Z" fill="none" stroke={PAL.redShade} strokeWidth="1.6" />
      {/* The mat: from the footwell out over the sill */}
      <path d="M44 80L82 78L66 108L22 112Z" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="3.4" />
      <path d="M46 86L74 85M42 93L70 92M38 100L66 99M34 106L60 106" stroke={PAL.steelDark} strokeWidth="2" />
      {/* The hand pulling it out by its edge */}
      <Hand pose="grip" x={42} y={121} rotate={-5} scale={0.66} skin={SKIN.jada} sleeve={[PAL.navyLight, PAL.navyShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
