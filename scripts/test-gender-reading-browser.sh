#!/usr/bin/env bash
set -euo pipefail
BROWSER=""
for cmd in google-chrome google-chrome-stable chromium chromium-browser; do
  if command -v "$cmd" >/dev/null 2>&1; then BROWSER="$cmd"; break; fi
done
[[ -n "$BROWSER" ]] || { echo "Browser unavailable" >&2; exit 1; }
TMP="$(mktemp -d)"
PID=""
cleanup(){ [[ -z "$PID" ]] || kill "$PID" 2>/dev/null || true; rm -f gender-over-time.visual-{light,dark}.html; rm -rf "$TMP"; }
trap cleanup EXIT
python3 - <<'PY'
from pathlib import Path
source = Path("gender-over-time.html").read_text()
probe = r"""
<script>
setTimeout(() => {
  try {
    const theme = "__THEME__";
    document.documentElement.dataset.theme = theme;
    const root = document.querySelector("main[data-research-pager]");
    const sections = [...root.children].filter(n => n.tagName === "SECTION");
    const section = document.querySelector("#cases");
    const select = root.querySelector(".rk-topic-pager select");
    if (!select || !section) throw Error("Cases pager missing");
    select.value = String(sections.indexOf(section));
    select.dispatchEvent(new Event("change", {bubbles:true}));
    setTimeout(() => {
      try {
        const caseSelect = section.querySelector('.rk-topic-pager select[aria-label="Choose a case"]');
        if (!caseSelect || caseSelect.options.length < 2) throw Error("Case picker missing");
        caseSelect.value = "1";
        caseSelect.dispatchEvent(new Event("change", {bubbles:true}));
        const card = [...section.querySelectorAll(".case")].find(c => !c.hidden);
        if (card?.id !== "faafafine" || location.hash !== "#faafafine") throw Error("Case selection failed");
        const picker = caseSelect.closest(".rk-topic-pager");
        const navBottom = document.querySelector(".rk-sitebar").getBoundingClientRect().bottom;
        const pickerTopAfterSelection = picker.getBoundingClientRect().top;
        const mobileNav = innerWidth > 820 || (getComputedStyle(document.querySelector(".localnav")).position === "static" &&
          pickerTopAfterSelection >= navBottom - 2 && pickerTopAfterSelection < innerHeight);
        // Capture the selected case, not just the topic picker. Instant scrolling
        // avoids timing-dependent screenshots in headless Chromium.
        card.querySelector("h3").scrollIntoView({block:"start",behavior:"instant"});
        const para = card?.querySelector("p"), badge = card?.querySelector(".tag");
        const heading = card?.querySelector("h3");
        if (!card || !para || !badge || !heading) throw Error("Case text missing");
        const style = n => getComputedStyle(n);
        const width = window.innerWidth;
        const rect = n => n.getBoundingClientRect();
        const bounded = n => rect(n).left >= -2 && rect(n).right <= width+2;
        const channels = s => (s.match(/\d+/g) || []).slice(0,3).map(Number);
        const lum = s => {
          const v = channels(s).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
          return .2126*v[0]+.7152*v[1]+.0722*v[2];
        };
        const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
        const bg = style(document.body).backgroundColor;
        const expected = theme === "dark" ? "rgb(29, 34, 39)" : "rgb(247, 247, 244)";
        const checks = {
          visibleCases: !section.hidden && !card.hidden && card.id==="faafafine",
          mobileNav,
          caseInView: (() => {
            const visible = n => {
              const r = rect(n), y = Math.max(r.top+2, document.querySelector(".rk-sitebar").getBoundingClientRect().bottom+2);
              if (y >= Math.min(r.bottom,innerHeight)-1) return false;
              const hit = document.elementFromPoint((r.left+r.right)/2,y);
              return hit===n || n.contains(hit);
            };
            return visible(heading) && visible(badge) && visible(para);
          })(),
          theme: document.documentElement.dataset.theme===theme && bg===expected,
          viewport: document.documentElement.scrollWidth <= width+2 && document.body.scrollWidth <= width+2,
          card: bounded(card) && rect(card).width>=240,
          badge: bounded(badge) && !!badge.textContent.trim() &&
             rect(badge).right <= rect(card).right+1 &&
             parseFloat(style(badge).fontSize)>=12 &&
             ratio(style(badge).color,style(badge).backgroundColor)>=7,
          copy: parseFloat(style(para).fontSize)>=16 &&
             ratio(style(para).color,style(card).backgroundColor)>=7,
          heading: parseFloat(style(heading).fontSize)>=20
        };
        document.body.dataset.genderUiPass = Object.values(checks).every(Boolean) ? "1":"0";
        document.body.dataset.genderUiDetail=JSON.stringify({checks,viewport:[width,innerHeight],bodyBG:bg,badge:badge.textContent.trim(),caseId:card.id,heading:rect(heading).top,picker:rect(picker).top,pickerTopAfterSelection,navBottom});
      } catch(e){document.body.dataset.genderUiPass="0";document.body.dataset.genderUiDetail=String(e);}
    }, 200);
  } catch(e){document.body.dataset.genderUiPass="0";document.body.dataset.genderUiDetail=String(e);}
}, 650);
</script>
"""
for theme in ('light','dark'):
    if source.count('</body>') != 1: raise SystemExit('Missing body terminator')
    Path(f"gender-over-time.visual-{theme}.html").write_text(
        source.replace('</body>', probe.replace('__THEME__',theme) + '\n</body>'))
