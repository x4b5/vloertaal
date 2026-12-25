import { prisma, vel, type Punt } from './bouw';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { metselwerk } from './steen';
import { blok, teken, tint, type Teken } from './teken';

/** Shops, halls, a wooden block and doors, built in space (25 December 2026), in "Echt licht". */

const voet = (p: Teken, r: Plek, l: number, b: number) => { const [x, y] = r(l / 2, b / 2, 0); p.grond(x, y + 6, l * 0.54, b * 0.22, 0.4); };
const glas = (p: Teken, x: number, y: number, w: number, h: number) => p.lin(x, y, x + w, y + h, [0, '#eaf6fb'], [0.5, '#a9d0e2'], [1, '#5f94ae']);
/** The two walls and a flat roof with its edge. `steen`: brickwork. */
function doos(p: Teken, r: Plek, l: number, b: number, h: number, kleur: string, rand: string, steen = false): void {
  voet(p, r, l, b);
  p.op(voor(r, h, l), () => {
    if (steen) metselwerk(p, 0, 0, b, h, { sl: 38, sh: 14, voeg: 2.6, kleur: tint(kleur, -0.3), mortel: '#8f8478' });
    else p.p(blok(0, 0, b, h), p.lin(0, 0, b, 0, [0, tint(kleur, -0.26)], [1, tint(kleur, -0.46)]));
  });
  if (steen) vel(p, r, [[l, 0, 0], [l, b, 0], [l, b, h], [l, 0, h]], '#1b1a2a', 0.26);
  p.op(zij(r, h, 0), () => { if (steen) metselwerk(p, 0, 0, l, h, { sl: 38, sh: 14, voeg: 2.6, kleur }); else p.p(blok(0, 0, l, h), p.lin(0, 0, l, h, [0, tint(kleur, 0.24)], [0.6, kleur], [1, tint(kleur, -0.16)])); });
  const u = 7;
  vel(p, r, [[-u, -u, h + 14], [l + u, -u, h + 14], [l + u, b + u, h + 14], [-u, b + u, h + 14]], p.lin(0, r(0, b, h)[1], 0, r(l, 0, h)[1], [0, tint(rand, 0.16)], [1, tint(rand, 0.4)]));
  vel(p, r, [[-u, -u, h - 3], [l + u, -u, h - 3], [l + u, -u, h + 14], [-u, -u, h + 14]], rand);
  vel(p, r, [[l + u, -u, h - 3], [l + u, b + u, h - 3], [l + u, b + u, h + 14], [l + u, -u, h + 14]], tint(rand, -0.4));
}
/** A striped awning along the front, from (x0, z) down and out. */
function luifel(p: Teken, r: Plek, x0: number, x1: number, z: number, n: number, c: string): void {
  p.op(zij(r, 270, 0), () => p.p(blok(x0, 270 - z + 32, x1 - x0, 20), '#1b1a2a', { o: 0.22 }));
  const s = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const [a, b, k] = [x0 + i * s, x0 + (i + 1) * s, i % 2 ? '#f7f3ea' : c];
    vel(p, r, [[a, 0, z], [b, 0, z], [b, -46, z - 32], [a, -46, z - 32]], p.lin(...r(a, 0, z), ...r(a, -46, z - 32), [0, tint(k, -0.12)], [1, tint(k, 0.14)]));
    const [q, d, e, f] = [r(a, -46, z - 32), r(b, -46, z - 32), r(b, -46, z - 44), r(a, -46, z - 44)];
    p.p(`M${q[0]} ${q[1]}L${d[0]} ${d[1]}L${e[0]} ${e[1]}Q${(e[0] + f[0]) / 2} ${e[1] + 13} ${f[0]} ${f[1]}Z`, tint(k, -0.18));
  }
  vel(p, r, [[x1, 0, z], [x1, -46, z - 32], [x1, 0, z - 32]], tint(c, -0.5));
}
interface Winkel { muur: string; steen?: boolean; bord: string; streep: string; deur: string; ruit: (p: Teken) => void; opBord?: (p: Teken) => void; dubbel?: boolean }
/** A shop on a corner: sign, awning, window (24 to 204 by 128 to 236 of its front), glass door. */
const winkel = (id: string, { muur, steen, bord, streep, deur, ruit, opBord, dubbel }: Winkel) => teken(`pand-${id}`, (p) => {
  const [l, b, h] = [330, 170, 270];
  const r = kijk(l, b, h, { hoek: 28, neer: 11, ver: 1700 }, [40, 466, 440]);
  doos(p, r, l, b, h, muur, '#4b565e', steen);
  p.op(zij(r, h, 0), () => {
    p.p(blok(12, 18, l - 24, 44, 3), tint(bord, -0.4)).p(blok(12, 16, l - 24, 42, 3), p.lin(12, 16, l, 58, [0, tint(bord, 0.2)], [1, tint(bord, -0.12)]));
    if (opBord) opBord(p); else p.p(blok(80, 32, 170, 10, 3), '#ffffff', { o: 0.92 });
    p.p(blok(0, 252, l, 18), '#5b6871');
    p.p(blok(14, 118, 200, 128, 2), '#f3f5f6').p(blok(22, 126, 184, 112), '#24333c').p(blok(22, 126, 184, 112), p.lin(22, 126, 206, 238, [0, '#fff3cf', 0.95], [1, '#d9b98a', 0.9]));
    ruit(p);
    p.p('M22 238V168L84 126H128L22 206Z', '#ffffff', { o: 0.24 }).p(blok(8, 244, 212, 9, 1), '#c4ced4');
    p.p(blok(232, 114, 82, 156, 1), '#f3f5f6').p(blok(238, 120, 70, 150), deur);
    if (dubbel) { for (const x of [242, 275]) p.p(blok(x, 126, 29, 140), glas(p, x, 126, 29, 140)); p.l('M268 186V214M278 186V214', '#39434a', 4); }
    else p.p(blok(248, 130, 50, 84, 1), glas(p, 248, 130, 50, 84)).p(blok(248, 224, 50, 32, 1), tint(deur, -0.3)).p(blok(246, 188, 6, 30, 3), '#f2c14a');
    p.p(dubbel ? 'M242 236V196L300 126H304V150Z' : 'M248 204V180L286 130H298V146Z', '#ffffff', { o: 0.28 });
  });
  p.op(voor(r, h, l), () => p.p(blok(52, 96, 66, 72, 1), '#e4e9ec').p(blok(58, 102, 54, 60), glas(p, 58, 102, 54, 60)).l('M85 102V162M58 128H112', '#e4e9ec', 4).p(blok(48, 166, 74, 8, 1), '#98a5ad'));
  luifel(p, r, 6, 222, 178, 9, streep);
});
/** The corner shop: a baker's window. */
export const zaakje = winkel('zaak', { muur: '#3f86b4', bord: '#24405a', streep: '#c9402f', deur: '#9a6636', ruit: (p) => {
  p.p(blok(22, 188, 184, 6), '#a8743c').p(blok(22, 228, 184, 10), '#a8743c');
  for (const [x, y, w] of [[34, 188, 40], [82, 188, 40], [130, 188, 40], [44, 228, 46], [100, 228, 46]] as const) p.p(`M${x} ${y}C${x - 4} ${y - 24} ${x + w * 0.2} ${y - 28} ${x + w / 2} ${y - 28}S${x + w + 4} ${y - 24} ${x + w} ${y}Z`, p.lin(0, y - 28, 0, y, [0, '#f0bd72'], [0.6, '#c98a45'], [1, '#8a5423'])).l(`M${x + w * 0.3} ${y - 22}L${x + w * 0.42} ${y - 12}M${x + w * 0.54} ${y - 23}L${x + w * 0.66} ${y - 13}`, '#fbe3b8', 3);
  for (const x of [156, 172, 188]) p.l(`M${x} 226L${x + 8} 200`, '#c98a45', 9).l(`M${x} 222L${x + 6} 202`, '#f0bd72', 2.4);
} });
/** The shop: clothes in the window. */
export const winkeltje = winkel('winkel', { muur: '#b8604a', steen: true, bord: '#24405a', streep: '#c9402f', deur: '#2f6b48', ruit: (p) => {
  p.l('M30 140H198', '#59646c', 3);
  for (const [x, c] of [[52, '#2f86c8'], [92, '#d9503f'], [132, '#e8b53a']] as const) p.p(`M${x - 8} 146L${x - 22} 156L${x - 16} 172L${x - 10} 168V204H${x + 14}V168L${x + 20} 172L${x + 26} 156L${x + 12} 146C${x + 8} 152 ${x - 4} 152 ${x - 8} 146Z`, p.lin(x - 22, 146, x + 26, 204, [0, tint(c, 0.3)], [1, tint(c, -0.25)])).l(`M${x + 2} 146V140`, '#59646c', 2.4);
  p.p('M166 158H194L198 232H184L180 182L176 232H162Z', p.lin(162, 158, 198, 232, [0, '#4a6a94'], [1, '#1e3352']));
  for (const x of [40, 74, 108]) p.p(`M${x} 232V222C${x + 8} 222 ${x + 10} 216 ${x + 12} 214L${x + 26} 226V232Z`, '#6b3f1c');
} });
/** The supermarket: cart on the sign, fruit and packets, sliding doors. */
export const supermarkt = winkel('super', { muur: '#eadfca', steen: false, bord: '#2f8a4e', streep: '#2f8a4e', deur: '#39434a', dubbel: true, opBord: (p) => {
  p.l('M134 26H144L152 46H184L192 31H147', '#ffffff', 5).e(158, 53, 4, 4, '#ffffff').e(178, 53, 4, 4, '#ffffff');
}, ruit: (p) => {
  for (const y of [160, 196]) p.p(blok(22, y, 184, 5), '#8b98a1');
  ['#d9503f', '#e8b53a', '#2f86c8', '#4f9a4a', '#f3f5f6', '#d9503f', '#7a49ad'].forEach((c, i) => p.p(blok(28 + i * 25, 134 + (i % 3) * 3, 19, 26 - (i % 3) * 3, 1), p.lin(28 + i * 25, 0, 47 + i * 25, 0, [0, tint(c, 0.25)], [1, tint(c, -0.3)])));
  ['#f3f5f6', '#4f9a4a', '#e8b53a', '#d9503f', '#2f86c8', '#f0801e', '#f3f5f6'].forEach((c, i) => p.p(`M${30 + i * 25} 196V178L${33 + i * 25} 172V168H${42 + i * 25}V172L${45 + i * 25} 178V196Z`, p.lin(30 + i * 25, 0, 45 + i * 25, 0, [0, tint(c, 0.25)], [1, tint(c, -0.3)])));
  [['#d9372b', 26], ['#f0801e', 86], ['#6aa83a', 146]].forEach(([c, x]) => { for (let i = 0; i < 9; i++) p.e(Number(x) + 9 + (i % 5) * 10 + (i > 4 ? 5 : 0), i > 4 ? 211 : 220, 7, 7, p.rad(Number(x) + 6 + (i % 5) * 10, i > 4 ? 207 : 216, 9, 9, [0, tint(String(c), 0.5)], [1, tint(String(c), -0.2)])); p.p(blok(Number(x), 222, 56, 16, 1), '#a8743c').l(`M${Number(x) + 2} 228H${Number(x) + 54}`, '#6b4620', 1.6); });
} });
/** The branch of the agency: job cards in the window. */
export const vestiging = winkel('vestiging', { muur: '#eef1f2', bord: '#ea7a1e', streep: '#ea7a1e', deur: '#39434a', dubbel: true, ruit: (p) => {
  for (let i = 0; i < 8; i++) { const [x, y] = [34 + (i % 4) * 42, i > 3 ? 188 : 136]; const c = ['#2f86c8', '#e8b53a', '#4f9a4a', '#d9503f'][(i * 3) % 4]; p.p(blok(x + 2, y + 2, 32, 42, 1), '#1b1a2a', { o: 0.25 }).p(blok(x, y, 32, 42, 1), '#ffffff').p(blok(x, y, 32, 11, 1), c).l(`M${x + 5} ${y + 19}H${x + 27}M${x + 5} ${y + 26}H${x + 24}M${x + 5} ${y + 33}H${x + 18}`, '#8b98a1', 2.4); }
} });

