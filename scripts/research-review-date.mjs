// Review age is a triage signal, not expiration of historical evidence.
const REVIEW_TYPES=new Set(['scholarly_consensus','historical_interpretation','causation_influence','manuscript_textual_critical','linguistic']);
const VERIFIED=new Set(['verified','verified_with_qualification']);
export function verificationDateIssue(value, today=new Date().toISOString().slice(0,10)){
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return 'invalid';
  const t=Date.parse(value+'T00:00:00Z');
  if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==value)return 'invalid';
  return value>today?'future':null;
}
export function needsScholarshipReview(entry,today=new Date().toISOString().slice(0,10)){
  if(!VERIFIED.has(entry.status)||!REVIEW_TYPES.has(entry.claim_type)||verificationDateIssue(entry.last_verified,today))return false;
  return (Date.parse(today)-Date.parse(entry.last_verified))/86400000>=365;
}
