// #286: incremental evidence contract. Checks metadata and locations, not historical truth.
import { readFileSync, realpathSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export function validateEvidenceDelta(baseline,current,hasLocation){
  const errors=[], changed=[];
  const stable=x=>Array.isArray(x)?'['+x.map(stable).join(',')+']':x&&typeof x==='object'?'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}':JSON.stringify(x);
  const nonblank=x=>typeof x==='string'&&x.trim().length>0;
  const map=new Map(baseline.map(x=>[x.claim_id,stable(x)]));
  const seen=new Set();
  const accessLevels=new Set(['not_accessed','search_excerpt','metadata','abstract','passage','full_work','manuscript_image','catalogue','edition_preface']);
  const strong=new Set(['passage','full_work','manuscript_image','catalogue','edition_preface']);
  const resolved=new Set(['verified','verified_with_qualification','disputed']);
  for(const e of current){
    if(!nonblank(e.claim_id)){errors.push('Missing claim ID');continue}
    const id=e.claim_id,err=m=>errors.push(id+': '+m);
    if(seen.has(id)){err('duplicate ID');continue}seen.add(id);
    if(map.get(id)===stable(e))continue;
    changed.push(id);
    const r=e.evidence_review;
    if(!r||typeof r!=='object'||Array.isArray(r)){err('missing structured evidence_review');continue}
    if(!['source_report','textual_observation','historical_reconstruction','scholarly_interpretation','tradition_position','project_inference','owner_reflection'].includes(r.attribution))err('invalid attribution');
    for(const k of ['scope','limitations','competing_views','reviewer'])if(!nonblank(r[k]))err('missing '+k);
    if(!nonblank(e.last_verified)||!/^\d{4}-\d{2}-\d{2}$/.test(e.last_verified)||Number.isNaN(Date.parse(e.last_verified+'T00:00:00Z'))||new Date(e.last_verified+'T00:00:00Z').toISOString().slice(0,10)!==e.last_verified)err('invalid verification date');
    const sources=[];
    for(const kind of ['primary','secondary']){
      const ss=e[kind+'_sources']??[];
      if(!Array.isArray(ss)){err('invalid '+kind+' sources');continue}
      ss.forEach((s,i)=>sources.push({key:kind+':'+i,source:s,kind}));
    }
    const refs=new Map();let usable=0,strongSupport=0;
    if(!Array.isArray(r.sources)){err('missing source access records')}
    else for(const s of r.sources){
      if(!s||!['primary','secondary'].includes(s.kind)||!Number.isInteger(s.index)||s.index<0){err('invalid source reference');continue}
      const key=s.kind+':'+s.index,source=sources.find(x=>x.key===key);
      if(!source||refs.has(key)){err('unmatched/duplicate source reference '+key);continue}
      refs.set(key,s);
      if(!accessLevels.has(s.access)||typeof s.supports_claim!=='boolean'||!nonblank(s.checked_scope))err('missing access level, support decision or checked scope for '+key);
      if(!nonblank(source.source?.locator)||!nonblank(source.source?.[s.kind==='primary'?'source':'citation']))err('missing citation/locator '+key);
      if(s.supports_claim){
        if(strong.has(s.access)){usable++;strongSupport++}
        else if(s.access==='abstract'&&r.attribution==='source_report'&&e.status!=='verified')usable++;
        else err('source '+key+' access level cannot support the stated claim/status');
      }
    }
    for(const s of sources)if(!refs.has(s.key))err('missing access record '+s.key);
    if(resolved.has(e.status)&&usable===0)err('resolved status lacks accessed supporting evidence');
    if(e.status==='verified'&&strongSupport===0)err('verified requires directly accessed supporting material');
    if(e.status==='verified'&&['owner_reflection','project_inference'].includes(r.attribution))err('reflection/inference cannot be marked verified as fact');
    if((e.status==='disputed'||e.confidence==='contested'||e.claim_type==='ethical_polemical')&&!nonblank(e.counterargument))err('missing counterargument');
    if(!Array.isArray(e.public_locations)||e.public_locations.length===0)err('missing public locations');
    else for(const loc of e.public_locations){
      if(!loc||!nonblank(loc.file)||!nonblank(loc.anchor)||!hasLocation(loc))err('missing or unsupported public location '+JSON.stringify(loc));
    }
  }
  for(const id of map.keys())if(!seen.has(id))errors.push(id+': legacy claim removed; resolve through explicit reviewed migration');
  return {errors,changed};
}

// Pinned pre-control dev snapshot; unchanged legacy claims are not certified by this exception.
export const BASELINE = '1123bfe59179b0a6ca11a6781b35964a2341df2a';
const ROOT = fileURLToPath(new URL('../', import.meta.url));
export function hasPublicLocation(loc,root=ROOT){
  if(typeof loc.file!=='string'||typeof loc.anchor!=='string'||path.isAbsolute(loc.file)||loc.file.split(/[\\/]/).includes('..'))return false;
  const file=path.resolve(root,loc.file);if(!file.startsWith(path.resolve(root)+path.sep))return false;
  let content;try{if(!realpathSync(file).startsWith(realpathSync(root)+path.sep))return false;content=readFileSync(file,'utf8')}catch{return false}
  const anchor=loc.anchor.replace(/^#/,'');if(!anchor)return false;
  if(file.endsWith('.html'))return [...content.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].some(m=>m[1]===anchor);
  if(file.endsWith('.md')){
    const slug=s=>s.toLowerCase().replace(/[^\p{L}\p{N}\p{M}\- _]/gu,'').replace(/ /g,'-');
    const counts=new Map();for(const line of content.split('\n')){const m=line.match(/^#{1,6}\s+(.+?)\s*#*$/);if(!m)continue;const s=slug(m[1]),n=counts.get(s)||0;counts.set(s,n+1);if((n?s+'-'+n:s)===anchor)return true}
    return [...content.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].some(m=>m[1]===anchor);
  }
  if(file.endsWith('.json')){const visit=x=>typeof x==='string'?x===anchor:Array.isArray(x)?x.some(visit):x&&typeof x==='object'?Object.entries(x).some(([k,v])=>k===anchor||visit(v)):false;try{return visit(JSON.parse(content))}catch{return false}}
  return false;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const baseline=JSON.parse(execFileSync('git',['show',BASELINE+':docs/research/claim-registry.json'],{cwd:ROOT,encoding:'utf8',maxBuffer:32*1024*1024}));
  const current=JSON.parse(readFileSync(path.join(ROOT,'docs/research/claim-registry.json'),'utf8'));
  const {errors,changed}=validateEvidenceDelta(baseline,current,loc=>hasPublicLocation(loc));
  console.log('Evidence delta: '+changed.length+' changed/new entries; '+baseline.length+' legacy entries in pinned baseline (not a verification verdict).');
  if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
}