/** A company's hall: ribbed steel walls, a saw-tooth roof with glass, a big roller door, a front door. Ground at y 420. */
const hal = (id: string, kleur: string, open = false) => teken(`hal-${id}`, (p) => {
  const [l, b, h] = [430, 220, 210];
  const r = kijk(l, b, h + 70, { hoek: 28, neer: 13, ver: 1800 }, [10, 470, 424]);
  voet(p, r, l, b);
  // The saw teeth, the far one first: the steep glass faces us
  for (const k of [2, 1, 0]) {
    const [y0, y1] = [k * (b / 3), (k + 1) * (b / 3)];
    vel(p, r, [[0, y0, h + 62], [l, y0, h + 62], [l, y1, h], [0, y1, h]], p.lin(0, r(0, y1, h + 62)[1], 0, r(0, y0, h)[1], [0, '#8b98a1'], [1, '#59646c']));
    vel(p, r, [[0, y0, h], [l, y0, h], [l, y0, h + 62], [0, y0, h + 62]], '#dfe5e8');
    p.op(zij(r, h + 62, y0), () => { for (let i = 0; i < 6; i++) p.p(blok(8 + i * 70.5, 8, 62, 46), glas(p, 8 + i * 70.5, 8, 62, 46)); });
    vel(p, r, [[l, y0, h], [l, y1, h], [l, y0, h + 62]], tint(kleur, -0.5));
  }
  const rib = (w: number, d: string) => { for (let x = 8; x < w; x += 9) p.l(`M${x} 14V${h - 14}`, d, 2, { o: 0.4 }); };
  p.op(voor(r, h, l), () => { p.p(blok(0, 0, b, h), p.lin(0, 0, b, 0, [0, tint(kleur, -0.28)], [1, tint(kleur, -0.5)])); rib(b, tint(kleur, -0.65)); p.p(blok(0, h - 14, b, 14), '#39434a').p(blok(0, 0, b, 12), '#39434a'); p.p(blok(60, 60, 100, 36, 1), '#dfe5e8').p(blok(66, 66, 88, 24), glas(p, 66, 66, 88, 24)).l('M96 66V90M126 66V90', '#dfe5e8', 4); });
  p.op(zij(r, h, 0), () => {
    p.p(blok(0, 0, l, h), p.lin(0, 0, l, h, [0, tint(kleur, 0.22)], [0.6, kleur], [1, tint(kleur, -0.18)])); rib(l, tint(kleur, -0.4));
    p.p(blok(0, 0, l, 12), '#59646c').p(blok(0, h - 14, l, 14), '#77858f');
    p.p(blok(206, 44, 176, 166, 2), '#39434a').p(blok(216, 54, 156, 156), open ? p.lin(0, 54, 0, 210, [0, '#1c262d'], [1, '#4b565e']) : p.lin(0, 54, 0, 210, [0, '#e9edef'], [1, '#aab5bc']));
    for (let y = open ? 54 : 68; y < (open ? 98 : 210); y += 14) p.p(blok(216, y - 14 < 54 ? 54 : y - 14, 156, y - 14 < 54 ? 4 : 13), p.lin(0, y - 14, 0, y, [0, '#f3f6f8'], [1, '#aab5bc'])).l(`M216 ${y}H372`, '#77858f', 1.8);
    if (open) p.p(blok(216, 84, 156, 9), '#59646c').p(blok(232, 150, 60, 60, 1), '#c49360').p(blok(236, 98, 50, 52, 1), '#b07f4c').p(blok(302, 162, 54, 48, 1), '#a8743c').l('M262 150V210M261 98V150M329 162V210', '#ecd2a2', 6);
    for (const x of [200, 380]) p.p(blok(x, 160, 8, 50), '#f2c14a');
    p.p(blok(40, 108, 62, 102, 1), '#f3f5f6').p(blok(47, 115, 48, 95), p.lin(47, 0, 95, 0, [0, '#dfe5e8'], [1, '#aab5bc'])).p(blok(54, 122, 34, 38, 1), glas(p, 54, 122, 34, 38)).p(blok(84, 170, 5, 18, 2), '#39434a').p(blok(34, 98, 74, 8, 1), '#59646c');
    p.p(blok(122, 118, 58, 44, 1), '#f3f5f6').p(blok(128, 124, 46, 32), glas(p, 128, 124, 46, 32)).l('M151 124V156', '#f3f5f6', 4);
  });
});
export const halBlauw = hal('blauw', '#2f74a8');
export const halWit = hal('wit', '#dfe3e4', true);

