import { AMINA, Vat } from '../vak/delen';
import { Film } from '../film';
import { drinkglas } from './glazen';
import { Move, r1 } from '../kit';
import { bovenop, kijk, voor, zij } from './ruimte';
import { blok, rond, teken, tint, type Plane, type Teken } from './teken';

/** Things of every day that were still built of circles and bars, with the outline of the real thing (docs/tekenstijl.md, "Geen standaardvormen"). */

const staal = (p: Teken, x1: number, y1: number, x2: number, y2: number): string => p.lin(x1, y1, x2, y2, [0, '#f3f6f7'], [0.22, '#b9c3c9'], [0.45, '#8a969e'], [0.62, '#dbe1e4'], [0.8, '#7b8790'], [1, '#48535b']);
const hout = (p: Teken, x1: number, y1: number, x2: number, y2: number): string => p.lin(x1, y1, x2, y2, [0, '#c98f55'], [0.25, '#efc48e'], [0.55, '#c78a4e'], [1, '#7c4a20']);

const hamerGrond = teken('klauwhamergrond', (p) => { p.grond(238, 424, 200, 20, 0.26); });
export const hamerZelf = teken('klauwhamer', (p) => {
  p.g('rotate(52 240 240)', () => {
    // The hickory handle: thin at its neck, full in the grip, a knob at the end
    const steel = 'M221 120H259C257 170 254 206 256 244C259 290 270 330 270 384C270 420 266 446 258 456C250 462 230 462 222 456C214 446 210 420 210 384C210 330 221 290 224 244C226 206 223 170 221 120Z';
    p.v(steel, hout(p, 210, 0, 270, 0), () => {
      p.l('M232 130C236 200 230 260 226 330C224 380 226 420 230 456M246 130C246 220 250 270 254 340C256 390 252 430 248 458M239 150C240 240 238 330 240 450', '#6d3d17', 2.2, { o: 0.4 });
      p.gloed(228, 380, 12, 70, '#fff1d6', 0.6).gloed(240, 128, 40, 26, '#3c1f08', 0.55);
    });
    // The head: the face and its neck on the left, the split claw that bends down on the right
    p.p('M204 74C226 66 256 66 280 72C322 78 356 96 380 134C384 142 378 146 370 140C344 120 316 116 284 120C276 128 266 134 254 134H226C214 134 206 128 200 120L176 118C166 124 158 126 146 128C138 128 134 124 134 116V72C134 64 138 60 146 60C158 62 166 66 176 72Z', p.lin(230, 60, 236, 140, [0, '#a9b5bc'], [0.18, '#eef2f4'], [0.4, '#8d99a1'], [0.75, '#4e5a63'], [1, '#2a333a']));
    p.p('M288 78C326 86 354 104 374 132C348 112 320 104 288 102Z', '#2a333a', { o: 0.45 }).l('M290 90C324 92 352 108 372 132', '#dfe5e8', 2.4, { o: 0.7 });
    p.p('M146 60C140 60 134 64 134 72V116C134 124 138 128 146 128C150 110 150 80 146 60Z', p.lin(134, 60, 150, 128, [0, '#ffffff'], [0.5, '#aeb9bf'], [1, '#5c6870']));
    p.l('M176 72C170 88 170 102 176 118M206 74C202 90 202 104 206 124', '#2f3941', 3, { o: 0.5 });
    p.p('M226 66H254L252 74H228Z', '#8a5526').l('M240 66V74', '#e9eef0', 4);
  });
});

/** It strikes about its grip. */
export const hamer = () => <>{hamerGrond()}<Move kind="turn" turn={35} at={[18, 93]}>{hamerZelf()}</Move></>;

export const oorkap = teken('oorkappen', (p) => {
  p.grond(240, 436, 170, 18, 0.24);
  // The band: a padded strap that is seen a little from below, the steel wires in the forks
  p.l('M112 262C96 96 170 40 240 40C310 40 384 96 368 262', '#0f1417', 34).l('M112 258C98 104 172 46 240 46C308 46 382 104 368 258', p.lin(110, 40, 370, 200, [0, '#7b8790'], [0.4, '#39444c'], [1, '#1c2429']), 24);
  p.p('M160 88C196 50 284 50 320 88C324 96 320 106 312 104C274 78 206 78 168 104C160 106 156 96 160 88Z', p.lin(160, 56, 320, 104, [0, '#5d6972'], [0.5, '#2b353c'], [1, '#12181c'])).l('M176 82C210 62 268 62 300 80', '#a6b1b8', 3.4, { o: 0.6 });
  for (const m of [1, -1]) {
    p.g(m === 1 ? undefined : 'translate(480 0) scale(-1 1)', () => {
      p.l('M110 214L104 262M124 214L128 262', staal(p, 100, 0, 130, 0), 6);
      // The soft ring against the head, the cup with its ridges
      p.p('M140 246C160 244 172 262 174 300C178 350 170 402 146 414C134 418 124 412 122 402L120 262C122 252 130 246 140 246Z', p.lin(122, 250, 176, 410, [0, '#59646c'], [0.4, '#2d373e'], [1, '#101619'])).l('M150 256C164 290 164 370 150 404', '#87939b', 3, { o: 0.45 });
      const kap = 'M104 240C124 236 138 250 142 282C148 330 144 384 132 408C122 424 100 426 84 412C58 388 50 340 58 298C64 264 82 244 104 240Z';
      p.v(kap, p.lin(54, 240, 146, 420, m === 1 ? [0, '#ffb873'] : [0, '#ff9d4a'], [0.35, '#f2781c'], [0.75, '#c95a0c'], [1, '#8a3802']), () => {
        p.gloed(m === 1 ? 84 : 116, 282, 26, 40, '#fff0dc', 0.75).gloed(110, 414, 60, 34, '#5a2100', 0.6);
        p.l('M76 330C96 340 118 340 138 332M74 352C94 362 118 362 138 354M78 374C96 382 116 382 134 376', '#7c3304', 5, { o: 0.55 }).l('M76 334C96 344 118 344 138 336M74 356C94 366 118 366 138 358', '#ffcf9c', 2.4, { o: 0.6 });
      });
      p.p('M94 252C104 246 124 248 130 258L126 276C116 270 104 270 98 276Z', '#1d252a').e(112, 262, 6, 6, '#aeb9bf');
    });
  }
});

