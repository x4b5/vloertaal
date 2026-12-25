import type { ReactNode } from 'react';
import { PAL, r1 } from '../kit';
import { soft } from '../licht';

/** Things that come back in many pictures: a coin, a phone, the sun, the moon, a cloud. Drawn once, so they are the same everywhere. */

/** A euro coin: a ring of brass round a middle of nickel, with the stars of the European side in the ring. */
export function Munt({ cx, cy, x = cx, y = cy, r = 8 }: { cx?: number; cy?: number; x?: number; y?: number; r?: number }) {
  const s = r * 0.33;
  const [mx, my] = [x!, y!];
  const boog = `${r1(s)} ${r1(s)}`;
  return (
    <g>
      <circle cx={mx + r * 0.08} cy={my + r * 0.16} r={r} fill="#7d5c17" />
      <circle cx={mx} cy={my} r={r} fill="#c9a23a" />
      <circle cx={mx} cy={my} r={r1(r * 0.93)} fill="none" stroke="#f6e3a4" strokeWidth={r1(r * 0.05)} />
      {r > 9 && <circle cx={mx} cy={my} r={r1(r * 0.8)} fill="none" stroke="#85641c" strokeWidth={r1(r * 0.11)} strokeDasharray={`${r1(r * 0.1)} ${((r * 0.8 * 2 * Math.PI) / 12 - r1(r * 0.1)).toFixed(3)}`} />}
      <circle cx={mx} cy={my} r={r1(r * 0.68)} fill="#7f6120" />
      <circle cx={mx - r * 0.02} cy={my - r * 0.03} r={r1(r * 0.64)} fill="#d0d7db" />
      <path
        d={`M${r1(mx + s * 0.86)} ${r1(my - s * 0.78)}A${boog} 0 1 0 ${r1(mx + s * 0.86)} ${r1(my + s * 0.78)}M${r1(mx - s * 1.3)} ${r1(my - s * 0.28)}H${r1(mx + s * 0.42)}M${r1(mx - s * 1.3)} ${r1(my + s * 0.28)}H${r1(mx + s * 0.3)}`}
        fill="none" stroke="#4c5860" strokeWidth={r1(Math.max(1, s * 0.36))}
      />
    </g>
  );
}

/**
 * A stack of euro coins, bottom centred on (cx, base), as high as `n` steps: thin coins with a milled edge, not quite
 * straight on each other, the top one with its face. `ghost`: faded (gone).
 */
export function MuntStapel({ cx, base, n = 4, rx = 13, step = 7, ghost = false }: { cx: number; base: number; n?: number; rx?: number; step?: number; ghost?: boolean }) {
  const ry = r1(rx * 0.38);
  const dik = Math.max(2.6, rx * 0.21);
  const tal = Math.max(1, Math.round((n * step) / dik));
  const bij = (i: number) => r1(cx + Math.sin(i * 2.3 + tal) * rx * 0.045);
  const top = r1(base - ry - tal * dik);
  return (
    <g opacity={ghost ? 0.28 : 1}>
      <linearGradient id="munt-rand">
        <stop offset="0" stopColor="#a67c20" />
        <stop offset=".2" stopColor="#f6dc8c" />
        <stop offset=".45" stopColor="#c9a23a" />
        <stop offset="1" stopColor="#6e5014" />
      </linearGradient>
      {Array.from({ length: tal }, (_, i) => {
        const [x, y] = [bij(i), base - ry - i * dik];
        const boog = (h: number) => `M${r1(x - rx)} ${r1(y - h)}A${rx} ${ry} 0 0 0 ${r1(x + rx)} ${r1(y - h)}`;
        return (
          <g key={i}>
            <path d={`${boog(0)}V${r1(y - dik)}A${rx} ${ry} 0 0 1 ${r1(x - rx)} ${r1(y - dik)}Z`} fill="url(#munt-rand)" />
            <path d={`M${r1(x - rx * 0.95)} ${r1(y - dik * 0.5 + ry * 0.31)}A${rx} ${ry} 0 0 0 ${r1(x + rx * 0.95)} ${r1(y - dik * 0.5 + ry * 0.31)}`} fill="none" stroke="#7d5c17" strokeWidth={r1(dik * 0.62)} strokeDasharray=".5 1.1" opacity=".55" />
            <path d={boog(0)} fill="none" stroke="#4e380c" strokeWidth=".7" />
            <path d={boog(dik * 0.92)} fill="none" stroke="#ffeeb8" strokeWidth=".6" opacity=".8" />
          </g>
        );
      })}
      <g transform={`translate(${bij(tal - 1)} ${top}) scale(1 .38)`}><Munt x={0} y={0} r={rx} /></g>
    </g>
  );
}

/** A phone of today: a thin metal edge, the screen almost up to it, and the camera in the screen. Things on the screen go in `children`. */
export function Telefoon({ x, y, w = 44, h = 80, screen = '#e3f5ff', children }: { x: number; y: number; w?: number; h?: number; screen?: string; children?: ReactNode }) {
  const r = w * 0.15;
  const k = w / 60;
  const [l, t, b, d] = [x + w * 0.05, y + w * 0.05, w * 0.9, h - w * 0.1];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} fill="#8a96a0" data-dik="3.4" />
      <path d={`M${x + w} ${y + h * 0.24}v${r1(h * 0.13)}`} stroke="#c6ced3" strokeWidth={r1(1.4 * k + 0.4)} />
      <rect x={x + w * 0.018} y={y + w * 0.018} width={w * 0.964} height={h - w * 0.036} rx={r * 0.9} fill="#12171c" />
      <rect x={l} y={t} width={b} height={d} rx={r * 0.72} fill={screen} />
      {children}
      <rect x={x + w * 0.36} y={t + 1.3 * k} width={w * 0.28} height={3.4 * k} rx={1.7 * k} fill="#12171c" />
      <rect x={x + w * 0.35} y={y + h - w * 0.09} width={w * 0.3} height={1 * k} rx={0.5 * k} fill="#12171c" opacity=".55" />
      <path d={`M${l} ${t + r}Q${l} ${t} ${l + r} ${t}H${r1(l + b * 0.42)}L${l} ${r1(t + d * 0.62)}Z`} fill="#fefefe" opacity=".12" />
    </g>
  );
}

