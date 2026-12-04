import type { JSX } from 'react';
import { PAL, SKIN, Sparkle, fingerPath } from '../kit';

const [SK, SKS] = SKIN.henk;

export default {
  // "een foto maken": to take a photo — a hand holds up a phone; on its screen, framed by the
  // viewfinder corners, a box with a dented corner; the round shutter button under it, and the
  // flash going off at the top of the phone.
  'w.fotomaken': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-6 60 60)">
        {/* The palm behind the phone, and the sleeve going off the bottom */}
        <path d="M58 118L64 92Q70 82 82 84L92 90Q96 96 92 104L84 120Z" fill={SKS} />
        <path d="M62 126L66 112H90L88 126Z" fill={PAL.navyLight} />
        {/* The phone: its body, the screen */}
        <rect x="32" y="12" width="50" height="94" rx="5" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" />
        <rect x="35.6" y="17" width="42.8" height="84" rx="2.4" fill="#e3f5ff" />
        {/* On the screen: the floor and the box with its dented corner */}
        <rect x="35.6" y="68" width="42.8" height="16" fill={PAL.mist} />
        <path d="M45 45L52 40H70L63 45Z" fill={PAL.cardLight} />
        <path d="M63 45L70 40V64L63 70Z" fill={PAL.cardShade} />
        <path d="M45 45H63V70H45Z" fill={PAL.card} />
        <path d="M56 45H63V52L58 50Z" fill={PAL.cardDark} />
        <path d="M63 45L70 40V47L63 52Z" fill={PAL.cardDark} />
        {/* The viewfinder corners */}
        <path d="M40 30V24H46M74 30V24H68M40 72V78H46M74 72V78H68" fill="none" stroke={PAL.white} strokeWidth="2" />
        {/* The shutter button */}
        <circle cx="57" cy="92" r="5.4" fill={PAL.white} stroke={PAL.steel} strokeWidth="1.8" />
        {/* The fingers round the left edge, the thumb on the right */}
        {[66, 76, 86].map((y) => (
          <path key={y} d={fingerPath(0, 0, -9, 7, 6)} fill={SK} transform={`translate(38 ${y}) rotate(-90)`} />
        ))}
        <path d={fingerPath(0, 0, -20, 9, 7.4)} fill={SK} transform="translate(88 100) rotate(-22)" />
        <path d="M80 81Q81.8 84.6 81.6 88" fill="none" stroke={SKS} strokeWidth="1.3" />
      </g>
      {/* The flash going off at the top corner */}
      <Sparkle x={86} y={13} r={10} />
      <path d="M98 10L105 7M99 18L106 20M90 1.6" stroke={PAL.yellow} strokeWidth="3" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
