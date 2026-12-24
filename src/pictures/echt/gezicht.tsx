import { useId, type ReactNode } from 'react';
import { huid, Features, Neck, Skin, ln, FACE, type Trekken } from '../../components/Kop';
import { PAL, SKIN } from '../kit';

/** A part of a face, large on a round card: what `children` draws, `zoom` times as big, with (x, y) in the middle. */
export function Uitsnede({ x, y, zoom, children, over }: { x: number; y: number; zoom: number; children: ReactNode; over?: ReactNode }) {
  const id = `uit-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <g>
      <clipPath id={id}><circle cx="60" cy="60" r="50" /></clipPath>
      <g clipPath={`url(#${id})`}>
        <circle cx="60" cy="60" r="50" fill="#dfeaf2" />
        <g transform={`translate(60 60) scale(${zoom}) translate(${-x} ${-y})`}>{children}</g>
      </g>
      {over}
    </g>
  );
}

/** An ear from the side, large: the rim, the fold inside it, the hollow and the lobe, on `skin`. */
export function Oor({ skin }: { skin: string }) {
  const h = huid(skin);
  return (
    <g>
      <path d="M52 47C49 26 62 12 78 14C96 16 104 32 101 50C99 64 88 70 84 82C81 93 74 100 65 98C56 96 53 86 54 74Z" fill={skin} />
      <path d="M57 45C56 31 66 21 77 22C90 24 96 36 93 49C91 60 80 67 77 79C75 87 70 90 66 88C62 82 66 74 64 66C60 60 57 54 57 45Z" fill={h.schaduw} opacity=".75" />
      <path d="M63 42C66 31 77 29 83 36C89 44 84 54 78 60C72 66 74 74 70 80C67 74 70 68 67 62C64 57 61 50 63 42Z" fill={h.diep} opacity=".5" />
      <path d="M66 56C74 54 77 47 74 40C80 38 85 44 83 51C80 60 72 64 72 72C68 68 69 62 66 56Z" fill={skin} opacity=".85" />
      <path d="M53 58C57 56 62 59 63 65C63 71 58 74 54 72Z" fill={skin} />
      {ln('M60 25C66 18 75 16 83 19C93 23 98 33 97 45', h.licht, 3, 0.75)}
      {ln('M60 90C63 94 68 94 72 90', h.licht, 3.4, 0.6)}
      {ln('M57 45C56 31 66 21 77 22C90 24 96 36 93 49', h.diep, 1.8, 0.55)}
    </g>
  );
}

const OMA: Trekken = { brow: '#a7adb3', bw: 1.8, iris: '#5f7f8f', lip: '#b0594f', lash: true, older: true };
const GRIJS = ['#c4cad0', '#9aa3ab', '#e4e8eb'];
/** Grandma's head: grey hair up in a bun, round glasses and pearl earrings. In the 120 x 140 character box, as the cast's. */
export function OmaKop() {
  return (
    <>
      <circle cx="54" cy="23" r="10.6" fill={GRIJS[0]} />
      {ln('M47 23C49 17 57 15 62 20M48 28C53 31 59 29 62 25', GRIJS[1], 1.4)}
      <path d="M41 60C36 46 39 32 52 28C66 24 80 32 80 50L77 58L48 66Z" fill={GRIJS[1]} />
      <Neck who="henk" />
      <Skin who="henk" />
      <Features own={OMA} skin={SKIN.henk[0]} f={{ ...FACE.pleased, cheeks: 0.7 }} look={[0.4, 0]} />
      {/* The hair combed back from the forehead, over the ear */}
      <path d="M41 66C36.6 50 38.6 35 50 29.4C62 24 77 28 80 42C80.6 46.6 79.8 51.6 78.4 56C77.6 48.6 74.4 42.6 68.6 40.4C61 39.8 52.8 43.4 49.6 50.6C48.4 56 47.8 62 46.4 67C44.4 68.6 42 68.4 41 66Z" fill={GRIJS[0]} />
      {ln('M44.4 62C42.6 50 44.6 40 53 34.4M48 54C49 44 55.6 37.4 65 35.6M58 31.4C66 30 73 33.4 76.6 40', GRIJS[1], 1.3)}
      {ln('M46 40C49 34.4 54 31.4 60 30.6', GRIJS[2], 1.8, 0.8)}
      <g fill="#fff" fillOpacity=".16" stroke="#7a4a86" strokeWidth="1.5">
        <circle cx="56.6" cy="60" r="6.6" />
        <ellipse cx="70.8" cy="60" rx="5" ry="6.4" />
      </g>
      {ln('M63.2 59.4Q64.6 58.2 65.8 59.4M50 59L45.4 60', '#7a4a86', 1.5)}
      <circle cx="44.8" cy="71.4" r="1.9" fill={PAL.white} stroke={PAL.line} strokeWidth=".7" />
    </>
  );
}
