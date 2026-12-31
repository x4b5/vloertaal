import { blisterkaart } from '../echt/fabriek';
import type { JSX } from 'react';


export default {
  // "de verpakking": the packaging — a yellow blister card with a hang tab, and on it a clear
  // plastic bubble (light blue, standing out to the front) with two green batteries inside:
  // the product you see through the wrapping that is sold around it.
  'w.verpakking': () => blisterkaart(),
} as Record<string, () => JSX.Element>;
