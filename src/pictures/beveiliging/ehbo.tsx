import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "de EHBO": first aid (style B, 2 December 2026) — the green first-aid sign of ISO 7010 (E003): a
  // green square with a white cross, as on the wall at the first-aid post. Until then a green case, the
  // same picture as "de EHBO-doos" (group19); now the sign, so the two words each have their own.
  'w.ehbo': () => (
    <g strokeLinejoin="round">
      {/* The depth edge and the green plate */}
      <rect x="16" y="16" width="88" height="88" rx="3" fill={PAL.okShade} transform="translate(0 4)" />
      <rect x="16" y="16" width="88" height="88" rx="3" fill={PAL.ok} />
      {/* The white cross */}
      <path d="M50 28H70V50H92V70H70V92H50V70H28V50H50Z" fill={PAL.white} />
      <Shine d="M22 26V44" width={3} opacity={0.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
