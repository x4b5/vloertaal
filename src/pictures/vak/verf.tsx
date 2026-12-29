import type { JSX } from 'react';
import { kuip, kuipVoor, mixerHuis, spindelas, spiraal } from '../echt/apparaten';
import { lijmblok, lijmfles, lijmstreep } from '../echt/handdingen';
import { roerlat, verfemmer, verfrand } from '../echt/slotronde';
import { kwast } from '../echt/spullen';
import { blok, teken } from '../echt/teken';
import { plakmuur, plakrol, plakstrook, plakverf } from '../echt/zestiende';
import { Film } from '../film';
import { WritingHand } from '../handwerk';
import { PAL, SKIN, r1 } from '../kit';
import { AMINA, BRAM, HENK, JADA, Tot, Vat, langs, los, zacht, zet } from './delen';

/* Painting, taping, stirring and gluing. */

/** Bare planks, and the paint that comes on them. */
const planken = teken('vak-planken', (p) => {
  for (let i = 0; i < 3; i++) {
    p.p(blok(22, 100 + i * 104, 436, 100, 3), p.lin(22, 100 + i * 104, 458, 200 + i * 104, [0, '#eccb9a'], [0.5, '#d8ac72'], [1, '#b98247']));
    for (let k = 0; k < 7; k++) p.l(`M24 ${114 + i * 104 + k * 13}C140 ${106 + i * 104 + k * 13 + los(i + k) * 8} 300 ${122 + i * 104 + k * 12} 456 ${110 + i * 104 + k * 13}`, '#9c6b38', 1.6, { o: 0.45 });
    p.p(blok(22, 194 + i * 104, 436, 7), '#7a4f26', { o: 0.7 }).l(`M24 ${101 + i * 104}H456`, '#fbe6c4', 2.4, { o: 0.8 });
  }
});
const verflaag = teken('vak-verflaag', (p) => {
  for (let i = 0; i < 3; i++) {
    const y = 100 + i * 104;
    p.p(blok(22, y, 436, 97), p.lin(22, y, 458, y + 100, [0, '#6cb9ec'], [0.5, '#2f8fd2'], [1, '#1d6aa8']));
    for (let k = 0; k < 9; k++) p.l(`M24 ${y + 8 + k * 10}C160 ${y + 4 + k * 10 + los(k) * 5} 300 ${y + 11 + k * 10} 456 ${y + 7 + k * 10}`, k % 2 ? '#a9dcf7' : '#185a90', 1.6, { o: 0.4 });
    p.p(blok(22, y + 93, 436, 7), '#123f66');
  }
});
/** A lane of paint on plank `i` up to `x`, its end ragged as the bristles left it. */
const baan = (id: string, i: number, x: number) => {
  const y = 25 + i * 26;
  const rand = Array.from({ length: 9 }, (_, k) => `L${r1(x + (k % 2 ? 1.6 : -1.6) * los(k + i))} ${r1(y + k * 3.1)}`).join('');
  return x > 6 && (
    <>
      <clipPath id={`vak-${id}`}><path d={`M5 ${y}${rand}L5 ${y + 25}Z`} /></clipPath>
      <g clipPath={`url(#vak-${id})`}>{verflaag()}</g>
    </>
  );
};

/** The tuft of a small brush, its middle at the ferrule, the hairs to the left; `b` bends them as it goes. */
const haren = (b: number) => (
  <>
    <path d="M0 -4.4H9V4.4H0Z" fill="#c4ced4" /><path d="M0 1H9V4.4H0Z" fill="#7d8b94" />
    <path d={`M0 -4.4Q-8 -5.6 ${r1(-17)} ${r1(b - 1)}Q-9 5.4 0 4.4Z`} fill="#c49a5a" />
    <path d={`M-7 -4.900Q-12 -4 -17.5 ${r1(b - 1)}Q-11 5.2 -6 4.700Z`} fill="#2478bd" />
  </>
);
const lijst = teken('vak-lijst', (p) => {
  p.p('M20 120H460V400H20Z', p.lin(20, 120, 460, 400, [0, '#f5f2ea'], [1, '#dcd6c8'])).p('M20 306H460V352H20Z', p.lin(0, 306, 0, 352, [0, '#fdfefe'], [0.5, '#e8edf0'], [1, '#bcc7cd'])).l('M20 308H460', '#ffffff', 3).p('M20 352H460V362H20Z', '#9aa7ae').p('M20 362H460V400H20Z', p.lin(0, 362, 0, 400, [0, '#8a5a30'], [1, '#c48f50']));
});
const lijstverf = teken('vak-lijstverf', (p) => p.p('M20 306H460V352H20Z', p.lin(0, 306, 0, 352, [0, '#5fb0e8'], [0.4, '#2f8fd2'], [1, '#1b5f98'])).l('M20 316H460M20 330H460M20 343H460', '#bfe2f8', 1.8, { o: 0.5 }));

