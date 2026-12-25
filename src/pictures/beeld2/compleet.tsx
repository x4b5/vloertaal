import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "compleet": complete (nothing is missing) — an open tool case seen from above: every recess
  // in the foam holds its own tool (hammer, wrench, screwdriver, tape measure, a second
  // screwdriver), and a green tick. The opposite of "ontbreken" (the dashed empty place).
  // A memory picture ('hook').
  'w.compleet': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={106} rx={50} ry={3.6} />
      {/* The lid, open behind */}
      <path d="M12 34L18 16H94L100 34Z" fill={PAL.redShade} />
      <path d="M22 22H90" stroke={PAL.red} strokeWidth="2.4" />
      {/* The case and its foam */}
      <rect x="8" y="38" width="96" height="68" rx="6" fill={PAL.redShade} />
      <rect x="8" y="34" width="96" height="68" rx="6" fill={PAL.red} />
      <rect x="14" y="40" width="84" height="56" rx="3" fill={PAL.slate} />
      {/* The recesses (each a little bigger than its tool) */}
      <g stroke={PAL.slateDark} fill={PAL.slateDark}>
        <path d="M22 50H62" strokeWidth="10" />
        <rect x="60" y="43" width="16" height="16" rx="3" strokeWidth="3" />
        <path d="M24 67H68" strokeWidth="10" />
        <circle cx="24" cy="67" r="7" strokeWidth="3" />
        <circle cx="68" cy="67" r="7" strokeWidth="3" />
        <path d="M22 84H44" strokeWidth="13" />
        <path d="M44 84H72" strokeWidth="7" />
        <circle cx="87" cy="51" r="9" strokeWidth="3" />
        <path d="M87 66V76" strokeWidth="12" />
        <path d="M87 76V91" strokeWidth="7" />
      </g>
      {/* Hammer */}
      <path d="M23 50H62" stroke={PAL.wood} strokeWidth="5" />
      <rect x="62" y="45" width="12" height="12" rx="2" fill={PAL.steel} />
      {/* Wrench */}
      <path d="M26 67H66" stroke={PAL.steel} strokeWidth="5" />
      <circle cx="24" cy="67" r="5.5" fill={PAL.steel} />
      <circle cx="68" cy="67" r="5.5" fill={PAL.steel} />
      <path d="M18 67H23M68 67H74" stroke={PAL.slateDark} strokeWidth="3.4" />
      {/* Screwdriver */}
      <path d="M23 84H42" stroke={PAL.yellow} strokeWidth="9" />
      <path d="M44 84H71" stroke={PAL.mist} strokeWidth="3" />
      {/* Tape measure and a second screwdriver */}
      <circle cx="87" cy="51" r="7.5" fill={PAL.yellow} />
      <circle cx="87" cy="51" r="2.6" fill={PAL.yellowDark} />
      <path d="M87 67V75" stroke={PAL.orange} strokeWidth="8" />
      <path d="M87 77V90" stroke={PAL.mist} strokeWidth="3" />
      <Shine d="M14 37H60" width={2.4} opacity={0.5} />
      <Tick x={100} y={20} r={15} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