/** A glass bell of a lamp with its screw cap. */
export const gloeilamp = teken('gloeilamp', (p) => {
  p.gloed(240, 200, 236, 220, '#ffd75e', 0.55);
  for (const [a, b] of [['M240 40V12', 0], ['M116 94L94 72', 0], ['M364 94L386 72', 0], ['M66 210H34', 0], ['M414 210H446', 0]] as const) p.l(a, '#eeb52c', 14, { o: 1 - b });
  const glas = 'M240 62C318 62 372 118 372 190C372 236 348 262 328 290C312 312 304 330 302 352H178C176 330 168 312 152 290C132 262 108 236 108 190C108 118 162 62 240 62Z';
  p.v(glas, p.rad(236, 200, 150, 170, [0, '#fffdf0'], [0.35, '#ffeeaa'], [0.75, '#fdd35a'], [1, '#e8a81f']), () => {
    // The glass stem and the filament in it
    p.p('M222 352L228 262C230 252 250 252 252 262L258 352Z', '#ffffff', { o: 0.5 }).l('M230 268C214 240 204 214 196 190M250 268C266 240 276 214 284 190', '#8c6a28', 3.6);
    p.l('M196 190C202 178 208 200 214 188S226 200 232 188S244 200 250 188S262 200 268 188S280 198 284 190', '#fff', 12, { o: 0.8 }).l('M196 190C202 178 208 200 214 188S226 200 232 188S244 200 250 188S262 200 268 188S280 198 284 190', '#ff9c1a', 4.4);
    p.l('M136 200C134 148 166 106 212 92', '#ffffff', 16, { o: 0.85 }).gloed(340, 250, 40, 90, '#c17f0a', 0.4);
  });
  p.p(glas, 'none', { stroke: '#c98f1c', sw: 3, o: 0.55 });
  // The brass cap with its thread and the contact below
  p.p('M176 348H304L302 366C302 372 178 372 178 366Z', staal(p, 176, 0, 304, 0));
  for (let i = 0; i < 4; i++) p.p(`M${180 + i * 2} ${368 + i * 17}C216 ${374 + i * 17} 262 ${370 + i * 17} ${300 - i * 2} ${362 + i * 17}C${306 - i * 2} ${364 + i * 17} ${304 - i * 2} ${378 + i * 17} ${298 - i * 2} ${380 + i * 17}C262 ${388 + i * 17} 216 ${392 + i * 17} ${182 + i * 2} ${386 + i * 17}C${176 + i * 2} ${382 + i * 17} ${176 + i * 2} ${372 + i * 17} ${180 + i * 2} ${368 + i * 17}Z`, staal(p, 180, 0, 302, 0));
  p.p('M194 436H284L268 456H212Z', '#20282d').p('M218 454H262C260 466 220 466 218 454Z', '#c9a23a');
});

export const batterij = teken('batterij', (p) => {
  p.grond(232, 404, 200, 22, 0.32);
  p.g('rotate(-27 240 250)', () => {
    const lijf = 'M52 184H392C402 204 402 296 392 316H52C38 296 38 204 52 184Z';
    p.v(lijf, p.lin(0, 184, 0, 316, [0, '#38434b'], [0.16, '#8d9aa3'], [0.34, '#3c474f'], [0.75, '#191f24'], [1, '#2f3940']), () => {
      p.p('M300 180H410V320H300C312 296 312 204 300 180Z', p.lin(0, 184, 0, 316, [0, '#a8690f'], [0.18, '#ffe3a0'], [0.4, '#eda92a'], [0.8, '#9a5c08'], [1, '#c98b1e']));
      p.l('M300 180C312 204 312 296 300 320', '#f8e2a8', 3, { o: 0.8 });
      p.p('M196 196L144 258H178L160 304L228 238H190L212 196Z', '#f2b32a').text(262, 266, 44, '+', '#dfe6e9');
    });
    // The rolled steel edge and the raised contact
    p.p('M392 184C402 204 402 296 392 316C404 314 410 290 410 250C410 210 404 186 392 184Z', staal(p, 0, 184, 0, 316));
    p.p('M408 226H424C432 230 432 270 424 274H408C412 260 412 240 408 226Z', staal(p, 0, 226, 0, 274));
    p.p('M52 184C38 204 38 296 52 316C60 296 60 204 52 184Z', staal(p, 0, 184, 0, 316));
  });
});

