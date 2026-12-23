// The house look, matched by measurement to the 3 reference Shorts (see ../reference-study/match_rules.json).
// Low-key frame (Lab L about 25-41), one warm practical light making a pool on the character, edges at about
// 0.4-0.6 of the centre brightness, glowing bulbs, shallow focus (centre 3-8x sharper than the background) and lifted blacks.
import * as THREE from './three.module.js';

// Per-set targets, straight from the measurements (median over every 0.2 s still).
export const TARGETS={
  room:  {ref:"Idea Zone",  L:24.9,Lp5:3.3, Lp95:73.8,vig:0.38,warm:0.28,b:6.3,  pool:0.15,sharp:7.7,bloomR:0.0125},
  street:{ref:"Outlaw",     L:40.9,Lp5:10.0,Lp95:88.2,vig:0.61,warm:0.51,b:16.3, pool:0.30,sharp:6.4,bloomR:0.006},
  alley: {ref:"Gambling",   L:30.2,Lp5:6.4, Lp95:81.0,vig:0.52,warm:0.16,b:-10.1,pool:0.40,sharp:3.2,bloomR:0.0375}
};

const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const BRIGHT=`uniform sampler2D tC;uniform float thr;varying vec2 vUv;void main(){vec3 c=texture2D(tC,vUv).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(thr,thr+0.25,l),1.);}`;
const BLUR=`uniform sampler2D tC;uniform vec2 dir;varying vec2 vUv;void main(){vec3 s=texture2D(tC,vUv).rgb*0.227;
 s+=(texture2D(tC,vUv+dir*1.385).rgb+texture2D(tC,vUv-dir*1.385).rgb)*0.316;s+=(texture2D(tC,vUv+dir*3.231).rgb+texture2D(tC,vUv-dir*3.231).rgb)*0.07;gl_FragColor=vec4(s,1.);}`;
// final: depth-of-field (16-tap disc, circle of confusion from depth), glow, vignette, black lift, grain
const FINAL=`uniform sampler2D tC,tD,tG;uniform float expo,near,far,focus,aper,maxR,glow,vigK,vigR,lift,grain,seed,aspect;uniform vec3 liftC;varying vec2 vUv;
float lin(float d){float z=d*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
float coc(vec2 uv){float z=lin(texture2D(tD,uv).x);return clamp(abs(1./focus-1./z)*aper,0.,1.);}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+seed)*43758.5453);}
void main(){float c0=coc(vUv);vec3 acc=texture2D(tC,vUv).rgb;float wsum=1.;
 for(int i=0;i<16;i++){float a=float(i)*2.39996;float r=sqrt((float(i)+0.5)/16.);vec2 o=vec2(cos(a),sin(a)*aspect)*r*maxR;
  vec2 uv=vUv+o*max(c0,0.);float ci=coc(uv);float w=smoothstep(0.,1.,ci*1.2+0.05)*step(r*c0,ci+0.15);acc+=texture2D(tC,uv).rgb*w;wsum+=w;}
 vec3 col=(acc/wsum+texture2D(tG,vUv).rgb*glow)*expo;
 col=clamp((col*(2.51*col+0.03))/(col*(2.43*col+0.59)+0.14),0.,1.);   // ACES (Narkowicz fit)
 col=pow(col,vec3(1./2.2));
 vec2 q=(vUv-0.5)*vec2(1.,1./aspect)*2.;float rr=length(vec2(q.x,q.y*aspect));
 col*=mix(1.,vigK,smoothstep(vigR,1.45,rr));
 col=col*(1.-lift)+liftC*lift;
 col+=(h(vUv*1000.)-0.5)*grain;
 gl_FragColor=vec4(col,1.);}`;

export function makeLook(R,W,H,o={}){
  const mk=(w,h,depth)=>{const t=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType});if(depth){t.depthTexture=new THREE.DepthTexture(w,h);t.depthTexture.type=THREE.UnsignedIntType}return t};
  const rtS=mk(W,H,true),rtA=mk(W>>2,H>>2),rtB=mk(W>>2,H>>2);
  const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));const qs=new THREE.Scene();qs.add(quad);const qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  const sh=(fs,u)=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
  const mB=sh(BRIGHT,{tC:{value:null},thr:{value:0.85}}),mBl=sh(BLUR,{tC:{value:null},dir:{value:new THREE.Vector2()}});
  const U={expo:{value:1},tC:{value:rtS.texture},tD:{value:rtS.depthTexture},tG:{value:rtA.texture},near:{value:0.05},far:{value:200},focus:{value:3},aper:{value:1.2},maxR:{value:0.012},
    glow:{value:0.9},vigK:{value:0.45},vigR:{value:0.35},lift:{value:0.03},liftC:{value:new THREE.Color('#2a1c18')},grain:{value:0.018},seed:{value:0},aspect:{value:W/H}};
  const mF=sh(FINAL,U);
  const pass=(m,tgt)=>{quad.material=m;R.setRenderTarget(tgt);R.render(qs,qc)};
  const look={U,set(p){for(const k in p){if(k==='liftC')U.liftC.value.set(p[k]);else if(k==='thr')mB.uniforms.thr.value=p[k];else if(U[k])U[k].value=p[k]}},
    render(scene,cam,frame=0){U.near.value=cam.near;U.far.value=cam.far;U.seed.value=frame%97;
      R.setRenderTarget(rtS);R.render(scene,cam);
      mB.uniforms.tC.value=rtS.texture;pass(mB,rtA);
      for(let i=0;i<3;i++){mBl.uniforms.tC.value=rtA.texture;mBl.uniforms.dir.value.set((1+i)/(W>>2),0);pass(mBl,rtB);
        mBl.uniforms.tC.value=rtB.texture;mBl.uniforms.dir.value.set(0,(1+i)/(H>>2));pass(mBl,rtA)}
      pass(mF,null)}};
  look.set(o);return look;
}

// Renderer settings shared by every set: filmic tone mapping, soft shadows, sRGB out.
export function makeRenderer(W,H){
  const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  R.setSize(W,H);R.setPixelRatio(1);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  R.toneMapping=THREE.ACESFilmicToneMapping;R.outputColorSpace=THREE.SRGBColorSpace;return R;
}
