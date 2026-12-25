import type { ReactNode } from 'react';
import type { HandPose, Pt } from './kit';

/**
 * The hand, drawn from life (the owner, 25 December 2026: "de handen moeten beter", "je ziet nog te veel dat het
 * opgebouwd is door standaardvormen"). A finger is one outline with its own form: a little thinner between
 * the joints, full at the joints and at the pad, never a bar with a round end. The palm has the ball of the
 * thumb and the heel of the hand. The boxes, the poses and the holding points are those of `Hand` in ./kit.
 */
const r1 = (v: number): number => Math.round(v * 10) / 10;

/** How wide a finger is along its length, against its width at the knuckle: [place, width]. */
const VORM: Pt[] = [[0, 1], [0.24, 0.95], [0.42, 1.01], [0.56, 0.87], [0.7, 0.91], [0.86, 0.85], [1, 0.76]];
const DUIM: Pt[] = [[0, 1.1], [0.3, 0.92], [0.55, 0.96], [0.68, 0.84], [0.86, 0.92], [1, 0.8]];

const punt = (q: Pt[], t: number): Pt => {
  const i = Math.min(q.length - 2, Math.floor(t * (q.length - 1)));
  const u = t * (q.length - 1) - i;
  const [a, b, c, d] = [q[i - 1] ?? q[i], q[i], q[i + 1], q[i + 2] ?? q[i + 1]];
  return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3)) as Pt;
};

/** The outline of a finger along its joints, to its tip. `van` and `tot` (-1 left, 1 right) take a strip of its width: its shade. */
export function vinger(q: Pt[], w: number, duim = false, van = -1, tot = 1, open = false): string {
  const vorm = duim ? DUIM : VORM;
  const lang = q.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - q[i][0], p[1] - q[i][1]), 0);
  const top = Math.min(0.45, (w * 0.46) / lang);
  const [een, twee]: [string[], string[]] = [[], []];
  for (const t of [0, 0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84, 0.93, 0.98, 1].map((v) => (v < 0.84 ? (v / 0.84) * (1 - top) : 1 - top + ((v - 0.84) / 0.16) * top))) {
    const [a, b, p] = [punt(q, Math.max(0, t - 0.04)), punt(q, Math.min(1, t + 0.04)), punt(q, t)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const i = Math.max(1, vorm.findIndex(([x]) => x >= t));
    const [[x0, w0], [x1, w1]] = [vorm[i - 1], vorm[i]];
    const u = (t - x0) / (x1 - x0);
    const h = ((w0 + (w1 - w0) * u * u * (3 - 2 * u)) * w * Math.sqrt(Math.max(0, 1 - Math.max(0, (t - 1 + top) / top) ** 2.4))) / 2;
    const n: Pt = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
    een.push(`${r1(p[0] + n[0] * h * tot)} ${r1(p[1] + n[1] * h * tot)}`);
    twee.unshift(`${r1(p[0] + n[0] * h * van)} ${r1(p[1] + n[1] * h * van)}`);
  }
  const glad = (s: string[]) => s.slice(1, -1).map((p, i) => {
    const [x, y] = p.split(' ').map(Number);
    const [x2, y2] = s[i + 2].split(' ').map(Number);
    return `Q${p} ${r1((x + x2) / 2)} ${r1((y + y2) / 2)}`;
  }).join('') + `L${s[s.length - 1]}`;
  // A folded finger starts at its knuckle: round, as its tip
  const voet = van === -1 && tot === 1 ? `A${r1(w / 2)} ${r1(w * 0.44)} 0 0 0 ${een[0]}Z` : 'Z';
  if (open) return `M${een[0]}${glad(een)}L${twee[0]}${glad(twee)}`;
  return `M${een[0]}${glad(een)}L${twee[0]}${glad(twee)}${voet}`;
}

/** A shade deeper than the skin's own shade, for the lines between the fingers. */
export const diep = (hex: string): string => `#${[1, 3, 5].map((i, k) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.68 + [52, 14, 8][k] * 0.32).toString(16).padStart(2, '0')).join('')}`;

