# Skulpterar figurer med avståndsfält (mjukt sammansmälta former) -> trianglar per material
import numpy as np, json, sys, struct
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates
import fast_simplification as fs
A=np.array
def L(v): return np.sqrt((v*v).sum(0))
def ell(P,c,r,ry=0,rz=0,rx=0):
    q=P-A(c,dtype=np.float32)[:,None,None,None]
    for ang,(i,j) in((ry,(0,2)),(rz,(0,1)),(rx,(1,2))):
        if ang: a,b=q[i]*np.cos(ang)-q[j]*np.sin(ang),q[i]*np.sin(ang)+q[j]*np.cos(ang);q=q.copy();q[i],q[j]=a,b
    r=A(r,dtype=np.float32)[:,None,None,None];k0=L(q/r);k1=L(q/(r*r));return k0*(k0-1)/np.maximum(k1,1e-5)
def cap(P,a,b,r1,r2=None):
    r2=r1 if r2 is None else r2;a=A(a,dtype=np.float32);b=A(b,dtype=np.float32);d=b-a
    q=P-a[:,None,None,None];h=np.clip(np.tensordot(d,q,1)/d.dot(d),0,1);return L(q-d[:,None,None,None]*h)-(r1+(r2-r1)*h)
def rbox(P,c,h,r):
    q=np.abs(P-A(c,dtype=np.float32)[:,None,None,None])-(A(h,dtype=np.float32)-r)[:,None,None,None];return L(np.maximum(q,0))+np.minimum(q.max(0),0)-r
def u(a,b,k=.1):
    h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*k*.25
def sub(a,b,k=.05): return -u(-a,b,k)
def inter(a,b,k=.03): return -u(-a,-b,k)
def U(k,*f):
    o=f[0]
    for g in f[1:]:o=u(o,g,k)
    return o
def rutnat(lo,hi,s):
    ax=[np.arange(l,h+s,s,dtype=np.float32) for l,h in zip(lo,hi)];return np.stack(np.meshgrid(*ax,indexing='ij')),A(lo,dtype=np.float32)
delar=[]
def del_(namn,f,lo,s,mat,farg,mal,paint=None):
    if f.min()>0: return
    f=np.pad(f,1,constant_values=1.);v,t,_,_=marching_cubes(f,0)
    n0=len(t)
    if n0>mal: v,t=fs.simplify(v.astype(np.float32),t.astype(np.int32),1-mal/n0)
    g=[map_coordinates(d,v.T,order=1) for d in np.gradient(f)];n=np.stack(g,1);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    p=(v-1)*s+lo;c=np.tile(A(farg,dtype=np.float32),(len(p),1))
    if paint: c=paint(p,c)
    delar.append((namn,mat,p.astype(np.float32),n.astype(np.float32),np.clip(c,0,1).astype(np.float32),t.astype(np.uint32)))
hx=lambda h:((A([h>>16&255,h>>8&255,h&255])/255)**2.2)
def flack(p,c,cen,r,col,st):
    d=np.linalg.norm((p-A(cen))/A(r),axis=1);w=(np.exp(-d*d*1.6)*st)[:,None];return c*(1-w)+hx(col)*w
def stran(namn,f,lo,s,falt,farg,antal,langd,bredd,lyft=.02,seg=7,lock=0,lockf=0,urval=None,fro=1,ljus=.35,fri=.3,ned=-.45,skala=None):
    # hårstrån: startar på ytan, följer kamriktningen `falt`, släpper ytan mot spetsen
    if not delar: return
    _,_,V,N,_,t=[d for d in delar if d[0]==namn][-1];rg=np.random.RandomState(fro)
    a=V[t[:,0]];b=V[t[:,1]]-a;c=V[t[:,2]]-a;ar=np.linalg.norm(np.cross(b,c),axis=1);k=rg.choice(len(t),antal,p=ar/ar.sum());q=rg.rand(antal,2);m=q.sum(1)>1;q[m]=1-q[m]
    p=a[k]+b[k]*q[:,:1]+c[k]*q[:,1:];nn=N[t[k,0]]
    ok=nn[:,1]>ned
    if urval is not None: ok&=urval(p,nn)
    p=p[ok];n=len(p);g=np.gradient(f,s)
    S=lambda F,p:map_coordinates(F,((p-lo)/s).T,order=1,mode='nearest')
    def norm(p):
        x=np.stack([S(gg,p) for gg in g],1);return x/(np.linalg.norm(x,axis=1,keepdims=True)+1e-6)
    # tofsar: strån i samma lilla ruta delar slump, så att de klumpar sig som hår gör
    ruta=(np.floor(p/.11)*[73.,179.,283.]).sum(1).astype(int)%9973;tab=rg.rand(9973,3);kl=tab[ruta]
    Ls=langd*(.65+.5*kl[:,0]+.25*rg.rand(n))*(1 if skala is None else skala(p));lj=1+ljus*(.65*(kl[:,1]-.5)+.7*(rg.rand(n)-.5));fas=kl[:,2]*6.28+rg.rand(n)*1.2;h=lyft*(.2+rg.rand(n)*.9+.5*kl[:,1]);vrid=(rg.rand(n)-.5)*.16+(kl[:,0]-.5)*.22
    P=[];NN=[];TT=[];cur=p.copy();nv=norm(p);d=None
    for i in range(seg+1):
        u=i/seg;P.append(cur.copy());NN.append(nv.copy())
        w=falt(cur,nv);w=w+np.cross(nv,w)*vrid[:,None];w=w-nv*(w*nv).sum(1,keepdims=True)*(1-fri*u);w/=np.linalg.norm(w,axis=1,keepdims=True)+1e-6
        d=w if d is None else d*.45+w*.55;d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-6;TT.append(d.copy())
        cur=np.clip(cur+d*(Ls/seg)[:,None],lo+3*s,lo+(np.array(f.shape)-4)*s);n2=norm(cur);und=n2[:,1]<-.35;n2[und]=nv[und];sd=S(f,cur);tar=h*min(1,.25+u*1.6)
        ww=np.where(und,0,1-max(0,(u-.62))*1.6);cur=cur-n2*((sd-tar)*ww)[:,None];nv=n2
    P=np.array(P);NN=np.array(NN);TT=np.array(TT);U=np.linspace(0,1,seg+1)[:,None]
    sid=np.cross(TT,NN);sid/=np.linalg.norm(sid,axis=2,keepdims=True)+1e-6
    if lock:
        v=U*lockf+fas[None];P=P+sid*(np.cos(v)*lock*np.minimum(1,U*4))[:,:,None]+NN*((np.sin(v)+.9)*lock*np.minimum(1,U*4))[:,:,None]
        TT=np.gradient(P,axis=0);TT/=np.linalg.norm(TT,axis=2,keepdims=True)+1e-6;sid=np.cross(TT,NN);sid/=np.linalg.norm(sid,axis=2,keepdims=True)+1e-6
    wd=bredd*(1-.88*U**2.2)*(.7+.6*rg.rand(n))[None];jit=((rg.rand(n)-.5)*.9)[None,:,None]
    Nn=NN+sid*jit;Nn/=np.linalg.norm(Nn,axis=2,keepdims=True)
    A_=P-sid*wd[:,:,None];B_=P+sid*wd[:,:,None];pos=np.stack([A_,B_],2).transpose(1,0,2,3).reshape(-1,3);no=np.stack([Nn-sid*.45,Nn+sid*.45],2).transpose(1,0,2,3).reshape(-1,3);no/=np.linalg.norm(no,axis=1,keepdims=True)
    ton=(.62+.5*U**.7)*lj[None];col=(np.repeat(ton.T.reshape(-1),2))[:,None]*A(farg)[None]
    M_=2*(seg+1);bas=np.array([[2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2] for i in range(seg)]).reshape(-1);tr=(np.arange(n)[:,None]*M_+bas[None]).reshape(-1,3)
    delar.append((namn+'stra','strahar',pos.astype(np.float32),no.astype(np.float32),np.clip(col,0,1).astype(np.float32),tr.astype(np.uint32)))
