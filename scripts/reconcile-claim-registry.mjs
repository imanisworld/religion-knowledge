import fs from 'node:fs';
import {isDeepStrictEqual as equal} from 'node:util';
import {pathToFileURL} from 'node:url';
function index(rows,label){
 if(!Array.isArray(rows))throw Error(label+': expected array');
 const m=new Map();
 for(const r of rows){
  if(typeof r?.claim_id!=='string'||!r.claim_id.trim())throw Error(label+': missing ID');
  if(m.has(r.claim_id))throw Error(label+': duplicate '+r.claim_id);
  m.set(r.claim_id,r);
 }
 return m;
}
export function checkCarryForward(base,candidate){
 const b=index(base,'base'), c=index(candidate,'candidate');
 const missing=[...b.keys()].filter(id=>!c.has(id));
 if(missing.length)throw Error('Missing existing claims: '+missing.join(', '));
 return {existing:b.size,candidate:c.size};
}
export function reconcileRegistry(base,latest,incoming){
 const b=index(base,'base'),l=index(latest,'latest'),r=index(incoming,'incoming'),result=new Map(l),errors=[];
 for(const [id,old] of b){
  if(!l.has(id)||!r.has(id)){errors.push(id+' (deletion)');continue;}
  if(equal(r.get(id),old))continue;
  if(!equal(l.get(id),old)&&!equal(l.get(id),r.get(id))){errors.push(id+' (concurrent edit)');continue;}
  result.set(id,r.get(id));
 }
 for(const [id,row] of r){
  if(b.has(id))continue;
  if(l.has(id)&&!equal(l.get(id),row))errors.push(id+' (ID collision)');
  else if(!l.has(id))result.set(id,row);
 }
 if(errors.length)throw Error('Resolve registry conflicts explicitly: '+errors.join(', '));
 return [...result.values()];
}
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{
  const a=process.argv.slice(2);
  if(a.length===3&&a[0]==='--check-carry-forward')console.log(JSON.stringify(checkCarryForward(read(a[1]),read(a[2]))));
  else if(a.length===3)process.stdout.write(JSON.stringify(reconcileRegistry(...a.map(read)),null,2)+'\n');
  else throw Error('Usage: reconcile-claim-registry.mjs BASE LATEST INCOMING > merged.json, or --check-carry-forward BASE CANDIDATE');
 }catch(e){console.error(e.message);process.exitCode=1;}
}
