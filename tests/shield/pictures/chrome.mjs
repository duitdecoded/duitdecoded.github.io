import {spawn} from 'child_process';import fs from 'fs';import http from 'http';import path from 'path';import os from 'os';
// Drives a private copy of Chrome with no extra packages. Used only by the picture tests.
const CHROME=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

export const serve=(root,port)=>new Promise(r=>{const s=http.createServer((q,a)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(p)||fs.statSync(p).isDirectory())p=path.join(root,'index.html');const t={'.html':'text/html','.js':'text/javascript','.ttf':'font/ttf','.png':'image/png','.css':'text/css','.jpg':'image/jpeg','.json':'application/json','.svg':'image/svg+xml','.gz':'application/octet-stream'}[path.extname(p)]||'application/octet-stream';a.writeHead(200,{'content-type':t,'access-control-allow-origin':'*'});fs.createReadStream(p).pipe(a)});s.listen(port,'127.0.0.1',()=>r(s))});
export async function chrome(id,extra=[]){const dir=path.join(os.tmpdir(),`shield-chrome-${id}`);fs.rmSync(dir,{recursive:true,force:true});
const p=spawn(CHROME,['--headless=new','--remote-debugging-port=0',`--user-data-dir=${dir}`,'--no-first-run','--no-default-browser-check','--hide-scrollbars','--mute-audio','--force-color-profile=srgb','--disable-background-networking','--disable-component-update',...extra,'about:blank'],{stdio:['ignore','ignore','pipe']});
const url=await new Promise((r,j)=>{let b='';p.stderr.on('data',d=>{b+=d;const m=b.match(/ws:\/\/\S+/);if(m)r(m[0])});p.on('exit',()=>j(new Error('chrome exit '+b)))});p.removeAllListeners('exit');
const port=new URL(url).port;const t=(await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page');
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const w=new Map(),ev=[];ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id){const [a,b]=w.get(d.id);w.delete(d.id);d.error?b(new Error(JSON.stringify(d.error))):a(d.result)}else ev.forEach(f=>f(d))};
const send=(method,params={})=>new Promise((a,b)=>{w.set(++n,[a,b]);ws.send(JSON.stringify({id:n,method,params}))});
const js=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
return{send,js,on:f=>ev.push(f),close:async()=>{try{await send('Browser.close')}catch{};p.kill()}}}
export const sleep=t=>new Promise(r=>setTimeout(r,t));