/** A gear from the front, turned a little: teeth with flanks, a web with holes, a hub with a keyway. `mist`: the tooth that is broken off. */
export function tandwiel(p: Teken, cx: number, cy: number, s: number, n: number, draai = 0, mist = -1): void {
  const omtrek = (dx: number, dy: number, groei = 0) => {
    let d = '';
    const stap = (2 * Math.PI) / n;
    for (let i = 0; i < n; i++) {
      const a = draai + i * stap;
      const top = i === mist ? 0.83 : 1;
      for (const [t, r] of [[-0.31, 0.8], [-0.24, 0.84], [-0.15, 0.985 * top], [-0.11, top], [0.11, top], [0.15, 0.985 * top], [0.24, 0.84], [0.31, 0.8]] as const) {
        const q = a + t * stap;
        d += `${d ? 'L' : 'M'}${(cx + dx + Math.cos(q) * (r * s + groei)).toFixed(1)} ${(cy + dy + Math.sin(q) * (r * s + groei)).toFixed(1)}`;
      }
    }
    return `${d}Z`;
  };
  const dik = s * 0.2;
  for (let i = 8; i > 0; i--) p.p(omtrek((dik * i) / 8, (dik * i) / 22), i % 8 === 0 ? '#242c32' : tint('#5c6870', -0.14 - i * 0.045));
  p.p(omtrek(0, 0), p.lin(cx - s, cy - s, cx + s, cy + s, [0, '#e9eef0'], [0.3, '#a9b4bb'], [0.48, '#d4dbdf'], [0.62, '#8f9ba3'], [1, '#56626a']));
  p.e(cx, cy, s * 0.68, s * 0.68, p.lin(cx - s * 0.6, cy - s * 0.6, cx + s * 0.6, cy + s * 0.6, [0, '#4a555d'], [0.5, '#7d8991'], [1, '#c4cdd2'])).e(cx + s * 0.03, cy + s * 0.02, s * 0.64, s * 0.64, p.lin(cx - s * 0.6, cy - s * 0.6, cx + s * 0.6, cy + s * 0.6, [0, '#8a969e'], [0.5, '#aab5bc'], [1, '#7a868e']));
  for (let i = 0; i < 5; i++) {
    const a = draai + ((i + 0.3) * 2 * Math.PI) / 5;
    const [x, y] = [cx + Math.cos(a) * s * 0.46, cy + Math.sin(a) * s * 0.46];
    p.e(x, y, s * 0.115, s * 0.115, '#2b343a').e(x + s * 0.025, y + s * 0.015, s * 0.09, s * 0.1, '#525e66');
  }
  p.e(cx, cy, s * 0.29, s * 0.29, p.lin(cx - s * 0.3, cy - s * 0.3, cx + s * 0.3, cy + s * 0.3, [0, '#f6f8f9'], [0.45, '#a5b0b7'], [1, '#4d5961']));
  const g = s * 0.165;
  p.p(`M${cx - g * 0.3} ${cy - g * 1.35}H${cx + g * 0.3}V${cy - g}C${cx + g * 0.9} ${cy - g * 0.8} ${cx + g} ${cy - g * 0.3} ${cx + g} ${cy}C${cx + g} ${cy + g * 0.6} ${cx + g * 0.6} ${cy + g} ${cx} ${cy + g}C${cx - g * 0.6} ${cy + g} ${cx - g} ${cy + g * 0.6} ${cx - g} ${cy}C${cx - g} ${cy - g * 0.3} ${cx - g * 0.9} ${cy - g * 0.8} ${cx - g * 0.3} ${cy - g}Z`, p.lin(cx - g, cy - g, cx + g, cy + g, [0, '#151b1f'], [0.7, '#3a454d'], [1, '#7b8790']));
}
export const onderdeel = teken('tandwiel', (p) => {
  p.grond(262, 438, 170, 20);
  tandwiel(p, 224, 232, 194, 16, 0.06);
});
const tandjeWiel = teken('tandje', (p) => {
  tandwiel(p, 372, 134, 86, 11, 0.2);
  tandwiel(p, 196, 282, 166, 16, -1.98, 0);
});
const losTandje = teken('tandjelos', (p) => {
  // The new tooth, on its way to the gap
  p.g('translate(104 60) rotate(-24)', () => p.p('M-19 34L-12 -20Q0 -28 12 -20L19 34Z', p.lin(-18, -20, 18, 34, [0, '#ffc27a'], [0.5, '#f07a1c'], [1, '#a84a06'])).p('M12 -20L20 -14L27 36L19 34Z', '#8c3d05'));
  p.l('M52 70L64 96M158 24L166 52', '#f2781c', 10);
});
/** The wheels turn tooth on tooth, a little, while the new tooth comes down to the gap. */
export const tandje = () => <>{tandjeWiel()}<Film ms={2600} draw={(t) => { const u = t >= 1 ? 1 : Math.min(1, t / 0.8) ** 2 * (3 - 2 * Math.min(1, t / 0.8)); return <g transform={`translate(${(-(1 - u) * 14).toFixed(1)} ${(-(1 - u) * 16).toFixed(1)})`} opacity={Math.min(1, t * 6 + 0.2).toFixed(2)}>{losTandje()}</g>; }} /></>;

const wekkerkast = teken('wekker', (p) => {
  // Feet, the two bells and the hammer between them
  p.l('M150 392L118 440M330 392L362 440', '#5c1510', 26).l('M150 390L119 437M330 390L361 437', '#c2382c', 17);
  p.l('M240 116V66', '#3f4a52', 11).p('M218 48C218 38 262 38 262 48V68C262 78 218 78 218 68Z', staal(p, 218, 0, 262, 0));
  for (const m of [1, -1]) p.g(m === 1 ? undefined : 'translate(480 0) scale(-1 1)', () => p.g('rotate(-32 146 112)', () => {
    p.p('M146 142V170', 'none').l('M146 140V176', '#4a555d', 12);
    p.p('M78 138C78 84 106 56 146 56C186 56 214 84 214 138C200 146 92 146 78 138Z', staal(p, 78, 60, 214, 146)).p('M78 138C92 146 200 146 214 138L212 146C196 156 96 156 80 146Z', '#3b464e').l('M96 118C100 92 116 74 138 68', '#ffffff', 9, { o: 0.9 }).e(146, 55, 9, 7, '#6b767e');
  }));
  p.l('M196 106C204 70 276 70 284 106', '#59646c', 9);
  // The case with its rolled rim, the dial, the hands
  p.e(246, 288, 154, 154, '#7c1b14').e(240, 284, 154, 154, p.lin(120, 160, 360, 420, [0, '#ff8a78'], [0.3, '#d6453a'], [0.7, '#a92b21'], [1, '#6d150f']));
  p.e(240, 284, 130, 130, p.lin(150, 180, 330, 390, [0, '#6d150f'], [0.5, '#a92b21'], [1, '#f29183'])).e(240, 284, 122, 122, p.rad(220, 256, 150, 150, [0, '#fffef8'], [0.7, '#f3efe2'], [1, '#d8d2c0']));
  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI) / 30;
    const lang = i % 5 === 0;
    const [r0, r1] = [lang ? 98 : 108, 114];
    p.l(`M${(240 + Math.cos(a) * r0).toFixed(1)} ${(284 + Math.sin(a) * r0).toFixed(1)}L${(240 + Math.cos(a) * r1).toFixed(1)} ${(284 + Math.sin(a) * r1).toFixed(1)}`, '#2f2a28', lang ? 5 : 1.8);
  }
  for (const [s, x, y] of [['12', 240, 216], ['3', 316, 296], ['6', 240, 372], ['9', 164, 296]] as const) p.text(x, y, 34, s, '#2f2a28');
  p.p('M234 290L200 352L206 356L244 294ZM235 286L237 190H243L246 286Z', '#1c2226').e(240, 284, 10, 10, '#1c2226').e(238, 282, 4, 4, '#cfd6da');
  p.p('M140 246C152 206 186 178 224 172C190 196 166 230 158 274C146 270 138 258 140 246Z', '#ffffff', { o: 0.5 });
});
const wekkerschaduw = teken('wekkerschaduw', (p) => {
  p.grond(240, 446, 150, 16);
});
const wekkergeluid = teken('wekkergeluid', (p) => {
  p.l('M54 74C40 92 32 112 30 134M20 58C4 82 -2 106 0 132', '#d6453a', 11, { t: 'translate(10 0)' }).l('M54 74C40 92 32 112 30 134M20 58C4 82 -2 106 0 132', '#d6453a', 11, { t: 'translate(470 0) scale(-1 1)' });
});
/** It rings twice: it trembles on its feet. */
export const wekker = () => (
  <>
    {wekkerschaduw()}
    <Film ms={3400} draw={(t) => {
      const belt = (t > 0.08 && t < 0.44) || (t > 0.6 && t < 0.94);
      const tril = belt ? Math.sin(t * 160) : 0;
      return <><g transform={`translate(0 ${r1(-0.500 * Math.abs(tril))}) rotate(${r1(1.700 * tril)} 60 110)`}>{wekkerkast()}</g>{(belt || t >= 0.94) && <g transform={`translate(${r1(tril * 0.700)} 0)`}>{wekkergeluid()}</g>}</>;
    }} />
  </>
);

