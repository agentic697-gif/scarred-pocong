// Camera director, built from the measured rules (reference-study/match_rules.json + camera-lab).
// Pure math, no three.js: give it a length and a mood, get shots; ask camAt(t) for position/target/fov/roll.
export const RULES={
  shotMedian:{calm:4.4,normal:2.25,fast:1.5}, shotSigma:0.67,           // lognormal; pooled IQR 1.26-3.13 s
  moveWeights:{push:41,pull:11,roll:3,tilt:1,static:2},                 // main move per shot, 58 measured shots
  pushPerS:0.041,pullPerS:-0.063,                                       // image scale change per second
  transWeights:{cut:19,quick:13,long:25}, quickFr:4, longFr:11,         // dissolves 2:1 over hard cuts
  headFrac:{close:[0.29,0.39],medium:[0.19,0.22],wide:[0.09,0.13],establish:[0.04,0.06]}, // head diameter / frame height
  headX:0.51, headY:0.45,                                               // head centre on screen (0..1 from top-left)
  rollDeg:[1,3], tiltDegPerS:1.2, fov:34,                               // vertical fov, degrees
  ease:[0.5,0.3,0.6,1.0]                                                // cubic-bezier from the channel study
};
let s=1;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};
const pick=w=>{let t=Object.values(w).reduce((a,b)=>a+b),r=rnd()*t;for(const [k,v] of Object.entries(w)){if((r-=v)<=0)return k}return Object.keys(w)[0]};
const gauss=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(6.2832*rnd());
export function bez(t,[x1,y1,x2,y2]=RULES.ease){let lo=0,hi=1,u=t;for(let i=0;i<24;i++){u=(lo+hi)/2;const x=3*(1-u)**2*u*x1+3*(1-u)*u*u*x2+u**3;if(x<t)lo=u;else hi=u}return 3*(1-u)**2*u*y1+3*(1-u)*u*u*y2+u**3}
// Plan shots for a duration. Sizes follow a simple grammar: open wide, then medium/close alternating, a wide every ~4 shots.
// 180-degree rule: the camera stays on the front half (azimuth -65..65 deg) and every cut changes size or angle enough to avoid a jump cut.
export function plan(dur,{mood='normal',seed=1,sizes=null,azMax=55}={}){s=seed;const shots=[];let t=0,i=0,lastAz=0,lastSize='';
  while(t<dur-0.3){let d=Math.exp(Math.log(RULES.shotMedian[mood])+RULES.shotSigma*gauss());d=Math.min(Math.max(d,0.8),mood==='calm'?7:4.5);
    if(i===0)d=Math.max(d,1.6);   // an opener needs time to read
    if(dur-(t+d)<0.8)d=dur-t;
    let size=sizes?sizes[i%sizes.length]:(i===0?'wide':(i%4===3?'wide':(lastSize==='close'?'medium':(rnd()<0.55?'close':'medium'))));
    let az;let tries=0;do{az=(rnd()*2-1)*azMax}while(Math.abs(az-lastAz)<Math.min(20,azMax*0.6)&&size===lastSize&&tries++<50);
    const move=i===0?'push':pick(RULES.moveWeights);
    const f=RULES.headFrac[size],hf=f[0]+(f[1]-f[0])*rnd();
    const trans=i===0?'cut':pick(RULES.transWeights);
    shots.push({i,t0:t,dur:d,size,hf,az,el:4+rnd()*6,move,trans,transFr:trans==='quick'?RULES.quickFr:trans==='long'?RULES.longFr:0,
      roll:move==='roll'?(rnd()<0.5?-1:1)*(RULES.rollDeg[0]+rnd()*(RULES.rollDeg[1]-RULES.rollDeg[0])):0,drift:(rnd()*2-1)*6});
    lastAz=az;lastSize=size;t+=d;i++}
  return shots}
// Camera for shot S at local time u (seconds). subject = {head:[x,y,z], D: head diameter in m}.
export function camAt(S,u,subject,aspect=9/16){const p=bez(Math.min(1,Math.max(0,u/S.dur)));
  let scale=1;if(S.move==='push')scale=1+RULES.pushPerS*S.dur*p;if(S.move==='pull')scale=1+RULES.pullPerS*S.dur*(p-1); // pull starts tight, ends at framing
  const fov=RULES.fov,tf=Math.tan(fov*Math.PI/360);
  const hf=S.hf*scale,dist=subject.D/(2*tf*hf);
  const az=(S.az+S.drift*p)*Math.PI/180,el=(S.el+(S.move==='tilt'?RULES.tiltDegPerS*S.dur*(p-0.5):0))*Math.PI/180;
  const [hx,hy,hz]=subject.head;
  const pos=[hx+Math.sin(az)*Math.cos(el)*dist,hy+Math.sin(el)*dist,hz+Math.cos(az)*Math.cos(el)*dist];
  // aim so the head lands at (headX, headY) on screen
  const oy=(0.5-RULES.headY)*2*tf*dist, ox=(RULES.headX-0.5)*2*tf*aspect*dist;
  const right=[Math.cos(az),0,-Math.sin(az)];
  const tgt=[hx-right[0]*ox,hy-oy,hz-right[2]*ox];
  return {pos,tgt,fov,roll:S.roll*p,dist}}
export function shotAt(shots,t){for(let k=shots.length-1;k>=0;k--)if(t>=shots[k].t0)return k;return 0}
