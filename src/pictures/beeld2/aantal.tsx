import type { JSX } from 'react';
import { Box, Ground, Hand, PAL, SKIN, Shade } from '../kit';

/** A wooden pallet seen from the front, `w` wide, standing on y + 12 (as in ../group50.tsx). */
function PalletFront({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g>
      <rect x={x} y={y + 3} width={w} height="6" fill={PAL.brown} opacity=".85" />
      <rect x={x} y={y} width={w} height="4" rx="1.5" fill={PAL.card} />
      {[x, x + w / 2 - 3.5, x + w - 7].map((bx) => <rect key={bx} x={bx} y={y + 3} width="7" height="6" fill={PAL.cardShade} />)}
      <rect x={x} y={y + 8} width={w} height="4" rx="1.5" fill={PAL.card} />
    </g>
  );
}

export default {
  // "het aantal": the number (how many) — six boxes on a pallet, a finger counting them (the
  // hand of "tellen"), and a note with six tally strokes (a bundle of five and one): no digits,
  // just how many there are. A memory picture ('hook').
  'w.aantal': () => (
    <g>
      <Ground cx={46} cy={106} rx={44} ry={3.6} />
      <PalletFront x={6} y={92} w={80} />
      {[8, 33, 58].map((x) => <Box key={`b${x}`} x={x} y={72} w={23} h={20} depth={6} />)}
      {[8, 33, 58].map((x) => <Box key={`t${x}`} x={x} y={52} w={23} h={20} depth={6} />)}
      {/* The note with the tally */}
      <rect x={8} y={12} width={50} height={28} rx="3" fill={PAL.mist} transform="translate(0 3)" />
      <Shade color={PAL.paperShade} opacity={1} at={[60, 26, 8, 30]}>
        <rect x={8} y={12} width={50} height={28} rx="3" fill={PAL.white} />
      </Shade>
      <path d="M16 18V34M22 18V34M28 18V34M34 18V34M12 31L38 21M48 18V34" stroke={PAL.navy} strokeWidth="3" strokeLinecap="round" />
      {/* The counting finger over the last box */}
      <Hand pose="press" x={74.8} y={16} rotate={180} scale={0.6} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
