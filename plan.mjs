import fs from 'fs';
import {SHOTS,N,FPS,shotAt,camFor,CAST,CH,orbitFor} from './film.js';
const WORK=process.env.WORK||'/tmp/ag';  // working folder: frames/, plan.json, film.html + world/ copy, vo/
const P={};for(const w of Object.keys(CH))P[w]=[];
for(let f=0;f<N;f++){const t=f/FPS,k=shotAt(t),S=SHOTS[k];const c=camFor(S,t);
  // incoming shot is primary; during a dissolve the outgoing shot's cast is also visible
  const vis=new Set(CAST[S.set]);if(k>0&&S.transFr&&(t-S.t0)*FPS<S.transFr+1)for(const w of CAST[SHOTS[k-1].set])vis.add(w);
  for(const w of Object.keys(CH)){let cam=c.pos;if(!CAST[S.set].includes(w)&&vis.has(w))cam=camFor(SHOTS[k-1],t).pos;
    P[w].push({vis:vis.has(w),o:orbitFor(CH[w].pos,cam,CH[w].head)})}}
fs.writeFileSync(WORK+'/plan.json',JSON.stringify(P));
for(const w in P)console.log(w,P[w].filter(x=>x.vis).length,'frames; orbit sample',[0,200,400,600,800,1000,1200].map(f=>P[w][f].vis?P[w][f].o:'-').join(' '));
