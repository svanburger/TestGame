# Ritar skrivbordsbilderna: python3 bakgrund.py  (kräver numpy, Pillow och typsnittet Inter)
#  bakgrund-dag.webp    företagets märke: tre staplar, men fyra skuggor. Den längsta skuggan har ingen stapel.
#  bakgrund-dag-2/1/0   samma bild med färre staplar. Skuggorna står kvar. Spelet byter bild medan veckorna går.
#  bakgrund-tom.webp    utan märke, bakom inloggningen och dagens namn
#  ../dela/kort/corp.jpg  utsnitt till startsidan, ../dela/corp.jpg till delade länkar
#  bakgrund-kvall.webp  samma tomma bild när det är mörkt ute
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
W,H=2560,1600
def hexa(c): return np.array([int(c[i:i+2],16) for i in (1,3,5)])/255.
def grad(t,st):
    t=np.clip(t,0,1);xs=[s[0] for s in st];cs=np.array([hexa(s[1])**2.2 for s in st])
    return np.stack([np.interp(t,xs,cs[:,i]) for i in range(3)],-1)
y,x=np.mgrid[0:H,0:W].astype(np.float32);u=x/W;v=y/H
def S(a,b,t): t=np.clip((t-a)/(b-a),0,1);return t*t*(3-2*t)
def spara(im,namn):
  Image.fromarray((np.clip(im,0,1)*255).astype('uint8')).resize((1920,1200),Image.LANCZOS).save(namn,quality=88,method=6)
  print(namn,os.path.getsize(namn))
B,P,HS,K,SH=13,16,[14,28,42,56],.6,.62   # märket: stapelbredd, delning, höjder, skuggans längd och lutning (samma som i marke.svg)
SLOGAN='Välkommen vidare.'
E=3.15*W/1920; CX=.585                 # märkets skala och mitt
X0=CX*W-(3*P+B-HS[3]*K*SH)*E/2         # första stapelns vänsterkant
LAG=[[(0,'#8e9aa3'),(.5,'#72808b'),(1,'#5b6975')],
     [(0,'#7f8c96'),(.45,'#606f7b'),(1,'#495763')],
     [(0,'#929496'),(.35,'#6d7278'),(1,'#4b545d')],
     [(0,'#7b838b'),(.4,'#59636d'),(1,'#3c4650')],
     [(0,'#525e69'),(.5,'#39444f'),(1,'#252e37')]]
def beskar(im,namn,w,h,bredd,mitt=.645):   # utsnitt runt märket, till startsidans kort
  b=round(bredd*W); hh=round(b*h/w); x0=round(CX*W-b/2); y0=round(mitt*H-hh/2)
  Image.fromarray((np.clip(im,0,1)*255).astype('uint8')).crop((x0,y0,x0+b,y0+hh)).resize((w,h),Image.LANCZOS).save(namn,quality=88,optimize=True,progressive=True)
def dag(namn,staplar,marke=True,delning=False):
  im=grad(v*.75+u*.25,[(0,'#939da5'),(.6,'#a7afb4'),(1,'#b5b9b8')])
  px=x+.5; n=len(LAG)
  for i,st in enumerate(LAG):
      p=i/(n-1)
      kant=.30+.62*p+.20*np.sin(2.1*u*np.pi*.72+.5+p*1.7)*(1-.35*p)+.07*np.sin(5.3*u+p*4.2)-.16*(u-.5)
      d=v-kant
      if i==3:                           # staplarna, före vågen så att kammen skymmer foten
          for j,h in enumerate(HS[:staplar]):
              a=X0+j*P*E; b=a+B*E; fot=kant[0,int((a+b)/2)]*H; topp=fot-h*E
              m=np.clip(px-a,0,1)*np.clip(b-px,0,1)*np.clip(y+.5-topp,0,1)*(d<.01)
              t=(y-topp)/(HS[2]*E)
              f=grad(t,[(0,'#ccd2d5'),(.45,'#afb7bc'),(1,'#7f8991')])
              f*=(1+.10*(px-a)/(B*E))[...,None]
              f+=(1-f)*(.45*np.exp(-np.clip(y-topp,0,None)/3)+.30*np.exp(-np.clip(b-px,0,None)/3))[...,None]   # ljuset kommer bakifrån höger
              f*=(1-.30*np.exp(-np.clip(fot-y,0,None)/(5*E)))[...,None]      # mörknar mot marken
              im=im*(1-m[...,None])+f*m[...,None]
      sk=np.exp(-np.clip(-d,0,1)/.055)*(d<0)*(.16 if i==3 else .30)
      im*=(1-sk)[...,None]
      t=d/.52+.18*np.sin(3.0*u+p*3); f=grad(t,st)
      veck=.5+.5*np.sin(d*17-u*3.2+p*2.2); f*=(1+.10*(veck-.5)*np.exp(-np.clip(d,0,1)*3))[...,None]
      k=np.exp(-np.clip(d,0,1)/.020)*.20*(.35+.65*np.sin(np.pi*np.clip(u*1.05-.02,0,1)))
      f=f+(1-f)*k[...,None]
      if i==3 and marke:                 # skuggorna följer vågens yta, mjukare ju längre bort
          dy=d*H; s=np.zeros((H,W),np.float32)
          for j,h in enumerate(HS):
              l=h*K*E; a=X0+j*P*E-dy*SH; r=np.clip(dy/(HS[3]*K*E),0,1); w=1.2+r*7
              q=S(-w,w,px-a)*S(-w,w,a+B*E-px)*S(-w,w,l-dy)*(dy>-4)
              s=np.maximum(s,q*(1-.45*r))
          f*=1-s[...,None]*np.array([.70,.66,.61])
      a=S(-.0008,.0008,d)[...,None]; im=im*(1-a)+f*a
  im=np.clip(im,0,1)**(1/2.2)
  # ordbild och slogan, tryckta i vågens egen ljusa ton
  lager=Image.new('L',(W,H),0); D=ImageDraw.Draw(lager); I='/usr/share/fonts/opentype/inter/'
  def text(t,yy,st,fet,styrka,sp):
      F=ImageFont.truetype(I+fet,round(st*W/1920)); sp*=F.size; b=sum(F.getlength(c)+sp for c in t)-sp; xx=CX*W-b/2
      for c in t: D.text((xx,yy*W/1920),c,font=F,fill=styrka,anchor='ls'); xx+=F.getlength(c)+sp
  if marke: text('Corporate Accounts',904,44 if delning else 40,'InterDisplay-SemiBold.otf',255 if delning else 215,-.008)
  if delning:
    for i,rad in enumerate(('Din föregångare har gått vidare.','Välkommen till familjen, superstjärna.')): text(rad,944+i*31,23,'Inter-Medium.otf',235,.004)
  elif marke: text(SLOGAN,946,26,'Inter-Medium.otf',205,.008)
  a=np.asarray(lager).astype(np.float32)[...,None]/255; im=im*(1-a)+np.array([.97,.98,.99] if delning else [.86,.885,.90])*a
  im+=(np.random.default_rng(1).random((H,W,1))-.5)*.008
  if namn: spara(im,namn)
  return im
im=dag('bakgrund-dag.webp',3); beskar(im,'../dela/kort/corp.jpg',800,450,.42)
beskar(dag(None,3,delning=True),'../dela/corp.jpg',1200,630,.475,.655)
for n in (2,1,0): dag(f'bakgrund-dag-{n}.webp',n)
im=dag('bakgrund-tom.webp',0,False)
spara(im*np.array([.34,.38,.45]),'bakgrund-kvall.webp')
