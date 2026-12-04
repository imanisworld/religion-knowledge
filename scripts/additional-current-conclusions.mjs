// Explicit mappings from existing dated corrections. Digest is a non-security drift guard, not an evidence verification.
const MAPPINGS = [
  {
    "id": "12-7",
    "audit": "a-constructing-the-argument-backward-overstates-the-q-evidence",
    "summary": "John 14:6 presents access to the Father through Jesus. Matthew 11:27 and Luke 10:22 contain a related Father–Son revelation motif, often associated with the hypothetical Q source. The existing audit therefore favors theological development and intensification of an earlier motif. John’s distinctive wording and differences from Mark remain important. The texts do not establish that John’s author invented the motif or constructed the argument backward.",
    "digest": "7346:f27fe1eb"
  },
  {
    "id": "12-10",
    "audit": "a-prophetic-hyperbole-prioritizing-ethics-not-a-canonical-contradiction",
    "summary": "Amos 5:21–24 rejects Israel’s offerings and calls for justice and righteousness. The existing audit identifies the dominant scholarly reading as a condemnation of worship performed without justice, using prophetic rhetorical exaggeration. Scholars also debate whether the passage reflects a deeper conflict with ritual requirements (see Groenewald 2019). The passage alone does not settle that debate. Compare Micah 6:6–8 and the companion audit.",
    "digest": "6579:58c1b23"
  },
  {
    "id": "12-11",
    "audit": "a-ethics-summarizing-language-continuous-with-torah-not-in-contradiction-to-it",
    "summary": "Micah 6:8 emphasizes justice, kindness and humility before God. The preceding verses escalate to child sacrifice, which Torah prohibits. The wording also echoes Deuteronomy 10:12–13. The existing audit identifies the dominant interpretation across critical and conservative scholars as an ethical summary within the covenant and a critique of ritual without justice. A categorical claim that Micah abolishes or contradicts the entire ritual system exceeds that evidence.",
    "digest": "7512:1a072379"
  },
  {
    "id": "12-2",
    "audit": "a-centuries-later-is-wrong-on-timeline",
    "status": "current-corrected",
    "day": 12,
    "summary": "Jeremiah 31:31 names the houses of Israel and Judah in a promise of covenant renewal. First-century Christian writings already apply new-covenant language to Jesus: 1 Corinthians 11:25 and Hebrews 8:8–12. The dated audit corrects the earlier claim that Christian application began centuries later and distinguishes that early interpretation from later doctrines that supersede Jewish covenant standing.",
    "digest": "5704:16806e7e"
  },
  {
    "id": "12-9",
    "audit": "a-proverbs-3-5-epistemological-content-and-the-missing-strongest-counter",
    "day": 13,
    "summary": "Proverbs 3:5 concerns trust in God and the orientation of human understanding. Fox emphasizes practical piety; Waltke and Longman describe an intellectual tradition in which inquiry is guided by trust in God. The passage does not directly address modern historical-critical biblical study. The argument that using it to prohibit interpretation is self-defeating remains a project inference; the audit identifies no named scholar who applies that argument to this verse.",
    "digest": "7387:45e1557d"
  },
  {
    "id": "12-12",
    "audit": "a-isaiah-55-8-9-context-and-the-limits-of-the-higher-ways-defense",
    "day": 12,
    "summary": "Isaiah 55:6–9 places God’s higher ways alongside the promise of abundant forgiveness. The audit distinguishes that textual context from a philosophical objection to invoking incomprehensibility selectively while asserting divine goodness. It also identifies the traditional account of analogical predication associated with Aquinas. The philosophical objection is an argument about the coherence of that defense, separate from the passage’s historical meaning.",
    "digest": "8822:141284a3"
  },
  {
    "id": "13-4",
    "audit": "a-logical-questions-the-traditional-answers-were-missing",
    "day": 10,
    "summary": "Theological responses to questions about Jesus’s prayer and death include Chalcedonian two-natures Christology and the communication of attributes. Thomas Morris (1986) and Oliver Crisp (2007) propose distinct accounts of Jesus’s knowledge in Mark 13:32. These solutions remain debated. The audit identifies unresolved questions concerning abandonment and Trinitarian analogies and does not yet supply verified named modern defenders for those specific issues.",
    "digest": "7242:78838945"
  }
];

function sectionDigest(text){let h=2166136261;for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619)>>>0;return text.length+":"+h.toString(16);}

export function applyAdditionalCurrentConclusions(filename,html){
 if(filename!=='field-guide.html')return html;
 for(const spec of MAPPINGS){
   const re=new RegExp('<section id="sec-'+spec.id+'">([\\s\\S]*?)</section>','g');
   const matches=[...html.matchAll(re)];
   if(matches.length!==1)throw Error('Current conclusion mapping: missing or ambiguous '+spec.id);
   const [section,body]=matches[0];
   if(sectionDigest(body)!==spec.digest)throw Error('Current conclusion mapping: source changed '+spec.id);
   const headingEnd=body.indexOf('</h2>')+5;
   const marker='<details class="audit" data-status="overstated" id="'+spec.audit+'">';
   const auditStart=body.indexOf(marker);
   const auditEnd=body.indexOf('</details>',auditStart)+10;
   if(headingEnd<5||auditStart<headingEnd||auditEnd<10||body.slice(auditEnd).trim()||!body.includes('CHECKED '+(spec.day??12)+' AUG 2026'))throw Error('Current conclusion mapping: unexpected audit structure '+spec.id);
   const corrected=spec.status==='current-corrected';
   const markerAttr=corrected?' data-correction-status="current-corrected"':'';
   const label=corrected?'chronology corrected':'interpretation disputed';
   const summary='<p data-current-conclusion="true"'+markerAttr+'><strong>Current conclusion (audit dated '+(spec.day??12)+' August 2026; '+label+'):</strong> '+spec.summary+'</p>';
   const replacement='<section id="sec-'+spec.id+'">'+body.slice(0,headingEnd)+summary+'<details class="superseded-history"><summary>Earlier wording — superseded by the audit</summary>'+body.slice(headingEnd,auditStart)+'</details>'+body.slice(auditStart)+'</section>';
   html=html.replace(section,replacement);
 }
 return html;
}
