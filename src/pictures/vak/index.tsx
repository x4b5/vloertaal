import type { JSX } from 'react';
import muur from './muur';
import stuc from './stuc';
import verf from './verf';

/** The pictures of trades that move as the job is done: ./delen.tsx. */
export default { ...muur, ...stuc, ...verf } as Record<string, () => JSX.Element>;
