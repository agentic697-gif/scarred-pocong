# Measure a still exactly like the reference study did (270x480, Lab), and compare with the set's targets.
# usage: python3 check_look.py <set> img1.jpg [img2.jpg ...]
import sys,json,numpy as np
from PIL import Image
T={'room':dict(L=24.9,Lp5=3.3,Lp95=73.8,vig=0.38,b=6.3,sharp=7.7,pool=0.15),'street':dict(L=40.9,Lp5=10.0,Lp95=88.2,vig=0.61,b=16.3,sharp=6.4,pool=0.30),'alley':dict(L=30.2,Lp5=6.4,Lp95=81.0,vig=0.52,b=-10.1,sharp=3.2,pool=0.40)}
def lab(im):
    c=im/255.0;c=np.where(c>0.04045,((c+0.055)/1.055)**2.4,c/12.92)
    X=c@np.array([0.4124,0.3576,0.1805]);Y=c@np.array([0.2126,0.7152,0.0722]);Z=c@np.array([0.0193,0.1192,0.9505])
    f=lambda t:np.where(t>0.008856,np.cbrt(t),7.787*t+16/116);fx,fy,fz=f(X/0.9505),f(Y),f(Z/1.089)
    return 116*fy-16,500*(fx-fy),200*(fy-fz)
def measure(fn):
    im=np.asarray(Image.open(fn).convert('RGB').resize((270,480),Image.BILINEAR)).astype(np.float32);H,W,_=im.shape
    l,a,b=lab(im);yy,xx=np.mgrid[0:H,0:W];r=np.hypot((xx-W/2)/(W/2),(yy-H/2)/(H/2))
    g=im@np.array([0.299,0.587,0.114]);lp=np.abs(4*g[1:-1,1:-1]-g[:-2,1:-1]-g[2:,1:-1]-g[1:-1,:-2]-g[1:-1,2:])
    cen=lp[int(0.3*H):int(0.6*H),int(0.3*W):int(0.7*W)].mean();bg=lp[:int(0.2*H)].mean()
    valid=l<95;thr=np.percentile(l[valid],90);ys,xs=np.nonzero(valid&(l>=thr));cy,cx=ys.mean()/H,xs.mean()/W
    d=np.hypot((xx/W-cx)*W/H,(yy/H-cy));prof=[np.median(l[(d>=q)&(d<q+0.05)]) if ((d>=q)&(d<q+0.05)).sum()>50 else np.nan for q in np.arange(0,0.8,0.05)]
    pool=next((i*0.05 for i,p in enumerate(prof) if p<prof[0]*0.5),0.8)
    return dict(L=l.mean(),Lp5=np.percentile(l,5),Lp95=np.percentile(l,95),vig=l[r>0.95].mean()/max(l[r<0.35].mean(),1e-3),b=b.mean(),sharp=cen/max(bg,1e-3),pool=pool)
if __name__=='__main__':
    s=sys.argv[1];M=[measure(f) for f in sys.argv[2:]];t=T[s]
    print(f'{"metric":8}{"ours":>8}{"theirs":>8}')
    for k in t:print(f'{k:8}{np.median([m[k] for m in M]):8.2f}{t[k]:8.2f}')
