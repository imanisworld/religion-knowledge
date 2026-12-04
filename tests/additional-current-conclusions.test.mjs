import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { applyAdditionalCurrentConclusions } from '../scripts/additional-current-conclusions.mjs';

test('mapped sections preserve historical text and dated audit with a corrected lead', () => {
 const html=fs.readFileSync('field-guide.html','utf8');
 const index=JSON.parse(fs.readFileSync('search-index.json','utf8'));
 const cases=[['12-7','hypothetical Q source','constructing the argument backward'],['12-10','Scholars also debate','Directly contradicts'],['12-11','Deuteronomy 10:12','Directly contradicts'],['12-2','First-century Christian writings','Christians retrofitted this centuries later'],['12-9','project inference','self-defeating use'],['12-12','analogical predication','The verse destroys the argument'],['13-4','Chalcedonian two-natures','The heresy trap']];
 let baseline=html;
 for(const [id,term,old] of cases){
   const pattern=new RegExp('<section id="sec-'+id+'">[\\s\\S]*?</section>');
   const section=html.match(pattern)?.[0];
   assert.ok(section);
   const current=section.indexOf('data-current-conclusion="true"');
   const history=section.indexOf('<details class="superseded-history">');
   const audit=section.indexOf('<details class="audit"');
   assert.ok(current>=0&&current<history&&history<audit);
   assert.ok(section.slice(history,audit).includes(old));
   const day=id==='12-9'?13:id==='13-4'?10:12;
   assert.ok(section.slice(audit).includes('CHECKED '+day+' AUG 2026'));
   assert.ok(section.slice(current,history).includes(day+' August 2026'));
   assert.ok(section.slice(current,history).includes(term));
   const entry=index.find(x=>x.url==='field-guide.html#s'+id);
   assert.equal(entry.correctionStatus,id==='12-2'?'current-corrected':'current-disputed');
   assert.ok(entry.text.includes(term));
   const restored=section.replace(/<p data-current-conclusion="true"(?: data-correction-status="current-corrected")?>[\s\S]*?<\/p><details class="superseded-history"><summary>Earlier wording — superseded by the audit<\/summary>([\s\S]*?)<\/details>/,'$1');
   baseline=baseline.replace(section,restored);
 }
 assert.equal(applyAdditionalCurrentConclusions('field-guide.html',baseline),html);
 assert.throws(()=>applyAdditionalCurrentConclusions('field-guide.html',baseline.replace('constructing the argument backward','changed historical text')),/source changed/);
 assert.equal(applyAdditionalCurrentConclusions('history.html',baseline),baseline);
});
