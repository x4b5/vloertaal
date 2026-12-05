import type { JSX } from 'react';
import { CastHead } from '../../components/Characters';
import { Ground, PAL, Shade, Shine } from '../kit';
import { Figure } from '../bust';

export default {
  // "de dode hoek": the blind spot — the cab of a bin lorry from the side (facing left). Right next to it, low,
  // a red zone on the ground where a small person stands; the driver's line of sight (dashed) goes from his
  // window over the person's head, and a red cross on it: he cannot see them there.
  'w.dodehoek': () => {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={52} cy={105} rx={46} ry={4} />
        {/* The red zone on the ground */}
        <path d="M54 104L114 96V108L54 110Z" fill={PAL.red} opacity=".3" />
        <path d="M58 60L114 92V104L58 104Z" fill={PAL.red} opacity=".18" />
        {/* The body behind the cab (cut off) */}
        <rect x="50" y="26" width="16" height="64" rx="3" fill={PAL.green} />
        <rect x="8" y="86" width="58" height="8" rx="2" fill={PAL.slate} />
        {/* The cab */}
        <Shade color={PAL.mist} opacity={1} at={[64, 72, 8, 40]}>
          <path d="M8 90V44Q8 26 26 24H48Q54 24 54 30V90Z" fill={PAL.paper} />
        </Shade>
        <rect x="8" y="68" width="46" height="22" fill={PAL.mist} />
        <path d="M14 46Q15 32 28 32H48V52H14Z" fill={PAL.ice} />
        {/* The driver in the window: Henk's own head */}
        <g transform="translate(37 52.4) scale(0.24) translate(-60 -96)">
          <CastHead who="henk" expr="neutral" gaze={[1, 0.4]} bold />
        </g>
        {/* The mirror */}
        <path d="M54 34H60" stroke={PAL.slateDark} strokeWidth="3" />
        <rect x="58" y="28" width="6" height="16" rx="2" fill={PAL.slateDark} />
        <rect x="4" y="82" width="10" height="9" rx="2" fill={PAL.slateDark} />
        <circle cx="26" cy="95" r="9" fill={PAL.ink} />
        <circle cx="26" cy="95" r="3.6" fill={PAL.steel} />
        <Shine d="M14 66V52" width={3} opacity={0.6} />
        {/* The driver's line of sight, over the person's head */}
        <path d="M46 42L106 52" stroke={PAL.slate} strokeWidth="3" strokeDasharray="1 7" />
        {/* The person in the blind spot, small and low: Bram, a loader in his hi-vis vest (the kit's Figure);
            the bright vest does not help: the driver cannot see him there */}
        <Figure who="bram" x={90} y={103} s={0.46} step={0.2} left expr="neutral" />
        {/* The red cross: not seen */}
        <circle cx="104" cy="36" r="11" fill={PAL.redShade} transform="translate(0 1.4)" />
        <circle cx="104" cy="36" r="11" fill={PAL.red} />
        <path d="M100 32L108 40M108 32L100 40" stroke={PAL.white} strokeWidth="3" />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
