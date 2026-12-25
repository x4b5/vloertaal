import type { JSX } from 'react';
import { appel, peen, tomaat } from './eten';
import { r1, teken, type Pt, type Teken } from './teken';

/** Fruit, vegetables and flowers together, each with its own outline: nothing here is a plain circle. */

const klein = (draw: () => JSX.Element, t: string) => (
  <g transform={t}>
    <g transform="scale(4)">{draw()}</g>
  </g>
);

function banaan(p: Teken, t: string): void {
  p.g(t, () => {
    const d = 'M18 20C22 8 34 4 44 10C46 40 60 78 92 104C124 130 164 140 198 136C208 135 212 144 206 152C176 178 118 176 74 146C34 118 12 70 18 20Z';
    p.v(d, p.lin(150, 40, 70, 160, [0, '#ffe88a'], [0.45, '#f6c934'], [0.8, '#dda11c'], [1, '#a87411']), () => {
      p.p('M28 14C34 58 58 104 96 130C132 154 172 158 208 142C172 152 134 142 102 120C66 94 42 56 36 10Z', '#fff2ac', { o: 0.75 });
      p.l('M24 40C34 86 62 126 100 146C134 162 170 164 200 152', '#b57f16', 2.4, { o: 0.65 });
      p.l('M78 128L88 135M120 152L134 156M52 92L56 100M150 150H158', '#7a4d12', 3, { o: 0.6 });
      p.gloed(204, 146, 18, 16, '#4c3210', 0.85);
    });
    p.p('M16 24C12 8 14 -6 22 -18C28 -22 38 -20 40 -14C38 -2 40 6 46 14C36 10 26 14 16 24Z', p.lin(12, 0, 44, 4, [0, '#b8a53a'], [0.6, '#8b7a24'], [1, '#5d4a16']));
    p.p('M22 -18C28 -23 38 -21 40 -14C34 -11 26 -12 22 -18Z', '#4a3513');
  });
}
function sinaasappel(p: Teken, x: number, y: number, s: number): void {
  p.g(`translate(${x} ${y}) scale(${s})`, () => {
    const d = 'M-4 -78C34 -82 72 -54 79 -14C86 32 58 74 12 80C-34 86 -74 56 -80 12C-86 -34 -52 -74 -4 -78Z';
    p.v(d, p.rad(-26, -30, 118, 118, [0, '#ffc266'], [0.4, '#f98f1d'], [0.78, '#dd6a08'], [1, '#9a3f04']), () => {
      for (let i = 0; i < 74; i++) {
        const [a, q] = [i * 2.4, 9 * Math.sqrt(i)];
        p.e(q * Math.cos(a), q * Math.sin(a), 2, 1.5, i % 3 ? '#b85405' : '#ffd590', { o: 0.4 });
      }
    });
    p.gloed(-32, -40, 20, 13, '#fff6df', 0.7, 'rotate(-35 -32 -40)');
    p.p('M4 -66C10 -72 16 -68 18 -62C26 -62 24 -54 18 -54C16 -46 8 -48 7 -54C-2 -54 -2 -62 4 -66Z', '#55702a').e(11, -59, 3, 2.4, '#2f4113');
  });
}
function druiven(p: Teken, x: number, y: number): void {
  p.g(`translate(${x} ${y})`, () => {
    p.l('M-6 -34C-4 -54 4 -66 16 -76', '#6d5024', 6);
    const plek: Pt[] = [[-32, -16], [0, -24], [30, -14], [-44, 10], [-14, 4], [16, 6], [44, 12], [-28, 30], [2, 32], [32, 34], [-12, 56], [18, 58], [4, 78]];
    plek.forEach(([a, b], i) => {
      const k = i % 3;
      p.g(`translate(${a} ${b}) rotate(${(i * 37) % 50 - 25})`, () => {
        p.p('M0 -20C12 -20 18 -10 17 3C16 15 8 21 0 21C-9 21 -17 14 -17 2C-17 -11 -10 -20 0 -20Z', p.rad(-5, -7, 28, 30, [0, ['#a874b4', '#94609f', '#b382b0'][k]], [0.45, ['#6b2f74', '#5c2768', '#7a3a72'][k]], [1, '#2b0d33']));
        p.gloed(-6, -9, 6, 5, '#ffffff', 0.75).p('M14 8C10 17 0 20 -8 17C2 17 9 13 14 8Z', '#c79ad0', { o: 0.4 });
      });
    });
  });
}
export const fruit = teken('fruitschaal', (p) => {
  p.grond(240, 430, 176, 26);
  // The inside of the bowl; the fruit lies in it, piled up, its lower half behind the front of the bowl
  p.e(240, 262, 208, 42, p.lin(0, 220, 0, 304, [0, '#7f97a4'], [1, '#aebfc8']));
  p.in('M0 0H480V262H448C420 294 340 308 240 308C140 308 60 294 32 262H0Z', () => {
    p.los(klein(appel, 'translate(238 86) scale(.44)'));
    sinaasappel(p, 262, 178, 0.84);
    banaan(p, 'translate(40 128) rotate(8) scale(.98)');
    p.gloed(230, 268, 170, 40, '#1a1208', 0.5);
    sinaasappel(p, 112, 246, 0.8);
    p.gloed(172, 262, 30, 50, '#1a1208', 0.5);
    p.los(klein(appel, 'translate(120 134) scale(.46)'));
    p.gloed(296, 266, 26, 46, '#1a1208', 0.5);
    sinaasappel(p, 398, 262, 0.62);
    druiven(p, 336, 222);
    p.gloed(240, 306, 210, 18, '#0e1a22', 0.6);
  });
  const kom = 'M32 262C60 294 140 308 240 308C340 308 420 294 448 262C446 336 394 392 312 408L306 424C300 434 180 434 174 424L168 408C86 392 34 336 32 262Z';
  p.v(kom, p.lin(32, 0, 448, 0, [0, '#dfeaf0'], [0.2, '#ffffff'], [0.55, '#e4edf1'], [0.85, '#a9bcc6'], [1, '#c5d3da']), () => {
    p.l('M34 284C70 318 150 332 240 332C330 332 410 318 446 284', '#2f6ea6', 9).l('M38 302C76 334 152 348 240 348C328 348 404 334 442 302', '#2f6ea6', 3);
    p.p('M150 404C200 416 280 416 330 404V440H150Z', '#6f8794', { o: 0.45 });
    p.gloed(118, 340, 20, 52, '#ffffff', 0.9, 'rotate(-28 118 340)').gloed(400, 350, 50, 80, '#4c6674', 0.35);
  });
  p.l('M32 262C60 294 140 308 240 308C340 308 420 294 448 262', '#ffffff', 5);
});

