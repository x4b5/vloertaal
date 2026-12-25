import type { CharacterId } from '../components/Characters';
import { ARMEN } from './bustBody';
import { vinger } from './hand';
import { BUST_SLEEVE, Hand, SKIN, limb, r1, type BustArms, type Pt } from './kit';

/** Arms and hands in front of a bust (`arms`): only the word pictures use them, so the start of the app does without. */
function BustArmsArt({ who, arms }: { who: CharacterId; arms: BustArms }) {
  const skin = SKIN[who];
  const [s] = skin;
  const [cloth, cuff] = BUST_SLEEVE[who];
  const bare = who === 'jada';
  /** A forearm from a to b, `w` wide at a: sleeve (or bare skin) with a darker cuff at b. */
  const fore = (a: Pt, b: Pt, w = 13) => {
    const h = r1((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI);
    const n = r1(w * 0.44);
    return (
      <>
        <path d={limb(a, b, w, w * 0.8)} fill={bare ? s : cloth} />
        {/* The sleeve's end: the dark opening and the hem round it, open to the hand */}
        {!bare && (
          <g transform={`translate(${b[0]} ${b[1]}) rotate(${h})`}>
            <path d={`M-1 ${-n}H${r1(w * 0.42)}V${n}H-1Z`} fill={cloth} />
            <ellipse cx={r1(w * 0.42)} rx={r1(w * 0.12)} ry={n} fill={cuff} />
            <ellipse cx={r1(w * 0.44)} rx={r1(w * 0.08)} ry={r1(n * 0.86)} fill="#0c1218" opacity=".5" />
            <path className="pic-fine" d={`M${r1(w * 0.24)} ${-n}Q${r1(w * 0.38)} 0 ${r1(w * 0.24)} ${n}`} fill="none" stroke={cuff} strokeWidth=".8" />
          </g>
        )}
      </>
    );
  };
  /** The near arm across the chest, its fingers round the other upper arm. */
  const over = () => (
    <>
      <path d={limb([28.6, 107], [23.4, 126], 15.6, 14)} fill={bare ? s : cloth} />
      {bare && <path d={limb([28.8, 106], [25.6, 116], 16, 15.4)} fill={cloth} />}
      <path d="M36.4 107Q35.4 114 33 119" fill="none" stroke={bare ? skin[1] : cuff} strokeWidth="1.6" strokeLinecap="round" />
      <path d={limb([24, 126], [81, 113.6], 16.6, 13.6)} fill={bare ? skin[1] : cuff} />
      {fore([24, 126.4], [81, 114], 15)}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={vinger([[84, 109.6 + i * 3.2], [89, 108.2 + i * 3.2], [94, 108.4 + i * 3.3], [98.6 - i * 0.7, 111 + i * 3.4]], 5)} fill={s} stroke={skin[1]} strokeWidth="1" paintOrder="stroke" />
      ))}
      <path d="M79 108.4Q84 105.4 88.4 107V121.6Q84 121.6 80.4 119.6Z" fill={s} />
    </>
  );
  switch (arms) {
    case 'crossed':
      // One forearm goes behind the other and under the far upper arm; the front one's fingers lie round
      // the near upper arm (the owner, 24 December 2026: no loose flat hand, no stump).
      return (
        <g>
          <path d={limb([97, 126], [42, 110], 14, 12)} fill={bare ? skin[1] : cuff} />
          {over()}
        </g>
      );
    case 'shrug':
      return (
        <g>
          {/* Both forearms out from the elbows, the open hands palm up beside the shoulders */}
          {fore([27, 134], [18, 108], 13)}
          <Hand pose="side" x={18} y={108} rotate={-60} scale={0.64} skin={skin} />
          {fore([93, 134], [102, 108], 13)}
          <Hand pose="side" x={102} y={108} rotate={60} scale={0.64} skin={skin} mirror />
        </g>
      );
    // An arm from the shoulder, like a Reach (see BustBody)
    case 'forehead':
      return null;
    case 'clutch':
      // The hand round the other upper arm, as the front arm of 'crossed'
      return over();
    case 'raised':
    default:
      return (
        <g>
          {fore([25, 136], [21, 104], 13)}
          {fore([95, 136], [99, 104], 13)}
          <Hand pose="open" x={21} y={106} rotate={-6} scale={0.62} skin={skin} mirror />
          <Hand pose="open" x={99} y={106} rotate={6} scale={0.62} skin={skin} />
        </g>
      );
  }
}

ARMEN.art = BustArmsArt;
