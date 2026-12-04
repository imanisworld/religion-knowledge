import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { sourceIdentity, sourceIdentityLabel } from '../scripts/source-identity.mjs';

test('source identity distinguishes commit metadata from local tracked changes',()=>{
 const revision='a'.repeat(40),committedAt='2026-12-04T12:00:00-05:00';
 const run=(_git,args)=>args[0]==='rev-parse'?revision:args[0]==='show'?committedAt:' M reader.md';
 const identity=sourceIdentity('.',run);
 assert.deepEqual(identity,{revision,committedAt,trackedChanges:true});
 assert.match(sourceIdentityLabel(identity),/local tracked changes/);
 assert.deepEqual(sourceIdentity('.',()=>{throw Error('no checkout')}),{revision:null,committedAt:null,trackedChanges:null});
 assert.equal(sourceIdentityLabel({revision:null}),'Source revision unavailable');
 assert.equal(sourceIdentity('.',()=>'<script>').revision,null);
});
test('deployed homepage and public release metadata identify the actual source checkout',()=>{
 const root='dist/reader-site/';
 const info=JSON.parse(fs.readFileSync(root+'release.json','utf8'));
 const index=JSON.parse(fs.readFileSync(root+'search-index.json','utf8'));
 const home=fs.readFileSync(root+'index.html','utf8');
 assert.equal(info.schemaVersion,1);
 assert.equal(info.revision,execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim());
 assert.equal(info.committedAt,execFileSync('git',['show','-s','--format=%cI','HEAD'],{encoding:'utf8'}).trim());
 assert.equal(typeof info.trackedChanges,'boolean');
 assert.equal(info.searchEntries,index.length);
 assert.ok(home.includes(sourceIdentityLabel(info)));
 assert.ok(home.includes('href="release.json"'));
 assert.deepEqual(Object.keys(info).sort(),['schemaVersion','revision','committedAt','trackedChanges','searchEntries'].sort());
});
