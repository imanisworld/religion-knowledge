import test from 'node:test';
import assert from 'node:assert/strict';
import {verificationDateIssue,needsScholarshipReview} from '../scripts/research-review-date.mjs';
test('verification date checks exact calendar days and excludes future dates',()=>{
  for(const bad of ['2026-02-29','2026-04-31','2026-13-01','2026-1-01'])assert.equal(verificationDateIssue(bad,'2026-12-04'),'invalid');
  assert.equal(verificationDateIssue('2024-02-29','2026-12-04'),null);
  assert.equal(verificationDateIssue('2026-12-05','2026-12-04'),'future');
  assert.equal(verificationDateIssue('2026-12-04','2026-12-04'),null);
});
test('review age flags verified scholarship, not stable text or unresolved claims',()=>{
  const claim={status:'verified',claim_type:'scholarly_consensus',last_verified:'2025-12-04'};
  assert.equal(needsScholarshipReview(claim,'2026-12-04'),true);
  assert.equal(needsScholarshipReview({...claim,last_verified:'2025-12-05'},'2026-12-04'),false);
  assert.equal(needsScholarshipReview({...claim,claim_type:'direct_textual'},'2026-12-04'),false);
  assert.equal(needsScholarshipReview({...claim,status:'unreviewed'},'2026-12-04'),false);
});
