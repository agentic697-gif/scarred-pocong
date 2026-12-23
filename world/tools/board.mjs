import { chromium } from 'playwright';
const HERE=new URL('.',import.meta.url).pathname;
import fs from 'fs';
const [,,set,seed='4',sc='0.4']=process.argv;const out=HERE+'../../out/board/'+set;fs.mkdirSync(out,{recursive:true});
const W=Math.round(1080*sc),H=Math.round(1920*sc);
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox','--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`file://${HERE}../studio.html?headless&s=${sc}&set=${set}&seed=${seed}&dur=12`);await p.waitForFunction(()=>window.READY,null,{timeout:120000});
const shots=await p.evaluate(()=>window.PLAN());const list=[];
for(const s of shots){const f0=Math.round(s.t0*30),f1=Math.round((s.t0+s.dur)*30)-1;if(s.transFr)list.push([f0+Math.floor(s.transFr/2),s.i,'mix']);list.push([f0+s.transFr,s.i,'start'],[f1,s.i,'end'])}
for(const [f,i,tag] of list){const d=await p.evaluate(f=>window.RENDER(f),f);fs.writeFileSync(`${out}/${String(f).padStart(4,'0')}_${i}_${tag}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
fs.writeFileSync(`${out}/plan.json`,JSON.stringify(shots,null,1));await b.close();console.log(set,shots.length,'shots',list.length,'frames');
