// One public-facing library inventory. Search keys are existing index values; do not rename them casually.
export const collections = [
  {
    "id": "cultures",
    "title": "Religions & cultures",
    "description": "Explore documented traditions, cultures, deities and comparative reference material.",
    "pages": [
      {
        "href": "catalog.html",
        "title": "Gods, Religions & People",
        "description": "Find gods, religions, cultures, stories, and the people cited in this research.",
        "searchKey": "Gods, Religions & People",
        "generated": true
      },
      {
        "href": "traditions.html",
        "title": "Religions & Traditions",
        "description": "Explore 27 historical profiles with documented periods, types of evidence, and research limitations.",
        "searchKey": "Religions & Traditions",
        "generated": true
      },
      {
        "href": "comparisons.html",
        "title": "Comparison Tables",
        "description": "See timelines and tables comparing history, law, gender, and biblical texts.",
        "searchKey": null,
        "generated": false
      }
    ]
  },
  {
    "id": "society",
    "title": "History & society",
    "description": "Examine historical change, institutions, law, gender, illness and recurring patterns.",
    "pages": [
      {
        "href": "history.html",
        "title": "Historical Framework",
        "description": "Chronology, empires, textual history, and canon formation.",
        "searchKey": "History",
        "generated": false
      },
      {
        "href": "religion-law.html",
        "title": "Religion & Law",
        "description": "U.S. and comparative law research separating legal text, historical influence, current rationale, and enforceability.",
        "searchKey": "Religion & Law",
        "generated": false
      },
      {
        "href": "gender-over-time.html",
        "title": "Gender Over Time",
        "description": "Sex, gender systems, intersex history, religious roles, reproduction, law, and social classification across cultures and time.",
        "searchKey": "Gender Over Time",
        "generated": false
      },
      {
        "href": "illness-explanations.html",
        "title": "Illness Explanations",
        "description": "Ancient illness, spirits, divine punishment, medicine, contagion, and evidence limits.",
        "searchKey": "Illness Explanations",
        "generated": false
      },
      {
        "href": "patterns-synthesis.html",
        "title": "Patterns & Synthesis",
        "description": "Recurring patterns across religion, institutions, gender, colonialism, transmission, historical change, and evidence — with limits kept visible.",
        "searchKey": "Patterns & Synthesis",
        "generated": false
      }
    ]
  },
  {
    "id": "texts",
    "title": "Biblical texts & interpretations",
    "description": "Compare translations, fulfillment claims, law and covenant, and competing interpretations.",
    "pages": [
      {
        "href": "translations.html",
        "title": "Translations",
        "description": "Translation history and the choices behind disputed renderings.",
        "searchKey": "Translations",
        "generated": false
      },
      {
        "href": "translation-evidence.html",
        "title": "Translation Evidence",
        "description": "What changed in Bible translations, how it changed, why, and what the evidence establishes.",
        "searchKey": "Translation Evidence",
        "generated": false
      },
      {
        "href": "prophecy-audit.html",
        "title": "Biblical Prophecy Audit",
        "description": "Trace earlier passages, later fulfillment claims, and external historical evidence.",
        "searchKey": "Biblical Prophecy Audit",
        "generated": false
      },
      {
        "href": "law-covenant.html",
        "title": "Law & Covenant",
        "description": "Torah, the biblical covenants, Second Temple Judaism, and the scholarly debate over Paul and the law.",
        "searchKey": "Law & Covenant",
        "generated": false
      },
      {
        "href": "other-side.html",
        "title": "The Strongest Case",
        "description": "The strongest traditional and apologetic cases, stated fairly.",
        "searchKey": "The Strongest Case",
        "generated": false
      }
    ]
  },
  {
    "id": "study",
    "title": "Reading & study",
    "description": "Follow the ongoing study and its observations, questions, and corrections.",
    "pages": [
      {
        "href": "master-notes.html",
        "title": "Study Notes",
        "description": "The full study — audits, corrections, and the reading in progress.",
        "searchKey": "Study Notes",
        "generated": false
      },
      {
        "href": "field-guide.html",
        "title": "Observations",
        "description": "Reading and conversation reference: claims, context, questions, and sources.",
        "searchKey": "Observations",
        "generated": false
      }
    ]
  },
  {
    "id": "evidence",
    "title": "Sources & research methods",
    "description": "Check publications, cited people, definitions and research methods.",
    "pages": [
      {
        "href": "sources.html",
        "title": "Sources & Primary Texts",
        "description": "Named scholars, publications, and primary-text citations.",
        "searchKey": "Sources",
        "generated": false
      },
      {
        "href": "cited-persons.html",
        "title": "Cited Persons",
        "description": "Who the cited scholars, theologians, historians, and other sources are — including relevant context and flags.",
        "searchKey": "Cited Persons",
        "generated": false
      },
      {
        "href": "method-reference.html",
        "title": "Method & Reference",
        "description": "Survey method, open audit queue, reading timeline.",
        "searchKey": "Method & Reference",
        "generated": false
      },
      {
        "href": "glossary.html",
        "title": "Glossary",
        "description": "Terms and definitions used across the study.",
        "searchKey": "Glossary",
        "generated": false
      }
    ]
  },
  {
    "id": "personal",
    "title": "Personal record",
    "description": "A separate reconstruction of remembered beliefs; unknowns remain explicit.",
    "pages": [
      {
        "href": "personal-belief-history.html",
        "title": "Personal Belief History",
        "description": "A reconstruction log for what I actually believed at different stages, with unknowns preserved.",
        "searchKey": null,
        "generated": false
      }
    ]
  },
  {
    "id": "utilities",
    "title": "Library tools",
    "description": "Find a specific topic or check research progress.",
    "pages": [
      {
        "href": "search.html",
        "title": "Search the Library",
        "description": "Look up a name, word, place, or question across the research.",
        "searchKey": null,
        "generated": false
      },
      {
        "href": "roadmap.html",
        "title": "Research Roadmap & Updates",
        "description": "See recent releases, current reviews, and planned research.",
        "searchKey": null,
        "generated": true
      }
    ]
  }
];

