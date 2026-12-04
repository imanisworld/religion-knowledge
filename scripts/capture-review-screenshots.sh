#!/usr/bin/env bash
# Capture the built site for human review; no second framework or build.
set -euo pipefail
root="$PWD/dist/reader-site"
out="$PWD/dist/visual-review"
mode="${1:-sample}"
[[ "$mode" == sample || "$mode" == --full ]] || { echo "Usage: $0 [--full]" >&2; exit 2; }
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
python3 - "$tmp/site" "$mode" "$out" <<'PY'
import json, re, sys
from pathlib import Path
root, mode, out=Path(sys.argv[1]), sys.argv[2], Path(sys.argv[3])
pages=sorted(p.stem for p in root.glob("*.html")) if mode=="--full" else ["index","master-notes","search","catalog","traditions","religion-law"]
# The baseline matrix captures entry views, avoiding the headless initial
# fragment-scroll compositor issue. Browser smoke tests retain direct-link checks.
routes={"search":"?q=Akan","religion-law":"#doc=federal"}
samples=[]
for page in pages:
    original=(root/(page+".html")).read_text(encoding="utf-8")
    for theme in ("light","dark"):
        seed=("<script>try{localStorage.setItem('religion-knowledge-theme-default-v2','1');"
              "localStorage.setItem('religion-knowledge-theme',"+json.dumps(theme)+");"
              "}catch(e){}document.documentElement.dataset.theme="+json.dumps(theme)+";</script>")
        rendered,n=re.subn(r"<head(?:\s[^>]*)?>",lambda m:m.group()+seed,original,count=1,flags=re.I)
        if n!=1: raise RuntimeError("Missing head: "+page)
        (root/(page+"-visual-"+theme+".html")).write_text(rendered,encoding="utf-8")
        for view,size in (("desktop","1280,900"),("mobile","390,844")):
            if mode!="--full" and page!="master-notes" and (view,theme) not in (("desktop","light"),("mobile","dark")): continue
            samples.append({"page":page,"theme":theme,"view":view,"size":size,
                "route":routes.get(page,""),"file":f"{page}-{view}-{theme}.png"})
(out/"capture-plan.json").write_text(json.dumps({"mode":mode,"samples":samples},indent=2)+"\n")
for x in samples:
    print("|".join(x[k] for k in ("page","theme","size","file","route")))
PY
python3 -m http.server 8794 --bind 127.0.0.1 --directory "$tmp/site" >"$tmp/server.log" 2>&1 &
pid=$!
for i in {1..40}; do
  if curl -fsS http://127.0.0.1:8794/release.json >/dev/null 2>&1; then break; fi
  sleep .2
done
curl -fsS http://127.0.0.1:8794/release.json >/dev/null
python3 - "$out/capture-plan.json" <<'PY' >"$tmp/plan"
import json,sys
for x in json.load(open(sys.argv[1]))["samples"]:
    print("|".join(x[k] for k in ("page","theme","size","file","route")))
PY
count=0
while IFS='|' read -r page theme size file route; do
  label="${file%.png}"
  timeout --kill-after=3s 20s "$browser" --headless --no-sandbox --disable-gpu \
    --no-first-run --disable-background-networking --hide-scrollbars --run-all-compositor-stages-before-draw \
    --host-resolver-rules='MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND' \
    --user-data-dir="$tmp/profile-$label" --window-size="$size" \
    --virtual-time-budget=4200 --screenshot="$out/$file" \
    "http://127.0.0.1:8794/$page-visual-$theme.html$route" >"$tmp/$label.log" 2>&1 || {
      tail -20 "$tmp/$label.log" >&2; exit 1;
    }
  test -s "$out/$file"
  # Uniform blank captures were 2.7–5.3 KB; reject suspiciously small
  # screenshots, while retaining human inspection for partial blank areas.
  [[ "$(wc -c < "$out/$file")" -ge 10000 ]] || { echo "Suspiciously small visual capture: $file" >&2; exit 1; }
  count=$((count+1))
done <"$tmp/plan"
echo "VISUAL_REVIEW_CAPTURED=$count ($mode; human acceptance required)"
