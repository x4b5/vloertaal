import type { JSX } from 'react';
import { Film } from '../film';
import { recht, zacht } from '../gang';
import { PAL, SKIN, r1 } from '../kit';
import { Onderarm, draai } from '../mens/hand';

/** The depth axis of the slanted view: one unit of depth goes this far right and up. */
const DX = 0.6;
const DY = -0.8;

/** The wall plate: front face top left, size, thickness into the wall. */
const X = 18;
const Y = 24;
const S = 78;
const T = 7;
/** The rocker: front face left, top, width, height; how far its bottom stands out of the plate. */
const RX = 35;
const RY = 33;
const RW = 44;
const RH = 60;
const OUT = 9;

/** The switch is drawn small enough for the hand: a hand is about twice as long as a rocker is high. */
const KX = 6;
const KY = 4;
const KS = 0.6;

export default {
  // "de schakelaar": the light switch — a white wall plate with one big rocker, tilted: the top half pushed in,
  // the bottom half standing out (its wedge-shaped side and bottom edge show)
  // A finger presses the half that stands out: that goes in, the other half comes out.
  'w.schakelaar': () => <Film ms={3200} draw={(t) => {
    const k = 2 * recht(t, 0.34, 0.42) - 1;
    const [boven, onder] = [OUT * Math.max(0, -k), OUT * Math.max(0, k)];
    const duw = 1 - zacht(t, 0.1, 0.34) + zacht(t, 0.5, 0.8);
    const dx = r1(T * DX);
    // The fingertip stays on the same spot of the rocker; the hand behind it is bigger.
    const top0 = draai([-2 * 0.9, -31 * 0.9], -52);
    const top1 = draai([-2 * 1.5, -31 * 1.5], -52);
    const dy = r1(T * DY);
    // The rocker's bottom stands OUT towards the viewer: down-left by OUT along the depth axis.
    const [ox, oy, ux, uy] = [-onder * DX, -onder * DY, -boven * DX, -boven * DY].map(r1);
    const [mx, my] = [(ox + ux) / 2, (oy + uy) / 2];
    const mid = RY + RH / 2;
    // Front face of the rocker: the top edge lies in the plate, the bottom edge is moved out.
    const top: [number, number][] = [[RX + ux, RY + uy], [RX + RW + ux, RY + uy], [RX + RW + mx, mid + my], [RX + mx, mid + my]];
    const bottom: [number, number][] = [[RX + mx, mid + my], [RX + RW + mx, mid + my], [RX + RW + ox, RY + RH + oy], [RX + ox, RY + RH + oy]];
    const poly = (p: [number, number][]) => `M${p.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}Z`;
    return (
      <g strokeLinejoin="round">
        <g transform={`translate(${KX} ${KY}) scale(${KS})`}>
        {/* The plate's top edge (lit) and right edge (shade), going back into the wall */}
        <path d={`M${X + 4} ${Y}L${X + 4 + dx} ${Y + dy}H${X + S + dx - 2}L${X + S} ${Y + 2}Z`} fill={PAL.paperShade} />
        <path d={`M${X + S} ${Y + 3}L${X + S + dx} ${Y + dy + 3}V${Y + S + dy - 4}L${X + S} ${Y + S - 4}Z`} fill={PAL.line} />
        {/* The front face */}
        <rect x={X} y={Y} width={S} height={S} rx="9" fill={PAL.paperShade} />
        <rect x={X} y={Y} width={S} height={S - 4} rx="9" fill={PAL.paper} />
        {/* The opening the rocker sits in */}
        <rect x={RX - 3} y={RY - 3} width={RW + 6} height={RH + 6} rx="4" fill={PAL.line} />
        {/* The rocker's right side: a wedge, thin at the top, thick at the bottom */}
        <path d={poly([[RX + RW, RY], [RX + RW + ux, RY + uy], [RX + RW + ox, RY + RH + oy], [RX + RW, RY + RH]])} fill={PAL.steel} />
        {/* Its bottom edge, standing out */}
        <path d={poly([[RX + ox, RY + RH + oy], [RX + RW + ox, RY + RH + oy], [RX + RW, RY + RH], [RX, RY + RH]])} fill={PAL.steel} />
        {/* The front: the top half tilted back (a little darker), the bottom half facing the light */}
        <path d={poly(top)} fill={k < 0 ? PAL.white : PAL.paperShade} />
        <path d={poly(bottom)} fill={k < 0 ? PAL.paperShade : PAL.white} />
        <path d={`M${r1(RX + mx + 2)} ${r1(mid + my)}H${r1(RX + RW + mx - 2)}`} stroke={PAL.mist} strokeWidth="1.6" strokeLinecap="round" />
        </g>
        <Onderarm v="wijs" x={r1(KX + KS * (76 + duw * 26 + top0[0]) - top1[0] + 25)} y={r1(KY + KS * (68 + duw * 14 + top0[1]) - top1[1] + 25)} rotate={-52} scale={1.5} el={[170, 150]} skin={SKIN.jada} kleur={[PAL.yellow, PAL.yellowShade]} />
      </g>
    );
  }} />,
} as Record<string, () => JSX.Element>;
