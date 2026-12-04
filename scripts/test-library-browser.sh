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
    if p.name not in ('master-notes.html','index.html','patterns-synthesis.html'):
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
  location.href='index.html';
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
  location.href='patterns-synthesis.html';
 }catch(e){document.body.dataset.librarySmoke='fail';document.body.dataset.libraryDetail=String(e)}
},150);
</script>'''
pattern=r'''<script>
setTimeout(()=>{
 try{
  const select=document.querySelector('.rk-topic-pager select');
  if(!select)throw Error('Missing specialist selector');
  if(!sessionStorage.getItem('library-resume-stage')){
    select.value='2';select.dispatchEvent(new Event('change',{bubbles:true}));
    const active=document.querySelector('.rk-active-topic');
    sessionStorage.setItem('library-resume-id',active.id);
    sessionStorage.setItem('library-resume-stage','return');
    history.replaceState(null,'',location.pathname);
    location.reload();
    return;
  }
  if(sessionStorage.getItem('library-resume-stage')==='return'){
    if(document.querySelector('.rk-active-topic')?.id!==sessionStorage.getItem('library-resume-id'))throw Error('Specialist topic did not resume');
    sessionStorage.setItem('library-resume-stage','explicit');
    location.hash='#cause';
    location.reload();
    return;
  }
  if(document.querySelector('.rk-active-topic')?.id!=='cause')throw Error('Explicit link lost precedence');
  document.body.dataset.librarySmoke='pass';
 }catch(e){document.body.dataset.librarySmoke='fail';document.body.dataset.libraryDetail=String(e)}
},150);
</script>'''
for name,probe in [('master-notes.html',study),('index.html',home),('patterns-synthesis.html',pattern)]:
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
for size in 1280,800 390,844; do
  out="$tmp/dom-$size.html"
  timeout --kill-after=3s 30s "$browser" --headless --no-sandbox --disable-gpu --hide-scrollbars \
    --no-first-run --disable-background-networking \
    --host-resolver-rules='MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND' \
    --user-data-dir="$tmp/profile-$size" --window-size="$size" --virtual-time-budget=13000 \
    --dump-dom http://127.0.0.1:8797/master-notes.html >"$out" 2>"$tmp/chrome-$size.log" || { tail -20 "$tmp/chrome-$size.log"; exit 1; }
  if ! grep -Fq 'data-library-smoke="pass"' "$out"; then
    grep -o 'data-library-[^>]*' "$out" | head -c 2000 || true
    exit 1
  fi
  echo "LIBRARY_BROWSER=PASS $size grouped_navigation related_reading bookmark_roundtrip specialist_resume explicit_link"
done
