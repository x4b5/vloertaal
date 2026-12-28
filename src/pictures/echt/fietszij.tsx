import { teken, type Teken } from './teken';

/** The Dutch city bike straight from the side, for under a rider: hubs at (28, 86.5) and (92, 86.5), saddle at (47, 59), grips at (78, 44.5). */
const [A, V, T] = [112, 368, 224];
const AS = 346;

const wiel = (id: string, x: number) =>
  teken(id, (p) => {
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.2832; const b = a + 0.5; for (const s of [1, -1]) p.l(`M${x + Math.cos(b * s) * 8} ${AS + Math.sin(b * s) * 8}L${x + Math.cos(a * s) * 64} ${AS + Math.sin(a * s) * 64}`, '#8d9aa3', 1.5); }
    p.e(x, AS, 65, 65, 'none', { stroke: '#7f8c95', sw: 7 }).e(x, AS, 66, 66, 'none', { stroke: '#e9eef0', sw: 3 });
    p.e(x, AS, 74, 74, 'none', { stroke: '#161c20', sw: 13 }).e(x, AS, 76, 76, 'none', { stroke: '#4b565e', sw: 3, o: 0.9 }).e(x, AS, 69.6, 69.6, 'none', { stroke: '#c9b48c', sw: 1.6, o: 0.8 });
    p.e(x, AS, 10, 10, p.rad(x - 3, AS - 4, 13, 13, [0, '#ffffff'], [0.6, '#a5b1b8'], [1, '#4b565e']));
    p.p(`M${x + 30} ${AS + 55}l8 6 6-6-8-7z`, '#f08a2c');
  });
export const achterwiel = wiel('fiets-achterwiel', A);
export const voorwiel = wiel('fiets-voorwiel', V);

/** A round tube along a line: its dark edge, its colour, the light along its top. */
const buis = (p: Teken, d: string, w: number, [donker, kleur, licht]: readonly string[]) => p.l(d, donker, w).l(d, kleur, w * 0.72, { t: 'translate(-.6 -.9)' }).l(d, licht, w * 0.22, { t: `translate(-1 ${-w * 0.2})` });
const STAAL = ['#4b565e', '#b4c0c7', '#ffffff'] as const;
const ZWART = ['#0d1215', '#2b343a', '#7f8c95'] as const;

const frame = (id: string, lak: readonly [string, string, string]) =>
  teken(id, (p) => {
    // Mudguards, rack, the kick stand
    buis(p, `M${A + 66} ${AS - 50}C${A + 40} ${AS - 92} ${A - 36} ${AS - 96} ${A - 70} ${AS - 46}C${A - 82} ${AS - 26} ${A - 84} ${AS - 6} ${A - 80} ${AS + 16}`, 9, lak);
    buis(p, `M${V + 62} ${AS - 54}C${V + 32} ${AS - 92} ${V - 34} ${AS - 94} ${V - 66} ${AS - 48}C${V - 78} ${AS - 28} ${V - 82} ${AS - 8} ${V - 80} ${AS + 10}`, 9, lak);
    p.p(`M${A - 88} ${AS - 26}h9v18h-9z`, '#d8301f');
    buis(p, `M${A} ${AS}L${A - 40} 252M${A} ${AS}L${A + 26} 250`, 5, ZWART);
    buis(p, 'M58 250H172M58 250V240', 7, ZWART);
    // The frame you step through
    buis(p, `M${A} ${AS}L184 262M${A} ${AS}L${T} 350`, 9, lak);
    buis(p, `M${T} 350L188 236`, 14, lak);
    buis(p, `M332 244C306 296 266 304 202 290`, 12, lak);
    buis(p, `M336 262C310 326 272 342 ${T} 350`, 14, lak);
    buis(p, `M344 276C352 306 356 326 ${V} ${AS}`, 11, lak);
    buis(p, 'M328 224L343 276', 17, lak);
    // Chain case, the far crank
    buis(p, `M${T} 350L206 326M196 326H214`, 7, ZWART);
    p.p(`M${A - 4} ${AS - 15}L${T - 4} 326C${T + 30} 326 ${T + 34} 374 ${T - 2} 376L${A} ${AS + 16}C${A - 18} ${AS + 14} ${A - 20} ${AS - 13} ${A - 4} ${AS - 15}Z`, p.lin(0, 326, 0, 378, [0, '#7f8c95'], [0.3, '#2b343a'], [1, '#0d1215']));
    p.e(T, 350, 11, 11, p.rad(T - 3, 346, 14, 14, [0, '#ffffff'], [1, '#6b7881'])).e(A, AS, 5, 5, '#c3ced4').e(V, AS, 5, 5, '#c3ced4');
    // Saddle on its post
    buis(p, 'M190 242L186 226', 8, STAAL);
    p.p('M152 222C152 210 172 210 190 215C206 219 222 218 226 223C222 230 204 230 196 234C182 242 156 242 152 222Z', p.lin(0, 210, 0, 242, [0, '#a5653c'], [0.5, '#6b3a1c'], [1, '#33190a'])).l('M160 218C172 214 184 218 198 221', '#e0b088', 2.4, { o: 0.8 }).l('M170 240v-4m10 6v-5', '#8d9aa3', 4);
    // Lamp, stem and bar
    p.p('M344 226h12c10 0 14 6 14 13s-4 13-14 13h-12z', p.lin(0, 226, 0, 252, [0, '#8d9aa3'], [1, '#161c20'])).e(368, 239, 5, 11, '#fff3b4', { stroke: '#d99a1c', sw: 1.6 });
    buis(p, 'M328 226L320 184C318 176 328 172 338 174', 8, STAAL);
    buis(p, 'M334 176C346 182 336 190 306 182', 8, STAAL);
    buis(p, 'M322 184L298 178', 11, ZWART);
  });
export const fietsRood = frame('fiets-zij-rood', ['#7a1610', '#cf3527', '#ff9a86']);
export const fietsGroen = frame('fiets-zij-groen', ['#14502b', '#2f9152', '#a8e0bd']);
export const fietsBlauw = frame('fiets-zij-blauw', ['#123f68', '#2f7fc0', '#a9d6f5']);
/** The near crank with its pedal, on the axle at (56, 87.5): on its own, so that it can go round. */
export const crank = teken('fiets-crank', (p) => buis(p, `M${T} 350L244 366`, 9, STAAL));
export const pedaal = teken('fiets-pedaal', (p) => p.p('M230 366h32q4 0 4 4v3q0 4-4 4h-32q-4 0-4-4v-3q0-4 4-4z', '#1c2429'));
