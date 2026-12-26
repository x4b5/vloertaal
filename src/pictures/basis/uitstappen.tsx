import { uitstappen } from '../echt/achtste';
import type { JSX } from 'react';

export default {
  // "uitstappen": to get out (of a car, a bus or a train) — the same work van as "instappen", its side door open; one
  // foot still on the step, one on the ground, an orange arrow points away from the van. On the intro card she comes
  // out of the door (once: she gets out).
  'w.uitstappen': () => uitstappen(),
} as Record<string, () => JSX.Element>;
