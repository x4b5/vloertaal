import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de rook": the smoke — grey smoke rising from a small brick chimney, the puffs growing bigger as
  // they go up into a big cloud. Still (after 'w.rook', group48, without its Move).
  'w.kl.rook': () => (
    <g>
      <Ground cx={34} cy={105} rx={20} ry={3.5} />
      {/* The rising puffs, small to big */}
      <circle cx="35" cy="66" r="6.5" fill={PAL.line} />
      <circle cx="42" cy="54" r="9" fill={PAL.line} />
      <circle cx="52" cy="44" r="10" fill={PAL.line} />
      {/* The cloud at the top */}
      <Shade color={PAL.steel} opacity={1} at={[84, 48, 34, 14]}>
        <g fill={PAL.line}>
          <circle cx="56" cy="30" r="14" />
          <circle cx="76" cy="22" r="16" />
          <circle cx="96" cy="32" r="13" />
          <circle cx="78" cy="38" r="14" />
        </g>
      </Shade>
      <Shine d="M64 15Q70 9 78 9" color={PAL.paper} width={3.6} opacity={0.7} />
      {/* The chimney: bricks, its cap, the opening */}
      <rect x="22" y="76" width="24" height="29" rx="1" fill={PAL.clay} />
      <rect x="38" y="76" width="8" height="29" fill={PAL.clayShade} />
      <path d="M22 86H46M22 96H46M32 76V86M28 86V96M38 96V105" stroke={PAL.clayShade} strokeWidth="1.6" />
      <rect x="19" y="70" width="30" height="7" rx="1.5" fill={PAL.slate} stroke={PAL.steel} strokeWidth="2" paintOrder="stroke" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
