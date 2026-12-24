import { PAL, SKIN, Shade } from './kit';
import { ChildHead, type HairTone } from './child';

/**
 * A newborn wrapped in a cloth, lying: the head at the left, the body one soft roll to the right that
 * starts under the chin (24 December 2026: a head in the air beside a block read as nothing). (x, y) is the
 * middle; about 50 wide at scale 1. Put a forearm under it and a hand on it.
 */
export function BabyInDoek({ x, y, s = 1, rot = -8, skin = SKIN.bram, tone = 'brown', cloth = [PAL.ice, '#a9d4ea'], line = PAL.sky }: {
  x: number; y: number; s?: number; rot?: number; skin?: [string, string]; tone?: HairTone; cloth?: [string, string]; line?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <Shade color={cloth[1]} opacity={1} at={[16, 11, 26, 8]}>
        <path d="M-15 -9Q-6 -12.6 6 -11.4Q22 -10 27 -3Q30 3 25 7.4Q14 12 -2 11.4Q-14 11 -18 6Z" fill={cloth[0]} />
      </Shade>
      <ChildHead x={-10.4} y={6.4} s={0.42} age="baby" hair="baby" tone={tone} skin={skin} emotion="rest" bold rot={-52} />
      {/* The cloth's edge under the chin, and its fold */}
      <path d="M-9 -9.8Q-1.4 -6 -3 1.4Q-4.6 8 -12 9.6Q-2 12.4 6 11.4L9 -11.2Q-1 -12.6 -9 -9.8Z" fill={cloth[0]} />
      <path d="M-9 -9.8Q-1.4 -6 -3 1.4Q-4.6 8 -12 9.6M10 -10.8Q16 0 11 11" fill="none" stroke={line} strokeWidth="1.6" opacity=".7" />
    </g>
  );
}
