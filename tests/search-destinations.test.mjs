import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root=path.resolve('dist/reader-site');
const lawPage=fs.readFileSync(path.join(root,'religion-law.html'),'utf8');
const docRoutes=new Map([...lawPage.matchAll(/\{key:'([^']+)',label:'[^']*',file:'([^']+)'\}/g)].map(m=>[m[1],m[2]]));
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const index=JSON.parse(read('search-index.json'));
const cache=new Map();
function getPage(file){
 if(!cache.has(file))cache.set(file,read(file));
 return cache.get(file);
}
function staticIds(html){
 const markup=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');
 return new Set([...markup.matchAll(/<[a-z][^>]*?\sid=["']([^"']+)["']/gi)].map(m=>m[1]));
}

test('every deployed Search result resolves to a real public destination or explicit Law route',()=>{
 const errors=[];
 assert.ok(index.length>=812);
 assert.ok(docRoutes.size>=7);
 const ids=new Map();
 for(const rec of index){
  try{
   assert.equal(typeof rec.url,'string');
   const u=new URL(rec.url,'https://religion.example/');
   assert.equal(u.origin,'https://religion.example');
   assert.equal(u.search,'','unexpected query');
   assert.match(u.pathname,/^\/[a-z0-9-]+\.html$/);
   const file=u.pathname.slice(1),fragment=decodeURIComponent(u.hash.slice(1));
   assert.ok(fragment,'missing fragment');
   const html=getPage(file);
   if(file==='religion-law.html'&&fragment.includes('=')){
    const q=new URLSearchParams(fragment);
    assert.equal([...q.keys()].length,1);
    if(q.has('state')){
     const state=q.get('state');
     assert.match(state,/^[a-z-]+$/);
     assert.ok(!['index','profile-template','anchor-state-status'].includes(state));
     assert.ok(fs.existsSync(path.join(root,'research/religion-law/us-states',state+'.md')));
    }else if(q.has('doc')){
     const f=docRoutes.get(q.get('doc'));
     assert.ok(f,'unknown Law document route');
     assert.ok(fs.existsSync(path.join(root,'research/religion-law',f)));
    }else assert.fail('unknown Law route');
   }else{
    if(!ids.has(file))ids.set(file,staticIds(html));
    const explicitLaw=['policy-overview','global-overview','practice-overview','compare-laws'];
    assert.ok(ids.get(file).has(fragment)||
      (file==='religion-law.html'&&explicitLaw.includes(fragment)&&html.includes('id="'+fragment+'"')),'missing anchor');
   }
  }catch(e){errors.push(rec.url+': '+e.message);}
 }
 assert.deepEqual(errors,[]);
});
