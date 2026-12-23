import { chromium } from 'playwright';
const HERE=new URL('.',import.meta.url).pathname;
import fs from 'fs';
const [,,set,list,outdir=HERE+'../../out/stills',sc='0.5']=process.argv;fs.mkdirSync(outdir,{recursive:true});
const W=Math.round(1080*sc),H=Math.round(1920*sc);
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox','--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('LOG',m.text())});
await p.goto(`file://${HERE}../studio.html?headless&s=${sc}&set=${set}`);await p.waitForFunction(()=>window.READY,null,{timeout:120000});
for(const it of list.split(',')){const [size,az]=it.split(':');const t=Date.now();const d=await p.evaluate(([s,a])=>window.STILL(s,+a),[size,az||0]);
 fs.writeFileSync(`${outdir}/${set}_${size}_${az||0}.jpg`,Buffer.from(d.split(',')[1],'base64'));console.log(set,it,Date.now()-t,'ms')}
await b.close();