def slingor(namn,f,lo,s,falt,farg,avst,langd,bredd,tjock,seg=12,lock=0,lockf=0,slut=None,urval=None,fro=1,start=.0,nytt=None,ned=-.3,ut_=.01,ton=.10):
    # formade slingor: breda, rundade hårslingor som ligger tätt och kammat, som i en skulpterad frisyr
    _,_,V,N,_,t=[d for d in delar if d[0]==namn][-1];rg=np.random.RandomState(fro)
    a=V[t[:,0]];b=V[t[:,1]]-a;c=V[t[:,2]]-a;ar=np.linalg.norm(np.cross(b,c),axis=1);k=rg.choice(len(t),9000,p=ar/ar.sum());q=rg.rand(9000,2);m=q.sum(1)>1;q[m]=1-q[m]
    p=a[k]+b[k]*q[:,:1]+c[k]*q[:,1:];nn=N[t[k,0]];ok=nn[:,1]>ned
    if urval is not None: ok&=urval(p,nn)
    p=p[ok];kv=[]
    for i in range(len(p)):   # jämnt utspridda rötter
        if not kv or ((p[kv]-p[i])**2).sum(1).min()>avst**2: kv.append(i)
    p=p[kv];n=len(p);g=np.gradient(f,s);S=lambda F,p:map_coordinates(F,((p-lo)/s).T,order=1,mode='nearest')
    def norm(p):
        x=np.stack([S(gg,p) for gg in g],1);return x/(np.linalg.norm(x,axis=1,keepdims=True)+1e-6)
    r1,r2,r3=rg.rand(n),rg.rand(n),rg.rand(n);h=ut_*(.3+r1)
    def ga(Ls):
        P=[];NN=[];cur=p.copy();nv=norm(p);d=None;klar=np.full(n,1.);
        for i in range(seg+1):
            u=i/seg;P.append(cur.copy());NN.append(nv.copy());w=falt(cur,nv);w=w-nv*(w*nv).sum(1,keepdims=True);w/=np.linalg.norm(w,axis=1,keepdims=True)+1e-6
            d=w if d is None else d*.5+w*.5;d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-6
            nx=np.clip(cur+d*(Ls/seg)[:,None],lo+3*s,lo+(np.array(f.shape)-4)*s);n2=norm(nx);st_=n2[:,1]<-.45
            if slut is not None: st_|=slut(nx)
            klar=np.where(st_&(klar==1.),u,klar);n2=np.where(st_[:,None],nv,n2);nx=nx-n2*((S(f,nx)-h)*(~st_))[:,None];cur=nx;nv=n2
        return np.array(P),np.array(NN),klar
    L0=np.full(n,langd)*(.9+.2*r2);_,_,kl=ga(L0);L1=np.minimum(L0,L0*kl+.045+.03*r3);P,NN,_=ga(L1)
    U=np.linspace(0,1,seg+1)[:,None]
    ram=lambda P,NN:(lambda T:(T,)+(lambda sd:(sd/(np.linalg.norm(sd,axis=2,keepdims=True)+1e-6),))(np.cross(T,NN)))(np.gradient(P,axis=0)/(np.linalg.norm(np.gradient(P,axis=0),axis=2,keepdims=True)+1e-6))
    TT,sid=ram(P,NN)
    if lock:
        v=U*lockf*(1 if True else 0)+r3[None]*6.28;am=np.minimum(1,U*3+.25);P=P+sid*(np.cos(v)*lock*am)[:,:,None]+NN*((np.sin(v)+.6)*lock*am)[:,:,None];TT,sid=ram(P,NN)
    NN=np.cross(sid,TT)
    kort=np.clip(L1/langd*2.2,.45,1)
    wd=bredd*np.minimum(1,.45+2.2*U)*np.maximum(1-U**3.2,0)**.75*(.85+.3*r1)[None]*kort;th=tjock*np.minimum(1,.4+2*U)*np.maximum(1-U**3.2,0)**.6*(.85+.3*r2)[None]*kort
    K=9;fi=np.linspace(0,np.pi,K);pos=[];no=[];col=[];rand_=1+ton*(rg.rand(K,n)-.5)*2;lj=1+ton*1.1*(r3-.5)*2
    for j,a_ in enumerate(fi):
        # små räfflor längs slingan ger hårkänsla utan lösa strån
        rf=1+.13*np.cos(j*np.pi);pos.append(P-sid*(np.cos(a_)*wd)[:,:,None]+NN*((np.sin(a_)*rf-.25)*th)[:,:,None])
        q=-sid*np.cos(a_)*.75+NN*(np.sin(a_)+.35);no.append(q/np.linalg.norm(q,axis=2,keepdims=True))
        k_=(.60+.44*np.sin(a_)**.6)*(.80+.26*np.sin(np.pi*np.clip(U*1.05,0,1)))*lj[None]*rand_[j][None];col.append(k_[:,:,None]*A(farg)[None,None])
    f3=lambda x:np.stack(x,2).transpose(1,0,2,3).reshape(-1,3).astype(np.float32)
    pos,no,col=f3(pos),f3(no),np.clip(f3(col),0,1);bas=[]
    for i in range(seg):
        for j in range(K-1): a0=i*K+j;bas+=[a0,a0+1,a0+K,a0+1,a0+K+1,a0+K]
    tr=(np.arange(n)[:,None]*((seg+1)*K)+A(bas)[None]).reshape(-1,3).astype(np.uint32)
    delar.append((nytt or namn+'stra','strahar',pos,no,col,tr))