/** The sun: a glow round it and rays that end in a point, long and short in turn. */
export function Zon({ cx, cy, x = cx, y = cy, r = 14 }: { cx?: number; cy?: number; x?: number; y?: number; r?: number }) {
  const [mx, my] = [x!, y!];
  const p = (a: number, l: number) => `${r1(mx + Math.cos(a) * l)} ${r1(my + Math.sin(a) * l)}`;
  const stralen = Array.from({ length: 16 }, (_, k) => {
    const a = (k * Math.PI) / 8 + 0.12;
    const l = r * (k % 2 ? 1.5 : 1.78);
    return `M${p(a - 0.13, r * 1.12)}Q${p(a - 0.03, r * 1.3)} ${p(a + 0.03, l)}Q${p(a + 0.07, r * 1.3)} ${p(a + 0.13, r * 1.12)}Q${p(a, r * 1.17)} ${p(a - 0.13, r * 1.12)}Z`;
  });
  return (
    <g>
      <circle cx={mx} cy={my} r={r1(r * 1.95)} fill={soft('#ffd76a')} opacity=".75" />
      <path d={stralen.join('')} fill="#f2a21c" />
      <circle cx={mx} cy={my} r={r} fill={PAL.yellow} />
      <circle cx={mx - r * 0.16} cy={my - r * 0.2} r={r1(r * 0.82)} fill={soft('#fff6cf')} />
    </g>
  );
}

/** The moon as it hangs in the sky: a sickle with its dark plains, the rest of it just to be seen. */
export function Maan({ x, y, r = 20 }: { x: number; y: number; r?: number }) {
  const q = (a: number, b: number) => `${r1(x + a * r)} ${r1(y + b * r)}`;
  return (
    <g>
      <circle cx={x} cy={y} r={r1(r * 1.7)} fill={soft('#fbeebb')} opacity=".6" />
      <path d={`M${q(0.3, -0.95)}A${r} ${r} 0 1 0 ${q(0.88, 0.47)}A${r1(r * 0.86)} ${r1(r * 0.86)} 0 0 1 ${q(0.3, -0.95)}Z`} fill="#ecc964" />
      <g fill="#b98d35" opacity=".5">
        <path d={`M${q(-0.62, -0.42)}Q${q(-0.36, -0.62)} ${q(-0.3, -0.34)}Q${q(-0.34, -0.06)} ${q(-0.56, -0.1)}Q${q(-0.78, -0.2)} ${q(-0.62, -0.42)}Z`} />
        <path d={`M${q(-0.7, 0.16)}Q${q(-0.44, 0.02)} ${q(-0.36, 0.26)}Q${q(-0.4, 0.5)} ${q(-0.62, 0.42)}Q${q(-0.8, 0.32)} ${q(-0.7, 0.16)}Z`} />
        <ellipse cx={x - r * 0.08} cy={y + r * 0.66} rx={r1(r * 0.17)} ry={r1(r * 0.1)} />
        <circle cx={x + r * 0.3} cy={y + r * 0.76} r={r1(r * 0.06)} />
        <circle cx={x - r * 0.34} cy={y + r * 0.62} r={r1(r * 0.05)} />
      </g>
    </g>
  );
}

/** Where the heads of a heaped cloud are, in a box of 100 × 60: middle and size. */
const KOPPEN: [number, number, number][] = [[14, 42, 12], [28, 29, 15], [48, 19, 18], [67, 25, 15], [84, 38, 13], [38, 40, 15], [60, 41, 16]];
/** A heaped cloud, flat and dark underneath, light on its heads. `fill` its own colour, `shade` its underside. */
export function Wolk({ x, y, w, h, fill, shade }: { x: number; y: number; w: number; h: number; fill: string; shade: string; depth?: string; shine?: string }) {
  const licht = fill === PAL.white ? '#ffffff' : '#c3cdd4';
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${(w / 100).toFixed(3)} ${(h / 60).toFixed(3)})`}>
      <path
        d="M9 57C0 56 -2 45 6 40C2 31 10 24 17 26C17 15 28 10 36 15C38 4 52 -2 61 6C66 3 73 7 74 13C84 11 90 20 87 28C96 28 101 38 97 46C99 53 92 58 85 57C70 60 30 60 9 57Z"
        fill={fill} stroke={fill === PAL.white ? '#b4c0c8' : undefined} strokeWidth=".8"
      />
      {KOPPEN.map(([a, b, s], i) => (
        <g key={i}>
          <ellipse cx={a + s * 0.3} cy={b + s * 0.55} rx={s} ry={s * 0.7} fill={soft(shade)} opacity=".6" />
          <ellipse cx={a - s * 0.1} cy={b - s * 0.12} rx={s * 0.8} ry={s * 0.62} fill={soft(licht)} opacity=".8" />
        </g>
      ))}
      <path d="M9 57C2 56 0 51 2 47C22 55 76 55 97 46C99 53 92 58 85 57C70 60 30 60 9 57Z" fill={shade} opacity=".5" />
    </g>
  );
}
