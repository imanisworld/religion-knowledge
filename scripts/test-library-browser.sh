#!/usr/bin/env bash
set -euo pipefail
browser=""
for candidate in google-chrome google-chrome-stable chromium chromium-browser; do
  if command -v "$candidate" >/dev/null 2>&1; then browser="$candidate";break;fi
done
[[ -n "$browser" ]] || { echo 'Chromium required' >&2; exit 1; }
tmp=$(mktemp -d)
pid=""
trap '[[ -z "$pid" ]] || kill "$pid" 2>/dev/null || true; rm -rf "$tmp"' EXIT
python3 - "$tmp" <<'PY'
from pathlib import Path
import sys
root=Path('dist/reader-site').resolve()
tmp=Path(sys.argv[1])
for p in root.iterdir():
    if p.name not in ('master-notes.html','index.html','patterns-synthesis.html','illness-explanations.html'):
        (tmp/p.name).symlink_to(p)
study=r'''<script>
setTimeout(()=>{
 try{
  const picker=document.getElementById('document-switcher');
  const nav=[...document.querySelectorAll('.rk-global-nav a')].map(a=>a.textContent);
  const grouped=picker.options.length===20&&picker.querySelector('optgroup[label="History & society"] option[value="patterns-synthesis.html"]');
  const related=document.querySelector('.rk-related-reading a[href="field-guide.html"]');
  if(!grouped||!related||nav.join(',')!=='Library,Browse,Search,Updates')throw Error('Shared navigation missing');
  document.querySelector('.reader-section-nav .reader-next').click();
  const active=document.querySelector('main > section:not([hidden])');
  document.getElementById('rk-reading-settings').click();
  const dialog=document.querySelector('.rk-reading-dialog');
  const saved=dialog.querySelector('.rk-saved-reading');
  saved.open=true;
  saved.querySelector('button').click();
  const rows=JSON.parse(localStorage.getItem('religion-library-bookmarks-v1')||'[]');
  const id=decodeURIComponent(rows[0]?.href.split('#')[1]||'');
  if(!rows[0]?.href.startsWith('master-notes.html#')||!active.contains(document.getElementById(id)))throw Error('Bookmark not anchored to active section');
  dialog.close();
  document.body.dataset.librarySmoke='pass';
 }catch(e){document.body.dataset.librarySmoke='fail';document.body.dataset.libraryDetail=String(e)}
},150);
</script>'''
home=r'''<script>
setTimeout(()=>{
 try{
  const saved=document.querySelector('.rk-saved-reading');
  const rows=JSON.parse(localStorage.getItem('religion-library-bookmarks-v1')||'[]');
  const links=[...saved.querySelectorAll('.rk-bookmarks a')];
  if(links.length!==1||links[0].getAttribute('href')!==rows[0].href)throw Error('Homepage bookmark missing');
  saved.querySelector('button').click();
  if(JSON.parse(localStorage.getItem('religion-library-bookmarks-v1')).length!==0)throw Error('Bookmark remove failed');
  document.body.dataset.librarySmoke='pass';
 }catch(e){document.body.dataset.librarySmoke='fail';document.body.dataset.libraryDetail=String(e)}
},150);
</script>'''
pattern=r'''<script>
setTimeout(()=>{
 try{
  function checkCaption(block){
  const caption=block.querySelector('caption');
  const table=block.querySelector('table');
  const rect=caption.getBoundingClientRect(), width=table.getBoundingClientRect().width;
  const lineHeight=parseFloat(getComputedStyle(caption).lineHeight)||parseFloat(getComputedStyle(caption).fontSize)*1.7;
  return innerWidth>640||(rect.width>=width*.85&&rect.height<=lineHeight*4+16&&rect.width>150);
 }
  const select=document.querySelector('.rk-topic-pager select');
  if(!select)throw Error('Missing specialist selector');
  const stage=new URLSearchParams(location.search).get('stage');
  if(stage==='select'){
    select.value='2';select.dispatchEvent(new Event('change',{bubbles:true}));
    const active=document.querySelector('.rk-active-topic');
    const saved=localStorage.getItem('religion-specialist-topic-v1:'+location.pathname);
    if(!active||saved!==active.id)throw Error('Selected specialist topic not persisted');
  }else if(stage==='resume'){
    const saved=localStorage.getItem('religion-specialist-topic-v1:'+location.pathname);
    if(!saved||document.querySelector('.rk-active-topic')?.id!==saved)throw Error('Specialist topic did not resume');
  }else if(stage==='explicit'){
    if(document.querySelector('.rk-active-topic')?.id!=='cause')throw Error('Explicit link lost precedence');
  }else if(stage==='comparison'){
    const block=document.querySelector('#pattern-comparison + p + .rk-table');
    const rows=[...block.querySelectorAll('tbody tr')];
    const visible=rows.filter(row=>!row.hidden&&row.getClientRects().length>0);
    if(rows.length!==11||visible.length!==11||!checkCaption(block)||document.documentElement.scrollWidth>innerWidth+2)throw Error(JSON.stringify({rows:rows.length,visible:visible.length,caption:checkCaption(block),viewport:innerWidth}));
  }else throw Error('Unknown probe stage');
  document.body.dataset.librarySmoke='pass';
 }catch(e){document.body.dataset.librarySmoke='fail';document.body.dataset.libraryDetail=String(e)}
},150);
</script>'''
illness=r'''<script>
setTimeout(()=>{
 try{
  function checkCaption(block){
  const caption=block.querySelector('caption');
  const table=block.querySelector('table');
  const rect=caption.getBoundingClientRect(), width=table.getBoundingClientRect().width;
  const lineHeight=parseFloat(getComputedStyle(caption).lineHeight)||parseFloat(getComputedStyle(caption).fontSize)*1.7;
  return innerWidth>640||(rect.width>=width*.85&&rect.height<=lineHeight*4+16&&rect.width>150);
 }
  const block=document.querySelector('[data-rk-evidence-comparison="illness-2"]');
  const rows=[...block.querySelectorAll('tbody tr')];
  const labels=['Text and setting','What the source says','What this establishes','What it does not establish'];
  const correct=rows.length===6&&rows.every(row=>row.cells.length===4&&[...row.cells].every((cell,i)=>cell.dataset.label===labels[i]));
  const visible=block.getClientRects().length>0&&!block.closest('[hidden]');
  const fits=document.documentElement.scrollWidth<=innerWidth+2;
  const stacked=innerWidth>640||getComputedStyle(rows[0]).display==='block';
  const link=rows[0].querySelector('a');link.focus({preventScroll:true});
  const focus=document.activeElement===link;
  const caption=checkCaption(block);
  if(!correct||!visible||!fits||!stacked||!focus||!caption)throw Error(JSON.stringify({correct,visible,fits,stacked,focus,caption,viewport:innerWidth}));
  document.body.dataset.librarySmoke='pass';
 }catch(e){document.body.dataset.librarySmoke='fail';document.body.dataset.libraryDetail=String(e)}
},150);
</script>'''
for name,probe in [('master-notes.html',study),('index.html',home),('patterns-synthesis.html',pattern),('illness-explanations.html',illness)]:
    text=(root/name).read_text(encoding='utf8')
    assert text.count('</body>')==1
    (tmp/name).write_text(text.replace('</body>',probe+'</body>'),encoding='utf8')
