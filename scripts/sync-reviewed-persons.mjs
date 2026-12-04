import { marked } from 'marked';

// Explicitly reviewed public paragraph mappings only. The rest of the
// standalone reader remains unchanged; never publish the whole draft.
export const reviewedPersons = [
  ['person-macintyre-alasdair','MacIntyre, Alasdair'],
  ['person-mackie-jl','Mackie, J.L.'],
  ['person-macrina-the-younger','Macrina the Younger'],
  ['person-maitzen-stephen','Maitzen, Stephen'],
  ['person-maimonides','Maimonides'],
  ['person-malamat-abraham','Malamat, Abraham'],
];

export function syncReviewedPersons(source, html) {
  for (const [id,name] of reviewedPersons) {
    const prefix = '⟨UNRESOLVED⟩ **'+name+'**';
    const rows = source.split(/\r?\n/).filter(row=>row.startsWith(prefix));
    if (rows.length!==1) throw Error('Reviewed person marker or source changed: '+name);
    const row = rows[0].slice(prefix.length);
    const match = row.match(/^(.*?)`UNRESOLVED ([^`]+)`(.*)$/);
    if (!match) throw Error('Missing evidence warning: '+name);
    const md = match[1].trimEnd()+match[3];
    if (/<[a-z!/]/i.test(md)) throw Error('Raw HTML in reviewed person: '+name);
    const title = marked.parseInline('**'+name+'**');
    const warning = marked.parseInline('**Unresolved:** '+match[2]+'.');
    const body = marked.parseInline(md.trim());
    // Name remains the first strong element for stable Search titles.
    // Warning precedes long content so the Search excerpt cannot truncate it.
    const replacement = '<p id="'+id+'">'+title+' '+warning+' '+body+'</p>';
    const pattern = new RegExp('<p id="'+id+'">[\\s\\S]*?<\\/p>','g');
    if ([...html.matchAll(pattern)].length!==1) throw Error('Missing or duplicate person anchor: '+id);
    html=html.replace(pattern,()=>replacement);
  }
  return html;
}
