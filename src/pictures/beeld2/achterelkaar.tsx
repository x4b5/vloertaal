import { ketenblad } from '../echt/slotronde3';
import type { JSX } from 'react';

export default {
  // "achter elkaar": in a row, one after the other ("zes dagen achter elkaar gewerkt") — a wall
  // calendar with a week in each row; in the top row six working days one after the other are
  // orange (the orange of the working hours on the clock of "de werkdag" and "eerder weg"), joined
  // without a gap; the seventh day is free. A memory picture ('hook').
  'w.achterelkaar': () => ketenblad(),
} as Record<string, () => JSX.Element>;
