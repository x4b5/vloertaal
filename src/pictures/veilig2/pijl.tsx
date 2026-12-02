import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "de pijl": the arrow on a green sign (style B, 2 December 2026) — the square green direction sign
  // that hangs next to or under the exit sign (ISO 7010 green, ISO 3864-3 arrow): one big white arrow
  // pointing right, nothing else. The arrow alone, so it is not "de nooduitgang" (group3: the figure
  // running to the door), which a learner meets in the same review. No text. (Until 29 November 2026
  // this was the drawing of "het reddingsbord"; until 2 December 2026 it showed the exit sign too.)
  'w.pijl': () => (
    <g strokeLinejoin="round">
      {/* The depth edge and the green plate */}
      <rect x="16" y="16" width="88" height="88" rx="3" fill={PAL.okShade} transform="translate(0 4)" />
      <rect x="16" y="16" width="88" height="88" rx="3" fill={PAL.ok} />
      {/* The arrow: a straight shaft and a sharp head */}
      <path d="M28 52H64V34L94 60L64 86V68H28Z" fill={PAL.white} stroke={PAL.white} strokeWidth="2" />
      <Shine d="M22 26H46" width={3} opacity={0.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