PY
python3 -m http.server 8898 --bind 127.0.0.1 >"$TMP/server.log" 2>&1 &
PID=$!
for i in {1..50}; do
  if curl -fsS http://127.0.0.1:8898/gender-over-time.visual-light.html >/dev/null 2>&1; then break; fi
  sleep .2
done
curl -fsS http://127.0.0.1:8898/gender-over-time.visual-light.html >/dev/null
mkdir -p gender-visual-screenshots
for theme in light dark; do
  for size in 1280,800 390,844; do
    filename="${theme}-${size/,/x}"
    url="http://127.0.0.1:8898/gender-over-time.visual-${theme}.html"
    timeout --kill-after=5s 55s node --input-type=module - "$BROWSER" "$url" "$size" "gender-visual-screenshots/$filename.png" <<'JS'
import {spawn} from 'node:child_process';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
const [browser,url,size,output]=process.argv.slice(2);
const [width,height]=size.split(',').map(Number);
const profile=await mkdtemp(join(tmpdir(),'rk-gender-'));
const chrome=spawn(browser,['--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--disable-background-networking','--disable-background-timer-throttling','--disable-renderer-backgrounding','--hide-scrollbars','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws,seq=0;
const pending=new Map();
const deadline=Date.now()+30000;
async function until(fn){
  while(Date.now()<deadline){
    const value=await fn();
    if(value)return value;
    if(chrome.exitCode!==null)throw Error('Chromium exited before capture');
    await delay(100);
  }
  throw Error('Timed out waiting for Gender browser evidence');
}
function call(method,params={}){
  return new Promise((resolve,reject)=>{
    const id=++seq;
    const timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP timeout: '+method))},6000);
    pending.set(id,{resolve,reject,timer});
    ws.send(JSON.stringify({id,method,params}));
  });
}
async function evaluate(expression,awaitPromise=false){
  const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise});
  if(r.exceptionDetails)throw Error('Browser evaluation failed: '+JSON.stringify(r.exceptionDetails));
  return r.result.value;
}
try{
  const port=await until(async()=>{try{return (await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]}catch{return null}});
  const page=await until(async()=>{const r=await fetch('http://127.0.0.1:'+port+'/json/list',{signal:AbortSignal.timeout(2500)});return (await r.json()).find(x=>x.type==='page')});
  ws=new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('CDP connection timeout')),4000);
    ws.addEventListener('open',()=>{clearTimeout(timer);resolve()},{once:true});
    ws.addEventListener('error',()=>{clearTimeout(timer);reject(Error('CDP connection error'))},{once:true});
  });
  ws.addEventListener('message',event=>{
    const m=JSON.parse(event.data),p=pending.get(m.id);
    if(!p)return;
    pending.delete(m.id);clearTimeout(p.timer);
    if(m.error)p.reject(Error(m.error.message));else p.resolve(m.result);
  });
  await call('Page.enable');
  await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
  await call('Page.bringToFront');
  const nav=await call('Page.navigate',{url});
  if(nav.errorText)throw Error(nav.errorText);
  // The existing page probe selects the case and checks picker, contrast,
  // viewport, heading, badge and paragraph. No second browser navigation.
  const state=await until(async()=>{
    try{return await evaluate('document.body?.dataset.genderUiPass ? {pass:document.body.dataset.genderUiPass,detail:document.body.dataset.genderUiDetail} : null')}
    catch(e){if(/context|navigation/i.test(e.message))return null;throw e}
  });
  console.log('GENDER_VIEWPORT '+state.detail);
  if(state.pass!=='1')throw Error('Gender DOM assertions failed: '+state.detail);
  const verify=()=>evaluate('(()=>{const c=document.querySelector("#faafafine"),header=document.querySelector(".rk-sitebar");if(!c||!header||c.hidden||c.closest("section").hidden)return false;const top=header.getBoundingClientRect().bottom;const visible=n=>{if(!n)return false;const r=n.getBoundingClientRect(),y=Math.max(r.top+2,top+2);if(y>=Math.min(r.bottom,innerHeight)-1)return false;const hit=document.elementFromPoint((r.left+r.right)/2,y);return hit===n||n.contains(hit)};return {width:innerWidth,height:innerHeight,hash:location.hash,visible:[c.querySelector("h3"),c.querySelector(".tag"),c.querySelector("p")].every(visible)}})()');
  // Bounded real-time compositor settle; never await requestAnimationFrame
  // indefinitely in a backgrounded headless tab.
  for(let attempt=0;attempt<3;attempt++){
    await delay(250);
    const view=await verify();
    if(!view||view.width!==width||view.height!==height||view.hash!=='#faafafine'||!view.visible)throw Error('Incorrect selected-case capture state: '+JSON.stringify(view));
    const {data}=await call('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});
    const colors=await evaluate('(async()=>{const img=new Image();img.src="data:image/png;base64,'+data+'";await img.decode();const c=document.createElement("canvas");c.width=c.height=48;const ctx=c.getContext("2d");ctx.drawImage(img,0,0,48,48);const b=ctx.getImageData(0,0,48,48).data,colors=new Set();for(let i=0;i<b.length;i+=4)colors.add((b[i]<<16)|(b[i+1]<<8)|b[i+2]);return {colors:colors.size,width:img.naturalWidth,height:img.naturalHeight}})()',true);
    const after=await verify();
    if(colors.width!==width||colors.height!==height||!after||JSON.stringify(after)!==JSON.stringify(view))throw Error('Capture dimensions or selected state changed');
    if(colors.colors>=4){
      await writeFile(output,Buffer.from(data,'base64'));
      console.log('PASS '+size+' '+JSON.stringify(view)+' colors='+colors.colors);
      break;
    }
    if(attempt===2)throw Error('Uniform screenshot rejected');
  }
}finally{
  ws?.close();
  for(const p of pending.values())clearTimeout(p.timer);
  chrome.kill('SIGTERM');
  await delay(300);
  if(chrome.exitCode===null)chrome.kill('SIGKILL');
  await rm(profile,{recursive:true,force:true,maxRetries:2,retryDelay:100}).catch(()=>{});
}
JS
  done
done
