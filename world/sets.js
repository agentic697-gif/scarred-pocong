// Three ready-made sets in the reference style. Units are meters; the character stands at the mark (0,0,0)
// facing +z, 1.25 m tall, head centre at 1.02 m. Each set returns its own look settings, measured per reference.
import * as THREE from './three.module.js';
import {M,ctex,grime,planks,plaster,box,cyl,glow,bulb,sign,rnd,reseed} from './kit.js';

// ---------- 1. The study: a dim room, one bare bulb over the character (Idea Zone numbers) ----------
function room(scene){
  reseed(11);const G=new THREE.Group();scene.add(G);
  scene.background=new THREE.Color('#0d0908');scene.fog=new THREE.FogExp2('#1a110d',0.045);
  const floorT=planks('#4f3d33','#211611',10,false,[3,3]);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(9,9),M({map:floorT,roughness:0.7}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;G.add(floor);
  const wallT=plaster('#43393a',[2,1],'20,10,5');const wm=M({map:wallT,roughness:0.95});
  const back=new THREE.Mesh(new THREE.PlaneGeometry(9,4),wm);back.position.set(0,2,-3.2);back.receiveShadow=true;G.add(back);
  for(const s of [-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(9,4),wm);w.position.set(s*3.6,2,0.5);w.rotation.y=-s*Math.PI/2;w.receiveShadow=true;G.add(w)}
  const ceil=new THREE.Mesh(new THREE.PlaneGeometry(9,9),M({color:'#1d1411'}));ceil.position.y=3.1;ceil.rotation.x=Math.PI/2;G.add(ceil);
  // dado rail + skirting
  for(const z of [-3.18]){box(7.2,0.06,0.05,M({color:'#2c1d15'}),0,0.95,z,G);box(7.2,0.14,0.04,M({color:'#24170f'}),0,0.07,z,G)}
  // rectangular wool rug with a diamond border (our own pattern)
  const rugT=ctex(1024,768,(g,w,h)=>{g.fillStyle='#2e3a4c';g.fillRect(0,0,w,h);g.fillStyle='#161b24';g.fillRect(40,40,w-80,h-80);g.fillStyle='#3d4a5e';g.fillRect(80,80,w-160,h-160);
    g.fillStyle='#c99a5e';for(let x=60;x<w-40;x+=56){for(const y of [60,h-60]){g.beginPath();g.moveTo(x,y-18);g.lineTo(x+18,y);g.lineTo(x,y+18);g.lineTo(x-18,y);g.fill()}}
    for(let y=116;y<h-80;y+=56){for(const x of [60,w-60]){g.beginPath();g.moveTo(x,y-18);g.lineTo(x+18,y);g.lineTo(x,y+18);g.lineTo(x-18,y);g.fill()}}
    g.fillStyle='#d6b27a';g.beginPath();g.moveTo(w/2,h/2-190);g.lineTo(w/2+300,h/2);g.lineTo(w/2,h/2+190);g.lineTo(w/2-300,h/2);g.fill();g.fillStyle='#2a3140';g.beginPath();g.moveTo(w/2,h/2-110);g.lineTo(w/2+170,h/2);g.lineTo(w/2,h/2+110);g.lineTo(w/2-170,h/2);g.fill();
    for(let i=0;i<5000;i++){g.fillStyle=`rgba(0,0,0,${rnd()*0.12})`;g.fillRect(rnd()*w,rnd()*h,3,2)}});
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(3.2,2.4),M({map:rugT,roughness:1}));rug.rotation.x=-Math.PI/2;rug.position.y=0.005;rug.receiveShadow=true;G.add(rug);
  // wooden chair behind the character, two stools, a bookcase, frames, a window with cool night
  const wood=M({map:planks('#6b4329','#2a170c',4,true),roughness:0.6});
  const chair=new THREE.Group();chair.position.set(0.35,0,-0.75);G.add(chair);
  box(0.5,0.05,0.48,wood,0,0.48,0,chair);for(const [x,z] of [[-.22,-.2],[.22,-.2],[-.22,.2],[.22,.2]])box(0.045,0.48,0.045,wood,x,0.24,z,chair);
  for(const x of [-.22,.22])box(0.045,0.6,0.045,wood,x,0.8,-0.2,chair);box(0.5,0.12,0.04,wood,0,1.0,-0.2,chair);box(0.5,0.06,0.03,wood,0,0.78,-0.2,chair);
  for(const [x,z] of [[-1.55,-0.9],[1.6,-1.1]]){const s=new THREE.Group();s.position.set(x,0,z);G.add(s);cyl(0.24,0.24,0.05,wood,0,0.62,0,s,24);
    for(let i=0;i<3;i++){const a=i*2.1;const l=cyl(0.02,0.025,0.62,wood,Math.cos(a)*0.17,0.31,Math.sin(a)*0.17,s,8);l.rotation.z=Math.cos(a)*0.08;l.rotation.x=-Math.sin(a)*0.08}
    const jar=cyl(0.07,0.08,0.16,M({color:'#9fb5c0',roughness:0.15,metalness:0.2,transparent:true,opacity:0.75}),0.05,0.73,0,s,16)}
  const bc=new THREE.Group();bc.position.set(-2.4,0,-2.95);G.add(bc);const dk=M({color:'#2b1a11',roughness:0.7});
  box(1.3,2.1,0.4,dk,0,1.05,0,bc);for(let r=0;r<4;r++){box(1.2,0.03,0.36,wood,0,0.35+r*0.5,0.03,bc);let x=-0.55;
    while(x<0.5){const bw=0.04+rnd()*0.05,bh=0.28+rnd()*0.14;const c=new THREE.Color().setHSL(0.02+rnd()*0.12,0.45,0.18+rnd()*0.18);box(bw,bh,0.24,M({color:c}),x+bw/2,0.37+r*0.5+bh/2,0.05,bc);x+=bw+0.006}}
  const frameT=(fn)=>ctex(256,320,fn);
  const pics=[frameT((g,w,h)=>{g.fillStyle='#d9c4a0';g.fillRect(0,0,w,h);g.fillStyle='#6b4a32';g.beginPath();g.arc(w/2,h*0.42,60,0,7);g.fill();g.fillRect(w/2-70,h*0.62,140,90)}),
    frameT((g,w,h)=>{g.fillStyle='#2f4652';g.fillRect(0,0,w,h);g.fillStyle='#e8d7a8';g.beginPath();g.arc(w*0.7,h*0.3,28,0,7);g.fill();g.fillStyle='#1c2a31';g.beginPath();g.moveTo(0,h);g.lineTo(w*0.4,h*0.5);g.lineTo(w*0.7,h*0.75);g.lineTo(w,h*0.55);g.lineTo(w,h);g.fill()})];
  pics.forEach((t,i)=>{const f=new THREE.Group();f.position.set(1.2+i*1.0,1.85-i*0.15,-3.17);G.add(f);box(0.62,0.76,0.04,M({color:'#3a2414',roughness:0.5}),0,0,0,f);
    const p=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.64),M({map:t,roughness:0.9}));p.position.z=0.025;f.add(p)});
  const win=new THREE.Group();win.position.set(3.58,1.7,-1.4);win.rotation.y=-Math.PI/2;G.add(win);
  const night=new THREE.Mesh(new THREE.PlaneGeometry(0.9,1.2),new THREE.MeshBasicMaterial({color:new THREE.Color('#41637f').multiplyScalar(0.9)}));win.add(night);
  for(const [w,h,x,y] of [[1.0,0.06,0,0.62],[1.0,0.06,0,-0.62],[0.06,1.3,-0.48,0],[0.06,1.3,0.48,0],[0.9,0.04,0,0],[0.04,1.2,0,0]])box(w,h,0.06,M({color:'#24160e'}),x,y,0.02,win);
  const moon=new THREE.SpotLight('#5f86b0',6,10,0.5,0.9,1.5);moon.position.set(3.4,2.2,-1.4);moon.target.position.set(1.2,0,-0.8);G.add(moon,moon.target);
  // the key: a bare bulb right above the character makes the pool
  const key=bulb(G,0,2.55,0.35,{col:'#ffdcb0',spot:46,point:3.2,angle:0.75,pen:0.85,dist:9,cord:0.55,target:[0,0.6,0]});
  const amb=new THREE.HemisphereLight('#7a6a72','#2a1810',1.0);G.add(amb);
  // two dim wall sconces so the back wall reads (the reference walls sit around L 15-20)
  for(const x of [-1.3,2.4]){const sc=new THREE.Group();sc.position.set(x,1.75,-3.12);G.add(sc);cyl(0.07,0.1,0.16,M({color:'#d9b27a',emissive:new THREE.Color('#ffb060'),emissiveIntensity:1.6}),0,0,0.06,sc,12);glow('#ffb060',0.7,0.5,sc,0,0,0.1);
    const pl=new THREE.PointLight('#ffd6a8',4.5,5,2);pl.position.set(0,0.05,0.3);sc.add(pl)}
  return {name:'room',group:G,key:key.spot,practicals:[{pos:[0,2.55,0.35],col:'#ffdcb0',i:46}],amb:{sky:'#7a6a72',gnd:'#2a1810',i:1.0},
    look:{expo:1.05,vigK:0.62,vigR:0.4,lift:0.045,liftC:'#2a1d18',glow:0.8,thr:1.4,aper:5,maxR:0.02,grain:0.008},bounds:{r:3.0,ymax:2.6,az:55}};
}

