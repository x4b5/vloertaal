import { lessenaar } from '../echt/slotronde4';
import type { JSX } from 'react';

export default {
  // "het bedieningspaneel": the control panel — a low steel console body fixed on the floor, its
  // big sloping grey face with a lit blue screen (two short bars), a rotary dial and a blue and an
  // orange push button.
  'w.bedieningspaneel': () => lessenaar(),
} as Record<string, () => JSX.Element>;
