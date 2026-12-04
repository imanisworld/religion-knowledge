import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
let check=false,artifact=null;
const args=process.argv.slice(2);
for(let i=0;i<args.length;i++){
 if(args[i]==='--check')check=true;
 else if(args[i]==='--artifact-dir'&&args[i+1])artifact=path.resolve(args[++i]);
 else throw Error('Usage: regenerate-derived.mjs [--check] [--artifact-dir DIR]');
}
const paths=['master-notes.html','field-guide.html','history.html','sources.html','other-side.html','translations.html','method-reference.html','glossary.html','law-covenant.html','search-index.json','data/normalized/generated/'];
function git(a,env=process.env){
 const p=spawnSync('git',a,{env,encoding:'utf8',maxBuffer:64*1024*1024});
 if(p.error||p.status!==0)throw Error('git '+a.join(' ')+': '+(p.error?.message||p.stderr));
 return p.stdout;
}
const revision=git(['rev-parse','HEAD']).trim();
for(const a of [['run','build:readers','--','--output','.'],['run','build:search-index'],['run','generate-records']]){
 const p=spawnSync(process.platform==='win32'?'npm.cmd':'npm',a,{stdio:'inherit',shell:process.platform==='win32'});
 if(p.error||p.status!==0)throw Error('Generation failed: npm '+a.join(' '));
}
if(!check&&!artifact)process.exit(0);
// Use a temporary index to detect additions and deletions without altering the real index.
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'derived-index-'));
try{
 const env={...process.env,GIT_INDEX_FILE:path.join(tmp,'index')};
 git(['read-tree',revision],env);
 git(['add','-A','--',...paths],env);
 const changed=git(['diff','--cached','--name-status',revision,'--',...paths],env);
 if(artifact){
  fs.mkdirSync(artifact,{recursive:true});
  fs.writeFileSync(path.join(artifact,'manifest.json'),JSON.stringify({revision,stale:Boolean(changed),changed:changed.trim()},null,2)+'\n');
  if(changed)fs.writeFileSync(path.join(artifact,'generated.patch'),git(['diff','--cached','--binary',revision,'--',...paths],env));
 }
 if(changed){console.log('Derived outputs differ from '+revision+':\n'+changed);if(check)process.exitCode=1;}
 else console.log('All derived outputs match.');
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
