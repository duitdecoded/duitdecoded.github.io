// Puts every screenshot through the real upload page. Usage: node read.mjs <served folder> <pictures> <out.json> [workers] [only]
import {chrome,serve,sleep} from './chrome.mjs';import fs from 'fs';const [,,root,pics,out,n='4',only]=process.argv;const port=9300+Math.floor(Math.random()*500),s=await serve(root,port)
const files=fs.readdirSync(pics).filter(f=>/\.(png|jpe?g)$/.test(f)&&(!only||new RegExp(only).test(f))),res={};let k=0
await Promise.all(Array.from({length:+n},async(_,w)=>{const b=await chrome('r'+w+port);await b.send('Page.enable');await b.send('DOM.enable');await b.send('Emulation.setDeviceMetricsOverride',{width:1200,height:900,deviceScaleFactor:1,mobile:false})
 for(let f;(f=files[k++]);){await b.send('Page.navigate',{url:`http://127.0.0.1:${port}/scam-shield/screenshot`});const t0=Date.now()
  for(let i=0;i<100&&!await b.js(`!!document.querySelector('input[type=checkbox]')`).catch(()=>0);i++)await sleep(80)
  await b.js(`document.querySelector('input[type=checkbox]').click()`);const {root:d}=await b.send('DOM.getDocument');const {nodeId}=await b.send('DOM.querySelector',{nodeId:d.nodeId,selector:'input[type=file]'})
  await b.send('DOM.setFileInputFiles',{nodeId,files:[`${pics}/${f}`]})
  let r;for(let i=0;i<600;i++){await sleep(120);r=await b.js(`(()=>{const a=document.querySelector('[role=alert]')?.innerText,t=document.querySelector('#ocr')?.value,v=document.querySelector('[aria-live] h2')?.innerText,busy=!!document.querySelector('.animate-spin');return !busy&&(a||t!=null)?{a,t,v}:null})()`).catch(()=>null);if(r)break}
  console.error(f,Date.now()-t0,'ms');res[f.replace(/\.\w+$/,'')]={...r,ms:Date.now()-t0}}
 await b.close()}));fs.writeFileSync(out,JSON.stringify(res,null,1));s.close();const ms=Object.values(res).map(x=>x.ms).sort((a,b)=>a-b);console.log(files.length,'read, middle time',ms[ms.length>>1],'ms, slowest',ms.at(-1));process.exit(0)
