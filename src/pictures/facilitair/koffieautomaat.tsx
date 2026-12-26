import { automaatbeker, koffiemachine } from '../echt/tweeentwintigste';
import { useId, type JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "de koffieautomaat": the coffee machine — a tall dark machine with a small lit screen and a column
  // of buttons, and below them an open niche where a white cup stands under the nozzle, a stream of
  // coffee running into it.
  // On the intro card the stream runs down out of the nozzle, then the coffee shows in the cup. Once and
  // slowly (one cup is filled).
  'w.koffieautomaat': () => {
    const id = `koffieautomaat-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    return (
    <g strokeLinejoin="round">
      {koffiemachine()}
      {/* The stream, running down out of the nozzle (clipped under it) */}
      <clipPath id={id}>
        <rect x="46" y="54" width="16" height="24" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Move kind="from" dy={-24} once>
          <path d="M54 52V78" stroke={PAL.brown} strokeWidth="3" strokeLinecap="round" />
        </Move>
      </g>
      {/* The cup, and the coffee rising in it */}
      {automaatbeker()}
      <Move kind="show">
        <ellipse cx="54" cy="70.4" rx="10.6" ry="2" fill="#5a3015" />
      </Move>
    </g>
    );
  },
} as Record<string, () => JSX.Element>;