def ut(f): # kamma bort från en punkt
    c=A(f);return lambda p,n:p-c
def gor(o):
    delar.clear();S=o.get('steg',.0145)
    hud=o['hud'];kind=o.get('kind',.0);age=o.get('alder',0);bred=o.get('bred',1.)
    # ---------------- huvud
    P,lo=rutnat((-1.15,-1.35,-1.05),(1.15,1.15,1.35),S);X,Y,Z=P;ax=np.abs(X);Q=np.stack([ax,Y,Z])
    ex,ey,ez,er=.285,.10,.525,o.get('ogon',.235)
    f=ell(P,(0,.17,-.06),(.76*bred,.82,.77))
    f=u(f,ell(P,(0,-.42,.10),(.55*bred+age*.04,.44,.52)),.32)
    f=u(f,ell(P,(0,-.70,.36),(.2,.13,.17)),.22)                      # haka
    f=u(f,ell(Q,(.36*bred,-.24,.44),(.23+kind,.2+kind,.2+kind)),.2)  # kinder
    f=u(f,cap(Q,(.13,.335,.66),(.45,.30,.47),.075 if age else .03),.14)                # ögonbrynsben
    f=sub(f,ell(Q,(ex,ey-.01,.83),(.215,.185,.2)),.14)                  # ögonhålor
    nz=o.get('nasa',1.)
    f=u(f,cap(P,(0,.16,.66),(0,-.10,.80+.04*nz),.06,.09*nz),.1);f=u(f,ell(P,(0,-.13,.86+.03*nz),(.14*nz,.12*nz,.13*nz)),.07)
    f=u(f,ell(Q,(.105*nz,-.165,.79),(.07*nz,.065*nz,.08*nz)),.05);f=sub(f,ell(Q,(.055*nz,-.245*nz**.3,.84),(.03,.03,.05)),.03)
    f=u(f,ell(Q,(.76*bred,.0,-.05),(.075,.2,.14),ry=.35),.05);f=sub(f,ell(Q,(.84*bred,.02,.0),(.05,.13,.075),ry=.35),.05)
    # ögonlock: skal runt ögat
    lid=np.abs(L(Q-A((ex,ey,ez))[:,None,None,None])-er-.012)-.016
    pl=o.get('lock',.15);ov=-(Y-ey-pl+.18*(ax-ex)**2*8*.25);un=(Y-ey+o.get('under',.155));lid=np.maximum(lid,np.minimum(ov,un));lid=np.maximum(lid,-(Z-ez-.02))
    f=u(f,lid,.035)
    if age: f=u(f,cap(Q,(.17,-.075,.74),(.40,-.10,.60),.03),.06)   # påsar
    if age:
        for a,b in(((.56,.16,.52),(.70,.24,.33)),((.57,.09,.51),(.71,.08,.33)),((.20,-.17,.80),(.40,-.42,.62))): f=sub(f,cap(Q,a,b,.012),.045)
        for y in(.50,.60): f=sub(f,cap(P,(-.27,y,.69),(.27,y,.69),.012),.05)
    # mun
    le=o.get('le',1.);my=-.40;kurv=my+le*.42*ax**2
    mz=np.sqrt(np.clip(1-(ax/.62)**2,0,1))*.72-.02
    lapp=np.sqrt((np.maximum(ax-.17,0))**2+(Y-kurv-.035)**2+(Z-mz+.05)**2)-.055;lapp2=np.sqrt((np.maximum(ax-.12,0))**2+(Y-kurv+.05)**2+(Z-mz+.05)**2)-.062
    f=u(f,lapp,.06);f=u(f,lapp2,.06)
    gap=None
    if o.get('oppen'):
        y1=my+.035+le*.36*ax**2;y2=my-o.get('gap',.135)+1.75*ax**2;gap=np.maximum(np.maximum(Y-y1,y2-Y),np.maximum(mz-.17-Z,.2-Z));f=sub(f,gap,.022)
    else: f=sub(f,np.sqrt((np.maximum(ax-.23,0))**2+(Y-kurv)**2+((Z-mz-.04)*.5)**2)-.016,.03)
    f=u(f,cap(P,(0,-.6,-.12),(0,-1.4,-.16),.29+age*.03,.33),.12)
    hudf=f
    def mal(p,c):
        b=o.get('rod',0xd9604a)
        for q in(-1,1): c=flack(p,c,(q*.40,-.22,.55),(.22,.18,.3),b,.36);c=flack(p,c,(q*.8,0,-.05),(.12,.2,.2),b,.4)
        c=flack(p,c,(0,-.14,.95),(.17,.14,.2),b,.42+.15*age)
        k=my+le*.42*p[:,0]**2;m=(np.abs(p[:,0])<.27)&(p[:,2]>.4)&(np.abs(p[:,1]-k)<.10);w=np.exp(-((p[:,1]-k+.012)/.062)**2)*np.exp(-(p[:,0]/.24)**4)*m*o.get('lapp',.55);c=c*(1-w[:,None])+hx(o.get('lappf',0xb5483f))*w[:,None]
        if gap is not None:
            y1=my+.035+le*.36*p[:,0]**2;y2=my-o.get('gap',.135)+1.75*p[:,0]**2;mzz=np.sqrt(np.clip(1-(p[:,0]/.62)**2,0,1))*.72-.02
            inn=(p[:,1]<y1+.004)&(p[:,1]>y2-.004)&(p[:,2]<mzz+.022)&(p[:,2]>.2)&(np.abs(p[:,0])<.33);tu=inn&(p[:,1]<my-.055)
            c=np.where(inn[:,None],hx(0x5a1a1c),c);c=np.where(tu[:,None],hx(0xd86a68),c)
        if o.get('frak'):
            r=np.random.RandomState(4)
            for _ in range(46):
                s=r.choice([-1,1]);x=s*r.uniform(.02,.5);y=r.uniform(-.28,.02);w=(np.exp(-(((p[:,0]-x)**2+(p[:,1]-y)**2)/.00022))*(p[:,2]>.4)*.5)[:,None];c=c*(1-w)+hx(0xa8502c)*w
        if o.get('stubb'): 
            w=(np.clip((-.18-p[:,1])/.2,0,1)*(p[:,1]>-.86)*(p[:,2]>-.15)*o['stubb'])[:,None];c=c*(1-w)+hx(o['stubbf'])*w
        return c
    # ---------------- hår
    H=None;har=o.get('har');hf=hx(har) if har else None;skal=ell(P,(0,.17,-.06),(.76*bred,.82,.77))
    fr=o.get('frisyr');vink=np.arctan2(X,Z);st=np.sin
    if fr=='lockar':
        r=np.random.RandomState(o.get('fro',3));H=skal-.05;t=np.clip((Z+.05)/.35,0,1);H=np.maximum(H,t*.60+(1-t)*-.22-Y)
        n=0
        while n<74:
            d=r.normal(size=3);d/=np.linalg.norm(d);
            if d[1]<-.12 or (d[2]>.25 and d[1]<.52): continue
            c=A((0,.17,-.06))+d*A((.80*bred,.88,.82));q=P-c[:,None,None,None];rr=r.uniform(.15,.215);ph=r.uniform(0,6);ln=L(q);tw=.022*st(26*(q[0]*np.cos(ph)+q[1]*st(ph))+9*ln);H=u(H,ln-rr+tw,.035);n+=1
    elif fr in('page','sida','tofs'):
        vol=.13 if fr!='tofs' else .075;H=ell(P,(0,.2,-.08),(.76*bred+vol,.82+vol,.77+vol))
        langd={'page':-.62,'sida':-.05,'tofs':.02}[fr];bak=(langd-Y)
        lug=o.get('lug',.46);gr=np.where(Z>.28,lug+.22*(X*o.get('bena',1)*.8)-Y, langd-Y);
        kant=np.where(Z>.28,lug-.16*np.cos(X*2.6+.6)-Y-.0,langd+.0*X-Y)
        t=np.clip((Z-.10)/.34,0,1);lug=lug+.05*st(6*X+1)+.03*st(13*X);t=t*t*(3-2*t);H=inter(H,(1-t)*(langd-Y)+t*(lug+.13*X*o.get('bena',1)-Y),.07)
        if fr=='page': H=u(H,ell(Q,(.70*bred,-.34,-.02),(.2,.42,.34)),.15);H=u(H,ell(P,(0,-.2,-.62),(.62,.58,.3)),.2);H=inter(H,-.70-Y,.06)
        if fr=='sida': H=u(H,ell(P,(-.10*o.get('bena',1),.80,.36),(.55,.2,.38),rz=.12*o.get('bena',1)),.34)
        if fr=='tofs': passH=u(H,ell(P,(-.22*o.get('bena',1),.74,.44),(.50,.20,.30),rz=.28*o.get('bena',1)),.16)
        dr=vink*(1+.35*Y)+.5*Y*np.tanh((X+.18*o.get('bena',1))*7);H=H+.010*st(17*dr+2*st(4*Y+vink*2))+.006*st(39*dr+3*st(3*Y))+.022*st(5*dr+2.3*Y)
    elif fr=='kort' and o.get('krull'):
        v_=o.get('volym',.055);H=ell(P,(0,.19,-.075),(.76*bred+v_,.83+v_*1.35,.785+v_));t=np.clip((Z-.08)/.30,0,1);t=t*t*(3-2*t)
        H=inter(H,(1-t)*(-.20-Y)+t*(.535-.10*(ax/.6)**4-Y),.035)
        r_=np.random.RandomState(2);br=sum(st(P[0]*k[0]+P[1]*k[1]+P[2]*k[2]+k[3]) for k in np.c_[r_.normal(size=(14,3))*46,r_.uniform(0,6,14)])/14;H=H+.016*br
    elif fr=='kort':
        H=ell(P,(0,.23,-.08),(.79*bred,.86,.80));t=np.clip((Z-.1)/.3,0,1);H=np.maximum(H,(1-t)*(-.12-Y)+t*(.50-Y)-.0);H=u(H,rbox(P,(0,.88,-.02),(.50,.16,.48),.15),.25);H=H+.009*st(55*X)*st(55*Y)*st(55*Z)
    elif fr=='krans':
        H=ell(P,(0,.12,-.1),(.82*bred,.80,.82));H=np.maximum(H,-(-.40-Y)*1.0*0-10);H=np.maximum(H,Y-.32);H=np.maximum(H,-.42-Y);H=np.maximum(H,Z-.18);H=H+.018*st(30*vink+8*Y)+.01*st(14*Y+9*vink)
        H=sub(H,ell(Q,(.80*bred,.0,-.02),(.16,.25,.17)),.05)
    if H is not None and o.get('krull'):
        hu=hx(hud);H=sub(H,ell(Q,(.82*bred,-.02,.0),(.12,.2,.15)),.05)
        def fade(p,c):
            w=np.clip((p[:,1]+.16)/.42,0,1)[:,None];w=np.where(p[:,2:3]>.42,1,w);return (hu*.55)*(1-w)+c*w*(.92+.10*np.clip(p[:,1:2],0,1))
        del_('har',H,lo,S,'har',hf,16000,fade)
    elif H is not None:
        H=sub(H,ell(Q,(.82*bred,-.02,.0),(.12,.2,.15)),.05) if fr in('kort','tofs','sida') else H
        del_('har',H+(.022 if fr in('page','sida','tofs') else 0),lo,S,'har',hf,o.get('hart',9000),lambda p,c:c*.62*(.82+.30*np.clip(p[:,1:2]*.5+.35,0,1))*(1+.05*np.sin(24*np.arctan2(p[:,0:1],p[:,2:3])+7*p[:,1:2])))
    if H is not None:
        bn=o.get('bena',1);px=-.30*bn
        lugg=lambda p:np.where(p[:,2]>.15,np.clip((p[:,1]-.28)/.62,.10,1),1.)
        def ram(p,n): return ~((p[:,2]>.22)&(p[:,1]<o.get('lug',.46)-.02)&(np.abs(p[:,0])<.66))
        fri=lambda p,n:~((np.abs(p[:,0])>.66)&(np.abs(p[:,1]+.02)<.2)&(np.abs(p[:,2])<.16))
        if fr=='lockar': slingor('har',H,lo,S,lambda p,n:np.stack([np.sin(5*p[:,1]+3*p[:,2]),-.7+0*p[:,0]-1.2*np.clip((p[:,1]-.8)*3,0,1),np.sin(4*p[:,0]+5*p[:,1])],1),hf,.105,.42,.050,.040,seg=20,lock=.052,lockf=11,ton=.12)
        elif fr=='sida': slingor('har',H,lo,S,lambda p,n:np.stack([np.where(p[:,0]>px,1.,-1.)*(1.1-.9*np.clip(np.abs(p[:,0])-.35,0,.4)),-.25-1.1*np.abs(p[:,0]),np.where(p[:,2]>.1,.30,-.45)],1),hf,.080,1.35,.084,.036,seg=18,urval=lambda p,n:ram(p,n)&(n[:,1]>.15),ut_=.006,ton=.08)
        elif fr in('tofs','page'):
            C=A((px*.45,1.18,-.10));fl=lambda p:(np.abs(p[:,0])>.60)&(p[:,1]<-.20)&(p[:,2]>-.35)
            def kam(p,n):
                d=p-C;d[:,1]-=.30;return d
            slingor('har',H,lo,S,kam,hf,.078,2.3 if fr=='page' else 1.5,.088,.034,seg=24,urval=(lambda p,n:ram(p,n)&(n[:,1]>.38)) if fr=='page' else (lambda p,n:ram(p,n)&~fl(p)&(n[:,1]>.12)),slut=(lambda p:fl(p)&(p[:,1]<-.24)) if o.get('flator') else (lambda p:(p[:,2]>.34)&(p[:,1]<o.get('lug',.46)-.06)&(np.abs(p[:,0])<.60)),ut_=.006,ton=.08)
            if o.get('flator'):
                # riktiga trestrandsflätor
                for q in(-1,1):
                    m=48;U_=np.linspace(0,1,m);cx=q*(.755*bred+.13*np.sin(U_*2.4)-.08*U_);cy=.02-1.16*U_;cz=-.04+.34*U_;C_=np.stack([cx,cy,cz],1);T_=np.gradient(C_,axis=0);T_/=np.linalg.norm(T_,axis=1,keepdims=True);sx=np.cross(T_,A((0,0,1.)));sx/=np.linalg.norm(sx,axis=1,keepdims=True);sz=np.cross(sx,T_)
                    smal=(1-.42*U_)*np.where(U_>.90,1-.45*(U_-.90)/.10,1)
                    for k_ in range(3):
                        v=U_*6.28*3.4+k_*2.094;P_=C_+sx*(np.cos(v)*.080*smal)[:,None]+sz*(np.sin(2*v)*.045*smal)[:,None]
                        t_=np.gradient(P_,axis=0);t_/=np.linalg.norm(t_,axis=1,keepdims=True);n1=np.cross(t_,sz);n1/=np.linalg.norm(n1,axis=1,keepdims=True);n2=np.cross(t_,n1);K=16;a_=np.linspace(0,2*np.pi,K+1);R_=(.078*smal)[:,None]*(1+.07*np.cos(8*a_)[None]);D_=n1[:,None]*np.cos(a_)[None,:,None]+n2[:,None]*np.sin(a_)[None,:,None]
                        pp=(P_[:,None]+D_*R_[:,:,None]).reshape(-1,3);nn_=D_.reshape(-1,3);to=(.84+.16*np.cos(8*a_))[None]*np.ones((m,1))*(.93+.07*np.cos(k_*2));cc=to.reshape(-1,1)*hf[None]
                        ix=[];[ix.extend([i*(K+1)+j,i*(K+1)+j+1,(i+1)*(K+1)+j,i*(K+1)+j+1,(i+1)*(K+1)+j+1,(i+1)*(K+1)+j]) for i in range(m-1) for j in range(K)]
                        delar.append((f'flata{q}{k_}','strahar',pp.astype(np.float32),nn_.astype(np.float32),np.clip(cc,0,1).astype(np.float32),A(ix).reshape(-1,3).astype(np.uint32)))
                    e=C_[int(m*.90)];bo=ell(P,tuple(e),(.075,.032,.075));del_(f'snodd{q}',bo,lo,S,'tyg',hx(o.get('snodd',0xffd23f)),500)
                    tp=C_[int(m*.91)]
                    TF=ell(P,(tp[0],tp[1]-.10,tp[2]+.02),(.062,.12,.062));del_(f'toft{q}',TF+.010*st(60*X)*st(50*Z),lo,S,'har',hf,900)
        elif fr=='kort' and not o.get('krull'): slingor('har',H,lo,S,lambda p,n:np.stack([.30+p[:,0]*.45,.15-.5*np.clip(-p[:,2],0,1),-1.*np.ones(len(p))],1),hf,.080,.62,.066,.038,seg=12,ut_=.014,urval=fri)
        elif fr=='krans': slingor('har',H,lo,S,lambda p,n:np.stack([p[:,0]*.3,-.7*np.ones(len(p)),-.8*np.ones(len(p))],1),hf,.075,.5,.058,.030,seg=10,urval=lambda p,n:(p[:,2]<.17)&fri(p,n))
    if o.get('sjal'):
        q=ell(P,(0,.17,-.10),(.85*bred,.90,.86));q=u(q,ell(P,(0,-.56,.06),(.60,.42,.60)),.22);ans=ell(P,(0,-.04,.75),(.60,.70,.70));q=sub(q,ans,.05)
        q=u(q,ell(P,(.05,-.93,.10),(.60,.17,.56),rz=.12),.06);q=u(q,ell(P,(-.03,-1.12,.08),(.68,.17,.60),rz=-.10),.05);q=q+.011*st(19*(Y*.8-ax*.55+.3*Z)+1.5*st(3*Z))+.006*st(31*(Y*.8-ax*.6))
        del_('sjal',q,lo,S,'tyg',hx(o['sjal']),8000,lambda p,c:c*(.90+.10*np.sin(9.5*(p[:,1:2]*.8-np.abs(p[:,0:1])*.55+.3*p[:,2:3]))**2))
    if o.get('bryn'):
        bt=o.get('bryntjock',.045);ba=o.get('brynvinkel',.03);by=o.get('brynupp',.0);b=U(.05,cap(Q,(.14,.40+ba+by,.74),(.30,.455+by,.70),bt*.9,bt),cap(Q,(.30,.455+by,.70),(.50,.37-ba*.5+by,.53),bt,bt*.45));b=b+.002*st(60*ax+30*Y)
        del_('bryn',b,lo,S,'har',hx(o['bryn']),1800)
    if o.get('mustasch'):
        b=U(.06,cap(Q,(.045,-.255,.87),(.22,-.32,.80),.085,.09),cap(Q,(.22,-.32,.80),(.40,-.50,.60),.09,.035));del_('mustasch',b,lo,S,'har',hx(o['mustasch']),4000,lambda p,c:c*.72);slingor('mustasch',b,lo,S,lambda p,n:np.stack([np.sign(p[:,0])*(.55+np.abs(p[:,0])),-.62*np.ones(len(p)),-.12*np.ones(len(p))],1),hx(o['mustasch']),.046,.52,.036,.020,seg=12,ned=-.75,ut_=.003,ton=.05,urval=lambda p,n:n[:,2]>-.2)
    if o.get('skagg'):
        b=hudf-.028;b=np.maximum(b,Y+.20-.0*X-.55*np.maximum(ax-.32,0)*1.5);b=np.maximum(b,-.82-Y);b=np.maximum(b,-.05-Z);b=np.maximum(b,ax-.715*bred);b=sub(b,ell(P,(0,-.37,.8),(.25,.115,.3)),.05);b=b+.006*st(50*X)*st(50*Y)*st(50*Z);del_('skagg',b,lo,S,'har',hx(o['skagg'])*.8,5000);slingor('skagg',b,lo,S,lambda p,n:np.stack([p[:,0]*.5,-np.ones(len(p)),.15*np.ones(len(p))],1),hx(o['skagg']),.062,.30,.045,.022,seg=8,ned=-.9,ut_=.006)
    if o.get('keps'):
        q=ell(P,(0,.38,-.07),(.81*bred,.68,.83));q=np.maximum(q,.36-Y+.10*Z);
        for a in range(6): 
            an=a*np.pi/3+.52;q=sub(q,np.maximum(np.abs(X*np.cos(an)-(Z+.07)*st(an))-.006,-10)+.0,.02) if False else q
        q=u(q,ell(P,(0,1.06,-.07),(.06,.035,.06)),.03)
        sk=ell(P,(0,.40,.62),(.62*bred,.62,.64));yta=Y-(.475-.36*ax**2-.16*np.maximum(Z-.6,0));sk=np.maximum(np.maximum(sk,np.abs(yta)-.022),.45-Z);sk=sk-.012
        band=np.maximum(np.abs(ell(P,(0,.38,-.07),(.818*bred,.688,.838)))-.010,np.abs(Y-.42-.10*Z)-.05)
        del_('keps',U(.03,q,sk,band),lo,S,'tyg',hx(o['keps']),7000,lambda p,c:c*(1-.18*(np.abs(p[:,1:2]-.42-.1*p[:,2:3])<.05)))
    del_('hud',hudf,lo,S,'hud',hx(hud),15000,mal)
    if o.get('oppen'):
        b=np.maximum(np.maximum(np.abs(Y-(my+.012+le*.36*ax**2))-.036,np.abs(Z-mz+.045)-.03),ax-.225)-.006;del_('tander',b,lo,S,'tand',hx(0xfffaf0),900)
    # ---------------- kropp. huvudets mitt ligger på y=0, fötter vid -4.15
    S2=.0215;P,lo=rutnat((-1.5,-4.3,-1.0),(1.5,-1.0,1.15),S2);X,Y,Z=P;ax=np.abs(X);Q=np.stack([ax,Y,Z]);mage=o.get('mage',0);b=o.get('axel',1.)
    kr=U(.3,ell(P,(0,-1.62,-.10),(.68*b,.44,.42)),ell(P,(0,-2.12,-.04+mage*.1),(.60*b+mage*.12,.62,.44+mage*.2)),ell(P,(0,-2.6,-.06),(.56*b+mage*.08,.35,.42+mage*.12)))
    kr=np.maximum(kr,-2.80-Y);kr=np.maximum(kr,Y+1.27+.55*np.maximum(.42-L(np.stack([X,Z+.13])),0))
    r=np.random.RandomState(1);veck=.016*st(9*Y+4*X+2*st(3*Z+X*2))+.010*st(15*Y-7*X+3*Z)
    armv=o.get('pose','ner');al=[]
    for s in(-1,1):
        ax0=A((s*.66*b,-1.62,-.10))
        if armv=='vinka' and s>0: el,ha=A((1.02*b,-2.0,.06)),A((1.24,-1.42,.26))
        elif armv=='hoft' : el,ha=A((s*(1.08*b),-2.12,-.18)),A((s*.70*b,-2.58,.16))
        elif armv=='korslagd': el,ha=A((s*.92*b,-2.22,.18)),A((-s*.16,-2.16+s*.07,.66+mage*.16))
        elif armv=='mugg' and s>0: el,ha=A((.95*b,-2.25,.05)),A((.62,-2.0,.68))
        else: el,ha=A((s*.90*b,-2.18,-.10)),A((s*.92*b,-2.72,.12))
        al.append((s,ax0,el,ha))
    arm=None
    for s,a0,e,h in al:
        a=U(.08,cap(P,a0,e,.215,.155),cap(P,e,e+(h-e)*.86,.155,.14));a=u(a,cap(P,e+(h-e)*.80,e+(h-e)*.90,.165),.03);arm=a if arm is None else np.minimum(arm,a)
    jacka=u(kr,arm,.10)+veck
    krage=np.maximum(np.abs(ell(P,(0,-1.22,-.10),(.40,.25,.38)))-.045,np.abs(Y+1.24)-.12);krage=np.maximum(krage,.06-ax-.3*(Z<.0)) ;jacka=u(jacka,krage,.04)
    jacka=u(jacka,np.maximum(np.maximum(np.abs(jacka-.0)-.03,np.abs(Y+2.76)-.05),ax-.78*b-mage*.1),.03)
    vf=o.get('vast');jf=hx(o['jacka'])
    del_('jacka',jacka,lo,S2,'tyg',jf,11000,lambda p,c:c*(.9+.12*np.sin(9*p[:,1:2]+4*p[:,0:1])))
    if vf:
        v=kr+veck*.8-.055;v=np.maximum(v,-2.74-Y);v=np.maximum(v,ax-.60*b-mage*.1-.03*np.clip(-1.6-Y,0,1)*3);hals=np.where(Z>0,(.05+np.clip((Y+1.95)*.62,0,1))-ax,1.);v=sub(v,-(-hals) if False else np.where(Z>0,ax-(.012+np.clip((Y+2.0)*.55,0,1)),np.where(Y>-1.42,ax-.30,1.)),.03)
        del_('vast',v,lo,S2,'vast',hx(vf),9000)
        rf=v-.014
        band=np.minimum(np.abs(Y+2.18)-.062,np.abs(Y+2.50)-.062);ln=np.maximum(np.abs(ax-.42*b)-.055,-(Y+2.14));rf=np.maximum(rf,np.minimum(band,ln));rf=np.maximum(rf,-(v+.02));del_('reflex',rf,lo,S2,'reflex',hx(0xe9eee6),6000)
    if o.get('kavaj'):
        sl=np.maximum(np.maximum(np.abs(jacka+0)-.035,np.abs(ax-(.10+np.clip((Y+2.25)*.40,0,1)))-.10),np.maximum(-Z+.05,-2.25-Y));del_('slag',sl,lo,S2,'tyg',jf*.72,3000)
        sk=np.maximum(jacka-.012,np.maximum(ax-np.clip((Y+2.25)*.40,0,1)*1.0,-Z+.1));del_('skjorta',sk,lo,S2,'tyg',hx(o['kavaj']),2500)
    byx=None
    for s in(-1,1):
        q=U(.12,cap(P,(s*.27,-2.72,-.06),(s*.29,-3.35,-.03),.31+mage*.03,.235),cap(P,(s*.29,-3.35,-.03),(s*.30,-3.86,-.06),.235,.215));byx=q if byx is None else u(byx,q,.05)
    byx=u(byx,ell(P,(0,-2.72,-.06),(.55*b+mage*.05,.24,.40+mage*.1)),.12)+.014*st(16*Y+5*X+3*Z)*np.clip((-3.1-Y)*2,0,1)+.006*st(12*Y);byx=np.maximum(byx,-3.93-Y)
    del_('byxor',byx,lo,S2,'tyg',hx(o['byxor']),6000)
    if o.get('knarefl') : rf=np.maximum(np.maximum(byx-.014,-(byx+.02)),np.abs(Y+3.62)-.055);del_('reflex2',rf,lo,S2,'reflex',hx(0xe9eee6),1500)
    sk=None
    for s in(-1,1):
        q=U(.12,ell(P,(s*.33,-4.02,.22),(.21,.17,.34),ry=-s*.15),ell(P,(s*.31,-3.95,-.10),(.20,.24,.22)));q=np.maximum(q,-4.17-Y);sk=q if sk is None else np.minimum(sk,q)
    del_('skor',sk,lo,S2,'skinn',hx(o['skor']),3000,lambda p,c:np.where(p[:,1:2]<-4.09,hx(o.get('sula',0x2b2724)),c))
    # händer
    hd=None
    for s,a0,e,h in al:
        d=(h-e)/np.linalg.norm(h-e);t=A((0,0,1.)) if abs(d[2])<.8 else A((0,1.,0));t=t-d*d.dot(t);t/=np.linalg.norm(t);n=np.cross(d,t);h0=h-d*.02
        g=ell(P,h0+d*.07,(.135,.145,.145))
        kn=armv in('korslagd','hoft') or (armv=='mugg' and s>0)
        for i in range(4):
            bas=h0+d*.13+t*(i-1.5)*.072;m=bas+d*(.11 if not kn else .05)+n*(-s*.02 if not kn else -s*.05);sp=m+d*(.075 if not kn else -.0)+n*(-s*(.05 if not kn else .10))
            if armv=='vinka' and s>0: m=bas+d*.13+t*(i-1.5)*.035;sp=m+d*.12+t*(i-1.5)*.03
            g=U(.022 if not(armv=='vinka' and s>0) else .012,g,cap(P,bas,m,.048),cap(P,m,sp,.046,.040))
        tum=h0+d*.03+t*.10;g=U(.03,g,cap(P,tum,tum+t*.10+d*.10,.052,.045));hd=g if hd is None else np.minimum(hd,g)
    del_('hander',hd,lo,S2*.999,'handske' if o.get('handskar') else 'hud',hx(o.get('handskar') or hud),5000)
    return dict(oga=[ex,ey,ez,er],iris=o.get('iris',0x4b7a8c),glasogon=o.get('glasogon'),kepstext=o.get('kepstext'),mugg=[float(x) for x in al[1][3]] if armv=='mugg' else None,titt=o.get('titt',0))
