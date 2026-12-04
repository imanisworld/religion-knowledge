import { renderGlobalNav, renderDocumentOptions, searchGroups, relatedPages } from './library-collections.mjs';
// Public UI enhancement is deterministic and shared by generators and packaging.
export function withReadingPreferences(html) {
  const tag = '<script src="reading-preferences.js"></script>';
  const count = html.split(tag).length - 1;
  if (count > 1) throw new Error('Duplicate shared reading preferences script');
  if (!/<\/body>/i.test(html)) throw new Error('Public page missing body terminator');
  return count === 1 ? html : html.replace(/<\/body>/i, tag + '\n</body>');
}


// Built-site projection only: preserve original source HTML and Search extraction.
export function withLibraryNavigation(html,file) {
  const nav=/<nav\b[^>]*class="rk-global-nav"[^>]*>[\s\S]*?<\/nav>/g;
  if((html.match(nav)||[]).length!==1)throw Error('Expected one site navigation: '+file);
  html=html.replace(nav,()=>renderGlobalNav(file));
  const picker=/(<select\b[^>]*id="document-switcher"[^>]*>)[\s\S]*?(<\/select>)/;
  html=html.replace(picker,(_,start,end)=>start+renderDocumentOptions(file)+end);
  if(file==='search.html'){
    const data='<script type="application/json" id="rk-search-groups">'+JSON.stringify(searchGroups).replace(/</g,'\\u003c')+'</script>';
    if(!html.includes('id="rk-search-groups"'))html=html.replace(/<\/head>/i,()=>data+'</head>');
  }
  const related=relatedPages(file);
  if(related.length&&!html.includes('id="rk-related-pages"')){
    const data='<script type="application/json" id="rk-related-pages">'+JSON.stringify(related).replace(/</g,'\\u003c')+'</script>';
    html=html.replace(/<\/head>/i,()=>data+'</head>');
  }
  return html;
}