export const pages=collections.flatMap(group=>group.pages.map(page=>({...page,group:group.id})));
export const publicPageFiles=['index.html',...pages.map(page=>page.href)];
export const searchGroups=collections.filter(g=>g.pages.some(p=>p.searchKey)).map(g=>({
  id:g.id,title:g.title,documents:g.pages.filter(p=>p.searchKey).map(p=>p.searchKey)
}));
export const globalLinks=[['index.html','Library'],['index.html#collections','Browse'],['search.html','Search'],['roadmap.html','Updates']];
export const escapeHtml=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function validateCollections(groups=collections) {
  const ids=new Set(),hrefs=new Set(),keys=new Set();
  for(const g of groups){
    if(!/^[a-z][a-z-]*$/.test(g.id)||ids.has(g.id)||!g.title||!g.description||!g.pages.length)throw Error('Invalid library collection '+g.id);
    ids.add(g.id);
    for(const p of g.pages){
      if(!/^[a-z][a-z0-9-]*\.html$/.test(p.href)||p.href==='index.html'||hrefs.has(p.href)||!p.title||!p.description||typeof p.generated!=='boolean')throw Error('Invalid or duplicate library page '+p.href);
      hrefs.add(p.href);
      if(p.searchKey!==null){
        if(typeof p.searchKey!=='string'||!p.searchKey||keys.has(p.searchKey))throw Error('Invalid or duplicate Search key '+p.searchKey);
        keys.add(p.searchKey);
      }
    }
  }
  return true;
}
validateCollections();
export function validateSearchCoverage(index) {
  const actual=new Set(index.map(row=>row.doc));
  const expected=new Set(pages.map(p=>p.searchKey).filter(Boolean));
  if(actual.size!==expected.size||[...expected].some(key=>!actual.has(key)))throw Error('Library Search key coverage drift: '+JSON.stringify({missing:[...expected].filter(k=>!actual.has(k)),unclassified:[...actual].filter(k=>!expected.has(k))}));
  for(const row of index){
    const page=pages.find(p=>p.searchKey===row.doc);
    if(!page||row.url.split(/[?#]/)[0]!==page.href)throw Error('Search route does not match collection: '+row.url);
  }
}
export function renderGlobalNav(currentFile) {
  return '<nav class="rk-global-nav" aria-label="Site navigation">'+globalLinks.map(([href,label])=>'<a href="'+escapeHtml(href)+'"'+(href===currentFile?' aria-current="page"':'')+'>'+escapeHtml(label)+'</a>').join('')+'</nav>';
}
export function renderDocumentOptions(currentFile) {
  return collections.map(group=>'<optgroup label="'+escapeHtml(group.title)+'">'+group.pages.filter(p=>group.id!=='utilities').map(p=>'<option value="'+p.href+'"'+(p.href===currentFile?' selected':'')+'>'+escapeHtml(p.title)+'</option>').join('')+'</optgroup>').filter((_,i)=>collections[i].id!=='utilities').join('');
}
export function renderCollectionSections() {
  return collections.map(group=>'<section id="'+group.id+'" aria-labelledby="'+group.id+'-title" class="rk-collection"><div class="section-head"><div><h2 id="'+group.id+'-title">'+escapeHtml(group.title)+'</h2></div><p>'+escapeHtml(group.description)+'</p></div><div class="grid">'+group.pages.map(p=>'<a class="card" href="'+p.href+'"><h3>'+escapeHtml(p.title)+'</h3><p>'+escapeHtml(p.description)+'</p></a>').join('')+'</div></section>').join('\n');
}
export function renderCollectionJump() {
  return '<nav class="rk-collection-jump" aria-label="Browse collections">'+collections.map(g=>'<a href="#'+g.id+'">'+escapeHtml(g.title)+'</a>').join('')+'</nav>';
}
// Editorial navigation relationships, not claim equivalence or source verification.
const connections={
  'catalog.html':['traditions.html','comparisons.html','history.html'],
  'traditions.html':['catalog.html','history.html','comparisons.html'],
  'comparisons.html':['catalog.html','history.html','religion-law.html','gender-over-time.html'],
  'history.html':['traditions.html','translations.html','sources.html'],
  'religion-law.html':['law-covenant.html','gender-over-time.html','patterns-synthesis.html'],
  'gender-over-time.html':['religion-law.html','patterns-synthesis.html','history.html'],
  'illness-explanations.html':['history.html','prophecy-audit.html','sources.html'],
  'patterns-synthesis.html':['history.html','comparisons.html','method-reference.html'],
  'translations.html':['translation-evidence.html','history.html','sources.html'],
  'translation-evidence.html':['translations.html','sources.html','method-reference.html'],
  'prophecy-audit.html':['other-side.html','history.html','sources.html'],
  'law-covenant.html':['religion-law.html','translations.html','history.html'],
  'other-side.html':['prophecy-audit.html','field-guide.html','method-reference.html'],
  'master-notes.html':['field-guide.html','sources.html','method-reference.html'],
  'field-guide.html':['master-notes.html','other-side.html','method-reference.html'],
  'sources.html':['cited-persons.html','method-reference.html','history.html'],
  'cited-persons.html':['sources.html','method-reference.html','glossary.html'],
  'method-reference.html':['sources.html','cited-persons.html','glossary.html'],
  'glossary.html':['method-reference.html','sources.html','master-notes.html']
};
export function relatedPages(file) {
  return (connections[file]||[]).map(href=>{
    const p=pages.find(p=>p.href===href);
    if(!p||href===file)throw Error('Invalid related reading destination '+href);
    return {href:p.href,title:p.title};
  });
}
