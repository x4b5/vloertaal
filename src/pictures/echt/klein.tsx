import { Onderarm, omDing } from '../mens/hand';
import { BRAM } from '../vak/delen';
import type { JSX } from 'react';
import { sorteergoten, sorteerkap } from './zeventiende';
import { Arrow, CurveArrow } from '../kitMeer';
import { Move, PAL, r1 } from '../kit';
import { doos } from './doos';
import { stang, vel } from './bouw';
import { bovenop, kijk, voor, zij } from './ruimte';
import { at, blok, teken, tint, type Teken } from './teken';
import { Film } from '../film';
import { recht, zacht } from '../gang';

/** Coins, small tools, a snail, a broken jar, a pump, a gutter, a roof window (25 December 2026). */

const HOUT = '#c58a4c';
const staal = (p: Teken, x1: number, y1: number, x2: number, y2: number) => p.lin(x1, y1, x2, y2, [0, '#f4f7f8'], [0.35, '#b4bfc5'], [0.6, '#dde4e8'], [1, '#6b777f']);

/** One coin: its ribbed edge, the raised rim, the number. */
function munt(p: Teken, x: number, y: number, s: number, rand: string, hart: string, getal: string, naam: string): void {
  p.e(x + s * 0.1, y + s * 0.08, s, s, tint(rand, -0.55));
  for (let i = -8; i < 9; i++) {
    const a = 0.7 + i * 0.11;
    p.l(`M${at([x + Math.cos(a) * s * 0.99, y + Math.sin(a) * s * 0.99])}l${s * 0.09} ${s * 0.07}`, tint(rand, -0.2), 2);
  }
  p.e(x, y, s, s, p.lin(x - s, y - s, x + s, y + s, [0, tint(rand, 0.6)], [0.45, rand], [1, tint(rand, -0.4)]));
  p.e(x, y, s * 0.93, s * 0.93, 'none', { stroke: tint(rand, -0.3), sw: s * 0.025 });
  p.e(x, y, s * 0.72, s * 0.72, p.lin(x - s * 0.7, y - s * 0.7, x + s * 0.7, y + s * 0.7, [0, tint(hart, 0.5)], [0.5, hart], [1, tint(hart, -0.35)]));
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    p.e(x + Math.cos(a) * s * 0.825, y + Math.sin(a) * s * 0.825, s * 0.035, s * 0.035, tint(rand, -0.35));
  }
  p.text(x - s * 0.18 + s * 0.02, y + s * 0.3 + s * 0.02, s * 0.95, getal, tint(hart, -0.55)).text(x - s * 0.18, y + s * 0.3, s * 0.95, getal, tint(hart, -0.3));
  p.text(x + s * 0.35, y + s * 0.12, s * 0.2, naam, tint(hart, -0.5));
}
export const cent = teken('munten', (p) => {
  p.grond(250, 424, 190, 16, 0.4);
  munt(p, 334, 210, 100, '#d8a53a', '#d8a53a', '10', 'CENT');
  munt(p, 180, 278, 138, '#c9764a', '#c9764a', '1', 'CENT');
});

