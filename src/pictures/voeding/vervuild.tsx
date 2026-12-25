import { vuilWolk } from '../echt/allerlei';
import { vuilGlas } from '../echt/allerlei';
import type { JSX } from 'react';
import { Cross } from '../kitMeer';
import { Move } from '../kit';

export default {
  // "vervuild": contaminated (something dirty got in) — round 8, 5 December 2026: a tall glass of clear
  // water with a brown cloud of dirt drifting down into it, and a red cross beside it: not clean, do not
  // use. Before, a bowl of dough with dark specks: it read as "soup with pepper".
  // On the intro card the dirty cloud sinks into the water, once and slowly.
  'w.vervuild': () => (
    <g>
      <g transform="translate(-10 0)">
        {vuilGlas()}
        <Move kind="slow" dy={-10} once>
          {vuilWolk()}
        </Move>
      </g>
      <Cross x={99} y={28} r={16} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