/** The same scatter every time. */
const toeval = (z: number) => () => {
  z = (z * 16807) % 2147483647;
  return z / 2147483647;
};
const stip = (x: number, y: number, r: number): string => `M${r1(x - r)} ${r1(y)}a${r1(r)} ${r1(r * 0.9)} 0 1 0 ${r1(2 * r)} 0a${r1(r)} ${r1(r * 0.9)} 0 1 0 ${r1(-2 * r)} 0Z`;
function broccoli(p: Teken): void {
  const k = toeval(77);
  // The stalk: cut off below, side shoots that fork into the florets
  p.p('M106 382C112 344 112 318 100 292C86 270 62 252 46 226L74 214C92 234 108 246 120 250C118 232 112 214 108 198L172 196C168 216 166 236 166 252C182 244 198 230 212 212L238 226C222 252 196 270 184 292C174 318 174 348 180 380C166 392 120 394 106 382Z', p.lin(90, 0, 200, 0, [0, '#c4d78f'], [0.4, '#a3bf68'], [0.8, '#78984a'], [1, '#56763a']));
  p.l('M122 372C126 336 126 312 114 286M144 376C144 336 142 300 140 262M164 366C160 330 164 306 174 286M118 270C104 258 88 246 74 232M168 268C184 256 200 244 214 230', '#6d8c40', 3.4, { o: 0.5 });
  p.p('M106 382C112 372 172 370 180 380C172 393 116 394 106 382Z', '#dbe6b8').p('M122 382C130 377 156 376 164 381C156 387 132 388 122 382Z', '#c0d295');
  p.gloed(142, 236, 84, 30, '#14280f', 0.75);
  // The florets: uneven heads of tight buds, no two the same; the back ones first
  const roos: [number, number, number, number][] = [[92, 96, 46, 40], [186, 92, 50, 40], [140, 78, 52, 42], [42, 144, 38, 36], [240, 146, 38, 38], [66, 190, 44, 34], [220, 194, 44, 34], [112, 146, 54, 46], [180, 150, 52, 46], [146, 200, 56, 38]];
  for (const [cx, cy, rx, ry] of roos) {
    const punten: Pt[] = [];
    const n = 15;
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * Math.PI) / n;
      const q = 0.84 + k() * 0.3;
      // Rounder on top, flatter where the shoots come in
      punten.push([cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q * (Math.sin(a) > 0 ? 0.8 : 1.08)]);
    }
    const mid = (i: number): Pt => [(punten[i % n][0] + punten[(i + 1) % n][0]) / 2, (punten[i % n][1] + punten[(i + 1) % n][1]) / 2];
    const om = `M${mid(n - 1).map(r1).join(' ')}${punten.map((q, i) => `Q${q.map(r1).join(' ')} ${mid(i).map(r1).join(' ')}`).join('')}Z`;
    p.p(om, p.lin(cx - rx * 0.4, cy - ry, cx + rx * 0.5, cy + ry, [0, '#5f8f3c'], [0.4, '#3a6c2f'], [1, '#15351a']));
    // Little knots of buds: dark between them, light where the sun comes, some at the very edge
    const laag: string[] = ['', '', '', ''];
    for (let i = 0; i < 120; i++) {
      const [a, q] = [k() * 2 * Math.PI, Math.sqrt(k()) * 0.98];
      const [x, y] = [cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q * (Math.sin(a) > 0 ? 0.8 : 1.08)];
      const licht = -(Math.cos(a) * 0.5 + Math.sin(a) * 0.9) * q + (k() - 0.5) * 0.7;
      const r = 2 + k() * 3;
      laag[licht > 0.45 ? 2 : licht > -0.15 ? 1 : 0] += stip(x, y, r);
      if (licht > 0.2) laag[3] += stip(x - r * 0.3, y - r * 0.4, r * 0.4);
    }
    ['#1b4320', '#47793a', '#76a24b', '#b4cd78'].forEach((c, i) => p.p(laag[i], c, { o: [0.75, 0.85, 0.8, 0.75][i] }));
  }
}
function paprika(p: Teken, x: number, y: number, s: number): void {
  p.g(`translate(${x} ${y}) scale(${s})`, () => {
    const d = 'M0 -70C-22 -88 -66 -82 -82 -48C-98 -8 -84 58 -58 86C-44 100 -26 98 -16 90C-6 100 14 102 26 90C40 98 62 92 72 72C92 34 98 -22 80 -54C62 -84 24 -86 0 -70Z';
    p.v(d, p.rad(-30, -30, 140, 150, [0, '#ffd84f'], [0.4, '#f4b617'], [0.78, '#d18a08'], [1, '#8f5604']), () => {
      p.l('M-14 -66C-44 -30 -40 50 -16 92M16 -68C48 -28 48 50 26 92', '#a96a05', 9, { o: 0.35 }).l('M-8 -66C-34 -30 -32 46 -12 86M22 -66C56 -28 54 46 32 88', '#ffe98f', 5, { o: 0.4 });
      p.gloed(0, -66, 48, 20, '#7a5a08', 0.65);
    });
    p.p('M-62 -44C-50 -62 -40 -60 -44 -46C-58 -18 -60 14 -56 40C-72 14 -74 -22 -62 -44Z', '#fffbe6', { o: 0.75 });
    p.p('M46 -48C56 -52 64 -40 66 -22C58 -30 50 -38 46 -48Z', '#fffbe6', { o: 0.5 });
    p.p('M-24 -68C-14 -80 -8 -78 -6 -84C-6 -104 -14 -112 -22 -118C-14 -128 0 -128 6 -122C12 -108 12 -94 14 -82C24 -78 28 -72 26 -64C14 -70 8 -58 0 -62C-8 -56 -14 -68 -24 -68Z', p.lin(-20, 0, 24, 0, [0, '#8cbb4a'], [0.5, '#4f8a2e'], [1, '#28521a']));
    p.p('M-22 -118C-14 -128 0 -128 6 -122C-2 -114 -12 -113 -22 -118Z', '#c5d98f');
  });
}
export const groente = teken('groentemix', (p) => {
  p.grond(240, 404, 220, 26);
  p.g('translate(22 -8)', () => broccoli(p));
  p.los(klein(peen, 'translate(200 6) rotate(16 240 240) scale(.8)'));
  p.los(klein(tomaat, 'translate(154 246) scale(.42)'));
  paprika(p, 356, 336, 0.82);
});