export interface Huid { s: string; sh: string; lijn: string; /** The shade is on the hand's right side. */ rechts?: boolean }
/** One finger: its form, the shade on its right side, and a nail (`nagel`: how far it is turned) or the creases of its joints. */
export function Vinger({ q, w, huid: { s, sh, lijn, rechts = true }, duim, nagel, plooi, knok }: { q: Pt[]; w: number; huid: Huid; duim?: boolean; nagel?: number; plooi?: boolean; /** Starts at a round knuckle in sight. */ knok?: boolean }) {
  const d = vinger(q, w, duim);
  const tip = q[q.length - 1];
  const vorige = q[q.length - 2];
  const l = Math.hypot(tip[0] - vorige[0], tip[1] - vorige[1]);
  const u: Pt = [(tip[0] - vorige[0]) / l, (tip[1] - vorige[1]) / l];
  const richting = (Math.atan2(u[1], u[0]) * 180) / Math.PI + 90;
  const k = w * 0.27;
  return (
    <>
      <path d={d} fill={s} />
      <path d={knok ? d : vinger(q, w, duim, -1, 1, true)} fill="none" stroke={lijn} strokeWidth=".6" strokeLinecap="round" opacity=".6" />
      <path d={rechts ? vinger(q, w, duim, 0.3) : vinger(q, w, duim, -1, -0.3)} fill={sh} opacity=".42" />
      {plooi && q.slice(1, -1).map(([x, y], i) => {
        const [a, b] = [q[i], q[i + 2]];
        const m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const n: Pt = [(-(b[1] - a[1]) / m) * w * 0.3, ((b[0] - a[0]) / m) * w * 0.3];
        return <path key={i} className="pic-fine" d={`M${r1(x - n[0])} ${r1(y - n[1])}Q${r1(x - u[0])} ${r1(y - u[1])} ${r1(x + n[0])} ${r1(y + n[1])}`} fill="none" stroke={lijn} strokeWidth=".6" strokeLinecap="round" opacity=".5" />;
      })}
      {nagel !== undefined && (
        <g className="pic-fine" transform={`translate(${r1(tip[0] - u[0] * w * 0.44 + nagel * w * 0.16 * -u[1])} ${r1(tip[1] - u[1] * w * 0.44 + nagel * w * 0.16 * u[0])}) rotate(${r1(richting)})`}>
          <path d={`M${r1(-k)} ${r1(k)}C${r1(-k * 1.1)} ${r1(-k * 0.8)} ${r1(-k * 0.6)} ${r1(-k * 1.3)} 0 ${r1(-k * 1.3)}C${r1(k * 0.6)} ${r1(-k * 1.3)} ${r1(k * 1.1)} ${r1(-k * 0.8)} ${r1(k)} ${r1(k)}Q0 ${r1(k * 1.7)} ${r1(-k)} ${r1(k)}Z`} fill="#ffe6da" fillOpacity=".62" stroke={lijn} strokeWidth=".4" strokeOpacity=".5" />
        </g>
      )}
    </>
  );
}

const PALM = 'M-6.8 1.4C-7 -1.4 -9.4 -3.6 -11 -7.6C-12.4 -11.4 -11.8 -17 -11.6 -21.4C-11.4 -24.4 -8.8 -25.4 -6 -25.6C-3.4 -26.8 0 -26.8 2.6 -26C6 -25.8 9.6 -24.6 11 -21.4C12 -17.6 12.4 -12.4 11 -8C9.8 -4.6 7.2 -2 6.8 1.4Z';

