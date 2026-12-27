# packar en figur: förenklar delarna och lagrar kompakt (int16-läge, int8-normal, uint8-färg, uint16-index)
import sys,json,numpy as np,fast_simplification as fs
from scipy.spatial import cKDTree
n,mal,ut=sys.argv[1],int(sys.argv[2]),sys.argv[3]
m=json.load(open(f'fig/{n}.json'));b=open(f'fig/{n}.bin','rb').read();tot=sum(d['nt'] for d in m['delar'])
buf=b'';delar=[];T=0
for d in m['delar']:
    nv,nt,o=d['nv'],d['nt'],d['off'];P,N,C=[np.frombuffer(b,np.float32,nv*3,o+i*nv*12).reshape(-1,3) for i in range(3)];I=np.frombuffer(b,np.uint32,nt*3,o+3*nv*12).reshape(-1,3)
    k=min(1,mal/tot*(1.5 if d['namn'] in('hud','tander') else 1))
    if k<.97:
        v,t=fs.simplify(P.copy(),I.astype(np.int32),1-k,agg=4);_,j=cKDTree(P).query(v);P,N,C,I=v,N[j],C[j],t
    # skarpa kanter i slingorna: räkna inte om normaler, de ärvs från originalet
    if len(P)>65535: raise SystemExit('for stor del '+d['namn'])
    r=float(np.abs(P).max())*1.0001;pp=np.c_[np.round(P/r*32767),np.zeros(len(P))].astype(np.int16);nn=np.c_[np.round(N*127),np.zeros(len(P))].astype(np.int8);cc=np.c_[np.round(np.clip(C,0,1)**(1/2.2)*255),np.full(len(P),255)].astype(np.uint8);ii=I.astype(np.uint16).tobytes()
    if len(ii)%4: ii+=b'\0\0'
    delar.append(dict(namn=d['namn'],mat=d['mat'],off=len(buf),nv=len(P),nt=len(I),r=r));buf+=pp.tobytes()+nn.tobytes()+cc.tobytes()+ii;T+=len(I)
m['delar']=delar;open(f'{ut}/{n}.bin','wb').write(buf);json.dump(m,open(f'{ut}/{n}.json','w'),separators=(',',':'));print(n,tot,'->',T,len(buf)//1024,'kB')
