import { SKIN, limb, type Pt } from './kit';

/** The small hand of a child: a round palm, four short fingers a little apart, the thumb. (0, 0) is the wrist, the fingers point up. */
function Handje({ skin, open }: { skin: [string, string]; open: boolean }) {
  const vingers: [number, number, number, number][] = open ? [[-2.4, -5.4, -4.2, -9.4], [-0.8, -6, -1.4, -10.8], [0.9, -6, 1.6, -10.6], [2.4, -5.2, 4.2, -8.8]] : [[-2.4, -5, -2.5, -7], [-0.8, -5.4, -0.8, -7.6], [0.9, -5.4, 0.9, -7.5], [2.4, -5, 2.5, -6.8]];
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={open ? 'M3 -3L6.4 -5.6' : 'M2.6 -2.6L3.4 -4.8'} stroke={skin[1]} strokeWidth="2.6" />
      {vingers.map(([a, b, c, d]) => (
        <path key={a} d={`M${a} ${b}L${c} ${d}`} stroke={skin[1]} strokeWidth="2.5" />
      ))}
      <path d="M-2.4 1C-4 -1 -4.4 -4.4 -3.2 -6C-1.6 -7.4 2 -7.4 3.4 -5.8C4.4 -4 3.8 -1 2.4 1Z" fill={skin[0]} />
      {vingers.map(([a, b, c, d]) => (
        <path key={a} d={`M${a} ${b}L${c} ${d}`} stroke={skin[0]} strokeWidth="1.8" />
      ))}
      <path className="pic-fine" d="M-1.8 -2.4Q.4 -4.4 2.6 -3.8" stroke={skin[1]} strokeWidth=".6" fill="none" />
    </g>
  );
}

/** A child's arm in its sleeve from the shoulder by way of the elbow to the wrist, with its hand; `w` is how thick the sleeve is. */
export function KindArm({ van, elleboog, pols, w = 8, skin = SKIN.bram, shirt, open = false, draai = 0, spiegel = false }: {
  van: Pt; elleboog: Pt; pols: Pt; w?: number; skin?: [string, string]; shirt: [string, string]; open?: boolean; draai?: number; spiegel?: boolean;
}) {
  const [dx, dy] = [pols[0] - elleboog[0], pols[1] - elleboog[1]];
  const mouw: Pt = [elleboog[0] + dx * 0.72, elleboog[1] + dy * 0.72];
  const k = w / 8;
  return (
    <g strokeLinejoin="round">
      <path d={limb([elleboog[0] + dx * 0.6, elleboog[1] + dy * 0.6], pols, w * 0.62, w * 0.52)} fill={skin[0]} />
      <g transform={`translate(${pols[0]} ${pols[1]}) rotate(${((Math.atan2(dy, dx) * 180) / Math.PI + 90 + draai).toFixed(1)}) scale(${spiegel ? -k : k} ${k})`}>
        <Handje skin={skin} open={open} />
      </g>
      <path d={limb(van, elleboog, w * 1.12, w * 0.98) + limb(elleboog, mouw, w * 0.98, w * 0.86)} fill={shirt[0]} />
      <path className="pic-fine" d={`M${elleboog[0] - w * 0.3} ${elleboog[1] - w * 0.2}q${w * 0.3} ${w * 0.2} ${w * 0.5} 0`} fill="none" stroke={shirt[1]} strokeWidth="1" />
    </g>
  );
}
