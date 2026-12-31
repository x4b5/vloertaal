import type { JSX } from 'react';
import { vrachtwagenStil } from '../echt/voertuigen';
import { weegbrug } from '../echt/zesde';

export default {
  // "de weegbrug": the weighbridge: a lorry with all its wheels on the plate, the weight on the post.
  'w.weegbrug': () => weegbrug(<g transform="translate(2 28) scale(.74)">{vrachtwagenStil()}</g>),
} as Record<string, () => JSX.Element>;
