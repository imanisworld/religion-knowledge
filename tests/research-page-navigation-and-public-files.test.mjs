import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { withReadingPreferences } from '../scripts/public-reader-ui.mjs';

const pages = ['prophecy-audit.html','gender-over-time.html','patterns-synthesis.html',
  'translation-evidence.html','personal-belief-history.html'];
test('all long specialist pages use the shared progressive topic navigation', () => {
  for (const file of pages) {
    const html=fs.readFileSync(file,'utf8');
    assert.match(html, /<main\b[^>]*\bdata-research-pager\b/,file);
    assert.match(html, /src="research-page-nav.js"/,file);
    assert.match(html, /href="research-page-nav.css"/,file);
  }
  const logic=fs.readFileSync('research-page-nav.js','utf8');
  assert.match(logic, /addEventListener\('hashchange'/);
  assert.match(logic, /addEventListener\('popstate'/);
  assert.match(logic, /article\.case/);
  assert.match(logic, /table tbody/);
  assert.doesNotMatch(logic, /fetch\(|innerHTML\s*=\s*location/);
});
test('Religion and Law keeps state routes, source data and filter behavior with bounded results', () => {
  const html=fs.readFileSync('religion-law.html','utf8');
  for (const phrase of ['const ROOT=', 'stateSearch', 'renderComparisonBody()',
    'LAW_ROWS_PER_PAGE=10', 'window.ResearchPageNav.attach(', 'paginateLawReference()',
    "root" ]) {
    if (phrase === 'root') continue;
    assert.ok(html.includes(phrase), 'Missing '+phrase);
  }
  assert.match(html, /renderComparisonBody\(\)\};?/);
  assert.match(html, /id="law-row-pager"/);
  assert.match(html, /src="research-page-nav.js"/);
});
const folder='dist/reader-site';
test('deployment excludes internal research controls but includes linked public research material', () => {
  assert.ok(fs.existsSync(path.join(folder,'research-page-nav.js')));
  assert.ok(fs.existsSync(path.join(folder,'research-page-nav.css')));
  const required=[
    'research/religion-law/us-states/index.md',
    'research/religion-law/us-states/indiana.md',
    'research/religion-law/us-states/wyoming.md',
    'research/religion-law/records/us-state-starter.json',
    'research/religion-law/records/pending-causation/us-tx-penal-21-06.json',
    'research/religion-law/context/us-state-context.json',
    'research/religion-law/us-constitutional-federal.md',
    'research/gender-over-time/index.md',
    'research/gender-over-time/records.json',
    'research/translation-evidence/index.md',
    'research/synthesis/index.md',
  ];
  for (const file of required)assert.ok(fs.existsSync(path.join(folder,file)),'Missing public dependency: '+file);
  const forbidden=[
    'research/illness-explanations/STATUS.md',
    'research/illness-explanations/PRE-REVIEW.md',
    'research/illness-explanations/REVIEW.md',
    'research/prophecy-audit/STATUS.md',
    'research/prophecy-audit/REVIEW.md',
    'research/prophecy-audit/TODO.md',
    'research/prophecy-audit/batch-10-imminence-staging.json',
    'research/religion-law/us-states/anchor-state-status.md',
    'research/religion-law/us-states/profile-template.md',
  ];
  for (const file of forbidden)assert.equal(fs.existsSync(path.join(folder,file)),false,'Internal file leaked: '+file);
  const dirs=fs.readdirSync(path.join(folder,'research'));
  assert.deepEqual(dirs.sort(),['gender-over-time','religion-law','synthesis','translation-evidence'].sort());
});

test('dynamic law routes reset old pagination and preserve scoped topic identity',()=>{
 const js=fs.readFileSync('research-page-nav.js','utf8');
 const page=fs.readFileSync('religion-law.html','utf8');
 assert.match(js,/listeners\.abort\(\)/);
 assert.match(js,/instances\.delete\(root\)/);
 assert.match(js,/params\.set\('topic', anchor\)/);
 assert.match(page,/window\.ResearchPageNav\.detach\(/);
 assert.equal((page.match(/if\(sequence!==routeSequence\)return/g)||[]).length,3);
 assert.match(page,/routeScoped:true/);
});

test('single-panel Law references retain bounded table pagination without redundant topic controls',()=>{
 const js=fs.readFileSync('research-page-nav.js','utf8');
 const page=fs.readFileSync('religion-law.html','utf8');
 assert.match(page,/routeScoped:true,allowSingle:true/);
 assert.match(js,/sections\.length < 2 && !opts\.allowSingle/);
 assert.match(js,/if \(sections\.length > 1\) \{/);
});


test('built public library pages share a UI shell and shared navigation control tokens', () => {
  const shell = fs.readFileSync('site-shell.css','utf8');
  const chapter = fs.readFileSync('reader-chapters.css','utf8');
  const specialist = fs.readFileSync('research-page-nav.css','utf8');
  for (const token of ['rk-control-height','rk-control-radius','rk-focus-width','rk-control-padding']) {
    assert.ok(shell.includes('--'+token+':'), 'Missing shared token '+token);
    for (const css of [chapter,specialist]) assert.ok(css.includes('var(--'+token+')'), 'Renderer bypasses '+token);
  }
  const pages = fs.readdirSync(folder).filter(name=>name.endsWith('.html'));
  assert.ok(pages.length >= 23, 'Public library inventory unexpectedly small');
  for (const page of pages) {
    const html = fs.readFileSync(path.join(folder,page),'utf8');
    assert.match(html, /<link\b[^>]*href=["']site-shell\.css["'][^>]*>/i, page);
    assert.match(html, /<body\b[^>]*class=["'][^"']*\brk-with-sitebar\b/i, page);
  }
  const logic = fs.readFileSync('research-page-nav.js','utf8');
  assert.match(logic, /nav\.append\(title, previous, select, next, status\)/);
  assert.match(logic, /← Previous/);
  assert.match(logic, /Next →/);
});


test('every built library page inherits the shared reading settings script', () => {
  const script = fs.readFileSync('reading-preferences.js','utf8');
  assert.ok(fs.existsSync(path.join(folder,'reading-preferences.js')));
  for (const page of fs.readdirSync(folder).filter(name=>name.endsWith('.html'))) {
    const html = fs.readFileSync(path.join(folder,page),'utf8');
    assert.equal((html.match(/<script src="reading-preferences\.js"><\/script>/g)||[]).length,1,page);
  }
  for (const id of ['text','spacing','width']) assert.ok(script.includes("id:'"+id+"'"));
  assert.match(script, /localStorage\.setItem\(key, JSON\.stringify\(state\)\)/);
  assert.match(script, /dialog\.showModal\(\)/);
  const shell=fs.readFileSync('site-shell.css','utf8');
  assert.match(shell, /data-rk-text="larger"/);
  assert.match(shell, /data-rk-spacing="wide"/);
  assert.match(shell, /data-rk-width="narrow"/);
});


test('shared public UI enhancement is idempotent and rejects duplicate or malformed pages', () => {
  const page='<html><body><main>Example</main></body></html>';
  const enhanced=withReadingPreferences(page);
  assert.equal(withReadingPreferences(enhanced),enhanced);
  assert.equal(enhanced,'<html><body><main>Example</main><script src="reading-preferences.js"></script>\n</body></html>');
  assert.throws(()=>withReadingPreferences('<html>'),/body terminator/);
  assert.throws(()=>withReadingPreferences(enhanced.replace('</body>','<script src="reading-preferences.js"></script></body>')),/Duplicate/);
});
