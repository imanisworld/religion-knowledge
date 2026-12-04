import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync,readdirSync } from 'node:fs';
import { collections,pages,publicPageFiles,globalLinks,validateCollections,validateSearchCoverage,relatedPages } from '../scripts/library-collections.mjs';
const root='dist/reader-site/';
const html=readFileSync(root+'index.html','utf8');
test('homepage contains each public collection and destination exactly once in manifest order',()=>{
  const sections=[...html.matchAll(/<section id="([^"]+)" aria-labelledby="[^"]+" class="rk-collection">([\s\S]*?)<\/section>/g)];
  assert.deepEqual(sections.map(s=>s[1]),collections.map(g=>g.id));
  for(const [,id,content] of sections)assert.deepEqual([...content.matchAll(/<a class="card" href="([^"]+)">/g)].map(m=>m[1]),collections.find(g=>g.id===id).pages.map(p=>p.href));
  assert.deepEqual(readdirSync(root).filter(p=>p.endsWith('.html')).sort(),[...publicPageFiles].sort());
});
test('published global navigation and native document picker share the inventory',()=>{
  for(const file of publicPageFiles){
    const page=readFileSync(root+file,'utf8');
    const nav=page.match(/<nav class="rk-global-nav"[^>]*>([\s\S]*?)<\/nav>/);
    assert.ok(nav,file);
    assert.deepEqual([...nav[1].matchAll(/href="([^"]+)"/g)].map(m=>m[1]),globalLinks.map(([href])=>href),file);
    const picker=page.match(/<select\b[^>]*id="document-switcher"[^>]*>([\s\S]*?)<\/select>/);
    if(picker)assert.deepEqual([...picker[1].matchAll(/<option value="([^"]+)"/g)].map(m=>m[1]),pages.filter(p=>p.group!=='utilities').map(p=>p.href),file);
    for(const link of relatedPages(file))assert.ok(publicPageFiles.includes(link.href));
  }
});
test('manifest rejects duplicate pages and Search keys; index coverage is preserved',()=>{
  assert.equal(validateCollections(),true);
  const duplicate=structuredClone(collections);duplicate[1].pages.push(duplicate[0].pages[0]);
  assert.throws(()=>validateCollections(duplicate),/duplicate/);
  const idx=JSON.parse(readFileSync(root+'search-index.json','utf8'));
  assert.doesNotThrow(()=>validateSearchCoverage(idx));
  assert.throws(()=>validateSearchCoverage(idx.filter(x=>x.doc!=='History')),/coverage drift/);
  assert.throws(()=>validateSearchCoverage([...idx,{doc:'History',url:'wrong.html#x'}]),/route/);
});
