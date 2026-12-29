# Ritar skrivbordsbilderna: python3 bakgrund.py dag | kvall (skriver dag.webp / kvall.webp i mappen man står i)
import numpy as np, sys
from PIL import Image
W,H=2560,1600
def hexa(c): return np.array([int(c[i:i+2],16) for i in (1,3,5)])/255.
def grad(t,st):
    t=np.clip(t,0,1);xs=[s[0] for s in st];cs=np.array([hexa(s[1])**2.2 for s in st])
    return np.stack([np.interp(t,xs,cs[:,i]) for i in range(3)],-1)
y,x=np.mgrid[0:H,0:W].astype(np.float32);u=x/W;v=y/H
def S(a,b,t): t=np.clip((t-a)/(b-a),0,1);return t*t*(3-2*t)
def rita(namn,bak,lager,skugga,glans):
    im=grad(v*.75+u*.25,bak)
    n=len(lager)
    for i,(st) in enumerate(lager):
        p=i/(n-1)
        kant=.30+.62*p+.20*np.sin(2.1*u*np.pi*.72+.5+p*1.7)*(1-.35*p)+.07*np.sin(5.3*u+p*4.2)-.16*(u-.5)
        d=v-kant                                # avstånd under vågens krön
        # skugga på det som ligger bakom
        sk=np.exp(-np.clip(-d,0,1)/.055)*(d<0)*skugga
        im*= (1-sk)[...,None]
        t=d/(.52)+.18*np.sin(3.0*u+p*3)          # färgen följer vågens fall
        f=grad(t,st)
        veck=.5+.5*np.sin(d*17-u*3.2+p*2.2); f*= (1+.10*(veck-.5)*np.exp(-np.clip(d,0,1)*3))[...,None]
        k=np.exp(-np.clip(d,0,1)/.020)*glans*(.35+.65*np.sin(np.pi*np.clip(u*1.05-.02,0,1)))
        f=f+(1-f)*k[...,None]
        a=S(-.0008,.0008,d)[...,None]
        im=im*(1-a)+f*a
    im=np.clip(im,0,1)**(1/2.2)
    im+=(np.random.default_rng(1).random((H,W,1))-.5)*.008
    Image.fromarray((np.clip(im,0,1)*255).astype('uint8')).resize((1920,1200),Image.LANCZOS).save(namn,quality=86,method=6)
if sys.argv[1]=='dag':
  rita('dag.webp',[(0,'#8fc4ea'),(.6,'#cfe3f2'),(1,'#f7e4d8')],[
   [(0,'#7fb8ee'),(.5,'#4a86dc'),(1,'#2f5fc0')],
   [(0,'#7fd0dc'),(.45,'#3a9dc4'),(1,'#2464ad')],
   [(0,'#f7b7a0'),(.4,'#e5809a'),(1,'#8a5bc0')],
   [(0,'#ffc98a'),(.4,'#f58b6c'),(1,'#c4508a')],
   [(0,'#5a7fd8'),(.5,'#31479f'),(1,'#1b2a66')]],.30,.42)
else:
  rita('kvall.webp',[(0,'#0b1230'),(.6,'#1a2352'),(1,'#3a2c63')],[
   [(0,'#2a3f86'),(.5,'#1a2a63'),(1,'#101a44')],
   [(0,'#23607c'),(.45,'#173f68'),(1,'#0f2450')],
   [(0,'#8a4a78'),(.4,'#5c3274'),(1,'#2c1f56')],
   [(0,'#c4705c'),(.4,'#87406a'),(1,'#3c2358')],
   [(0,'#253576'),(.5,'#141d4c'),(1,'#0a1030')]],.42,.24)