VAST=dict(vast=0xff6a13,byxor=0x2c3a4d,skor=0x3a2d25,knarefl=1)
FIG=dict(
 borje=dict(hud=0xe8aa86,alder=1,bred=1.04,nasa=1.32,lock=.075,le=.35,frisyr='krans',har=0xd4d0c8,bryn=0xe0dcd3,bryntjock=.06,brynvinkel=.0,brynupp=-.075,ogon=.22,under=.13,mustasch=0xe6e2d8,stubb=.30,stubbf=0xa9a096,keps=0x1a5d70,kepstext='RENT',jacka=0x31465c,mage=1,axel=1.08,iris=0x5f93b5,pose='mugg',handskar=0,**VAST),
 alva=dict(hud=0xf6c4a4,kind=.035,nasa=.78,le=1.25,oppen=1,frisyr='tofs',flator=1,lug=.56,har=0xc65a1e,bryn=0xa4501f,bryntjock=.032,frak=1,jacka=0xe2447a,axel=.86,iris=0x4f8f5b,pose='hoft',**{**VAST,'skor':0xe2447a,'sula':0xffffff}),
 noor=dict(hud=0xc68a62,rod=0xb04a38,kind=.02,nasa=.88,le=1.0,lock=.13,sjal=0xe3a11d,bryn=0x24170f,bryntjock=.036,lappf=0x9b3a3a,glasogon=0x3a2418,jacka=0x1f6f6b,axel=.86,iris=0x4a2c18,pose='ner',**{**VAST,'skor':0x7a4a2a}),
 elton=dict(hud=0xf0bb97,bred=.95,nasa=1.08,le=1.35,oppen=1,frisyr='lockar',hart=16000,har=0x5b3419,bryn=0x4a2a14,bryntjock=.04,brynupp=.03,jacka=0x4d8a45,axel=.92,iris=0x6b4a24,pose='vinka',**{**VAST,'skor':0xd9b23a,'sula':0xffffff}),
 idris=dict(hud=0x74492e,rod=0x6e3222,nasa=1.08,le=1.5,lock=.10,frisyr='kort',krull=1,volym=.045,har=0x211915,bryn=0x1a120e,bryntjock=.036,lappf=0x7d3a34,jacka=0xf1efe8,axel=1.02,iris=0x3a2112,pose='korslagd',**{**VAST,'skor':0xf8f8f8,'sula':0xffffff}),
 tuva=dict(hud=0xf3bd9b,kind=.03,nasa=.85,le=1.4,oppen=1,frisyr='tofs',flator=1,lug=.50,bena=-1,snodd=0x3f8f4a,har=0xe0b45c,bryn=0xb0842f,bryntjock=.034,frak=1,jacka=0x3f74b8,axel=.86,iris=0x3f7fb0,pose='vinka',**{**VAST,'skor':0x3f8f4a}),
 jury1=dict(hud=0xd9a07a,alder=.8,bred=.95,nasa=1.12,le=-.3,frisyr='sida',lug=.50,har=0x55565c,bryn=0x3b3b40,bryntjock=.045,glasogon=0x17171c,kavaj=0xf5f5f5,jacka=0x23252e,byxor=0x1c1e26,skor=0x111114,axel=1.0,iris=0x4a5a6a,pose='korslagd'),
 jury2=dict(hud=0x9a6440,rod=0x8a3a2a,alder=.3,nasa=.95,le=.2,frisyr='page',lug=.52,har=0x17120f,bryn=0x17120f,bryntjock=.03,lapp=.9,lappf=0xa02238,kavaj=0xf5f5f5,jacka=0x23252e,byxor=0x1c1e26,skor=0x111114,axel=.9,iris=0x3a2112,pose='ner'),
 viveka=dict(hud=0xf2c0a0,alder=.55,ogon=.212,under=.125,lock=.115,bred=.95,kind=-.01,nasa=.92,le=1.4,oppen=1,frisyr='page',lug=.50,har=0xe3b965,bryn=0x9a7434,bryntjock=.03,lapp=.9,lappf=0xc12b3e,kavaj=0xfff6e6,jacka=0x0f6a60,byxor=0x0f5a52,skor=0x1d1d22,axel=.92,iris=0x3f7f9d,pose='vinka',mage=.15),
 bo=dict(hud=0xeab294,alder=1,nasa=1.15,le=-.2,lock=.07,ogon=.22,under=.12,brynupp=-.03,frisyr='krans',har=0x8b8378,bryn=0x7b7368,bryntjock=.05,kavaj=0xe8eef4,jacka=0x55607a,byxor=0x39415a,skor=0x2a211c,mage=.7,iris=0x5a6a50,glasogon=0x6b5a3a),
 fax=dict(hud=0xefba9c,alder=1,nasa=1.2,le=.6,frisyr='sida',lug=.42,har=0xb9b4aa,bryn=0xa8a298,bryntjock=.05,kavaj=0xf0dc9a,jacka=0x7a5a3c,byxor=0x4a3a2c,skor=0x3a2418,mage=.5,iris=0x4a6a7a,mustasch=0xb9b4aa,pose='hoft'),
 rosa=dict(hud=0x8a5636,rod=0x8a3426,nasa=1.0,le=1.2,oppen=1,frisyr='lockar',hart=13000,fro=8,har=0x24170f,bryn=0x1a110d,bryntjock=.034,lapp=.8,lappf=0xb03048,kavaj=0xfff2dc,jacka=0xd6486c,byxor=0x5a2a48,skor=0x3a1a2a,axel=.88,iris=0x3a2112,pose='hoft'),
 lila=dict(hud=0xf0c3a8,alder=1,nasa=.98,le=.9,frisyr='page',lug=.40,har=0xd9d6d0,bryn=0xa09a92,bryntjock=.03,lapp=.8,kavaj=0xf4e9ff,jacka=0x7a55a0,byxor=0x433058,skor=0x2a2030,axel=.9,iris=0x5a7a9a,glasogon=0xb0304a,pose='korslagd'),
 brun=dict(hud=0x6e4530,rod=0x6a2e22,nasa=1.05,le=1.1,oppen=1,frisyr='kort',krull=1,volym=.10,har=0x211915,bryn=0x17110e,glasogon=0x1f2a3a,lappf=0x7d3a34,kavaj=0xdfe9f7,jacka=0x33507e,byxor=0x24385a,skor=0x1d1d22,mage=.3,iris=0x3a2112),
 gerd=dict(hud=0xf3c5aa,alder=1,nasa=1.05,le=1.3,oppen=1,frisyr='page',lug=.44,har=0xe4e1da,bryn=0xb8b2a8,bryntjock=.03,lapp=.8,glasogon=0x8a3f6a,ogon=.22,jacka=0x9a6fc0,byxor=0x9a6fc0,skor=0xe79ab4,mage=.5,axel=.9,iris=0x5f93b5,pose='vinka'),
 yngve=dict(hud=0xe9a184,rod=0xd04a36,alder=.8,bred=1.06,nasa=1.18,le=1.5,oppen=1,ogon=.215,under=.125,lock=.09,frisyr='kort',har=0x4a3324,bryn=0x4a3324,bryntjock=.05,brynupp=.03,kavaj=0xf7e3ea,jacka=0xc9a56a,byxor=0x5a4632,skor=0x3a2418,mage=1,axel=1.05,iris=0x5a7a8a),
 gunbritt=dict(hud=0xf3c3a4,alder=.6,bred=.96,nasa=.95,le=-1.1,brynvinkel=-.05,brynupp=.02,ogon=.215,under=.125,lock=.085,frisyr='page',lug=.47,har=0x8e2f2a,bryn=0x6e2a22,bryntjock=.03,lapp=.95,lappf=0xc01f3a,glasogon=0x1f6f6b,kavaj=0xfff0d8,jacka=0x8a3f7a,byxor=0x3a2a48,skor=0x1d1d22,axel=.9,iris=0x4f8f5b),
 gron=dict(hud=0xe3a87f,nasa=1.1,le=1.1,oppen=1,frisyr='kort',har=0x3b2415,bryn=0x3b2415,mustasch=0x4a2e1b,kavaj=0xffffff,jacka=0x5d7f3e,byxor=0x3a4a2c,skor=0x4a3020,iris=0x5a4a24,axel=1.05))
if __name__=='__main__':
    n=sys.argv[1];meta=gor(FIG[n]);buf=b'';parts=[];tot=0
    for nm,mat,p,nn,c,t in delar:
        parts.append(dict(namn=nm,mat=mat,off=len(buf),nv=len(p),nt=len(t)));buf+=p.tobytes()+nn.tobytes()+c.tobytes()+t.tobytes();tot+=len(t)
    meta['delar']=parts;open(f'fig/{n}.bin','wb').write(buf);json.dump(meta,open(f'fig/{n}.json','w'));print(n,tot,'trianglar')
