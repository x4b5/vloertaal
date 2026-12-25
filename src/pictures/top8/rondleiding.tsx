import { gang } from '../echt/gangen';
import { ArmErbij } from '../handen';
import { useId, type JSX } from 'react';
import type { CharacterId } from '../../components/Characters';
import { Kop } from '../leven/kop';
import { Arrow } from '../kitMeer';
import { BUST_TORSO, PAL, SKIN } from '../kit';

/** A cast member as a bust (as Bust in ../bust), but with the eyes turned to where they look. */
const looking = (id: string, who: CharacterId, x: number, y: number, s: number, gaze: [number, number]) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(-60 -134)`}>
    {BUST_TORSO[who](`${id}-${who}`)}
    <Kop who={who} expr="pleased" gaze={gaze} />
  </g>
);

export default {
  // "de rondleiding": the tour (someone shows you around the building) — a hall going away from the
  // viewer: grey floor, a door at the far end and doors along both walls, a sky-blue arrow on the floor
  // going into it; in front, Amina points along the hall and Bram, the new worker, next to her looks where
  // she points.
  'w.rondleiding': () => {
    const id = `rl-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* The hall: the far wall, the side walls, the floor, the doors */}
        <g transform="translate(36 6) scale(.78)">{gang()}</g>
        <Arrow from={[90, 92]} to={[83, 64]} color={PAL.sky} width={6} head={10} />
        {/* Amina, pointing along the hall, and Bram looking there */}
        {looking(id, 'bram', 30, 114, 0.44, [1, -0.6])}
        {looking(id, 'amina', 56, 126, 0.5, [1, -0.4])}
        {/* Her index finger points along the hall (5 December 2026, pose "press"), her arm in its green sleeve */}
        <ArmErbij from={[71, 113]} elbow={[81, 108]} to={[79, 91]} w={9.6} pose="press" rotate={6} scale={0.42} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
