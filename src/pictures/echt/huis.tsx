import { Slag } from '../kitMeer';
import type { ReactNode } from 'react';
import { PAL, r1, type Pt } from '../kit';

type Vlak = (u: number, v: number) => Pt;
/** A wall in perspective: `u` from left to right, `v` up; its corners bottom left, bottom right, top right, top left. */
const vlak = (a: Pt, b: Pt, c: Pt, d: Pt): Vlak => (u, v) => {
  const m = (i: 0 | 1) => (a[i] * (1 - u) + b[i] * u) * (1 - v) + (d[i] * (1 - u) + c[i] * u) * v;
  return [m(0), m(1)];
};
const s = ([x, y]: Pt) => `${r1(x)} ${r1(y)}`;
const veel = (...p: Pt[]) => `M${p.map(s).join('L')}Z`;
const ruit = (f: Vlak, u0: number, v0: number, u1: number, v1: number) => veel(f(u0, v0), f(u1, v0), f(u1, v1), f(u0, v1));
const lijn = (a: Pt, b: Pt) => `M${s(a)}L${s(b)}`;

/** The front with the door, the side with the gable, the slope of the roof over the front. */
const VOOR = vlak([-27, -3], [9, 0], [9, -36], [-27, -35.4]);
const ZIJ = vlak([9, 0], [27, -4.4], [27, -34.6], [9, -36]);
const NOK: Pt = [18.8, -61];
const DAK = vlak([-29.6, -33.4], [7.6, -34], [18.4, -64], [-19, -60.4]);

/**
 * A house, seen from its front corner (25 December 2026, the owner: "alle objecten met 3d effect"; the pictures had
 * eight copies of one flat house): the front with a door and a window, the gable side in the shade, a tiled
 * roof with its gutter and a chimney. (x, y) is the middle of its foot; `s` = 1 is 56 wide and 66 high.
 * `lit`: light behind the windows. `children` come over it, in the house's own units.
 */
