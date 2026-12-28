import sys,json,struct,glob,cv2,os
from sew import *
from cut import LEG,ARM,part
from PIL import Image
OUT='/home/claude/dmu/public/assets/'
X0,Y0,X1,Y1=.632,.165,1.,.862  # huvudets ruta i hudtexturen (uppifrån)
CW,CH=960,1800
class Bin:
    def __init__(s):s.h={};s.b=b''
    def put(s,n,a,t):
        a=np.asarray(a).astype(t);s.h[n]=[t.lstrip('<'),len(s.b),int(a.size)];s.b+=a.tobytes();s.b+=b'\0'*(-len(s.b)%4)
    def save(s,f,**k):h=json.dumps(dict(a=s.h,**k)).encode();h+=b' '*(-len(h)%4);open(f,'wb').write(struct.pack('<I',len(h))+h+s.b)
def topw(W_):
    o=np.argsort(-W_,1)[:,:4];w=np.take_along_axis(W_,o,1);w/=w.sum(1,keepdims=True)+1e-12;w=np.floor(w*255+.5);w[:,0]+=255-w.sum(1);return np.where(w>0,o,0),w.clip(0,255)
def split(F,FU_):
    k=F.astype(np.int64)*100000+FU_;u,i=np.unique(k,return_inverse=True);return i.reshape(F.shape),(u//100000).astype(int),(u%100000).astype(int)
def proxy(path,V):
    f=glob.glob(D+path+'/*.mhclo')[0];z=np.load(glob.glob(D+path+'/*.npz')[0]);P_,ix,w,de=mhclo(f,V);return P_,ix,w,z['fvert'].astype(int),z['fuvs'].astype(int),z['texco'].astype(float)
def qtri(F):
    a,b=F[:,[0,1,2]],F[:,[0,2,3]];return np.vstack([a,b[(b[:,1]!=b[:,2])&(b[:,0]!=b[:,2])]])
def raster(uv,F,A,w,h):
    out=np.zeros((h,w,A.shape[1]),np.float32);m=np.zeros((h,w),bool);p=uv*[w,h]
    for t in F:
        a,b,c=p[t];x0,x1=int(max(0,min(a[0],b[0],c[0])-1)),int(min(w-1,max(a[0],b[0],c[0])+2));y0,y1=int(max(0,min(a[1],b[1],c[1])-1)),int(min(h-1,max(a[1],b[1],c[1])+2))
        if x1<=x0 or y1<=y0:continue
        X,Y=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5);de=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(de)<1e-9:continue
        l0=((b[1]-c[1])*(X-c[0])+(c[0]-b[0])*(Y-c[1]))/de;l1=((c[1]-a[1])*(X-c[0])+(a[0]-c[0])*(Y-c[1]))/de;l2=1-l0-l1;k=(l0>-.02)&(l1>-.02)&(l2>-.02);r=(l0[...,None]*A[t[0]]+l1[...,None]*A[t[1]]+l2[...,None]*A[t[2]])[k];out[y0:y1+1,x0:x1+1][k]=r;m[y0:y1+1,x0:x1+1][k]=1
    return out,m
