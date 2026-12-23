import { chromium } from 'playwright';
import fs from 'fs';
const WORK=process.env.WORK||'/tmp/ag';  // working folder: frames/, plan.json, film.html + world/ copy, vo/
const [,,list,outdir=WORK+'/out',sc='1',step='1',off='0']=process.argv;fs.mkdirSync(outdir,{recursive:true});
const L=list.includes('-')?(()=>{const [a,b]=list.split('-').map(Number);return Array.from({length:b-a},(_,i)=>a+i)})():list.split(',').map(Number);
const W=Math.round(1080*sc),H=Math.round(1920*sc);
const b=await chromium.launch({...(process.env.CHROME?{executablePath:process.env.CHROME}:{}),args:['--no-sandbox','--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('LOG',m.text())});
await p.goto(`file://${WORK.startsWith('/')?'':'/'}${WORK}/film.html?s=${sc}`);await p.waitForFunction(()=>window.READY,null,{timeout:300000});
for(const [i,f] of L.entries()){if(i%+step!==+off)continue;const t=Date.now();const d=await p.evaluate(f=>window.RENDER(f),f);
  fs.writeFileSync(`${outdir}/${String(f).padStart(4,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'));if(i%50===0)console.log(f,Date.now()-t,'ms')}
await b.close();
