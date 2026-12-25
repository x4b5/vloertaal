import { roereiBak } from '../echt/voedsel';
import type { JSX } from 'react';

export default {
  // "het roerei": scrambled eggs — a steel buffet tray full of soft yellow lumps of scrambled egg, a
  // steel serving spoon lying in it with its handle out over the rim.
  'w.roerei': () => roereiBak(),
} as Record<string, () => JSX.Element>;
