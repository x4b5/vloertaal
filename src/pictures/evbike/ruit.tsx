import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "de ruit": the window — close up on the side window of a red car door: the glass in its dark frame,
  // a clean shining arc where a hand wipes it with a yellow cloth.
  'w.ruit': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The door: the body under the window */}
      <path d="M4 66H116V116H4Z" fill={PAL.red} />
      <path d="M4 66H116V72H4Z" fill={PAL.redShade} />
      <path d="M86 84H100" stroke={PAL.redShade} strokeWidth="3.4" />
      {/* The window frame and the glass */}
      <path d="M4 66V22Q4 14 12 14H82Q88 14 92 18L116 46V66Z" fill={PAL.slateDark} />
      <path d="M10 64V24Q10 20 14 20H80Q84 20 87 23L108 48V64Z" fill={PAL.ice} />
      {/* The clean, wiped arc and its shine */}
      <path d="M20 60Q22 30 56 26Q86 26 96 52" fill="none" stroke={PAL.white} strokeWidth="9" opacity=".55" />
      <path d="M24 46L36 32M32 52L48 34" stroke={PAL.white} strokeWidth="3.4" opacity=".9" />
      {/* The cloth under the hand */}
      <path d="M48 46Q58 36 76 40Q88 48 84 62Q72 72 56 68Q44 60 48 46Z" fill={PAL.yellow} />
      <path d="M72 42Q86 50 80 64" fill="none" stroke={PAL.yellowShade} strokeWidth="2.4" />
      <Hand pose="side" x={84} y={86} rotate={-30} scale={0.82} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={63} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
