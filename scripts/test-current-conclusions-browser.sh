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
root=Path.cwd()
tmp=Path(sys.argv[1])
for p in root.iterdir():
    if p.name not in ('search.html','field-guide.html','.git'):
        (tmp/p.name).symlink_to(p)
search_probe=r'''<script>
let attempts=0;
const timer=setInterval(()=>{
  const card=[...document.querySelectorAll('#results a.rcard')].find(a=>a.getAttribute('href')==='field-guide.html#s12-4');
  if(!card && ++attempts<40) return;
  clearInterval(timer);
  if(!card || !card.textContent.includes('Audit correction · disputed interpretation') || card.textContent.includes('Both passed without fulfillment')){
    document.body.dataset.correctionSmoke='fail-search';return;
  }
  sessionStorage.setItem('correction-search-passed','yes');
  card.click();
},100);
</script>'''
reader_probe=r'''<script>
setTimeout(()=>{
  try{
    const heading=document.getElementById('s12-4');
    const section=heading?.closest('main > section');
    const current=section?.querySelector('[data-current-conclusion="true"]');
    const history=section?.querySelector('.superseded-history');
    const audit=section?.querySelector('.audit[data-status="overstated"]');
    const visible=!!current && current.getClientRects().length>0 && !section.hidden;
    const arrived=sessionStorage.getItem('correction-search-passed')==='yes' && location.hash==='#s12-4' && !location.search;
    const closed=history && audit && !history.open && !audit.open;
    const clean=current && !current.textContent.includes('Both passed without fulfillment');
    history?.querySelector('summary')?.click();
    const original=history?.open && history.textContent.includes('Both passed without fulfillment');
    history?.querySelector('summary')?.click();
    audit?.querySelector('summary')?.click();
    const stamp=audit?.querySelector('.stamp');
    const provenance=audit?.open && audit.textContent.includes('CHECKED 12 AUG 2026') && !!stamp?.getClientRects().length && parseFloat(getComputedStyle(stamp).fontSize)>=14;
    audit?.querySelector('summary')?.click();
    const theme=document.getElementById('themebtn');
    const prior=document.documentElement.dataset.theme;
    theme?.click();
    const toggled=document.documentElement.dataset.theme!==prior;
    theme?.click();
    const restored=document.documentElement.dataset.theme===prior;
    const fits=document.documentElement.scrollWidth<=innerWidth+2;
    const passed=arrived&&visible&&closed&&clean&&original&&provenance&&toggled&&restored&&fits;
    document.body.dataset.correctionSmoke=passed?'pass':'fail-reader';
    document.body.dataset.correctionDetail=JSON.stringify({arrived,visible,closed,clean,original,provenance,toggled,restored,fits,viewport:[innerWidth,innerHeight]});
  }catch(e){document.body.dataset.correctionSmoke='fail-exception';document.body.dataset.correctionDetail=String(e)}
},100);
</script>'''
for name,probe in [('search.html',search_probe),('field-guide.html',reader_probe)]:
    source=(root/name).read_text(encoding='utf-8')
    assert source.count('</body>')==1, name
    (tmp/name).write_text(source.replace('</body>',probe+'\n</body>'),encoding='utf-8')
PY
python3 -m http.server 8771 --bind 127.0.0.1 --directory "$tmp" >"$tmp/server.log" 2>&1 &
server_pid=$!
ready=0
for _ in {1..40}; do
  if curl -fsS http://127.0.0.1:8771/search.html >/dev/null 2>&1; then ready=1; break; fi
  sleep .2
done
[[ "$ready" -eq 1 ]] || { echo 'Test server unavailable' >&2; exit 1; }
for size in 1280,800 390,844; do
  "$BROWSER" --headless --no-sandbox --disable-gpu --hide-scrollbars \
    --user-data-dir="$tmp/profile-$size" --window-size="$size" --virtual-time-budget=12000 \
    --dump-dom 'http://127.0.0.1:8771/search.html?q=Mark%2013%3A30&doc=Observations' \
    >"$tmp/dom-$size.html" 2>"$tmp/chrome-$size.log"
  if ! grep -Fq 'data-correction-smoke="pass"' "$tmp/dom-$size.html"; then
    echo "Corrected Search-to-reader regression failed at $size" >&2
    grep -o 'data-correction-[^>]*' "$tmp/dom-$size.html" | head -c 2000 >&2 || true
    tail -20 "$tmp/chrome-$size.log" >&2 || true
    exit 1
  fi
  echo "CORRECTED_SEARCH_BROWSER=PASS viewport=$size"
done
