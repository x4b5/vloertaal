import { blauweEnvelop } from '../echt/negende';
import type { JSX } from 'react';

export default {
  // "de blauwe envelop": the blue envelope (letters from the Belastingdienst come in it) — a blue
  // envelope with a white address window, lying a little crooked on a brown doormat just inside the
  // door. No text and no logo: grey lines in the window only.
  'w.blauweenvelop': () => blauweEnvelop(),
} as Record<string, () => JSX.Element>;
