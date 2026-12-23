import type { Expr } from '../../components/Faces';
import { Ear, Helm, Neck, Skin, ln, type Trekken } from '../../components/Kop';
import { PAL, SKIN } from '../kit';
import { Gezicht, type Gevoel } from './kop';

/**
 * The head of a stranger: a grown man who is not one of the cast (the bailiff, the lawyer, a visitor).
 * The same turned head and the same feelings as the cast, with his own short dark hair, combed to the
 * side, and dark brows. He had no face until 23 December 2026: the owner sent the man beside Bram on
 * "wegwijzen" as a picture that was not right. In the 120 x 140 character box, the neck base at (60, 96).
 */

const HAIR = '#33261f';
const OWN: Trekken = { brow: '#2e2019', bw: 2.4, iris: '#5b4030', lip: '#94523f' };

export function VreemdeKop({ expr = 'neutral', emotion, gaze, look = 'r', helm = false }: {
  expr?: Expr; emotion?: Gevoel; gaze?: [number, number];
  /** Which way the head is turned. */
  look?: 'l' | 'r';
  /** A colleague at work: a blue hard hat and the collar of a work shirt. */
  helm?: boolean;
}) {
  return (
    <g transform={look === 'l' ? 'translate(120 0) scale(-1 1)' : undefined}>
      <path d="M41.8 41C38.6 49 39.4 58 43.4 65L48 61L49 42Z" fill={HAIR} stroke="#6b5446" strokeWidth="2" paintOrder="stroke" />
      <Neck who="henk" />
      {helm && <path d="M50.4 91.6C52.6 95.6 56 99.4 60 102.4L54.4 108L45.4 95ZM69.6 91.6C68.4 95.6 66 99.6 63.4 102.2L67.6 107.4L74 94.4Z" fill={PAL.line} />}
      <Skin who="henk" />
      <Ear who="henk" />
      <Gezicht own={OWN} shade={SKIN.henk[1]} expr={expr} emotion={emotion} gaze={gaze && (look === 'l' ? [Math.abs(gaze[0]), gaze[1]] : gaze)} />
      {helm ? (
        <>
          <path d="M41.2 45.6H48.4C48 50 47.4 53.6 45.6 57.2L42.6 55.4C41.4 52.4 41 49 41.2 45.6Z" fill={HAIR} />
          <Helm hat={[PAL.blue, PAL.blueShade, PAL.blueShade, PAL.blueLight]} />
        </>
      ) : (
        <>
          <path d="M41.8 57.6C38.8 45.6 41.2 34.4 50.6 30C60 26 72.4 28 76.8 37C78.4 40.8 78.4 45.4 77.2 49.6C75.8 45.6 73.6 42.8 70 41.8C64 42.4 57 42.8 52 41.4C49.6 44.6 48.6 48.6 48 52.8L45.8 57.8Z" fill={HAIR} stroke="#6b5446" strokeWidth="2" paintOrder="stroke" strokeLinejoin="round" />
          {ln('M48.6 36.4C54.6 31.8 62.4 31 69.8 33.8M53 38.2C59 35.6 65.6 35.6 72 37.8', '#5a4639', 1.3)}
        </>
      )}
    </g>
  );
}

/** What a stranger wears when he is not at the office (a customer, a passer-by): a jumper in this colour and its shade. */
export const TRUI: [string, string] = [PAL.clay, PAL.clayShade];
/** The thief's and the robber's dark jacket. */
export const JAS: [string, string] = [PAL.steelDark, PAL.slate];

/** The same head with the hood up: his face in the opening, the cloth round it (its colour and shade). */
export function Capuchon({ c: [c, shade], expr = 'neutral', emotion, gaze }: { c: [string, string]; expr?: Expr; emotion?: Gevoel; gaze?: [number, number] }) {
  return (
    <>
      <path d="M37 60C36 38 46 25 60.6 25C75 25 83 38 82 56C81.6 68 80 77 77 84L84 97C70 104 48 104 34 97L41 82C38.4 75 37.4 68 37 60Z" fill={shade} />
      <Skin who="henk" />
      <path d="M44 60C43 44 52 35 62 35.4C72 36 77.6 44 77.4 53C70 45.6 55 45.6 48 56L46 64Z" fill={HAIR} />
      <Gezicht own={OWN} shade={SKIN.henk[1]} expr={expr} emotion={emotion} gaze={gaze} />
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
      <Gezicht own={OWN} shade={SKIN.henk[1]} emotion="angry" />
      <path fillRule="evenodd" d="M38.6 58C37.4 38 46.4 26.6 60.4 26.6C74 26.6 81.4 38 80 57C79.4 60.6 79.6 63 79 68C78 77 75 83 72 86.6L73.6 99C66 102.4 54 102.4 46 99L46.6 83C41.6 77 39.2 68 38.6 58ZM48.8 50.6C47.6 53.6 47.4 60 48.6 64.8C57 66.8 68 66.6 76 64.2C77 60 77 54.4 76 50C67 48 57 48.2 48.8 50.6Z" fill={PAL.ink} stroke={PAL.steel} strokeWidth="2" paintOrder="stroke" />
    </>
  );
}
