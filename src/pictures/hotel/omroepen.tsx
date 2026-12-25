import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { LostBoy } from '../child';
import { Bust } from '../bust';

export default {
  // "omroepen": to announce over the speakers — Jada speaks into a microphone on a gooseneck stand;
  // a loudspeaker horn high on the right sends it out (the sound arcs), and her speech bubble shows
  // what it is about: the lost boy in the red coat and blue cap.
  'w.omroepen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The loudspeaker horn on its bracket, and the sound */}
      <path d="M86 46V30" stroke={PAL.steelDark} strokeWidth="2.6" />
      <path d="M74 26H82L98 16V42L82 32H74Z" fill={PAL.paperShade} />
      <path d="M82 26L98 16V42L82 32Z" fill={PAL.mist} />
      <rect x="70" y="24" width="7" height="10" rx="1.4" fill={PAL.steelDark} />
      <path d="M96 18.6V39.4" stroke={PAL.steel} strokeWidth="2" />
      <path d="M102 21Q106 29 102 37M107 16Q114 29 107 42" fill="none" stroke={PAL.sky} strokeWidth="3" />
      <g transform="translate(-7 -21) scale(1.18)">
        {/* Jada at the microphone */}
        <Bust who="jada" x={42} y={122} scale={0.6} talk />
        <path d="M80 120V104Q80 94 70 90L62 87" fill="none" stroke={PAL.slate} strokeWidth="2.6" />
        <rect x="72" y="114" width="16" height="6" rx="1.4" fill={PAL.slate} />
        <path d="M56.6 84.4L64 87.6" stroke={PAL.slateDark} strokeWidth="5.6" />
        <circle cx="56" cy="84" r="3.4" fill={PAL.steel} />
      </g>
      <g transform="translate(1 0) scale(0.85)">
        {/* What it is about: the lost boy */}
        <Bubble x={8} y={6} w={40} h={38} tail="right">
          <LostBoy x={28} y={42} s={0.5} sad />
        </Bubble>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