const mesLijf = teken('afbreekmes', (p) => {
  const om = 'M22 236Q18 214 44 208L286 200L322 214V272L286 286H52Q28 284 22 262Z';
  p.p(om, '#7d5a08', { t: 'translate(3 9)' });
  p.v(om, p.lin(0, 200, 0, 286, [0, '#fbe18a'], [0.4, '#eeb21e'], [1, '#a87408']), () => {
    p.l('M40 218L290 208', '#ffffff', 6, { o: 0.6 });
    p.p('M56 262Q80 252 104 262T152 262T200 262V286H56Z', '#2b343a', { o: 0.9 });
    p.e(44, 246, 8, 8, '#fffef8').e(44, 246, 8, 8, 'none', { stroke: '#7d5a08', sw: 2 });
  });
  p.p('M286 200L322 214V272L286 286Z', p.lin(0, 200, 0, 286, [0, '#8b979f'], [0.4, '#39434a'], [1, '#14181b']));
  p.p('M120 222H290V238H120Z', '#1b2125');
});
const mesSchuif = teken('afbreekschuif', (p) => {
  p.p('M176 212H236V244H176Z', p.lin(0, 212, 0, 244, [0, '#59656d'], [1, '#14181b']));
  for (let x = 184; x < 234; x += 9) p.l(`M${x} 215V241`, '#0b0d0f', 3.4).l(`M${x + 3} 215V240`, '#8b979f', 1.2);
});
const mesBlad = teken('afbreekblad', (p) => {
  p.p('M250 220H462L440 266H250Z', '#59656d', { t: 'translate(2 5)' });
  p.v('M250 220H462L440 266H250Z', staal(p, 0, 220, 0, 266), () => {
    p.p('M250 254H470V268H250Z', '#ffffff', { o: 0.75 });
    for (let x = 340; x < 450; x += 32) p.l(`M${x + 16} 220L${x} 266`, '#4d5860', 2.6);
  });
});
/** The thumb slide pushes the blade out, click by click. */
export const afbreekmes = () => (
  <Film ms={2800} draw={(t) => {
    const x = r1(-14 * (3 - zacht(t, 0.1, 0.26) - zacht(t, 0.36, 0.52) - zacht(t, 0.62, 0.78)) / 1.5);
    return (
      <g transform="translate(11 9) scale(.86) rotate(-24 60 60)">
        <clipPath id="afbreekmes-uit"><path d="M80 40H130V80H80Z" /></clipPath>
        <g clipPath="url(#afbreekmes-uit)"><g transform={`translate(${x} 0)`}>{mesBlad()}</g></g>
        {mesLijf()}
        <g transform={`translate(${r1(x * 0.5)} 0)`}>{mesSchuif()}</g>
        <Onderarm v="steel" {...omDing('steel', [40, 61], 180, 1.4)} scale={1.4} el={[36, 170]} {...BRAM} />
      </g>
    );
  }} />
);
export const beitel = teken('houtbeitel', (p) => {
  p.p('M196 206H232L238 210H444L464 250L444 254H238L232 258H196Z', '#4d5860', { t: 'translate(1 6)' });
  p.p('M196 206H232L238 210H444L464 250L444 254H238L232 258H196Z', staal(p, 0, 206, 0, 258)).p('M430 210H444L464 250L440 254Z', '#ffffff', { o: 0.85 }).l('M240 217H426', '#ffffff', 4, { o: 0.8 });
  p.p('M24 214Q20 200 40 196C80 186 130 200 172 204V260C130 264 80 280 40 270Q20 264 24 252Z', p.lin(0, 190, 0, 276, [0, '#f0c48c'], [0.4, HOUT], [1, '#7a4a1c'])).l('M40 212C90 204 130 214 166 218M36 240C90 236 130 246 168 242', '#8a5524', 2.4, { o: 0.6 });
  p.p('M168 200H200V264H168Z', p.buis('#c49a36', 0, 200, 0, 264)).p('M20 206H38V260H20Q12 232 20 206Z', p.buis('#8d99a1', 0, 200, 0, 264));
});
export const houtbeitel = () => (
  <g transform="rotate(-22 60 60)">
    <Move kind="from" dx={-20}>{beitel()}</Move>
  </g>
);

/* ---- Sparks from steel ---- */

