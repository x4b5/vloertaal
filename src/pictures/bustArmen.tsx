import type { CharacterId } from '../components/Characters';
import { ARMEN } from './bustBody';
import { Vinger, diep, type Huid } from './hand';
import { BUST_SLEEVE, Hand, SKIN, limb, r1, type BustArms, type Pt } from './kit';

/** The folded arms, drawn as one outline each: a round elbow, the muscle of the forearm, a thin wrist. */
const BOVENARM = 'M20.6 108C23 100.6 34 99.6 36.6 106.6C37 113 34.6 119 31.6 124.6C27 130 17.6 127.6 16.8 121.6C17 116.6 18.8 112.6 20.6 108Z';
const MOUWTJE = 'M20.4 108C23 100.6 34 99.6 36.8 106.6C37.2 110.4 36.6 113.6 35.8 117.2C30 119.6 23 118.6 18.2 115.6C18.8 113 19.4 110.6 20.4 108Z';
const VOORARM = 'M16.8 121C18 116 26 117.6 32 118.2C46 119.4 64 111 81 106.8C84.6 110.6 85.4 116.6 83.4 121.4C70 125 52 134.6 32 135.4C21.6 135.6 15.4 129 16.8 121Z';
const ANDERE_BOVENARM = 'M99.6 108C97 100.6 86 99.6 83.4 106.6C83 113 85.4 119 88.4 125.6C93 131 102.4 128.6 103.2 122.6C103 117 101.4 112.6 99.6 108Z';
const ANDERE_ARM = 'M103 123C102.4 131.6 95 134.6 87 132.6C70 128 52 121.6 38 118C33 114 34 106 40 104.4C54 105 76 111 90 115.6C97 117.6 102 119 103 123Z';

/** Arms and hands in front of a bust (`arms`): only the word pictures use them, so the start of the app does without. */
function BustArmsArt({ who, arms }: { who: CharacterId; arms: BustArms }) {
  const skin = SKIN[who];
  const [s] = skin;
  const huid: Huid = { s, sh: skin[1], lijn: diep(skin[1]) };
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
      <path d={BOVENARM} fill={bare ? s : cloth} />
      {/* The shade it throws on the arm and the chest behind it */}
      {[5.6, 3.6, 1.8].map((w) => <path key={w} d="M37 116.8C50 115 66 110.4 79 107" fill="none" stroke="#1a1410" strokeWidth={w} strokeLinecap="round" opacity=".1" />)}
      <path d={VOORARM} fill={bare ? s : cloth} />
      {bare
        ? <>
            <path d={MOUWTJE} fill={cloth} />
            <path d="M18.8 115.4Q27 119.4 35.8 116.8" fill="none" stroke={cuff} strokeWidth="1.6" strokeLinecap="round" />
            <path className="pic-fine" d="M21.6 127.4Q24 131 29 131.6M50 125.4Q62 122.6 72 118.6" fill="none" stroke={skin[1]} strokeWidth="1.1" strokeLinecap="round" opacity=".7" />
          </>
        : <>
            <path className="pic-fine" d="M22 121Q28 122.6 32.6 119M24 127Q31 127.4 36 121.6M27.6 132Q36 130.4 40.6 123M56 119.6Q58 123 57.4 126.6M66 116.6Q68.4 119.6 68 123" fill="none" stroke={cuff} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M68.6 108.6L73.8 106.8Q77.4 114.6 76 122.4L71 124Q72 116.2 68.6 108.6Z" fill={cuff} />
          </>}
      <path className="pic-fine" d="M36.4 107Q36 113 33 117.4" fill="none" stroke={bare ? skin[1] : cuff} strokeWidth="1.5" strokeLinecap="round" />
      {/* The hand on the other upper arm: its back towards us, the fingers bent round the arm */}
      {[3, 2, 1, 0].map((i) => {
        const y = 107.6 + i * 4.1;
        return <Vinger key={i} q={[[85, y + 0.6], [91, y - 0.8], [96.4, y - 0.2], [101.6 - Math.abs(i - 1.2) * 1.4, y + 2.6]]} w={5.7 - (i === 3 ? 0.8 : 0)} huid={huid} />;
      })}
      <path d="M72.6 108.4C77 105 83 103.4 88.4 104.4C89.4 106 89.8 107.6 89.6 109.6C90.6 111.4 90.4 113 89.4 114.2C90 116 89.4 117.6 88.2 118.6C88 120.8 86.8 122 85 122.4C81 123 77 122.2 73.6 121Z" fill={s} />
      <path d="M73.6 121C77 122.2 81 123 85 122.4C86.8 122 88 120.8 88.2 118.6C83 119.8 78 119 73.4 116.8Z" fill={skin[1]} opacity=".4" />
      <path className="pic-fine" d="M87 105.4Q89.4 107 88.6 109.4M88 110.6Q90 112 88.8 114.2M87.6 115.2Q89.2 116.6 87.8 118.6M78 109.4Q82 107.8 85.4 107.8M78 113.4Q82 112.2 86 112.4M78 117Q81.6 116.6 85 116.8" fill="none" stroke={huid.lijn} strokeWidth=".8" strokeLinecap="round" opacity=".4" />
    </>
  );
  switch (arms) {
    case 'crossed':
      // One forearm goes behind the other and under the far upper arm; the front one's fingers lie round
      // the near upper arm (the owner, 24 December 2026: no loose flat hand, no stump).
      return (
        <g>
          <path d={ANDERE_BOVENARM} fill={bare ? s : cloth} />
          <path d={ANDERE_ARM} fill={bare ? s : cloth} />
          {bare
            ? <path d="M84.6 104C92 101 99.6 104 101.6 116.4C96 119.6 89 119.6 84.4 117.6Z" fill={cloth} />
            : <path className="pic-fine" d="M98.6 120Q93 123 88.6 121.4M97 127Q90 127.6 85 124.4" fill="none" stroke={cuff} strokeWidth="1.3" strokeLinecap="round" />}
          <path className="pic-fine" d="M41 105.6C52 107.4 62 109.6 70 111.4" fill="none" stroke={bare ? skin[1] : cuff} strokeWidth="1" strokeLinecap="round" opacity=".6" />
          {over()}
        </g>
      );
    case 'shrug':
      return (
        <g>
          {/* Both forearms out from the elbows, the open hands palm up beside the shoulders */}
          {fore([27, 134], [18, 108], 13)}
          <Hand pose="palm" x={18} y={108} rotate={-60} scale={0.64} skin={skin} />
          {fore([93, 134], [102, 108], 13)}
          <Hand pose="palm" x={102} y={108} rotate={60} scale={0.64} skin={skin} mirror />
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
