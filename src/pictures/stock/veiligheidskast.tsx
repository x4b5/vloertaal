import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';
import { Diamond } from './parts';

export default {
  // "de veiligheidskast": the safety cabinet (a strong cupboard for dangerous goods) — the heavy yellow
  // cabinet for flammable goods, its two doors closed and locked (the handle with its key), vents at the
  // top, and the red hazard diamond with the flame on its doors.
  'w.veiligheidskast': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={44} ry={4} />
      <rect x="22" y="98" width="8" height="8" fill={PAL.slate} />
      <rect x="90" y="98" width="8" height="8" fill={PAL.slate} />
      <Shade color={PAL.yellowShade} opacity={1} at={[106, 60, 10, 60]}>
        <rect x="16" y="10" width="88" height="90" rx="3" fill={PAL.yellow} />
      </Shade>
      {/* The vents */}
      <path d="M26 18H48M26 23H48M72 18H94M72 23H94" stroke={PAL.yellowDark} strokeWidth="2.2" />
      {/* The two doors and the handle with its lock */}
      <path d="M20 30H58V96H20ZM62 30H100V96H62Z" fill="none" stroke={PAL.yellowShade} strokeWidth="2.4" />
      <path d="M60 30V96" stroke={PAL.yellowDark} strokeWidth="2.4" />
      <rect x="64" y="56" width="5" height="20" rx="1.5" fill={PAL.slate} />
      <circle cx="54" cy="66" r="3" fill={PAL.steelDark} />
      <Diamond cx={39} cy={52} r={14} kind="flame" />
      <Diamond cx={81} cy={52} r={14} kind="flame" />
      <Shine d="M20 14V92" color={PAL.yellowShine} width={2.6} opacity={0.7} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
