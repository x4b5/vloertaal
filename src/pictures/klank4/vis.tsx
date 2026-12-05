import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "de vis": the fish — one whole fish seen from the side, head to the left: a silver belly under a
  // blue back, a dorsal fin, a forked tail, a gill line and a big eye. Not on a plate.
  'w.kl.vis': () => (
    <g>
      <Ground cx={58} cy={104} rx={38} ry={4} />
      {/* Fins behind the body: the dorsal fin on top, the belly fin below */}
      <path d="M38 42Q46 22 74 30L80 48H40Z" fill={PAL.blue} />
      <path d="M46 74L52 90L66 80Z" fill={PAL.blue} />
      {/* The forked tail */}
      <path d="M86 62L108 36Q103 50 100 62Q103 74 108 88Z" fill={PAL.blueShade} />
      {/* The body: silver, the back blue */}
      <path d="M12 62C20 38 66 30 92 62C66 92 20 86 12 62Z" fill={PAL.silver} />
      <path d="M12 62C20 38 66 30 92 62C70 54 40 54 12 62Z" fill={PAL.blueLight} />
      <path d="M92 62C66 92 20 86 12 62C34 76 66 78 92 62Z" fill={PAL.silverShade} />
      {/* Gill line, the side fin, the eye */}
      <path d="M34 48Q41 62 34 76" fill="none" stroke={PAL.blueShade} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M44 64Q54 62 60 72Q50 74 44 64Z" fill={PAL.blue} />
      <circle cx="24" cy="57" r="5.4" fill={PAL.white} />
      <circle cx="23" cy="57" r="3" fill={PAL.ink} />
      {/* Mouth */}
      <path d="M12.5 63L18 64.5" stroke={PAL.blueShade} strokeWidth="1.8" strokeLinecap="round" />
      <Shine d="M44 43Q56 39 68 42" width={3} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
