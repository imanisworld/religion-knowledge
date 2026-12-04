#!/usr/bin/env bash
# Sample the already-built site for human review; no second framework or build.
set -euo pipefail
root="$PWD/dist/reader-site"
out="$PWD/dist/visual-review"
test -s "$root/release.json"
browser=""
for cmd in google-chrome google-chrome-stable chromium chromium-browser; do
  if command -v "$cmd" >/dev/null; then browser="$cmd"; break; fi
done
[[ -n "$browser" ]] || { echo "Chromium unavailable" >&2; exit 1; }
tmp="$(mktemp -d)"
pid=""
cleanup(){ [[ -z "$pid" ]] || kill "$pid" 2>/dev/null || true; rm -rf "$tmp"; }
trap cleanup EXIT
mkdir -p "$out" "$tmp/site"
cp -a "$root/." "$tmp/site/"
cp "$root/release.json" "$out/release.json"
python3 - "$tmp/site" <<'PY'
import json, re, sys
from pathlib import Path
root=Path(sys.argv[1])
for page in ("index", "master-notes", "search", "catalog", "traditions", "religion-law"):
    original=(root/(page+".html")).read_text(encoding="utf-8")
    for theme in ("light","dark"):
        seed=("<script>try{localStorage.setItem('religion-knowledge-theme-default-v2','1');"
              "localStorage.setItem('religion-knowledge-theme',"+json.dumps(theme)+");"
              "}catch(e){}document.documentElement.dataset.theme="+json.dumps(theme)+";</script>")
        rendered,n=re.subn(r"<head(?:\s[^>]*)?>",lambda m:m.group()+seed,original,count=1,flags=re.I)
        if n!=1: raise RuntimeError("Missing head: "+page)
        (root/(page+"-visual-"+theme+".html")).write_text(rendered,encoding="utf-8")
PY
python3 -m http.server 8794 --bind 127.0.0.1 --directory "$tmp/site" >"$tmp/server.log" 2>&1 &
pid=$!
for i in {1..40}; do
  if curl -fsS http://127.0.0.1:8794/release.json >/dev/null 2>&1; then break; fi
  sleep .2
done
curl -fsS http://127.0.0.1:8794/release.json >/dev/null
# Representative desktop/light and mobile/dark samples; existing browser tests
# exercise navigation and themes. Screenshots do not certify accessibility.
for page in index master-notes search catalog traditions religion-law; do
  for view in desktop mobile; do
    if [[ "$view" == desktop ]]; then size="1280,900"; theme="light"; else size="390,844"; theme="dark"; fi
    label="$page-$view-$theme"
    route=""
    case "$page" in
      search) route='?q=Akan';;
      traditions) route='#trad_akan_traditional_religion';;
      catalog) route='#catalog-dty_baal_hadad';;
      religion-law) route='#doc=federal';;
    esac
    timeout --kill-after=3s 20s "$browser" --headless --no-sandbox --disable-gpu \
      --no-first-run --disable-background-networking --hide-scrollbars \
      --user-data-dir="$tmp/profile-$label" --window-size="$size" \
      --virtual-time-budget=4200 --screenshot="$out/$label.png" \
      "http://127.0.0.1:8794/$page-visual-$theme.html$route" >"$tmp/$label.log" 2>&1 || {
        tail -20 "$tmp/$label.log" >&2; exit 1;
      }
    test -s "$out/$label.png"
  done
done
# The focused reader needs all four viewport/theme combinations. Preserve the
# 12 baseline samples; add the two missing Study Notes variants for UI review.
for view in desktop mobile; do
  if [[ "$view" == desktop ]]; then
    size="1280,900"; theme="dark"
  else
    size="390,844"; theme="light"
  fi
  label="master-notes-$view-$theme"
  timeout --kill-after=3s 20s "$browser" --headless --no-sandbox --disable-gpu \
    --no-first-run --disable-background-networking --hide-scrollbars \
    --user-data-dir="$tmp/profile-$label" --window-size="$size" \
    --virtual-time-budget=4200 --screenshot="$out/$label.png" \
    "http://127.0.0.1:8794/master-notes-visual-$theme.html" >"$tmp/$label.log" 2>&1 || {
      tail -20 "$tmp/$label.log" >&2; exit 1;
    }
  test -s "$out/$label.png"
done
echo "VISUAL_REVIEW_CAPTURED=14 (sample only; human acceptance required)"
