import type { JSX } from 'react';
import { bovenop, kijk, voor, zij } from './ruimte';
import { at, blok, r1, teken, tint, type Plane } from './teken';

/** Trees and bushes in "Echt licht". */

type Bol = readonly [x: number, y: number, r: number];
const GROEN = '#3a8a45';

/** Leaves on round clumps: dark underneath and in the shade, light where the sun falls (the top left). */
function blad(bollen: readonly Bol[], kleur: string): JSX.Element {
  // Always the same "random" leaves, so the picture is the same everywhere
  let zaad = 7;
  const kans = () => (zaad = (zaad * 16807) % 2147483647) / 2147483647;
  const lagen = ['', '', '', ''];
  for (const [x, y, r] of bollen) {
    for (let i = 0; i < r * r * 0.2 + 8; i++) {
      const a = kans() * 2 * Math.PI;
      const d = Math.sqrt(kans());
      const [nx, ny] = [Math.cos(a) * d, Math.sin(a) * d];
      const licht = -nx * 0.55 - ny * 0.85 + (kans() - 0.5) * 0.7;
      const l = 1.9 + Math.min(r, 20) * 0.1 + kans() * 1.2;
      const t = kans() * Math.PI;
      const [u, v] = [Math.cos(t) * l, Math.sin(t) * l];
      const k = licht > 0.55 ? 3 : licht > 0.15 ? 2 : licht > -0.35 ? 1 : 0;
      lagen[k] += `M${r1(x + nx * r)} ${r1(y + ny * r)}q${r1(u * 0.5 - v * 0.42)} ${r1(v * 0.5 + u * 0.42)} ${r1(u)} ${r1(v)}q${r1(-u * 0.5 + v * 0.42)} ${r1(-v * 0.5 - u * 0.42)} ${r1(-u)} ${r1(-v)}z`;
    }
  }
  const boven = Math.min(...bollen.map(([, y, r]) => y - r));
  const onder = Math.max(...bollen.map(([, y, r]) => y + r));
  return (
    <g className="echt">
      {bollen.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r * 0.95} fill={tint(kleur, 0.02 - (0.42 * (y - boven)) / (onder - boven))} />
      ))}
      {[-0.42, -0.14, 0.14, 0.4].map((k, i) => (
        <path key={k} d={lagen[i]} fill={tint(kleur, k)} />
      ))}
    </g>
  );
}
const kruinen: Record<string, JSX.Element> = {};
/** A crown of leaves on these clumps, in the 120 box. */
export function Kruin({ bollen, kleur = GROEN }: { bollen: readonly Bol[]; kleur?: string }) {
  return (kruinen[`${kleur}${bollen}`] ??= blad(bollen, kleur));
}
const BOOM: Bol[] = [
  [38, 40, 20],
  [82, 40, 19],
  [60, 26, 20],
  [28, 54, 14],
  [92, 54, 14],
  [48, 50, 18],
  [72, 50, 18],
];
const stam = teken('stam', (p) => {
  const bast = p.lin(196, 0, 290, 0, [0, '#b28a62'], [0.35, '#8a6240'], [1, '#4c3120']);
  p.p('M190 416C214 396 218 350 218 300L170 200L186 194L226 254L228 150H250L252 250L296 186L312 196L266 298C266 350 270 396 296 416C270 410 262 412 244 418C226 410 212 412 190 416Z', bast);
  p.l('M230 300C232 340 228 376 218 402M246 290C246 340 250 376 262 402M236 270C238 300 240 320 238 352', '#3a2416', 4, { o: 0.45 }).l('M224 300C222 340 220 370 210 396', '#d7b48a', 3, { o: 0.45 });
});
/** A whole tree: the trunk with its limbs and the crown in this colour. */
export function Boom({ kleur }: { kleur?: string }) {
  return (
    <g>
      {stam()}
      <Kruin bollen={BOOM} kleur={kleur} />
    </g>
  );
}
export const boom = () => (
  <g>
    <ellipse className="pic-ground" cx="60" cy="104" rx="32" ry="5" fill="#000" opacity=".16" />
    <Boom />
  </g>
);
export const struik = () => (
  <g>
    <ellipse className="pic-ground" cx="60" cy="102" rx="48" ry="5.5" fill="#000" opacity=".16" />
    <path d="M50 102L42 78M59 102V78M69 102L78 78M54 102L56 80" stroke="#6b4a2e" strokeWidth="4.4" strokeLinecap="round" />
    <Kruin
      bollen={[
        [38, 48, 19],
        [64, 38, 22],
        [88, 52, 18],
        [24, 70, 16],
        [96, 72, 17],
        [45, 68, 19],
        [71, 68, 20],
      ]}
    />
  </g>
);

