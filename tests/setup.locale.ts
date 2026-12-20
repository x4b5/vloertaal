/**
 * The tests run with an English phone, on every machine. Node gives the tests a `navigator` whose
 * language is the computer's own (nl-NL on a Mac set to Dutch), and the app reads it as the phone's
 * language: a Dutch phone skips the guess page ("Polski?", src/lib/langGuess.ts). GitHub's runners
 * are English, so there the tests passed and on a Dutch laptop three failed (20 December 2026).
 * A test that wants another phone language still stubs `navigator` itself (vi.stubGlobal).
 */
if (typeof navigator !== 'undefined') {
  Object.defineProperty(navigator, 'language', { value: 'en-US', configurable: true });
  Object.defineProperty(navigator, 'languages', { value: ['en-US'], configurable: true });
}
