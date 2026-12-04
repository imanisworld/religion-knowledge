import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { validateRoadmap,buildRoadmapPage } from '../scripts/build-public-roadmap.mjs';
const data=JSON.parse(fs.readFileSync('docs/ui/public-roadmap.json','utf8'));
const valid=()=>structuredClone(data);
const today='2026-12-04';
test('curated roadmap has explicit status and release evidence dates',()=>{
  assert.equal(validateRoadmap(data),data);
  assert.equal(new Set(data.entries.map(e=>e.status)).size,4);
  assert.ok(data.entries.some(e=>e.status==='released'));
  for(const e of data.entries)assert.equal(Object.hasOwn(e,'verifiedReleaseDate'),e.status==='released');
});
test('public roadmap fails closed on private paths, unknown fields, invalid dates and unsupported statuses',()=>{
  for(const alter of [
    d=>d.entries[0].href='docs/ui/STATUS.md',
    d=>d.entries[0].href='https://example.org',
    d=>d.entries[0].href='//example.org',
    d=>d.entries[0].internalNotes='hidden finding',
    d=>d.entries[0].summary='See research/private.md',
    d=>d.entries[0].summary='<script>alert(1)</script>',
    d=>d.entries[0].verifiedReleaseDate='2026-02-30',
    d=>d.entries[0].verifiedReleaseDate='2026-12-05',
    d=>d.entries[1].verifiedReleaseDate='2026-12-04',
    d=>d.entries[1].status='approved',
    d=>d.entries[1].id=d.entries[0].id,
    d=>d.lastReviewed='2026-12-05',
  ]){const d=valid();alter(d);assert.throws(()=>validateRoadmap(d,{today}),/Invalid public roadmap/);}
});
test('generated page contains only curated statuses and public reader destinations',()=>{
  const root='dist/reader-site',html=fs.readFileSync(path.join(root,'roadmap.html'),'utf8');
  assert.equal(html,buildRoadmapPage(data));
  assert.equal((html.match(/<script src="reading-preferences\.js"><\/script>/g)||[]).length,1);
  assert.match(html,/<h1>Public Research Roadmap &amp; Updates<\/h1>/);
  assert.match(html,/Status last reviewed <time datetime="/);
  for(const e of data.entries){
    assert.match(html,new RegExp('id="'+e.id+'"'));
    assert.ok(html.includes('href="'+e.href+'"'));
    assert.ok(fs.existsSync(path.join(root,e.href)));
  }
  assert.doesNotMatch(html,/github\.com|(?:STATUS|TODO|CLAUDE|AGENTS)\.md|href="(?:docs|research)\/|PR #\d+/i);
  assert.equal(fs.existsSync(path.join(root,'docs/ui/public-roadmap.json')),false);
  assert.ok(fs.readFileSync(path.join(root,'index.html'),'utf8').includes('href="roadmap.html"'));
});
