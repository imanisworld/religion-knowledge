// Changed-source review coverage. A declaration is not proof of source accuracy.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const rootMap={
  "Bible_Deep_Dive_Master_Notes.md": "master-notes.html",
  "Field_Guide_Conversation_Reference.md": "field-guide.html",
  "Cited_Persons.md": "cited-persons.html",
  "Glossary.md": "glossary.html",
  "Historical_Framework.md": "history.html",
  "Law_and_Covenant.md": "law-covenant.html",
  "Method_and_Reference.md": "method-reference.html",
  "Personal_Belief_History.md": "personal-belief-history.html",
  "Sources_and_Primary_Texts.md": "sources.html",
  "The_Other_Side.md": "other-side.html",
  "Translations.md": "translations.html"
};
const authored=["comparisons.html","gender-over-time.html","illness-explanations.html","patterns-synthesis.html","prophecy-audit.html","religion-law.html","translation-evidence.html"];
export function reviewErrors(changed,body,registry){
  const errors=[],declarations=new Map();
  for(const line of String(body||'').split(/\r?\n/)){
    const m=line.match(/^\s*(?:-\s+)?Research review:\s*([^|]+)\|\s*(.+?)\s*$/i);if(!m)continue;
    const file=m[1].trim();if(declarations.has(file))errors.push('Duplicate review declaration: '+file);declarations.set(file,m[2].trim());
  }
  const byId=new Map(registry.map(e=>[e.claim_id,e]));
  for(const file of new Set(changed)){
    if(!Object.hasOwn(rootMap,file)&&!authored.includes(file))continue;
    const value=declarations.get(file);if(!value){errors.push('Missing Research review: '+file);continue}
    if(/^no-claim:\s*\S.{14,}$/i.test(value))continue;
    for(const id of value.split(',').map(s=>s.trim())){
      const e=byId.get(id);if(!e){errors.push(file+': unknown claim '+id);continue}
      if(!e.public_locations?.some(l=>l.file===file||l.file===rootMap[file]))errors.push(file+': claim '+id+' lacks linked location');
    }
  }
  return errors;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const root=fileURLToPath(new URL('../',import.meta.url));
  const event=JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH,'utf8'));
  const pr=event.pull_request;
  if(!pr||pr.base.ref!=='dev')throw Error('Expected dev PR event');
  const base=pr.base.sha,head=pr.head.sha;
  if(!/^[a-f0-9]{40}$/.test(base)||!/^[a-f0-9]{40}$/.test(head))throw Error('Invalid commit references');
  const changed=execFileSync('git',['diff','--name-only','-z','--no-renames',base,head],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
  const registry=JSON.parse(readFileSync(path.join(root,'docs/research/claim-registry.json'),'utf8'));
  const errors=reviewErrors(changed,pr.body,registry);
  if(errors.length){console.error(errors.join('\n'));process.exitCode=1}
  else console.log('Changed root research review declarations present (not a factual verification verdict).');
}
