#!/usr/bin/env bash
set -euo pipefail
BROWSER=""
for candidate in google-chrome google-chrome-stable chromium chromium-browser; do
  if command -v "$candidate" >/dev/null 2>&1; then BROWSER="$candidate";break;fi
done
[[ -n "$BROWSER" ]] || { echo 'Chromium required' >&2;exit 1; }
tmp=$(mktemp -d)
pid=""
trap 'if [[ -n "$pid" ]]; then kill "$pid" 2>/dev/null || true; fi; rm -rf "$tmp"' EXIT
python3 - "$tmp" <<'PY'
from pathlib import Path
import sys
root=Path('dist/reader-site').resolve()
tmp=Path(sys.argv[1])
for p in root.iterdir():
    if p.name!='religion-law.html':
        (tmp/p.name).symlink_to(p)
probe=r'''<script>
(async()=>{
 const root=document.getElementById('content');
 const wait=async(predicate)=>{
   for(let i=0;i<60;i++){if(predicate())return;await new Promise(r=>setTimeout(r,75));}
   throw new Error('Timed out at '+location.hash+'; '+root.textContent.slice(0,180));
 };
 const overview=()=>root.querySelector('#policy-overview')&&!root.querySelector('#policy-overview').hidden&&root.querySelectorAll(':scope > section.section-block:not([hidden])').length===1;
 const method=()=>root.querySelector('.reference-dashboard h1')?.textContent==='Methodology'&&root.querySelector('.reference-dashboard > section.reference-panel:not([hidden])');
 const federal=()=>root.querySelector('.reference-dashboard h1')?.textContent.toLowerCase().includes('federal')&&root.querySelector('.reference-dashboard > section.reference-panel:not([hidden])');
 const state=()=>root.querySelector('h1')?.textContent.includes('Indiana')&&root.querySelector('section.rk-law-topic:not([hidden])');
 const picker=()=>root.querySelector('.rk-topic-pager select');
 const pickSecond=()=>{
   const s=picker();if(!s||s.options.length<2)throw Error('Missing section navigation at '+location.hash);
   s.value='1';s.dispatchEvent(new Event('change',{bubbles:true}));
 };
 try{
   await wait(overview);
   document.querySelector('[data-doc="methodology"]').click();
   await wait(()=>method()&&picker());
   pickSecond();
   const firstTopic=new URLSearchParams(location.hash.slice(1));
   if(firstTopic.get('doc')!=='methodology'||!firstTopic.get('topic')||root.querySelectorAll('.reference-dashboard > section.reference-panel:not([hidden])').length!==1||picker().value!=='1')throw Error('Methodology topic route lost');
   const deepLink=location.hash;
   sessionStorage.setItem('law-route-probe',deepLink);
   document.querySelector('[data-doc="federal"]').click();
   await wait(()=>federal()&&root.querySelector('.reference-panel .rk-table-pager:not([hidden])'));
   const rows=()=>[...root.querySelectorAll('.federal-table tbody > tr:not([hidden])')];
   const pager=root.querySelector('.reference-panel .rk-table-pager');
   const buttons=pager.querySelectorAll('button');
   if(picker() && !pager.contains(picker()))throw Error('Unexpected federal section picker');
   const total=root.querySelectorAll('.federal-table tbody > tr').length;
   if(total<=11||rows().length!==11||!buttons[0].disabled||buttons[1].disabled)throw Error('Federal first table page invalid');
   const first=rows()[0].textContent;
   buttons[1].click();
   if(rows().length!==total-11||rows()[0].textContent===first||!buttons[1].disabled||buttons[0].disabled||location.hash!=='#doc=federal')throw Error('Federal next table page invalid');
   buttons[0].click();
   if(rows().length!==11||rows()[0].textContent!==first)throw Error('Federal previous table page invalid');
   document.querySelector('[data-state="indiana"]').click();
   await wait(()=>state()&&picker());
   pickSecond();
   if(new URLSearchParams(location.hash.slice(1)).get('state')!=='indiana')throw Error('State topic route lost');
   location.hash=deepLink.slice(1);
   await wait(()=>method()&&picker()?.value==='1');
   location.hash='policy-overview';
   await wait(overview);
   if(root.querySelectorAll(':scope > .rk-topic-pager:not(.rk-topic-footer):not(.rk-table-pager)').length!==1)throw Error('Duplicate overview controls');
   document.body.dataset.lawRouteSmoke='pass';
 }catch(e){document.body.dataset.lawRouteSmoke='fail';document.body.dataset.lawRouteDetail=String(e);}
})();
</script>'''
s=(root/'religion-law.html').read_text(encoding='utf-8')
assert s.count('</body>')==1
(tmp/'religion-law.html').write_text(s.replace('</body>',probe+'\n</body>'),encoding='utf-8')
PY
python3 -m http.server 8773 --bind 127.0.0.1 --directory "$tmp" >"$tmp/server.log" 2>&1 &
pid=$!
ready=0
for _ in {1..40}; do
  if curl -fsS http://127.0.0.1:8773/religion-law.html >/dev/null 2>&1; then ready=1;break;fi
  sleep .2
done
[[ "$ready" -eq 1 ]] || { echo 'Test server unavailable' >&2;exit 1; }
for size in 1280,800 390,844; do
  timeout --kill-after=5s 30s "$BROWSER" --headless --no-sandbox --disable-gpu --hide-scrollbars \
    --no-first-run --disable-background-networking --host-resolver-rules='MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND' \
    --user-data-dir="$tmp/profile-$size" --window-size="$size" --virtual-time-budget=18000 \
    --dump-dom 'http://127.0.0.1:8773/religion-law.html#policy-overview' >"$tmp/dom-$size.html" 2>"$tmp/chrome-$size.log"
  if ! grep -Fq 'data-law-route-smoke="pass"' "$tmp/dom-$size.html"; then
    echo "Law route roundtrip failed at $size" >&2
    grep -o 'data-law-route-[^>]*' "$tmp/dom-$size.html" | head -c 2000 >&2 || true
    tail -20 "$tmp/chrome-$size.log" >&2 || true
    exit 1
  fi
  echo "LAW_ROUTE_ROUNDTRIP=PASS viewport=$size"
done
