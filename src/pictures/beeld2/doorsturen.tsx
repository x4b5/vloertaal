import { Envelope } from '../gedeeld';
import { Huis, PANNEN, WIT } from '../echt/huis';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, PAL, Move } from '../kit';

/** A house as in "verhuizen" (group24): wall with its shade side, a pitched roof, the door; (x, y) = bottom left. */
function House({ x, y, w, grijs = false }: { x: number; y: number; w: number; grijs?: boolean }) {
  return <Huis x={x + w / 2} y={y} s={w / 52} muur={WIT} dak={grijs ? ['#7d8a93', '#56626b'] : PANNEN} deur={PAL.wood} />;
}

export default {
  // "doorsturen": to forward (the post to your new address) — the template of "verhuizen": the old
  // house (grey) and the new one, the arrow from one to the other; but what travels is not the
  // moving box but a letter: the post goes on to the new house.
  // On the intro card the letter comes from the old house.
  'w.doorsturen': () => (
    <g>
      <Ground cx={60} cy={106} rx={52} ry={4} />
      <House x={11} y={104} w={36} grijs />
      <House x={73} y={104} w={36} />
      <CurveArrow from={[29, 50]} to={[91, 50]} bend={24} color={PAL.sky} width={7} head={12} />
      <Move kind="from" dx={-31} dy={28} once><Envelope x={43} y={16} w={34} h={23} rot={-6} /></Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