const slijpstaal = teken('vonkstaal', (p) => {
  // A steel bar held to a turning grinding disc
  p.p('M-10 322L196 214L214 246L-10 366Z', p.lin(80, 270, 98, 304, [0, '#e3e8ea'], [0.4, '#8d99a1'], [1, '#39434a']));
  p.p('M-10 366L214 246L216 258L-10 380Z', '#20272c');
  p.gloed(206, 234, 70, 66, '#ff9a2e', 0.95);
});
const vonken = teken('vonken', (p) => {
  p.gloed(212, 230, 120, 112, '#ffd95e', 0.75);
  const lijn: [number, number, number, number][] = [];
  for (let i = 0; i < 30; i++) {
    const a = -1.65 + (i * 2.7) / 30 + Math.sin(i * 12.9) * 0.09;
    const l = 62 + Math.abs(Math.sin(i * 7.7)) * 178;
    lijn.push([Math.cos(a), Math.sin(a), l, i]);
  }
  for (const [cx, cy, l, i] of lijn) {
    const [x, y] = [212 + cx * 26, 230 + cy * 26];
    const [ex, ey] = [212 + cx * l, 230 + cy * l + (l * l) / 1500];
    const m = [212 + cx * l * 0.6, 230 + cy * l * 0.6 + (l * l) / 7000];
    p.l(`M${at([x, y])}Q${at([m[0], m[1]])} ${at([ex, ey])}`, i % 3 ? '#ff8a1c' : '#ffc93a', i % 2 ? 5 : 3.4);
    if (i % 2) p.e(ex, ey, 5.5, 5.5, '#ffc93a').e(ex, ey, 2.6, 2.6, '#fffbe0');
    else p.l(`M${at([ex - 9, ey])}L${at([ex + 9, ey])}M${at([ex, ey - 9])}L${at([ex, ey + 9])}`, '#ffb020', 2.8);
  }
  p.e(212, 230, 30, 27, p.rad(212, 230, 30, 27, [0, '#ffffff'], [0.6, '#fff1a0'], [1, '#ffb52e', 0.4]));
});
export const vonk = () => (
  <g>
    {slijpstaal()}
    <Film ms={3000} draw={(t) => {
      // Five bursts: the sparks fly off the point and go out
      const f = (t * 5) % 1;
      const s = t < 1 ? r1((0.15 + 0.95 * f) * 100) / 100 : 1;
      return <g transform={`translate(53 57.5) rotate(${t < 1 ? [0, 7, -6, 4, -3][Math.floor(t * 5)] : 0}) scale(${s}) translate(-53 -57.5)`} opacity={t < 1 ? r1(Math.min(1, (1 - f) * 2.5)) : 1}>{vonken()}</g>;
    }} />
  </g>
);

/* ---- The broken jar ---- */

const scherf = (p: Teken, d: string) => p.p(d, '#6f9db3', { t: 'translate(2 4)' }).p(d, p.lin(0, 300, 0, 430, [0, '#eaf6fb'], [1, '#9cc6d9']), { stroke: '#7fa9bd', sw: 1.6 });
export const glasbreuk = teken('glasbreuk', (p) => {
  p.grond(236, 426, 210, 20, 0.42);
  // The jam that ran out
  p.p('M96 414C110 394 180 392 236 396S400 392 420 412C410 434 330 436 260 434S100 436 96 414Z', p.lin(0, 392, 0, 436, [0, '#d5382c'], [1, '#7d1510'])).l('M140 408C180 400 230 404 270 402', '#ff9a8c', 5, { o: 0.7 });
  const om = 'M142 210L166 162L190 206L218 126L246 190L272 148L292 208L322 176L328 214V392Q326 414 300 416H168Q144 414 142 392Z';
  p.v(om, p.lin(142, 0, 328, 0, [0, '#a9cddb'], [0.2, '#eef8fc'], [0.6, '#cfe6ef'], [1, '#7fa9bd']), () => {
    p.p('M142 300Q190 288 236 300T328 296V420H142Z', p.lin(142, 0, 328, 0, [0, '#a3231a'], [0.35, '#e0453a'], [1, '#7d1510']));
    for (const [x, y] of [[180, 340], [230, 366], [276, 336], [206, 392], [296, 380]]) p.e(x, y, 12, 9, '#f27a6c', { o: 0.55 });
    p.p('M160 170H176V410H160Z', '#ffffff', { o: 0.65 }).p('M304 190H312V400H304Z', '#ffffff', { o: 0.4 });
    p.l('M246 190L232 250L252 286L236 330M292 208L278 256M190 206L200 244', '#ffffff', 3.4, { o: 0.9 });
  });
  p.p(om, 'none', { stroke: '#5f8ba2', sw: 3.6 });
  scherf(p, 'M52 414L82 340L108 398Z');
  scherf(p, 'M84 322L120 300L112 346Z');
  scherf(p, 'M348 330L386 300L392 350Z');
  scherf(p, 'M112 424L150 402L160 428Z');
  // The lid on its side
  p.p('M366 384Q368 366 408 362T452 380L456 408Q440 426 410 428T372 414Z', p.lin(366, 0, 456, 0, [0, '#f7e3a0'], [0.4, '#d9a72c'], [1, '#80590f'])).e(409, 382, 43, 17, '#f0cf6a').e(409, 383, 35, 12, '#c79a2a');
});