export function Huis({ x, y, s: k = 1, muur = ['#c9694a', '#8f4430'], dak = ['#465159', '#2b343a'], deur = PAL.greenShade, lit = false, children }: {
  x: number; y: number; s?: number; muur?: [string, string]; dak?: [string, string]; deur?: string; lit?: boolean; children?: ReactNode;
}) {
  const glas = lit ? '#ffd873' : '#a9d0e2';
  const donker = lit ? '#f0b13a' : '#5f8ba2';
  const raam = (f: Vlak, u0: number, v0: number, u1: number, v1: number, n: number) => {
    const [du, dv] = [(u1 - u0) * 0.09, (v1 - v0) * 0.1];
    return (
      <>
        <path d={ruit(f, u0 - du * 0.8, v0 - dv * 1.6, u1 + du * 0.8, v0)} fill="#8d979e" />
        <path d={ruit(f, u0, v0, u1, v1)} fill="#f6f8f9" />
        {Array.from({ length: n }, (_, i) => {
          const b = (u1 - u0 - du * (n + 1)) / n;
          const l = u0 + du + i * (b + du);
          return (
            <g key={i}>
              <path d={ruit(f, l, v0 + dv, l + b, v1 - dv)} fill={donker} />
              <path d={veel(f(l, v0 + dv * 3.4), f(l + b, v1 - dv), f(l, v1 - dv))} fill={glas} />
            </g>
          );
        })}
      </>
    );
  };
  // The courses of the bricks: a few, faint
  const lagen = (f: Vlak) => [0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84].map((v) => lijn(f(0, v), f(1, v))).join('');
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(k * 100) / 100})`} strokeLinejoin="round">
      {/* The chimney, behind the ridge */}
      <path d="M-9 -70L-3.4 -71.4L-3.4 -58H-9Z" fill={muur[0]} />
      <path d="M-3.4 -71.4L0 -70V-58H-3.4Z" fill={muur[1]} />
      <path d="M-9.8 -72L-3.4 -73.6L.8 -71.8V-69.6L-3.4 -70.8L-9.8 -69.4Z" fill="#8d979e" />
      {/* The walls */}
      <path d={ruit(VOOR, 0, 0, 1, 1)} fill={muur[0]} />
      <path d={veel(ZIJ(0, 0), ZIJ(1, 0), ZIJ(1, 1), NOK, ZIJ(0, 1))} fill={muur[1]} />
      <path className="pic-fine" d={lagen(VOOR)} stroke={muur[1]} strokeWidth=".7" opacity=".45" />
      <path className="pic-fine" d={lagen(ZIJ)} stroke="#000" strokeWidth=".6" opacity=".14" />
      <path d={ruit(VOOR, 0, 0, 1, 0.07)} fill="#4d565d" /><path d={ruit(ZIJ, 0, 0, 1, 0.07)} fill="#343c42" />
      {/* The door on its step */}
      <path d={ruit(VOOR, 0.12, -0.03, 0.46, 0.05)} fill="#b9c2c8" />
      <path d={ruit(VOOR, 0.14, 0.04, 0.44, 0.76)} fill="#f6f8f9" />
      <path d={ruit(VOOR, 0.18, 0.04, 0.4, 0.71)} fill={deur} />
      <path d={ruit(VOOR, 0.22, 0.46, 0.36, 0.64)} fill={glas} />
      <Slag d={ruit(VOOR, 0.22, 0.12, 0.36, 0.38)} />
      <circle cx={r1(VOOR(0.375, 0.4)[0])} cy={r1(VOOR(0.375, 0.4)[1])} r="1" fill="#ffd873" />
      {raam(VOOR, 0.56, 0.36, 0.9, 0.76, 2)}
      {raam(ZIJ, 0.3, 0.36, 0.72, 0.74, 1)}
      <path d={veel([15.6, -44.4], [21.2, -44.2], [21.2, -51.4], [15.6, -51.8])} fill="#e3e8eb" />
      <path d={veel([16.6, -45.4], [20.2, -45.2], [20.2, -50.4], [16.6, -50.8])} fill={donker} />
      {/* The shadow of the eaves, the roof with its rows of tiles, the gutter, the boards along the gable */}
      <path d={ruit(VOOR, 0, 0.9, 1, 1)} fill="#000" opacity=".28" />
      <path d={ruit(DAK, 0, 0, 1, 1)} fill={dak[0]} />
      <path d={ruit(DAK, 0, 0, 1, 0.34)} fill={dak[1]} opacity=".45" />
      <path className="pic-fine" d={[0.14, 0.28, 0.42, 0.56, 0.7, 0.84].map((v) => lijn(DAK(0, v), DAK(1, v))).join('')} stroke={dak[1]} strokeWidth="1.1" />
      <path className="pic-fine" d={Array.from({ length: 11 }, (_, i) => lijn(DAK((i + 1) / 12, 0), DAK((i + 1) / 12, 1))).join('')} stroke={dak[1]} strokeWidth=".5" opacity=".7" />
      <path d={lijn(DAK(0, 1), DAK(1, 1))} stroke={dak[1]} strokeWidth="2.4" strokeLinecap="round" />
      <path d={lijn(DAK(0, 0), DAK(1, 0))} stroke="#aeb8be" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M7.4 -33.6L18.8 -64.4L29.4 -32.6" fill="none" stroke={dak[1]} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M8.4 -33.8L18.9 -62L28.4 -32.8" fill="none" stroke="#eef1f3" strokeWidth="1.5" strokeLinecap="round" />
      {children}
    </g>
  );
}

export const WIT: [string, string] = ['#f1ece2', '#b9b3a8'];
export const STEEN: [string, string] = ['#c9694a', '#8f4430'];
export const PANNEN: [string, string] = ['#b4533a', '#7d3322'];
