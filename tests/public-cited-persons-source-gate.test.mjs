import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const source=fs.readFileSync('Cited_Persons.md','utf8');
const publicHtml=fs.readFileSync('cited-persons.html','utf8');
const index=JSON.parse(fs.readFileSync('search-index.json','utf8'));

const cases=[
  ['person-archer-gleason','Archer, Gleason L., Jr.'],
  ['person-barton-john','Barton, John'],
  ['person-briggs-peter','Briggs, Peter'],
  ['person-macdonald-dennis-r','MacDonald, Dennis R.'],
  ['person-macintyre-alasdair','MacIntyre, Alasdair'],
];

test('the five unresolved biographies warn public readers about their source gaps',()=>{
  for(const [id,name] of cases){
    const sourceLine=source.split('\n').find(row=>row.startsWith('⟨UNRESOLVED⟩ **'+name+'**'));
    assert.ok(sourceLine,name+' must remain visibly unresolved in canonical research');
    const match=publicHtml.match(new RegExp('<p id="'+id+'">([\\s\\S]*?)<\\/p>'));
    assert.ok(match,name+' missing public biography');
    assert.match(match[1], /Unresolved|Unverified attribution|still need|still needs/i,
      name+' public biography is missing its evidence warning');
    const search=index.find(row=>row.url==='cited-persons.html#'+id);
    assert.ok(search,name+' missing indexed entry');
    assert.match(search.text,/Unresolved|Unverified attribution|still need|still needs/i,
      name+' search result hides the evidence warning');
  }
  assert.doesNotMatch(publicHtml, /Rejects the <em>eleph<\/em> proposal outright/);
  assert.doesNotMatch(publicHtml, /Challenges Harnack's thesis that Marcion provoked NT canon formation/);
  assert.doesNotMatch(publicHtml, /Applied the <em>eleph<\/em> proposal to Numbers/);
  assert.doesNotMatch(publicHtml, /circulated as an independent Jesus saying before Paul used it/);
});


test('bounded attribution corrections preserve unresolved source warnings',()=>{
  const checks=[
  [
    "person-macintyre-alasdair",
    "MacIntyre, Alasdair",
    "justice and common interest"
  ],
  [
    "person-mackie-jl",
    "Mackie, J.L.",
    "ordinary moral practice"
  ],
  [
    "person-macrina-the-younger",
    "Macrina the Younger",
    "literary and theological"
  ],
  [
    "person-maitzen-stephen",
    "Maitzen, Stephen",
    "Skeptical Theism and Moral Obligation"
  ],
  [
    "person-maimonides",
    "Maimonides",
    "fourteen principles"
  ],
  [
    "person-malamat-abraham",
    "Malamat, Abraham",
    "folder 23"
  ]
];
  for(const [id,name,phrase] of checks){
    const row=source.split('\n').find(x=>x.startsWith('⟨UNRESOLVED⟩ **'+name+'**'));
    assert.ok(row,name+' marker must remain unresolved');
    assert.ok(row.includes(phrase),name+' corrected source missing');
    const html=publicHtml.match(new RegExp('<p id="'+id+'">([\\s\\S]*?)<\\/p>'));
    assert.ok(html,name+' missing reader');
    assert.ok(html[1].includes(phrase),name+' correction not rendered');
    const search=index.find(x=>x.url==='cited-persons.html#'+id);
    assert.ok(search,name+' missing Search result');
    assert.match(search.text,/Unresolved|Unverified attribution|still need|still needs/i);
  }
});
