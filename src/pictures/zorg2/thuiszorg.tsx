import type { JSX } from 'react';
import { Figure } from '../bust';
import { Ground, Move, PAL, Shade, Shine } from '../kit';

export default {
  // "de thuiszorg": home care — a client's own house (red roof, the front door open) and the carer (Jada,
  // in her sky-blue care tunic, a blue care bag in her hand) walking up to the door.
  // On the intro card she walks in from the left to the door. Once and slowly (she arrives once).
  'w.thuiszorg': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={64} cy={105} rx={48} ry={4} />
      {/* The house */}
      <Shade color={PAL.cardShade} opacity={1} at={[112, 76, 12, 40]}>
        <rect x="50" y="50" width="58" height="54" fill={PAL.card} />
      </Shade>
      <path d="M44 54L79 22L114 54Z" fill={PAL.clayShade} />
      <path d="M44 52L79 20L106 45" fill="none" stroke={PAL.clay} strokeWidth="6" />
      <rect x="88" y="60" width="14" height="14" rx="2" fill={PAL.ice} />
      <Shine d="M54 56V96" color={PAL.yellowShine} width={2.6} opacity={0.6} />
      <path d="M95 60V74M88 67H102" stroke={PAL.white} strokeWidth="2" />
      {/* The open front door */}
      <rect x="60" y="66" width="18" height="38" fill={PAL.slateDark} />
      <path d="M60 66L52 70V104L60 104Z" fill={PAL.green} />
      {/* The carer walking up to the door */}
      <Move kind="from" dx={-30} once>
        <Figure who="jada" x={29} y={104} s={0.96} step={0.8} near={[[14.6, -60], [17, -47.6]]} clothes={[PAL.sky, PAL.skyShade, PAL.sky, PAL.skyShade, PAL.navyLight, PAL.navy]}
          wear={<path d="M-4.6 -77.4L0 -69L4.6 -77.4" fill="none" stroke={PAL.white} strokeWidth="2.2" />}
        >
          {/* The care bag, its handle in her hand */}
          <path d="M12.6 -36.6Q18 -46 23.4 -36.6" fill="none" stroke={PAL.navyShade} strokeWidth="2.4" />
          <rect x="8.6" y="-37" width="19" height="14.6" rx="3" fill={PAL.navy} />
          <rect x="16.1" y="-33.4" width="4" height="7.4" rx="1" fill={PAL.white} />
          <path d="M14.6 -29.7H21.6" stroke={PAL.white} strokeWidth="2.6" />
        </Figure>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