/** The cutlery: a fork, a knife and a spoon of one steel. */
export const bestek = teken('bestek', (p) => {
  const s = (x: number) => staal(p, x - 30, 60, x + 34, 420);
  p.p('M108 440C96 440 90 430 92 412L100 262C100 236 74 226 70 188L66 60C66 52 76 52 78 60L84 160C86 166 92 166 92 160L92 56C93 48 103 48 104 56L106 160C107 166 113 166 114 160L118 56C119 48 129 48 129 56L128 160C129 166 135 166 136 160L144 60C146 52 156 52 155 60L150 188C146 226 120 236 120 262L128 412C130 430 120 440 108 440Z', s(108));
  p.l('M84 196C92 212 100 218 110 220M106 268L100 414', '#ffffff', 3.4, { o: 0.8 }).l('M118 268L124 414', '#3f4a52', 2.6, { o: 0.4 });
  p.p('M236 440C224 440 218 430 220 412L226 262H214C210 250 208 230 208 200C208 130 222 70 252 44C258 40 262 46 262 54V262H248L254 412C256 430 248 440 236 440Z', s(236));
  p.p('M208 200C208 130 222 70 252 44C240 84 230 140 230 262H214C210 250 208 230 208 200Z', '#ffffff', { o: 0.55 }).l('M226 262H262', '#59646c', 3, { o: 0.6 }).l('M232 272L227 414', '#ffffff', 3.4, { o: 0.8 });
  p.p('M374 440C362 440 356 430 358 412L366 250C364 226 326 206 324 142C322 86 344 46 374 46C404 46 426 86 424 142C422 206 384 226 382 250L390 412C392 430 386 440 374 440Z', s(374));
  p.p('M374 60C396 60 412 94 410 140C408 184 392 206 374 206C356 206 340 184 338 140C336 94 352 60 374 60Z', p.lin(338, 60, 410, 206, [0, '#5b6770'], [0.4, '#aeb9bf'], [0.7, '#f1f4f5'], [1, '#a5b0b7'])).l('M350 120C350 96 358 80 370 74', '#39444b', 5, { o: 0.4 }).l('M372 256L366 414', '#ffffff', 3.4, { o: 0.8 });
});

export const glas = teken('drinkglas', (p) => drinkglas(p, 0));
export const water = teken('glaswater', (p) => drinkglas(p, 0.74));

