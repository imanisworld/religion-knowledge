// Explicit audited-current presentation mapping; preserve canonical Markdown and original audit HTML.
export function applyCurrentConclusions(filename,html) {
  if (filename !== 'field-guide.html') return html;
  // Explicit section-level pilot: derived from the dated correction already in the source.
  // Fail closed on structural or source drift. Other sections require individual mapping.
  const heading = '<section id="sec-12-4"><h2 data-num="12.4" id="s12-4"><span class="num">§12.4</span>Mark 13:30 / Matthew 16:28</h2>';
  const auditId = 'a-mark-13-matthew-16-preterist-counter-reading-and-the-parousia-delay-thesis';
  const marker = '<details class="audit" data-status="overstated" id="'+auditId+'">';
  const start = html.indexOf(heading);
  const end = html.indexOf('</section>', start);
  if (start < 0 || end < 0 || html.indexOf(heading,start+heading.length) !== -1) throw new Error('Current conclusion mapping: missing or ambiguous §12.4');
  const section = html.slice(start+heading.length,end);
  const auditStart = section.indexOf(marker);
  const auditEnd = section.indexOf('</details>',auditStart);
  const original = section.slice(0,auditStart);
  const audit = section.slice(auditStart,auditEnd+10);
  if (auditStart < 0 || auditEnd < 0 || section.indexOf(marker,auditStart+marker.length) !== -1 ||
      !original.includes('Specific deadlines. Both passed without fulfillment.') ||
      !audit.includes('CHECKED 12 AUG 2026') ||
      !audit.includes('This is a live scholarly dispute, not a settled conclusion.') ||
      !audit.includes('explicit future resurrection language.') ||
      section.slice(auditEnd+10).trim() !== '') throw new Error('Current conclusion mapping: §12.4 source changed; review before rendering');
  const summary = '<p data-current-conclusion="true"><strong>Current conclusion (audit dated 12 August 2026; interpretation disputed):</strong> Mark 13:30 and Matthew 16:28 contain temporal claims. Schweitzer and Ehrman interpret the predicted events as unfulfilled; Wright reads Mark 13 in connection with Jerusalem’s destruction in 70 CE, while France reads Matthew 16:28 in connection with the Transfiguration. John contains both present and future resurrection language (John 5:24, 5:28–29, 6:39–40, 11:24). The claim that John’s theology arose in response to failed deadlines remains disputed.</p>';
  return html.slice(0,start+heading.length)+summary+
    '<details class="superseded-history"><summary>Earlier wording — superseded by the audit</summary>'+original+'</details>'+
    section.slice(auditStart)+html.slice(end);
}

function readCurrentConclusion(body){const matches=[...body.matchAll(/<p data-current-conclusion="true"(?: data-correction-status="(current-corrected)")?>([\s\S]*?)<\/p>/g)];if(matches.length>1)throw new Error('Multiple current conclusions in a single Search section');return matches.length?{html:matches[0][2],status:matches[0][1]??'current-disputed'}:null;}

export function currentConclusionText(body,stripHtml) {
  const current=readCurrentConclusion(body);
  return current ? stripHtml(current.html) : null;
}

export function currentConclusionStatus(body) {
  return readCurrentConclusion(body)?.status ?? null;
}
