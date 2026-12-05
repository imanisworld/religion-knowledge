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
  const correction=document.getElementById('cf-btn');
  const correctionInFlow=!correction||!!correction.closest('main')&&getComputedStyle(correction).position==='static';
  if(!selected||!fits||arrow.defaultPrevented||labelSize<14||!correctionInFlow){document.body.dataset.discoverySmoke='fail-filter-readability';document.body.dataset.discoveryDetail=JSON.stringify({selected,fits,prevented:arrow.defaultPrevented,labelSize});return;}
  const groupOption=[...select.options].find(o=>o.value==='collection:cultures');
  select.value=groupOption?.value||'';select.dispatchEvent(new Event('change',{bubbles:true}));
  const grouped=[...document.querySelectorAll('#results .rdoc')].every(node=>/Gods, Religions & People|Religions & Traditions/.test(node.textContent));
  const evidence=document.getElementById('evidence-filter');
  evidence.value=tradition?'tradition-profile':'catalog-record';
  evidence.dispatchEvent(new Event('change',{bubbles:true}));
  const filtered=[...document.querySelectorAll('#results .rcard')];
  const evidenceOk=filtered.length>0&&filtered.every(card=>card.textContent.includes(label))&&new URLSearchParams(location.search).get('evidence')===evidence.value;
  if(!groupOption||!grouped||!evidenceOk){document.body.dataset.discoverySmoke='fail-collection-evidence-filter';return;}
  document.body.dataset.discoveryNext=a.getAttribute('href');
  document.body.dataset.discoverySmoke='pass';
},100);
</script>'''
tradition_probe=r'''<script>
setTimeout(()=>{
  try{
    const profile=document.getElementById('trad_akan_traditional_religion');
    const link=profile?.querySelector('a[href="catalog.html#catalog-trad_akan_traditional_religion"]');
    if(location.hash!=='#trad_akan_traditional_religion'||location.search||profile?.hidden||!link||!profile.getClientRects().length){
      document.body.dataset.discoverySmoke='fail-tradition';return;
    }
    document.body.dataset.discoveryNext=link.getAttribute('href');
    document.body.dataset.discoverySmoke='pass';
  }catch(e){document.body.dataset.discoverySmoke='fail-tradition-exception';document.body.dataset.discoveryDetail=String(e);}
},150);
</script>'''
catalog_probe=r'''<script>
setTimeout(()=>{
  try{
    const id=location.hash.slice(1);
    const mode=id==='catalog-trad_akan_traditional_religion'?'tradition':id==='catalog-dty_baal_hadad'?'deity':'invalid';
    const row=document.getElementById(id);
    const group=row?.closest('details.group');
    const visible=!!row && !!group?.open && row.getClientRects().length>0 && !row.closest('tr').hidden;
    const exact=location.hash==='#'+id && !location.search;
    const knownTarget=mode!=='invalid';
    const fits=document.documentElement.scrollWidth<=innerWidth+2;
    const theme=document.getElementById('theme'),before=document.documentElement.dataset.theme;
    theme?.click();const switched=document.documentElement.dataset.theme!==before;
    const linkColorsMatch=()=>getComputedStyle(document.querySelector('main > p a')).color===getComputedStyle(document.querySelector('.jump a')).color;
    const switchedLinks=linkColorsMatch();
    theme?.click();const restored=document.documentElement.dataset.theme===before;
    const linkContrast=switchedLinks&&linkColorsMatch();
    document.body.dataset.discoverySmoke=(visible&&exact&&knownTarget&&fits&&switched&&restored&&linkContrast)?'pass':'fail-catalog';
    document.body.dataset.discoveryDetail=JSON.stringify({visible,exact,knownTarget,fits,switched,restored,linkContrast,mode});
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
# Run one bounded document load per Chromium process. Following the href
# emitted by each successful DOM probe avoids --dump-dom hanging across
# multiple document navigations under virtual time.
run_page() {
  local size="$1" label="$2" url="$3" dom="$tmp/dom-$1-$2.html" log="$tmp/chrome-$1-$2.log"
  if ! timeout --kill-after=5s 30s "$BROWSER" --headless --no-sandbox --disable-gpu --hide-scrollbars \
      --no-first-run --disable-background-networking \
      --host-resolver-rules='MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND' \
      --user-data-dir="$tmp/profile-$size-$label" --window-size="$size" --virtual-time-budget=5500 \
      --dump-dom "$url" >"$dom" 2>"$log"; then
    echo "Discovery browser process failed or timed out: $size $label" >&2
    tail -20 "$log" >&2 || true
    exit 1
  fi
  if ! grep -Fq 'data-discovery-smoke="pass"' "$dom"; then
    echo "Discovery navigation failed: $size $label" >&2
    grep -o 'data-discovery-[^>]*' "$dom" | head -c 2000 >&2 || true
    exit 1
  fi
}
next_href() {
  python3 - "$1" "$2" <<'PY'
from html.parser import HTMLParser
from pathlib import Path
import sys
class Probe(HTMLParser):
    def __init__(self):
        super().__init__()
        self.href=None
    def handle_starttag(self, tag, attrs):
        if tag=='body':
            self.href=dict(attrs).get('data-discovery-next')
p=Probe()
p.feed(Path(sys.argv[1]).read_text(encoding='utf-8'))
if p.href!=sys.argv[2]:
    raise SystemExit(f'Unexpected discovery destination: {p.href!r}')
print(p.href)
PY
}
origin='http://127.0.0.1:8772/'
for size in 1280,800 390,844; do
  run_page "$size" deity-search "$origin"'search.html?q=Baal&doc=Gods%2C%20Religions%20%26%20People'
  next=$(next_href "$tmp/dom-$size-deity-search.html" 'catalog.html#catalog-dty_baal_hadad')
  run_page "$size" deity-catalog "$origin$next"
  echo "PUBLIC_DISCOVERY_BROWSER=PASS viewport=$size route=deity"
  run_page "$size" tradition-search "$origin"'search.html?q=Akan&doc=Religions%20%26%20Traditions'
  next=$(next_href "$tmp/dom-$size-tradition-search.html" 'traditions.html#trad_akan_traditional_religion')
  run_page "$size" tradition-profile "$origin$next"
  next=$(next_href "$tmp/dom-$size-tradition-profile.html" 'catalog.html#catalog-trad_akan_traditional_religion')
  run_page "$size" tradition-catalog "$origin$next"
  echo "PUBLIC_DISCOVERY_BROWSER=PASS viewport=$size route=tradition"
done
