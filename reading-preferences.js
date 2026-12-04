/* Local, shared reading preferences. No content or research data is changed. */
(() => {
  'use strict';
  const main = document.querySelector('main');
  if (!main || document.body.matches('.rk-landing-page,.rk-search-page')) return;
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
