import { treden } from '../echt/plekken';
import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Boot } from '../echt/werkschoen';

export default {
  // "de stap": the step (one small part of a task) — a task as three steps up to the tick at the top
  // (done). The boot stands on the step in the middle, its tread yellow: this step, now; the step
  // below is done, the one above still to come. A memory picture ('hook'). The tick is blue (drawing
  // review, 20 December 2026: a green tick reads as "your answer is right" in the app).
  'w.stap': () => (
    <g strokeLinejoin="round">
      {treden()}
      <Boot x={31} y={18} s={0.42} />
      <Tick x={96} y={20} r={13} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
