// Render our character (rig v13) to transparent PNG cards for the 3D sets.
import { chromium } from 'playwright';
import fs from 'fs';
const HERE=new URL('.',import.meta.url).pathname;const RIGP=process.argv[2]||HERE+'../../rig/index.html', OUT=process.argv[3]||HERE+'../cast';
fs.mkdirSync(OUT,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1400,height:1400},deviceScaleFactor:1});
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+RIGP);await p.waitForTimeout(1200);
await p.evaluate(()=>RIG(`const st=document.querySelector('.stage');st.style.cssText+=';width:900px;height:1200px;max-height:none;aspect-ratio:auto;background:transparent';
 ground=function(){};S.skel=false;S.idle=false;S.auto=false;if(window.CAM)CAM.drift=false;S.fx=false;setPose('stand');frame=0;`));
const meta=[];
for(const o of [0,30,-30])for(const e of ['smug','happy','shock','cross']){
  const r=await p.evaluate(([o,e])=>RIG(`S.orbit=${o};setExpr('${e}');for(let i=0;i<40;i++)step();draw();({gr:SK?SK.ground:0,hx:HEADC.x,hy:HEADC.y,R:HEADC.R,w:cv.width,h:cv.height,img:cv.toDataURL('image/png')})`),[o,e]);
  const n=`o${o}_${e}`;fs.writeFileSync(`${OUT}/${n}.png`,Buffer.from(r.img.split(',')[1],'base64'));delete r.img;meta.push({name:n,orbit:o,expr:e,...r});
}
fs.writeFileSync(`${OUT}/cards.json`,JSON.stringify(meta,null,1));await b.close();console.log(meta[0]);
