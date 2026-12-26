import { uitstappen } from '../echt/achtste';
import type { JSX } from 'react';

export default {
  // "uitstappen": to get out (of a car, a bus or a train) — the same work van as "instappen", its side
  // door open; the worker has stepped down out of it and walks away to the right, an orange arrow points
  // out. On the intro card she comes out of the door and walks away (once: she gets out).
  'w.uitstappen': () => uitstappen(),
} as Record<string, () => JSX.Element>;
