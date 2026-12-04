/** Index public metadata from the generated pages only. No private Timeline,
 * working notes, speculative dates, or unqualified belief claims enter Search.
 * People already have Cited Persons entries; traditions use the exact profile. */
function plain(value) {
  return value.replace(/<[^>]*>/g,' ').replace(/&quot;/g,'"')
    .replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
    .replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
}
const need = (value,label) => {
  if (!value) throw new Error('Missing public discovery field: '+label);
  return plain(value);
};
export function extractPublicDiscovery(catalog,traditions) {
  const result=[];
  const seen=new Set();
  function add(row) {
    if (seen.has(row.url)) throw new Error('Duplicate public discovery URL: '+row.url);
    seen.add(row.url);result.push(row);
  }
  const groups={deities:'Gods and deities',cultures:'Cultures and societies',narratives:'Creation stories',writing_systems:'Writing systems'};
  const counts=new Map();
  for (const match of catalog.matchAll(/<tr role="row" data-catalog-row><th role="rowheader" scope="row" data-label="Entry" id="(catalog-[A-Za-z0-9_-]+)" data-catalog-group="([a-z_]+)">([\s\S]*?)<\/th>([\s\S]*?)<\/tr>/g)) {
    const [,id,group,name,body]=match;
    counts.set(group,(counts.get(group)||0)+1);
    if(group==='traditions')continue;
    if(!Object.hasOwn(groups,group))throw new Error('Unexpected public catalog group: '+group);
    const region=need(body.match(/<td role="cell" data-label="Region">([\s\S]*?)<\/td>/)?.[1],id+' region');
    const date=need(body.match(/<span class="period-value">([\s\S]*?)<\/span>/)?.[1],id+' date');
    const kind=need(body.match(/<span class="period-kind">([\s\S]*?)<\/span>/)?.[1],id+' date kind');
    add({url:'catalog.html#'+id,doc:'Gods, Religions & People',title:need(name,id+' name'),
      text:groups[group]+'. Region: '+region+'. '+kind+': '+date+'.',
      flag:false,discoveryStatus:'catalog-record'});
  }
  for(const group of [...Object.keys(groups),'traditions']) {
    if(!counts.get(group))throw new Error('Public catalog group missing: '+group);
  }
  const expectedCatalog=(catalog.match(/<tr role="row" data-catalog-row>/g)||[]).length;
  if([...counts.values()].reduce((sum,n)=>sum+n,0)!==expectedCatalog)throw new Error('Public catalog row coverage drift');
  for (const match of traditions.matchAll(/<article class="tradition-profile" id="([A-Za-z0-9_-]+)"[^>]*>([\s\S]*?)<\/article>/g)) {
    const [,id,body]=match;
    const title=need(body.match(/<h2>([\s\S]*?)<\/h2>/)?.[1],id+' name');
    const region=need(body.match(/<p class="region">([\s\S]*?)<\/p>/)?.[1],id+' region');
    const preview=body.match(/<div class="summary-grid"><div><strong>([\s\S]*?)<\/strong><span>([\s\S]*?)<\/span>/);
    const date=need(preview?.[1],id+' date'),kind=need(preview?.[2],id+' date kind');
    const hasLimitedFacts=/<ul class="checked-facts">/.test(body);
    add({url:'traditions.html#'+id,doc:'Religions & Traditions',title,
      text:'Region: '+region+'. '+kind+': '+date+'. '+(hasLimitedFacts?'Limited source-linked descriptions available in the profile.':'Source-specific beliefs and practices summary still under review.'),
      flag:false,discoveryStatus:'tradition-profile'});
  }
  const expectedProfiles=(traditions.match(/<article class="tradition-profile"/g)||[]).length;
  if(!expectedProfiles||result.filter(x=>x.discoveryStatus==='tradition-profile').length!==expectedProfiles||expectedProfiles!==counts.get('traditions'))throw new Error('Public tradition coverage drift');
  return result;
}


export function extractPublicSynthesis(html) {
  const result=[];
  const seen=new Set();
  for(const [,id,body] of html.matchAll(/<section class="pattern" id="([a-z][a-z-]*)">([\s\S]*?)<\/section>/g)){
    if(seen.has(id))throw Error('Duplicate synthesis anchor: '+id);
    seen.add(id);
    const title=need(body.match(/<h2>([\s\S]*?)<\/h2>/)?.[1],id+' title');
    const qualifier=need(body.match(/<span class="confidence[^"]*">([\s\S]*?)<\/span>/)?.[1],id+' confidence');
    const paragraph=need(body.match(/<p>([\s\S]*?)<\/p>/)?.[1],id+' summary');
    result.push({url:'patterns-synthesis.html#'+id,doc:'Patterns & Synthesis',title,text:paragraph.slice(0,600),flag:false,discoveryStatus:'synthesis-pattern',evidenceQualifier:qualifier});
  }
  const count=(html.match(/<section class="pattern"\s/g)||[]).length;
  if(!count||result.length!==count)throw Error('Synthesis section coverage drift');
  return result;
}
