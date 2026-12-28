import type { JSX } from 'react';
import garage from './garage';
import groen from './groen';
import hout from './hout';
import keukenzorg from './keukenzorg';
import klussen from './klussen';
import machines from './machines';
import meet from './meet';
import monteur from './monteur';
import muur from './muur';
import schroeven from './schroeven';
import stuc from './stuc';
import techniek from './techniek';
import verf from './verf';

/** The pictures of trades that move as the job is done: ./delen.tsx. */
export default { ...muur, ...stuc, ...verf, ...hout, ...meet, ...techniek, ...garage, ...machines, ...groen, ...schroeven, ...keukenzorg, ...monteur, ...klussen } as Record<string, () => JSX.Element>;
