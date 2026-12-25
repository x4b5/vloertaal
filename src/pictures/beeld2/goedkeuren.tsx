import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { PAL, Shade } from '../kit';

/**
 * The leave form of l.holiday (the same drawing as in "de aanvraag", beeld2/aanvraag.tsx): a sheet
 * with a title bar, a small calendar on which three days in a row are marked orange, two lines and
 * a line to sign on. Only the badge at the bottom right differs between the two words.
 */
function LeaveForm() {
  const cell = (c: number, r: number) => ({ x: 27 + c * 10.4, y: 34 + r * 9.4 });
  return (
    <g transform="rotate(-5 50 56)" strokeLinecap="round">
      <rect x="16" y="14" width="66" height="90" rx="3" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[88, 58, 12, 92]}>
        <rect x="16" y="10" width="66" height="90" rx="3" fill={PAL.paper} />
      </Shade>
      <rect x="25" y="17" width="30" height="7" rx="1.4" fill={PAL.navy} />
      <rect x="24" y="30" width="56" height="32" rx="2" fill={PAL.white} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => {
          const p = cell(c, r);
          const on = r === 1 && c >= 1 && c <= 3;
          return <rect key={`${r}${c}`} x={p.x} y={p.y} width="8" height="7" rx="1" fill={on ? PAL.orange : PAL.mist} />;
        }),
      )}
      <path d="M25 71H66M25 79H58" stroke={PAL.line} strokeWidth="2.8" />
      <path d="M25 92H52" stroke={PAL.steel} strokeWidth="2" />
    </g>
  );
}

export default {
  // "goedkeuren": to approve (to say yes to it) — the leave form of "de aanvraag", and on it the green
  // round tick: the boss says yes to these days. ("Mijn verlof is goedgekeurd.")
  'w.goedkeuren': () => (
    <g>
      <LeaveForm />
      <Tick x={86} y={86} r={22} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
