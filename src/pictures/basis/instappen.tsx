import type { JSX } from 'react';
import { Figure } from '../bust';
import { Arrow, Ground, Move, PAL, Shade, Shine } from '../kit';

/** The work van from the side, nose to the left, its sliding door open (the dark opening, a step). */
function Van() {
  return (
    <g strokeLinejoin="round">
      <Shade color={PAL.paperShade} opacity={1} at={[104, 70, 14, 40]}>
        <path d="M6 86V58Q6 50 12 46L26 35Q29 33 34 33H96Q100 33 100 38V86Q100 90 96 90H10Q6 90 6 86Z" fill={PAL.white} />
      </Shade>
      <path d="M12 52L26 39H34V52Z" fill={PAL.ice} />
      <rect x="37" y="39" width="10" height="13" rx="2" fill={PAL.ice} />
      <rect x="6" y="68" width="94" height="6" fill={PAL.orange} />
      {/* The open sliding door: the dark inside with a seat, the step */}
      <rect x="51" y="38" width="30" height="48" rx="2" fill={PAL.slateDark} />
      <path d="M58 70V58Q58 54 62 54H66Q70 54 70 58V70H76V76H58Z" fill={PAL.slate} />
      <rect x="49" y="86" width="34" height="5" rx="2" fill={PAL.steel} />
      <rect x="84" y="40" width="12" height="12" rx="2" fill={PAL.ice} />
      <rect x="6" y="58" width="6" height="6" rx="2" fill={PAL.yellowLight} />
      <Shine d="M16 46L25 38.5" width={2.8} opacity={0.8} />
      <circle cx="22" cy="91" r="10" fill={PAL.slateDark} />
      <circle cx="22" cy="91" r="4" fill={PAL.steel} />
      <circle cx="90" cy="91" r="10" fill={PAL.slateDark} />
      <circle cx="90" cy="91" r="4" fill={PAL.steel} />
    </g>
  );
}

export default {
  // "instappen": to get in (a car, a bus or a train) — the work van with its side door open; a worker
  // steps up onto the step and into the van, a green arrow points in. ("uitstappen" is the same van:
  // she steps down and walks away, an orange arrow out.) On the intro card she walks to the door and
  // in (once: she gets in).
  'w.instappen': () => (
    <g>
      <Ground cx={56} cy={104} rx={50} ry={4} />
      <Van />
      <Move kind="slow" dx={28} once>
        <Figure who="amina" x={78} y={103} s={0.68} step={0.75} left />
      </Move>
      <Arrow from={[108, 22]} to={[60, 22]} color={PAL.ok} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
