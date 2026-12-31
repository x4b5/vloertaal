/**
 * Word pictures of the common words of "Mensen, gevoel en lichaam" and "Dag, stad en vrije tijd"
 * (u.peoplebody and u.dayandtown, 24 December 2026), in the house style (docs/tekenstijl.md).
 */
import type { JSX } from 'react';
import people from './common/people';
import town from './common/town';

export default { ...people, ...town } as Record<string, () => JSX.Element>;
