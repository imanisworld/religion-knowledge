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