// ---------- 2. Frontier main street at golden hour (Outlaw numbers: brighter, warm, sun as the key) ----------
function street(scene){
  reseed(23);const G=new THREE.Group();scene.add(G);
  const sky=new THREE.Mesh(new THREE.SphereGeometry(300,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
    vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 v;void main(){float h=clamp(v.y,0.,1.);vec3 c=mix(vec3(1.0,0.78,0.52),vec3(0.42,0.56,0.74),pow(h,0.55));gl_FragColor=vec4(c*0.95,1.);}'}));G.add(sky);
  scene.background=null;scene.fog=new THREE.Fog('#e8c497',18,90);
  const dirt=ctex(512,512,(g,w,h)=>{g.fillStyle='#7d634a';g.fillRect(0,0,w,h);grime(g,w,h,400,0.12,'90,55,25',40);grime(g,w,h,200,0.12,'240,210,160',30);
    for(let i=0;i<9000;i++){g.fillStyle=`rgba(${rnd()<0.5?'70,45,20':'235,205,160'},${rnd()*0.25})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*3,1+rnd()*3)}},[40,40]);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),M({map:dirt,roughness:1}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;G.add(ground);
  const cols=['#8a4a2c','#a8733f','#6e5a3e','#9b3f30','#b48a52','#5f6e62','#8c6a48'];const names=['GENERAL STORE','HOTEL','SALOON','BANK','POST','BARBER','FEED & SEED','ASSAY'];
  for(const side of [-1,1])for(let i=0;i<8;i++){const z=-30+i*7.2+(side>0?2:0),x=side*5.2,w=6.6,h=4.2+rnd()*2.6,d=6;
    const b=new THREE.Group();b.position.set(x+side*d/2,0,z);G.add(b);const c=cols[(i*3+(side>0?1:0))%cols.length];
    const ft=planks(c,'#3a2416',9,true,[2,1]);box(d,h,w,M({map:ft}),0,h/2,0,b);
    box(0.3,1.0,w,M({map:ft}),-side*d/2,h+0.5,0,b); // false front
    const pm=M({color:'#5a3a22'});box(2.2,0.08,w,pm,-side*(d/2+1.1),2.6,0,b);for(const zz of [-w/2+0.2,0,w/2-0.2])box(0.12,2.6,0.12,pm,-side*(d/2+2.1),1.3,zz,b);
    box(2.2,0.25,w,M({map:planks('#6a4a30','#2a1a10',6)}),-side*(d/2+1.1),0.12,0,b);
    const s=new THREE.Mesh(new THREE.PlaneGeometry(3.6,0.7),M({map:sign(names[(i+(side>0?4:0))%names.length],{bg:'#e7d3a8',fg:'#3b2414',border:'#3b2414',font:'bold 70px Georgia'})}));
    s.position.set(-side*(d/2+0.17),h+0.4,0);s.rotation.y=-side*Math.PI/2;b.add(s);
    for(const zz of [-1.6,1.6]){const wdw=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.3),M({color:'#2a2a2e',roughness:0.2,metalness:0.4}));wdw.position.set(-side*(d/2+0.01),1.7,zz);wdw.rotation.y=-side*Math.PI/2;b.add(wdw)}
    const door=new THREE.Mesh(new THREE.PlaneGeometry(1.1,2.1),M({color:'#3b2616'}));door.position.set(-side*(d/2+0.01),1.05,0);door.rotation.y=-side*Math.PI/2;b.add(door)}
  // props: barrels, trough, hitching rail, a distant water tower and mesas
  const bar=M({map:planks('#7a4e2c','#2c1a0e',10,true),roughness:0.8});
  for(const [x,z] of [[-3.0,-2.2],[-3.4,-1.6],[3.2,1.4]]){cyl(0.32,0.28,0.85,bar,x,0.43,z,G,16)}
  box(1.8,0.5,0.6,M({map:planks('#6b4a2e','#2a170c',4)}),2.9,0.25,-3,G);
  const rail=M({color:'#5c3d24'});box(3,0.08,0.08,rail,-3.2,0.95,2.6,G);for(const x of [-4.6,-1.8])box(0.1,1.0,0.1,rail,x,0.5,2.6,G);
  const mesa=M({color:'#c07e55',roughness:1});for(let i=0;i<6;i++){const m=box(14+rnd()*16,6+rnd()*8,10,mesa,-60+i*24,4,-120-rnd()*30,G);m.castShadow=false}
  const sun=new THREE.DirectionalLight('#ffdcb4',8);sun.position.set(-8,14,12);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.03;
  Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:60});G.add(sun,sun.target);
  const amb=new THREE.HemisphereLight('#b9c6dc','#a07050',0.9);G.add(amb);
  return {name:'street',group:G,key:sun,practicals:[],sun:{dir:[-8,14,12],col:'#ffdcb4',i:5.2},amb:{sky:'#b9c6dc',gnd:'#a07050',i:1.6},
    look:{expo:0.95,vigK:0.62,vigR:0.4,lift:0.05,liftC:'#4a3a32',glow:0.35,thr:1.8,aper:3,maxR:0.016,grain:0.008},bounds:{r:4.5,ymax:4,az:40}};
}

// ---------- 3. Neon alley at night (Gambling numbers: cool blue base, magenta/cyan neon, one warm window) ----------
function alley(scene){
  reseed(5);const G=new THREE.Group();scene.add(G);
  scene.background=new THREE.Color('#1c1630');scene.fog=new THREE.FogExp2('#3a2e52',0.05);
  const wet=ctex(512,512,(g,w,h)=>{g.fillStyle='#2e2838';g.fillRect(0,0,w,h);grime(g,w,h,300,0.25,'5,5,15',50);for(let i=0;i<40;i++){g.fillStyle=`rgba(120,130,200,${rnd()*0.08})`;g.beginPath();g.ellipse(rnd()*w,rnd()*h,20+rnd()*60,6+rnd()*14,0,0,7);g.fill()}},[6,12]);
  const gnd=new THREE.Mesh(new THREE.PlaneGeometry(12,40),M({map:wet,roughness:0.28,metalness:0.35}));gnd.rotation.x=-Math.PI/2;gnd.receiveShadow=true;G.add(gnd);
  const wallT=plaster('#6a6a88',[3,2],'5,5,20');const wm=M({map:wallT,roughness:0.9});
  for(const s of [-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(40,9),wm);w.position.set(s*1.9,4.5,-6);w.rotation.y=-s*Math.PI/2;w.receiveShadow=true;G.add(w)}
  const end=new THREE.Mesh(new THREE.PlaneGeometry(4,9),wm);end.position.set(0,4.5,-24);G.add(end);
  // pipes, AC units, crates, vending machine, hanging lanterns, signs
  const metal=M({color:'#5a6078',metalness:0.6,roughness:0.45});
  for(const [s,y] of [[-1,3.2],[1,2.6],[1,4.4]]){const p=cyl(0.05,0.05,30,metal,s*1.82,y,-8,G,8);p.rotation.x=Math.PI/2}
  for(const [s,z,y] of [[-1,-3,2.4],[1,-6.5,3.1],[-1,-10,3.6]])box(0.5,0.6,0.8,M({color:'#8d93a6',roughness:0.6}),s*1.62,y,z,G);
  const crate=M({map:planks('#8a5a33','#3a2010',5),roughness:0.8});box(0.7,0.5,0.6,crate,1.4,0.25,-1.4,G);box(0.6,0.45,0.55,crate,1.45,0.72,-1.4,G);box(0.6,0.5,0.6,crate,-1.45,0.25,-4.2,G);
  const vm=new THREE.Group();vm.position.set(-1.45,0,-2.0);vm.rotation.y=Math.PI/2;G.add(vm);box(0.9,1.8,0.7,M({color:'#2c5fb0',roughness:0.4}),0,0.9,0,vm);
  const vf=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.9),new THREE.MeshBasicMaterial({color:new THREE.Color('#bfe6ff').multiplyScalar(1.6)}));vf.position.set(0,1.15,0.36);vm.add(vf);
  const vmL=new THREE.PointLight('#8cc8ff',3.2,4,2);vmL.position.set(-1.0,1.2,-2.0);G.add(vmL);
  const neon=(txt,col,x,y,z,ry,w=1.4)=>{const t=sign(txt,{w:512,h:180,bg:'#07070c',fg:col,font:'bold 110px Arial',neon:true});const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w*180/512),new THREE.MeshBasicMaterial({map:t,color:new THREE.Color(1,1,1).multiplyScalar(2.2)}));
    m.position.set(x,y,z);m.rotation.y=ry;G.add(m);const l=new THREE.PointLight(col,9,6,2);l.position.set(x+(ry>0?0.6:-0.6)*Math.sign(ry||1),y,z);G.add(l);return m};
  neon('OPEN','#ff3fa4',-1.88,2.6,-3.6,Math.PI/2);neon('NOODLES','#3ff0ff',1.88,3.3,-6.8,-Math.PI/2,1.8);neon('BAR 7','#ff7a3f',-1.88,3.8,-9.5,Math.PI/2);neon('KARAOKE','#b060ff',1.88,2.9,-13,-Math.PI/2,1.9);
  for(const z of [-2.5,-7,-11.5]){const l=new THREE.Group();l.position.set(0.9,2.9,z);G.add(l);const lm=new THREE.Mesh(new THREE.SphereGeometry(0.17,16,12),new THREE.MeshBasicMaterial({color:new THREE.Color('#ff5a3a').multiplyScalar(2)}));lm.scale.y=1.3;l.add(lm);glow('#ff6a40',0.9,0.6,l);const pl=new THREE.PointLight('#ff8a50',5,5,2);l.add(pl)}
  // the key: a warm service window right beside the character
  const win=new THREE.Group();win.position.set(1.88,1.35,0.2);win.rotation.y=-Math.PI/2;G.add(win);
  const wf=new THREE.Mesh(new THREE.PlaneGeometry(1.1,0.8),new THREE.MeshBasicMaterial({color:new THREE.Color('#ffd49a').multiplyScalar(2.4)}));win.add(wf);
  box(1.3,0.08,0.3,M({color:'#d9d2c4'}),0,-0.44,0.12,win);box(1.25,0.24,0.04,M({map:sign('OPEN 24H',{w:512,h:100,bg:'#c8302c',fg:'#fff',font:'bold 64px Arial'})}),0,0.55,0.03,win);
  glow('#ffcf8a',2.2,0.35,win,0,0,0.1);
  const key=new THREE.SpotLight('#ffc98a',38,8,0.9,0.9,2);key.position.set(1.7,1.5,0.2);key.target.position.set(0,0.9,0.3);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-0.0004;G.add(key,key.target);
  const rim=new THREE.SpotLight('#7a6cff',30,14,0.5,0.8,1.6);rim.position.set(-1,4.5,-6);rim.target.position.set(0,1,0);G.add(rim,rim.target);
  const amb=new THREE.HemisphereLight('#a07ca8','#5a3040',2.4);G.add(amb);
  return {name:'alley',group:G,key,practicals:[{pos:[1.7,1.5,0.2],col:'#ffc98a',i:38},{pos:[-1,4.5,-6],col:'#7a6cff',i:12}],amb:{sky:'#5a64c0',gnd:'#2a2050',i:1.0},
    look:{expo:2.0,vigK:0.75,vigR:0.4,lift:0.06,liftC:'#1c2050',glow:1.0,thr:1.0,aper:1.5,maxR:0.016,grain:0.008},bounds:{r:1.6,ymax:3.5,az:20}};
}
export const SETS={room,street,alley};

// ---------- 4. The map office: two drafting tables under a green-shaded lamp, maps on every wall (room numbers) ----------
export function mapTex(style='esso',label=true){return ctex(1024,768,(g,w,h)=>{reseed(style==='esso'?3:9);
  g.fillStyle=style==='esso'?'#cdb88e':'#a9bcb8';g.fillRect(0,0,w,h);
  for(let i=0;i<14;i++){g.fillStyle=style==='esso'?`rgba(140,170,110,${0.12+rnd()*0.1})`:`rgba(110,150,170,${0.1+rnd()*0.1})`;g.beginPath();g.ellipse(rnd()*w,rnd()*h,60+rnd()*160,40+rnd()*110,rnd()*3,0,7);g.fill()}
  g.strokeStyle='#7aa6c8';g.lineWidth=7;g.beginPath();g.moveTo(0,h*0.2);g.bezierCurveTo(w*0.3,h*0.35,w*0.5,h*0.05,w,h*0.25);g.stroke();
  const road=(pts,wd,col)=>{g.strokeStyle=col;g.lineWidth=wd;g.lineCap='round';g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);g.stroke()};
  road([[0,h*0.62],[w*0.3,h*0.58],[w*0.55,h*0.66],[w,h*0.6]],9,style==='esso'?'#c8452e':'#2f5fa8');
  road([[w*0.55,0],[w*0.52,h*0.4],[w*0.55,h*0.66],[w*0.6,h]],5,'#6d5a44');road([[w*0.1,h],[w*0.3,h*0.8],[w*0.55,h*0.66]],4,'#6d5a44');
  g.fillStyle='#333';g.font='bold 30px Georgia';for(const [t,x,y] of [['ROSCOE',w*0.18,h*0.86],['COLCHESTER',w*0.72,h*0.36],['DOWNSVILLE',w*0.8,h*0.82]]){g.beginPath();g.arc(x-12,y-10,7,0,7);g.fill();g.fillText(t,x,y)}
  if(label){g.fillStyle='#b8271e';g.beginPath();g.arc(w*0.55,h*0.66,10,0,7);g.fill();g.font='bold 44px Georgia';g.fillText('AGLOE',w*0.57,h*0.62)}
  g.strokeStyle='rgba(60,40,20,.5)';g.lineWidth=2;for(let x=0;x<w;x+=w/6){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let y=0;y<h;y+=h/4){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
  g.strokeStyle='#4a3424';g.lineWidth=14;g.strokeRect(0,0,w,h);grime(g,w,h,60,0.08,'80,50,20',60)})}
export function office(scene,{rival=false}={}){
  reseed(rival?41:31);const G=new THREE.Group();scene.add(G);
  scene.background=new THREE.Color(rival?'#0c0d10':'#0d0a08');scene.fog=new THREE.FogExp2(rival?'#14161c':'#1a120d',0.05);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(10,10),M({map:planks(rival?'#3a3532':'#4a372b','#1e1410',12,false,[3,3]),roughness:0.7}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;G.add(floor);
  const wm=M({map:plaster(rival?'#2f3a3a':'#4a3d33',[2,1],'20,10,5'),roughness:0.95});
  const back=new THREE.Mesh(new THREE.PlaneGeometry(10,4),wm);back.position.set(0,2,-2.6);back.receiveShadow=true;G.add(back);
  for(const s of [-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(10,4),wm);w.position.set(s*3.4,2,0.5);w.rotation.y=-s*Math.PI/2;w.receiveShadow=true;G.add(w)}
  // maps pinned to the back wall
  for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.68),M({map:mapTex(i%2?'rand':'esso',i===2),roughness:0.9}));m.position.set(-2.1+i*1.05,1.55+(i%2)*0.35,-2.58);m.rotation.z=(rnd()-0.5)*0.06;G.add(m)}
  // the desk with the big map, inkwell, pens, a ruler
  const wood=M({map:planks(rival?'#3b2a22':'#6b4329','#2a170c',5,false),roughness:0.55});
  const desk=new THREE.Group();desk.position.set(0.1,0,-1.1);G.add(desk);
  box(1.9,0.06,0.9,wood,0,0.78,0,desk);for(const [x,z] of [[-0.88,-0.38],[0.88,-0.38],[-0.88,0.38],[0.88,0.38]])box(0.07,0.78,0.07,wood,x,0.39,z,desk);
  box(1.86,0.4,0.04,wood,0,0.55,0.42,desk);
  const map=new THREE.Mesh(new THREE.PlaneGeometry(1.2,0.9*0.75),M({map:mapTex(rival?'rand':'esso',true),roughness:0.9}));map.rotation.x=-Math.PI/2;map.rotation.z=0.05;map.position.set(0.05,0.815,0.02);desk.add(map);
  cyl(0.04,0.045,0.07,M({color:'#111',roughness:0.2}),-0.7,0.85,-0.2,desk,12);box(0.6,0.01,0.04,M({color:'#d8c79a'}),0.55,0.82,0.3,desk).rotation.y=0.4;
  // green banker's lamp = the key
  const lamp=new THREE.Group();lamp.position.set(0.75,0.81,-0.25);desk.add(lamp);cyl(0.09,0.11,0.03,M({color:'#b08a3a',metalness:0.7,roughness:0.3}),0,0.015,0,lamp,16);cyl(0.012,0.012,0.36,M({color:'#b08a3a',metalness:0.7,roughness:0.3}),0,0.2,0,lamp,8);
  const shade=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.17,0.12,20,1,true),M({color:rival?'#7a1f1f':'#1f6b3a',side:THREE.DoubleSide,roughness:0.4}));shade.position.y=0.4;lamp.add(shade);glow('#ffdca0',0.5,0.5,lamp,0,0.36,0);
  // overhead bulb = the pool on the characters
  const key=bulb(G,0,2.45,0.9,{col:rival?'#e8e0d0':'#ffd8a8',spot:rival?34:38,point:2.6,angle:0.85,pen:0.85,dist:9,cord:0.6,target:[0,0.5,0.1]});
  const dl=new THREE.PointLight('#ffd49a',2.2,3,2);dl.position.set(0.85,1.1,-1.35);G.add(dl);
  for(const x of [-2.2,2.2]){const sc=new THREE.Group();sc.position.set(x,1.9,-2.55);G.add(sc);cyl(0.07,0.1,0.16,M({color:'#d9b27a',emissive:new THREE.Color('#ffb060'),emissiveIntensity:1.4}),0,0,0.06,sc,12);glow('#ffb060',0.6,0.45,sc,0,0,0.1);const pl=new THREE.PointLight('#ffd6a8',3.5,4.5,2);pl.position.set(0,0.05,0.3);sc.add(pl)}
  const bc=new THREE.Group();bc.position.set(-2.6,0,-2.3);G.add(bc);box(1.1,2.2,0.4,M({color:'#2b1a11'}),0,1.1,0,bc);for(let r=0;r<4;r++){box(1.0,0.03,0.36,wood,0,0.35+r*0.5,0.03,bc);let x=-0.45;while(x<0.42){const bw=0.05+rnd()*0.05,bh=0.28+rnd()*0.12;box(bw,bh,0.24,M({color:new THREE.Color().setHSL(0.03+rnd()*0.1,0.4,0.2+rnd()*0.15)}),x+bw/2,0.37+r*0.5+bh/2,0.05,bc);x+=bw+0.006}}
  G.add(new THREE.HemisphereLight('#7a6a72','#2a1810',1.0));
  return {name:rival?'rival':'office',group:G,key:key.spot,practicals:[{pos:[0,2.45,0.9],col:rival?'#e8e0d0':'#ffd8a8',i:44}],amb:{sky:'#7a6a72',gnd:'#2a1810',i:1.0},
    look:{expo:1.05,vigK:0.62,vigR:0.4,lift:0.045,liftC:'#2a1d18',glow:0.8,thr:1.4,aper:5,maxR:0.02,grain:0.008},bounds:{r:3.0,ymax:2.6,az:50},mapPos:[0.15,0.815,-1.08]};
}

// ---------- 5. The crossroads: a dirt crossing in the woods, late afternoon; optionally the Agloe store ----------
export function crossroads(scene,{store=false}={}){
  reseed(store?61:51);const G=new THREE.Group();scene.add(G);
  const sky=new THREE.Mesh(new THREE.SphereGeometry(300,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
    vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 v;void main(){float h=clamp(v.y,0.,1.);vec3 c=mix(vec3(1.0,0.80,0.58),vec3(0.45,0.58,0.75),pow(h,0.5));gl_FragColor=vec4(c*0.9,1.);}'}));G.add(sky);
  scene.fog=new THREE.Fog('#c9b08a',14,70);
  const grass=ctex(512,512,(g,w,h)=>{g.fillStyle='#55663a';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${rnd()<0.5?'30,45,20':'150,160,90'},${rnd()*0.3})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*2,2+rnd()*4)}},[30,30]);
  const gnd=new THREE.Mesh(new THREE.PlaneGeometry(160,160),M({map:grass,roughness:1}));gnd.rotation.x=-Math.PI/2;gnd.receiveShadow=true;G.add(gnd);
  const dirt=ctex(512,512,(g,w,h)=>{g.fillStyle='#8a6e50';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${rnd()<0.5?'60,40,20':'210,180,140'},${rnd()*0.25})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*3,1+rnd()*3)}},[2,20]);
  for(const [rx,len,ry] of [[0,120,0],[0,120,Math.PI/2]]){const r=new THREE.Mesh(new THREE.PlaneGeometry(3.2,len),M({map:dirt,roughness:1}));r.rotation.x=-Math.PI/2;r.rotation.z=ry;r.position.set(0,0.01,ry?0:0);r.position.z=ry?-4:0;r.receiveShadow=true;G.add(r)}
  // pines and birches around the crossing (kept off the roads)
  const trunk=M({color:'#4a3322'}),pine=M({color:'#2e4a2c',roughness:0.9}),pine2=M({color:'#3b5a33',roughness:0.9});
  for(let i=0;i<150;i++){const a=rnd()*6.283,r=4+rnd()*40;let x=Math.cos(a)*r,z=Math.sin(a)*r-4;if(Math.abs(x)<2.6||Math.abs(z+4)<2.6)continue;if(z>-3&&Math.abs(x)<16&&z<20)continue;if(store&&x>2&&x<9&&z>-2&&z<5)continue;
    const t=new THREE.Group();t.position.set(x,0,z);G.add(t);const hgt=3+rnd()*5;cyl(0.08,0.14,hgt*0.4,trunk,0,hgt*0.2,0,t,6);
    for(let k=0;k<3;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(hgt*0.28*(1-k*0.22),hgt*0.42,8),k%2?pine:pine2);c.position.y=hgt*(0.38+k*0.2);c.castShadow=true;t.add(c)}}
  // a road sign post at the corner
  const post=new THREE.Group();post.position.set(-2.0,0,-2.2);G.add(post);box(0.08,2.2,0.08,M({color:'#5a4030'}),0,1.1,0,post);
  if(store){box(0.9,0.22,0.03,M({map:sign('AGLOE',{w:512,h:128,bg:'#efe2c0',fg:'#3b2414',font:'bold 84px Georgia',border:'#3b2414'})}),0.4,1.95,0.05,post)}
  else{box(0.9,0.22,0.03,M({map:sign('NO NAME RD',{w:512,h:128,bg:'#efe2c0',fg:'#3b2414',font:'bold 64px Georgia'})}),0.4,1.95,0.05,post)}
  if(store){const S=new THREE.Group();S.position.set(4.6,0,1.2);S.rotation.y=-Math.PI/2;G.add(S);
    const ft=planks('#9b6a40','#3a2416',9,true,[2,1]);box(5,3.2,4,M({map:ft}),0,1.6,-2,S);box(5.2,0.9,0.25,M({map:ft}),0,3.6,0.02,S);
    const sg=new THREE.Mesh(new THREE.PlaneGeometry(4.2,0.75),M({map:sign('AGLOE GENERAL STORE',{w:1024,h:180,bg:'#e9d7ab',fg:'#5a1e14',border:'#5a1e14',font:'bold 84px Georgia'})}));sg.position.set(0,3.55,0.16);S.add(sg);
    box(5,0.12,1.6,M({map:planks('#6a4a30','#2a1a10',6)}),0,0.25,0.8,S);for(const x of [-2.3,2.3])box(0.12,2.4,0.12,M({color:'#5a3a22'}),x,1.4,1.5,S);box(5.2,0.08,1.8,M({color:'#5a3a22'}),0,2.62,0.7,S);
    const door=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.1),M({color:'#3b2616'}));door.position.set(0,1.37,0.01);S.add(door);
    for(const x of [-1.6,1.6]){const wdw=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.1),new THREE.MeshBasicMaterial({color:new THREE.Color('#ffd89a').multiplyScalar(1.3)}));wdw.position.set(x,1.6,0.01);S.add(wdw);glow('#ffcf8a',1.6,0.3,S,x,1.6,0.2)}
    for(const [x,z] of [[-1.9,1.1],[2.0,1.0]])cyl(0.28,0.25,0.75,M({map:planks('#7a4e2c','#2c1a0e',10,true)}),x,0.68,z,S,14)}
  const sun=new THREE.DirectionalLight('#ffd9ae',7);sun.position.set(-10,12,14);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.03;
  Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:60});G.add(sun,sun.target);
  G.add(new THREE.HemisphereLight('#b9c6dc','#6a6040',1.0));
  return {name:store?'store':'crossroads',group:G,key:sun,practicals:[],sun:{dir:[-10,12,14],col:'#ffd9ae',i:7},amb:{sky:'#b9c6dc',gnd:'#6a6040',i:1.6},
    look:{expo:0.95,vigK:0.6,vigR:0.4,lift:0.05,liftC:'#3a3a2a',glow:0.35,thr:1.8,aper:3,maxR:0.016,grain:0.008},bounds:{r:6,ymax:5,az:50}};
}
SETS.office=office;SETS.rival=(s)=>office(s,{rival:true});SETS.crossroads=crossroads;SETS.store=(s)=>crossroads(s,{store:true});

// ---------- Pocong Keliling: kampung malam / pintu rumah / makam (bikinan sendiri) ----------
function kampungBase(scene,seedN,fogCol='#141c30'){
  reseed(seedN);const G=new THREE.Group();scene.add(G);
  const sky=new THREE.Mesh(new THREE.SphereGeometry(300,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
    vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 v;void main(){float h=clamp(v.y,0.,1.);vec3 c=mix(vec3(0.10,0.13,0.24),vec3(0.02,0.03,0.09),pow(h,0.5));gl_FragColor=vec4(c,1.);}'}));G.add(sky);
  scene.fog=new THREE.Fog(fogCol,10,46);
  // bintang + bulan
  const starGeo=new THREE.BufferGeometry();const sp=[];for(let i=0;i<500;i++){const a=rnd()*6.283,e=0.25+rnd()*1.2,r=180;sp.push(Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r-40)}
  starGeo.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
  G.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:'#cfe0ff',size:1.6,sizeAttenuation:false,fog:false,transparent:true,opacity:0.85})));
  const moon=new THREE.Mesh(new THREE.CircleGeometry(7,40),new THREE.MeshBasicMaterial({color:new THREE.Color('#e8eefc').multiplyScalar(1.5),fog:false}));
  moon.position.set(-38,42,-120);G.add(moon);glow('#b9ccff',42,0.35,G,-38,42,-118);
  const grass=ctex(512,512,(g,w,h)=>{g.fillStyle='#1d2b1e';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${rnd()<0.5?'8,18,10':'70,95,60'},${rnd()*0.3})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*2,2+rnd()*4)}},[30,30]);
  const gnd=new THREE.Mesh(new THREE.PlaneGeometry(160,160),M({map:grass,roughness:1}));gnd.rotation.x=-Math.PI/2;gnd.receiveShadow=true;G.add(gnd);
  const dirt=ctex(512,512,(g,w,h)=>{g.fillStyle='#4a3a2a';g.fillRect(0,0,w,h);grime(g,w,h,300,0.2,'15,10,5',40);
    for(let i=0;i<7000;i++){g.fillStyle=`rgba(${rnd()<0.5?'25,18,10':'150,125,95'},${rnd()*0.25})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*3,1+rnd()*3)}},[2,24]);
  const path=new THREE.Mesh(new THREE.PlaneGeometry(2.6,90),M({map:dirt,roughness:1}));path.rotation.x=-Math.PI/2;path.position.set(0,0.01,-14);path.receiveShadow=true;G.add(path);
  const amb=new THREE.HemisphereLight('#5a6f9e','#1c2418',0.85);G.add(amb);
  const moonL=new THREE.DirectionalLight('#aebfe8',1.5);moonL.position.set(-8,14,6);moonL.castShadow=true;
  moonL.shadow.mapSize.set(2048,2048);moonL.shadow.bias=-0.0005;moonL.shadow.normalBias=0.03;
  Object.assign(moonL.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:50});G.add(moonL,moonL.target);
  return G;
}
function houseK(G,x,z,ry,wallCol,roofCol,lit,label){
  const H=new THREE.Group();H.position.set(x,0,z);H.rotation.y=ry;G.add(H);
  const wt=plaster(wallCol,[2,1],'10,8,5');
  box(3.4,2.3,2.8,M({map:wt,roughness:0.95}),0,1.15,0,H);
  // atap genteng: dua bidang miring + bubungan
  const rt=planks(roofCol,'#241210',10,false,[3,1]);
  for(const s of [-1,1]){const r=box(3.9,0.09,2.05,M({map:rt,roughness:0.9}),0,2.86,s*0.82,H);r.rotation.x=s*0.62}
  box(3.95,0.14,0.3,M({color:'#3a2018'}),0,3.42,0,H);
  // teras + tiang
  box(3.4,0.12,1.0,M({map:planks('#5a4030','#2a1a10',6)}),0,0.06,1.85,H);
  for(const px of [-1.55,1.55])box(0.09,2.0,0.09,M({color:'#4a3424'}),px,1.0,2.25,H);
  const pr=box(3.7,0.07,1.25,M({map:rt,roughness:0.9}),0,2.08,1.9,H);pr.rotation.x=0.28;
  // pintu + jendela menyala
  box(0.78,1.75,0.06,M({map:planks('#4e3220','#241408',4,true)}),-0.75,0.92,1.43,H);
  cyl(0.035,0.035,0.05,M({color:'#c9a24a',metalness:0.7,roughness:0.3}),-0.48,0.95,1.48,H,10).rotation.x=Math.PI/2;
  for(const wx of [0.55,1.25]){const wm=new THREE.Mesh(new THREE.PlaneGeometry(0.55,0.75),
    lit?new THREE.MeshBasicMaterial({color:new THREE.Color('#ffc978').multiplyScalar(1.9)}):M({color:'#10141e',roughness:0.25}));
    wm.position.set(wx,1.35,1.42);H.add(wm);
    box(0.63,0.05,0.04,M({color:'#33241a'}),wx,1.75,1.44,H);box(0.63,0.05,0.04,M({color:'#33241a'}),wx,0.95,1.44,H);
    box(0.04,0.8,0.04,M({color:'#33241a'}),wx,1.35,1.44,H)}
  if(lit)glow('#ffbe6e',2.0,0.32,H,0.9,1.35,1.7);
  if(label){const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.7,0.34),M({map:sign(label,{w:640,h:128,bg:'#2c2118',fg:'#f2e3c2',font:'bold 62px Georgia',border:'#8a6a44'})}));
    sg.position.set(0,2.18,1.45);H.add(sg)}
  return H;
}
function pohonK(G,x,z,s=1){
  const T=new THREE.Group();T.position.set(x,0,z);T.scale.setScalar(s);G.add(T);
  const trunk=cyl(0.07,0.12,2.6,M({color:'#3a2c20',roughness:1}),0,1.3,0,T,7);trunk.rotation.z=0.08;
  const leaf=M({color:'#22402a',roughness:0.95});
  for(let i=0;i<7;i++){const a=i/7*6.283;const l=new THREE.Mesh(new THREE.ConeGeometry(0.34,2.0,6),leaf);
    l.position.set(Math.cos(a)*0.75,3.0,Math.sin(a)*0.75);l.rotation.z=Math.cos(a)*1.15;l.rotation.x=-Math.sin(a)*1.15;l.castShadow=true;T.add(l)}
  return T;
}
function lampuK(G,x,z){
  cyl(0.045,0.06,3.1,M({color:'#2e2a26',metalness:0.4,roughness:0.6}),x,1.55,z,G,10);
  const key=bulb(G,x,3.15,z,{col:'#ffc98a',spot:42,point:3.0,angle:0.85,pen:0.9,dist:11,cord:0.02,target:[0,0.7,0]});
  return key;
}
const KLOOK={expo:1.18,vigK:0.52,vigR:0.42,lift:0.04,liftC:'#10182c',glow:0.9,thr:1.0,aper:2,maxR:0.014,grain:0.012};
function kampung(scene,variant=0){
  const G=kampungBase(scene,101+variant*17);
  const walls=['#7a6a58','#6a5f52','#756552','#5f6258'],roofs=['#5e3428','#4e2e26','#63382a','#52302a'];
  const labels=variant===1?'RUMAH PAK DARTO':variant===2?'RUMAH BU SARI':null;
  // rumah kiri-kanan jalan kampung
  houseK(G,-3.6,-1.6,Math.PI/2.35,walls[variant%4],roofs[variant%4],true,labels);
  houseK(G,3.7,-3.4,-Math.PI/2.3,walls[(variant+1)%4],roofs[(variant+1)%4],variant!==2,null);
  houseK(G,-3.8,-6.5,Math.PI/2.2,walls[(variant+2)%4],roofs[(variant+2)%4],false,null);
  houseK(G,3.8,-8.6,-Math.PI/2.25,walls[(variant+3)%4],roofs[(variant+3)%4],true,null);
  houseK(G,-3.9,-11.5,Math.PI/2.3,walls[(variant+1)%4],roofs[variant%4],true,null);
  houseK(G,0.5,-16,0.12,walls[variant%4],roofs[(variant+2)%4],false,null);
  pohonK(G,-2.4,-4.6,1.05);pohonK(G,2.5,-6.2,0.9);pohonK(G,-2.6,-9.5,1.2);pohonK(G,2.7,0.8,0.8);
  // pagar bambu
  const bam=M({color:'#6a5a3a',roughness:0.9});
  for(const s of [-1,1]){for(let i=0;i<9;i++)cyl(0.03,0.03,0.85,bam,s*1.85,0.42,1.5-i*1.35,G,6);
    const rail=cyl(0.025,0.025,11,bam,s*1.85,0.72,-3.9,G,6);rail.rotation.x=Math.PI/2}
  if(variant===0){const sg=new THREE.Group();sg.position.set(-1.95,0,-2.6);sg.rotation.y=0.5;G.add(sg);
    box(0.08,1.7,0.08,M({color:'#4a3626'}),0,0.85,0,sg);
    const b=new THREE.Mesh(new THREE.PlaneGeometry(1.65,0.4),M({map:sign('KAMPUNG MELATI',{w:768,h:180,bg:'#24301f',fg:'#eef0d8',font:'bold 84px Georgia',border:'#93a06a'})}));
    b.position.set(0.4,1.55,0.03);sg.add(b)}
  const key=lampuK(G,1.75,-0.9);
  return {name:'kampung'+variant,group:G,key:key.spot,practicals:[{pos:[1.75,3.15,-0.9],col:'#ffc98a',i:42}],
    amb:{sky:'#5a6f9e',gnd:'#1c2418',i:0.9},look:KLOOK,bounds:{r:5,ymax:4,az:45}};
}
function pintu(scene){
  const G=kampungBase(scene,207);
  // fasad rumah dekat: dinding, pintu besar, jendela, teras
  const wt=plaster('#6f6050',[3,1],'10,8,5');
  box(7.5,3.6,0.35,M({map:wt,roughness:0.95}),0,1.8,-1.75,G);
  const rt=planks('#5e3428','#241210',10,false,[4,1]);
  const roof=box(8.0,0.1,2.2,M({map:rt,roughness:0.9}),0,3.95,-1.5,G);roof.rotation.x=0.5;
  box(7.5,0.14,2.6,M({map:planks('#55402e','#2a1a10',8)}),0,0.07,-0.55,G); // lantai teras
  for(const px of [-2.6,2.6])box(0.11,2.9,0.11,M({color:'#4a3424'}),px,1.45,0.55,G);
  const pr=box(7.6,0.08,2.0,M({map:rt,roughness:0.9}),0,2.98,0.1,G);pr.rotation.x=0.3;
  // pintu kayu besar di kanan-tengah
  const door=box(1.15,2.35,0.09,M({map:planks('#4e3220','#201106',5,true)}),0.85,1.22,-1.53,G);
  box(1.3,0.1,0.12,M({color:'#33241a'}),0.85,2.45,-1.52,G);
  cyl(0.05,0.05,0.07,M({color:'#c9a24a',metalness:0.7,roughness:0.3}),0.42,1.2,-1.46,G,12).rotation.x=Math.PI/2;
  // celah cahaya di bawah pintu
  const slit=new THREE.Mesh(new THREE.PlaneGeometry(1.1,0.045),new THREE.MeshBasicMaterial({color:new THREE.Color('#ffd9a0').multiplyScalar(2.2)}));
  slit.position.set(0.85,0.17,-1.47);G.add(slit);glow('#ffc978',1.3,0.4,G,0.85,0.3,-1.3);
  // jendela menyala kiri + gorden
  const wm=new THREE.Mesh(new THREE.PlaneGeometry(1.05,1.25),new THREE.MeshBasicMaterial({color:new THREE.Color('#ffc978').multiplyScalar(1.8)}));
  wm.position.set(-1.55,1.75,-1.55);G.add(wm);glow('#ffbe6e',2.6,0.35,G,-1.55,1.75,-1.2);
  box(1.17,0.07,0.06,M({color:'#33241a'}),-1.55,2.42,-1.53,G);box(1.17,0.07,0.06,M({color:'#33241a'}),-1.55,1.08,-1.53,G);
  box(0.05,1.3,0.05,M({color:'#33241a'}),-1.55,1.75,-1.53,G);
  pohonK(G,3.1,-2.6,0.95);pohonK(G,-3.3,-3.2,1.1);
  const key=bulb(G,0.2,2.75,-0.4,{col:'#ffc98a',spot:40,point:3.0,angle:0.9,pen:0.9,dist:10,cord:0.35,target:[0,0.7,0]});
  return {name:'pintu',group:G,key:key.spot,practicals:[{pos:[0.2,2.75,-0.4],col:'#ffc98a',i:40}],
    amb:{sky:'#5a6f9e',gnd:'#1c2418',i:0.9},look:KLOOK,bounds:{r:4,ymax:3.5,az:40}};
}
function makam(scene){
  const G=kampungBase(scene,307,'#10182a');
  const stone=M({color:'#8b8f94',roughness:0.95}),stone2=M({color:'#6f7378',roughness:0.95});
  const grave=(x,z,ry,s=1)=>{const gr=new THREE.Group();gr.position.set(x,0,z);gr.rotation.y=ry;gr.scale.setScalar(s);G.add(gr);
    box(0.62,0.16,1.25,M({color:'#3d4a38',roughness:1}),0,0.08,0,gr);
    box(0.34,0.62,0.09,stone,0,0.42,-0.52,gr);
    const top=cyl(0.17,0.17,0.09,stone,0,0.73,-0.52,gr,16);top.rotation.x=Math.PI/2;
    box(0.26,0.4,0.08,stone2,0,0.3,0.55,gr)};
  grave(-1.7,-1.8,0.25);grave(1.8,-2.6,-0.2);grave(-2.3,-4.4,0.1,1.15);grave(2.4,-5.4,-0.3,1.1);
  grave(-1.4,-7.2,0.35,1.25);grave(1.6,-8.6,-0.15,1.3);grave(0.2,-11,0.05,1.45);
  // pohon kamboja besar
  const T=new THREE.Group();T.position.set(-2.7,0,-3.4);G.add(T);
  const tr=cyl(0.14,0.24,2.4,M({color:'#3c322a',roughness:1}),0,1.2,0,T,8);tr.rotation.z=0.12;
  for(let i=0;i<6;i++){const a=i/6*6.283;const br=cyl(0.045,0.08,1.7,M({color:'#3c322a',roughness:1}),Math.cos(a)*0.65,2.9,Math.sin(a)*0.65,T,7);
    br.rotation.z=Math.cos(a)*0.85;br.rotation.x=-Math.sin(a)*0.85;
    const lv=new THREE.Mesh(new THREE.SphereGeometry(0.55,10,8),M({color:'#24402c',roughness:1}));
    lv.position.set(Math.cos(a)*1.25,3.55,Math.sin(a)*1.25);lv.scale.y=0.62;lv.castShadow=true;T.add(lv)}
  houseK(G,4.4,-9.5,-Math.PI/2.3,'#6a5f52','#4e2e26',true,null);
  houseK(G,-4.5,-10.5,Math.PI/2.3,'#756552','#63382a',false,null);
  const key=lampuK(G,1.85,-1.1);
  return {name:'makam',group:G,key:key.spot,practicals:[{pos:[1.85,3.15,-1.1],col:'#ffc98a',i:42}],
    amb:{sky:'#5a6f9e',gnd:'#16201a',i:0.9},look:{...KLOOK,expo:1.1},bounds:{r:5,ymax:4,az:45}};
}
SETS.jalan=(s)=>kampung(s,0);SETS.rumah1=(s)=>kampung(s,1);SETS.rumah2=(s)=>kampung(s,2);
SETS.pintu=pintu;SETS.makam=makam;
