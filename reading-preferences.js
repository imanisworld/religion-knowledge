/* Local, shared reading preferences. No content or research data is changed. */
(() => {
  'use strict';
  const main = document.querySelector('main');
  if(!main)return;
  const bookmarkKey='religion-library-bookmarks-v1';
  function getBookmarks(){
    try {
      const rows=JSON.parse(localStorage.getItem(bookmarkKey)||'[]');
      return Array.isArray(rows)?rows.filter(x=>typeof x?.title==='string'&&typeof x?.href==='string'&&/^[a-z][a-z0-9-]*\.html(?:#[^\s]*)?$/.test(x.href)).slice(0,100):[];
    }catch(_){return []}
  }
  function storeBookmarks(rows){try{localStorage.setItem(bookmarkKey,JSON.stringify(rows));return true}catch(_){return false}}
  function bookmarkList(parent){
    const list=document.createElement('ul');list.className='rk-bookmarks';
    function refresh(){
      list.replaceChildren();
      const rows=getBookmarks();
      if(!rows.length){const item=document.createElement('li');item.textContent='No saved reading yet.';list.append(item)}
      for(const row of rows){
        const li=document.createElement('li'),link=document.createElement('a'),remove=document.createElement('button');
        link.href=row.href;link.textContent=row.title;
        remove.type='button';remove.textContent='Remove';remove.setAttribute('aria-label','Remove '+row.title);
        remove.addEventListener('click',()=>{if(storeBookmarks(getBookmarks().filter(x=>x.href!==row.href)))refresh()});
        li.append(link,remove);list.append(li);
      }
    }
    parent.append(list);refresh();return refresh;
  }
  if(document.body.matches('.rk-landing-page')){
    const details=document.createElement('details');details.className='rk-saved-reading';
    const summary=document.createElement('summary');summary.textContent='Saved reading';
    details.append(summary);bookmarkList(details);
    main.querySelector('.hero')?.after(details);return;
  }
  if(document.body.matches('.rk-search-page'))return;
  // Put the existing navigation trigger in the header, not over the text.
  const menu = document.getElementById('menu');
  const header = document.querySelector('.rk-sitebar-inner');
  if (menu && header && document.body.classList.contains('rk-reader-page')) {
    header.prepend(menu);
    header.classList.add('rk-has-reader-menu');
    menu.setAttribute('aria-controls','rail');
  }
  const related=JSON.parse(document.getElementById('rk-related-pages')?.textContent||'[]');
  if(related.length){
    const details=document.createElement('details');
    details.className='rk-related-reading';
    const summary=document.createElement('summary');summary.textContent='Related reading';
    const list=document.createElement('ul');
    for(const item of related){
      const li=document.createElement('li'),a=document.createElement('a');
      a.href=item.href;a.textContent=item.title;li.append(a);list.append(li);
    }
    details.append(summary,list);
    const about=main.querySelector('.reader-about');
    if(about)about.append(details);
    else {
      const bar=main.querySelector('#tools');
      if(bar)bar.after(details);else main.append(details);
    }
  }
  const key = 'religion-reader-preferences-v1';
  const groups = [
    {id:'text', title:'Text size', options:[['standard','Standard'],['large','Large'],['larger','Extra large']]},
    {id:'spacing', title:'Line spacing', options:[['standard','Standard'],['relaxed','Relaxed'],['wide','Extra spacing']]},
    {id:'width', title:'Reading width', options:[['standard','Standard'],['narrow','Narrow'],['wide','Wide']]}
  ];
  const state = Object.fromEntries(groups.map(g => [g.id,'standard']));
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    for (const g of groups) if (g.options.some(([v]) => v === saved?.[g.id])) state[g.id] = saved[g.id];
  } catch (_) {}
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal !== 'function') return;
  dialog.className = 'rk-reading-dialog';
  dialog.setAttribute('aria-labelledby','rk-reading-title');
  const heading = document.createElement('h2');
  heading.id = 'rk-reading-title';
  heading.textContent = 'Reading settings';
  dialog.append(heading);
  const controls = new Map();
  function apply(persist = true) {
    for (const g of groups) {
      document.body.setAttribute('data-rk-'+g.id, state[g.id]);
      if (controls.has(g.id)) controls.get(g.id).value = state[g.id];
    }
    if (persist) try { localStorage.setItem(key, JSON.stringify(state)); } catch (_) {}
  }
  for (const g of groups) {
    const field = document.createElement('label');
    const label = document.createElement('span');
    label.textContent = g.title;
    const select = document.createElement('select');
    select.id = 'rk-reading-'+g.id;
    for (const [value, text] of g.options) select.add(new Option(text, value));
    select.addEventListener('change', () => {
      state[g.id] = select.value;
      apply();
    });
    controls.set(g.id,select);
    field.append(label,select);
    dialog.append(field);
  }
  const actions = document.createElement('div');
  actions.className = 'rk-reading-actions';
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.textContent = 'Reset';
  reset.addEventListener('click', () => {
    for (const g of groups) state[g.id] = 'standard';
    apply();
  });
  const done = document.createElement('button');
  done.type = 'button';
  done.textContent = 'Done';
  done.addEventListener('click', () => dialog.close());
  actions.append(reset,done);
  dialog.append(actions);
  const saved=document.createElement('details');saved.className='rk-saved-reading';
  const summary=document.createElement('summary');summary.textContent='Bookmarks';
  const save=document.createElement('button');save.type='button';save.textContent='Save current reading';
  const message=document.createElement('p');message.setAttribute('role','status');
  saved.append(summary,save,message);
  const refreshBookmarks=bookmarkList(saved);
  save.addEventListener('click',()=>{
    const file=location.pathname.split('/').pop();
    if(!/^[a-z][a-z0-9-]*\.html$/.test(file))return;
    const active=main.querySelector('.rk-active-topic:not([hidden]),.tradition-profile:not([hidden])')||
      main.querySelector(':scope > section:not([hidden])');
    const heading=active?.querySelector('h2[id],h3[id],summary h2[id]');
    let hashTarget=null;
    try { hashTarget=document.getElementById(decodeURIComponent(location.hash.slice(1))); }catch(_){}
    const explicitRoute=file==='religion-law.html'&&/^#(?:overview|doc=|state=)/.test(location.hash);
    const useHash=explicitRoute||!!hashTarget&&!hashTarget.closest('[hidden]')&&(!active||active.contains(hashTarget)||active===hashTarget);
    const anchor=useHash?location.hash:heading?.id?'#'+encodeURIComponent(heading.id):active?.id?'#'+encodeURIComponent(active.id):'';
    const href=file+anchor,title=document.title+(active?.querySelector('h2,h3')?' — '+active.querySelector('h2,h3').textContent.trim():'');
    const rows=[{href,title},...getBookmarks().filter(x=>x.href!==href)].slice(0,100);
    message.textContent=storeBookmarks(rows)?'Saved on this device.':'Unable to save in this browser.';
    refreshBookmarks();
  });
  dialog.append(saved);
  document.body.append(dialog);
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.id = 'rk-reading-settings';
  trigger.className = 'tbtn rk-reading-trigger';
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.textContent = 'Reading settings';
  trigger.addEventListener('click', () => dialog.showModal());
  const toolbar = document.querySelector('#tools');
  if (toolbar) toolbar.insertBefore(trigger, toolbar.querySelector('#focusbtn'));
  else {
    const bar = document.createElement('div');
    bar.className = 'rk-reading-settings-bar';
    bar.append(trigger);
    main.prepend(bar);
  }
  dialog.addEventListener('close', () => trigger.focus({preventScroll:true}));
  apply(false);
})();
