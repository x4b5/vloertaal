import { lintzaag } from '../echt/fabriek';
import type { JSX } from 'react';

export default {
  // "de vleeszaag": the meat saw (a machine with a blade that cuts through meat and bone) — a steel
  // band saw: the tall housing with its upper and lower wheel, the blade with its teeth running down
  // between them through the table, the yellow guard over the blade down to just above the meat, and
  // the steel push plate behind the meat: the hands stay away from the blade.
  'w.vleeszaag': () => lintzaag(),
} as Record<string, () => JSX.Element>;
