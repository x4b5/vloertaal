import type { JSX } from 'react';
import { PAL, Shade, Sparkle } from '../kit';
import { Figure } from '../bust';

/** The rolled diploma of "het diploma" (group13), without the cap: a paper roll with a red ribbon. */
function Scroll() {
  return (
    <g>
      <rect x="16" y="70" width="92" height="22" rx="11" fill={PAL.paperShade} />
      <rect x="16" y="68" width="92" height="22" rx="11" fill={PAL.paper} />
      <rect x="16" y="82" width="92" height="8" rx="4" fill={PAL.paperShade} />
      <ellipse cx="104" cy="79" rx="6" ry="11" fill={PAL.mist} />
      <ellipse cx="104" cy="79" rx="2.6" ry="5" fill={PAL.steel} />
      <rect x="56" y="66" width="10" height="26" fill={PAL.red} />
      <path d="M60 90L52 106L58 103L61 108L64 92Z" fill={PAL.redShade} />
      <path d="M62 90L70 104L64 102L62 108Z" fill={PAL.red} />
    </g>
  );
}

export default {
  // "verder komen": to get ahead — a path winds up a green hill; Jada walks up it, and at the top
  // lies the diploma of "het diploma": learning takes you further. A memory picture ('hook').
  'w.verderkomen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The hill */}
      <Shade color={PAL.leafShade} opacity={1} at={[120, 84, 26, 50]}>
        <path d="M0 110V98Q34 96 52 80Q72 60 88 50Q96 45 102 48Q112 56 120 74V110Z" fill={PAL.leaf} />
      </Shade>
      {/* The path up the hill */}
      <path d="M2 106Q36 100 54 84Q72 66 92 52" fill="none" stroke={PAL.tape} strokeWidth="6" />
      {/* The diploma at the top */}
      <g transform="translate(77 18) scale(0.3) rotate(-10 62 80)">
        <Scroll />
      </g>
      <Sparkle x={106} y={28} r={5} />
      <Sparkle x={84} y={26} r={3.4} />
      <Figure who="jada" x={52} y={86} s={0.5} step={0.8} expr="pleased" gaze={[1, -0.3]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