/* ---- The bicycle pump ---- */

/* ---- The gutter under the tiles, from its corner ---- */

const G = kijk(420, 200, 330, { hoek: 26, neer: 4, ver: 1900 }, [-20, 474, 470]);
export const goot = teken('dakgoot', (p) => {
  // The wall
  p.op(zij(G, 300, 60), () => {
    p.p(blok(-10, 60, 440, 260), p.lin(0, 60, 420, 320, [0, '#d98a66'], [1, '#b0603f']));
    for (let z = 72; z < 320; z += 20) {
      p.l(`M-10 ${z}H430`, '#e9c3ac', 2.4, { o: 0.75 });
      for (let x = (z / 20) % 2 > 1 ? -10 : 12; x < 430; x += 44) p.l(`M${x} ${z}V${z + 20}`, '#e9c3ac', 2, { o: 0.7 });
    }
    p.p(blok(-10, 60, 440, 40), '#4d2413', { o: 0.35 });
  });
  p.op(voor(G, 300, 430), () => p.p(blok(60, 60, 200, 260), '#8f4a2e'));
  // The roof: rows of round tiles, going up and away
  const dak = (u: number, v: number) => G(u, 20 + v * 0.95, 262 + v * 0.62);
  p.op(dak, () => {
    p.p(blok(-10, 0, 450, 200), '#3a4249');
    for (let rij = 4; rij >= 0; rij--)
      for (let x = -10; x < 436; x += 36) p.p(`M${x} ${rij * 40}H${x + 36}V${rij * 40 + 48}H${x}Z`, p.lin(x, 0, x + 36, 0, [0, '#a5492f'], [0.35, '#d9764f'], [1, '#8a3a24'])).l(`M${x} ${rij * 40}H${x + 36}`, '#4d1f12', 4);
  });
  p.op(voor(G, 420, 440), () => p.p('M20 158L210 34V50L24 176Z', '#e3e5e2'));
  // The gutter: half round zinc, its open end to us
  p.op(bovenop(G, 268), () => p.p(blok(-10, -22, 456, 44), '#39434a').p(blok(-10, -14, 456, 30), '#5fa9cf').l('M20 -6H200M240 4H400', '#dff1fa', 3, { o: 0.8 }));
  p.op(zij(G, 268, -22), () => p.p('M-10 0H446V20Q446 40 436 40H-10Z', p.lin(0, 0, 0, 40, [0, '#f1f4f5'], [0.3, '#a9b5bc'], [1, '#59656d'])).l('M-10 2H446', '#ffffff', 5));
  p.op(voor(G, 268, 446), () => p.p('M-22 0H22Q22 40 0 40T-22 0Z', '#7b878f'));
  for (const x of [70, 210, 340]) p.op(zij(G, 268, -24), () => p.p(blok(x, 0, 9, 40), '#6b777f'));
  // The downpipe
  stang(p, G, [[392, -6, 232], [392, 40, 190], [392, 40, 40], [392, 10, 14]], 30, '#a9b5bc', 18);
  for (const z of [160, 70]) stang(p, G, [[374, 38, z], [410, 38, z]], 8, '#6b777f');
});
export const stroom = teken('dakgootwater', (p) => {
  const [x, y] = G(392, 6, 12);
  p.p(`M${x - 13} ${y - 4}Q${x - 24} ${y + 24} ${x - 34} ${y + 52}H${x + 16}Q${x + 14} ${y + 20} ${x + 12} ${y - 4}Z`, p.lin(x - 20, 0, x + 14, 0, [0, '#dff1fa'], [1, '#5fa9cf']));
});
/* ---- The vent in a greenhouse roof ---- */

