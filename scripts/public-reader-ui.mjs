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


// Project the reviewed illness card fields losslessly into the shared table.
const evidenceColumns=['Text and setting','What the source says','What this establishes','What it does not establish'];
export function withEvidenceComparison(html,file) {
  if(file!=='illness-explanations.html')return html;
  const marker='data-rk-evidence-comparison="illness-2"';
  const matches=[...html.matchAll(/<div class="evidence-cards">((?:<article class="evidence-card">[\s\S]*?<\/article>)+)<\/div>/g)];
  if(html.includes(marker)){
    if(html.split(marker).length!==2||matches.length)throw Error('Duplicate illness comparison');
    return html;
  }
  if(matches.length!==1)throw Error('Expected one illness evidence comparison');
  const cards=[...matches[0][1].matchAll(/<article class="evidence-card"><h3>([\s\S]*?)<\/h3><dl>([\s\S]*?)<\/dl><\/article>/g)];
  if(!cards.length||cards.map(x=>x[0]).join('')!==matches[0][1])throw Error('Unrecognized illness evidence cards');
  const rows=cards.map(([,title,body])=>{
    const fields=[...body.matchAll(/<div><dt>([\s\S]*?)<\/dt><dd>([\s\S]*?)<\/dd><\/div>/g)];
    if(fields.map(x=>x[0]).join('')!==body||fields.length!==3||fields.some((f,i)=>f[1]!==evidenceColumns[i+1]))throw Error('Unexpected illness evidence fields');
    return '<tr role="row">'+[title,...fields.map(f=>f[2])].map((value,i)=>'<td role="cell" data-label="'+evidenceColumns[i]+'">'+value+'</td>').join('')+'</tr>';
  });
  const table='<div class="rk-table stack rk-evidence-comparison" role="region" aria-label="Ancient illness explanations and evidence limits" tabindex="0" '+marker+'><table role="table"><caption>Compare the accounts and what each source can establish.</caption><thead role="rowgroup"><tr role="row">'+evidenceColumns.map(label=>'<th role="columnheader" scope="col">'+label+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+rows.join('')+'</tbody></table></div>';
  return html.replace(matches[0][0],()=>table);
}


export function withSynthesisComparison(html,file){
  if(file!=='patterns-synthesis.html')return html;
  const marker='id="pattern-comparison"';
  if(html.includes(marker))return html;
  const method=/<section class="method">[\s\S]*?<\/section>/g;
  const methods=[...html.matchAll(method)];
  if(methods.length!==1)throw Error('Expected one synthesis method section');
  const patterns=[...html.matchAll(/<section class="pattern" id="([a-z][a-z-]*)">([\s\S]*?)<\/section>/g)];
  const seen=new Set();
  const labels=['Pattern','Summary','Existing confidence qualifier'];
  const rows=patterns.map(([,id,body])=>{
    const title=body.match(/<h2>([\s\S]*?)<\/h2>/)?.[1];
    const qualifier=body.match(/<span class="confidence[^"]*">([\s\S]*?)<\/span>/)?.[1];
    const summary=body.match(/<p>([\s\S]*?)<\/p>/)?.[1];
    if(seen.has(id)||!title||!qualifier||!summary)throw Error('Missing synthesis comparison field '+id);
    seen.add(id);
    return '<tr role="row">'+['<a href="#'+id+'">'+title+'</a>',summary,qualifier].map((value,i)=>'<td role="cell" data-label="'+labels[i]+'">'+value+'</td>').join('')+'</tr>';
  });
  if(!rows.length||rows.length!==(html.match(/<section class="pattern"\s/g)||[]).length)throw Error('Synthesis comparison coverage drift');
  const table='<h3 '+marker+'>Compare the patterns</h3><p>These are summaries and existing qualitative labels, not numerical scores or independently verified new claims. Open a pattern for its full context and limitations.</p><div class="rk-table stack table-wrap" role="region" aria-label="Synthesis pattern comparison" tabindex="0"><table role="table"><caption>Patterns and original confidence qualifiers</caption><thead role="rowgroup"><tr role="row">'+labels.map(label=>'<th role="columnheader" scope="col">'+label+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+rows.join('')+'</tbody></table></div>';
  return html.replace(methods[0][0],()=>methods[0][0].replace('</section>',()=>table+'</section>'));
}
