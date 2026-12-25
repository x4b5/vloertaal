import { heggenschaar } from '../echt/snijden';
import type { JSX } from 'react';

export default {
  // "de heggenschaar": the hedge trimmer — a yellow motor body with a dark loop handle at the back and a
  // dark bow handle at the front, and a long steel cutting bar with sharp teeth along both edges.
  // On the intro card the trimmer sweeps along, as along the top of a hedge (three rounds: the tool at work).
  'w.heggenschaar': heggenschaar,
} as Record<string, () => JSX.Element>;
