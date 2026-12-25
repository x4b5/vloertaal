import { camerawand } from '../echt/dagding';
import { Blad, Voorkant } from '../zitten';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de meldkamer": the control room (where people watch the cameras and take calls) — a wall of six
  // screens with camera views, and in front of it at the desk a guard (Henk) with a headset and its
  // microphone at his mouth.
  'w.meldkamer': () => (
    <g strokeLinejoin="round">
      {/* The wall of screens */}
      {camerawand()}
      {/* The guard */}
      <Bust who="henk" x={60} y={116} scale={0.6} expr="neutral" bold />
      {/* The headset: the band, the ear cups, the microphone */}
      <path d="M49.4 74C46 60 51 50.6 60.6 50.6C68 50.6 72.4 55 73 63" fill="none" stroke={PAL.steelDark} strokeWidth="3" strokeLinecap="round" />
      <rect x="45.6" y="69" width="6.6" height="11" rx="2.4" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="1.2" />
      <path d="M49 79Q51 86.6 59 86.4" fill="none" stroke={PAL.slateDark} strokeWidth="2" strokeLinecap="round" />
      <circle cx="59.6" cy="86.2" r="2.2" fill={PAL.slateDark} />
      {/* The desk, closed in front: his body does not come out under it */}
      <Voorkant x0={14} x1={106} y={105} floor={118} />
      <Blad x0={10} x1={110} y={100} h={5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