/** A suitcase of leather, built in space (the owner, 25 December 2026: "koffer is nog plat", "die hengsels klopt niet"): its near side, its end and its top in view, the straps and the seam run round all of them, the handle stands on the middle of the top. */
export const koffer = teken('reiskoffer', (p) => {
  const [L, B, H] = [330, 118, 228];
  const r = kijk(L, B, H, { hoek: 33, neer: 25, ver: 1300 }, [26, 454, 432]);
  const [Z, V, T] = [zij(r, H), voor(r, H, L), bovenop(r, H)];
  p.op(bovenop(r, 0), () => p.gloed(L / 2 + 10, B / 2 + 6, L * 0.66, B * 0.95, '#1a120c', 0.75));
  // The body under the faces, so that its edges are round and nothing shows between them
  const hoek = (x: number, y: number, z: number) => r(x, y, z).map((v) => v.toFixed(1)).join(' ');
  p.p(`M${hoek(6, 0, 4)}L${hoek(L - 4, 0, 2)}L${hoek(L, B - 6, 2)}L${hoek(L, B, H - 8)}L${hoek(L - 6, B, H)}L${hoek(6, B, H)}L${hoek(0, B - 6, H)}L${hoek(0, 0, H - 8)}L${hoek(0, 0, 10)}Z`, '#6d2f12');
  const vlak = (m: Plane, w: number, h: number, vul: string, draw: () => void) => p.op(m, () => p.v(blok(1.5, 1.5, w - 3, h - 3, 12), vul, draw));
  const naad = (w: number, h: number, o: number) => p.l(blok(11, 11, w - 22, h - 22, 7), '#f3cfae', 2, { dash: '7 5', cap: 'butt', o });
  const riem = (x: number, h: number, licht: number) => p.p(`M${x} -2H${x + 34}V${h + 2}H${x}Z`, p.lin(x, 0, x + 34, 0, [0, tint('#6b3819', licht)], [0.25, tint('#8d5128', licht)], [1, tint('#4a230d', licht)])).l(`M${x + 5} -2V${h + 2}M${x + 29} -2V${h + 2}`, '#e9bb92', 1.6, { dash: '6 5', cap: 'butt', o: 0.6 });
  const beslag = (x: number, y: number, sx: number, sy: number, donker: number) => p.p('M0 34V14C0 5 5 0 14 0H34C35 7 32 12 26 14C18 17 16 20 14 27C12 32 7 35 0 34Z', p.lin(x, y, x + sx * 34, y + sy * 34, [0, tint('#ffedb8', -donker)], [0.5, tint('#cfa53a', -donker)], [1, tint('#83611a', -donker)]), { t: `translate(${x} ${y}) scale(${sx} ${sy})` });
  const hoeken = (w: number, h: number, donker: number) => { beslag(1, 1, 1, 1, donker); beslag(w - 1, 1, -1, 1, donker); beslag(1, h - 1, 1, -1, donker); beslag(w - 1, h - 1, -1, -1, donker); };

  // The end, in the shade
  vlak(V, B, H, p.lin(0, 0, B, H, [0, '#9c4f27'], [0.5, '#7d3917'], [1, '#54230b']), () => {
    p.p(`M0 78H${B}V84H0Z`, '#35150a', { o: 0.75 }).p(`M0 84H${B}V87H0Z`, '#c98459', { o: 0.5 });
    naad(B, H, 0.4);
    hoeken(B, H, 0.16);
    p.gloed(B, H, B, 70, '#1d0a02', 0.5);
  });
  // The top, in the light: the straps come over it
  vlak(T, L, B, p.lin(0, 0, L, B, [0, '#e7a478'], [0.6, '#cf7f50'], [1, '#b4683b']), () => {
    naad(L, B, 0.75);
    riem(64, B, 0.12);
    riem(232, B, 0.12);
    hoeken(L, B, 0);
  });
  // The near side
  vlak(Z, L, H, p.lin(0, 0, L, H, [0, '#d0804f'], [0.4, '#b56234'], [0.8, '#91451d'], [1, '#7a3613']), () => {
    p.gloed(80, 44, 110, 60, '#ffe2c8', 0.4).gloed(L / 2, H + 4, L * 0.6, 44, '#3a1506', 0.55);
    naad(L, H, 0.65);
    p.p(`M0 78H${L}V84H0Z`, '#47200d', { o: 0.8 }).p(`M0 84H${L}V87H0Z`, '#f0bd97', { o: 0.6 });
    hoeken(L, H, 0);
    riem(64, H, 0);
    riem(232, H, 0);
  });
  // The rounded edges catch the light
  p.l(`M${hoek(14, 0, H)}L${hoek(L - 12, 0, H)}`, '#f7c9a5', 3.4, { o: 0.7 }).l(`M${hoek(L, 12, H)}L${hoek(L, B - 12, H)}`, '#e9a87d', 2.6, { o: 0.5 }).l(`M${hoek(L, 0, H - 14)}L${hoek(L, 0, 14)}`, '#d98f62', 2.6, { o: 0.55 });
  p.op(Z, () => {
    for (const x of [64, 232]) {
      p.p(blok(x - 6, 56, 46, 48, 6), '#2c1206', { t: 'translate(2 4)', o: 0.5 }).p(`M${x - 1} 56H${x + 35}Q${x + 40} 56 ${x + 40} 61V99Q${x + 40} 104 ${x + 35} 104H${x - 1}Q${x - 6} 104 ${x - 6} 99V61Q${x - 6} 56 ${x - 1} 56ZM${x + 3} 65V95H${x + 31}V65Z`, p.lin(x - 6, 56, x + 40, 104, [0, '#fff3cc'], [0.45, '#d6ab40'], [1, '#77560f'])).l(`M${x + 17} 66V108`, '#f6dc94', 4.6).e(x + 17, 122, 3, 3, '#2a1006').e(x + 17, 140, 3, 3, '#2a1006');
    }
    p.p(blok(142, 58, 46, 46, 6), '#2c1206', { t: 'translate(2 4)', o: 0.5 }).p(blok(142, 58, 46, 46, 6), p.lin(142, 58, 188, 104, [0, '#fff6d8'], [0.45, '#d6ab40'], [1, '#7a5810'])).e(165, 77, 6.4, 6.4, '#2c1f06').p('M162.4 79H167.6L170 94H160Z', '#2c1f06');
  });
  // The handle: two brass plates on the top, a ring in each, the padded leather grip between them
  p.op(T, () => {
    for (const x of [112, 194]) p.p(blok(x, B / 2 - 11, 24, 22, 5), '#5e2c12', { t: 'translate(3 5)', o: 0.6 }).p(blok(x, B / 2 - 11, 24, 22, 5), p.lin(x, 48, x + 24, 72, [0, '#fff3cc'], [1, '#a67f24']));
    p.gloed(L / 2, B / 2 + 14, 62, 15, '#4a1c08', 0.6);
  });
  p.op(zij(r, H, B / 2), () => {
    p.l('M124 0V-16M206 0V-16', '#8a6414', 11).l('M123 0V-16M205 0V-16', '#f6dc94', 4);
    const greep = 'M124 -14C124 -40 132 -47 150 -48H180C198 -47 206 -40 206 -14';
    p.l(greep, '#2c1206', 25).l(greep, p.lin(0, -62, 0, -14, [0, '#a9623a'], [0.5, '#7a3c1e'], [1, '#542410']), 20).l('M121 -20C121 -45 132 -53 150 -54H180C190 -54 198 -51 203 -44', '#e2a27a', 3.6, { o: 0.8 }).l('M131 -16C131 -36 138 -41 152 -41H178C192 -41 199 -36 199 -16', '#f0c9a8', 1.6, { dash: '5 4', cap: 'butt', o: 0.55 });
  });
});

