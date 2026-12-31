import { autostoel, gordelband, gordelslot } from '../echt/achter';
import type { JSX } from 'react';
import { Motion, Move, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de gordel": the seat belt — Bram in a blue car seat, the dark seat belt across his chest from his
  // shoulder down to the buckle at his hip, its steel tongue clicked in. On the intro card the belt
  // swings down from where it hangs by his shoulder and clicks in (once: you put it on), then the click
  // lines.
  'w.gordel': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {autostoel()}
      <Bust who="bram" x={60} y={124} scale={0.78} expr="pleased" bare />
      {/* The buckle at his hip, with its red button */}
      {/* The belt, from the ring over his shoulder, under his chin, across his chest to the buckle */}
      <Move kind="turn" turn={-42} at={[95, 68]} once>
        {gordelband()}
      </Move>
      {gordelslot()}
      <Move kind="show">
        <Motion x={20} y={92} dir={-135} spread={70} n={3} len={8} gap={5} color={PAL.orange} width={3.4} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
