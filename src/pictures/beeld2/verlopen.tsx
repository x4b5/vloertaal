import { useId, type JSX } from 'react';
import { PAL, Shine } from '../kit';
import { Bust } from '../bust';

/** A sand timer whose sand has run down completely, centred on (cx, cy); `s` = 1 is 28 tall. */
function EmptyTimer({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-8 -11L8 -11L1.6 0L8 11L-8 11L-1.6 0Z" fill={PAL.white} fillOpacity={0.28} stroke={PAL.white} strokeWidth="2.6" />
      {/* All the sand is at the bottom: the top glass is empty, nothing runs any more */}
      <path d="M-6.6 10L-2.2 2.6Q0 1.4 2.2 2.6L6.6 10Z" fill={PAL.yellowLight} />
      <path d="M-11 -13.4H11M-11 13.4H11" stroke={PAL.white} strokeWidth="4" />
    </g>
  );
}

export default {
  // "verlopen": to expire (no longer valid) — a pass with Jada's photo, and on its corner a red badge
  // with a sand timer whose sand has all run down: the time of the pass is over.
  // (The sand timer of "tijdelijk" still runs, on an orange badge.)
  'w.verlopen': () => {
    const id = `verlopen-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    return (
      <g>
        <g transform="rotate(-6 54 54)">
          <rect x="8" y="26" width="90" height="58" rx="6" fill={PAL.mist} transform="translate(0 4)" />
          <rect x="8" y="26" width="90" height="58" rx="6" fill={PAL.paper} />
          <path d="M8 32A6 6 0 0 1 14 26H92A6 6 0 0 1 98 32V38H8Z" fill={PAL.blue} />
          {/* Photo */}
          <clipPath id={id}>
            <rect x="16" y="44" width="26" height="33" rx="2" />
          </clipPath>
          <rect x="16" y="44" width="26" height="33" rx="2" fill="#e3f5ff" />
          <g clipPath={`url(#${id})`}>
            <Bust who="jada" x={29} y={86} scale={0.28} />
          </g>
          {/* Details */}
          <path d="M50 50H80M50 59H86M50 68H74" stroke={PAL.line} strokeWidth="3.4" strokeLinecap="round" />
          <Shine d="M14 32Q18 30 26 30" opacity={0.5} width={2.4} />
        </g>
        <circle cx="86" cy="84" r="23" fill={PAL.redShade} transform="translate(0 2.6)" />
        <circle cx="86" cy="84" r="23" fill={PAL.red} />
        <EmptyTimer cx={86} cy={84} s={1.12} />
        <Shine d="M70.6 77A17 17 0 0 1 79 68.4" width={2.6} opacity={0.4} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