/** A trimmed hedge from its corner: leaves on the front, the end and the top. */
export const heg = teken('heg', (p) => {
  const r = kijk(440, 130, 210, { hoek: 28, neer: 16, ver: 1800 }, [8, 472, 420]);
  const [mx, my] = r(220, 65, 0);
  p.grond(mx, my, 226, 36, 0.42);
  for (const x of [50, 160, 270, 390]) p.l(`M${at(r(x, 24, 0))}L${at(r(x, 24, 40))}`, '#6b4a2e', 14);
  let zaad = 11;
  const kans = () => (zaad = (zaad * 16807) % 2147483647) / 2147483647;
  const kant = (m: Plane, x0: number, y0: number, w: number, h: number, kleur: string) =>
    p.op(m, () => {
      p.p(blok(x0, y0, w, h, 10), p.lin(x0, y0, x0, y0 + h, [0, kleur], [1, tint(kleur, -0.3)]));
      for (const k of [-0.4, -0.15, 0.15, 0.4]) {
        let d = '';
        for (let i = 0; i < (w * h) / 420; i++) {
          const [x, y, t] = [x0 + kans() * w, y0 + kans() * h, kans() * Math.PI];
          const [u, v] = [Math.cos(t) * 17, Math.sin(t) * 17];
          d += `M${r1(x)} ${r1(y)}Q${r1(x + u * 0.5 - v * 0.4)} ${r1(y + v * 0.5 + u * 0.4)} ${r1(x + u)} ${r1(y + v)}Q${r1(x + u * 0.5 + v * 0.4)} ${r1(y + v * 0.5 - u * 0.4)} ${r1(x)} ${r1(y)}Z`;
        }
        p.p(d, tint(kleur, k));
      }
    });
  kant(bovenop(r, 210), 0, 0, 440, 130, '#6db356');
  kant(voor(r, 210, 440), 0, 0, 130, 186, '#28693a');
  kant(zij(r, 210, 0), 0, 0, 440, 186, GROEN);
});

/** A bare tree in the snow. */
export const winter = teken('winter', (p) => {
  const H = '#6b4a34';
  p.p('M22 412C80 366 160 380 236 372S400 366 458 408C440 452 330 462 236 460S44 456 22 412Z', p.lin(0, 366, 0, 460, [0, '#ffffff'], [0.6, '#e6eef4'], [1, '#b7c9d6']));
  p.gloed(262, 412, 110, 18, '#7f9bb0', 0.4);
  let zaad = 5;
  const kans = () => (zaad = (zaad * 16807) % 2147483647) / 2147483647;
  const tak = (x: number, y: number, a: number, l: number, w: number, diep: number): void => {
    const [bx, by] = [x + Math.cos(a) * l, y + Math.sin(a) * l];
    const [cx, cy] = [(x + bx) / 2 + (kans() - 0.5) * l * 0.25, (y + by) / 2 - l * 0.06];
    const lijn = `M${r1(x)} ${r1(y)}Q${r1(cx)} ${r1(cy)} ${r1(bx)} ${r1(by)}`;
    p.l(lijn, tint(H, -0.35), w).l(lijn, tint(H, 0.25), r1(w * 0.35), { t: `translate(${r1(-w * 0.2)} 0)`, o: 0.7 });
    if (diep > 0 && Math.abs(Math.cos(a)) > 0.32) p.l(lijn, '#ffffff', r1(Math.max(4, w * 0.6)), { t: `translate(0 ${r1(-w * 0.45)})` }).l(lijn, '#c9dbe7', 1.6, { t: `translate(0 ${r1(-w * 0.12)})` });
    if (diep === 4) return;
    const n = diep < 2 ? 3 : 2;
    for (let i = 0; i < n; i++) tak(bx, by, a + (i - (n - 1) / 2) * 0.62 + (kans() - 0.5) * 0.3, l * (0.72 + kans() * 0.12), w * 0.62, diep + 1);
  };
  tak(240, 408, -Math.PI / 2, 112, 36, 0);
  p.p('M196 414C212 396 226 392 240 392S270 396 286 414C262 424 220 424 196 414Z', '#ffffff');
  for (let i = 0; i < 22; i++) {
    const [x, y, s] = [20 + ((i * 137) % 440), 24 + ((i * 89) % 330), 5 + (i % 4) * 2.4];
    p.e(x, y, s, s, p.rad(x - 1, y - 1, s, s, [0, '#ffffff'], [0.7, '#cfe6f5'], [1, '#8fc0e0']));
  }
});
