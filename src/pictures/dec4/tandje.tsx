import { tandje } from '../echt/dagelijks';
import type { JSX } from 'react';

export default {
  // "een tandje bijzetten" (literally: to put on a little tooth): to go a notch faster — two gears in
  // mesh; the big one misses one tooth, and the new tooth, in orange, is going into that gap.
  'w.tandje': tandje,
} as Record<string, () => JSX.Element>;
