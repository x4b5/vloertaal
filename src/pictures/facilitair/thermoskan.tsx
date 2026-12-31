import { thermoskan } from '../echt/huishoud';
import type { JSX } from 'react';

export default {
  // "de thermoskan": the thermos jug — a tall, slim steel pump jug: a black pump top with a red push
  // button and a spout sticking out to the left, a black handle on the right, and steam from the spout
  // (the coffee stays hot).
  // On the intro card the steam rises out of the spout: it dissolves as it rises, then comes again (the owner, 30 November 2026).
  'w.thermoskan': thermoskan,
} as Record<string, () => JSX.Element>;
