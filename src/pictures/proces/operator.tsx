import { procesketel } from '../echt/figspul';
import { Figure } from '../bust';
import type { JSX } from 'react';
import { Kop } from '../leven/kop';
import { Ground, PAL, SKIN } from '../kit';
import { DuimVoor } from '../vuist';

export default {
  // "de operator": the operator — Bram in navy work clothes with reflective bands, safety glasses and orange
  // ear defenders over his hard hat, holding a tablet; behind him a steel tank with a pipe coming out of it.
  'w.operator': () => {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={64} cy={104} rx={48} ry={4} />
        {/* The tank, with the pipe from its side running left and down to the floor */}
        {procesketel()}
        {/* Bram in navy with reflective bands; ear defenders and safety glasses; the tablet in both hands */}
        <Figure who="bram" x={46} y={105} s={0.96} step={0.2} clothes={[PAL.navy, PAL.navyShade, PAL.navyLight, PAL.navyShade, PAL.navy, PAL.navyShade]}
          near={[[17, -62], [29, -64]]} far={[[-13.400, -58.500], [-6, -48.500]]} open
          wear={<path d="M-9.4 -48.6Q0 -46.2 9.8 -48.2" fill="none" stroke={PAL.silver} strokeWidth="3" />}
          head={<>
            <Kop who="bram" expr="neutral" gaze={[1, 0]} collar />
            <path d="M43.6 60C38 20 66 12 74 28" fill="none" stroke={PAL.slate} strokeWidth="4.4" />
            <ellipse cx="43" cy="61" rx="6.4" ry="9" fill={PAL.orange} />
            <path d="M50 55H77L76 64.4Q70 67 66 64.4H63Q58 67.4 51 64.6Z" fill={PAL.ice} opacity=".7" stroke={PAL.sky} strokeWidth="1.4" />
          </>}>
          <g transform="translate(2.500 -55) rotate(-6)">
            <rect x="-9.6" y="-11" width="19" height="23" rx="2.4" fill={PAL.slate} />
            <rect x="-7" y="-8.4" width="14" height="17.6" rx="1.2" fill={PAL.ice} />
            <path d="M-4 -3H3M-4 1.6H2" stroke={PAL.sky} strokeWidth="1.8" />
          </g>
          <DuimVoor x={-5.600} y={-46.500} skin={SKIN.bram} />
        </Figure>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
