import { WordPicture } from '../pictures';
import { pictureWords } from '../lib/learnPages';
import { wordSlug } from '../lib/wordMedia';

/** /?shot=woorden: every picture of the word lists for search engines, for scripts/icons/make-woorden.cjs. */
export function WoordenShot() {
  return (
    <div id="woorden" style={{ display: 'flex', flexWrap: 'wrap' }}>
      {pictureWords().map((w) => (
        <div key={w.id} data-id={w.id} data-slug={wordSlug(w.nl)} style={{ width: 160, height: 160, padding: 8, boxSizing: 'border-box', background: '#fffdf8' }}>
          <WordPicture id={w.id} emoji={w.emoji} size={144} />
        </div>
      ))}
    </div>
  );
}
