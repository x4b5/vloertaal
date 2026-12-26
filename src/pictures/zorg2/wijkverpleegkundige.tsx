import type { JSX } from 'react';
import { wijkverpleegkundige } from '../echt/zesde';

export default {
  // "de wijkverpleegkundige": the district nurse, with her bag at someone's front door.
  'w.wijkverpleegkundige': wijkverpleegkundige,
} as Record<string, () => JSX.Element>;
