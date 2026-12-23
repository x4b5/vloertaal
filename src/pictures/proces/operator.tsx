import { Figure } from '../bust';
import type { JSX } from 'react';
import { Kop } from '../leven/kop';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de operator": the operator — Bram in navy work clothes with reflective bands, safety glasses and orange
  // ear defenders over his hard hat, holding a tablet; behind him a steel tank with a pipe coming out of it.
  'w.operator': () => {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={64} cy={104} rx={48} ry={4} />
        {/* The tank, with the pipe from its side running left and down to the floor */}
        <path d="M14 104V44Q14 38 20 38H78" fill="none" stroke={PAL.steel} strokeWidth="9" />
        <path d="M14 104V44Q14 38 20 38H78" fill="none" stroke={PAL.mist} strokeWidth="3" opacity=".7" transform="translate(-1.5 -1.5)" />
        <rect x="70" y="32" width="8" height="12" rx="1.5" fill={PAL.slate} />
        <Shade color={PAL.steel} opacity={1} at={[110, 60, 12, 60]}>
          <path d="M76 26Q76 18 92 18Q108 18 108 26V100Q108 104 92 104Q76 104 76 100Z" fill={PAL.mist} />
        </Shade>
        <path d="M76 26Q92 32 108 26" fill="none" stroke={PAL.steel} strokeWidth="2" />
        <path d="M76 66Q92 72 108 66" fill="none" stroke={PAL.steel} strokeWidth="2" />
        <Shine d="M81 30V58" width={3} opacity={0.8} />
        {/* Bram in navy with reflective bands; ear defenders and safety glasses; the tablet in both hands */}
        <Figure who="bram" x={42} y={105} s={0.96} step={0.2} clothes={[PAL.navy, PAL.navyShade, PAL.navyLight, PAL.navyShade, PAL.navy, PAL.navyShade]}
          near={[[14.4, -57], [15.4, -52]]} far={[[-14, -57], [-3, -51]]}
          wear={<path d="M-9.4 -48.6Q0 -46.2 9.8 -48.2" fill="none" stroke={PAL.silver} strokeWidth="3" />}
          head={<>
            <Kop who="bram" expr="neutral" gaze={[0.6, 0.8]} collar />
            <path d="M43.6 60C38 20 66 12 74 28" fill="none" stroke={PAL.slate} strokeWidth="4.4" />
            <ellipse cx="43" cy="61" rx="6.4" ry="9" fill={PAL.orange} />
            <path d="M50 55H77L76 64.4Q70 67 66 64.4H63Q58 67.4 51 64.6Z" fill={PAL.ice} opacity=".7" stroke={PAL.sky} strokeWidth="1.4" />
          </>}>
          <g transform="translate(6 -56) rotate(8)">
            <rect x="-9.6" y="-11" width="19" height="23" rx="2.4" fill={PAL.slate} />
            <rect x="-7" y="-8.4" width="14" height="17.6" rx="1.2" fill={PAL.ice} />
            <path d="M-4 -3H3M-4 1.6H2" stroke={PAL.sky} strokeWidth="1.8" />
          </g>
        </Figure>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