const LR = kijk(360, 220, 250, { hoek: 28, neer: 8, ver: 1900 }, [10, 440, 440]);
const kas = teken('kasdak', (p) => {
  const vlak = (u: number, v: number) => LR(u, 220 - v * 0.9, 220 - v * 0.52);
  const [mx, my] = LR(180, 110, 0);
  p.grond(mx, my + 8, 220, 40, 0.35);
  // The glass wall under the roof, then the slope up to the ridge
  p.op(zij(LR, 106, 24), () => {
    p.p(blok(0, 0, 360, 106), p.lin(0, 0, 360, 106, [0, '#d9eef6'], [1, '#8fbccf'])).p(blok(0, 56, 360, 50), '#5f9a4a', { o: 0.5 });
    for (let x = 0; x <= 360; x += 90) p.l(`M${x} 0V106`, '#e9eef0', 8);
    p.l('M0 104H360', '#97a3ab', 8);
  });
  p.op(voor(LR, 220, 360), () => p.p('M24 114L220 0V220H24Z', p.lin(24, 0, 220, 220, [0, '#a9cddb'], [1, '#5f8ba2'])).l('M24 114L220 0M122 58V220M24 114V220M24 160H220', '#d3dade', 7));
  p.op(vlak, () => {
    p.p(blok(0, 0, 360, 220), p.lin(0, 0, 360, 220, [0, '#eaf6fb'], [0.5, '#b9dcea'], [1, '#8fbccf']));
    p.p('M40 0H90L30 220H-20ZM210 0H236L176 220H150Z', '#ffffff', { o: 0.45 });
    p.p(blok(96, 6, 168, 104), '#26343d').p(blok(104, 14, 152, 90), '#14191c');
    for (let x = 0; x <= 360; x += 90) if (x !== 180) p.l(`M${x} 0V220`, '#f4f7f8', 8).l(`M${x + 3} 0V220`, '#8d99a1', 2.4);
    p.l('M180 112V220', '#f4f7f8', 8).l('M0 114H360M0 218H360', '#f4f7f8', 8);
  });
  stang(p, LR, [[-4, 220, 222], [364, 220, 222]], 13, '#c3ccd2');
});
const luik = teken('kasluik', (p) => {
  const q = [[94, 220, 224], [266, 220, 224], [266, 100, 262], [94, 100, 262]] as [number, number, number][];
  const [a, b] = [LR(...q[3]), LR(...q[1])];
  vel(p, LR, q, p.lin(a[0], a[1], b[0], b[1], [0, '#f4fbfe'], [1, '#9cc6d9']), 0.94);
  p.p(`M${q.map((z) => at(LR(...z))).join('L')}Z`, 'none', { stroke: '#8d99a1', sw: 11 }).p(`M${q.map((z) => at(LR(...z))).join('L')}Z`, 'none', { stroke: '#f4f7f8', sw: 6 });
});
const steel = teken('kasstang', (p) => stang(p, LR, [[180, 128, 170], [180, 106, 258]], 6, '#6b777f'));
export const luchtraam = () => (
  <g>
    {kas()}
    <Move kind="show">{steel()}</Move>
    <Move kind="sag" grow={0.2}>{luik()}</Move>
    <Move kind="show"><CurveArrow from={[34, 62]} to={[22, 12]} bend={-10} color={PAL.orange} width={6} head={11} /></Move>
  </g>
);

/* ---- The sorting line: red to the left, green to the right ---- */

