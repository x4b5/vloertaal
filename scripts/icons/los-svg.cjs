/**
 * In the page: an <svg> as a file of its own, with the gradients it uses (the soft light of
 * src/pictures/licht.ts keeps them apart from the drawing) and without the app's classes and styles.
 * Given to the page as text by make-welkom.cjs and make-icons.cjs.
 */
module.exports = function losSvg(svg, viewBox) {
  const NS = 'http://www.w3.org/2000/svg';
  const uses = (html) => [...html.matchAll(/url\((?:&quot;|["'])?#([^)"'&]+)/g)].map((m) => m[1]);
  const s = svg.cloneNode(true);
  s.querySelectorAll('defs').forEach((d) => d.remove());
  const have = new Set();
  let todo = uses(s.innerHTML);
  let defs = '';
  while (todo.length) {
    const id = todo.pop();
    if (have.has(id)) continue;
    have.add(id);
    if (s.querySelector(`[id="${id}"]`)) continue;
    const el = document.getElementById(id);
    if (!el) throw new Error(`no gradient ${id}`);
    defs += el.outerHTML;
    todo = todo.concat(uses(el.outerHTML));
  }
  let out = `<defs>${defs}</defs>${s.innerHTML}`;
  [...have].sort((a, b) => b.length - a.length).forEach((id, i) => { out = out.split(`"${id}"`).join(`"${i.toString(36)}_"`).split(`#${id})`).join(`#${i.toString(36)}_)`).split(`#${id}&quot;`).join(`#${i.toString(36)}_&quot;`); });
  out = out.replace(/ (class|style|data-[\w-]+|aria-hidden)="[^"]*"/g, '').replace(/&quot;/g, '').replace(/(\d\.\d\d)\d+/g, '$1');
  // Groups that only carried a class
  for (let was = ''; was !== out;) { was = out; out = out.replace(/<g><\/g>/g, '').replace(/<g>((?:(?!<\/?g[ >]).)*)<\/g>/g, '$1'); }
  return `<svg xmlns="${NS}" viewBox="${viewBox}">${out}</svg>\n`;
};