export const bloem = teken('bloem', (p) => {
  // A tulip, as from the market: a cup of six petals, a soft stem, long folded leaves
  p.p('M232 226C240 300 242 380 230 468H252C262 384 262 300 252 226Z', p.lin(230, 0, 262, 0, [0, '#a9cc6b'], [0.45, '#6a9c3c'], [1, '#33601f']));
  const blad = (d: string, nerf: string, f: string) => p.v(d, f, () => p.l(nerf, '#d6e9a8', 3, { o: 0.55 }).l(nerf, '#285a24', 2.4, { o: 0.3, t: 'translate(9 2)' }).l(nerf, '#d6e9a8', 1.8, { o: 0.4, t: 'translate(-9 4)' }));
  blad('M238 468C190 440 140 370 128 290C122 256 112 238 100 226C150 236 190 290 212 350C226 390 240 430 246 468Z', 'M238 462C200 410 160 330 112 238', p.lin(110, 260, 230, 420, [0, '#8fbf62'], [0.5, '#4f8a3c'], [1, '#24532a']));
  blad('M240 468C256 400 290 320 340 274C366 250 384 240 398 238C378 270 372 310 354 352C330 408 290 448 254 468Z', 'M246 462C280 390 330 300 390 244', p.lin(270, 280, 340, 430, [0, '#a5cf70'], [0.5, '#5b9a42'], [1, '#2a5c2b']));
  p.p('M398 238C378 270 372 310 354 352C364 316 366 276 398 238Z', '#cfe59a', { o: 0.7 });
  const blaadje = (d: string, f: string, nerven: string, o = 0.35) => p.v(d, f, () => p.l(nerven, '#8f1023', 2.4, { o }).l(nerven, '#ffb49a', 1.6, { o, t: 'translate(-5 0)' }));
  blaadje('M196 60C214 34 236 24 244 18C258 34 284 46 292 76L280 200H204Z', p.lin(0, 20, 0, 200, [0, '#c22a35'], [1, '#6d0c1c']), 'M244 24V200M222 50L226 200M266 50L262 200');
  blaadje('M150 92C140 64 146 44 152 32C182 46 214 76 226 116C234 160 236 200 238 234C186 232 150 200 146 152C145 130 154 112 150 92Z', p.lin(146, 60, 236, 210, [0, '#ff7a5c'], [0.45, '#e23a3c'], [1, '#9c1428']), 'M156 44C176 100 204 170 230 230M152 100C164 150 190 200 222 230M176 60C200 110 220 170 234 228');
  blaadje('M340 88C352 62 346 42 342 28C308 44 278 74 264 114C254 158 250 200 248 234C302 234 340 200 344 150C345 128 336 110 340 88Z', p.lin(262, 60, 344, 210, [0, '#f0544a'], [0.5, '#c92734'], [1, '#7b0d20']), 'M336 42C312 100 284 170 256 230M340 104C324 154 300 200 262 230M314 60C288 110 264 170 252 228');
  blaadje('M242 70C276 92 300 130 298 170C296 212 274 238 244 240C212 238 190 212 188 172C186 132 210 92 242 70Z', p.rad(222, 130, 100, 130, [0, '#ff9674'], [0.4, '#ee4a44'], [0.85, '#c0202f'], [1, '#8d1024']), 'M242 80C244 130 244 190 244 238M242 84C216 130 212 190 234 236M242 84C270 130 274 190 252 236M240 90C200 134 194 180 218 226M244 90C284 134 290 180 266 226', 0.28);
  p.p('M242 70C210 92 186 132 188 172C196 134 216 100 242 76C270 100 290 134 298 170C300 130 276 92 242 70Z', '#ffd2b8', { o: 0.75 });
  p.gloed(214, 138, 14, 40, '#ffffff', 0.4, 'rotate(18 214 138)').gloed(244, 236, 46, 16, '#cfe07a', 0.6);
});
