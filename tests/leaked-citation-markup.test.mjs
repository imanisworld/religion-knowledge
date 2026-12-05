// Regression check: search-tool citation markup must not leak into published pages.
//
// A research tool once emitted citations as `<cite index="57-1">…</cite>`. Copied into
// canonical Markdown, that markup rendered as visible text on public readers, and it left
// copied wording without a named source. The signature is a `cite` element carrying a
// numeric `index` attribute ("N-N"), in raw, HTML-escaped or JSON-escaped form.
//
// Legitimate HTML citations (`<cite>Title</cite>`, `<cite class="…">`) do not match.
// Archived research records (docs/, which is never deployed) are out of scope: they may
// quote the leaked text verbatim as part of the audit trail.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const LEAK = /(?:<|&lt;|\\u003c|\\x3c)\s*cite\s+index\s*=\s*(?:\\?["']|&quot;|&#34;)?\s*\d+-\d+/i;

export function findLeaks(text) {
  const hits = [];
  const lines = String(text).split(/\r?\n/);
  lines.forEach((line, i) => {
    const m = line.match(LEAK);
    if (m) hits.push({ line: i + 1, match: m[0] });
  });
  return hits;
}

const TEXT_EXT = new Set(['.html', '.md', '.json', '.js', '.txt', '.xml']);
const ROOT_PUBLISHED = /^(?:[A-Z][A-Za-z_]+\.md|[a-z0-9-]+\.html|search-index\.json)$/;
const EXCLUDED_ROOT_MD = new Set(['README.md', 'CLAUDE.md', 'AGENTS.md', 'STATUS.md', 'TODO.md', 'CHANGELOG.md', 'CONTRIBUTING.md']);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (TEXT_EXT.has(path.extname(entry.name))) out.push(full);
  }
  return out;
}

function publishedFiles() {
  const root = fs.readdirSync('.').filter(name =>
    ROOT_PUBLISHED.test(name) && !EXCLUDED_ROOT_MD.has(name) && fs.statSync(name).isFile());
  return [
    ...root,
    ...walk('data/normalized/generated'),
    ...walk('app'),
    ...walk('research'),
    ...walk('dist/reader-site'),
  ];
}

test('detector flags leaked tool markup in raw, escaped and JSON forms', () => {
  for (const sample of [
    'Text <cite index="57-1">copied</cite> more',
    'Text &lt;cite index=&quot;54-1&quot;&gt;copied&lt;/cite&gt;',
    '{"text":"a \\u003ccite index=\\"65-1\\"\\u003eb"}',
    "x <CITE  index='3-2'>y",
  ]) assert.equal(findLeaks(sample).length, 1, sample);
});

test('detector accepts legitimate citations and plain mentions', () => {
  for (const sample of [
    '<cite>The New Cambridge History of the Bible</cite>',
    '<cite class="work">Antiquities</cite> 20.267',
    'See the index of cited works.',
    'Leaked `<cite>` markup was removed (see audit record).',
    '<blockquote cite="https://example.org">quoted</blockquote>',
  ]) assert.deepEqual(findLeaks(sample), [], sample);
});

test('published pages, canonical sources and generated data contain no leaked tool citation markup', () => {
  const files = publishedFiles();
  assert.ok(files.length > 10, 'expected published files to scan');
  const failures = [];
  for (const file of files) {
    for (const hit of findLeaks(fs.readFileSync(file, 'utf8'))) failures.push(`${file}:${hit.line} ${hit.match}`);
  }
  assert.deepEqual(failures, [], 'Leaked search-tool citation markup:\n' + failures.join('\n'));
});
