// Pocong Keliling — cerita orisinal Baginda Raja, kit ricks-character-scarred murni.
import {camAt,RULES} from './world/director.js';
export const FPS=30, END=49.0, N=Math.round(END*FPS);
const D=0.42;
export const CH={
  pocong_jalan:{set:'jalan', pos:[0,0,-0.6],head:[0,1]},
  pocong_r1:   {set:'rumah1',pos:[-0.62,0,0],head:[0.7,1]},
  darto:       {set:'rumah1',pos:[0.62,0,-0.55],head:[-0.7,1]},
  pocong_r2:   {set:'rumah2',pos:[-0.62,0,0],head:[0.7,1]},
  sari:        {set:'rumah2',pos:[0.62,0,-0.55],head:[-0.7,1]},
  warga:       {set:'pintu', pos:[-0.55,0,-0.15],head:[0.5,1]},
  pocong_pintu:{set:'pintu', pos:[0.85,0,-0.95],head:[-0.4,1]},
  pocong_makam:{set:'makam', pos:[0,0,-0.8],head:[0,1]}
};
const HY=1.02;
const at=(who)=>({head:[CH[who].pos[0],HY,CH[who].pos[2]],D});
const mid=(a,b)=>({head:[(CH[a].pos[0]+CH[b].pos[0])/2,HY,(CH[a].pos[2]+CH[b].pos[2])/2],D});
const HF={close:0.27,medium:0.205,two:0.115,wide:0.10,est:0.055,insert:0.16};
// insert: amplop besar overlay (label terbaca); travel: pocong lompat melintas
export const SHOTS=[
 {t0:0.00, set:'jalan', subj:at('pocong_jalan'), size:'wide',  az:18, el:9, move:'push',trans:'cut',  travel:1},
 {t0:2.45, set:'jalan', subj:at('pocong_jalan'), size:'medium',az:-14,el:5, move:'push',trans:'quick'},
 {t0:4.35, set:'jalan', subj:at('pocong_jalan'), size:'wide',  az:-20,el:8, move:'pull',trans:'long', travel:1},
 {t0:7.85, set:'jalan', subj:at('pocong_jalan'), size:'medium',az:16, el:5, move:'push',trans:'quick'},
 {t0:9.60, set:'jalan', subj:at('pocong_jalan'), size:'insert',az:-10,el:6, move:'push',trans:'cut',  insert:'SURAT'},
 {t0:11.15,set:'jalan', subj:at('pocong_jalan'), size:'close', az:14, el:4, move:'push',trans:'quick'},
 {t0:14.85,set:'rumah1',subj:mid('pocong_r1','darto'),size:'two',az:-12,el:6,move:'push',trans:'long'},
 {t0:17.65,set:'rumah1',subj:at('darto'),       size:'medium',az:18, el:5, move:'push',trans:'quick',insert:'PAK DARTO'},
 {t0:19.70,set:'rumah2',subj:mid('pocong_r2','sari'),size:'two',az:12, el:6, move:'push',trans:'long'},
 {t0:21.70,set:'rumah2',subj:at('sari'),        size:'medium',az:-18,el:5, move:'push',trans:'quick',insert:'BU SARI'},
 {t0:23.85,set:'pintu', subj:at('warga'),       size:'medium',az:-16,el:6, move:'push',trans:'cut'},
 {t0:26.35,set:'pintu', subj:at('pocong_pintu'),size:'insert',az:10, el:10,move:'push',trans:'quick',insert:'PAK RT',door:1},
 {t0:29.70,set:'pintu', subj:at('warga'),       size:'close', az:15, el:4, move:'push',trans:'cut'},
 {t0:31.40,set:'jalan', subj:at('pocong_jalan'),size:'close', az:-15,el:4, move:'pull',trans:'long'},
 {t0:33.45,set:'jalan', subj:at('pocong_jalan'),size:'wide',  az:20, el:8, move:'push',trans:'quick',travel:1},
 {t0:34.85,set:'jalan', subj:at('pocong_jalan'),size:'insert',az:-12,el:6, move:'push',trans:'cut',  insert:'???'},
 {t0:36.85,set:'jalan', subj:at('pocong_jalan'),size:'close', az:12, el:4, move:'push',trans:'quick'},
 {t0:38.95,set:'jalan', subj:at('pocong_jalan'),size:'insert',az:-8, el:5, move:'push',trans:'long', insert:'DARMA',twist:1},
 {t0:44.35,set:'makam', subj:at('pocong_makam'),size:'wide',  az:16, el:8, move:'pull',trans:'long'},
 {t0:46.15,set:'makam', subj:at('pocong_makam'),size:'est',   az:-14,el:10,move:'pull',trans:'quick',travel:1,away:1}
].map((s,i,A)=>({...s,i,dur:(i+1<A.length?A[i+1].t0:END)-s.t0,hf:HF[s.size],roll:s.roll||0,
  drift:[4,-5,6,-4,3,-5,4,-4,5,-5,4,-3,5,-6,4,-4,3,-2,4,-5][i],
  transFr:s.trans==='quick'?RULES.quickFr:s.trans==='long'?RULES.longFr:0}));
