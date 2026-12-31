import { haakblok } from '../echt/figspul4';
import type { JSX } from 'react';
import { Reikt } from '../reikt';

export default {
  // "de signaalgever": the banksman — Bram in his orange hi-vis vest, his right arm straight up with the
  // palm open (the hand signal to the crane driver), and the crane's hook hanging at the top right.
  // His arm goes up into the signal (three rounds: he keeps signalling).
  'w.signaalgever': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {haakblok()}
      {/* His raised arm from the shoulder, the elbow out, the open hand (6 December 2026); it swings up
          about the shoulder */}
      <Reikt ms={3600} momenten={[[0, {}], [0.14, { zwenk: 26 }], [0.3, { zwenk: -5 }], [0.46, { zwenk: 26 }], [0.62, { zwenk: -5 }], [0.78, { zwenk: 24 }], [0.92, {}]]} who="bram" x={52} y={124} scale={0.8} expr="neutral" reach={[{ side: 'l', mirror: true, x: 17, y: 58, rotate: -4, scale: 0.62, elbow: [10, 88], }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
