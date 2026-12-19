/**
 * Word pictures of "Op het land" (u.field, 19 December 2026), drawn in the house style
 * (docs/tekenstijl.md): picking fruit in ./field/fruit, vegetables from the field in ./field/veg,
 * kneeling and stretching in ./field/body, and the season in ./field/season. "Het seizoen" has no picture.
 */
import fruit from './field/fruit';
import veg from './field/veg';
import body from './field/body';
import season from './field/season';
import type { JSX } from 'react';

export default {
  ...fruit,
  ...veg,
  ...body,
  ...season,
} as Record<string, () => JSX.Element>;
