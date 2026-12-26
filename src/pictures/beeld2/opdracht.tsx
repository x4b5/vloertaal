import type { JSX } from 'react';
import { opdracht } from '../echt/vijfde';
import { Hall } from './praktijkopleider';

export default {
  // "de opdracht": the assignment (the job at a company): he gets the sheet with the work, the company behind them.
  'w.opdracht': () => opdracht(<Hall />),
} as Record<string, () => JSX.Element>;
