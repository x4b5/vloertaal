import { balenpers } from '../echt/apparaten';
import { type JSX } from 'react';

export default {
  // "de balenpers": the baler — a tall blue vertical baler in a slanted view: the dark motor and
  // the press cylinder on top, the loading opening with cardboard in it, the bale door below with its
  // two big latches, and a control box with a red emergency stop on the side.
  // On the intro card the press plate goes down in the opening onto the cardboard (three rounds:
  // the machine at work).
  'w.balenpers': balenpers,
} as Record<string, () => JSX.Element>;
