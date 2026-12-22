/**
 * Word pictures of "De klantmanager" (u.caseworker, 21 December 2026), drawn in the house style
 * (docs/tekenstijl.md): the talk at the town hall in ./caseworker/talk, the civic integration in
 * ./caseworker/route, from benefit to work in ./caseworker/work, and passing on changes in
 * ./caseworker/change.
 */
import talk from './caseworker/talk';
import route from './caseworker/route';
import work from './caseworker/work';
import change from './caseworker/change';
import type { JSX } from 'react';

export default {
  ...talk,
  ...route,
  ...work,
  ...change,
} as Record<string, () => JSX.Element>;
