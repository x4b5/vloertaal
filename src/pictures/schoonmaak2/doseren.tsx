import { doseerbeker, doseerbekerVoor, doseerfles } from '../echt/drieentwintigste';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "doseren": to measure out — a purple bottle of product, tipped over a clear measuring cup, pours a
  // purple stream into it; the liquid stands exactly at the red line on the cup's scale (the right amount).
  // Once: the bottle tips over into the pour while the liquid rises to the red line; then the stream shows.
  'w.doseren': () => (
    <g strokeLinejoin="round">
      {doseerbeker()}
      {/* The liquid, up to the red line */}
      <Move kind="sag" grow={0.25} once>
        <path d="M53.6 78H96.6L95 101Q95 105 91 105H59Q55 105 55 101Z" fill={PAL.purple} />
        <path d="M86 80H96.5L95 101Q95 105 91 105H86Q90 100 88 80Z" fill={PAL.purpleShade} />
        <ellipse cx="75" cy="78" rx="21.5" ry="3.2" fill={PAL.purpleLight} />
      </Move>
      {doseerbekerVoor()}
      {/* The stream */}
      <Move kind="show">
        <path d="M56.500 56.500Q69.500 56 70 77" fill="none" stroke={PAL.purple} strokeWidth="4" strokeLinecap="round" />
      </Move>
      {/* The bottle, tipped over the cup */}
      <Move kind="turn" turn={-75} at={[38, 44]} once>
        <g transform="translate(38 44) rotate(122)">
          <g transform="scale(.62) translate(-60 -60)">{doseerfles()}</g>
        </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
