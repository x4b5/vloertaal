import { useId, type JSX } from 'react';
import { PAL, Shine } from '../kit';
import { Bust } from '../bust';

/**
 * A sand timer that still runs, centred on (cx, cy); `s` = 1 is 28 tall. Plenty of sand is still in
 * the top glass and a thin stream runs down: the time is not over yet. (The opposite of the empty
 * timer of "verlopen", beeld2/verlopen.tsx.)
 */
function RunningTimer({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-8 -11L8 -11L1.6 0L8 11L-8 11L-1.6 0Z" fill={PAL.white} fillOpacity={0.28} stroke={PAL.white} strokeWidth="2.6" />
      <path d="M-6.4 -9.6H6.4L1 -1.6H-1Z" fill={PAL.yellowLight} />
      <path d="M0 -1V8" stroke={PAL.yellowLight} strokeWidth="1.4" />
      <path d="M-5 10Q0 6.6 5 10Z" fill={PAL.yellowLight} />
      <path d="M-11 -13.4H11M-11 13.4H11" stroke={PAL.white} strokeWidth="4" />
    </g>
  );
}

export default {
  // "geldig": valid (still good to use) — the pass with Jada's photo of "verlopen", and on its corner a
  // green badge with a sand timer that still runs: the pass is still good. Only the badge changes
  // between the two words (verlopen: red, all the sand run down).
  'w.geldig': () => {
    const id = `geldig-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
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
        <circle cx="86" cy="84" r="23" fill={PAL.okShade} transform="translate(0 2.6)" />
        <circle cx="86" cy="84" r="23" fill={PAL.ok} />
        <RunningTimer cx={86} cy={84} s={1.12} />
        <Shine d="M70.6 77A17 17 0 0 1 79 68.4" width={2.6} opacity={0.4} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
