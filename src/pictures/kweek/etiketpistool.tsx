import { prijsje, prijstang } from '../echt/straat';
import { useId, type JSX } from 'react';
import { Move } from '../kit';

export default {
  // "het etiketpistool": the label gun — a blue hand-held labeller with a dark pistol grip and a
  // grey squeeze lever, a big roll of white labels on its back, and one white label sticking out
  // at its nose on the left.
  'w.etiketpistool': () => {
    const id = `ep-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    return (
    <g strokeLinejoin="round" transform="translate(4 0)">
      {prijstang()}
      {/* The label coming out at the nose (Move: it slides out of the nose; clipped at the nose's
          edge, so it never shows over the nose) */}
      <clipPath id={id}>
        <rect x="-10" y="30" width="30" height="40" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
      <Move kind="from" dx={13}>
        {prijsje()}
      </Move>
      </g>
    </g>
    );
  },
} as Record<string, () => JSX.Element>;
