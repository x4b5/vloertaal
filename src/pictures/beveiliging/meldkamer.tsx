import { hoofdset } from '../echt/tuin';
import { camerawand } from '../echt/dagding';
import { Blad, Voorkant } from '../zitten';
import type { JSX } from 'react';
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
      <Bust who="henk" x={60} y={114.6} scale={0.6} expr="neutral" bold />
      <g transform="translate(23.5 45.8) scale(.56 .5)">{hoofdset()}</g>
      {/* The desk, closed in front: his body does not come out under it */}
      <Voorkant x0={14} x1={106} y={105} floor={118} />
      <Blad x0={10} x1={110} y={100} h={5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
