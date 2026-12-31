import type { JSX } from 'react';
import { Box, Motion } from '../kit';
import { PAL } from '../kit';
import { verklaring } from '../echt/zesde';

export default {
  // "de verklaring": the statement: she writes down what happened, a box that fell.
  'w.verklaring': () => verklaring(<g>
        <g transform="rotate(-24 31 24)">
          <Box x={20} y={16} w={18} h={14} depth={6} tape={false} />
        </g>
        <Motion x={30} y={22} dir={-150} spread={50} n={2} len={5} gap={12} width={2.4} />
        <path d="M14 33H48" stroke={PAL.steel} strokeWidth="2.4" />
      </g>),
} as Record<string, () => JSX.Element>;
