# Bed + sfx Pocong Keliling, synthesized (numpy). Writes $WORK/audio/bed.wav + sfx.wav
import os
import numpy as np, json, wave
SR=44100;END=49.0;N=int(END*SR)+SR
rng=np.random.default_rng(13)
def env(n,a,d):e=np.ones(n);ka=max(1,int(a*SR));e[:ka]=np.linspace(0,1,ka);e*=np.exp(-np.arange(n)/(d*SR));return e
def tone(f,dur,a=0.005,d=0.3,harm=(1,0.5,0.25)):n=int(dur*SR);t=np.arange(n)/SR;return sum(h*np.sin(2*np.pi*f*(i+1)*t) for i,h in enumerate(harm))*env(n,a,d)
def put(buf,x,t,g=1.0):i=int(t*SR);j=min(len(buf),i+len(x));buf[i:j]+=x[:j-i]*g
def noise(n):return rng.standard_normal(n)
def lpf(x,k):
    c=np.cumsum(np.r_[0,x]);return (c[k:]-c[:-k])/k
# ---- bed: drone minor gelap + petikan sparse ala gamelan pelan ----
bed=np.zeros(N);tt=np.arange(N)/SR
for f,g in ((73.4,0.16),(110.0,0.10),(146.8,0.07),(174.6,0.045)):
    bed+=np.sin(2*np.pi*f*tt+np.sin(2*np.pi*0.07*tt)*1.5)*g
# detune shimmer
bed+=np.sin(2*np.pi*220.7*tt)*0.02+np.sin(2*np.pi*293.0*tt)*0.012
notes=[293.7,349.2,440.0,523.3,440.0,349.2,311.1,293.7,261.6,349.2,440.0,587.3]
t=1.2;i=0
while t<END-2:
    put(bed,tone(notes[i%len(notes)],1.6,0.004,0.55,(1,0.45,0.18,0.06)),t,0.10)
    put(bed,tone(notes[i%len(notes)]/2,2.0,0.01,0.7,(1,0.3)),t+0.02,0.07)
    t+=2.35+(i%3)*0.45;i+=1
g=np.ones(N)
def ramp(t0,t1,v0,v1):i0,i1=int(t0*SR),int(t1*SR);g[i0:i1]=np.linspace(v0,v1,i1-i0)
ramp(38.6,39.3,1,0.25);g[int(39.3*SR):int(43.6*SR)]=0.25;ramp(43.6,44.6,0.25,0.8)
ramp(47.8,49.0,0.8,0);g[int(49.0*SR):]=0
bed*=g
# ---- sfx ----
sfx=np.zeros(N)
def whoosh(t,dur=0.35,g=0.2):
    n=int(dur*SR);x=noise(n);x=lpf(np.r_[x,np.zeros(40)],40)[:n]*np.sin(np.linspace(0,np.pi,n))**2;put(sfx,x,t-dur*0.6,g)
F=json.load(open(os.environ.get('WORK','/tmp/ag')+'/shots.json'))
for s in F[1:]:
    whoosh(s['t0'],0.5 if s['trans']=='long' else 0.32,0.16 if s['trans']=='cut' else 0.10)
def thud(t,g=0.4):
    n=int(0.28*SR);x=np.arange(n)/SR;put(sfx,np.sin(2*np.pi*(82-34*x/0.28)*x)*env(n,0.002,0.07),t,g)
def hop_seq(t0,t1,g=0.30):
    t=t0
    while t<t1:thud(t,g);t+=1/1.7
def crickets(t0,t1,g=0.045):
    t=t0
    while t<t1:
        for k in range(3):
            n=int(0.045*SR);x=np.arange(n)/SR
            put(sfx,np.sin(2*np.pi*4300*x)*env(n,0.004,0.012),t+k*0.07,g)
        t+=0.55+rng.random()*0.7
def owl(t,g=0.14):
    for dt,f in ((0,392),(0.42,349)):
        n=int(0.34*SR);x=np.arange(n)/SR
        put(sfx,np.sin(2*np.pi*(f+np.sin(2*np.pi*9*x)*14)*x)*np.hanning(n),t+dt,g)
def wind(t0,t1,g=0.07):
    n=int((t1-t0)*SR);x=lpf(np.r_[noise(n),np.zeros(400)],400)[:n];x/=np.abs(x).max()+1e-9
    put(sfx,x*np.hanning(n),t0,g)
def paper(t,dur=0.7,g=0.22):
    n=int(dur*SR);x=noise(n);x=x-lpf(np.r_[x,np.zeros(10)],10)[:n]
    put(sfx,x*np.hanning(n),t,g)
def knock(t,g=0.5):
    for dt in (0,0.28,0.56):thud(t+dt,g)
def lock(t,g=0.3):
    put(sfx,tone(1900,0.09,0.001,0.02,(1,0.4)),t,g);thud(t+0.09,0.35)
def sting(t,g=0.4):
    for k,f in enumerate((146.8,174.6,220.0,311.1)):
        put(sfx,tone(f,2.4,0.008,0.8,(1,0.5,0.3)),t+k*0.04,g*0.55)
def bell(t,g=0.25):
    put(sfx,tone(1174.7,2.2,0.002,0.7,(1,0.55,0.25)),t,g)
    put(sfx,tone(1568,1.8,0.002,0.55,(1,0.4)),t+0.35,g*0.7)
crickets(0,49.0,0.04);wind(0,20,0.05);wind(20,40,0.065);wind(40,49,0.05)
owl(3.2);owl(24.6,0.11);owl(45.4,0.13)
hop_seq(0.15,14.7,0.26)          # pocong keliling
paper(9.75,0.8,0.25);paper(11.3,0.6,0.18)
knock(15.0,0.45);paper(16.2,0.7,0.22);sting(18.0,0.30)
knock(19.85,0.45);paper(20.9,0.7,0.22);sting(22.0,0.30)
lock(24.1,0.32);lock(25.2,0.26)
hop_seq(26.4,29.5,0.20);paper(26.7,1.1,0.30)   # amplop terselip bawah pintu
sting(29.85,0.34)
hop_seq(33.5,36.7,0.24);paper(35.0,0.8,0.24);paper(37.1,0.9,0.20)
sting(39.15,0.5);bell(41.6,0.22)               # twist: DARMA
hop_seq(46.3,48.6,0.20);bell(47.9,0.18)
def wr(fn,x):x=np.clip(x,-1,1);w=wave.open(fn,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes());w.close()
wr(os.environ.get('WORK','/tmp/ag')+'/audio/bed.wav',bed*0.85);wr(os.environ.get('WORK','/tmp/ag')+'/audio/sfx.wav',sfx)
print('ok',np.abs(bed).max(),np.abs(sfx).max())
