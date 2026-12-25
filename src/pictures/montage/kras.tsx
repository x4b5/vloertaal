import { lakplaat, krasLijn } from '../echt/ambacht';
import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "de kras": the scratch — a blue painted panel with one long bright scratch through the paint
  // (light metal showing), and an inspector's magnifier over it that shows the scratch bigger.
  'w.kras': () => {
    return (
      <g strokeLinejoin="round">
        {lakplaat()}
        {/* The scratch through the paint */}
        {krasLijn()}
        {/* The magnifier: lens over the scratch, handle to the bottom right */}
        <path d="M78 60L96 80" stroke={PAL.slateDark} strokeWidth="8" strokeLinecap="round" />
        <circle cx="66" cy="50" r="19" fill={PAL.steelDark} />
        <circle cx="65.6" cy="49.6" r="17.4" fill={PAL.silver} />
        <clipPath id="kras-lens">
          <circle cx="66" cy="50" r="15" />
        </clipPath>
        <g clipPath="url(#kras-lens)">
          <circle cx="66" cy="50" r="15" fill={PAL.blue} />
          <g transform="translate(66 50) scale(1.8) translate(-64 -56)">{krasLijn()}</g>
        </g>
        <path d="M55 44A12 12 0 0 1 62 38" fill="none" stroke={PAL.white} strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
