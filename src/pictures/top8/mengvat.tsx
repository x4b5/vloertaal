import { mengvat } from '../echt/apparaten';
import { type JSX } from 'react';

export default {
  // "het mengvat": the mixing tank (a big tank with a mixer in it) — a big steel tank on four legs, open
  // at the top: inside, yellow paint with an orange swirl round the stirrer's shaft, which comes down from
  // a blue motor on a bracket above the tank. On the intro card the swirl turns round the shaft (three
  // rounds: the mixer at work).
  'w.mengvat': () => mengvat(),
} as Record<string, () => JSX.Element>;
