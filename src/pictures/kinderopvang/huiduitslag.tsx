import { uitslag } from '../echt/bijplekken';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { ChildBust } from '../child';

export default {
  // "de huiduitslag": the rash — a toddler's head and shoulders (the style-B child of child.tsx), a
  // little worried, with pink patches of small red spots on its cheeks, forehead and chin.
  'w.huiduitslag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ChildBust x={60} y={118} scale={1.08} age="toddler" skin={SKIN.bram} hair="bob" tone="light" lash shirt={[PAL.yellow, PAL.yellowShade]} emotion="worried" />
      {/* The spots, in the bust's own box */}
      <g transform="translate(60 118) scale(1.08) translate(-60 -134)">
        {uitslag()}
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
