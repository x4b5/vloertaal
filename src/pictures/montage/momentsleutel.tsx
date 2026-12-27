import { Strijkt } from '../film';
import { flens, momentsleutel, vuist } from '../echt/zevende';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Motion, Move, PAL } from '../kit';

export default {
  // "de momentsleutel": the torque wrench — a long chrome wrench rising to the top right: its ring head on a hex nut at the
  // bottom left, a light scale window with tick marks on the handle, a red grip at the top right; a curved arrow turns
  // round the nut and short lines by the scale stand for the click.
  'w.momentsleutel': () => (
    <g strokeLinejoin="round">
      {flens()}
      {/* The turning arrow round the nut */}
      <CurveArrow from={[101, 70]} to={[84, 102]} bend={-10} color={PAL.sky} width={6} head={10} />
      {/* The wrench turns round the nut into place, the fist at the end of the grip */}
      <Strijkt zaag n={2} ms={1500} turn={-22} at={[31, 82.5]}>
        {momentsleutel()}
        {vuist(107, 47, -34, 0.76)}
      </Strijkt>
      {/* The click: short lines above the scale */}
      <Move kind="show">
        <Motion x={68} y={46} dir={-110} spread={70} n={3} len={7} gap={9} color={PAL.line} width={3} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
