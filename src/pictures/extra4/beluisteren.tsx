import type { JSX } from 'react';
import { Bust } from '../bust';
import { Move, PAL } from '../kit';

export default {
  // "beluisteren": to listen to (a message) — Bram holds his phone up to his ear and listens, his head
  // tilted to it; the phone's screen shows the voicemail sign (two rings joined by a line) and the
  // sound waves go from the phone to his ear.
  // On the intro card the waves go from the phone to his ear in pulses, each fading as it goes (he listens; the owner, 30 November 2026).
  'w.beluisteren': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* His hand round the lower end of the phone, beside his head (the hold pose, the phone over its
          gap), his arm from the shoulder, the elbow down (6 December 2026) */}
      <Bust who="bram" x={44} y={126} scale={0.74} expr="thinking" tilt={8} bold reach={[{ side: 'r', pose: 'hold', x: 93, y: 97, rotate: 8, scale: 0.62, elbow: [90, 123], hold: <>
        {/* The sound, from the phone to his ear */}
        <Move kind="pulse" dx={10}>
          <path d="M75 63A9 9 0 0 0 75 77M69 59A15 15 0 0 0 69 81" fill="none" stroke={PAL.sky} strokeWidth="4" />
        </Move>
        <g transform="rotate(8 93 60) translate(92 84) scale(.72) translate(-92 -84)">
          <rect x="79.5" y="29" width="30" height="58" rx="6" fill={PAL.slateDark} />
          <rect x="77" y="26" width="30" height="58" rx="6" fill={PAL.slate} />
          <rect x="80" y="32" width="24" height="46" rx="3" fill="#e3f5ff" />
          {/* The voicemail sign */}
          <circle cx="86.5" cy="50" r="4.6" fill="none" stroke={PAL.sky} strokeWidth="3.2" />
          <circle cx="97.5" cy="50" r="4.6" fill="none" stroke={PAL.sky} strokeWidth="3.2" />
          <path d="M86.5 54.6H97.5" stroke={PAL.sky} strokeWidth="3.2" />
          <path d="M88 64L94 67.5L88 71Z" fill={PAL.slate} stroke={PAL.slate} strokeWidth="1.6" />
        </g>
      </> }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
