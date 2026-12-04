import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de gevonden voorwerpen": lost property — a blue plastic crate with the things that were found
  // sticking out: a folded umbrella with a hooked handle, a phone and a red cap; a white label tag on a
  // string hangs from the crate's handle hole.
  'w.gevonden': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={48} ry={4} />
      {/* The crate's inside, at the back */}
      <path d="M14 56L22 46H98L106 56Z" fill={PAL.blueShade} />
      {/* The umbrella, folded, leaning out to the left: its hooked handle at the top */}
      <path d="M48 70L28 22" stroke={PAL.purpleShade} strokeWidth="11" />
      <path d="M48 70L28 22" stroke={PAL.purple} strokeWidth="7" />
      <path d="M31 30L36 42" stroke={PAL.purpleLight} strokeWidth="2" />
      <path d="M28 22L25 15Q22 8 16 11Q12 13 14 18" fill="none" stroke={PAL.cardDark} strokeWidth="4.4" />
      {/* The phone, standing up */}
      <rect x="52" y="24" width="20" height="36" rx="2.6" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="2" paintOrder="stroke" transform="rotate(8 62 42)" />
      <rect x="55" y="28" width="14" height="27" rx="1" fill={PAL.sky} transform="rotate(8 62 42)" />
      <path d="M57 32L66 30" stroke={PAL.white} strokeWidth="2" opacity=".3" transform="rotate(8 62 42)" />
      {/* The cap: crown and peak */}
      <path d="M76 48Q76 30 90 30Q102 30 102 46Z" fill={PAL.red} />
      <path d="M94 31Q102 34 102 46H94Z" fill={PAL.redShade} />
      <circle cx="90" cy="30" r="2" fill={PAL.redShade} />
      <path d="M90 31V46" stroke={PAL.redShade} strokeWidth="1.4" />
      <path d="M100 46L112 50Q114 52 110 52H98Z" fill={PAL.redShade} />
      {/* The crate's front, with its handle hole */}
      <Shade color={PAL.blueShade} opacity={1} at={[112, 80, 14, 30]}>
        <path d="M14 56H106L102 102Q102 104 100 104H20Q18 104 18 102Z" fill={PAL.blue} />
      </Shade>
      <rect x="46" y="62" width="28" height="7" rx="1.6" fill={PAL.blueShade} />
      <path d="M26 78V96M36 78V96M84 78V96M94 78V96" stroke={PAL.blueShade} strokeWidth="2.4" />
      <path d="M15 57.4H105" stroke={PAL.blueLight} strokeWidth="2" />
      {/* The tag on its string */}
      <path d="M58 66Q54 74 56 78" fill="none" stroke={PAL.paperShade} strokeWidth="1.6" />
      <path d="M48 80L56 74L64 80V100Q64 102 62 102H50Q48 102 48 100Z" fill={PAL.paperShade} transform="translate(1.4 1.6)" />
      <path d="M48 80L56 74L64 80V100Q64 102 62 102H50Q48 102 48 100Z" fill={PAL.white} />
      <circle cx="56" cy="79" r="1.6" fill={PAL.blue} />
      <path d="M52 86H60M52 91H60M52 96H57" stroke={PAL.line} strokeWidth="1.6" />
      <Shine d="M22 64V76" width={2.4} color={PAL.blueLight} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
