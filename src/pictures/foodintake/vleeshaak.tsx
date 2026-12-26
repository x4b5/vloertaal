import { hamAanHaak } from '../echt/zeventiende';
import type { JSX } from 'react';

export default {
  // "de vleeshaak": the meat hook — a steel S-hook hanging from its trolley on the rail, a ham
  // (cut open: red, with its white fat and the bone) hanging from the hook.
  'w.vleeshaak': hamAanHaak,
} as Record<string, () => JSX.Element>;
