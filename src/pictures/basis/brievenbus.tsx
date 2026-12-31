import { brievenkast, brievenlip } from '../echt/slotronde3';
import { useId, type JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "de brievenbus": the letterbox — a green letterbox on a post by the house, with a dark slot
  // under its flap and a white letter going into the slot. On the intro card the letter slides
  // down into the slot, once (a letter arrives).
  'w.brievenbus': () => {
    const id = `brievenbus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    return (
      <g strokeLinejoin="round">
        {brievenkast()}
        {/* The letter, going into the slot (only the part above the slot shows) */}
        <clipPath id={id}>
          <rect x="0" y="0" width="120" height="60" />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <Move kind="from" dy={-30} once>
            <g transform="rotate(-6 54 40)">
              <rect x="36" y="14" width="36" height="50" rx="3" fill={PAL.paperShade} />
              <rect x="34" y="12" width="36" height="50" rx="3" fill={PAL.white} />
              <path d="M38 16L52 28L66 16" fill="none" stroke={PAL.mist} strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </Move>
        </g>
        {brievenlip()}
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
