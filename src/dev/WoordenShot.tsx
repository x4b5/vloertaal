import { WordPicture } from '../pictures';
import { pictureWords } from '../lib/learnPages';
import { wordSlug } from '../lib/wordMedia';

/** /?shot=woorden: every picture of the word lists for search engines, for scripts/icons/make-woorden.cjs.
 * &van=0&tot=60: a part of them, because all pictures on one page draw very slowly. */
export function WoordenShot() {
  const q = new URLSearchParams(location.search);
  const all = pictureWords();
  return (
    <div id="woorden" data-totaal={all.length} style={{ display: 'flex', flexWrap: 'wrap' }}>
      {all.slice(Number(q.get('van') ?? 0), Number(q.get('tot') ?? all.length)).map((w) => (
        <div key={w.id} data-id={w.id} data-slug={wordSlug(w.nl)} style={{ width: 160, height: 160, padding: 8, boxSizing: 'border-box', background: '#fffdf8' }}>
          <WordPicture id={w.id} emoji={w.emoji} size={144} />
        </div>
      ))}
    </div>
  );
}