/** The hand of one pose, in the box of `Hand`: the wrist at 0, the fingers up. */
export function handVorm(pose: HandPose, s: string, sh: string, rechts = true): ReactNode {
  const huid: Huid = { s, sh, lijn: diep(sh), rechts };
  const lijn = (d: string, o = 0.5, w = 0.8) => <path className="pic-fine" d={d} fill="none" stroke={huid.lijn} strokeWidth={w} strokeLinecap="round" opacity={o} />;
  const schaduw = (d: string, o = 0.45) => <path d={d} fill={sh} opacity={o} />;
  const deel = (d: string) => <path d={d} fill={s} />;
  switch (pose) {
    case 'open':
      return (
        <>
          <Vinger q={[[8.2, -18], [10, -28], [10.9, -33], [11.8, -38.6]]} w={5.7} huid={huid} plooi />
          <Vinger q={[[-7.8, -20], [-9.5, -31.6], [-10.2, -37.4], [-10.6, -44]]} w={6.7} huid={huid} plooi />
          <Vinger q={[[3, -21], [4, -33.6], [4.5, -39.8], [5, -46.4]]} w={6.6} huid={huid} plooi />
          <Vinger q={[[-2.5, -21], [-3, -34.6], [-3.2, -41.6], [-3.3, -48.6]]} w={6.9} huid={huid} plooi />
          {deel(PALM)}
          {/* The thumb, out of its ball */}
          <Vinger q={[[-5.4, -7.6], [-12, -14], [-16.4, -19], [-20.8, -25.6]]} w={7.6} huid={huid} duim plooi />
          {deel('M-6.8 1.2C-7 -1.4 -9.6 -4.4 -11.6 -8.4C-12.8 -11.4 -11 -15.6 -8.6 -16.4C-4 -15.6 -1.6 -9.6 -2.6 -4C-3 -1.6 -3.6 .2 -3.8 1.4Z')}
          {schaduw('M11 -8C12.4 -12.4 12 -17.6 11 -21.4C9.4 -18 9.4 -12 7.6 -8C6 -4.6 4.2 -2 3.6 1.4H6.8C7.2 -2 9.8 -4.6 11 -8Z')}
          {schaduw('M-3 -15.4C1 -18 5 -17.4 6.8 -14C6.4 -9 3 -5 -.6 -4C-.6 -8.4 -1.4 -12.4 -3 -15.4Z', 0.26)}
          {lijn('M-9.4 -17C-4.6 -16.2 -1.6 -10.6 -2.8 -3', 0.6, 0.9)}
          {lijn('M-9 -17.6C-4 -17.4 2.4 -15.4 6.4 -11.4M10 -18.4C6 -17.6 0 -19 -2.8 -23', 0.42)}
          {lijn('M-8.4 -25C-7.4 -24.2 -6.4 -24.2 -5.8 -25.2M-.6 -26Q.2 -25 1.2 -25.8M5.4 -25.2Q6.4 -24 7.4 -24.4', 0.55)}
        </>
      );
    case 'side':
      return (
        <>
          <Vinger q={[[-5.6, -17], [-7, -27], [-6.8, -32.6], [-5.8, -38.4]]} w={5.2} huid={huid} />
          <Vinger q={[[-3, -18], [-4.2, -31], [-3.8, -37.4], [-2.6, -44]]} w={5.9} huid={huid} />
          <Vinger q={[[0, -18], [-0.9, -33], [-0.4, -40.4], [0.8, -47.6]]} w={6.2} huid={huid} />
          <Vinger q={[[3.2, -17], [3.2, -30.4], [3.7, -37.2], [5, -44.4]]} w={6.7} huid={huid} nagel={-0.9} />
          {deel('M-6.2 1.4C-6 -3 -8.4 -8 -8.9 -13.4C-9.2 -17.4 -9 -20.6 -7.8 -23.2C-5.6 -25 -3 -24.6 -.4 -24.6C2.4 -25 5 -24.6 6.6 -22.6C6.8 -17 8.6 -7 6.2 1.4Z')}
          {lijn('M-7.6 -22.4Q-6.2 -24 -4.8 -22.6M-4.2 -23.2Q-2.6 -24.8 -1 -23.2M-.4 -23.4Q1.4 -25 3 -23.2', 0.5)}
          {lijn('M-5.6 -19.6L-3.4 -9M-2 -20L-1.2 -10', 0.24)}
          <Vinger q={[[4.4, -4], [9.8, -11.4], [11.7, -17.4], [12, -26]]} w={6.6} huid={huid} duim nagel={0.6} />
          {deel('M6.2 1.4C6.8 -1.4 9.8 -4.4 11.8 -8.6C11 -11 8.4 -12.6 6 -11.8C2.4 -9.4 .6 -4 1 1Z')}
          {lijn('M7.2 -16.6C6.8 -13.4 5.4 -11.2 3 -9.4', 0.6, 0.9)}
        </>
      );
    case 'slaap': {
      // At one's own temple: its back towards us, the bent fingertips to the right (on the head), the thumb behind them
      const f: [Pt[], number][] = [
        [[[-4, -20], [-1.4, -36], [5, -42.4], [18, -41.4]], 7.4],
        [[[-3.6, -17], [1, -30.6], [8, -36], [21, -33.8]], 7.5],
        [[[-1.6, -13], [3, -24.6], [9, -29], [20, -26.6]], 7.2],
        [[[1, -9], [4, -17.4], [8.6, -21.2], [16.6, -19.6]], 6.2],
      ];
      return (
        <>
          <Vinger q={[[1, -3], [6, -8.4], [10.6, -10.8], [18, -11.4]]} w={7} huid={huid} duim />
          {deel('M-6.2 1.4C-6.2 -4 -9.4 -9 -9 -16C-8.6 -22 -7 -26 -2 -29L10 -22C9 -14 9.2 -8 6.2 1.4Z')}
          {f.map(([q, w]) => <Vinger key={w} q={q} w={w} huid={huid} nagel={-0.5} />)}
          {deel('M-6.2 1.4C-6.2 -4 -9.4 -9 -9 -16C-8.6 -20 -7.4 -23 -5 -23C0 -22 5 -14 6 -8C7 -5 7 -2 6.2 1.4Z')}
          {lijn('M-4 -26.6Q-1.4 -26.6 0 -24.6M0.4 -23Q2.6 -22.6 3.6 -20.6M3.4 -18.4Q5.2 -17.8 5.8 -16')}
        </>
      );
    }
    case 'press':
    case 'pinch': {
      const press = pose === 'press';
      return (
        <>
          {press && <Vinger q={[[-4.8, -17], [-6.4, -30], [-6, -37], [-4.7, -46]]} w={6.9} huid={huid} nagel={-0.5} />}
          {/* The other fingers, bent back into the palm: only their middle joints stick out */}
          <Vinger q={[[-2, -10], [6.4, -12.4], [9.8, -10.8], [6, -7.4]]} w={5.8} huid={huid} />
          <Vinger q={[[-2, -15.6], [7.6, -18.4], [11.4, -16.2], [6.6, -12.6]]} w={6.4} huid={huid} />
          <Vinger q={[[-2, -21], [7, -25], [11, -22.4], [6, -18.4]]} w={6.7} huid={huid} />
          {!press && <Vinger q={[[-4.4, -17], [-6, -32.6], [0.2, -41.6], [9.4, -38]]} w={6.9} huid={huid} nagel={-0.6} />}
          {deel('M-6.2 1.4C-6 -3 -8.6 -8 -9 -14C-9.2 -19 -8.8 -22 -7.6 -25C-5 -27.4 -1.6 -27.4 .8 -25.4C3.6 -22.6 5.6 -16 6.6 -10.4C7.6 -6.6 6.8 -2.4 6.2 1.4Z')}
          {lijn('M-7.4 -24.4Q-5 -27 -2.2 -25.2M.4 -24.6Q2.4 -23.6 3.2 -21M3.8 -19.4Q5.2 -18 5.4 -15.8', 0.5)}
          {lijn('M-6 -20.6L-4.2 -9M-2 -20.4L-1.4 -11', 0.22)}
          <path d={vinger((press ? [[2, -4], [6.4, -11], [4.6, -19], [0.8, -25.6]] : [[2, -4], [7.4, -13], [9, -21], [8, -29]]) as Pt[], 7, true)} fill={huid.lijn} opacity=".3" />
          <Vinger q={press ? [[2.8, -3.6], [8.4, -11.6], [6.8, -19.6], [2.2, -27]] : [[2.8, -3.6], [9.8, -13], [11.4, -23], [9.6, -34]]} w={7.2} huid={huid} duim nagel={0.4} />
          {deel('M6.2 1.4C6.8 -1.6 8.2 -3.6 9.2 -6.6C9.4 -10 6.6 -12 4.4 -11C.8 -9 -.6 -3.6 -.4 1Z')}
        </>
      );
    }
    case 'thumb':
    case 'hold': {
      const hold = pose === 'hold';
      const f: [number, number, number, number][] = hold ? [[-11, 6.5, -2.8, 8.4], [-17.6, 7.2, -5.6, 9.8], [-24.6, 7.5, -6.8, 10], [-31.6, 7.3, -4.6, 8.8]] : [[-4.8, 5.8, -7, 7.8], [-10, 6.4, -9.6, 9.4], [-15.8, 6.8, -10.4, 9.8], [-21.8, 6.7, -9.2, 9]];
      return (
        <>
          {hold ? (
            <>
              {deel('M6.8 1.4C7 -2.2 10.4 -4 11 -9L10.8 -29.6Q9.6 -34 3 -34L3 -11Q-3 -9 -7.4 -9.6L-6.8 1.4Z')}
              <Vinger q={[[-4.4, -7], [-10.4, -14.6], [-13.2, -21.8], [-15, -31.6]]} w={7.4} huid={huid} duim nagel={0.4} />
              {deel('M-6.8 1.4C-7 -1.4 -10.4 -3.6 -12 -8.4C-11.4 -12 -8 -13.6 -5 -11.4C-1.6 -8.6 0 -4 0 1Z')}
            </>
          ) : (
            <>
              <Vinger q={[[-1.6, -12], [-2.4, -24], [-3.6, -31.4], [-6.8, -41.6]]} w={9} huid={huid} duim nagel={-0.4} />
              {deel('M6.8 1.4C7 -1.4 9.6 -2.6 10.2 -6L10.4 -21Q9 -24.8 2 -24.8C-2 -24.8 -5 -23.4 -6 -21L-6.4 -4C-7 -2 -6.8 -.6 -6.8 1.4Z')}
            </>
          )}
          {f.map(([y, h, tx, kx]) => <Vinger key={y} q={[[kx - h / 2 + 0.6, y + 0.2], [(kx * 2 + tx) / 3, y - 1.1], [(kx + tx * 2) / 3, y - 0.9], [tx - 1.6, y + 0.8]]} w={h} huid={huid} nagel={hold ? 0.5 : undefined} knok />)}
        </>
      );
    }
    default: {
      const point = pose === 'point';
      // Four fingers folded down side by side: [x, top, width, tip]; the middle one's knuckle is the highest
      const f: [number, number, number, number][] = [[10, -23.4, 6, -7.6], [4.6, -26.2, 6.8, -5.8], [-1.8, -27.2, 7.1, -5.4], [-8.2, -25.2, 6.9, -6.8]];
      return (
        <>
          {deel('M-6.8 1.4C-7 -1.8 -10.8 -3.6 -11.8 -8.4L-11.2 -20H12.4C13 -14 12.6 -9 10.6 -5.4C8.8 -2.6 7.2 -1.2 6.8 1.4Z')}
          {point && <Vinger q={[[-7.4, -13], [-8.6, -28], [-8.8, -36], [-8, -47]]} w={7.1} huid={huid} plooi />}
          {f.slice(0, point ? 3 : 4).map(([x, top, w, tip]) => (
            <g key={x}>
              <Vinger q={[[x, top + w / 2], [x + 0.3, top * 0.72 + tip * 0.28], [x + 0.2, (top + tip) / 2], [x - 0.5, tip]]} w={w} huid={huid} knok />
              {lijn(`M${r1(x - w * 0.24)} ${r1(top + 5.6)}Q${x} ${r1(top + 6.5)} ${r1(x + w * 0.24)} ${r1(top + 5.6)}`, 0.35)}
            </g>
          ))}
          <path d={vinger([[-6, -6], [-5, -10], [-0.8, -11.4], [7, -10]], 7.6, true)} fill={huid.lijn} opacity=".38" />
          <Vinger q={[[-7, -7], [-6.2, -12], [-1.8, -13.6], [6.6, -12]]} w={7.6} huid={huid} duim nagel={-0.4} />
          {deel('M-6.8 1.2C-7 -1.8 -10.4 -3.4 -11 -7.4C-10 -9.8 -5 -9.4 -3.8 -7C-2.6 -4.6 -2.8 -1.4 -3 1.2Z')}
        </>
      );
    }
  }
}