export function shotAt(t){let k=0;for(let i=0;i<SHOTS.length;i++)if(t>=SHOTS[i].t0)k=i;return k}
export function camFor(S,t){return camAt(S,t-S.t0,S.subj,9/16)}
export const CAST={jalan:['pocong_jalan'],rumah1:['pocong_r1','darto'],rumah2:['pocong_r2','sari'],
  pintu:['warga','pocong_pintu'],makam:['pocong_makam']};
// label amplop di dada pocong per karakter & waktu (null = tanpa amplop)
export function envLabel(who,t){
  if(who==='pocong_jalan')return t<14.85?'SURAT':t<33.45?'PAK RT':t<38.95?'???':'DARMA';
  if(who==='pocong_r1')return 'PAK DARTO';
  if(who==='pocong_r2')return 'BU SARI';
  if(who==='pocong_pintu')return 'PAK RT';
  if(who==='pocong_makam')return t<44.35?'DARMA':null;
  return null;
}
export const CUES={
 pocong_jalan:[[0,'Stand','worried'],[2.45,'Stand','unsure'],[7.85,'Stand','worried'],[11.15,'Stand','worried'],
   [31.4,'Stand','worried'],[36.85,'Stand','ask'],[38.95,'Stand','shock']],
 pocong_r1:[[0,'Stand','worried']],
 darto:[[0,'Relaxed','happy'],[14.85,'Point and gasp','shock'],[17.65,'Recoil','shock'],[18.6,'Defeated','worried']],
 pocong_r2:[[0,'Stand','worried']],
 sari:[[0,'Relaxed','happy'],[19.7,'Point and gasp','shock'],[21.7,'Recoil','shock'],[22.6,'Head in hand','worried']],
 warga:[[0,'Relaxed','unsure'],[23.85,'Freeze','shock'],[26.35,'Look over there','worried'],[29.7,'Recoil','shock'],[30.6,'Head in hand','worried']],
 pocong_pintu:[[0,'Stand','worried']],
 pocong_makam:[[0,'Stand','worried'],[44.35,'Stand','worried'],[46.15,'Stand','unsure']]
};
export function orbitFor(cpos,cam,h){const cx=cam[0]-cpos[0],cz=cam[2]-cpos[2],L=Math.hypot(cx,cz)||1,c=[cx/L,cz/L],r=[c[1],-c[0]];
  const hl=Math.hypot(h[0],h[1])||1,hh=[h[0]/hl,h[1]/hl];return Math.round(Math.atan2(hh[0]*r[0]+hh[1]*r[1],hh[0]*c[0]+hh[1]*c[1])*180/Math.PI)}
