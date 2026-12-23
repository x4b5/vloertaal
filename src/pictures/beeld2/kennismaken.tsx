import type { JSX } from 'react';
import { Kop } from '../leven/kop';
import type { CharacterId } from '../../components/Characters';
import { Bubble, Handshake, PAL, SKIN } from '../kit';
import { Bust } from '../bust';

/** A small name card (the badge of "de naam") with the speaker's own face and two name lines,
 *  its top-left corner at (x, y), 30 x 20. */
function NameCard({ x, y, who }: { x: number; y: number; who: CharacterId }) {
  return (
    <g>
      <rect x={x} y={y + 1.6} width="30" height="20" rx="2" fill={PAL.paperShade} />
      <rect x={x} y={y} width="30" height="20" rx="2" fill={PAL.white} />
      <rect x={x} y={y} width="30" height="4.4" rx="1.6" fill={PAL.sky} />
      <rect x={x + 3} y={y + 6.4} width="11" height="11.6" rx="1.2" fill="#e3f5ff" />
      <g transform={`translate(${x + 3} ${y + 6.4}) scale(0.11) translate(2 -6)`}>
        <Kop who={who} expr="pleased" />
      </g>
      <path d={`M${x + 17} ${y + 9.6}H${x + 27}M${x + 17} ${y + 14.6}H${x + 24}`} stroke={PAL.line} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "kennismaken": to get to know (meet someone for the first time) — the handshake of "begroeten"
  // (Amina and Bram, the new neighbours), and above each of them a bubble with a name card with
  // their own face: "I am ...". The names are what is new. A memory picture ('hook').
  'w.kennismaken': () => (
    <g>
      <g transform="translate(0.9 0.3) scale(0.85)">
        <Bubble x={8} y={12} w={42} h={30} tail="left" fill="#e3f5ff" depth={PAL.ice}>
          <NameCard x={14} y={16.6} who="amina" />
        </Bubble>
      </g>
      <g transform="translate(17.1 0.3) scale(0.85)">
        <Bubble x={70} y={12} w={42} h={30} tail="right" fill="#e3f5ff" depth={PAL.ice}>
          <NameCard x={76} y={16.6} who="bram" />
        </Bubble>
      </g>
      <g transform="translate(-13.2 -24.2) scale(1.22)">
        <Bust who="amina" x={34} y={124} scale={0.6} expr="pleased" reach={[{ side: 'r', pose: 'side', x: 46, y: 103, rotate: 60, scale: 0.38, elbow: [49, 122] }]} />
        <Bust who="bram" x={86} y={124} scale={0.6} expr="pleased" flip reach={[{ side: 'l', pose: 'side', x: 74, y: 103, rotate: -60, scale: 0.38, mirror: true, elbow: [71, 122], over: (
          <>
            <defs>
              <clipPath id="kennismaken-hands"><rect x="45" y="80" width="30" height="40" /></clipPath>
            </defs>
            <g clipPath="url(#kennismaken-hands)">
              <Handshake x={60} y={98} s={0.66} left={SKIN.amina} right={SKIN.bram} leftSleeve={[PAL.green, PAL.greenShade]} rightSleeve={[PAL.blue, PAL.blueShade]} />
            </g>
          </>
        ) }]} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
