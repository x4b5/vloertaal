import type { JSX } from 'react';
import { Cross } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Kettle } from './parts';

export default {
  // "defect": faulty (it does not work) — the returned kettle, plugged in but dead: its light is off, a
  // crack runs down its side, a thin wisp of smoke comes from its base, and the red cross: it does not work.
  'w.defect': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={52} cy={104} rx={42} ry={4} />
      {/* The cord and the plug */}
      <path d="M78 100Q96 100 98 88Q100 78 106 78" fill="none" stroke={PAL.slate} strokeWidth="3" />
      <rect x="104" y="72" width="8" height="12" rx="1.5" fill={PAL.slate} />
      <Kettle x={50} y={104} s={1.7} light={false} />
      {/* The crack */}
      <path d="M40 30L46 40L40 48L47 58L42 66" fill="none" stroke={PAL.slate} strokeWidth="2.4" />
      {/* A wisp of smoke from the base */}
      <path d="M22 88Q16 80 22 72Q28 64 20 56" fill="none" stroke={PAL.steel} strokeWidth="3.4" />
      <Cross x={94} y={30} r={15} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
