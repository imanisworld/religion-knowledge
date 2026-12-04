import test from 'node:test';
import assert from 'node:assert/strict';
import {deflateSync,crc32} from 'node:zlib';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {inspectPng,verifyCaptureDirectory} from '../scripts/verify-visual-captures.mjs';

function chunk(type,data){
  const out=Buffer.alloc(12+data.length);
  out.writeUInt32BE(data.length,0);out.write(type,4,'ascii');data.copy(out,8);
  out.writeUInt32BE(crc32(out.subarray(4,8+data.length)),8+data.length);
  return out;
}
function png(width,height,{blank=false,padded=false,rgba=false,transparent=false,filter=0}={}){
  const channels=rgba?4:3, stride=width*channels;
  const header=Buffer.alloc(13);header.writeUInt32BE(width);header.writeUInt32BE(height,4);header[8]=8;header[9]=rgba?6:2;
  const raw=Buffer.alloc((stride+1)*height);
  let prev=Buffer.alloc(stride);
  for(let y=0;y<height;y++){
    const row=Buffer.alloc(stride);
    for(let x=0;x<stride;x++)row[x]=rgba&&x%4===3?(transparent?0:255):blank?19:(x+y*17)%256;
    const start=y*(stride+1);raw[start]=filter;
    for(let x=0;x<stride;x++){
      const a=x>=channels?row[x-channels]:0,b=prev[x],c=x>=channels?prev[x-channels]:0,p=a+b-c;
      const pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);
      const prediction=[0,a,b,(a+b)>>1,pa<=pb&&pa<=pc?a:pb<=pc?b:c][filter];
      raw[start+1+x]=(row[x]-prediction)&255;
    }
    prev=row;
  }
  const chunks=[chunk('IHDR',header)];
  if(padded)chunks.push(chunk('tEXt',Buffer.concat([Buffer.from('Comment\0'),Buffer.alloc(12000,65)])));
  chunks.push(chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0)));
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),...chunks]);
}
test('accepts actual colored pixels with each standard PNG filter and opaque RGBA',()=>{
  for(let filter=0;filter<=4;filter++)assert.equal(inspectPng(png(4,5,{filter}),4,5).distinctColorsAtLeast,4);
  assert.equal(inspectPng(png(4,5,{rgba:true}),4,5).width,4);
});
test('rejects blank images even above the old byte threshold',()=>{
  const largeBlank=png(4,5,{blank:true,padded:true});
  assert.ok(largeBlank.length>10000);
  assert.throws(()=>inspectPng(largeBlank,4,5),/uniform/);
  assert.throws(()=>inspectPng(png(4,5,{blank:true,filter:4}),4,5),/uniform/);
  assert.throws(()=>inspectPng(png(4,5,{rgba:true,transparent:true}),4,5),/Nonopaque/);
});
test('rejects wrong dimensions, corrupt, truncated and non-PNG input',()=>{
  const image=png(4,5);
  assert.throws(()=>inspectPng(image,5,4),/dimensions/);
  const bad=Buffer.from(image);bad[29]^=1;
  assert.throws(()=>inspectPng(bad,4,5),/CRC/);
  assert.throws(()=>inspectPng(image.subarray(0,-5),4,5),/Incomplete|Truncated/);
  assert.throws(()=>inspectPng(Buffer.from('not png'),4,5),/signature/);
});
test('capture directory rejects missing, duplicate and stale PNGs',()=>{
  const dir=mkdtempSync(join(tmpdir(),'visual-integrity-'));
  try{
    const entry={page:'index',theme:'dark',view:'mobile',size:'390,844',file:'index-mobile-dark.png'};
    const plan=samples=>writeFileSync(join(dir,'capture-plan.json'),JSON.stringify({mode:'sample',samples}));
    plan([entry]);
    assert.throws(()=>verifyCaptureDirectory(dir),/index-mobile-dark/);
    writeFileSync(join(dir,entry.file),png(390,844));
    assert.equal(verifyCaptureDirectory(dir),1);
    plan([entry,entry]);assert.throws(()=>verifyCaptureDirectory(dir),/duplicate/);
    plan([entry]);writeFileSync(join(dir,'old.png'),png(4,5));
    assert.throws(()=>verifyCaptureDirectory(dir),/stale/);
  }finally{rmSync(dir,{recursive:true,force:true})}
});
