import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** One loop of the coiled cable (an ellipse), with the lighter rim that makes it read on the dark card. */
const loop = (cx: number, cy: number) => (
  <g>
    <ellipse cx={cx} cy={cy} rx="34" ry="17" fill="none" stroke={PAL.steel} strokeWidth="9.4" />
    <ellipse cx={cx} cy={cy} rx="34" ry="17" fill="none" stroke={PAL.slate} strokeWidth="6.4" />
  </g>
);

export default {
  // "de laadkabel": the charging cable — a thick dark cable lying coiled in three loops, its end going up
  // to the big round charging plug (Type 2), seen face on: the round face with its flat top, the seven
  // holes for the pins, and the handle behind it.
  'w.laadkabel': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={52} cy={104} rx={42} ry={4.5} />
      {loop(48, 88)}
      {loop(50, 80)}
      {loop(52, 72)}
      {/* The end of the cable up to the plug */}
      <path d="M84 72Q92 64 88 52" fill="none" stroke={PAL.steel} strokeWidth="9.4" />
      <path d="M84 72Q92 64 88 52" fill="none" stroke={PAL.slate} strokeWidth="6.4" />
      {/* The handle */}
      <path d="M78 54L92 50L98 30L84 26Z" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="2" />
      {/* The plug face: round with a flat top, the insert and its seven holes */}
      <path d="M70 20H94A17 17 0 1 1 70 20Z" fill={PAL.slate} stroke={PAL.steel} strokeWidth="2" transform="translate(0 2)" />
      <path d="M73 25H91A13 13 0 1 1 73 25Z" fill={PAL.mist} transform="translate(0 2)" />
      <g fill={PAL.slateDark}>
        <circle cx="77.5" cy="30" r="2" />
        <circle cx="86.5" cy="30" r="2" />
        <circle cx="74.5" cy="37.5" r="3" />
        <circle cx="82" cy="37.5" r="3" />
        <circle cx="89.5" cy="37.5" r="3" />
        <circle cx="78" cy="45" r="3" />
        <circle cx="86" cy="45" r="3" />
      </g>
      <Shine d="M20 76Q22 68 34 65" width={2.6} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
