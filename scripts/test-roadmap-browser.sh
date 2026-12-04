#!/usr/bin/env bash
set -euo pipefail
browser=""
for cmd in google-chrome google-chrome-stable chromium chromium-browser; do
  if command -v "$cmd" >/dev/null; then browser="$cmd"; break; fi
done
[[ -n "$browser" ]] || { echo "Chromium required" >&2; exit 1; }
tmp="$(mktemp -d)"
pid=""
cleanup(){ [[ -z "$pid" ]] || kill "$pid" 2>/dev/null || true; rm -rf "$tmp"; }
trap cleanup EXIT
python3 - "$tmp" <<'PY'
from pathlib import Path
import sys
root=Path('dist/reader-site').resolve()
tmp=Path(sys.argv[1])
(tmp/'site-shell.css').symlink_to(root/'site-shell.css')
(tmp/'reading-preferences.js').symlink_to(root/'reading-preferences.js')
probe=r"""<script>
setTimeout(()=>{
 try {
  const first=document.querySelector('.roadmap li'),link=first.querySelector('a'),theme=document.getElementById('roadmap-theme');
  const dark=new URLSearchParams(location.search).get('theme')==='dark';
  document.documentElement.dataset.theme=dark?'dark':'light';
  const start=document.documentElement.dataset.theme;
  const bg=getComputedStyle(document.body).backgroundColor;
  theme.click();
  const toggled=document.documentElement.dataset.theme!==start&&getComputedStyle(document.body).backgroundColor!==bg;
  theme.click();
  link.focus();
  const focus=document.activeElement===link&&getComputedStyle(link).outlineStyle!=='none';
  const trigger=document.getElementById('rk-reading-settings');
  trigger.click();
  const dialog=document.querySelector('.rk-reading-dialog');
  const size=document.getElementById('rk-reading-text');
  const originalSize=parseFloat(getComputedStyle(first.querySelector('p')).fontSize);
  size.value='larger';size.dispatchEvent(new Event('change',{bubbles:true}));
  const adjusted=dialog.open&&parseFloat(getComputedStyle(first.querySelector('p')).fontSize)>originalSize;
  dialog.querySelector('button:first-child').click();
  const reset=document.body.dataset.rkText==='standard'&&size.value==='standard';
  dialog.querySelector('button:last-child').click();
  const closed=!dialog.open;
  const checks={adjusted,reset,closed,width:document.documentElement.scrollWidth<=innerWidth+2,
    text:parseFloat(getComputedStyle(first.querySelector('p')).fontSize)>=14,
    status:document.querySelectorAll('.roadmap section').length===4,
    touch:link.getBoundingClientRect().height>=43,
    focus,toggled,restored:document.documentElement.dataset.theme===start};
  document.body.dataset.roadmapQa=Object.values(checks).every(Boolean)?'pass':'fail';
  document.body.dataset.roadmapDetail=JSON.stringify(checks);
 }catch(e){document.body.dataset.roadmapQa='fail';document.body.dataset.roadmapDetail=String(e)}
},100);
</script>"""
(tmp/'roadmap.html').write_text((root/'roadmap.html').read_text(encoding='utf-8').replace('</body>',probe+'</body>'),encoding='utf-8')
PY
python3 -m http.server 8796 --bind 127.0.0.1 --directory "$tmp" >"$tmp/server.log" 2>&1 &
pid=$!
for i in {1..40}; do
  if curl -fsS http://127.0.0.1:8796/roadmap.html >/dev/null 2>&1; then break; fi
  sleep .2
done
curl -fsS http://127.0.0.1:8796/roadmap.html >/dev/null
for size in 1280,900 390,844; do
  for theme in light dark; do
    out="$tmp/dom-$size-$theme.html"
    timeout --kill-after=3s 25s "$browser" --headless --no-sandbox --disable-gpu --hide-scrollbars --no-first-run --disable-background-networking \
      --host-resolver-rules='MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND' \
      --user-data-dir="$tmp/profile-$size-$theme" --window-size="$size" --virtual-time-budget=1800 \
      --dump-dom "http://127.0.0.1:8796/roadmap.html?theme=$theme" >"$out" 2>"$tmp/chrome.log" || { tail -20 "$tmp/chrome.log"; exit 1; }
    if ! grep -Fq 'data-roadmap-qa="pass"' "$out"; then
      grep -o 'data-roadmap-detail="[^"]*"' "$out" | head -1 || true
      exit 1
    fi
    echo "ROADMAP_BROWSER=PASS $size $theme"
  done
done