export default {
  // "de kwast": the paint brush — long strokes along the grain of the wood, the hairs trail behind the hand.
  'w.kwast': () => (
    <Film ms={3800} draw={(t) => {
      const [x, y, h] = langs(t, [0, -4, 36, 6], [0.05, 4, 40, 0], [0.4, 82, 40, -5], [0.45, 86, 34, -8], [0.55, 6, 62, 6], [0.6, 4, 66, 0], [0.93, 62, 66, -4], [1, 64, 66, -4]);
      return (
        <g className="echt">
          {planken()}
          {baan('verf0', 0, t < 0.4 ? x + 4 : 115)}
          {baan('verf1', 1, t < 0.58 ? 0 : x + 4)}
          <g transform={zet(x, y, h)}>
            <g transform="scale(.62) translate(-15 -76)">{kwast()}</g>
            <Vat op={[34, -23]} as={-32} s={0.94} arm={[34, 66]} wie={BRAM} />
          </g>
        </g>
      );
    }} />
  ),

  // "het penseel": the small brush — held like a pen, it draws a line of paint along the skirting board.
  'w.penseel': () => (
    <Film ms={3600} draw={(t) => {
      const [x, y] = langs(t, [0, 2, 72], [0.06, 6, 82], [0.44, 46, 82], [0.5, 47, 76], [0.56, 44, 82], [0.95, 70, 82], [1, 70, 82]);
      const klaar = langs(t, [0, 4], [0.06, 6], [0.44, 46], [0.56, 46], [0.95, 70], [1, 70])[0];
      return (
        <g className="echt">
          {lijst()}
          <Tot id="lijst" w={klaar + 23}>{lijstverf()}</Tot>
          <g transform={zet(x, y)}>
            <g transform="translate(12 -11.6) rotate(-44)">{haren(4)}</g>
            <WritingHand x={17} y={-16.5} scale={0.8} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={70} pen={[PAL.wood, PAL.woodShade]} tip="#c4ced4" end={PAL.cardDark} len={76} />
          </g>
        </g>
      );
    }} />
  ),

  // "de mixer": the mortar mixer — both hands on it, its spiral turns in the tub and goes up and down through the mortar.
  'w.mixer': () => (
    <Film ms={3600} draw={(t) => {
      const u = 1 - (1 - t) ** 1.6;
      const y = -30 * (1 - zacht(t, 0, 0.2)) - 6 * Math.sin(u * Math.PI * 4) ** 2 * (t < 0.2 ? 0 : 1);
      const draai = t < 0.14 ? 0 : ((u * 9) % 1) * 40;
      return (
        <g className="echt" transform="translate(6 10.5) scale(.9)">
          {kuip()}
          <clipPath id="vak-diep"><path d="M0 -60H120V73C90 77 30 77 0 73Z" /></clipPath>
          <g clipPath="url(#vak-diep)">
            <g transform={zet(0, y)}>
              {spindelas()}
              <linearGradient id="vak-op" x1="0" y1="44" x2="0" y2="54" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#000" /><stop offset="1" stopColor="#fff" /></linearGradient>
              <mask id="vak-spiraal"><path d="M40 44H80V80H40Z" fill="url(#vak-op)" /></mask>
              <g mask="url(#vak-spiraal)"><g transform={zet(0, -draai / 4)}>{spiraal()}</g></g>
            </g>
          </g>
          {t > 0.15 && [0, 1, 2].map((i) => { const a = u * 40 + i * 2.1; return <path key={i} d={`M${r1(60 + 25 * Math.cos(a))} ${r1(71 + 4.6 * Math.sin(a))}Q${r1(60 + 28 * Math.cos(a + 0.5))} ${r1(71 + 5.4 * Math.sin(a + 0.5))} ${r1(60 + 25 * Math.cos(a + 1))} ${r1(71 + 4.6 * Math.sin(a + 1))}`} fill="none" stroke="#dcd8cd" strokeWidth="1.8" strokeLinecap="round" opacity=".8" />; })}
          {kuipVoor()}
          <g transform={zet(0, y)}>
            {mixerHuis()}
            {[0, 1].map((k) => <g key={k} transform={k ? "translate(120 0) scale(-1 1)" : undefined}><Vat v="kam" op={[90, 7.5]} as={0} s={0.86} arm={[10, -80]} wie={HENK} /></g>)}
          </g>
        </g>
      );
    }} />
  ),

  // "de roerstok": the stirring stick — it goes round over the bottom of the paint, so that all of it gets mixed.
  'w.roerstok': () => (
    <Film ms={3600} draw={(t) => {
      const a = -t * 2 * Math.PI * 3;
      const [x, y] = [11 * (Math.cos(a) - 1), 2.6 * Math.sin(a)];
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {verfemmer()}
          {[0, 1].map((i) => <path key={i} d={`M${r1(56 + x)} ${r1(64 + y)}Q${r1(48 - i * 6)} ${r1(60 + i * 3)} ${r1(60 - x * 1.4 - i * 9)} ${r1(63 - y * 1.5 + i * 1.5)}`} fill="none" stroke="#a9dcf7" strokeWidth="1.3" opacity=".8" />)}
          <g className="echt" transform={zet(x, y, 9 * Math.cos(a) - 9, [62, 64])}>
            {roerlat()}
            <Vat v="sleutel" op={[69, 21]} as={-77} s={0.9} arm={[64, 14]} wie={AMINA} />
          </g>
          <ellipse cx={r1(61 + x)} cy={r1(65 + y)} rx="8" ry="2.4" fill={PAL.skyShade} />
          {verfrand()}
        </g>
      );
    }} />
  ),

  // "afplakken": to mask — the tape comes off the turning roll on to the skirting board; then the wall is painted.
  'w.afplakken': () => (
    <g>
      {plakmuur()}
      <Film ms={4200} draw={(t) => {
        const x = -62 * (1 - langs(t, [0, 0], [0.26, 0.4], [0.32, 0.46], [0.62, 1], [1, 1])[0]);
        // The paint comes after the tape, lane by lane
        const verf = langs(t, [0, 0], [0.66, 0], [0.95, 60], [1, 60])[0];
        return (
          <g className="echt">
            {verf > 0 && <Tot id="muurverf" w={24 + verf}>{plakverf()}</Tot>}
            <Tot id="tape" x={5} w={Math.max(0, 80 + x)}>{plakstrook()}</Tot>
            <g transform={zet(x, 0)}>
              <g transform={`rotate(${r1((x / 13) * 57.3)} 85.5 79)`}>{plakrol()}</g>
              <Vat v="fles" op={[90, 81]} as={-100} s={0.7} arm={[60, 26]} wie={JADA} />
            </g>
          </g>
        );
      }} />
    </g>
  ),

  // "lijmen": to glue — a hand squeezes the bottle: the bead of glue comes out of the nozzle.
  'w.lijmen': () => (
    <g>
      <g transform="translate(120 0) scale(-1 1)">{lijmblok()}</g>
      <Film ms={3200} draw={(t) => {
        const x = -32 * (1 - langs(t, [0, 0], [0.1, 0], [0.92, 1], [1, 1])[0]);
        return (
          <g className="echt">
            <g transform="translate(120 0) scale(-1 1)">
              <Tot id="lijm" w={78 + x}>{lijmstreep()}</Tot>
              <g transform={zet(x, 0)}>{lijmfles()}</g>
            </g>
            <g transform={zet(-x, 0)}>
              <Vat v="knijpfles" op={[36.5, 31]} as={-122} s={1.25} arm={[0, -60]} wie={AMINA} />
            </g>
          </g>
        );
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
