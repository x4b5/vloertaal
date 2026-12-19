/**
 * Word pictures of "Op de vrachtwagen" (u.truck, 19 December 2026), drawn in the house style
 * (docs/tekenstijl.md): securing the load in ./truck/load, driving and rest times in ./truck/drive,
 * the distribution centre in ./truck/dc, and a breakdown on the motorway in ./truck/breakdown.
 * "De rijtijd" has no picture.
 */
import load from './truck/load';
import drive from './truck/drive';
import dc from './truck/dc';
import breakdown from './truck/breakdown';
import type { JSX } from 'react';

export default {
  ...load,
  ...drive,
  ...dc,
  ...breakdown,
} as Record<string, () => JSX.Element>;
