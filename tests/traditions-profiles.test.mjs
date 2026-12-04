import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { buildTraditionsPage, traditionRecords, period } from '../scripts/build-traditions-profiles.mjs';

const profiles = traditionRecords();
const html = buildTraditionsPage();

test('all existing traditions have one research profile and a usable chooser', () => {
  assert.equal(profiles.length, 27, 'No traditions dropped or silently added');
  assert.equal((html.match(/class="tradition-profile"/g)||[]).length, profiles.length);
  assert.equal((html.match(/class="tradition-item"/g)||[]).length, profiles.length);
  assert.match(html, /Religions &amp; Traditions/);
  assert.match(html, /Find a tradition or region/);
  assert.match(html, /id="traditionSearch"/);
  assert.match(html, /id="prev"/);
  assert.match(html, /id="next"/);
  for(const row of profiles) {
    assert.ok(html.includes('id="'+row.id+'"'),'Missing profile: '+row.id);
    assert.ok(html.includes('data-select="'+row.id+'"'),'Missing chooser button: '+row.id);
    assert.ok(html.includes(row.name.replace(/&/g,'&amp;').replace(/'/g,'&#39;')),
      'Missing displayed name: '+row.name);
  }
});

test('dating fields describe types of evidence and never create fake founding dates', () => {
  assert.equal(period(null),'');
  assert.equal(period({earliest:-1400,latest:-1200}),'1400–1200 BCE');
  assert.equal(period({earliest:1700,latest:1715}),'1700–1715 CE');
  assert.equal(period({earliest:356,latest:356}),'356 CE');
  assert.match(html, /Dates shown here describe specific sources or estimates/);
  assert.match(html, /Archaeological context/);
  assert.match(html, /Written attestation/);
  assert.match(html, /Estimated oral antecedents/);
  assert.match(html, /Tradition-internal account/);
  assert.match(html, /Date not established/);
  assert.doesNotMatch(html, /No source-linked finding has been attached/);
  assert.match(html, /A full source-checked account of ceremonies and continuity remains/);
  assert.match(html, /Open supporting source ↗/);
  assert.match(html, /relationship requires its own evidence review/);
  assert.doesNotMatch(html, /github\.com/);
});

test('corrected Akan, Popol Vuh and Ugaritic evidence remains qualified and source linked', () => {
  const byName = new Map(profiles.map(p=>[p.id,p]));
  const akan = byName.get('trad_akan_traditional_religion');
  const kiche = byName.get('trad_kiche_maya_religion');
  const ugarit = byName.get('trad_late_bronze_canaanite_religion');
  assert.equal(akan.dating.earliest_written_attestation.range, null,
    'Bibliographic publication alone must not verify an unlocated religious passage');
  assert.match(akan.dating.earliest_written_attestation.note,/Dutch.*1703.*English.*1705/);
  assert.deepEqual([kiche.dating.surviving_manuscript_date.range.earliest,kiche.dating.surviving_manuscript_date.range.latest],[1700,1715]);
  assert.match(kiche.dating.surviving_manuscript_date.note,/Newberry Library/);
  assert.deepEqual([ugarit.dating.earliest_written_attestation.range.earliest,ugarit.dating.earliest_written_attestation.range.latest],[-1400,-1200]);
  for(const row of [akan,kiche,ugarit]) {
    assert.ok(row.public_profile_facts?.length >= 1);
    for(const fact of row.public_profile_facts) {
      assert.ok(fact.evidence_scope.length > 50);
      assert.ok(row.source_links.some(src=>src.url===fact.source_url));
      assert.ok(html.includes(fact.statement.replace(/&/g,'&amp;').replace(/'/g,'&#39;')));
    }
    assert.ok(row.source_links.length >= 2);
    for (const source of row.source_links) {
      assert.ok(source.url.startsWith('https://'),'Sources need usable HTTPS URLs');
      assert.ok(source.supports && source.supports.length > 25,'Source link should explain scope');
      assert.ok(html.includes(source.url.replace(/&/g,'&amp;')));
    }
  }
  assert.match(html,/1700–1715 CE/);
  assert.match(html,/1400–1200 BCE/);
});

test('navigation only shows the active profile and preserves direct links', () => {
  const script=fs.readFileSync('traditions.js','utf8');
  const styles=fs.readFileSync('traditions.css','utf8');
  assert.doesNotThrow(()=>new vm.Script(script));
  assert.match(script,/profiles\.forEach\(\(p,i\) =>/);
  assert.match(script,/p\.hidden = i !== index/);
  assert.match(script,/history\.pushState/);
  assert.match(script,/addEventListener\('hashchange',restore\)/);
  assert.match(script,/addEventListener\('popstate'/);
  assert.match(script,/el\.dataset\.theme/);
  assert.match(styles,/@media\(min-width:850px\) and \(min-height:640px\)/);
  assert.match(styles,/height:calc\(100dvh - var\(--rk-nav-h,56px\)\)/);
  assert.match(styles,/\.tradition-profile\[hidden\]\{display:none!important\}/);
  assert.match(styles,/@media\(max-width:849px\), \(max-height:639px\)/);
});


test('December evidence integration preserves uncertainty and source-specific claim provenance', () => {
  const byId = new Map(profiles.map(p => [p.id,p]));
  const a = byId.get('trad_akan_traditional_religion');
  const m = byId.get('trad_kiche_maya_religion');
  const u = byId.get('trad_late_bronze_canaanite_religion');
  assert.equal(a.dating.earliest_written_attestation.range, null);
  assert.equal(m.dating.estimated_oral_origin.range, null);
  assert.ok(a.public_profile_facts.length >= 4);
  assert.ok(m.public_profile_facts.length >= 5);
  assert.ok(u.public_profile_facts.length >= 6);
  const registry = JSON.parse(fs.readFileSync('docs/research/claim-registry.json','utf8'));
  for (const id of ["TRAD-AKAN-001","TRAD-AKAN-002","TRAD-AKAN-003","TRAD-MAYA-001","TRAD-MAYA-002","TRAD-MAYA-003","TRAD-MAYA-004","TRAD-UGARIT-001","TRAD-UGARIT-002","TRAD-UGARIT-003","TRAD-UGARIT-004","TRAD-UGARIT-005"]) {
    const claim = registry.find(c => c.claim_id === id);
    assert.ok(claim, 'Missing provenance: '+id);
    const loc = claim.public_locations.find(l => l.file === 'traditions.html');
    const row = byId.get(loc.anchor.slice(1));
    assert.ok(row.public_profile_facts.some(f => f.statement === claim.claim_text && f.evidence_scope && row.source_links.some(s => s.url === f.source_url)));
  }
});


test('Group 08 retains unresolved historical dates and exact provenance', () => {
  const byId = new Map(profiles.map(p => [p.id,p]));
  assert.equal(byId.get('trad_kongo_traditional_religion').dating.earliest_written_attestation.range, null);
  assert.equal(byId.get('trad_ifa_orisa').dating.earliest_written_attestation.range, null);
  assert.equal(byId.get('trad_antonianism').dating.surviving_manuscript_date.range, null);
  const registry = JSON.parse(fs.readFileSync('docs/research/claim-registry.json','utf8'));
  for (const id of ["TRAD-KONGOT-001","TRAD-KONGOT-002","TRAD-KONGOT-003","TRAD-ANTON-001","TRAD-ANTON-002","TRAD-ANTON-003","TRAD-IFA-001","TRAD-IFA-002","TRAD-IFA-003"]) {
    const claim = registry.find(c => c.claim_id === id);
    assert.ok(claim, 'Missing provenance: '+id);
    const row = byId.get(claim.public_locations.find(l => l.file === 'traditions.html').anchor.slice(1));
    assert.ok(row.public_profile_facts.some(f => f.statement === claim.claim_text && f.evidence_scope && row.source_links.some(s => s.url === f.source_url)));
  }
});


test('Group 11 preserves community-specific scope and provenance', () => {
 const byId = new Map(profiles.map(p=>[p.id,p]));
 for (const id of ["trad_haudenosaunee_religion","trad_lakota_religion","trad_hopi_religion"]) assert.equal(byId.get(id).dating.earliest_written_attestation.range,null);
 assert.equal(byId.get('trad_lakota_religion').dating.tradition_internal_claim.range,null);
 const registry=JSON.parse(fs.readFileSync('docs/research/claim-registry.json','utf8'));
 for (const id of ["TRAD-HAUD-001","TRAD-HAUD-002","TRAD-HAUD-003","TRAD-LAKOTA-001","TRAD-LAKOTA-002","TRAD-LAKOTA-003","TRAD-HOPI-001","TRAD-HOPI-002","TRAD-HOPI-003"]) {
  const claim=registry.find(c=>c.claim_id===id); assert.ok(claim,'Missing provenance: '+id);
  const row=byId.get(claim.public_locations.find(l=>l.file==='traditions.html').anchor.slice(1));
  assert.ok(row.public_profile_facts.some(f=>f.statement===claim.claim_text && f.evidence_scope.length>50 && row.source_links.some(s=>s.url===f.source_url)));
 }
});


test('all 27 profiles now have bounded source-linked evidence; registry provenance is preserved', () => {
 const registry=JSON.parse(fs.readFileSync('docs/research/claim-registry.json','utf8'));
 assert.equal(profiles.length,27);
 for (const row of profiles) {
  assert.ok(row.public_profile_facts?.length>=1, 'Missing scoped facts: '+row.id);
  for(const f of row.public_profile_facts) assert.ok(f.evidence_scope.length>50 && row.source_links.some(s=>s.url===f.source_url), row.id);
 }
 const byId=new Map(profiles.map(p=>[p.id,p]));
 for(const claim of registry.filter(c=>c.claim_id.startsWith('TRAD-'))) {
  const loc=claim.public_locations.find(l=>l.file==='traditions.html');
  assert.ok(loc,claim.claim_id);
  assert.ok(byId.get(loc.anchor.slice(1)).public_profile_facts.some(f=>f.statement===claim.claim_text),claim.claim_id);
 }
 for (const id of ["trad_anangu_tjukurpa","trad_arrernte_altyerre","trad_warlpiri_jukurrpa","trad_tiwi_pukumani","trad_yolngu_wangarr","trad_tasmanian_aboriginal_religion","trad_dine_bahane","trad_juhoansi_trance_healing"]) assert.equal(byId.get(id).dating.earliest_written_attestation.range,null);
 assert.equal(byId.get('trad_tiwi_pukumani').dating.estimated_oral_origin.range,null);
});


test('release audit separates source scope from unreviewed historical leads', () => {
 const byId=new Map(profiles.map(p=>[p.id,p]));
 for(const [id,field] of [["trad_akan_traditional_religion","surviving_manuscript_date"],["trad_aksumite_paganism","earliest_archaeological_evidence"],["trad_aksumite_paganism","earliest_written_attestation"],["trad_antonianism","earliest_written_attestation"],["trad_kiche_maya_religion","estimated_composition"],["trad_kongo_christianity","earliest_written_attestation"],["trad_kongo_christianity","surviving_manuscript_date"],["trad_mexica_religion","tradition_internal_claim"],["trad_xam_cosmology","earliest_written_attestation"]]) assert.equal(byId.get(id).dating[field].range,null,id+' '+field);
 assert.deepEqual(byId.get('trad_xam_cosmology').dating.surviving_manuscript_date.range,{earliest:1871,latest:1878,precision:'YEAR'});
 assert.match(html,/Provisional research labels/);
 assert.match(html,/Read unreviewed research leads/);
 assert.match(html,/Independent historical and community review remains outstanding/);
});


test('reconciled profiles keep catalog backlinks and evidence disclosures together', () => {
  for (const row of profiles) assert.ok(html.includes('href="catalog.html#catalog-'+row.id+'"'), 'Missing catalog backlink: '+row.id);
  assert.match(html,/Provisional research labels/);
  assert.match(html,/Independent historical and community review remains outstanding/);
});


test('each displayed tradition finding has exactly one matching registered claim', () => {
  const registry=JSON.parse(fs.readFileSync('docs/research/claim-registry.json','utf8'));
  const claims=registry.filter(c=>c.claim_id.startsWith('TRAD-'));
  for(const row of profiles) {
    for(const fact of row.public_profile_facts) {
      const matches=claims.filter(c=>c.claim_text===fact.statement && c.public_locations.some(l=>l.file==='traditions.html' && l.anchor==='#'+row.id));
      assert.equal(matches.length,1,'Missing or duplicate registry claim: '+row.id+' '+fact.statement);
    }
  }
  assert.equal(claims.length,profiles.reduce((n,row)=>n+row.public_profile_facts.length,0));
});


test('targeted living-context findings preserve historical dating and exact scope', () => {
 const registry=JSON.parse(fs.readFileSync('docs/research/claim-registry.json','utf8'));
 const byId=new Map(profiles.map(p=>[p.id,p]));
 for(const id of ['TRAD-AKAN-005','TRAD-AKAN-006','TRAD-AKSUMC-004']) {
  const c=registry.find(x=>x.claim_id===id); assert.equal(c.status,'verified_with_qualification');
  const row=byId.get(c.public_locations[0].anchor.slice(1));
  const fact=row.public_profile_facts.find(f=>f.statement===c.claim_text); assert.ok(fact);
  assert.match(fact.evidence_scope,/not|no /i);
 }
 assert.equal(byId.get('trad_akan_traditional_religion').dating.earliest_written_attestation.range,null);
 assert.equal(byId.get('trad_akan_traditional_religion').dating.estimated_oral_origin.range,null);
});
