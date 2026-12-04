import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const line=(text,anchor)=>{const lines=text.split('\n').filter(s=>s.includes(anchor));assert.equal(lines.length,1,'Unique current claim: '+anchor);return lines[0]};
test('Nicaea canon correction stays aligned across both current documents',()=>{
  assert.match(line(read('Historical_Framework.md'),'**Biblical canon:**'),/surviving records do not establish.*selected or fixed the biblical books/);
  assert.match(line(read('Method_and_Reference.md'),'| **325** | **Nicaea'),/surviving evidence does not establish a decision on the biblical canon/);
});
test('Leviticus 19 and Deuteronomy 22 references remain distinct across linked readings',()=>{
  for(const file of ['Historical_Framework.md','The_Other_Side.md']){
    const current=line(read(file),'[Leviticus 19:18–19]');
    assert.match(current,/neighbor-love immediately before a prohibition on mixed-material clothing/);
    assert.match(current,/Deuteronomy 22:11.*specifically names wool and linen/);
  }
});
test('Jerusalem chronology retains uncertainty and Pauline testimony retains its narrative limit',()=>{
  assert.match(line(read('Historical_Framework.md'),'| 587/586 BCE | Jerusalem falls'),/exact year debated/);
  assert.match(line(read('Sources_and_Primary_Texts.md'),'**[1 Corinthians 15:3–8]'),/No discovery-of-an-empty-tomb narrative is given/);
});
test('the translation evidence ledger retains both dated ESV wordings',()=>{
  const text=read('translation-evidence.html'),start=text.indexOf('id="genesis-desire"'),end=text.indexOf('</article>',start);
  assert.ok(start>=0&&end>start);
  const current=text.slice(start,end);
  assert.match(current,/2016 used “contrary to your husband”/);
  assert.match(current,/2025 revision restored “for your husband\.?”/);
});


test('Study Notes carries forward the Jeremiah and Micah corrections without erasing the original notes',()=>{
  const text=read('Bible_Deep_Dive_Master_Notes.md');
  const section=(start,end)=>text.slice(text.indexOf(start),text.indexOf(end,text.indexOf(start)+start.length));
  const jer=section('### 3.2 Jeremiah','### 3.3 Ezekiel'),mic=section('### 3.6 Micah','### 3.7 The Minor Prophets Formula');
  const current=s=>s.slice(0,s.indexOf('#### ⚑ AUDIT'));
  assert.match(current(jer),/offers survival to those who surrender/);
  assert.match(current(jer),/First-century|first-century/);
  assert.doesNotMatch(current(jer),/vs\. everyone will die/);
  assert.match(jer.slice(jer.indexOf('**AS RECORDED:**')),/everyone will die/);
  assert.match(current(mic),/does not establish that all Torah ritual requirements are abolished/);
  assert.match(mic.slice(mic.indexOf('**AS RECORDED:**')),/directly contradicts/);
});


test('Study Notes corrected search snippets exclude archived audit wording',()=>{
  const rows=JSON.parse(read('search-index.json'));
  for(const id of ['s3-2','s3-6']){
    const matches=rows.filter(x=>x.url==='master-notes.html#'+id);
    assert.equal(matches.length,1);
    const row=matches[0];
    assert.equal(row.flag,true);
    assert.equal(row.correctionStatus,'current-corrected');
    assert.match(row.text,/^Current reading/);
    assert.doesNotMatch(row.text,/AS RECORDED|directly contradicts|vs\. everyone will die/);
  }
});


test('Study Notes follow-on corrections are current-first, with historical wording retained',()=>{
 const text=read('Bible_Deep_Dive_Master_Notes.md');
 const fixtures=[['### 6.3 Luke',/Herod.s assessment is reported by Pilate/,/independently declared Jesus innocent/],['## 7. Critical Dimensions',/letters precede the canonical Gospels/,/Mark → Matthew → Luke → John → Paul/],['### 9.2 The Jerusalem Council',/four requirements/,/just avoid idol food and blood/],['### 9.3 The hero problem',/asked him to remember the poor/,/cannot both be accurate/],['### 9.5.4 Galatians',/not an uncontested finding/,/which it isn.t/],['### 11.2 Audit Queue',/historical checkpoint/,/queue empty/]];
 for(const [heading,corrected,archived] of fixtures){const start=text.indexOf(heading);assert.ok(start>=0);const tail=text.slice(start);const next=tail.slice(tail.indexOf('\n')+1).search(/^#{2,3} /m);const section=next<0?tail:tail.slice(0,tail.indexOf('\n')+1+next);const cut=section.indexOf('#### ⚑ AUDIT');assert.ok(cut>0);assert.match(section.slice(0,cut),corrected);assert.match(section.slice(cut),archived);}
 const rows=JSON.parse(read('search-index.json'));
 for(const [id,status] of [['s6-3','current-corrected'],['s7','current-corrected'],['s9-2','current-corrected'],['s9-3','current-disputed'],['s9-5-4','current-disputed'],['s11-2','current-corrected']]){const matches=rows.filter(x=>x.url==='master-notes.html#'+id);assert.equal(matches.length,1);assert.equal(matches[0].flag,true);assert.equal(matches[0].correctionStatus,status);assert.match(matches[0].text,/^Current reading/);assert.doesNotMatch(matches[0].text,/AS RECORDED|queue empty|just avoid idol food and blood/);}
});


test('Study Notes batch 03 preserves scoped current readings and historical audits',()=>{
 const text=read('Bible_Deep_Dive_Master_Notes.md');
 const fixtures=[['### 3.4 Amos',/does not alone establish abolition of all ritual/,/Rare social justice focus/],['### 3.5 Jonah',/Nineveh is a city/,/Most universalist book/],['## 8. John',/This historical reconstruction is disputed/,/Written after the Jesus community has been expelled/],['### 8.1 What John',/figure of speech/,/doesn.t teach in parables/],['### 8.5 John',/Do not assign collective guilt/,/community processing its synagogue expulsion/],['### 8.6 The delay',/future resurrection and judgment/,/John.s solution: shift/],['### 9.6.5 The Theological Engine',/restoration and compassion/,/Read from the far side of 586 BCE/]];
 for(const [heading,corrected,archived] of fixtures){const start=text.indexOf(heading);assert.ok(start>=0,heading);const tail=text.slice(start);const next=tail.slice(tail.indexOf('\n')+1).search(/^#{2,3} /m);const section=next<0?tail:tail.slice(0,tail.indexOf('\n')+1+next);const cut=section.indexOf('#### ⚑ AUDIT');assert.ok(cut>0,heading);assert.match(section.slice(0,cut),corrected,heading);assert.match(section.slice(cut),archived,heading);}
 const rows=JSON.parse(read('search-index.json'));
 for(const [id,status] of [['s3-4','current-corrected'],['s3-5','current-corrected'],['s8','current-disputed'],['s8-1','current-corrected'],['s8-5','current-disputed'],['s8-6','current-disputed'],['s9-6-5','current-corrected']]){const matches=rows.filter(x=>x.url==='master-notes.html#'+id);assert.equal(matches.length,1,id);assert.equal(matches[0].flag,true,id);assert.equal(matches[0].correctionStatus,status,id);assert.match(matches[0].text,/^Current reading/,id);assert.doesNotMatch(matches[0].text,/AS RECORDED|Most universalist book|Written after the Jesus community has been expelled|Rare social justice focus/,id);}
});
