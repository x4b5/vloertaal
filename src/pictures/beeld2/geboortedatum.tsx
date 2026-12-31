import { BabyInDoek } from '../baby';
import type { JSX } from 'react';
import { Calendar } from '../kitMeer';
import { Ground, PAL, SKIN } from '../kit';

export default {
  // "de geboortedatum": the date of birth — the month calendar with one day marked, and in front of it
  // a newborn baby asleep in its blanket: the day you were born.
  'w.geboortedatum': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Calendar x={12} y={14} w={64} h={62} mark={6} />
      <Ground cx={74} cy={106} rx={36} ry={4} />
      <BabyInDoek x={72} y={91} s={1.16} rot={-4} cloth={[PAL.ice, PAL.sky]} line={PAL.skyShade} skin={SKIN.amina} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
