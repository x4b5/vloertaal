import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { LostBoy } from '../child';
import { Figure } from '../bust';

export default {
  // "het ontmoetingspunt": the meeting point — a blue meeting-point sign on a pole (four white arrows
  // pointing in to a dot), and beside it the lost boy in the red coat and blue cap holding Jada's
  // hand: they wait there for his parents.
  'w.ontmoetingspunt': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={3.6} />
      {/* The sign on its pole */}
      <rect x="26.6" y="48" width="6.8" height="56" rx="1" fill={PAL.steel} />
      <rect x="30.6" y="48" width="2.8" height="56" fill={PAL.steelDark} />
      <rect x="8" y="12" width="44" height="44" rx="2.4" fill={PAL.blueShade} transform="translate(0 3)" />
      <rect x="8" y="12" width="44" height="44" rx="2.4" fill={PAL.blue} />
      <rect x="11" y="15" width="38" height="38" rx="1.6" fill="none" stroke={PAL.white} strokeWidth="1.6" />
      <Arrow from={[30, 18]} to={[30, 28]} color={PAL.white} width={3.6} head={6.4} />
      <Arrow from={[30, 50]} to={[30, 40]} color={PAL.white} width={3.6} head={6.4} />
      <Arrow from={[14, 34]} to={[24, 34]} color={PAL.white} width={3.6} head={6.4} />
      <Arrow from={[46, 34]} to={[36, 34]} color={PAL.white} width={3.6} head={6.4} />
      <circle cx="30" cy="34" r="3.4" fill={PAL.white} />
      {/* The boy and Jada, hand in hand */}
      <LostBoy x={64} y={104} s={0.74} reach={[19.6, -41]} />
      <Figure who="jada" x={94} y={104} s={0.8} step={0} left expr="pleased" gaze={[-1, 0.4]} near={[[14, -54], [16, -42.4]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
