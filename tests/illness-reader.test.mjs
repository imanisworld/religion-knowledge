import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pages } from '../scripts/library-collections.mjs';

const html = readFileSync('illness-explanations.html', 'utf8');
const source = readFileSync('research/illness-explanations/index.md', 'utf8');
const registry = JSON.parse(readFileSync('docs/research/claim-registry.json', 'utf8'));
const claims = Array.isArray(registry) ? registry : (registry.claims || registry.records || registry.entries || []);

test('illness source study is complete, qualified, and represented in the public reader', () => {
  assert.equal((source.match(/^## \d+\./gm) || []).length, 9);
  assert.equal((html.match(/<h2 id="illness-\d+"/g) || []).length, 9);
  assert.equal((html.match(/class="evidence-card"/g) || []).length, 6);
  assert.ok(html.includes('Sources and evidence limits'));
  assert.ok(html.includes('Some original-language and scholarly sources remain unchecked'));
  assert.ok(html.includes('This survey has not undergone an outside specialist review.'));
  assert.doesNotMatch(html, /\bowner\b|waived|PR #|claim registry|Editorial and verification gate/i);
  assert.ok(html.includes('Nineteenth-century'));
  assert.ok(!html.includes('github.com/'));
  for (const phrase of ['John 9:1–3', 'Sirach 38:1–15', 'Hippocratic', 'Feder', 'Koch']) {
    assert.ok(html.includes(phrase), 'Missing research passage: ' + phrase);
  }
});

test('illness registry preserves thirteen unique staged IDs with review limits', () => {
  const ids = claims.map(x => x.claim_id);
  assert.equal(new Set(ids).size, ids.length);
  const illness = claims.filter(x => x.claim_id?.startsWith('IL-'));
  assert.equal(illness.length, 13);
  assert.equal(illness.filter(x => x.status === 'verified').length, 4);
  assert.equal(illness.filter(x => x.status === 'verified_with_qualification').length, 9);
  assert.ok(illness.every(x => /independent review pending|external independent review pending|AI review|source check/i.test(x.reviewer + ' ' + x.notes)));
});

test('illness module is registered in library, build, and Search', () => {
  const search = JSON.parse(readFileSync('search-index.json', 'utf8'));
  const links = search.filter(x => x.doc === 'Illness Explanations');
  assert.equal(links.length, 9);
  assert.ok(links.every(x => x.url.startsWith('illness-explanations.html#illness-')));
  const siteScript = readFileSync('scripts/build-reader-site.mjs', 'utf8');
  assert.ok(pages.some(p=>p.href==='illness-explanations.html' && p.searchKey==='Illness Explanations' && !p.generated));
  assert.ok(readFileSync('dist/reader-site/illness-explanations.html','utf8').includes('id="illness-2"'));
  // Public HTML is retained, while internal source-control files are intentionally absent.
  assert.ok(!siteScript.includes("'research/illness-explanations'"));
  assert.ok(!readFileSync('scripts/build-reader-site.mjs','utf8').includes("copyDirectory("));
  const homepage = readFileSync('dist/reader-site/index.html', 'utf8');
  assert.ok(homepage.includes('href="illness-explanations.html"'));
  assert.ok(readFileSync('comparisons.html', 'utf8').includes('illness-explanations.html#illness-2'));
  assert.ok(html.includes('@media(max-width:730px)') && html.includes('grid-template-columns:1fr'));
});


const parityText = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/<[^>]*>/g, '')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*\x60]/g, '')
  .replace(/\s+/g, ' ').trim();

test('all six illness evidence cards retain source fields and links', () => {
  const rows = source.split('\n').filter(line => /^\| \[/.test(line))
    .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));
  const cards = [...html.matchAll(/<article class="evidence-card">([\s\S]*?)<\/article>/g)];
  assert.equal(rows.length, 6);
  assert.equal(cards.length, rows.length);
  for (let i = 0; i < rows.length; i++) {
    const [title, ...fields] = rows[i], card = cards[i][1];
    assert.equal(parityText(card.match(/<h3>(.*?)<\/h3>/)[1]), parityText(title));
    assert.equal(card.match(/href="([^"]+)"/)[1].replace(/&amp;/g, '&'),
      title.match(/\]\(([^)]+)\)/)[1]);
    assert.deepEqual([...card.matchAll(/<dt>(.*?)<\/dt>/g)].map(m => m[1]),
      ['What the source says', 'What this establishes', 'What it does not establish']);
    assert.deepEqual([...card.matchAll(/<dd>([\s\S]*?)<\/dd>/g)].map(m => parityText(m[1])),
      fields.map(parityText));
  }
});

