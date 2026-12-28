import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine, r1 } from '../kit';
import { Film } from '../film';

export default {
  // "de wasmachine": the washing machine — a big stainless-steel front loader as in a hotel laundry: a
  // control panel with a dark display and a dial, a large round door with a thick ring and a hinge, and
  // behind the glass white towels in blue soapy water with bubbles. Not "de droger" (white, heat).
  'w.wasmachine': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={48} ry={4} />
      {/* The cabinet */}
      <Shade color={PAL.steel} opacity={1} at={[112, 62, 14, 60]}>
        <rect x="14" y="12" width="92" height="90" rx="2" fill={PAL.mist} />
      </Shade>
      <rect x="14" y="98" width="92" height="6" rx="1" fill={PAL.steelDark} />
      {/* The control panel */}
      <rect x="14" y="12" width="92" height="20" rx="2" fill={PAL.steel} />
      <rect x="22" y="17" width="30" height="10" rx="1.2" fill={PAL.slateDark} />
      <path d="M26 22H38" stroke={PAL.ice} strokeWidth="2.4" />
      <circle cx="90" cy="22" r="6.4" fill={PAL.slate} />
      <path d="M90 22L93 18" stroke={PAL.mist} strokeWidth="2" />
      <circle cx="66" cy="22" r="2.6" fill={PAL.slate} />
      <circle cx="75" cy="22" r="2.6" fill={PAL.slate} />
      <Shine d="M20 40V88" width={3} opacity={0.8} />
      {/* The door: hinge, ring, glass with the wash inside */}
      <rect x="22" y="56" width="8" height="18" rx="1.5" fill={PAL.steelDark} />
      <circle cx="62" cy="66" r="31" fill={PAL.steelDark} />
      <circle cx="62" cy="65" r="31" fill={PAL.steel} />
      <circle cx="62" cy="65" r="24" fill={PAL.slate} />
      <circle cx="62" cy="65" r="22" fill={PAL.ice} />
      <defs>
        <clipPath id="wm-glass"><circle cx="62" cy="65" r="22" /></clipPath>
      </defs>
      <g clipPath="url(#wm-glass)">
        {/* The towels, tumbling */}
        <Film ms={4000} draw={(t) => (
          <g transform={`rotate(${r1(720 * t)} 62 65)`}>
            <path d="M42 62Q46 48 60 50Q70 44 80 54L76 70H44Z" fill={PAL.paper} />
            <path d="M60 50Q70 44 80 54L76 66Q70 58 60 58Z" fill={PAL.paperShade} />
          </g>
        )} />
        {/* The water with its bubbles */}
        <Film ms={4000} draw={(t) => <path d={`M38 70Q50 ${r1(66 + 5 * Math.sin(t * 50) * (1 - t))} 62 70Q74 ${r1(74 - 5 * Math.sin(t * 50) * (1 - t))} 86 70V90H38Z`} fill={PAL.sky} opacity=".85" />} />
        <circle cx="50" cy="76" r="2.6" fill={PAL.white} opacity=".8" />
        <circle cx="70" cy="80" r="2" fill={PAL.white} opacity=".8" />
        <circle cx="60" cy="84" r="1.6" fill={PAL.white} opacity=".8" />
      </g>
      <path d="M48 52Q52 47 58 46" fill="none" stroke={PAL.white} strokeWidth="3" opacity=".8" />
      {/* The door handle */}
      <rect x="91" y="58" width="6" height="16" rx="1.5" fill={PAL.slate} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
