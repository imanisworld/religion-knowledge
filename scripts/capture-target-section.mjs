// Capture a real, rendered target after normal hash navigation and paint.
import {spawn} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {setTimeout as sleep} from 'node:timers/promises';

const [browser,profile,size,url,route,selector,theme,output]=process.argv.slice(2);
const [width,height]=size.split(',').map(Number);
if(!/^#[a-z0-9-]+$/i.test(route)||!selector||!['light','dark'].includes(theme)||![width,height].every(n=>Number.isInteger(n)&&n>0))throw Error('Invalid target capture parameters');
const child=spawn(browser,['--headless','--no-sandbox','--disable-gpu','--no-first-run','--disable-background-networking','--hide-scrollbars','--host-resolver-rules=MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND','--remote-debugging-port=0','--user-data-dir='+profile,'--window-size='+size,'about:blank'],{stdio:'ignore'});
let socket;
async function until(fn,label,ms=8000){const deadline=Date.now()+ms;let last;while(Date.now()<deadline){try{const result=await fn();if(result)return result;}catch(e){last=e;}await sleep(100);}throw Error(label+(last?': '+last.message:''));}
try{
  const port=await until(async()=>Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]),'DevTools port unavailable');
  const page=await until(async()=>{const response=await fetch(`http://127.0.0.1:${port}/json/list`,{signal:AbortSignal.timeout(1000)});return (await response.json()).find(t=>t.type==='page'&&t.webSocketDebuggerUrl);},'Page target unavailable');
  socket=new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('DevTools socket timeout')),5000);socket.addEventListener('open',()=>{clearTimeout(timer);resolve();},{once:true});socket.addEventListener('error',()=>{clearTimeout(timer);reject(Error('DevTools socket error'));},{once:true});});
  let id=0;const pending=new Map();
  socket.addEventListener('message',event=>{const data=JSON.parse(event.data);const handler=pending.get(data.id);if(handler){pending.delete(data.id);clearTimeout(handler.timer);if(data.error)handler.reject(Error(JSON.stringify(data.error)));else handler.resolve(data.result);}});
  function send(method,params={}){return new Promise((resolve,reject)=>{const n=++id;const timer=setTimeout(()=>{pending.delete(n);reject(Error(method+' timeout'));},5000);pending.set(n,{resolve,reject,timer});socket.send(JSON.stringify({id:n,method,params}));});}
  async function evaluate(expression){const result=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(result.exceptionDetails)throw Error(result.exceptionDetails.text);return result.result.value;}
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
  const nav=await send('Page.navigate',{url});if(nav.errorText)throw Error(nav.errorText);
  await until(()=>evaluate(`document.readyState==='complete'&&location.href===${JSON.stringify(url)}`),'Page did not finish loading');
  await evaluate(`location.hash=${JSON.stringify(route)};true`);
  const target=`document.querySelector(${JSON.stringify(selector)})`;
  await until(()=>evaluate(`(()=>{const e=${target};return !!(e&&e.getClientRects().length&&!e.closest('[hidden]')&&getComputedStyle(e).visibility==='visible')})()`),'Target not revealed by hash navigation');
  const geometry=await evaluate(`(async()=>{const e=${target};const header=document.querySelector('.rk-sitebar');const local=document.querySelector('.localnav');const inset=(header?.getBoundingClientRect().height||0)+(local&&getComputedStyle(local).position==='sticky'?local.getBoundingClientRect().height:0)+16;window.scrollTo({top:scrollY+e.getBoundingClientRect().top-inset,behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const q=e.getBoundingClientRect();return {top:q.top,bottom:q.bottom,width:q.width,viewport:innerHeight,viewportWidth:innerWidth,inset,theme:document.documentElement.dataset.theme,hash:location.hash,visible:!e.closest('[hidden]')&&getComputedStyle(e).visibility==='visible'};})()`);
  if(!geometry.visible||geometry.width<=0||geometry.top>=geometry.viewport-20||geometry.bottom<=geometry.inset||geometry.viewport!==height||geometry.viewportWidth!==width||geometry.theme!==theme||geometry.hash!==route)throw Error('Target viewport verification failed: '+JSON.stringify(geometry));
  const shot=await send('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});
  if(!shot.data)throw Error('Missing target screenshot');
  await writeFile(output,Buffer.from(shot.data,'base64'));
  console.log('TARGET_CAPTURE '+JSON.stringify({selector,...geometry}));
}finally{socket?.close();child.kill();}
