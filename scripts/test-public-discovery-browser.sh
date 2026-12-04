#!/usr/bin/env bash
set -euo pipefail
BROWSER=""
for candidate in google-chrome google-chrome-stable chromium chromium-browser; do
  if command -v "$candidate" >/dev/null 2>&1; then BROWSER="$candidate"; break; fi
done
[[ -n "$BROWSER" ]] || { echo 'Chromium required' >&2; exit 1; }
tmp=$(mktemp -d)
server_pid=""
trap 'if [[ -n "$server_pid" ]]; then kill "$server_pid" 2>/dev/null || true; fi; rm -rf "$tmp"' EXIT
python3 - "$tmp" <<'PY'
from pathlib import Path
import sys
root=Path('dist/reader-site').resolve()
tmp=Path(sys.argv[1])
for p in root.iterdir():
    if p.name not in ('search.html','catalog.html','traditions.html'):
        (tmp/p.name).symlink_to(p)
search_probe=r'''<script>
let attempts=0;
const mode=new URLSearchParams(location.search).get('doc');
const tradition=mode==='Religions & Traditions';
const target=tradition?'traditions.html#trad_akan_traditional_religion':'catalog.html#catalog-dty_baal_hadad';
const timer=setInterval(()=>{
  const a=[...document.querySelectorAll('#results a.rcard')].find(a=>a.getAttribute('href')===target);
  if(!a && ++attempts<40)return;
  clearInterval(timer);
  const label=tradition?'Historical profile · research in progress':'Research record · evidence limits apply';
  if(!a || !a.textContent.includes(label)){document.body.dataset.discoverySmoke='fail-search';return;}
  const select=document.getElementById('document-filter');
  const labelSize=parseFloat(getComputedStyle(a.querySelector('.flag-chip')).fontSize);
  const arrow=new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true,cancelable:true});
  select?.dispatchEvent(arrow);
  const selected=select?.value===mode && [...select.options].some(o=>o.value==='Law & Covenant');
  const fits=select && select.getBoundingClientRect().right<=innerWidth+1;
  if(!selected||!fits||arrow.defaultPrevented||labelSize<14){document.body.dataset.discoverySmoke='fail-filter-readability';document.body.dataset.discoveryDetail=JSON.stringify({selected,fits,prevented:arrow.defaultPrevented,labelSize});return;}
  sessionStorage.setItem('discovery-mode',tradition?'tradition':'deity');
  a.click();
},100);
</script>'''
tradition_probe=r'''<script>
setTimeout(()=>{
  try{
    const profile=document.getElementById('trad_akan_traditional_religion');
    const link=profile?.querySelector('a[href="catalog.html#catalog-trad_akan_traditional_religion"]');
    if(sessionStorage.getItem('discovery-mode')!=='tradition'||location.hash!=='#trad_akan_traditional_religion'||profile?.hidden||!link||!profile.getClientRects().length){
      document.body.dataset.discoverySmoke='fail-tradition';return;
    }
    sessionStorage.setItem('discovery-tradition-visible','yes');
    link.click();
  }catch(e){document.body.dataset.discoverySmoke='fail-tradition-exception';document.body.dataset.discoveryDetail=String(e);}
},150);
</script>'''
catalog_probe=r'''<script>
setTimeout(()=>{
  try{
    const mode=sessionStorage.getItem('discovery-mode');
    const id=mode==='tradition'?'catalog-trad_akan_traditional_religion':'catalog-dty_baal_hadad';
    const row=document.getElementById(id);
    const group=row?.closest('details.group');
    const visible=!!row && !!group?.open && row.getClientRects().length>0 && !row.closest('tr').hidden;
    const exact=location.hash==='#'+id && !location.search;
    const roundtrip=mode==='deity'||sessionStorage.getItem('discovery-tradition-visible')==='yes';
    const fits=document.documentElement.scrollWidth<=innerWidth+2;
    const theme=document.getElementById('theme'),before=document.documentElement.dataset.theme;
    theme?.click();const switched=document.documentElement.dataset.theme!==before;
    theme?.click();const restored=document.documentElement.dataset.theme===before;
    document.body.dataset.discoverySmoke=(visible&&exact&&roundtrip&&fits&&switched&&restored)?'pass':'fail-catalog';
    document.body.dataset.discoveryDetail=JSON.stringify({visible,exact,roundtrip,fits,switched,restored,mode});
  }catch(e){document.body.dataset.discoverySmoke='fail-catalog-exception';document.body.dataset.discoveryDetail=String(e);}
},200);
</script>'''
for name,probe in [('search.html',search_probe),('catalog.html',catalog_probe),('traditions.html',tradition_probe)]:
    s=(root/name).read_text(encoding='utf-8')
    assert s.count('</body>')==1,name
    (tmp/name).write_text(s.replace('</body>',probe+'\n</body>'),encoding='utf-8')
PY
python3 -m http.server 8772 --bind 127.0.0.1 --directory "$tmp" >"$tmp/server.log" 2>&1 &
server_pid=$!
ready=0
for _ in {1..40}; do
  if curl -fsS http://127.0.0.1:8772/search.html >/dev/null 2>&1; then ready=1; break; fi
  sleep .2
done
[[ "$ready" -eq 1 ]] || { echo 'Test server unavailable' >&2; exit 1; }
for size in 1280,800 390,844; do
  for mode in deity tradition; do
    if [[ "$mode" == deity ]]; then
      url='http://127.0.0.1:8772/search.html?q=Baal&doc=Gods%2C%20Religions%20%26%20People'
    else
      url='http://127.0.0.1:8772/search.html?q=Akan&doc=Religions%20%26%20Traditions'
    fi
    "$BROWSER" --headless --no-sandbox --disable-gpu --hide-scrollbars \
      --user-data-dir="$tmp/profile-$size-$mode" --window-size="$size" --virtual-time-budget=14000 \
      --dump-dom "$url" >"$tmp/dom-$size-$mode.html" 2>"$tmp/chrome-$size-$mode.log"
    if ! grep -Fq 'data-discovery-smoke="pass"' "$tmp/dom-$size-$mode.html"; then
      echo "Discovery navigation failed: $size $mode" >&2
      grep -o 'data-discovery-[^>]*' "$tmp/dom-$size-$mode.html" | head -c 2000 >&2 || true
      tail -20 "$tmp/chrome-$size-$mode.log" >&2
      exit 1
    fi
    echo "PUBLIC_DISCOVERY_BROWSER=PASS viewport=$size route=$mode"
  done
done
