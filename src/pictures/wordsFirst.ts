import './handMeer';
import './stof';
import type { JSX } from 'react';
import group1 from './group1';
import group2 from './group2';
import group18 from './group18';
import group35 from './group35';
import group51 from './group51';
import groupAbstract from './groupAbstract';

/**
 * The word pictures of the first topics (src/pictures/firstTopics.ts), in a small file of their own.
 * On a slow connection a new learner waits only for these; the other pictures (./wordsRest.ts, about ten
 * times as much) come right behind them (24 December 2026: with all of them at once, the first home
 * took about 27 seconds on a slow 3G line). tests/firstPictures.test.ts checks that no picture of
 * those topics is missing here: a picture for them goes in one of these groups.
 */
const first: Record<string, () => JSX.Element> = {
  ...group1,
  ...group2,
  ...group18,
  ...group35,
  ...group51,
  ...groupAbstract,
};
export default first;
/** Which drawings get depth: with the first pictures, so it is not in the start file. */
export { platen } from './platenEerste';
export const url: string = import.meta.url;
