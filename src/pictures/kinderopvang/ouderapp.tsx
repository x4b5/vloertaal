import type { JSX } from 'react';
import { Ground, PAL, SKIN, Shine } from '../kit';
import { ChildBust } from '../child';

export default {
  // "de ouderapp": the parent app — a phone with the app open: a photo of the child at play, a message
  // bubble under it, and a red dot for the new message.
  'w.ouderapp': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={108} rx={30} ry={3} />
      {/* The phone */}
      <rect x="32" y="10" width="56" height="96" rx="9" fill={PAL.slateDark} />
      <rect x="28" y="10" width="56" height="96" rx="9" fill={PAL.slate} />
      <rect x="33" y="18" width="46" height="80" rx="4" fill={PAL.paper} />
      {/* The app's top bar */}
      <rect x="33" y="18" width="46" height="10" rx="4" fill={PAL.green} />
      {/* The photo of the child, with a block */}
      <rect x="37" y="32" width="38" height="34" rx="3" fill={PAL.ice} />
      <ChildBust x={54} y={66} scale={0.3} age="toddler" skin={SKIN.jada} hair="curls" tone="dark" shirt={[PAL.yellow, PAL.yellowShade]} expr="joy" bold />
      <rect x="64" y="56" width="8" height="8" rx="1.5" fill={PAL.red} />
      {/* The message bubble */}
      <path d="M37 74Q37 70 41 70H71Q75 70 75 74V84Q75 88 71 88H48L41 93V88Q37 88 37 84Z" fill={PAL.paperShade} />
      <path d="M43 76H69M43 82H60" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
      {/* The red dot of the new message */}
      <circle cx="84" cy="14" r="7" fill={PAL.red} />
      <Shine d="M30 20V36" width={2.6} opacity={0.35} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
