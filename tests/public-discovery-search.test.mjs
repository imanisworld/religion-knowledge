import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildPublicCatalog } from '../scripts/build-public-catalog.mjs';
import { buildTraditionsPage } from '../scripts/build-traditions-profiles.mjs';
import { extractPublicDiscovery, extractPublicSynthesis } from '../scripts/public-discovery-search.mjs';

const catalog=buildPublicCatalog(),traditions=buildTraditionsPage();
const rows=extractPublicDiscovery(catalog,traditions);

test('public metadata index covers each visible entity once with exact existing destinations',()=>{
 const rawCount=(catalog.match(/<tr role="row" data-catalog-row>/g)||[]).length;
 assert.equal(rows.length,rawCount);
 assert.equal(rows.filter(r=>r.discoveryStatus==='tradition-profile').length,(traditions.match(/<article class="tradition-profile"/g)||[]).length);
 assert.equal(new Set(rows.map(r=>r.url)).size,rows.length);
 for(const r of rows){
   const [file,id]=r.url.split('#');
   assert.ok((file==='catalog.html'?catalog:traditions).includes('id="'+id+'"'));
   assert.ok(r.text.includes('Region:'));
   assert.ok(['catalog-record','tradition-profile'].includes(r.discoveryStatus));
   assert.doesNotMatch(r.text,/Read working research notes|Linked claim checks|github\.com/);
   assert.doesNotMatch(r.url,/personal-belief|docs\/timeline|research\/traditions/);
 }
 const akan=rows.find(r=>r.url==='traditions.html#trad_akan_traditional_religion');
 assert.ok(akan);
 assert.match(akan.text,/Written dating: Not yet established|Written reference in research:|Surviving manuscript in research:/);
 assert.ok(rows.some(r=>r.title==='Baal / Hadad (Ugaritic storm god)'&&r.url==='catalog.html#catalog-dty_baal_hadad'));
});
test('missing or malformed public source fails closed',()=>{
 assert.throws(()=>extractPublicDiscovery('',traditions),/group missing/);
 assert.throws(()=>extractPublicDiscovery(catalog,''),/coverage drift/);
 assert.throws(()=>extractPublicDiscovery(catalog.replace('data-catalog-group="deities"','data-catalog-group="unknown"'),traditions),/Unexpected public catalog group/);
});
test('deployed Search contains exactly the generated discovery records; root index remains unchanged',()=>{
 const root=JSON.parse(fs.readFileSync('search-index.json','utf8'));
 const dist=JSON.parse(fs.readFileSync('dist/reader-site/search-index.json','utf8'));
 assert.equal(root.some(r=>r.discoveryStatus),false);
 assert.deepEqual(dist.filter(r=>['catalog-record','tradition-profile'].includes(r.discoveryStatus)),rows);
 const synthesis=extractPublicSynthesis(fs.readFileSync('patterns-synthesis.html','utf8'));
 assert.deepEqual(dist.filter(r=>r.discoveryStatus==='synthesis-pattern'),synthesis);
 assert.equal(synthesis.length,11);
 assert.ok(synthesis.every(r=>r.evidenceQualifier&&r.url.startsWith('patterns-synthesis.html#')));
 assert.deepEqual(dist.filter(r=>!r.discoveryStatus),root);
 assert.ok(dist.some(r=>r.correctionStatus==='current-corrected'));
 const page=fs.readFileSync('search.html','utf8');
 assert.ok(page.includes("'Gods, Religions & People','Religions & Traditions'"));
 assert.ok(page.includes('!rec.correctionStatus && !rec.discoveryStatus'));
 assert.ok(page.includes('Research record · evidence limits apply'));
 assert.ok(page.includes('Historical profile · research in progress'));
 assert.match(catalog,/function revealHash\(\)/);
});

test('discovery connections lead to existing profiles and their exact catalog rows',()=>{
 const hub=fs.readFileSync('comparisons.html','utf8');
 assert.match(hub,/href="traditions\.html"/);
 assert.match(hub,/href="catalog\.html#traditions"/);
 for(const row of rows.filter(r=>r.discoveryStatus==='tradition-profile')){
   const id=row.url.split('#')[1];
   assert.ok(traditions.includes('href="catalog.html#catalog-'+id+'"'));
   assert.ok(catalog.includes('id="catalog-'+id+'"'));
   assert.ok(catalog.includes('href="traditions.html#'+id+'"'));
 }
 const page=fs.readFileSync('search.html','utf8');
 assert.ok(page.includes("'Law & Covenant'"));
});

test('document selector is native, labeled, and has readable evidence labels',()=>{
 const page=fs.readFileSync('search.html','utf8');
 assert.match(page,/<label for="document-filter">Search within<\/label>/);
 assert.match(page,/<select id="document-filter"/);
 assert.match(page,/select\.add\(new Option\(doc,doc\)\)/);
 assert.match(page,/e\.target instanceof HTMLSelectElement/);
 assert.match(page,/\.flag-chip\{font-family:var\(--f-body\);font-size:\.875rem/);
});
