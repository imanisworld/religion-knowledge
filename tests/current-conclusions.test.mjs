import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { applyCurrentConclusions, currentConclusionText } from '../scripts/current-conclusions.mjs';

const html = fs.readFileSync('field-guide.html','utf8');
const start = html.indexOf('<section id="sec-12-4">');
const end = html.indexOf('<section id="sec-12-5">',start);
const section = html.slice(start,end);
test('§12.4 presents the reviewed conclusion before archived wording and retains dated audit', () => {
  assert.ok(start >= 0 && end > start);
  const current = section.indexOf('data-current-conclusion="true"');
  const history = section.indexOf('<details class="superseded-history">');
  const audit = section.indexOf('<details class="audit" data-status="overstated"');
  assert.ok(current >= 0 && current < history && history < audit);
  assert.match(section.slice(history,audit), /Both passed without fulfillment/);
  assert.match(section.slice(audit), /CHECKED 12 AUG 2026/);
  assert.match(section.slice(current,history), /interpretation disputed/);
  assert.doesNotMatch(section.slice(current,history), /Both passed without fulfillment/);
});
test('Search exposes only the current conclusion for the pilot section', () => {
  const entries = JSON.parse(fs.readFileSync('search-index.json','utf8'));
  const matches = entries.filter(e => e.url === 'field-guide.html#s12-4');
  assert.equal(matches.length,1);
  assert.equal(matches[0].flag,true);
  assert.match(matches[0].text,/interpretation disputed/);
  assert.match(matches[0].text,/Wright/);
  assert.doesNotMatch(matches[0].text,/Both passed without fulfillment/);
  assert.equal(currentConclusionText('<p>unmapped prose</p>',s=>s),null);
  assert.throws(()=>currentConclusionText('<p data-current-conclusion="true">one</p><p data-current-conclusion="true">two</p>',s=>s),/Multiple/);
});
test('mapping fails closed on a missing or changed source and leaves other files alone', () => {
  assert.throws(()=>applyCurrentConclusions('field-guide.html','<p>missing section</p>'),/missing or ambiguous/);
  assert.equal(applyCurrentConclusions('history.html','<p>unchanged</p>'),'<p>unchanged</p>');
  const original = html.replace(/<p data-current-conclusion="true">[\s\S]*?<\/p><details class="superseded-history"><summary>Earlier wording — superseded by the audit<\/summary>([\s\S]*?)<\/details>/, '$1');
  assert.equal(applyCurrentConclusions('field-guide.html',original),html);
  assert.throws(()=>applyCurrentConclusions('field-guide.html',original.replace('Specific deadlines. Both passed without fulfillment.','Changed original claim.')),/source changed/);
});


test('corrected Search results display explicit evidence status and retain the exact section link', () => {
  const entries = JSON.parse(fs.readFileSync('search-index.json','utf8'));
  const corrected = entries.filter(e => e.correctionStatus);
  assert.deepEqual(corrected.map(e => [e.url,e.correctionStatus]), [["master-notes.html#s3-2","current-corrected"],["master-notes.html#s3-4","current-corrected"],["master-notes.html#s3-5","current-corrected"],["master-notes.html#s3-6","current-corrected"],["master-notes.html#s6-3","current-corrected"],["master-notes.html#s7","current-corrected"],["master-notes.html#s8","current-disputed"],["master-notes.html#s8-1","current-corrected"],["master-notes.html#s8-5","current-disputed"],["master-notes.html#s8-6","current-disputed"],["master-notes.html#s9-2","current-corrected"],["master-notes.html#s9-3","current-disputed"],["master-notes.html#s9-5-4","current-disputed"],["master-notes.html#s9-6-5","current-corrected"],["master-notes.html#s11-2","current-corrected"],["field-guide.html#s12-2","current-corrected"],["field-guide.html#s12-4","current-disputed"],["field-guide.html#s12-7","current-disputed"],["field-guide.html#s12-9","current-disputed"],["field-guide.html#s12-10","current-disputed"],["field-guide.html#s12-11","current-disputed"],["field-guide.html#s12-12","current-disputed"],["field-guide.html#s13-4","current-disputed"]]);
  const searchPage = fs.readFileSync('search.html','utf8');
  assert.ok(searchPage.includes("rec.correctionStatus === 'current-disputed'"));
  assert.ok(searchPage.includes('Audit correction · disputed interpretation'));
  assert.ok(searchPage.includes('const destUrl = hlParam && !rec.correctionStatus'));
  assert.ok(searchPage.includes('rec.flag ?'));
});

test('chronology correction has a distinct Search status', () => {
 const searchPage=fs.readFileSync('search.html','utf8');
 assert.ok(searchPage.includes('Audit correction · chronology corrected'));
 assert.ok(searchPage.includes('Audit correction · corrected reading'));
 assert.ok(searchPage.includes("rec.url === 'field-guide.html#s12-2'"));
 assert.equal(currentConclusionText('<p data-current-conclusion="true" data-correction-status="current-corrected">chronology</p>',s=>s),'chronology');
});
