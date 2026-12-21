/**
 * Word pictures of "Ouder en werk" (u.parent, 21 December 2026), drawn in the house style
 * (docs/tekenstijl.md): the sick child and the call to school in ./parent/sick, the school app in
 * ./parent/app, the talk with the teacher in ./parent/talk, and school hours and care in ./parent/times.
 */
import sick from './parent/sick';
import app from './parent/app';
import talk from './parent/talk';
import times from './parent/times';
import type { JSX } from 'react';

export default {
  ...sick,
  ...app,
  ...talk,
  ...times,
} as Record<string, () => JSX.Element>;