PY
python3 -m http.server 8797 --bind 127.0.0.1 --directory "$tmp" >"$tmp/server.log" 2>&1 &
pid=$!
for i in {1..40}; do
  if curl -fsS http://127.0.0.1:8797/index.html >/dev/null 2>&1; then break;fi
  sleep .2
done
curl -fsS http://127.0.0.1:8797/index.html >/dev/null
# One bounded document load per process. Reuse a profile to test actual
# persisted localStorage across closed/reopened browser sessions. Do not
# navigate/reload under --dump-dom; that can stall its virtual-time budget.
run_page() {
  local size="$1" stage="$2" route="$3" out="$tmp/dom-$1-$2.html" log="$tmp/chrome-$1-$2.log"
  if ! timeout --kill-after=3s 30s "$browser" --headless --no-sandbox --disable-gpu --hide-scrollbars \
    --no-first-run --disable-background-networking \
    --host-resolver-rules='MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND' \
    --user-data-dir="$tmp/profile-$size" --window-size="$size" --virtual-time-budget=5500 \
    --dump-dom "http://127.0.0.1:8797/$route" >"$out" 2>"$log"; then
    echo "LIBRARY_BROWSER_PROCESS_FAIL viewport=$size stage=$stage" >&2
    tail -20 "$log" >&2; exit 1
  fi
  if ! grep -Fq 'data-library-smoke="pass"' "$out"; then
    echo "LIBRARY_BROWSER_ASSERTION_FAIL viewport=$size stage=$stage" >&2
    grep -o 'data-library-[^>]*' "$out" | head -c 2000 >&2 || true
    exit 1
  fi
  echo "LIBRARY_BROWSER=PASS viewport=$size stage=$stage"
}
for size in 1280,800 390,844; do
  run_page "$size" save-bookmark master-notes.html
  run_page "$size" remove-bookmark index.html
  run_page "$size" choose-topic 'patterns-synthesis.html?stage=select'
  run_page "$size" resume-topic 'patterns-synthesis.html?stage=resume'
  run_page "$size" explicit-link 'patterns-synthesis.html?stage=explicit#cause'
  run_page "$size" synthesis-comparison 'patterns-synthesis.html?stage=comparison#pattern-comparison'
  run_page "$size" evidence-comparison 'illness-explanations.html#illness-2'
done
