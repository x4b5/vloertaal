import { winkelpand } from '../echt/gebouwen';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, Move, PAL, Shade, Shine } from '../kit';
import { Figure } from '../bust';

export default {
  // "terugbrengen": to bring back (a product to the shop) — Amina carries an orange shopping bag with
  // the receipt sticking out back to a small shop (striped awning, door); a blue arrow curves from the
  // bag over to the shop. On the intro card the hand and the bag come in from the left to the shop:
  // once (one trip back, it has an end).
  'w.terugbrengen': () => (
    <g strokeLinejoin="round">
      <Ground cx={66} cy={105} rx={46} ry={4} />
      <g transform="translate(52 40) scale(0.57)">{winkelpand()}</g>
      {/* The way back: an arrow from the bag to the shop */}
      <CurveArrow from={[46, 24]} to={[88, 30]} bend={10} color={PAL.sky} width={7} head={12} />
      {/* Amina walks back to the shop, the bag in her hand */}
      <Move kind="slow" dx={-20} once>
        <Figure who="amina" x={30} y={106} s={0.98} step={0.8} expr="neutral" near={[[14, -58], [17, -46]]}>
          <g transform="translate(2.700 -66) scale(.42)">
            {/* The bag: handle, body, receipt */}
            <path d="M24 66V58Q24 48 34 48Q44 48 44 58V66" fill="none" stroke={PAL.orangeShade} strokeWidth="4" strokeLinecap="round" />
            <rect x="38" y="58" width="10" height="16" rx="1.5" fill={PAL.white} transform="rotate(10 43 66)" />
            <path d="M40 63H46M40 67H45" stroke={PAL.line} strokeWidth="1.4" strokeLinecap="round" transform="rotate(10 43 66)" />
            <Shade color={PAL.orangeShade} opacity={1} at={[56, 86, 9, 26]}>
              <path d="M14 64H54L56 102H12Z" fill={PAL.orange} />
            </Shade>
            <Shine d="M19 70L18 92" width={3.2} opacity={0.5} />
          </g>
        </Figure>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
