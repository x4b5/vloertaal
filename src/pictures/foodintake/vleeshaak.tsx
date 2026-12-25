import { vleesAanHaak } from '../echt/voedsel';
import type { JSX } from 'react';

export default {
  // "de vleeshaak": the meat hook — a steel S-hook hanging from its trolley on the rail, a leg of meat
  // (red with its white fat and the knuckle of the bone) hanging from the hook.
  'w.vleeshaak': () => vleesAanHaak(),
} as Record<string, () => JSX.Element>;
