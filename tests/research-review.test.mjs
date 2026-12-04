import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewErrors} from '../scripts/check-research-review.mjs';
const entries=[{claim_id:'HF-001',public_locations:[{file:'history.html',anchor:'#s7'}]}];
test('a changed canonical file needs a linked declaration',()=>{
  assert.deepEqual(reviewErrors(['Historical_Framework.md'],'Research review: Historical_Framework.md | HF-001',entries),[]);
  assert.equal(reviewErrors(['Historical_Framework.md'],'',entries).length,1);
  assert.equal(reviewErrors(['Translations.md'],'Research review: Translations.md | HF-001',entries).length,1);
  assert.equal(reviewErrors(['Historical_Framework.md'],'Research review: Historical_Framework.md | made-up',entries).length,1);
});
test('nonclaim changes require a specific reason; code and generated readers are excluded',()=>{
  assert.deepEqual(reviewErrors(['translation-evidence.html','app/app.js','history.html'],'Research review: translation-evidence.html | no-claim: repaired keyboard focus without changing evidence',entries),[]);
  assert.equal(reviewErrors(['translation-evidence.html'],'Research review: translation-evidence.html | no-claim: ok',entries).length,1);
  assert.equal(reviewErrors(['translation-evidence.html'],'Research review: translation-evidence.html | no-claim: keyboard focus only\nResearch review: translation-evidence.html | no-claim: unchanged wording',entries).length,1);
});
