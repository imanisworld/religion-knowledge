// Inspect actual Chromium PNG pixels, not compressed file size.
// Fail closed on formats outside the screenshot contract: 8-bit RGB/RGBA,
// noninterlaced, opaque. No new image dependency; Node LTS provides zlib/CRC.
import {readFileSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inflateSync,crc32} from 'node:zlib';

const signature=Buffer.from([137,80,78,71,13,10,26,10]);
function paeth(a,b,c){
  const p=a+b-c, pa=Math.abs(p-a), pb=Math.abs(p-b), pc=Math.abs(p-c);
  return pa<=pb&&pa<=pc?a:pb<=pc?b:c;
}
export function inspectPng(png,width,height){
  if(!png.subarray(0,8).equals(signature))throw Error('Invalid PNG signature');
  if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width>4096||height>4096)throw Error('Invalid expected viewport');
  let pos=8, channels=0, ended=false;
  const idat=[];
  while(pos+12<=png.length){
    const n=png.readUInt32BE(pos), end=pos+12+n;
    if(end>png.length)throw Error('Truncated PNG chunk');
    const type=png.toString('ascii',pos+4,pos+8), data=png.subarray(pos+8,pos+8+n);
    if(crc32(png.subarray(pos+4,pos+8+n))!==png.readUInt32BE(pos+8+n))throw Error('PNG CRC mismatch');
    if(pos===8&&type!=='IHDR')throw Error('Missing PNG header');
    if(type==='IHDR'){
      if(pos!==8||n!==13)throw Error('Invalid PNG header');
      if(data.readUInt32BE(0)!==width||data.readUInt32BE(4)!==height)throw Error('Wrong PNG viewport dimensions');
      if(data[8]!==8||![2,6].includes(data[9])||data[10]||data[11]||data[12])throw Error('Unsupported Chromium PNG format');
      channels=data[9]===2?3:4;
    }else if(type==='IDAT'){idat.push(data)}
    else if(type==='IEND'){
      if(n!==0||end!==png.length)throw Error('Invalid PNG end');
      ended=true;break;
    }else if((type.charCodeAt(0)&32)===0)throw Error('Unsupported critical PNG chunk '+type);
    pos=end;
  }
  if(!ended||!channels||!idat.length)throw Error('Incomplete PNG');
  const stride=width*channels, length=(stride+1)*height;
  const raw=inflateSync(Buffer.concat(idat),{maxOutputLength:length});
  if(raw.length!==length)throw Error('Incorrect PNG pixel data length');
  let prior=Buffer.alloc(stride),row=Buffer.alloc(stride);
  const colors=new Set();
  for(let y=0;y<height;y++){
    const start=y*(stride+1), filter=raw[start];
    if(filter>4)throw Error('Invalid PNG row filter');
    for(let x=0;x<stride;x++){
      const a=x>=channels?row[x-channels]:0,b=prior[x],c=x>=channels?prior[x-channels]:0;
      const predictor=filter===0?0:filter===1?a:filter===2?b:filter===3?(a+b)>>1:paeth(a,b,c);
      row[x]=(raw[start+1+x]+predictor)&255;
    }
    for(let x=0;x<stride;x+=channels){
      if(channels===4&&row[x+3]!==255)throw Error('Nonopaque screenshot');
      if(colors.size<4)colors.add((row[x]<<16)|(row[x+1]<<8)|row[x+2]);
    }
    [prior,row]=[row,prior];
  }
  if(colors.size<4)throw Error('Blank or near-uniform screenshot: fewer than four pixel colors');
  return {width,height,distinctColorsAtLeast:colors.size};
}
export function verifyCaptureDirectory(dir){
  const plan=JSON.parse(readFileSync(join(dir,'capture-plan.json'),'utf8'));
  if(!['sample','--full'].includes(plan.mode)||!Array.isArray(plan.samples)||!plan.samples.length)throw Error('Invalid capture plan');
  const seen=new Set();
  for(const sample of plan.samples){
    const {page,theme,view,size,file}=sample;
    const expectedSize=view==='desktop'?'1280,900':view==='mobile'?'390,844':null;
    if(!/^[a-z0-9-]+$/.test(page)||!['light','dark'].includes(theme)||size!==expectedSize||file!==page+'-'+view+'-'+theme+'.png'||seen.has(file))throw Error('Invalid or duplicate capture plan entry');
    seen.add(file);
    try{inspectPng(readFileSync(join(dir,file)),...size.split(',').map(Number))}
    catch(error){throw Error(file+': '+error.message)}
  }
  const actual=readdirSync(dir).filter(f=>f.endsWith('.png'));
  if(actual.length!==seen.size||actual.some(f=>!seen.has(f)))throw Error('Unexpected or stale PNG captures');
  return seen.size;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  console.log('VISUAL_PNG_INTEGRITY=PASS captures='+verifyCaptureDirectory(process.argv[2]));
}
