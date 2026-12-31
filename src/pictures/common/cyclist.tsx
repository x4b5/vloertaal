import type { JSX } from 'react';
import type { CharacterId } from '../../components/Characters';
import { achterwiel, crank, fietsBlauw, pedaal, voorwiel } from '../echt/fietszij';
import { Pose } from '../poses';
import { Ground, type Pt, r1 } from '../kit';
import { Film } from '../film';
import { gewricht } from '../gang';

/** "fietsen": Jada on a bike, seen from the side. */
/** On the intro card she rides in: the wheels turn over the road, her feet go round with the pedals. */
/** Somebody who rides up on a town bike and slows down. */
export const Fietst = ({ who, fiets }: { who: CharacterId; fiets: () => JSX.Element }) => (
  <Film ms={3000} draw={(t) => {
    // Slowing down at the end; two turns of the crank, a wheel (19 units) rolls as far as the bike goes
    const nog = (1 - t) ** 1.6;
    const [x, wiel, trap] = [-96 * nog, (-96 * nog * 180) / Math.PI / 19, -720 * nog];
    const a = (trap * Math.PI) / 180;
    // The pedal from the axle, in the rider's own units (the hip at 0, 0)
    const [px, py] = [(5 * Math.cos(a) - 4 * Math.sin(a)) / 0.84, (5 * Math.sin(a) + 4 * Math.cos(a)) / 0.84];
    const as: Pt = [9 / 0.84, 30.5 / 0.84];
    const dicht: Pt = [as[0] + px - 4.67, as[1] + py - 4.07];
    const ver: Pt = [as[0] - px + 2.24, as[1] - py - 7.55];
    const rond = (h: () => JSX.Element, cx: number, cy: number, d: number) => <g transform={`rotate(${r1(d)} ${cx} ${cy})`}>{h()}</g>;
    return (
      <g strokeLinecap="round" strokeLinejoin="round" transform={`translate(${r1(x)} 0)`}>
        <Ground cx={60} cy={108} rx={50} ry={3.6} />
        {rond(achterwiel, 28, 86.5, wiel)}
        {rond(voorwiel, 92, 86.5, wiel)}
        {fiets()}
        {rond(crank, 56, 87.5, trap)}
        <g transform={`translate(${r1(px * 0.84 - 5)} ${r1(py * 0.84 - 4)})`}>{pedaal()}</g>
        {/* The whole of her from the side, on the saddle: one foot on the low pedal, the hands on the bar */}
        <Pose who={who} x={47} y={57} s={0.84} lean={24} tilt={-2} expr="pleased" gaze={[1, 0]}
          near={[gewricht([2, 0], dicht, 21.2, 22.6), dicht]} far={[gewricht([-2, 0], ver, 22.5, 20), ver]} nearArm={[[25, -20], [38, -15]]} farArm={[[27, -20], [40, -15]]} />
      </g>
    );
  }} />
);
export const dorpFietser = () => <Fietst who="jada" fiets={fietsBlauw} />;
