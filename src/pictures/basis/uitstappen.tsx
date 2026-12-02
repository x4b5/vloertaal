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
  // "uitstappen": to get out (of a car, a bus or a train) — the same work van as "instappen", its side
  // door open; the worker has stepped down out of it and walks away to the right, an orange arrow points
  // out. On the intro card she comes out of the door and walks away (once: she gets out).
  'w.uitstappen': () => (
    <g>
      <Ground cx={58} cy={104} rx={52} ry={4} />
      <g transform="translate(-2 17) scale(0.85)">
        <Van />
      </g>
      <Move kind="slow" dx={-34} once>
        <Figure who="amina" x={94} y={103} s={0.68} step={0.8} />
      </Move>
      <Arrow from={[52, 24]} to={[106, 24]} color={PAL.orange} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
