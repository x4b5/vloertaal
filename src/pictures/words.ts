import type { JSX } from 'react';
import first from './wordsFirst';
import rest from './wordsRest';

/** Every word picture in one map: for the tests and the scripts. The app loads the two files apart (./index.ts). */
const words: Record<string, () => JSX.Element> = { ...first, ...rest };
export default words;
