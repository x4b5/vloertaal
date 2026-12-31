import type { JSX } from 'react';
import { QuestionMark, PAL, Shade, Shine } from '../kit';

/**
 * The leave form of l.holiday: a sheet with a title bar, a small calendar on which three days in a
 * row are marked orange (the days you ask for), two lines and a line to sign on. "de aanvraag" and
 * "goedkeuren" share it; only the round badge at the bottom right changes (a question mark: asked;
 * a green tick: yes).
 */
function LeaveForm() {
  const cell = (c: number, r: number) => ({ x: 27 + c * 10.4, y: 34 + r * 9.4 });
  return (
    <g transform="rotate(-5 50 56)" strokeLinecap="round">
      <rect x="16" y="14" width="66" height="90" rx="3" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[88, 58, 12, 92]}>
        <rect x="16" y="10" width="66" height="90" rx="3" fill={PAL.paper} />
      </Shade>
      {/* Title */}
      <rect x="25" y="17" width="30" height="7" rx="1.4" fill={PAL.navy} />
      {/* The small calendar: 5 days by 3 weeks, three days marked */}
      <rect x="24" y="30" width="56" height="32" rx="2" fill={PAL.white} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => {
          const p = cell(c, r);
          const on = r === 1 && c >= 1 && c <= 3;
          return <rect key={`${r}${c}`} x={p.x} y={p.y} width="8" height="7" rx="1" fill={on ? PAL.orange : PAL.mist} />;
        }),
      )}
      {/* Lines, and the line to sign on */}
      <path d="M25 71H66M25 79H58" stroke={PAL.line} strokeWidth="2.8" />
      <path d="M25 92H52" stroke={PAL.steel} strokeWidth="2" />
    </g>
  );
}

export default {
  // "de aanvraag": the request (often on a form) — the leave form with three days marked on its
  // calendar, and a blue badge with a question mark: these days are asked for, not yet given.
  // Its pair "goedkeuren" is the same form with a green tick.
  'w.aanvraag': () => (
    <g>
      <LeaveForm />
      <circle cx="86" cy="86" r="22" fill={PAL.skyShade} transform="translate(0 2.6)" />
      <circle cx="86" cy="86" r="22" fill={PAL.sky} />
      <QuestionMark x={86} y={86} size={30} color={PAL.white} />
      <Shine d="M71.6 79.4A16.2 16.2 0 0 1 79.8 71.4" width={2.4} opacity={0.45} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
