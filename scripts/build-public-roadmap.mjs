// Generate one public-safe status page from a deliberately curated manifest.
import { readFileSync } from 'node:fs';
import { withReadingPreferences, withLibraryNavigation } from './public-reader-ui.mjs';
const statuses = [
  ['released','Recently released','Improvements confirmed in a public release.'],
  ['in-development','In development','Work underway; changes may not yet be available on the public site.'],
  ['in-review','Research under review','Sources, interpretations and corrections being checked before further publication.'],
  ['planned','Planned research','Topics for future investigation; no publication date is promised.'],
];
const publicTargets=new Set(['search.html','catalog.html','traditions.html','translation-evidence.html','religion-law.html','index.html','comparisons.html','history.html','method-reference.html','sources.html','gender-over-time.html','prophecy-audit.html','illness-explanations.html','patterns-synthesis.html','translations.html','cited-persons.html','law-covenant.html','master-notes.html','field-guide.html','other-side.html','glossary.html']);
const safeText=(value,max)=>typeof value==='string' && value.trim()===value && value.length>0 && value.length<=max &&
  !/[<>\r\n\t\u0000-\u001f]/.test(value) &&
  !/(?:https?:\/\/|github\.com|(?:^|\s)(?:docs|research)\/|(?:STATUS|TODO|CLAUDE|AGENTS)\.md|\bPR #\d+|\bclaim[_ ]registry\b|\b\d{4}-\d{2}-\d{2}\b)/i.test(value);
function isDate(value){
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const t=Date.parse(value+'T00:00:00Z');
  return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===value;
}
function exactKeys(value,expected){
  return value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).sort().join(',')===expected.slice().sort().join(',');
}
export function validateRoadmap(data,{today=new Date().toISOString().slice(0,10)}={}){
  if(!exactKeys(data,['schemaVersion','lastReviewed','entries'])||data.schemaVersion!==1||
     !isDate(data.lastReviewed)||data.lastReviewed>today||!Array.isArray(data.entries)||!data.entries.length)throw Error('Invalid public roadmap manifest');
  const ids=new Set();
  for(const row of data.entries){
    const released=row?.status==='released';
    const keys=['id','status','title','summary','href',...(released?['verifiedReleaseDate']:[])];
    if(!exactKeys(row,keys)||typeof row.id!=='string'||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.id)||ids.has(row.id)||
       !statuses.some(([id])=>row.status===id)||!safeText(row.title,100)||!safeText(row.summary,320)||!publicTargets.has(row.href)||
       (released&&(!isDate(row.verifiedReleaseDate)||row.verifiedReleaseDate>data.lastReviewed)))throw Error('Invalid public roadmap entry: '+String(row?.id));
    ids.add(row.id);
  }
  return data;
}
const escape=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const dateLabel=value=>new Intl.DateTimeFormat('en-US',{dateStyle:'long',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'));
export function buildRoadmapPage(data=JSON.parse(readFileSync('docs/ui/public-roadmap.json','utf8'))){
  validateRoadmap(data);
  const sections=statuses.map(([id,label,description])=>{
    const entries=data.entries.filter(row=>row.status===id).sort((a,b)=>id==='released'?b.verifiedReleaseDate.localeCompare(a.verifiedReleaseDate):0);
    if(!entries.length)return '';
    const items=entries.map(row=>'<li id="'+escape(row.id)+'"><h3>'+escape(row.title)+'</h3>'+
      (id==='released'?'<p class="release-date">Released <time datetime="'+escape(row.verifiedReleaseDate)+'">'+escape(dateLabel(row.verifiedReleaseDate))+'</time></p>':'')+
      '<p>'+escape(row.summary)+'</p><a class="research-link" href="'+escape(row.href)+'">Read current research: '+escape(row.title)+'</a></li>').join('');
    return '<section aria-labelledby="'+id+'-heading" data-status="'+id+'"><h2 id="'+id+'-heading">'+label+'</h2><p class="section-description">'+description+'</p><ul class="entries">'+items+'</ul></section>';
  }).join('');
  return withLibraryNavigation(withReadingPreferences('<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
    '<title>Research Roadmap &amp; Updates | Religion Knowledge</title><link rel="stylesheet" href="site-shell.css">'+
    '<style>*{box-sizing:border-box}html{scroll-padding-top:calc(var(--rk-nav-h,56px) + 1rem)}body{margin:0;background:var(--ground);color:var(--ink);font:1rem/1.65 var(--rk-body)}'+
    'main{max-width:960px;margin:auto;padding:3rem clamp(1rem,4vw,2rem) 4rem}h1,h2,h3{font-family:var(--rk-display);line-height:1.18;font-weight:600}h1{font-size:clamp(2.1rem,5vw,3.7rem);margin:.5rem 0 1rem}h2{font-size:1.65rem;margin:0 0 .45rem}h3{font-size:1.25rem;margin:0 0 .4rem}p{margin:.4rem 0 .75rem}'+
    'a{color:var(--accent);text-underline-offset:.18em;overflow-wrap:anywhere}a:focus-visible,button:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.rk-site-control{min-height:44px}'+
    '.intro{max-width:68ch;color:var(--ink2)}.updated,.section-description,.release-date{color:var(--ink2);font-size:.93rem}.jump{display:flex;gap:.35rem 1.1rem;flex-wrap:wrap;padding:.75rem 0;border-bottom:1px solid var(--rule)}.jump a,.research-link{display:inline-flex;align-items:center;min-height:44px;font-weight:600}'+
    '.roadmap section{padding:1.8rem 0 0}.entries{margin:1rem 0 0;padding:0;list-style:none}.entries li{border-top:1px solid var(--rule);padding:1rem 0}.entries p{max-width:72ch}.release-date{margin:.25rem 0}.research-link{font-size:.95rem}.skip{position:absolute;left:-10000px}.skip:focus{left:1rem;top:1rem;z-index:200;padding:.5rem;background:var(--paper)}'+
    '@media(max-width:620px){main{padding-top:1.8rem}.roadmap section{padding-top:1.35rem}}'+
    '</style><script>try{const v="religion-knowledge-theme-default-v2";if(!localStorage.getItem(v)){localStorage.removeItem("religion-knowledge-theme");localStorage.setItem(v,"1")}document.documentElement.dataset.theme=localStorage.getItem("religion-knowledge-theme")==="dark"?"dark":"light"}catch(e){}</script></head>'+
    '<body class="rk-with-sitebar"><a class="skip" href="#main">Skip to research updates</a><header class="rk-sitebar"><div class="rk-sitebar-inner"><a class="rk-brand" href="index.html">Religion Knowledge<small>Research library</small></a><nav class="rk-global-nav" aria-label="Site navigation"><a href="index.html">Library</a><a href="history.html">History</a><a href="religion-law.html">Religion &amp; Law</a><a href="search.html">Search</a></nav><button class="rk-site-control" id="roadmap-theme" type="button" aria-label="Toggle theme">Theme</button></div></header>'+
    '<main id="main"><p><a href="index.html">← Research library</a></p><h1>Public Research Roadmap &amp; Updates</h1><p class="intro">See what has been released, what is being worked on, and which topics need more source review. Links open the research available in this library; descriptions of future work do not establish research findings.</p><p class="updated">Status last reviewed <time datetime="'+escape(data.lastReviewed)+'">'+escape(dateLabel(data.lastReviewed))+'</time></p>'+
    '<nav class="jump" aria-label="Research status">'+statuses.filter(([id])=>data.entries.some(r=>r.status===id)).map(([id,label])=>'<a href="#'+id+'-heading">'+label+'</a>').join('')+'</nav><div class="roadmap">'+sections+'</div><p class="intro">Research status describes the work, not the accuracy of every individual claim. See <a href="method-reference.html">research methods and evidence limits</a>.</p></main>'+
    '<script>document.getElementById("roadmap-theme").addEventListener("click",()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("religion-knowledge-theme",d.dataset.theme)}catch(e){}})</script></body></html>'),'roadmap.html');
}
