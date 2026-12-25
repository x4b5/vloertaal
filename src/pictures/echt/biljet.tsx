import { teken, tint } from './teken';

/** Euro banknotes (25 December 2026) in "Echt licht": real proportions and colours, an arch, a round window with the euro sign, a silver strip. No number on them. */
export type BiljetKleur = 'blauw' | 'oranje' | 'groen' | 'rood';
const KLEUR: Record<BiljetKleur, string> = { blauw: '#5b9ac6', oranje: '#e08f48', groen: '#6fb07c', rood: '#d8776a' };
const papier = (id: BiljetKleur) => teken(`biljet-${id}`, (p) => {
  const k = KLEUR[id];
  const d = 'M10 116C90 104 160 126 240 116C320 106 390 124 470 112L474 362C392 374 322 356 242 366C160 376 90 356 14 368Z';
  p.p(d, tint(k, -0.55), { t: 'translate(4 9)' }).p(d, p.lin(10, 110, 470, 370, [0, tint(k, 0.62)], [0.35, tint(k, 0.3)], [0.7, tint(k, 0.52)], [1, tint(k, 0.12)]));
  p.v(d, 'none', () => {
    let l = ''; for (let i = 0; i < 13; i++) l += `M0 ${130 + i * 19}C110 ${110 + i * 21} 220 ${160 + i * 15} 330 ${126 + i * 20}`; p.l(l, tint(k, -0.2), 2, { o: 0.35 });
    p.p('M268 372V214C268 150 392 150 392 214V372H366V222C366 184 294 184 294 222V372Z', tint(k, -0.24), { o: 0.8 }).p('M308 372V230C308 202 352 202 352 230V372Z', tint(k, -0.4), { o: 0.5 }).p('M256 212H266V372H256ZM394 212H404V372H394Z', tint(k, -0.34), { o: 0.6 });
    p.p('M414 100H446V380H414Z', p.lin(414, 120, 446, 360, [0, '#ffffff'], [0.3, '#b9c7d0'], [0.6, '#f6f8f9'], [1, '#98a9b4'])).e(430, 196, 10, 13, tint(k, 0.1)).e(430, 290, 10, 13, tint(k, -0.1));
    p.p('M20 100H470V126H20Z', '#ffffff', { o: 0.14 }).l('M42 330H120M42 346H96', tint(k, -0.5), 5, { o: 0.6 });
  });
  p.e(140, 236, 66, 66, '#ffffff', { o: 0.62 }).l('M176 200C160 180 116 184 112 236C116 290 160 292 176 272M94 224H156M94 248H150', tint(k, -0.58), 14);
  p.l('M14 124C90 112 160 134 240 124C320 114 390 132 468 120', '#ffffff', 3, { o: 0.6 });
});
const alle = { blauw: papier('blauw'), oranje: papier('oranje'), groen: papier('groen'), rood: papier('rood') };
/** A note with its centre at (cx, cy), `w` wide, turned `rot` degrees. */
export const Biljet = ({ cx, cy, w, rot = 0, kleur = 'blauw' }: { cx: number; cy: number; w: number; rot?: number; kleur?: BiljetKleur }) => (
  <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${+(w / 115).toFixed(4)}) translate(-60.5 -60)`}>{alle[kleur]()}</g>
);
