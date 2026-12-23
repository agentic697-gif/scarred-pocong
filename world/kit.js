// Small building blocks shared by the sets: seeded random, canvas textures, boxes, practical lights with glow.
import * as THREE from './three.module.js';
export let seed=7;export const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};export const reseed=s=>{seed=s};
export const M=o=>new THREE.MeshStandardMaterial({roughness:0.85,metalness:0,...o});
export function ctex(w,h,fn,rep=[1,1],srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g,w,h);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
export const grime=(g,w,h,n,a,col='0,0,0',rmax=50)=>{for(let i=0;i<n;i++){const x=rnd()*w,y=rnd()*h,r=4+rnd()*rmax;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${col},${a*rnd()})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}};
export function planks(base,dark,n=8,vertical=false,rep=[1,1]){return ctex(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
  for(let i=0;i<n;i++){const s=i*(vertical?w:h)/n,sz=(vertical?w:h)/n;const l=0.85+rnd()*0.3;g.fillStyle=`rgba(${l>1?'255,230,200':'0,0,0'},${Math.abs(l-1)*0.6})`;vertical?g.fillRect(s,0,sz,h):g.fillRect(0,s,w,sz);
    g.fillStyle=dark;vertical?g.fillRect(s,0,3,h):g.fillRect(0,s,w,3);
    for(let k=0;k<14;k++){g.strokeStyle=`rgba(40,20,10,${0.05+rnd()*0.08})`;g.lineWidth=1+rnd()*2;g.beginPath();const o=s+rnd()*sz;
      if(vertical){g.moveTo(o,0);g.bezierCurveTo(o+rnd()*6-3,h*0.3,o+rnd()*6-3,h*0.7,o,h)}else{g.moveTo(0,o);g.bezierCurveTo(w*0.3,o+rnd()*6-3,w*0.7,o+rnd()*6-3,w,o)}g.stroke()}}
  grime(g,w,h,40,0.18,'30,15,5')},rep)}
export function plaster(base,rep=[1,1],spots='0,0,0'){return ctex(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);grime(g,w,h,220,0.10,spots,70);grime(g,w,h,80,0.06,'255,240,220',40)},rep)}
export function box(w,h,d,mat,x=0,y=0,z=0,parent){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent&&parent.add(m);return m}
export function cyl(rt,rb,h,mat,x=0,y=0,z=0,parent,seg=20){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent&&parent.add(m);return m}
export const GLOW=ctex(128,128,g=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(0.15,'rgba(255,255,255,.5)');gr.addColorStop(0.5,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)},[1,1],false);
export function glow(col,size,op=1,parent,x=0,y=0,z=0){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:col,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending}));s.scale.set(size,size,1);s.position.set(x,y,z);parent&&parent.add(s);return s}
// A bare bulb on a cord: emissive bulb, glow sprite, and the real light (spot = pool on the floor, point = room spill).
export function bulb(parent,x,y,z,{col='#ffc27a',spot=0,point=0,angle=0.7,pen=0.8,dist=12,cord=1.2,target=null,shadow=true}={}){
  const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
  cyl(0.006,0.006,cord,M({color:'#111'}),0,cord/2+0.05,0,g,6);
  cyl(0.035,0.045,0.06,M({color:'#2a2522',metalness:0.6,roughness:0.4}),0,0.07,0,g,10);
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.055,16,12),new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(6)}));g.add(b);
  glow(col,0.55,0.9,g);glow(col,1.6,0.25,g);
  const L={};
  if(spot){const s=new THREE.SpotLight(col,spot,dist,angle,pen,2);s.position.set(0,0,0);g.add(s);const t=new THREE.Object3D();(target?parent:g).add(t);
    t.position.copy(target?new THREE.Vector3(...target):new THREE.Vector3(0,-2,0));s.target=t;if(shadow){s.castShadow=true;s.shadow.mapSize.set(1024,1024);s.shadow.bias=-0.0004;s.shadow.normalBias=0.02;s.shadow.radius=4}L.spot=s}
  if(point){const p=new THREE.PointLight(col,point,dist,2);g.add(p);L.point=p}
  return {group:g,...L};
}
export function sign(text,{w=512,h=160,bg='#222',fg='#fff',font='bold 92px Georgia',border=null,neon=false}={}){return ctex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);
  if(border){g.strokeStyle=border;g.lineWidth=10;g.strokeRect(8,8,w-16,h-16)}g.font=font;g.textAlign='center';g.textBaseline='middle';
  if(neon){g.shadowColor=fg;g.shadowBlur=24}g.fillStyle=fg;g.fillText(text,w/2,h/2+4)})}