/** A brass padlock, open or shut. */
function hangslot(p: Teken, open: boolean): void {
  p.grond(244, 440, 160, 20);
  const beugel = open ? 'M332 214V138C332 84 296 48 246 48C196 48 160 84 160 138V160' : 'M156 226V150C156 92 190 54 240 54C290 54 324 92 324 150V226';
  p.l(beugel, '#2d373e', 46, { cap: 'butt' }).l(beugel, '#a9b4bb', 36, { cap: 'butt' }).l(beugel, '#f7f9fa', 9, { t: 'translate(-8 -5)', o: 0.9, cap: 'butt' }).l(beugel, '#56626a', 9, { t: 'translate(11 5)', o: 0.65, cap: 'butt' });
  if (open) p.p('M137 156H183V166C170 172 150 172 137 166Z', '#4c5860');
  const kast = 'M116 210C196 202 288 202 366 210C380 212 388 220 388 234V396C388 412 380 420 366 422C288 430 196 430 116 422C102 420 94 412 94 396V234C94 220 102 212 116 210Z';
  p.p(kast, '#6a4a08', { t: 'translate(16 6)' });
  p.v(kast, p.lin(94, 206, 388, 426, [0, '#fff1bd'], [0.18, '#f0c651'], [0.42, '#d19f2b'], [0.55, '#f6d87e'], [0.72, '#b98518'], [1, '#79540a']), () => {
    p.p('M90 224H392V236H90ZM90 396H392V408H90Z', '#8a6210', { o: 0.5 }).p('M90 236H392V240H90ZM90 408H392V412H90Z', '#fff4cc', { o: 0.7 });
    p.gloed(156, 268, 60, 40, '#fffbe6', 0.6);
  });
  p.e(p ? 240 : 0, 304, 34, 34, '#7a560c').e(238, 302, 30, 30, p.lin(210, 274, 268, 332, [0, '#fff6d6'], [0.5, '#d6ab40'], [1, '#8a6414'])).e(238, 298, 11, 11, '#1b1508').p('M233 302H243L248 330H228Z', '#1b1508');
}
export const hangslotDicht = teken('hangslotdicht', (p) => hangslot(p, false));
export const hangslotOpen = teken('hangslotopen', (p) => hangslot(p, true));

const ontstopperGrond = teken('ontstoppergrond', (p) => { p.grond(240, 424, 92, 14); });
const ontstopperZelf = teken('ontstopper', (p) => {
  // The handle is about 35 cm, the cup 14 cm wide: sizes that go with the two hands
  p.p('M229 44C229 34 251 34 251 44L253 340H227Z', hout(p, 227, 0, 253, 0)).l('M236 54L235 334M245 52L246 334', '#6d3d17', 2, { o: 0.45 }).e(240, 42, 11, 5, '#f0cb98');
  // The rubber cup: a neck, the bell and the lip that spreads on the floor
  p.g('translate(240 420) scale(.5) translate(-240 -420)', () => {
    const kap = 'M212 252C212 244 268 244 268 252L272 280C320 290 356 326 366 374C378 382 392 390 396 404C398 420 82 420 84 404C88 390 102 382 114 374C124 326 160 290 208 280Z';
    p.v(kap, p.lin(110, 250, 390, 420, [0, '#ef7f70'], [0.3, '#cc3f33'], [0.7, '#94241b'], [1, '#570f09']), () => {
      p.gloed(176, 330, 34, 46, '#ffe3da', 0.8, 'rotate(28 176 330)').l('M114 374C180 388 300 388 366 374', '#4f0d07', 6, { o: 0.55 }).l('M112 382C180 396 300 396 368 382', '#f58d7d', 3.4, { o: 0.7 }).gloed(320, 350, 40, 60, '#3d0804', 0.4);
    });
    p.p('M210 268C226 276 254 276 270 268L271 276C254 284 226 284 209 276Z', '#5d120b', { o: 0.8 });
  });
});

/** Plunging: the cup stays on the floor and is squashed flat, the handle and both hands go down with it and come up again. */
export const ontstopper = () => {
  // Two hands of one person: the far hand shows its palm side and its arm goes behind the handle, the near one its back
  const ver = <Vat v="zijgreep" op={[60, 24]} as={90} s={0.9} arm={[58, -14]} wie={AMINA} />;
  const voor = <><clipPath id="ontstopper-ver"><rect x="44" y="8" width="24" height="32" /></clipPath><g clipPath="url(#ontstopper-ver)">{ver}</g><Vat v="sleutel" spiegel op={[60, 46]} as={-90} s={0.9} arm={[58, 6]} wie={AMINA} /></>;
  return (
    <Film ms={3400} draw={(t) => {
      if (t >= 1) return <>{ontstopperGrond()}{ver}{ontstopperZelf()}{voor}</>;
      const a = Math.abs(Math.sin(t * 4 * Math.PI)) ** 0.8;
      const sy = 1 - 0.3 * a;
      return (
        <>
          {ontstopperGrond()}
          <g transform={`translate(60 105) scale(${(1 + 0.07 * a).toFixed(3)} ${sy.toFixed(3)}) translate(-60 -105)`}>
            <svg x="0" y="83" width="120" height="37" viewBox="0 83 120 37">{ontstopperZelf()}</svg>
          </g>
          <g transform={`translate(0 ${(22 * (1 - sy)).toFixed(2)})`}>
            {ver}
            <svg x="0" y="0" width="120" height="83.4" viewBox="0 0 120 83.4">{ontstopperZelf()}</svg>
            {voor}
          </g>
        </>
      );
    }} />
  );
};

const straal = teken('staaflampstraal', (p) => {
  p.p('M330 196L480 96V384L330 284Z', p.lin(330, 0, 480, 0, [0, '#ffe27a', 0.95], [0.5, '#ffeeb0', 0.55], [1, '#fff6d2', 0]));
});
const staaflamp = teken('staaflamp', (p) => {
  p.grond(180, 408, 170, 18, 0.3);
  // The barrel with its grip, the head that widens, the lens
  p.p('M34 208C26 212 24 268 34 272H58V208Z', p.lin(0, 208, 0, 272, [0, '#6e7a82'], [0.3, '#39444c'], [1, '#0f1417']));
  p.v('M52 202H214V278H52Z', p.lin(0, 202, 0, 278, [0, '#4d5961'], [0.2, '#9da9b1'], [0.4, '#465159'], [0.8, '#151b1f'], [1, '#2d373e']), () => {
    for (let x = 62; x < 206; x += 11) p.l(`M${x} 200V280`, '#0a0e11', 4.4, { o: 0.65, cap: 'butt' }).l(`M${x + 3.4} 200V280`, '#aab5bc', 1.4, { o: 0.5, cap: 'butt' });
  });
  p.p('M214 200H232C262 200 270 164 300 160H326V320H300C270 316 262 280 232 280H214Z', p.lin(0, 160, 0, 320, [0, '#5b6770'], [0.18, '#c3ccd1'], [0.38, '#5b6770'], [0.8, '#1a2125'], [1, '#39444c']));
  p.l('M302 162V318M312 160V320', '#0d1215', 3, { o: 0.6 });
  p.p('M326 154H342C356 176 356 304 342 326H326Z', staal(p, 0, 154, 0, 326)).e(343, 240, 13, 86, '#1c2429').e(344, 240, 10, 78, p.rad(344, 240, 12, 80, [0, '#ffffff'], [0.4, '#ffeea0'], [1, '#e9b526']));
  p.p('M240 184C250 178 272 178 280 184L276 196H244Z', '#c2382c').l('M248 185H270', '#f79a8c', 3);
});

