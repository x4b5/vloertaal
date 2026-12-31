import type { JSX } from 'react';
import { Sparkle, Hand, PAL, SKIN, Move } from '../kit';

const SK = SKIN.henk;

export default {
  // "een foto maken": to take a photo — a phone held up; on its screen, framed by the viewfinder
  // corners, a box with a dented corner; a finger presses the round shutter button under it, and
  // the flash goes off at the top of the phone (hands of 5 December 2026: pose "press").
  // On the intro card the finger comes to the button, then the flash (one fade).
  'w.fotomaken': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-6 60 60)">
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
        {/* The index finger on the shutter button, the arm in from the bottom right */}
        <Move kind="from" dx={10} dy={24} once><Hand pose="press" x={89.5} y={108.1} rotate={-70} scale={0.8} skin={SK} sleeve={[PAL.navyLight, PAL.navyShade]} mirror /></Move>
      </g>
      {/* The flash going off at the top corner */}
      <Move kind="show" once>
      <Sparkle x={86} y={13} r={10} />
      <path d="M98 10L105 7M99 18L106 20" stroke={PAL.yellow} strokeWidth="3" />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