test('all thirteen illness claims remain in mapped source and reader sections', () => {
  const sourceSections = [...source.matchAll(/^## (\d+)\. (.+)$/gm)];
  const readerSections = [...html.matchAll(/<h2 id="illness-(\d+)">([^<]+)<\/h2>/g)];
  const ids = claims.filter(x => x.claim_id.startsWith('IL-'));
  assert.equal(ids.length, 13);
  for (const claim of ids) {
    const loc = claim.public_locations.find(x => x.file === 'research/illness-explanations/index.md');
    assert.ok(loc, claim.claim_id);
    const section = Number(loc.anchor.match(/^#(\d+)-/)[1]);
    const i = section - 1;
    assert.equal(Number(sourceSections[i][1]), section);
    assert.equal(Number(readerSections[i][1]), section);
    let expected = claim.claim_text;
    if (claim.claim_id === 'IL-JOHN-001') expected = expected.replace(/done\.$/, 'done (Poirier 2006).');
    if (claim.claim_id === 'IL-SIRACH-001') expected = expected.replace(/punishment\.$/,
      'punishment; the Greek is generally harsher toward physicians (Zapff 2011).');
    if (claim.claim_id === 'IL-MARI-001') expected = expected.replace('Yitzhaq Feder (2019)',
      'Yitzhaq Feder [CRITICAL], “Tum’ah: Ritual Impurity or Fear of Contagious Disease?” (2019; updated 2026),');
    if (claim.claim_id === 'IL-TZARAAT-001') {
      expected = expected.replace('The biblical category ṣāraʿat', 'The biblical category');
    }
    const mdPart = source.slice(sourceSections[i].index, sourceSections[i + 1]?.index ?? source.length);
    const htmlPart = html.slice(readerSections[i].index, readerSections[i + 1]?.index ?? html.length);
    if (claim.claim_id === 'IL-TZARAAT-001') {
      assert.ok(parityText(mdPart).includes('ṣāraʿat') && parityText(htmlPart).includes('ṣāraʿat'));
    }
    assert.ok(parityText(mdPart).includes(parityText(expected)), claim.claim_id + ' research wording');
    assert.ok(parityText(htmlPart).includes(parityText(expected)), claim.claim_id + ' reader wording');
  }
});

test('illness citation coverage, evidence limits and discovery cannot silently regress', () => {
  const mdLinks = new Set([...source.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map(m => m[1]));
  const htmlLinks = new Set([...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(m => m[1].replace(/&amp;/g, '&')));
  assert.deepEqual([...htmlLinks].sort(), [...mdLinks].sort());
  for (const claim of claims.filter(x => x.claim_id.startsWith('IL-'))) {
    for (const item of [...claim.primary_sources, ...claim.secondary_sources]) {
      for (const [url] of item.locator.matchAll(/https?:\/\/[^\s<>"')\]]+/g)) {
        assert.ok(htmlLinks.has(url), claim.claim_id + ' citation ' + url);
      }
    }
  }
  assert.doesNotMatch(html, /\*\*Hippocratic treatise|\*De morbo sacro\*|\*On the Sacred Disease\*|\*Journal of the Ancient Near Eastern Society\*/);
  for (const url of ["https://www.bsw.org/filologia-neotestamentaria/vol-19-2006/day-and-night-and-the-sabbath-controversy-of-john-9/381/","https://www.bsw.org/filologia-neotestamentaria/vol-19-2006/day-and-night-and-the-sabbath-controversy-of-john-9/381/article-p115.html","https://www.bsw.org/biblica/vol-92-2011/sir-38-1-15-als-beispiel-der-verknuepfung-von-tradition-und-innovation-bei-jesus-sirach/473/article-p367.html","https://www.bsw.org/biblica/vol-92-2011/sir-38-1-15-als-beispiel-der-verknuepfung-von-tradition-und-innovation-bei-jesus-sirach/473/article-p356.html","https://www.biblegateway.com/passage/?search=Sirach+38%3A15&version=NRSVUE","https://bible.usccb.org/bible/sirach/0","https://www.jewishbible.org/articles/laws-of-tzaraat-in-leviticus-13-14-and-medical-leprosy/"]) assert.ok(htmlLinks.has(url), 'Missing verified citation '+url);
  for (const phrase of [
    'not a settled reading or a direct collation', 'manuscript texts have not been independently collated', 'completed around 175 BCE', 'not a source for current clinical guidance',
    'same English translation', 'paraphrase', 'Abstract-level check only',
    'The primary Mari tablets were not examined.',
    'This survey has not undergone an outside specialist review.'
  ]) assert.ok(parityText(html).includes(phrase), phrase);
  const headings = [...html.matchAll(/<h2 id="(illness-\d+)">([^<]+)<\/h2>/g)];
  const search = JSON.parse(readFileSync('search-index.json', 'utf8')).filter(x => x.doc === 'Illness Explanations');
  assert.deepEqual(search.map(x => [x.url, x.title]),
    headings.map(m => ['illness-explanations.html#' + m[1], m[2]]));
});