export const zaklamp = () => <><Move kind="show" once>{straal()}</Move>{staaflamp()}</>;

/** A tape measure: the shell with its rubber grip, the tape with its hook. */
const lint = teken('rolmaatlint', (p) => {
  p.p('M242 356L440 356L446 386L250 392Z', p.lin(0, 356, 0, 392, [0, '#ffe487'], [0.4, '#f3c02c'], [1, '#b98106'])).l('M250 390L446 385', '#7f5703', 4);
  for (let i = 0; i < 19; i++) p.l(`M${268 + i * 9} 357V${i % 5 ? 367 : 378}`, '#241c0c', i % 5 ? 1.8 : 2.8, { cap: 'butt' });
  for (const [s, x] of [['3', 282], ['2', 327], ['1', 372]] as const) p.text(x + 12, 384, 17, s, '#241c0c');
  p.p('M436 342H450C454 342 456 346 456 350V404C456 408 450 410 446 406L440 394H434Z', staal(p, 434, 342, 456, 408)).e(443, 366, 3, 3, '#4b565e');
});
const rolmaathuis = teken('rolmaat', (p) => {
  const huis = 'M92 126C140 112 220 112 262 134C300 154 316 190 314 236L306 372C304 390 296 398 280 398H78C58 398 48 388 48 368V190C48 156 62 134 92 126Z';
  p.p(huis, '#5a3d03', { t: 'translate(14 5)' });
  p.v(huis, p.lin(48, 116, 314, 398, [0, '#ffe796'], [0.3, '#f4bf28'], [0.7, '#d2960f'], [1, '#8f6004']), () => {
    // Black rubber round the grip
    p.p('M40 110H150C110 130 92 170 92 220V330C92 352 104 364 126 364H320V410H40Z', p.lin(48, 120, 120, 398, [0, '#5b666e'], [0.4, '#2b343a'], [1, '#0e1214'])).l('M150 114C110 132 94 172 94 220V330C94 350 106 362 126 362H318', '#ffeeb5', 3, { o: 0.6 });
    for (let i = 0; i < 6; i++) p.l(`M56 ${214 + i * 22}H80`, '#0a0d0f', 6, { o: 0.8 }).l(`M56 ${218 + i * 22}H80`, '#76828a', 2, { o: 0.7 });
  });
  p.e(204, 246, 70, 70, '#8c5f05').e(202, 244, 66, 66, p.lin(150, 190, 254, 298, [0, '#49545c'], [0.5, '#252e34'], [1, '#101518'])).e(202, 244, 52, 52, p.lin(160, 200, 244, 288, [0, '#f7d04d'], [1, '#c58c0b'])).text(202, 262, 48, '5m', '#241c0c');
  p.p('M126 118C140 104 178 104 192 116L188 128C172 120 146 120 132 128Z', '#c2382c').l('M138 114C152 108 170 108 182 114', '#f79a8c', 3.4);
});

const rolmaatGrond = teken('rolmaatgrond', (p) => { p.grond(230, 420, 218, 22); });
export const rolmaat = () => <>{rolmaatGrond()}<Move kind="from" dx={-32} once>{lint()}</Move>{rolmaathuis()}</>;

/** A broom: the turned handle, the wooden head, bristles that spread. */
export const bezem = teken('straatbezem', (p) => {
  p.grond(262, 428, 180, 20);
  p.g('rotate(20 240 330)', () => {
    p.p('M228 -40H252L250 300H230Z', hout(p, 228, 0, 252, 0)).l('M236 -30L237 290M245 -30L244 290', '#6d3d17', 2, { o: 0.45 });
    p.p('M222 262H258L262 306H218Z', '#94241b').l('M222 274H260M220 288H262', '#e98577', 3, { o: 0.6 });
  });
  const kop = 'M118 316C124 304 340 300 360 310C370 316 372 334 366 344L112 348C108 338 110 324 118 316Z';
  for (let i = 0; i <= 74; i++) {
    const u = i / 74;
    const x = 122 + u * 236;
    const uit = (u - 0.5) * 74 + Math.sin(i * 7.3) * 8;
    const y = 424 + Math.sin(i * 3.1) * 7;
    p.l(`M${x.toFixed(1)} 340Q${(x + uit * 0.2).toFixed(1)} 386 ${(x + uit).toFixed(1)} ${y.toFixed(1)}`, ['#8a5b12', '#c98f25', '#e9b947', '#a8741a', '#f3cf72'][i % 5], 5.4, { o: 0.95 });
  }
  p.p(kop, p.lin(0, 304, 0, 348, [0, '#f0c793'], [0.35, '#c98a50'], [1, '#74431c'])).l('M126 318C180 312 300 308 352 314M120 332C200 328 300 326 364 328', '#6d3d17', 2.2, { o: 0.4 });
  p.gloed(240, 352, 130, 14, '#3b2203', 0.5);
});

