import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read=p=>fs.readFileSync(p,'utf8');
const data=p=>JSON.parse(read('research/religion-law/'+p));
const html=read('religion-law.html');
// Exercise the actual public rendering functions, without a browser or network.
const source=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>'));
const stop=source.indexOf("$('#stateSearch').addEventListener");
assert.ok(stop>0,'reader initialization boundary');
const sandbox=vm.createContext({});
vm.runInContext(source.slice(0,stop),sandbox);
const run=(code,input)=>{sandbox.input=input;return vm.runInContext(code,sandbox);};
const esc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function present(markup,value,where){if(value!==undefined&&value!==null&&String(value).length)assert.ok(markup.includes(esc(value)),where);}
function keys(row,allowed,where){for(const k of Object.keys(row))assert.ok(allowed.includes(k),where+' unreviewed field: '+k);}
const laws=[...data('records/us-federal-starter.json'),...data('records/us-state-starter.json')];
const statuses={in_force:'In force',in_force_limited:'In force, limited',unenforceable:'Unenforceable',repealed:'Repealed',superseded:'Superseded',historical:'Historical'};
test('classified comparison rows preserve full legal effect, dates, authority and distinct enforceability',()=>{
  for(const r of laws){
    keys(r,['id','jurisdiction','subnational_jurisdiction','legal_level','formal_citation','date_enacted_or_decided','subject','legal_effect','classification','religion_connection','evidence_type','competing_causes','scope_note','status','enforcement_note','primary_authority','explanatory_authority','last_verified','review_priority','confidence','notes'],r.id);
    const row=run('recordRow(normalizeStructured([input])[0])',r);
    for(const k of ['formal_citation','subject','legal_effect','jurisdiction','subnational_jurisdiction','legal_level','date_enacted_or_decided','religion_connection','scope_note','enforcement_note','primary_authority','explanatory_authority','last_verified','confidence'])present(row,r[k],r.id+' '+k);
    for(const v of [...r.evidence_type,...r.competing_causes])present(row,v,r.id+' evidence');
    assert.ok(Object.hasOwn(statuses,r.status),r.id+' unreviewed status');
    assert.ok(row.includes('>'+statuses[r.status]+'</span>'),r.id+' status');
    assert.ok(row.includes('href="'+(r.subnational_jurisdiction?'#state='+run('slugifyPlace(input)',r.subnational_jurisdiction):'#doc=federal')+'"'),r.id+' route');
  }
  assert.ok(!laws.some(r=>r.id==='US-TX-PENAL-21-06'));
  assert.equal(data('records/pending-causation/us-tx-penal-21-06.json').record.status,'unenforceable');
});
test('dated state context preserves reported shares, vacant offices, affiliation limits and source links',()=>{
  for(const c of data('context/us-state-context.json')){
    keys(c,['state','slug','coverage_status','last_verified','population','power'],c.state);
    keys(c.population,['source_name','source_url','survey_period','margin_of_error','shares','summary_note'],c.state);
    keys(c.power,['as_of','coverage_status','tracked_positions','documented_affiliations','summary','officeholders'],c.state);
    const row=run('renderStateContext(input)',c);
    for(const v of [c.last_verified,c.population.source_name,c.population.source_url,c.population.survey_period,c.population.margin_of_error,c.population.summary_note,c.power.as_of,c.power.summary])present(row,v,c.state);
    assert.ok(row.includes('Holder (at review date)'));
    assert.ok(row.includes('does not establish why a law exists'));
    for(const s of c.population.shares){keys(s,['label','value_display','percent','group'],c.state);present(row,s.label,c.state);present(row,s.value_display,c.state);}
    for(const h of c.power.officeholders){keys(h,['office','name','affiliation_status','affiliation','affiliation_detail','office_source','affiliation_source','source_note'],c.state);for(const k of ['office','name','affiliation','affiliation_detail','office_source','affiliation_source','source_note'])present(row,h[k],c.state+' '+k);}
    assert.equal(c.power.tracked_positions,c.power.officeholders.filter(h=>h.affiliation_status!=='not_applicable').length,c.state+' denominator');
    assert.equal(c.power.documented_affiliations,c.power.officeholders.filter(h=>h.affiliation_status==='documented').length,c.state+' documented');
  }
});
test('overview tables preserve each published field, scope and source identity',()=>{
  for(const [file,variable,render,fields] of [
    ['policy-influence.json','policyRows','renderPolicyTable',['issue','government_question','religion_involvement','legal_status']],
    ['global-legal-structure.json','globalRows','renderGlobalTable',['issue','us_structure','global_structure']],
    ['institutional-practice.json','practiceRows','renderPracticeTable',['layer','example','formal_status','observed_practice','interpretation']]
  ]){
    for(const r of data('records/'+file)){
      keys(r,['id',...fields,'sources','last_verified','confidence','scope_note'],r.id);
      const row=run(variable+'=[input];'+render+'()',r);
      for(const k of [...fields,'last_verified','confidence','scope_note'])present(row,r[k],r.id+' '+k);
      for(const s of r.sources){keys(s,['label','url','type'],r.id);for(const v of [s.label,s.url,s.type.replaceAll('_',' ')])present(row,v,r.id+' source');}
    }
  }
});
