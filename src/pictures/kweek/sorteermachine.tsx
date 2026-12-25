import { sorteermachine } from '../echt/klein';
import type { JSX } from 'react';

export default {
  // "de sorteermachine": the sorting machine (round 8, 5 December 2026) — one belt brings red and
  // green tomatoes mixed; at its end a steel splitter sends them two ways: a big red arrow down to the
  // left into a crate of red tomatoes, a big green arrow down to the right into a crate of green ones.
  // Before, a camera, a belt, chutes and two crates: too many small parts.
  // On the intro card a red tomato drops into the left crate.
  'w.sorteermachine': sorteermachine,
} as Record<string, () => JSX.Element>;
