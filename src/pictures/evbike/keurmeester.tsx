import { keurmeester } from '../echt/vierde';
import type { JSX } from 'react';

export default {
  // "de keurmeester": the MOT inspector — Amina with a clipboard against her chest shines a torch up at
  // the underside of a red car that stands raised on the lift above her (the posts and arms of "de
  // hefbrug").
  'w.keurmeester': keurmeester,
} as Record<string, () => JSX.Element>;
