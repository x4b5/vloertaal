/**
 * Word pictures of "Weer en werk" (u.weather, 19 December 2026): one file per lesson in ./weather,
 * drawn in the house style (docs/tekenstijl.md).
 */
import heat from './weather/heat';
import cold from './weather/cold';
import windrain from './weather/windrain';
import alert from './weather/alert';
import type { JSX } from 'react';

export default {
  ...heat,
  ...cold,
  ...windrain,
  ...alert,
} as Record<string, () => JSX.Element>;
