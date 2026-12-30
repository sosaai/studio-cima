// Pubblica solo le pagine approvate e le risorse che utilizzano.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const out = path.join(__dirname, 'dist');
const pages = ['index.html', 'caso-studio/index.html'];
const assets = new Set(['robots.txt', 'sitemap.xml', 'llms.txt', 'fonts/instrument-serif-OFL.txt']);
const policies = ['privacy', 'cookie-policy', 'note-legali'];
// La cartella storica di Arnoga conserva i sorgenti del caso studio.
const sourcePath = file => path.join(__dirname, file.replace(/^caso-studio\//, 'lavori/arnoga/'));
const read = file => fs.readFileSync(sourcePath(file), 'utf8');

function dialog(id, body) {
  const title = id + '-titolo';
  assert.match(body, /<h2>/);
  const content = body.replace('<h2>', `<h2 id="${title}">`)
    .replace(/href="\/(privacy|cookie-policy|note-legali)\/?"/g, 'href="#$1"');
  return `<dialog id="${id}" class="pannello" aria-labelledby="${title}" data-nosnippet>
  <div class="pannello-interno">
    <button class="chiudi" type="button" aria-label="Chiudi" autofocus>×</button>
    ${content}
  </div>
</dialog>`;
}

// Le informative e il modulo mantengono un'unica fonte nel progetto.
const notices = policies.map(id => {
  const page = read(id + '/index.html');
  const body = page.match(/<main><section[^>]*>([\s\S]+?)<\/section>\s*<\/main>/)?.[1];
  assert.ok(body, 'Informativa assente: ' + id);
  return dialog(id, body.replace(/ class="(?!eyebrow")[^"]*"/g, '')
    .replace(/<(\/?)h2>/g, '<$1h3>').replace(/<(\/?)h1>/g, '<$1h2>'));
}).join('\n');
const brief = read('hotel-resort/index.html').match(/<section [^>]*id="progetto">([\s\S]+?)<\/section>/)?.[1];
assert.ok(brief?.includes('id="hotel-brief"'), 'Modulo di candidatura assente');
const project = dialog('progetto', brief);
const calculator = dialog('roi', read('roi.html.inc'));

fs.rmSync(out, {recursive: true, force: true});
for (const file of pages) {
  const panels = [file === 'index.html' ? project : '', calculator, notices].join('\n');
  const source = read(file);
  assert.ok(source.includes('<!-- pannelli -->'));
  const html = source.replace('<!-- pannelli -->', () => panels);
  for (const [, url] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    if (url.startsWith('/')) assert.ok(['/', '/caso-studio/'].includes(url), 'Link inatteso: ' + url);
    if (url.startsWith('#')) assert.ok(html.includes('id="' + url.slice(1) + '"'), 'Ancora mancante: ' + url);
  }
  for (const [, asset] of html.matchAll(/(?:href|src|poster|content)="(?:https:\/\/studio-cima\.it)?\/([\w./-]+\.(?:css|js|mp4|svg|jpe?g|woff2|webp|ico|png))(?:[?#][^"]*)?"/g)) {
    assets.add(asset);
  }
  const dest = path.join(out, file);
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  fs.writeFileSync(dest, html);
}

for (const file of assets) {
  assert.ok(!file.includes('..') && !file.endsWith('.html'));
  if (file.endsWith('.css')) {
    for (const [, asset] of read(file).matchAll(/url\(\s*["']?\/([\w./-]+)/g)) assets.add(asset);
  }
  const dest = path.join(out, file);
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  fs.copyFileSync(sourcePath(file), dest);
}
console.log(`Sito generato con ${pages.length} pagine e ${assets.size} risorse.`);
