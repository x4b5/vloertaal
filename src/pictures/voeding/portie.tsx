import { portie } from '../echt/stoffen';
import type { JSX } from 'react';

export default {
  // "de portie": the portion — one white plate with one person's helping on it: one piece of meat, a
  // scoop of mash and a small heap of green beans.
  'w.portie': portie,
} as Record<string, () => JSX.Element>;