/** The toilet and shower block of a campsite: wooden boards, a flat roof, two blue signs beside the doors. */
export const sanitair = teken('sanitair', (p) => {
  const [l, b, h] = [400, 200, 196];
  const r = kijk(l, b, h, { hoek: 28, neer: 12, ver: 1700 }, [10, 470, 420]);
  doos(p, r, l, b, h, '#c08a50', '#39434a');
  const planken = (w: number, o: number) => { for (let x = 0; x < w; x += 20) p.p(blok(x, 0, 19, h), x % 40 ? '#b07a42' : '#cc985c', { o }).l(`M${x} 0V${h}`, '#5e3a18', 2, { o: 0.6 }).l(`M${x + 7} 6C${x + 4} 60 ${x + 11} 120 ${x + 7} ${h - 6}`, '#7d4e24', 1.4, { o: 0.4 }); };
  p.op(voor(r, h, l), () => { planken(b, 0.35); p.p(blok(50, 30, 100, 26, 1), '#f3f5f6').p(blok(56, 35, 88, 16), glas(p, 56, 35, 88, 16)); });
  p.op(zij(r, h, 0), () => {
    planken(l, 0.7); p.p(blok(0, h - 10, l, 10), '#77858f');
    for (const x of [40, 232]) {
      p.p(blok(x - 7, 56, 82, 140, 1), '#f3f5f6').p(blok(x, 63, 68, 133), p.lin(x, 63, x + 68, 196, [0, '#4f9d6c'], [0.5, '#2f7a4c'], [1, '#1c4e30'])).p(blok(x + 10, 74, 48, 48, 1), '#1c4e30', { o: 0.5 }).p(blok(x + 10, 132, 48, 52, 1), '#1c4e30', { o: 0.5 }).p(blok(x + 54, 122, 8, 16, 3), '#dfe5e8');
      p.p(blok(x + 84, 60, 60, 64, 4), '#123e66').p(blok(x + 84, 57, 60, 64, 4), p.lin(x + 84, 57, x + 144, 121, [0, '#3f97d6'], [1, '#1f6298'])).p(blok(x + 88, 61, 52, 56, 2), 'none', { stroke: '#ffffff', sw: 2 });
    }
    p.l('M138 108V78C138 70 146 68 152 70L160 76', '#ffffff', 5).p('M150 82L166 70L170 76L154 90Z', '#ffffff').l('M158 92L155 100M165 87L164 96M171 82L174 90', '#ffffff', 3);
    p.l('M328 82H346C354 82 356 86 356 92', '#ffffff', 7).l('M338 80V72M331 71H345', '#ffffff', 5).p('M356 98C361 104 362 107 362 109C362 117 350 117 350 109C350 107 351 104 356 98Z', '#ffffff');
  });
});

