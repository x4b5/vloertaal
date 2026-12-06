import type { JSX } from 'react';
import { Box, PAL } from '../kit';
import { Paper } from './parts';

export default {
  // "de pakbon": the packing slip (the paper that says what is in the delivery) — a white slip lying on
  // top of the box it came with: a barcode at the top and rows, each a small box with a
  // line and a count of strokes: what is in the delivery.
  'w.pakbon': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Box x={8} y={70} w={74} h={36} depth={22} tape={false} />
      <Paper x={30} y={12} w={60} h={78} rot={8}>
        <g transform="rotate(8 60 51)">
          {/* The barcode */}
          <path d="M38 22V32M41 22V32M46 22V32M49 22V32M54 22V32M57 22V32M62 22V32" stroke={PAL.ink} strokeWidth="2" strokeLinecap="butt" />
          <path d="M70 24H82M70 30H78" stroke={PAL.line} strokeWidth="2.4" />
          {[42, 56, 70].map((ry, i) => (
            <g key={ry}>
              <rect x="37" y={ry - 4} width="9" height="8" rx="1" fill={PAL.card} />
              <path d={`M51 ${ry}H${[70, 66, 72][i]}`} stroke={PAL.line} strokeWidth="2.6" />
              <path d={`M76 ${ry - 3}V${ry + 3}M80 ${ry - 3}V${ry + 3}${i !== 1 ? `M84 ${ry - 3}V${ry + 3}` : ''}`} stroke={PAL.slate} strokeWidth="2" />
            </g>
          ))}
        </g>
      </Paper>
    </g>
  ),
} as Record<string, () => JSX.Element>;