const krat = teken('sorteerkrat', (p) => {
  const r = kijk(190, 120, 90, { hoek: 28, neer: 15, ver: 1700 }, [8, 226, 430]);
  p.grond(118, 424, 108, 18, 0.4);
  doos(p, r, 0, 0, 0, 190, 120, 80, '#2f6fb5', false);
  p.op(zij(r, 80, 0), () => {
    p.p(blok(70, 14, 50, 14, 6), '#143a63');
    for (let i = 0; i < 6; i++) p.p(blok(14 + i * 29, 40, 18, 28, 3), '#1f4f86');
  });
  p.op(bovenop(r, 80), () => p.p(blok(9, 9, 172, 102), '#12304f'));
});
const sorteerband = teken('sorteerband', (p) => {
  const r = kijk(330, 70, 60, { hoek: 14, neer: 15, ver: 2200 }, [70, 414, 172]);
  doos(p, r, 0, 0, 0, 330, 70, 24, '#8d99a1', false);
  p.op(bovenop(r, 25), () => {
    p.p(blok(0, 5, 330, 60), '#2b343a');
    for (let x = 20; x < 330; x += 26) p.l(`M${x} 6V64`, '#14191c', 3);
  });
  p.op(zij(r, 24, 0), () => [18, 96, 174, 252, 312].forEach((x) => p.e(x, 12, 6, 6, '#39434a')));
});
const bol = (p: Teken, x: number, y: number, s: number, c: string) => p.e(x, y, s, s * 0.9, p.rad(x - s * 0.35, y - s * 0.4, s * 1.4, s * 1.3, [0, tint(c, 0.55)], [0.4, c], [1, tint(c, -0.45)])).l(`M${x - s * 0.35} ${y - s * 0.85}L${x} ${y - s * 0.6}L${x + s * 0.35} ${y - s * 0.9}M${x} ${y - s * 0.6}V${y - s}`, '#2f7a34', s * 0.18);
const ROOD = '#d8372a';
const GROEN = '#8ab836';
const opBand = teken('sorteertomaten', (p) => [100, 178, 256, 334].forEach((x, i) => bol(p, x + 14, 84 + i * 6, 25, i % 2 ? GROEN : ROOD)));
const inKrat = (id: string, c: string) => teken(id, (p) => ([[62, 316], [110, 320], [156, 326], [40, 338], [88, 342], [134, 348], [182, 340]] as const).forEach(([x, y]) => bol(p, x, y, 23, c)));
const rode = inKrat('krat-rood', ROOD);
const groene = inKrat('krat-groen', GROEN);
const rolrood = teken('sorteer-rood', (p) => bol(p, 0, 0, 25, ROOD));
const rolgroen = teken('sorteer-groen', (p) => bol(p, 0, 0, 25, GROEN));
/** The belt brings them under the camera; a red one rolls down to the left, a green one to the right. */
export const sorteermachine = () => (
  <g>
    {sorteergoten()}
    {sorteerband()}
    <Film ms={4200} draw={(t) => {
      const rol = (a: number, x0: number, x1: number, wat: () => JSX.Element) => {
        const q = recht(t, a, a + 0.2);
        return q > 0 && q < 1 && <g transform={`translate(${r1(x0 + (x1 - x0) * q)} ${r1(30 + 16 * q + 34 * q * q)}) rotate(${r1((x1 - x0) * 14 * q)})`}>{wat()}</g>;
      };
      return (
        <>
          {opBand()}
          {rol(0.06, 38, 25, rolrood)}{rol(0.3, 82, 97, rolgroen)}{rol(0.52, 38, 25, rolrood)}{rol(0.76, 82, 97, rolgroen)}
        </>
      );
    }} />
    {sorteerkap()}
    <Arrow from={[37, 50]} to={[28, 67]} color={PAL.red} width={6} head={10} />
    <Arrow from={[83, 51]} to={[94, 67]} color={PAL.leaf} width={6} head={10} />
    {krat()}
    {rode()}
    <g transform="translate(61 0)">
      {krat()}
      {groene()}
    </g>
  </g>
);