def run(g):
    d=Doll(g);h=d.h;V=h.V;B_=Bin();fem=g=='f'
    # ansiktsformer och uttryck
    def var(L):
        q=Human(g);
        for n,w in L:q.t(n,w)
        r=Human(g);return (q.V-r.V)*d.sc
    x='female' if fem else 'male';m='macrodetails/';U='expression/units/caucasian/';lr=lambda n,w:[(n.replace('@','l'),w),(n.replace('@','r'),w)]
    MO=dict(blink=[(U+'eye-left-closure',1),(U+'eye-right-closure',1)],smile=[(U+'mouth-corner-puller',.55)])
    print([k for k in T if 'caucasian' in k and ('mouth' in k or 'eye-left' in k) and k.endswith('index')][:30]) if fem else 0
    eye=V[np.unique(h.faces('helper-l-eye')[0])].mean(0);top=V[d.ub][:,1].max()
    face=ss(-.055,.0,V[:,2]-eye[2]+.0)*(1-ss(eye[1]+.05,eye[1]+.075,V[:,1]))*ss(d.J['head'][1]-.09,d.J['head'][1]-.03,V[:,1]);DV={}
    
    hs=np.unique(d.bf);hs=hs[(V[hs][:,1]>d.J['neck_01'][1]+.05)&(face[hs]<.05)&(W[hs][:,ARM].sum(1)<.01)];Ah=np.c_[V[hs],np.ones(len(hs))];Aa=np.c_[V,np.ones(len(V))]
    for k,L in MO.items():
        q=var(L)
        DV[k]=q*face[:,None]
    # ansiktsformer: mjuka deformationer av käke, kinder, haka, ögon, näsa och mun
    hb=V[d.ub][d.BW[:,BONES.index('head')]>.5];nt=hb[np.argmax(hb[:,2])];ez=hb[np.argmax(hb[:,0])][2];ym_=nt[1]-.036
    Mk=ss(ez+.006,ez+.050,V[:,2])*(1-ss(eye[1]+.030,eye[1]+.058,V[:,1]))*ss(.25,.8,W[:,BONES.index('head')])
    lo=hb[(np.abs(hb[:,0])<.004)&(hb[:,2]>nt[2]-.045)][:,1].min();LY=eye[1]-lo;print(g,'öga till haka',LY,'öga',eye,'nos',nt)
    def warp(cw=0,jw=0,cq=0,ch=0,es=0,ex=0,et=0,ey=0,nw=0,nl=0,nz=0,mw=0,mh=0,mu=0,br=0,bt=0,cz=0):
        P=V.copy();x,y,z=P.T;sg=np.sign(x);ax=np.abs(x);u=(eye[1]-y)/LY;D_=np.zeros_like(P) # u: 0 vid ögat, 1 vid hakan
        D_[:,0]+=x*(cw*np.exp(-((u-.34)/.26)**2)+jw*np.exp(-((u-.74)/.24)**2)*ss(.012,.045,ax)+cq*np.exp(-((u-.98)/.20)**2))
        D_[:,1]-=ch*ss(.66,1.0,u);D_[:,2]+=cz*np.exp(-(((ax-.045)/.022)**2+((u-.38)/.20)**2))
        dx=ax-eye[0];dy=y-eye[1];r=np.hypot(dx,dy*1.1);k=1-ss(.022,.043,r);k=k*ss(.0,.008,ax);D_[:,0]+=sg*k*(dx*es+ex-et*dy);D_[:,1]+=k*(dy*es+et*dx+ey);D_[:,2]+=k*(z-eye[2])*es
        b=np.exp(-((dy-.031)/.011)**4)*np.exp(-(dx/.034)**4);D_[:,1]+=b*(br+bt*dx)
        n=np.exp(-(ax/.021)**4)*np.exp(-((y-(nt[1]+.002))/.017)**4)*ss(nt[2]-.036,nt[2]-.012,z);D_[:,0]+=n*x*nw;D_[:,2]+=n*nz;D_[:,1]-=nl*np.exp(-(ax/.024)**4)*np.exp(-((y-nt[1])/.019)**4)*ss(nt[2]-.036,nt[2]-.016,z)
        o=np.exp(-(ax/.040)**6)*np.exp(-((y-ym_)/.0165)**4)*ss(nt[2]-.055,nt[2]-.035,z);D_[:,0]+=o*x*mw;D_[:,1]+=o*((y-ym_)*mh+mu*ss(.010,.026,ax));D_[:,2]+=o*mh*.0035*(1-ss(.012,.026,ax))
        return D_*Mk[:,None]
    q_=1 if fem else .62
    FO=dict(a=dict(cw=.12,jw=.25,cq=.16,ch=-.006,es=.04,nl=-.0005,nw=.04,mw=-.08,mh=.12,cz=.004,br=.002),
     b=dict(cw=.05,jw=.14,cq=.20,ch=.002,es=-.02,ex=.0018,nw=.38,nl=.001,nz=-.002,mw=.14,mh=.40,cz=.003,br=.002),
     c=dict(cw=.08,jw=.10,cq=-.05,ch=-.007,es=.15,ex=.0015,ey=-.002,nw=-.12,nl=-.001,nz=-.002,mw=-.20,mh=.10,mu=.0012,br=.003,cz=.004),
     d=dict(cw=.03,jw=.33,cq=.50,ch=.004,es=-.06,nw=.10,nl=.002,mw=.16,mh=.04,br=-.0025,cz=.002),
     e=dict(cw=-.09,jw=.02,cq=.12,ch=.012,es=-.05,nl=.004,nw=-.08,nz=.001,mw=-.02,mh=.06,br=.001,cz=-.003),
     f=dict(cw=.09,jw=-.05,cq=-.20,ch=.003,es=.02,et=.24,ex=.0012,nw=-.12,nl=0,mw=.08,mh=.24,mu=.0015,br=.001,bt=.18,cz=.006),
     g=dict(cw=.07,jw=.19,cq=.12,ch=.005,es=.03,et=-.18,nw=.20,nl=.001,mw=.08,mh=.18,mu=.0026,br=.001,bt=-.15,cz=.005))
    # kropp och huvud
    uv0=np.stack([UV[:,0],1-UV[:,1]],1);F,vi,ui=split(d.bf,d.bu);T3=qtri(F);uvv=uv0[ui];cu=uvv[T3].mean(1);hd=(cu[:,0]>X0)&(cu[:,1]>Y0)&(cu[:,1]<Y1)&(V[vi][T3].mean(1)[:,1]>d.J['neck_01'][1]-.12)
    # sömmen mot halsen ligger still
    rand=np.intersect1d(np.unique(vi[T3[hd]]),np.unique(vi[T3[~hd]]));fast=ss(.002,.034,cKDTree(V[rand]).query(V)[0])
    for k,o in FO.items():DV[k]=warp(**{a:b*(q_ if a in('es','et','jw','cq','mh') else 1) for a,b in o.items()})*np.where(np.arange(len(V))<13380,fast,1)[:,None]
    N=np.zeros_like(V);N[d.ub]=d.BN;inv=np.full(len(V),-1);inv[d.ub]=np.arange(len(d.ub))
    import trimesh
    from export import HEMI
    t_=trimesh.Trimesh(d.BV,d.BF,process=False);N_=d.BN;a_=np.where(np.abs(N_[:,1:2])<.9,[[0,1.,0]],[[1.,0,0]]);u_=np.cross(a_,N_);u_/=np.linalg.norm(u_,axis=1,keepdims=True)+1e-9;w_=np.cross(N_,u_);AO_=np.zeros(len(d.BV))
    for h_ in HEMI:AO_+=~t_.ray.intersects_any(d.BV+N_*.002,u_*h_[0]+w_*h_[1]+N_*h_[2])*h_[2]
    AO_=np.clip(AO_/HEMI[:,2].sum()*1.1,0,1)
    for nm,k in(('body',~hd),('head',hd)):
        f,a=compact(T3[k],np.arange(len(vi)));vv=vi[a];q=uvv[a].copy()
        if nm=='head':q=(q-[X0,Y0])/[X1-X0,Y1-Y0]
        o,w=topw(W[vv]);B_.put(nm+'.ao',np.round(AO_[inv[vv]]*255),'u1');B_.put(nm+'.p',V[vv],'<f4');B_.put(nm+'.n',np.round(N[vv]*127),'i1');B_.put(nm+'.uv',q,'<f4');B_.put(nm+'.i',f,'<u2');B_.put(nm+'.j',o,'u1');B_.put(nm+'.w',w,'u1');B_.put(nm+'.src',inv[vv],'<u2')
        if nm=='head':
            HF,Hv,Hq=f,vv,q
            for k2,dv in DV.items():
                n2=normals(V+dv,qtri(d.bf));B_.put('head.m.'+k2,np.round(dv[vv]*1e6),'<i4') if 0 else B_.put('head.m.'+k2,dv[vv],'<f4');B_.put('head.mn.'+k2,np.round((n2[vv]-N[vv])*63).clip(-127,127),'i1')
    # naglar
    P_=[];Fq=[];Wq=[];n=0
    for s in 'lr':
        for fi in('thumb','index','middle','ring','pinky'):
            b=f'{fi}_03_{s}';tip=d.J[b+'_end'];ax=tip-d.J[b];ax/=np.linalg.norm(ax);ba=(V[d.ub]-tip);near=np.linalg.norm(ba+ax*.004,axis=1)<.0145
            palm=d.J[f'middle_01_{s}']-d.J[f'hand_{s}'];side=d.J[f'index_01_{s}']-d.J[f'pinky_01_{s}'];up=np.cross(palm,side)*(1 if s=='l' else -1);up/=np.linalg.norm(up)
            if fi=='thumb':up=up*.35+side/np.linalg.norm(side)*.9
            up-=ax*(up@ax);up/=np.linalg.norm(up)
            if up[1]<0 and fi!='thumb':up=-up
            c=tip-ax*.006;pts=V[d.ub][near];hi=((pts-c)@up).max();sd=np.cross(ax,up);wd=np.abs((pts-c)@sd).max()*.72;K=7;L=8;g_=[]
            for i in range(L+1):
                t=i/L;l=-.0055+.0165*t
                for j in range(K):u=j/(K-1)*2-1;ww=wd*(1-.35*max(0,(t-.72)/.28)**2);g_.append(c+ax*(l-.0022*u*u*(t>.5))+sd*u*ww+up*(hi+.0004-.42*wd*u*u*(1.05)-.0018*max(0,t-.55)**1.5*3))
            g_=np.array(g_);a=np.arange(L*K).reshape(L,K)[:,:-1].ravel();f=np.vstack([np.stack([a,a+1,a+K+1],1),np.stack([a,a+K+1,a+K],1)])
            if (normals(g_,f)@up).mean()<0:f=f[:,::-1]
            P_.append(g_);Fq.append(f+n);n+=len(g_);w=np.zeros((len(g_),len(BONES)));w[:,BONES.index(b)]=1;Wq.append(w)
    P_=np.vstack(P_);Fq=np.vstack(Fq);o,w=topw(np.vstack(Wq));B_.put('nail.p',P_,'<f4');B_.put('nail.n',np.round(normals(P_,Fq)*127),'i1');B_.put('nail.i',Fq,'<u2');B_.put('nail.j',o,'u1');B_.put('nail.w',w,'u1')
    # ögon, fransar, bryn, tänder, hår
    PX={'eyes':'eyes/high-poly','teeth':'teeth/teeth_base','lash1':'eyelashes/eyelashes01','lash2':'eyelashes/eyelashes03','lash3':'eyelashes/eyelashes04',**{f'brow{i}':f'eyebrows/eyebrow{n:03}' for i,n in enumerate((1,6,8,3,10,12))},**{'hair_'+n:'hair/'+n for n in('afro01','bob01','bob02','braid01','long01','ponytail01','short01','short02','short03','short04')}}
    Hb=Bin()
    for nm,pa in PX.items():
        P0,ix,w3,fv,fu,tc=proxy(pa,V);F,vi2,ui2=split(fv,fu);t=qtri(F)
        if nm=='eyes':
            al=np.asarray(Image.open(D+'eyes/materials/blue_eye.png').convert('RGBA'))[...,3];uu=tc[ui2];cc_=uu[t].mean(1);t=t[al[((1-cc_[:,1])*(al.shape[0]-1)).clip(0,al.shape[0]-1).astype(int),(cc_[:,0]*(al.shape[1]-1)).clip(0,al.shape[1]-1).astype(int)]>128];print('ögon',len(t))
        ww=(W[ix]*np.abs(w3)[:,:,None]).sum(1);ww[ww.sum(1)<.05,BONES.index('head')]=1;ww/=ww.sum(1,keepdims=True)+1e-9;f3=qtri(fv);nn=normals(P0,f3);o,w=topw(ww[vi2]);q=np.stack([tc[ui2,0],1-tc[ui2,1]],1);bb=Hb if nm.startswith('hair') else B_
        bb.put(nm+'.p',P0[vi2],'<f4');bb.put(nm+'.n',np.round(nn[vi2]*127),'i1');bb.put(nm+'.uv',q,'<f4');bb.put(nm+'.i',t,'<u2');bb.put(nm+'.j',o,'u1');bb.put(nm+'.w',w,'u1')
        if not nm.startswith('hair'):
            for k2,dv in DV.items():bb.put(f'{nm}.m.{k2}',(mhclo(glob.glob(D+pa+'/*.mhclo')[0],V+dv)[0]-P0)[vi2],'<f4')
    ank={k:[round(float(x),4) for x in v] for k,v in dict(eye=eye,top=[0,top,V[d.ub][V[d.ub][:,1]>top-.02][:,2].mean()]).items()}
    hv=V[d.ub][d.BW[:,BONES.index('head')]>.5];up=hv[hv[:,1]>eye[1]+.045];ank['skull']=[float(np.abs(up[:,0]).max()),float(up[:,2].min()),float(up[:,2].max())];ear=hv[np.argmax(hv[:,0]-.0*hv[:,1])];ank['ear']=ear.tolist();e2=hv[(hv[:,0]>ear[0]-.012)&(np.abs(hv[:,2]-ear[2])<.035)];ank['lobe']=e2[np.argmin(e2[:,1])].tolist();no=hv[np.argmax(hv[:,2])];ank['nose']=no.tolist();ank['neck']=d.J['neck_01'].tolist();ank['yw']=float(d.yw)
    ps=d.BV[(np.abs(d.BV[:,1]-d.yb)<.02)&(np.abs(d.BV[:,0])<.03)];ank['chest']=float(ps[:,2].max());ank['back']=float(ps[:,2].min())
    B_.save(OUT+g+'.bin',bones=BONES,par=PAR,head=[[round(float(x),5) for x in p] for p in d.H],tail=[[round(float(x),5) for x in p] for p in d.T],ank=ank,nb=len(d.BV));Hb.save(OUT+g+'_har.bin')
    # ---------- masker i ansiktets ruta
    px,mk=raster(Hq,HF,V[Hv],CW//2,CH//2);x,y,z=px[...,0],px[...,1],px[...,2];ax=np.abs(x);ex,ey=eye[0],eye[1]
    skin=np.asarray(Image.open(D+f'skins/textures/young_lightskinned_{x_(g)}_diffuse.png').convert('RGB'));S=2048;cr=skin[int(Y0*S):int(Y1*S),int(X0*S):S];cr=cv2.resize(cr,(CW//2,CH//2),interpolation=cv2.INTER_AREA);lab=cv2.cvtColor(cr,cv2.COLOR_RGB2LAB).astype(float);a=cv2.GaussianBlur(lab[...,1],(0,0),1.6)
    hv2=V[Hv];nose=no;mou=hv2[(np.abs(hv2[:,0])<.004)&(hv2[:,1]<nose[1]-.018)&(hv2[:,1]>nose[1]-.055)];ym=nose[1]-.036
    box=(1-ss(.026,.034,ax))*(1-ss(.016,.022,np.abs(y-ym)))*(z>eye[2]-.01);ref=np.median(a[(box>.5)|((ax<.04)&(np.abs(y-ym)<.03)&(z>eye[2]))]);lipk=box*a;pk=np.percentile(a[box>.8],96) if (box>.8).any() else 150;bas=np.percentile(a[(box>.05)],25);lips=ss(bas+(pk-bas)*.30,bas+(pk-bas)*.58,a)*box
    L1=[np.unique(h.faces(f'helper-l-eyelashes-{i}')[0]) for i in(1,2)];L1=[V[q] for q in L1];up=L1[int(L1[1][:,1].mean()>L1[0][:,1].mean())]
    ul=up[np.argsort(np.hypot(up[:,0]-ex,up[:,2]-eye[2]))];rad=np.linalg.norm(up-eye,axis=1);root=up[rad<np.median(rad)]
    p2=np.stack([ax,y,z],-1);t=cKDTree(root);dl=t.query(p2.reshape(-1,3))[0].reshape(ax.shape);fr=ss(eye[2]-.030,eye[2]-.006,z)
    liner=np.clip(1-ss(.0010,.0032,dl),0,1)*fr*(y>ey-.004);dx=ax-ex;yy=y-ey;wing=np.exp(-((yy-(.0045+.42*(dx-.016)))/.0022)**2)*ss(.012,.018,dx)*(1-ss(.028,.034,dx))*fr;liner=np.maximum(liner,wing*0)
    lid=np.exp(-(dx/.0205)**4)*ss(.000,.006,yy)*(1-ss(.012,.0235,yy))*fr;smoky=np.exp(-((dx-.004)/.027)**4)*ss(-.012,.004,yy)*(1-ss(.014,.030,yy))*fr
    blush=np.exp(-(((ax-.056)/.024)**2+((y-(ey-.036+.42*(ax-.05)))/.017)**2))*fr;hl=np.exp(-(((ax-.052)/.014)**2+((y-(ey-.020+.3*(ax-.05)))/.006)**2))*fr+np.exp(-((ax/.0035)**2))*(yy<-.004)*(yy>-.038)*(z>eye[2]+.012)*.8
    sk=np.array(ank['skull']);cc=np.array([0,top-.098,(sk[1]+sk[2])/2-.004]);qq=np.stack([x,y-cc[1],z-cc[2]],-1);az=np.abs(np.arctan2(qq[...,0],qq[...,2]))/np.pi;el=np.arcsin(np.clip(qq[...,1]/(np.linalg.norm(qq,axis=-1)+1e-9),-1,1));ln=.60-.22*ss(.08,.28,az)-.30*ss(.28,.40,az)-.95*ss(.50,.74,az);scalp=ss(-.03,.09,el-ln)*mk;fre=np.exp(-((ax/.052)**4+((y-(ey-.024))/.017)**2))*fr
    rng=np.random.default_rng(4);dots=np.zeros(ax.shape,np.uint8)
    for _ in range(14000):
        i,j=rng.integers(0,CH//2),rng.integers(0,CW//2)
        if fre[i,j]>rng.random()*.9:cv2.circle(dots,(int(j)*8,int(i)*8),int(rng.uniform(4,11)),int(rng.uniform(90,220)),-1,cv2.LINE_AA,3)
    def pad(q):
        q=(q*255).clip(0,255).astype(np.uint8);k=cv2.dilate(q,np.ones((5,5)));return np.where(mk,q,k)
    A=np.dstack([pad(lips),pad(lid),pad(liner)]);B2=np.dstack([pad(blush),pad(scalp),cv2.GaussianBlur(dots,(0,0),.7)]);
    us=np.linspace(0,1,40);w_=eye[0];
    def brow(shape):
        x0,y0,x1,y1,x2,y2,th0,th1=shape;bx=(1-us)**2*x0+2*us*(1-us)*x1+us**2*x2;by=(1-us)**2*y0+2*us*(1-us)*y1+us**2*y2;P2=np.stack([ax.ravel()-ex,y.ravel()-ey],1);dd,ii=cKDTree(np.stack([bx,by],1)).query(P2);t=us[ii];th=(th0*(1-t)**.75+th1*t)*(.55+.45*ss(0,.10,t));m=(1-ss(th*.62,th*1.05,dd))*(.70+.30*ss(0,.35,t));str_=.80+.20*np.sin((P2[:,0]*1.0+P2[:,1]*1.6)*2600);return (m*str_).reshape(ax.shape)*ss(eye[2]-.045,eye[2]-.015,z)
    sh=[(-.0195,.0235,.006,.0400,.0310,.0260,.0042,.0009),(-.0185,.0240,.008,.0400,.0310,.0255,.0028,.0007),(-.0195,.0255,.004,.0345,.0310,.0275,.0044,.0011),(-.0190,.0225,.012,.0450,.0320,.0260,.0036,.0008),(-.0180,.0245,.006,.0365,.0290,.0260,.0033,.0010),(-.0200,.0235,.005,.0390,.0315,.0255,.0058,.0014)]
    if not fem:sh=[(-.0170,.0190,.004,.0275,.0265,.0190,.0048,.0016),(-.0165,.0190,.004,.0265,.0260,.0190,.0036,.0012),(-.0175,.0185,.004,.0255,.0270,.0200,.0056,.0020),(-.0170,.0185,.008,.0300,.0270,.0185,.0046,.0014),(-.0165,.0195,.004,.0265,.0250,.0195,.0040,.0014),(-.0180,.0185,.004,.0265,.0275,.0185,.0066,.0024)]
    BR=[brow(q) for q in sh];Image.fromarray(np.vstack([np.dstack([pad(q) for q in BR[:3]]),np.dstack([pad(q) for q in BR[3:]])])[:,:]).save(OUT+g+'_bryn.webp',quality=92)
    C2=np.dstack([pad(smoky),pad(hl.clip(0,1)),pad(mk*1.)]);Image.fromarray(np.hstack([A,B2,C2])).resize((CW//2*3,CH//2)).save(OUT+g+'_mask.webp',quality=92)
    import malning;px2,mk2=raster(Hq,HF,V[Hv],CW,CH);malning.spara(px2,mk2.astype(float),None,eye,nose,ym,g,OUT)
    # ---------- hudtoner
    pb,mb=raster(uvv,T3,V[vi],1024,1024);yy,xx=pb[...,1],np.abs(pb[...,0]);aw=raster(uvv,T3,np.stack([W[vi][:,ARM].sum(1),W[vi][:,LEG['l']+LEG['r']].sum(1)],1),1024,1024)[0]
    yt=d.J['upperarm_l'][1]-.085;suit=ss(yt+.002,yt-.002,yy) if 0 else (1-ss(yt-.0015,yt+.0015,yy))*ss(d.yc-.032,d.yc-.028,yy)*(1-ss(.35,.42,aw[...,0]))*mb;suit=cv2.dilate(suit.astype(np.float32),np.ones((3,3)))
    lum=lambda im:cv2.cvtColor(im,cv2.COLOR_RGB2LAB).astype(np.float32)
    ld=lambda n:np.asarray(Image.open(D+f'skins/textures/young_{n}.png').convert('RGB'))
    l1=lum(ld(f'lightskinned_{x_(g)}_diffuse'));l2=lum(ld(f'lightskinned_{x_(g)}_diffuse3'));dk=lum(ld(f'darkskinned_{x_(g)}_diffuse'));med=lambda q:np.median(q[300:900,400:900].reshape(-1,3),0);TN=dict(s1=(l1,(212,141,145)),s2=(l1,(200,146,151)),s3=(l2,(190,144,155)),s4=(l2,(162,146,156)),s5=(dk,(124,146,150)),s6=(dk,(84,141,142)))
    for k,(src,to) in TN.items():
        c=np.array(to,float);im=src.copy();md=med(src);bl=cv2.GaussianBlur(im,(0,0),14);fi=cv2.GaussianBlur(im,(0,0),2.2);P2=(im-im) 
        d1=np.clip(fi-bl,-26,26)*np.array([.75,.6,.6]);d0=np.clip(bl-md,-30,30)*np.array([.22,.35,.30]);im=c+d0+d1*.55
        if src is dk:
            hi=ss(0,1,np.zeros(1));
        rgb=cv2.cvtColor(im.clip(0,255).astype(np.uint8),cv2.COLOR_LAB2RGB);cr=rgb[int(Y0*2048):int(Y1*2048),int(X0*2048):2048];Image.fromarray(cv2.resize(cr,(CW,CH),interpolation=cv2.INTER_CUBIC)).save(f'{OUT}{g}_{k}_a.webp',quality=86)
        b=cv2.resize(rgb,(1024,1024),interpolation=cv2.INTER_AREA).astype(np.float32);fl=np.median(b[180:400,200:440].reshape(-1,3),0);b=b*(1-suit[...,None])+fl*suit[...,None];Image.fromarray(np.dstack([b,255-suit*110]).clip(0,255).astype(np.uint8)).save(f'{OUT}{g}_{k}_k.webp',quality=86,exact=True)
    return A,B2,C2
def x_(g):return 'female' if g=='f' else 'male'
def tex():
    for n,s in(('afro01',1024),('bob01',1024),('bob02',1024),('braid01',1024),('long01',1024),('ponytail01',1024),('short01',1024),('short02',1024),('short03',1024),('short04',1024)):
        im=Image.open(glob.glob(D+f'hair/{n}/*diffuse.png')[0]).convert('RGBA').resize((s,s),Image.LANCZOS);a=np.asarray(im).astype(np.float32);L=a[...,:3]@np.array([.3,.59,.11],np.float32);m=a[...,3]>100;lo=cv2.GaussianBlur(np.where(m,L,0),(0,0),60)/np.maximum(cv2.GaussianBlur(m.astype(np.float32),(0,0),60),1e-3);q=L/np.maximum(lo,8);q=(q**.75*165).clip(20,255);Image.fromarray(np.dstack([q,q,q,a[...,3]]).astype(np.uint8)).save(OUT+f'har_{n}.webp',quality=86)
    for i,n in enumerate((1,6,8,3,10,12)):Image.open(D+f'eyebrows/eyebrow{n:03}/eyebrow{n:03}.png').convert('RGBA').resize((256,256),Image.LANCZOS).save(OUT+f'bryn{i}.webp',quality=90)
    for i,n in enumerate((1,3,4)):Image.open(D+f'eyelashes/eyelashes{n:02}/eyelashes{n:02}.png').convert('RGBA').save(OUT+f'frans{i+1}.webp',quality=90)
    # stora ögon med mörk ring, strålar och ljusglimt
    COLS=dict(blue=('#3f8fe0','#16346e','#a8dcff'),ice=('#9fd4ee','#3a6c92','#eefaff'),deepblue=('#2f55c4','#0e1a50','#7fa6ff'),bluegreen=('#2fb0a8','#0d4a52','#a6f5e2'),green=('#5aa83e','#1d4a1c','#d2f08a'),grey=('#8b95a6','#343c4c','#e2e8f2'),brownlight=('#b8763a','#4a2410','#f5c582'),brown=('#7a4424','#2a120a','#c98a54'))
    hx=lambda c:np.array([int(c[i:i+2],16) for i in(1,3,5)],float)
    for n,(c,dk,lt) in COLS.items():
        N_=1024;Y,X=np.mgrid[0:N_,0:N_]/N_;im=np.ones((N_,N_,3))*np.array([250,246,244])
        for cx,cy in((.705,.295),(.2925,.705)):
            r=np.hypot(X-cx,Y-cy);a=np.arctan2(Y-cy,X-cx);R=.158;im=np.where((r<.30)[...,None],im-np.array([14,26,26])*ss(.20,.30,r)[...,None],im);q=r/R
            st=.5+.25*np.sin(a*46+3*np.sin(a*7))+.25*np.sin(a*83+1.3);vert=np.clip((Y-cy)/R*.5+.5,0,1);col=hx(c)*(.62+.55*vert)[...,None]+(hx(lt)-hx(c))*(ss(.35,1.,vert)*ss(.42,.75,q)*(1-ss(.80,.95,q))*(.45+.55*st))[...,None];col=col+(hx(dk)-col)*np.clip(ss(.74,1.,q)+.55*(1-ss(.42,.62,q))+.35*(1-ss(.0,.5,vert)),0,1)[...,None];col=col*(1-ss(.46,.40,q))[...,None] if 0 else np.where((q<.44)[...,None],np.array([10,7,9.]),col)
            m=(1-ss(.965,1.035,q))[...,None];im=im*(1-m)+col.clip(0,255)*m
            for gx,gy,gr in((-.36,-.40,.20),(.34,.36,.09)):gl=(1-ss(.8,1.1,np.hypot(X-cx-gx*R,Y-cy-gy*R)/(gr*R)))[...,None]*(.96 if gr>.1 else .6);im=im*(1-gl)+255*gl
        Image.fromarray(im.clip(0,255).astype(np.uint8)).resize((512,512),Image.LANCZOS).save(OUT+f'oga_{n}.webp',quality=92)
if __name__=='__main__':
    r=run('f') if '--utan-bilder' in sys.argv or tex() is None else 0;run('m');cv2.imwrite('/tmp/m.png',cv2.resize(np.hstack([q[...,::-1] for q in r]),None,fx=.8,fy=.8));os.system(f'ls -la {OUT}| head -60')
