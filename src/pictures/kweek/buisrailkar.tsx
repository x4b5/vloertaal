import { buisrailkar } from '../echt/apparaten';
import type { JSX } from 'react';

export default {
  // "de buisrailkar": the pipe-rail trolley — a low yellow trolley with a scissor lift and a guard rail
  // on its platform, its small wheels riding on two parallel white heating pipes on the floor.
  // Once and slowly: a load is lifted once (the owner's sunrise rule; lifting it three times looks odd).
  'w.buisrailkar': buisrailkar,
} as Record<string, () => JSX.Element>;
