import type { JSX } from 'react';
import { cabine } from '../echt/machines';

export default {
  // "de cabine": the cab (where the driver sits) — the cab of the bin lorry, big and from the side (facing
  // left): through its large window the driver's seat and the steering wheel, a step and a grab handle by the
  // door, the mirror, the front wheel; the green body starts behind it (cut off).
  'w.cabine': cabine,
} as Record<string, () => JSX.Element>;