/** A closed door in its frame on a step, seen a little from the side. `ruit`: a window at the top. */
const dichteDeur = (id: string, kleur: string, ruit: boolean) => teken(`deur-${id}`, (p) => {
  const [l, b, h] = [212, 46, 400];
  const r = kijk(l, b, h, { hoek: 24, neer: 6, ver: 1500 }, [112, 366, 424]);
  const [gx, gy] = r(l / 2, 0, 0); p.grond(gx + 14, gy + 6, 150, 18);
  prisma(p, r, [[-14, 0], [l + 14, 0], [l + 14, 14], [-14, 14]] as [number, number][], -34, b, '#98a5ad');
  p.op(voor(r, h, l), () => p.p(blok(0, 0, b, h - 14), p.lin(0, 0, b, 0, [0, '#c4ced4'], [1, '#77858f'])));
  p.op(zij(r, h, 0), () => {
    p.p(blok(0, 0, l, h - 14), p.lin(0, 0, l, h, [0, '#ffffff'], [1, '#cfd8dc'])).l(`M8 ${h - 14}V8H${l - 8}V${h - 14}`, '#aab5bc', 2);
    p.p(blok(20, 20, l - 40, h - 34), '#20282e');
    const d = p.lin(24, 24, l - 24, h - 14, [0, tint(kleur, 0.24)], [0.5, kleur], [1, tint(kleur, -0.3)]);
    p.p(blok(25, 25, l - 48, h - 40, 1), d);
    const vak = (x: number, y: number, w: number, k: number) => p.p(blok(x, y, w, k, 2), tint(kleur, -0.42)).p(blok(x + 4, y + 5, w - 4, k - 5, 1), tint(kleur, 0.3), { o: 0.8 }).p(blok(x + 4, y + 5, w - 8, k - 10, 1), p.lin(x, y, x + w, y + k, [0, tint(kleur, -0.1)], [1, tint(kleur, 0.08)])).l(`M${x + 14} ${y + 16}H${x + w - 14}V${y + k - 16}H${x + 14}Z`, tint(kleur, -0.3), 2.4, { o: 0.7 });
    if (ruit) { p.p(blok(44, 46, 124, 96, 2), tint(kleur, -0.45)).p(blok(50, 52, 112, 84, 1), glas(p, 50, 52, 112, 84)).p('M50 136V104L104 52H138L50 134Z', '#ffffff', { o: 0.4 }).l('M106 52V136', tint(kleur, -0.1), 6); vak(44, 164, 56, 78); vak(112, 164, 56, 78); vak(44, 264, 124, 96); p.p(blok(76, 296, 60, 15, 3), '#7a5a14').p(blok(76, 293, 60, 15, 3), p.lin(0, 293, 0, 308, [0, '#ffe9a8'], [1, '#c08a1c'])); }
    else { vak(44, 48, 56, 140); vak(112, 48, 56, 140); vak(44, 238, 56, 122); vak(112, 238, 56, 122); }
    p.p(blok(166, 196, 16, 50, 5), p.lin(166, 0, 182, 0, [0, '#ffe9a8'], [1, '#a87a18'])).p('M178 206H146C138 206 138 220 146 220H178Z', '#7a5a14', { t: 'translate(0 4)' }).p('M178 206H146C138 206 138 220 146 220H178Z', p.lin(0, 206, 0, 220, [0, '#fff3c9'], [0.5, '#e3b448'], [1, '#a87a18'])).e(174, 234, 3, 4, '#20282e');
    for (const y of [60, 200, 340]) p.p(blok(18, y, 8, 26, 2), '#8b98a1');
  });
  p.op(bovenop(r, h), () => p.p(blok(0, 0, l, b), '#ffffff'));
  const q: Punt[] = [[25, 0, 386], [30, 0, 386], [30, 0, 16], [25, 0, 16]]; vel(p, r, q, '#ffffff', 0.22);
});
export const deurBlauw = dichteDeur('blauw', '#2f74b5', true);
export const deurGroen = dichteDeur('groen', '#2f7a4c', false);
