import { doekjespak, doekje } from '../echt/gerei';
import { useId, type JSX } from 'react';
import { Move } from '../kit';

export default {
  // "het billendoekje": the baby wipe — a soft sky blue pack of baby wipes lying flat, its white flip
  // lid open at the back, and one white wipe pulled half out of the opening, a soft fold in it.
  // On the intro card the wipe is pulled up out of the pack (three rounds: one wipe after the other).
  'w.billendoekje': () => {
    const id = `billendoekje-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    return (
      <g>
        {doekjespak()}
        {/* The wipe, pulled up out of the opening */}
        <clipPath id={id}>
          <path d="M0 0H120V72H80.5A20.5 4.2 0 0 1 39.5 72H0Z" />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <Move kind="from" dy={22}>{doekje()}</Move>
        </g>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