/** A stethoscope: the two ear tubes with their tips, the black tube that hangs in a bow, the chest piece. */
export const stethoscoop = teken('stethoscoop', (p) => {
  const slang = 'M158 226C158 300 156 340 178 384C202 430 272 442 318 412C364 382 372 330 366 286';
  p.l(slang, '#0d1c30', 25, { o: 0.25, t: 'translate(8 12)' }).l(slang, '#12304d', 25).l(slang, '#2f6ea8', 17, { t: 'translate(-2 -2)' }).l(slang, '#a4cdf0', 4.4, { t: 'translate(-6 -5)', o: 0.85 });
  // The metal binaurals: a spring curve on both sides, the tips turned in
  for (const m of [1, -1]) p.g(m === 1 ? undefined : 'translate(316 0) scale(-1 1)', () => {
    const buis = 'M158 212C126 196 92 156 86 104C84 78 92 58 112 48';
    p.l(buis, '#3f4a52', 15).l(buis, '#bcc6cc', 10, { t: 'translate(-1 -1)' }).l(buis, '#ffffff', 3, { t: 'translate(-3 -2)', o: 0.9 });
    p.p('M104 38C114 30 128 34 132 44C136 54 128 64 116 62C104 60 98 46 104 38Z', p.lin(100, 32, 134, 62, [0, '#75818a'], [0.5, '#333e46'], [1, '#12171b']));
  });
  p.p('M140 196C150 206 166 206 176 196L172 244H144Z', p.lin(140, 0, 176, 0, [0, '#1d4468'], [0.35, '#5d9bd2'], [1, '#143350']));
  // The chest piece, turned to us
  p.l('M366 290V262', '#4b565e', 17).l('M364 290V262', '#dfe5e8', 6);
  p.e(372, 212, 66, 64, '#39434b').e(366, 208, 66, 64, staal(p, 310, 150, 424, 268)).e(366, 208, 52, 50, p.lin(320, 160, 412, 256, [0, '#6b767e'], [0.6, '#aab5bc'], [1, '#eef2f4'])).e(366, 208, 46, 44, p.rad(350, 190, 60, 58, [0, '#ffffff'], [0.6, '#dbe2e6'], [1, '#a3aeb5']));
  p.l('M336 196C340 180 352 172 366 170', '#ffffff', 6, { o: 0.9 });
});

/** The brake disc on its hub, `klauw`: with the caliper over it. */
function remschijfje(p: Teken, klauw: boolean): void {
  p.grond(258, 440, 176, 20);
  const m: Plane = (x, y) => [226 + x * 0.84, 238 + y + x * 0.1];
  for (let i = 7; i > 0; i--) {
    const a: Plane = (x, y) => { const q = m(x, y); return [q[0] + i * 5, q[1] - i * 0.4]; };
    p.p(rond(a, 0, 0, 190, 190, 48), i > 5 || i < 2 ? '#8b979f' : i % 2 ? '#20282d' : '#333e46');
  }
  p.op(m, () => {
    p.e(0, 0, 190, 190, p.lin(-150, -170, 150, 170, [0, '#dfe5e8'], [0.2, '#98a4ac'], [0.36, '#f3f6f7'], [0.55, '#8f9ba3'], [0.75, '#d6dde1'], [1, '#6c7880']));
    for (const s of [182, 164, 150, 136, 122]) p.e(0, 0, s, s, 'none', { stroke: '#5c6870', sw: 1.6, o: 0.35 });
    for (let i = 0; i < 30; i++) {
      const [a, s] = [(i * 2 * Math.PI) / 30, [172, 152, 132][i % 3]];
      p.e(Math.cos(a) * s, Math.sin(a) * s, 6, 6, '#2b343a');
    }
    p.e(0, 0, 104, 104, '#39434b').e(-3, -2, 98, 98, p.lin(-80, -80, 80, 80, [0, '#8a969e'], [0.5, '#59656d'], [1, '#2d373e'])).e(0, 0, 80, 80, p.lin(-70, -70, 70, 70, [0, '#aeb9bf'], [0.5, '#7f8b93'], [1, '#4b565e']));
    for (let i = 0; i < 5; i++) {
      const a = (i * 2 * Math.PI) / 5 - 0.5;
      p.e(Math.cos(a) * 54 + 3, Math.sin(a) * 54 + 2, 12, 12, '#22292e').e(Math.cos(a) * 54, Math.sin(a) * 54, 11, 11, p.lin(Math.cos(a) * 54 - 10, Math.sin(a) * 54 - 10, Math.cos(a) * 54 + 10, Math.sin(a) * 54 + 10, [0, '#ffffff'], [1, '#7b8790']));
    }
    p.e(0, 0, 27, 27, '#1a2024').e(-2, -2, 23, 23, p.lin(-20, -20, 20, 20, [0, '#c5ced3'], [1, '#5a666e']));
  });
  if (!klauw) return;
  // The caliper: a cast body over the rim, two pistons, the pads and the brake hose
  p.l('M392 92C436 78 440 40 420 4', '#0b0f12', 18).l('M390 90C432 76 436 40 416 4', '#4d5860', 7);
  const lijf = 'M262 32C286 22 312 26 336 40C392 72 428 134 430 214C430 238 420 252 402 252H352C338 252 330 246 328 232C322 190 300 158 270 140C258 132 252 124 252 112V54C252 42 254 36 262 32Z';
  p.p(lijf, '#4d0c07', { t: 'translate(14 4)' });
  p.v(lijf, p.lin(256, 30, 430, 250, [0, '#ff9484'], [0.25, '#dc4739'], [0.7, '#a5261b'], [1, '#6b120b']), () => {
    p.l('M268 48C330 60 396 130 404 230', '#ffd0c6', 7, { o: 0.65 }).l('M272 128C310 146 340 188 346 238', '#56100a', 9, { o: 0.5 }).gloed(390, 240, 60, 40, '#4a0a05', 0.5);
  });
  for (const [x, y] of [[312, 94], [374, 178]] as const) p.e(x + 3, y + 3, 32, 32, '#5e100a').e(x, y, 30, 30, p.lin(x - 26, y - 26, x + 26, y + 26, [0, '#f58474'], [0.5, '#c23428'], [1, '#7a170f'])).e(x, y, 15, 15, staal(p, x - 14, y - 14, x + 14, y + 14));
  p.p('M252 60H262V108H252ZM352 252H402V262H352Z', '#1a2024');
}
export const remschijf = teken('remschijf', (p) => remschijfje(p, false));
export const remklauw = teken('remklauw', (p) => remschijfje(p, true));
