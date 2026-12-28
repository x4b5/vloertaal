import type { JSX } from 'react';
import hout from './hout';
import meet from './meet';
import muur from './muur';
import stuc from './stuc';
import techniek from './techniek';
import verf from './verf';

/** The pictures of trades that move as the job is done: ./delen.tsx. */
export default { ...muur, ...stuc, ...verf, ...hout, ...meet, ...techniek } as Record<string, () => JSX.Element>;
