import type { Expr } from '../../components/Faces';
import { Boord, Ear, Helm, Neck, KRUIN, Skin, lokken, type Trekken } from '../../components/Kop';
import { PAL, SKIN } from '../kit';
import { Gezicht, type Gevoel } from './kop';

/**
 * The head of a stranger: a grown man who is not one of the cast (the bailiff, the lawyer, a visitor).
 * The same turned head and the same feelings as the cast, with his own short dark hair, combed to the
 * side, and dark brows. He had no face until 23 December 2026: the owner sent the man beside Bram on
 * "wegwijzen" as a picture that was not right. In the 120 x 140 character box, the neck base at (60, 96).
 */

const HAIR = '#33261f';
const DONKER = [HAIR, '#6b5446', '#1c130e', '#574238'];
/** The hair of a second stranger. */
export const BLOND = ['#b98a4a', '#7d5a2c', '#7d5a2c', '#ecc98c'];
const OWN: Trekken = { brow: '#2e2019', bw: 2.4, iris: '#5b4030', lip: '#94523f' };

export function VreemdeKop({ expr = 'neutral', emotion, gaze, look = 'r', helm = false, talk, haar = DONKER }: {
  expr?: Expr; emotion?: Gevoel; gaze?: [number, number];
  /** Which way the head is turned. */
  look?: 'l' | 'r';
  /** A colleague at work: a blue hard hat and the collar of a work shirt. */
  helm?: boolean;
  /** Mouth open, mid-word. */
  talk?: boolean;
  /** Another man: his hair, its edge, its dark and light locks. */
  haar?: typeof DONKER;
}) {
  const [k, rand, diep, licht] = haar;
  return (
    <g transform={look === 'l' ? 'translate(120 0) scale(-1 1)' : undefined}>
      <path transform={KRUIN} d="M41.8 41C38.6 49 39.4 58 43.4 65L48 61L49 42Z" fill={k} stroke={rand} strokeWidth="2" paintOrder="stroke" />
      <Neck who="henk" />
      {helm && <Boord c={PAL.line} d={PAL.steel} doek={PAL.steel} hals={SKIN.henk[0]} />}
      <Skin who="henk" />
      <Ear who="henk" />
      <Gezicht own={OWN} skin={SKIN.henk[0]} expr={expr} emotion={emotion} mouth={talk ? 'open' : undefined} gaze={gaze && (look === 'l' ? [Math.abs(gaze[0]), gaze[1]] : gaze)} />
      {helm ? (
        <>
          <path d="M41.2 45.6H49.8C49.8 50 49.6 54.4 48.6 58.6L47.4 57.6C46.8 54.8 45.2 53 42.6 53.3C41.4 51 41 48.6 41.2 45.6Z" fill={HAIR} />
          <Helm hat={[PAL.blue, PAL.blueShade, PAL.blueShade, PAL.blueLight]} />
        </>
      ) : (
        <g transform={KRUIN}>
          <path d="M41.8 52.6C39.2 44.6 41.2 34.4 50.6 30C60 26 72.4 28 76.8 37C78.4 40.8 78.4 45.4 77.2 49.6C75.8 45.6 73.6 42.8 70 41.8C64 42.4 57 42.8 52 41.4C49.6 44.6 49.6 48.6 49.4 52.8L48.4 57.4C47.4 53.8 45 51.6 41.8 52.6Z" fill={k} stroke={rand} strokeWidth="2" paintOrder="stroke" strokeLinejoin="round" />
          {lokken([44, 40, 49, 29, 63, 26, 75.6, 38], [51, 41, 56, 39, 66, 38, 76.6, 47], 16, [diep, licht], 0.5)}
          {lokken([42, 51.8, 40.8, 46, 42, 39, 46, 35], [48.8, 54, 48.8, 48, 49.4, 44, 51, 41], 10, [diep, licht], 0.5)}
        </g>
      )}
    </g>
  );
}

/** What a stranger wears when he is not at the office (a customer, a passer-by): a jumper in this colour and its shade. */
export const TRUI: [string, string] = [PAL.clay, PAL.clayShade];
/** The thief's and the robber's dark jacket. */
export const JAS: [string, string] = ['#5d6a76', PAL.slate];

/** The same head with the hood up: his face in the opening, the cloth round it (its colour and shade). */
export function Capuchon({ c: [c, shade], expr = 'neutral', emotion, gaze }: { c: [string, string]; expr?: Expr; emotion?: Gevoel; gaze?: [number, number] }) {
  return (
    <>
      <path d="M37 60C36 38 46 25 60.6 25C75 25 83 38 82 56C81.6 68 80 77 77 84L84 97C70 104 48 104 34 97L41 82C38.4 75 37.4 68 37 60Z" fill={shade} />
      <Skin who="henk" />
      <path d="M44 60C43 44 52 35 62 35.4C72 36 77.6 44 77.4 53C70 45.6 55 45.6 48 56L46 64Z" fill={HAIR} />
      <Gezicht own={OWN} skin={SKIN.henk[0]} expr={expr} emotion={emotion} gaze={gaze} />
      <path fillRule="evenodd" d="M37 60C36 38 46 25 60.6 25C75 25 83 38 82 56C81.6 68 80 77 77 84L84 97C70 104 48 104 34 97L41 82C38.4 75 37.4 68 37 60ZM46.6 60C46.4 71 51 80.6 59.6 85.6C64 87.6 68 86.4 70.6 83C75.4 77 77.6 67 77.8 56C78 45 72.6 38.4 63.6 38.4C53.6 38.4 46.8 47 46.6 60Z" fill={c} />
      <path d="M72.4 29.4C79 34.4 82.6 44 82 56C81.6 68 80 77 77 84L84 97C80 99.2 75 100.6 70 101.4C72 95 72 89 70.6 83C75.4 77 77.6 67 77.8 56C78 48 75.4 42.4 71 40C73 37 73.4 33 72.4 29.4Z" fill={shade} />
    </>
  );
}

/** The same head in a balaclava: only his eyes and brows show. */
export function Bivakmuts() {
  return (
    <>
      <path d="M43.4 52C43.4 41 49 34 60 34C72 34 77.2 43 76.6 55V70H45Z" fill={SKIN.henk[0]} />
      <Gezicht own={OWN} skin={SKIN.henk[0]} emotion="angry" />
      <path fillRule="evenodd" d="M38.6 58C37.4 38 46.4 26.6 60.4 26.6C74 26.6 81.4 38 80 57C79.4 60.6 79.6 63 79 68C78 77 75 83 72 86.6L73.6 99C66 102.4 54 102.4 46 99L46.6 83C41.6 77 39.2 68 38.6 58ZM48.8 50.6C47.6 53.6 47.4 60 48.6 64.8C57 66.8 68 66.6 76 64.2C77 60 77 54.4 76 50C67 48 57 48.2 48.8 50.6Z" fill={PAL.ink} stroke={PAL.steel} strokeWidth="2" paintOrder="stroke" />
    </>
  );
}
