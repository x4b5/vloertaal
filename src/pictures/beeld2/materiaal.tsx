import { bouwmateriaal } from '../echt/zeventiende';
import type { JSX } from 'react';

export default {
  // "het materiaal": the materials (what you need for the work) — a pallet with what the job uses up:
  // a stack of planks, bricks and bags of cement. Not tools (that is
  // "klaarleggen", the tools on the bench): the stuff itself. A memory picture ('hook').
  'w.materiaal': bouwmateriaal,
} as Record<string, () => JSX.Element>;
