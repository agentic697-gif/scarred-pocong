// node rig.mjs <who> [from] [to] : render frame rig satu karakter (hanya frame terlihat)
// Pocong = karakter kit yang sama, dibungkus kafan putih (simpul kepala + tali + amplop di dada).
import { chromium } from 'playwright';
import fs from 'fs';
import {CUES,FPS,N,envLabel} from './film.js';
const WORK=process.env.WORK||'/tmp/ag';
const require_abs=p=>new URL(p,'file://'+process.cwd()+'/').pathname;
const who=process.argv[2],F0=+(process.argv[3]||0),F1=+(process.argv[4]||N);
const PLAN=JSON.parse(fs.readFileSync(WORK+'/plan.json','utf8'))[who];
const POCONG=who.startsWith('pocong');
const pocongLook=`CHR=JSON.parse(JSON.stringify(CHARS.teal));CHR.acc={};CHR.skin='#d9d2c2';applyWear('clothes',WD.clothes.find(c=>c.type==='labcoat'));CHR.hair=null;CHR.hat='none';`;
const LOOK={
 pocong_jalan:pocongLook,pocong_r1:pocongLook,pocong_r2:pocongLook,pocong_pintu:pocongLook,pocong_makam:pocongLook,
 darto:`CHR=JSON.parse(JSON.stringify(CHARS.worker));CHR.acc={mustache:1};CHR.skin='#c88a5a';applyWear('clothes',WD.clothes.find(c=>c.type==='shirt'&&c.c1==='#2f5fa8'));CHR.hat='none';CHR.hair={s:'crew',c:'#9a9a9a'};`,
 sari:`CHR=JSON.parse(JSON.stringify(CHARS.clerk));CHR.acc={};CHR.skin='#e3b48c';applyWear('clothes',WD.clothes.find(c=>c.type==='dress'&&c.c1==='#7b4fb0'));CHR.hat='none';CHR.hair={s:'bun',c:'#2b1c14'};`,
 warga:`CHR=JSON.parse(JSON.stringify(CHARS.teal));CHR.acc={glasses:1};CHR.skin='#d9a06b';applyWear('clothes',WD.clothes.find(c=>c.type==='sweater'&&c.c1==='#3c9a5a'));CHR.hat='none';CHR.hair={s:'sidepart',c:'#3b2a20'};`
}[who];
// gambar kafan + amplop di atas frame rig (koordinat canvas kartu 900x1200)
const POCONG_FN=`
window.POCONG=(label)=>{
  const x=HEADC.x,y=HEADC.y,R=HEADC.R,gr=(SK?SK.ground:y+R*4.4);
  const LINE='rgb(63,39,38)';g.save();g.lineJoin='round';g.lineCap='round';
  // badan kafan: menutup torso/tangan/kaki, dari bawah dagu sampai tanah
  const grad=g.createLinearGradient(x-R,y,x+R,gr);
  grad.addColorStop(0,'#f7f3e8');grad.addColorStop(0.55,'#ece5d3');grad.addColorStop(1,'#cfc4ab');
  g.beginPath();
  g.moveTo(x-R*0.88,y+R*0.52);
  g.bezierCurveTo(x-R*1.0,y+R*1.4,x-R*0.94,y+R*2.8,x-R*0.98,gr-R*0.3);
  g.quadraticCurveTo(x-R*0.98,gr+R*0.02,x-R*0.5,gr-R*0.02);
  g.quadraticCurveTo(x,gr+R*0.08,x+R*0.5,gr-R*0.02);
  g.quadraticCurveTo(x+R*0.98,gr+R*0.02,x+R*0.98,gr-R*0.3);
  g.bezierCurveTo(x+R*0.94,y+R*2.8,x+R*1.0,y+R*1.4,x+R*0.88,y+R*0.52);
  g.quadraticCurveTo(x,y+R*0.95,x-R*0.92,y+R*0.52);
  g.closePath();g.fillStyle=grad;g.fill();
  g.lineWidth=Math.max(5,R*0.055);g.strokeStyle=LINE;g.stroke();
  // lipatan kain
  g.strokeStyle='rgba(120,105,80,0.4)';g.lineWidth=Math.max(3,R*0.028);
  for(const fx of [-0.52,0.55]){g.beginPath();g.moveTo(x+fx*R,y+R*1.05);
    g.bezierCurveTo(x+fx*R*1.15,y+R*2.1,x+fx*R*0.9,y+R*3.1,x+fx*R*0.95,gr-R*0.35);g.stroke()}
  // tali pengikat: leher, pinggang, bawah
  const tie=(ty,w)=>{g.beginPath();g.moveTo(x-w,ty);g.quadraticCurveTo(x,ty+R*0.16,x+w,ty);
    g.lineWidth=R*0.13;g.strokeStyle='#ddd2b8';g.stroke();
    g.lineWidth=Math.max(3,R*0.03);g.strokeStyle='rgba(63,39,38,0.75)';
    g.beginPath();g.moveTo(x-w,ty-R*0.07);g.quadraticCurveTo(x,ty+R*0.09,x+w,ty-R*0.07);g.stroke();
    g.beginPath();g.moveTo(x-w,ty+R*0.07);g.quadraticCurveTo(x,ty+R*0.23,x+w,ty+R*0.07);g.stroke();
    g.beginPath();g.arc(x+w*0.55,ty+R*0.08,R*0.11,0,7);g.fillStyle='#e6dcc2';g.fill();g.stroke()};
  tie(y+R*0.86,R*0.98);tie(y+R*2.95,R*0.95);tie(gr-R*0.42,R*0.84);
  // penutup kepala kafan (wajah tetap kelihatan) + simpul di atas kepala
  g.beginPath();g.arc(x,y,R*1.04,Math.PI*1.02,Math.PI*1.98);
  g.quadraticCurveTo(x,y-R*0.62,x-R*1.03,y-R*0.06);g.closePath();
  g.fillStyle='#f4efe0';g.fill();g.lineWidth=Math.max(5,R*0.05);g.strokeStyle=LINE;g.stroke();
  g.beginPath();g.moveTo(x-R*1.0,y-R*0.18);g.quadraticCurveTo(x,y-R*0.52,x+R*1.0,y-R*0.18);
  g.lineWidth=R*0.12;g.strokeStyle='#e2d7ba';g.stroke();
  // simpul pocong
  g.fillStyle='#f4efe0';g.strokeStyle=LINE;g.lineWidth=Math.max(4,R*0.045);
  for(const s of [-1,1]){g.beginPath();g.moveTo(x+s*R*0.1,y-R*1.0);
    g.quadraticCurveTo(x+s*R*0.62,y-R*1.28,x+s*R*0.58,y-R*1.52);
    g.quadraticCurveTo(x+s*R*0.28,y-R*1.34,x,y-R*1.14);g.closePath();g.fill();g.stroke()}
  g.beginPath();g.ellipse(x,y-R*1.08,R*0.24,R*0.17,0,0,7);g.fill();g.stroke();
  // kantung mata gelap
  g.fillStyle='rgba(40,30,45,0.28)';
  for(const s of [-1,1]){g.beginPath();g.ellipse(x+s*R*0.3,y+R*0.12,R*0.16,R*0.07,0,0,7);g.fill()}
  // amplop besar di dada
  if(label){
    const ew=R*2.05,eh=R*1.28,ex=x,ey=y+R*2.02;
    g.save();g.translate(ex,ey);g.rotate(-0.045);
    g.shadowColor='rgba(0,0,0,0.45)';g.shadowBlur=R*0.12;g.shadowOffsetY=R*0.06;
    g.fillStyle='#fbf6e6';g.strokeStyle=LINE;g.lineWidth=Math.max(4,R*0.04);
    g.beginPath();g.rect(-ew/2,-eh/2,ew,eh);g.fill();g.stroke();
    g.shadowColor='transparent';
    g.strokeStyle='rgba(63,39,38,0.65)';g.lineWidth=Math.max(3,R*0.026);
    g.beginPath();g.moveTo(-ew/2,-eh/2);g.lineTo(0,eh*0.08);g.lineTo(ew/2,-eh/2);g.stroke();
    g.beginPath();g.moveTo(-ew/2,eh/2);g.lineTo(-ew*0.12,eh*0.05);g.moveTo(ew/2,eh/2);g.lineTo(ew*0.12,eh*0.05);g.stroke();
    // prangko merah
    g.fillStyle='#b8322a';g.fillRect(ew/2-R*0.34,-eh/2+R*0.1,R*0.24,R*0.3);
    g.strokeStyle='#fbf6e6';g.lineWidth=2;g.strokeRect(ew/2-R*0.31,-eh/2+R*0.13,R*0.18,R*0.24);
    // nama penerima
    g.fillStyle='#33241a';g.textAlign='center';g.textBaseline='middle';
    let fs=R*0.34;g.font='900 '+fs+'px "Liberation Sans",Arial,sans-serif';
    while(g.measureText(label).width>ew*0.86&&fs>10){fs*=0.92;g.font='900 '+fs+'px "Liberation Sans",Arial,sans-serif'}
    g.fillText(label,0,eh*0.27);
    g.font='700 '+Math.round(R*0.15)+'px "Liberation Sans",Arial,sans-serif';g.fillStyle='rgba(51,36,26,0.7)';
    g.fillText('UNTUK:',0,eh*0.02);
    g.restore();
  }
  g.restore();
};`;
const cues=CUES[who].map(([t,p,e])=>[Math.round(t*FPS),p,e]);
const b=await chromium.launch({...(process.env.CHROME?{executablePath:process.env.CHROME}:{}),args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1400,height:1400},deviceScaleFactor:1});
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('LOG',m.text())});
await p.goto(process.env.RIG?'file://'+require_abs(process.env.RIG):new URL('./rig/index.html',import.meta.url).href);await p.waitForTimeout(1200);
await p.evaluate(([look,cues,pocongFn])=>RIG(`const st=document.querySelector('.stage');st.style.cssText+=';width:900px;height:1200px;max-height:none;aspect-ratio:auto;background:transparent';
 ground=function(){};S.skel=false;S.idle=true;S.auto=false;if(window.CAM)CAM.drift=false;S.fx=false;S.look='camera';setPose('stand');
 ${look}
 ${pocongFn}
 window.CUES=${JSON.stringify(cues)};window.POSE=l=>{const q=PL.find(x=>x.label===l);if(!q)console.error('no pose '+l);else setPose(q.id,false)};
 window.DIRECT=f=>{for(const [cf,pz,ex] of CUES)if(cf===f){POSE(pz);setExpr(ex)}};frame=0;`),[LOOK,cues,POCONG?POCONG_FN:'']);
fs.mkdirSync(`${WORK}/frames/${who}`,{recursive:true});const meta={};
let start=0;for(const [cf] of cues)if(cf<=F0)start=cf;
for(let f=Math.max(0,start-1);f<F1;f++){const q=PLAN[f];
  const need=q.vis&&f>=F0;
  const label=POCONG?envLabel(who,f/FPS):null;
  const r=await p.evaluate(([f,o,need,label,isP])=>RIG(`S.orbit=${o};DIRECT(${f});step();${need?`draw();${isP?`POCONG(${JSON.stringify(label)});`:''}({gr:SK?SK.ground:0,hx:HEADC.x,hy:HEADC.y,R:HEADC.R,img:cv.toDataURL('image/png')})`:'null'}`),[f,q.o,need,label,POCONG]);
  if(r){fs.writeFileSync(`${WORK}/frames/${who}/${String(f).padStart(4,'0')}.png`,Buffer.from(r.img.split(',')[1],'base64'));delete r.img;meta[f]=r}}
fs.writeFileSync(`${WORK}/frames/${who}/meta_${F0}.json`,JSON.stringify(meta));await b.close();console.log(who,'done',Object.keys(meta).length);
