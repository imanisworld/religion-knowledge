// Real-time Chromium capture: wait for content and compositor, reject blank images.
import {spawn} from 'node:child_process';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {setTimeout as sleep} from 'node:timers/promises';
const [browser,url,size,output,selector='body',marker=''] = process.argv.slice(2);
if(!browser||!url||!output||!/^\d+,\d+$/.test(size)||!/^http:\/\/127\.0\.0\.1:\d+\//.test(url))throw Error('Expected browser, local URL, width,height, output, optional selector and readiness marker');
const [width,height]=size.split(',').map(Number);
const profile=await mkdtemp(join(tmpdir(),'rk-view-'));
const chrome=spawn(browser,['--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--disable-background-networking','--hide-scrollbars','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let socket,seq=0;
const pending=new Map(),deadline=Date.now()+22000;
async function until(fn){
  while(Date.now()<deadline){const result=await fn();if(result)return result;await sleep(150);}
  throw Error('Timed out waiting for visible browser content: '+url);
}
function call(method,params={}){
  return new Promise((resolve,reject)=>{
    const id=++seq;
    const timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP timeout: '+method));},5000);
    pending.set(id,{resolve,reject,timer});socket.send(JSON.stringify({id,method,params}));
  });
}
async function evaluate(expression){
  const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
  if(r.exceptionDetails)throw Error('Browser evaluation failed: '+expression.slice(0,120));
  return r.result.value;
}
try{
  const port=await until(async()=>{try{return (await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]}catch{return null}});
  const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list',{signal:AbortSignal.timeout(3000)})).json();
  const target=pages.find(p=>p.type==='page');if(!target)throw Error('No Chromium page');
  socket=new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true});setTimeout(()=>reject(Error('CDP connection timeout')),4000).unref()});
  socket.addEventListener('message',event=>{const m=JSON.parse(event.data);const p=pending.get(m.id);if(!p)return;pending.delete(m.id);clearTimeout(p.timer);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)});
  await call('Page.enable');
  await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
  const n=await call('Page.navigate',{url});if(n.errorText)throw Error(n.errorText);
  const ready='(()=>{if(('+JSON.stringify(marker)+'?location.href.split("#")[0]!=='+JSON.stringify(url.split("#")[0])+':location.href!=='+JSON.stringify(url)+')||document.readyState==="loading")return false;const e=document.querySelector('+JSON.stringify(selector)+');if(!e||!e.getClientRects().length)return false;const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&(!'+JSON.stringify(marker)+'||document.body.dataset.genderUiPass==='+JSON.stringify(marker)+');})()';
  await until(async()=>{try{return await evaluate(ready)}catch(e){if(/context|navigation/i.test(e.message))return false;throw e}});
  await evaluate('Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2000))]).then(()=>true)');
  for(let attempt=0;attempt<3;attempt++){
    await evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))');
    const {data}=await call('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});
    // Decode the actual PNG in Chromium; a uniform/blank image is not review evidence.
    const colors=await evaluate('(async()=>{const i=new Image();i.src="data:image/png;base64,'+data+'";await i.decode();const c=document.createElement("canvas");c.width=c.height=48;const ctx=c.getContext("2d");ctx.drawImage(i,0,0,48,48);const b=ctx.getImageData(0,0,48,48).data;const s=new Set();for(let j=0;j<b.length;j+=4)s.add((b[j]<<16)|(b[j+1]<<8)|b[j+2]);return s.size})()');
    if(colors>=4){await writeFile(output,Buffer.from(data,'base64'));console.log('CAPTURE_OK '+selector+' colors='+colors+' '+output);break;}
    if(attempt===2)throw Error('Blank screenshot: '+url);
    await sleep(250);
  }
}finally{
  socket?.close();for(const p of pending.values())clearTimeout(p.timer);
  chrome.kill('SIGTERM');await sleep(250);if(chrome.exitCode===null)chrome.kill('SIGKILL');await rm(profile,{recursive:true,force:true}).catch(()=>{});
}
