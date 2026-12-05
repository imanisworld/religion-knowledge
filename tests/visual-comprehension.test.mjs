import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {publicPageFiles} from '../scripts/library-collections.mjs';
import {withEvidenceComparison} from '../scripts/public-reader-ui.mjs';
const raw=readFileSync('illness-explanations.html','utf8');
const built=readFileSync('dist/reader-site/illness-explanations.html','utf8');
test('visual-comprehension inventory covers every published page',()=>{
  const audit=readFileSync('docs/ui/visual-comprehension-audit-20261204.md','utf8');
  const files=[...audit.matchAll(/^\| ([a-z][a-z0-9-]*\.html) \|/gm)].map(m=>m[1]);
  assert.equal(new Set(files).size,files.length);
  assert.deepEqual(files.sort(),[...publicPageFiles].sort());
});
test('published illness comparison preserves every reviewed field and link',()=>{
  const source=[...raw.matchAll(/<article class="evidence-card"><h3>([\s\S]*?)<\/h3><dl>([\s\S]*?)<\/dl><\/article>/g)]
    .map(([,heading,body])=>[heading,...[...body.matchAll(/<dd>([\s\S]*?)<\/dd>/g)].map(m=>m[1])]);
  const table=built.match(/data-rk-evidence-comparison="illness-2">([\s\S]*?)<\/table>/);
  assert.ok(table);assert.equal(source.length,6);
  const actual=[...table[1].matchAll(/<tr role="row">((?:<td[\s\S]*?<\/td>)+)<\/tr>/g)]
    .map(m=>[...m[1].matchAll(/<td role="cell" data-label="[^"]+">([\s\S]*?)<\/td>/g)].map(x=>x[1]));
  assert.deepEqual(actual,source);
  assert.deepEqual([...table[1].matchAll(/<th role="columnheader" scope="col">([^<]+)<\/th>/g)].map(m=>m[1]),
    ['Text and setting','What the source says','What this establishes','What it does not establish']);
  assert.ok(!built.includes('<article class="evidence-card">'));
  assert.ok(built.includes('John 9 source scope:')&&built.includes('Sirach source scope:'));
  assert.deepEqual([...built.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(x=>x[1]),[...raw.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(x=>x[1]));
  assert.equal(withEvidenceComparison(built,'illness-explanations.html'),built);
  assert.throws(()=>withEvidenceComparison(raw.replace('What this establishes','Wrong label'),'illness-explanations.html'),/Unexpected illness evidence fields/);
});
