import { useId, type JSX } from 'react';
import { Calendar } from '../kitMeer';
import { PAL, Shine } from '../kit';
import { Bust } from '../bust';

export default {
  // "de verloopdatum": the expiry date (the last day it is valid) — the pass with Jada's photo of
  // "geldig" (same lesson) and "verlopen" (l.holiday), and on its corner, where those two have their
  // sand-timer badge, the small calendar of "de houdbaarheidsdatum" with the last day marked: until
  // that day. One family: only the thing on the corner changes (the timer still running, the timer
  // run out, the last day).
  'w.verloopdatum': () => {
    const id = `verloopdatum-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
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
        <Calendar x={60} y={56} w={50} h={50} mark={11} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
