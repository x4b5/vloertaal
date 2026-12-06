import { work1Nl } from './work1';
import { work2Nl } from './work2';
import { work3Nl } from './work3';
import { work4Nl } from './work4';
import { work5Nl } from './work5';
import { work6Nl } from './work6';

/**
 * The tips of the work topics and the sectors (parts 1 to 4, by the ids of src/i18n/work), of the
 * Belgian course and of the regions (part 5), and of the third topics of Maken en verplaatsen (part 6), in Dutch, for the coach's line. Same rules as basis.ts.
 */
export const workNl: Readonly<Record<string, string>> = { ...work1Nl, ...work2Nl, ...work3Nl, ...work4Nl, ...work5Nl, ...work6Nl };
