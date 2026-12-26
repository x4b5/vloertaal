import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { PAL } from '../kit';
import { HardHat } from '../kitMeer';
import { Bust } from '../bust';

/** The phone with a lesson of the app on it: a progress bar, two picture cards to choose from (a
 *  hard hat, a box), the hard hat chosen and right. Its box 36 x 62 from (x, y). */
function PracticePhone({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="2" y="3" width="36" height="74" rx="5" fill={PAL.slateDark} />
      <rect x="0" y="0" width="36" height="74" rx="5" fill={PAL.slate} />
      <rect x="3" y="5" width="30" height="64" rx="2.4" fill={PAL.white} />
      {/* The progress bar of the lesson */}
      <rect x="6" y="9" width="24" height="4" rx="1.4" fill={PAL.paperShade} />
      <rect x="6" y="9" width="15" height="4" rx="1.4" fill={PAL.ok} />
      {/* Two picture cards: the hard hat (chosen, a green edge) and a box */}
      <rect x="6" y="17" width="24" height="16" rx="2" fill={PAL.ok} />
      <rect x="7.6" y="18.6" width="20.8" height="12.8" rx="1.4" fill={PAL.white} />
      <HardHat x={18} y={29} s={0.18} worn />
      <rect x="6" y="36" width="24" height="17" rx="2" fill={PAL.paperShade} />
      <rect x="7.6" y="37.6" width="20.8" height="13.8" rx="1.4" fill={PAL.white} />
      <path d="M13 42H23V50H13Z" fill={PAL.card} />
      <path d="M13 42L15 40H25L23 42Z" fill={PAL.cardLight} />
      <path d="M23 42L25 40V48L23 50Z" fill={PAL.cardShade} />
      <Tick x={30} y={18} r={6} color={PAL.ok} shade={PAL.okShade} />
    </g>
  );
}

export default {
  // "oefenen": to practise — Bram practises his Dutch on his phone: a lesson of the app, a picture
  // choice, the right card ticked green, the progress bar half full. A memory picture ('hook').
  'w.oefenen': () => (
    <g>
      <Bust who="bram" x={40} y={128} scale={0.74} expr="pleased" gaze={[1.6, 0.5]} bold reach={[{ side: 'r', pose: 'vel', x: 86, y: 100, rotate: 4, scale: 0.6, elbow: [99, 128], keep: true, hold: <g transform="translate(86 66) skewY(12) scale(.56 .72) translate(-86 -58)"><PracticePhone x={68} y={20} /></g> }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
