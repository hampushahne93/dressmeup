from sew import *
bi=lambda *n:[BONES.index(x) for x in n]
ARM=[i for i,b in enumerate(BONES) if any(k in b for k in('arm','hand','thumb','index','middle','ring','pinky'))]
LEG={s:bi('thigh_'+s,'calf_'+s,'foot_'+s,'ball_'+s) for s in 'lr'}
def onehot(*kv):
    w=np.zeros(len(BONES))
    for b,x in kv:w[BONES.index(b)]=x
    return w
def attrs(m,**k):
    for a,v in k.items():m.A[a]=np.full(len(m.V),v,float) if np.isscalar(v) else v
    return m
# ---------- urringning: >0 = tyg kvar
def neckline(d,kind,V,depth=0):
    x=np.abs(V[:,0]);y=V[:,1];sx=V[:,0]*1;J=d.J;yn=J['neck_01'][1];xs=J['upperarm_l'][0];ys=J['upperarm_l'][1];k=xs/.162;zf=ss(-.045,.0,V[:,2]-J['neck_01'][2]+.005);yb=ys-.13+depth
    def ell(w,df,db,y0=yn+.005):
        dp=db+(df-db)*zf;return np.minimum(np.where(y>y0,x/w-1,np.sqrt((x/w)**2+((y-y0)/dp)**2)-1)*.06,yn-.012-y)
    if kind=='crew':return ell(.074*k,.075,.03)
    if kind=='scoop':return ell(.095*k,.13+depth,.06)
    if kind=='boat':return ell(.125*k,.062,.05)
    if kind=='polo':return yn+.075-y
    if kind=='mock':return yn+.03-y
    if kind=='v' or kind=='deepv':
        yv=ys-(.075 if kind=='v' else .125)+.0;w=.082*k;f=np.where(y>yv,x-w*np.clip((y-yv)/(yn-.01-yv),0,1),yv-y+x*.0+.002);return np.minimum(1,np.where(zf>.5,f,ell(.082*k,.05,.035)))
    if kind=='square':
        yq=ys-.055;f=np.maximum(x-.092*k,yq-y);b=np.maximum(x-.092*k,yn-.05-y);return b+(f-b)*zf
    top=ys-.062
    if kind=='heart':
        yy=top-.012+zf*(.030*np.exp(-((x-.078*k)/.042)**2)-.012*np.exp(-(x/.03)**2))-(1-zf)*.03+depth;return yy-y
    if kind=='straight':return top-.004-(1-zf)*.03+depth-y
    if kind=='halter':
        w0,w1=.052*k,.135*k;yt=top-.03;t=np.clip((y-yt)/(yn-.01-yt),0,1);f=np.where(y>yt,w1+(w0-w1)*t**.75-x,.05);fb=top-.075-y;return np.where(zf>.5,np.minimum(f,yn+.022-y),np.where(y>yn-.035,yn+.022-y,fb))
    if kind=='one':return (top+.012+(V[:,0]+.10*k)*.62*(1)+np.where(V[:,0]>.09*k,.1,0))-y-(1-zf)*.0
    if kind=='off':return ys-.052-y+.0*x
    raise ValueError(kind)
STRAPLESS={'heart','straight'}
def armhole(d,V,inn=0.):
    J=d.J;xs,ys=J['upperarm_l'][:2];x=np.abs(V[:,0]);y=V[:,1];return np.where(y>ys-.16,xs-.012-inn+.10*np.clip(ys-y,0,.2)*1.1-x,.05)
def torso(d,neck='crew',sleeve=0,ybot=None,ease=.006,shape=None,armease=None,depth=0,inn=0):
    """överdel av måttytan. sleeve: 0 ingen, 1 = armbåge, 2 = handled"""
    V=d.TV.copy();N=d.TN;F=tri(d.TQ);aw=ss(.3,.9,d.TW[:,ARM].sum(1));s,r,ax=d.armpos(V);e=ease+(0 if armease is None else (armease-ease)*aw);V00=V;e=e*np.ones(len(V))
    if ease>.007 and neck not in('polo','mock','halter'):e=.0065+(e-.0065)*ss(.0,.8,neckline(d,neck,V,depth)/.06)
    V=V+N*e[:,None]
    if shape is not None:
        k=1+(shape(np.maximum(s,0))-1)*aw*ss(-.05,.12,s);V=ax*(aw>0)[:,None]+(V-ax*(aw>0)[:,None])*np.where(aw>0,k,1)[:,None]
    m=Mesh(V,F,d.TW,s=np.where(aw>.02,s,-1.),aw=aw,ty=d.TV[:,1].copy(),ox=V00[:,0].copy(),oz=V00[:,2].copy());ybot=d.yw if ybot is None else ybot
    m=m.clip(m.V[:,1]-ybot);B0=m.V
    if sleeve<=0:m=m.clip(np.minimum(armhole(d,m.V,inn),np.where((m.A['aw']>.5)&(m.V[:,1]<d.J['upperarm_l'][1]-.10),-.05,.05)))
    elif sleeve<1.97:
        m=m.clip(np.where(m.A['aw']>.4,sleeve-m.A['s'],.3))
    m=m.clip(neckline(d,neck,np.stack([m.A['ox'],m.A['ty'],m.A['oz']],1),depth))
    for q in('ox','oz'):del m.A[q]
    return m.weld()
def loops(m):
    e=np.vstack([m.F[:,[0,1]],m.F[:,[1,2]],m.F[:,[2,0]]]);k=e[:,0]*10**7+e[:,1];r=e[:,1]*10**7+e[:,0];b=e[~np.isin(k,r)];nx={a:c for a,c in b};out=[]
    while nx:
        a=next(iter(nx));L=[a];c=nx.pop(a)
        while c in nx:L.append(c);c=nx.pop(c)
        out.append(L)
    return sorted(out,key=len,reverse=True)
# ---------- kjol: rutnät runt kroppen
def ring(d,y,N,off=.006,cz=0,legs=False):
    th=np.arange(N)/N*2*np.pi;R=np.linspace(.0,.42,211);D=np.stack([np.sin(th),0*th,np.cos(th)],1);X=(D[:,None]*R[None,:,None]+[0,y,cz]).reshape(-1,3);s=d.dist(X).reshape(N,-1);ins=(s<off)&(R[None]<.26);r=np.where(ins.any(1),R[ins.shape[1]-1-np.argmax(ins[:,::-1],1)],0.)
    P=D*r[:,None]
    if legs or True: # spänn över gluggen mellan benen: konvext hölje
        from scipy.spatial import ConvexHull
        p=P[:,[0,2]];h=ConvexHull(p+1e-9*np.arange(N)[:,None]);n,o=h.equations[:,:2],h.equations[:,2];q=np.stack([np.sin(th),np.cos(th)],1)@n.T;t=np.where(q>1e-6,-o[None]/np.maximum(q,1e-6),9);r=t.min(1)
    return r
def skirt(d,y0=None,y1=.6,flare=.25,N=120,wave=(0,8),start=0,fit=.0075,hug=1.,hold=0.,grav=6,steps=110,follow=.55,length=None,slit=None,pleat=0,r0=None,cz=None,bulge=0,thick=.005,loose=1.,row=.018,seed=1,sim=True,to=None):
    y0=d.yw if y0 is None else y0;cz=d.J['spine_01'][2]*.6 if cz is None else cz;L=y0-y1;M=max(6,int(L/row));l=np.linspace(0,1,M+1)*L;th=np.arange(N)/N*2*np.pi;rng=np.random.default_rng(seed)
    top=ring(d,y0,N,fit,cz) if r0 is None else r0;R=np.zeros((M+1,N));Rb=[];mx=np.zeros(N)
    for i in range(M+1):
        rb=ring(d,max(y0-l[i],.14),N,fit,cz);mx=np.maximum(mx,rb) if hug<1 else rb;Rb.append(mx if hug<1 else rb)
    Rb=np.array(Rb);fl=np.array([flare(q) if callable(flare) else flare*max(0,q-start) for q in l]);b=bulge*np.sin(np.clip(l/max(L,1e-6),0,1)*np.pi)**.8
    R=np.maximum(Rb,top[None]*1.+fl[:,None]*(1 if not callable(flare) else 1)+b[:,None]) if r0 is not None or hug<1 else Rb+fl[:,None]+b[:,None]
    ph=rng.uniform(0,6.28,4);am,nw=wave;g=ss(0,.35,l/L)[:,None] if start==0 else ss(start,start+.25,l)[:,None]
    w=am*g*(np.sin(nw*th+ph[0])+.45*np.sin((nw*1.7//1)*th+ph[1])+.3*np.sin((nw//2+1)*th+ph[2]))[None]
    if pleat:tr=np.abs(((th/(2*np.pi)*pleat)%1)-.5)*4-1;w=w+(.0035+.013*ss(0,.5,l/L))[:,None]*tr[None]
    R=np.maximum(R+w,Rb+.001);D=np.stack([np.sin(th),0*th,np.cos(th)],1)
    # längden mäts längs tyget
    LL=np.ones(N) if length is None else np.array([length(t) for t in th]);dl=L/M;dR=np.diff(R.mean(1),prepend=R.mean(1)[0]);dy=np.sqrt(np.maximum(dl**2-np.minimum(np.abs(dR),dl*.92)**2,1e-8));Y=y0-np.cumsum(np.r_[0,dy[1:]])[:,None]*LL[None]
    if to is not None:Y=y0-(y0-Y)*(y0-to)/(y0-Y.min())
    Ri=R if length is None else np.array([np.interp(l*LL[j],l,R[:,j]) for j in range(N)]).T
    V=(D[None]*Ri[:,:,None]+np.array([0,0,cz]));V[:,:,1]=Y;idx=np.arange((M+1)*N).reshape(M+1,N);a,b_,c,e=idx[:-1],np.roll(idx,-1,1)[:-1],np.roll(idx,-1,1)[1:],idx[1:];Fq=np.stack([a,e,c,b_],-1).reshape(-1,4)
    V=V.reshape(-1,3);u=np.tile(th/(2*np.pi),M+1);v=np.repeat(l,N)
    if slit is not None:
        j0=int(slit[0]/360*N)%N;V=np.vstack([V,V[idx[:,j0]]]);k0=int(slit[1]*M);nj=np.r_[np.arange((M+1)*N),np.zeros(M+1,int)];dup=np.arange((M+1)*N,(M+1)*N+M+1);u=np.r_[u,u[idx[:,j0]]];v=np.r_[v,v[idx[:,j0]]]
        rows=np.arange(M).repeat(N);cols=np.tile(np.arange(N),M);w_=(cols==(j0-1)%N)&(rows>=k0)
        for k in np.where(w_)[0]:
            i=rows[k];Fq[k]=[Fq[k][0],Fq[k][1],dup[i+1],dup[i] if i>k0 else idx[i,j0]]
    y=V[:,1];kT=follow*ss(d.yh+.05,d.yk+.02,-y*1+0) if 0 else (follow*(1-ss(d.yk+.03,d.yh+.06,y)) if y1<.55 or hold>=.1 else 1.*(1-ss(d.yh-.17,d.yh+.06,y)));kC=.45*follow*(1-ss(d.ya,d.yk-.03,y));sl=ss(-.13,.13,V[:,0]);W_=np.zeros((len(V),len(BONES)));pv,s1,s2,tl,tr_,cl,cr=bi('pelvis','spine_01','spine_02','thigh_l','thigh_r','calf_l','calf_r')
    up=ss(d.J['pelvis'][1]+.02,d.yw+.03,y);W_[:,pv]=(1-kT)*(1-up);W_[:,s1]=(1-kT)*up;W_[:,tl]=kT*sl*(1-kC);W_[:,tr_]=kT*(1-sl)*(1-kC);W_[:,cl]=kT*sl*kC;W_[:,cr]=kT*(1-sl)*kC
    F=np.vstack([Fq[:,[0,1,2]],Fq[:,[0,2,3]]]);F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])];F,V,W_,u,v,iv=compact(F,V,W_,u,v,np.arange(len(V)))
    m=Mesh(V,F,W_,u=u,v=v,chart=np.full(len(V),1.),loose=loose*np.clip((y0-V[:,1])/1.,0,1)**1.35*(1-.45*min(1,follow)))
    circ=2*np.pi*R[M//2].mean();m.per=max(1,round(circ/.24))*.24;m.N=N
    if sim:
        pin=np.full(len(V),hold);pin[iv<N]=1;pin[(iv>=N)&(iv<2*N)]=max(.5,hold);d.drape(m,thick=thick,grav=grav,steps=steps,pin=pin,bend=.35);
        u,c,_=m.edges();A=sp.csr_matrix((np.ones(len(u)*2),(np.r_[u[:,0],u[:,1]],np.r_[u[:,1],u[:,0]])),(len(m.V),)*2);dg=np.asarray(A.sum(1)).ravel()[:,None];kk=np.where(iv<2*N,0,.5 if not pleat else .12)[:,None]
        for _ in range(4):m.V=m.V*(1-kk)+kk*(A@m.V)/dg
        m.V[:,1]=np.maximum(m.V[:,1],.012+.004*np.sin(th[iv%N if len(iv) else 0]*7))
    m.bottomR=(np.arange((M+1)*N)[-N:]);return m
def lastring(m,cz=0):
    y=m.V[:,1];L=[l for l in loops(m)];l=min(L,key=lambda q:y[q].mean());p=m.V[l];return p
def polar(p,N,cz):
    t=np.arctan2(p[:,0],p[:,2]-cz)%(2*np.pi);o=np.argsort(t);r=np.hypot(p[:,0],p[:,2]-cz);return np.interp(np.arange(N)/N*2*np.pi,np.r_[t[o]-2*np.pi,t[o],t[o]+2*np.pi],np.tile(r[o],3))
def extend(d,m,y1,flare=0.,follow=.75,wave=(0,6),start=0.):
    """fortsätt en överdel nedåt i samma tyg"""
    L=min(loops(m),key=lambda q:m.V[q][:,1].mean());p=m.V[L];y0=p[:,1].mean();cz=d.J['spine_01'][2]*.6;N=96;r=polar(p,N,cz)
    s=skirt(d,y0,y1,flare=flare,N=N,r0=r,cz=cz,follow=follow,wave=wave,sim=False,start=start,hug=.5)
    # sy ihop: dra överdelens kant till kjolens första rad
    t=cKDTree(s.V[:N]);dd,i=t.query(p);m.V[L]=s.V[i];us=np.unique(i);ej=np.setdiff1d(np.arange(N),us);s.V[ej]=s.V[us[cKDTree(s.V[us]).query(s.V[ej])[1]]] if len(ej) else s.V[ej];s.A['v']+=0;s.A['chart'][:]=0
    j=join(m,s);j.A['sk']=np.r_[np.zeros(len(m.V)),np.ones(len(s.V))];j=j.weld(1e-5);add=[]
    for l in loops(j): # små glipor i midjesömmen sys igen
        q=j.V[l]
        if 2<len(l)<40 and np.abs(q[:,1]-y0).max()<.03 and np.ptp(q[:,0])<.12:
            f=np.array([[l[0],l[i],l[i+1]] for i in range(1,len(l)-1)]);n=np.cross(j.V[f[:,1]]-j.V[f[:,0]],j.V[f[:,2]]-j.V[f[:,0]]).sum(0);c=q.mean(0)-[0,0,cz]
            add.append(f if n@(c*[1,0,1])>0 else f[:,::-1])
    if add:j.F=np.vstack([j.F]+add)
    return j
# ---------- byxor
def pants(d,y1=.09,ease=.007,flare=lambda t:0.,rise=None,seat=0,steps=90,grav=5):
    y0=d.yw if rise is None else rise;V=d.TV.copy();N=d.TN.copy();l=[];
    lw={s:d.TW[:,LEG[s]].sum(1) for s in 'lr'};V0=V+N*(ease+seat*np.exp(-((V[:,1]-d.yh)/.12)**2))[:,None]
    for s in 'lr':
        a,b,c=d.J['thigh_'+s],d.J['calf_'+s],d.J['foot_'+s];y=V[:,1];ax=np.where((y>b[1])[:,None],b+(a-b)*np.clip((y-b[1])/(a[1]-b[1]),0,1)[:,None],c+(b-c)*np.clip((y-c[1])/(b[1]-c[1]),-1,1)[:,None]);t=np.clip((d.yc-.03-y)/(d.yc-.03-d.ya),0,1.1);side=(V[:,0]>0)==(a[0]>0);q=V0-ax;q[:,1]=0;r=np.linalg.norm(q,axis=1)+1e-9;add=np.array([flare(z) for z in t])*(t>0)*side;V0=V0+q/r[:,None]*add[:,None]
    aw=d.TW[:,ARM].sum(1);m=Mesh(V0,tri(d.TQ),d.TW,aw=aw).clip(.4-aw);m=m.clip(y0-m.V[:,1]);cu=max(y1,.088);m=m.clip(m.V[:,1]-cu).weld()
    if y1<cu:yk=d.yk;y=m.V[:,1];m.V[:,1]=np.where(y<yk,yk-(yk-y)*(yk-y1)/(yk-cu),y)
    pin=ss(y0-.03,y0-.005,m.V[:,1]);d.drape(m,thick=.006,grav=grav,steps=steps,pin=pin,goal=None);m=m.clip(m.V[:,1]-.010).weld();return attrs(m,loose=0.)
# ---------- måttuppgifter för tyget: rutor i meter
def charts(d,m):
    """tygets koordinater (meter) och sömmar: bål, varje ärm och varje ben för sig"""
    n=len(m.V);aw=m.W[:,ARM].sum(1);lw=m.W[:,LEG['l']+LEG['r']].sum(1);F=m.F;ch=np.zeros(len(F),int);fa=aw[F].mean(1);x=m.V[F].mean(1)[:,0];isS=m.A.get('chart',np.zeros(n))[F].min(1)>.5;skk=m.A.get('sk',np.zeros(n))[F].max(1)>0;ch[fa>.5]=np.where(x[fa>.5]>0,1,2);fl=(lw[F].mean(1)>.55)&(m.V[F].mean(1)[:,1]<d.yc)&~isS&~skk;ch[fl]=np.where(x[fl]>0,3,4);ch[isS]=5
    if m.A.get('fix') is not None:ch[m.A['fix'][F].min(1)>.5]=6
    s,r,ax=d.armpos(m.V);UV=np.zeros((n,2))
    outV=[];outF=[];uv=[];off=0
    for c in np.unique(ch):
        f=F[ch==c];u_,inv=np.unique(f,return_inverse=True);inv=inv.reshape(f.shape);V=m.V[u_]
        if c==0:
            cz=d.J['spine_02'][2];th=np.arctan2(V[:,0],V[:,2]-cz);rad=.14;v=-V[:,1]
        elif c in(1,2):
            a,b,h=d.arm[c-1];D=(h-a)/np.linalg.norm(h-a);e1=np.cross(D,[0,0,1.]);e1/=np.linalg.norm(e1);e1*=np.sign(e1[1]);e2=np.cross(D,e1);p=V-ax[u_];th=np.arctan2(p@e2,p@e1);rad=.0573;v=np.where(s[u_]<1,s[u_]*np.linalg.norm(b-a),np.linalg.norm(b-a)+(s[u_]-1)*np.linalg.norm(h-b))
        elif c in(3,4):
            sd='lr'[c-3];a,b=d.J['thigh_'+sd],d.J['foot_'+sd];t=(V[:,1]-b[1])/(a[1]-b[1]);cx=b[0]+(a[0]-b[0])*t;czz=b[2]+(a[2]-b[2])*t+.01;th=np.arctan2((V[:,0]-cx)*(1 if c==3 else -1),V[:,2]-czz);th=(th+np.pi/2+np.pi)%(2*np.pi)-np.pi;th-=np.pi/2;rad=.0764;v=-V[:,1]
        elif c==5:
            U=m.A['u'][u_];th=U*2*np.pi-np.pi;rad=getattr(m,'per',.96)/(2*np.pi);v=m.A['v'][u_]
        else:th=V[:,0]*0;rad=1;v=V[:,1]
        if c==6:q=np.stack([m.A['fu'][u_],m.A['fv'][u_]],1);outV.append(u_);outF.append(inv+off);uv.append(q);off+=len(u_);continue
        T=th[inv];wrap=(T.max(1)-T.min(1))>np.pi;inv=inv.copy();T0=T.copy()
        # dubblera punkterna i sömmen
        mid=0. if c!=3 and c!=4 else -np.pi/2;hi=(T<mid)&wrap[:,None];ex,ei=np.unique(inv[hi],return_inverse=True);inv[hi]=len(u_)+ei.ravel();q=np.stack([np.r_[th,th[ex]+2*np.pi]*rad,np.r_[v,v[ex]]],1);uu=np.r_[u_,u_[ex]];outV.append(uu);outF.append(inv+off);uv.append(q);off+=len(uu)
    ix=np.concatenate(outV);return ix,np.vstack(outF),np.vstack(uv)
def edge(m,only=None):
    b=m.border()
    if only is not None:b=b[only(m.V[b])]
    if not len(b):return np.full(len(m.V),.06)
    return np.minimum(cKDTree(m.V[b]).query(m.V)[0],.06)
def lip(m,depth=.012,t=.0035):
    """vik in kanten så att tyget får tjocklek"""
    N=normals(m.V,m.F)
    for L in loops(m):
        if len(L)<6:continue
        n=len(m.V);L=np.array(L);p=m.V[L];nx=np.roll(p,-1,0)-np.roll(p,1,0);nx/=np.linalg.norm(nx,axis=1,keepdims=True)+1e-9;inw=np.cross(N[L],nx);a=p-N[L]*t;b=p-N[L]*t*1.2+inw*depth;k=len(L);i=np.arange(k);j=(i+1)%k;f=[]
        for A,B in((L,n+i),(n+i,n+k+i)):f+=[np.stack([A[j],A,B],1),np.stack([A[j],B,B[j]],1)]
        m.V=np.vstack([m.V,a,b]);m.F=np.vstack([m.F]+f);m.W=np.vstack([m.W,m.W[L],m.W[L]]);
        for q in m.A:m.A[q]=np.concatenate([m.A[q],m.A[q][L],m.A[q][L]])
    return m
# ---------- detaljer som läggs på tyget
def stick(d,P_,src,off=0.):
    """hämta vikter från närmaste punkt på plagget"""
    dd,i=cKDTree(src.V).query(P_);return src.W[i],i
def tube(path,r,k=8,closed=False,flat=1.,N=None):
    p=np.array(path,float);n=len(p);r=np.broadcast_to(r,(n,));t=np.gradient(p,axis=0) if not closed else np.roll(p,-1,0)-np.roll(p,1,0);t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9;up=np.array([0,0,1.]) if N is None else N;a=np.cross(t,up);a/=np.linalg.norm(a,axis=1,keepdims=True)+1e-9;b=np.cross(a,t);th=np.arange(k)/k*2*np.pi
    V=(p[:,None]+(a[:,None]*np.cos(th)[None,:,None]+b[:,None]*np.sin(th)[None,:,None]*flat)*r[:,None,None]).reshape(-1,3);F=[]
    for i in range(n if closed else n-1):
        A=i*k+np.arange(k);B=((i+1)%n)*k+np.arange(k);A2,B2=np.roll(A,-1),np.roll(B,-1);F+=[np.stack([A,B2,B],1),np.stack([A,A2,B2],1)]
    if not closed:
        for e,rv in((0,1),(n-1,0)):
            c=len(V);V=np.vstack([V,p[e]]);A=e*k+np.arange(k);q=np.stack([np.full(k,c),A,np.roll(A,-1)],1);F.append(q[:,::-1] if rv else q)
    return V,np.vstack(F)
def part(V,F,Wt,slot,uvs=None):
    m=Mesh(np.asarray(V,float),np.asarray(F,int),Wt);m.A=dict(fix=np.ones(len(V)),fu=V[:,0].copy() if uvs is None else uvs[:,0],fv=-V[:,1].copy() if uvs is None else uvs[:,1],loose=np.zeros(len(V)));m.slot=slot;return m
def surf(src,P_,off):
    """lägg punkter på plaggets yta"""
    N=normals(src.V,src.F);k=min(4,len(src.V));dd,i=cKDTree(src.V).query(P_,k=k);w=1/(dd+1e-4)**2;w/=w.sum(1,keepdims=True);q=(src.V[i]*w[:,:,None]).sum(1);n=(N[i]*w[:,:,None]).sum(1);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9;h=((P_-q)*n).sum(1,keepdims=True);return P_-n*h+n*off,n,(src.W[i]*w[:,:,None]).sum(1)
def front(src,x,y):
    """främsta punkten på plagget vid (x,y)"""
    q=np.hypot(src.V[:,0]-x,src.V[:,1]-y)-src.V[:,2]*.25;m=src.V[:,2]>0;i=np.where(m)[0][np.argmin(q[m])];return np.array([x,y,src.V[i][2]])
def buttons(src,xs,ys,r=.0065,slot='metal'):
    M=[]
    for x,y in zip(np.broadcast_to(xs,np.shape(ys)),ys):
        p,n,w=surf(src,front(src,x,y)[None],.001);k=12;th=np.arange(k)/k*6.2832;n=n[0];a=np.cross(n,[0,1,0]);a/=np.linalg.norm(a);b=np.cross(n,a);c=lambda q,h:p[0]+n*h+(a[None]*np.cos(th)[:,None]+b[None]*np.sin(th)[:,None])*q
        V=np.vstack([c(r,0),c(r,.0022),c(r*.8,.0032),c(r*.55,.0022),[p[0]+n*.002]]);F=[]
        for q in range(3):A=q*k+np.arange(k);B=A+k;F+=[np.stack([A,B,np.roll(B,-1)],1),np.stack([A,np.roll(B,-1),np.roll(A,-1)],1)]
        A=3*k+np.arange(k);F.append(np.stack([A,np.full(k,4*k),np.roll(A,-1)],1));F=np.vstack(F);
        if (np.cross(V[F[0,1]]-V[F[0,0]],V[F[0,2]]-V[F[0,0]])@(V[F[0]].mean(0)-p[0]))<0:F=F[:,::-1]
        M.append(part(V,F,np.repeat(w,len(V),0),slot))
    r=join(*M);r.slot=slot;return r
def ribbon(src,path,w,off=.002,slot='trim',t=.0025,wfun=None,closed=False):
    """platt band längs en linje på plagget"""
    P_=np.array(path,float);p,n,wt=surf(src,P_,off);n_=len(p);tn=(np.roll(p,-1,0)-np.roll(p,1,0)) if closed else np.gradient(p,axis=0);tn/=np.linalg.norm(tn,axis=1,keepdims=True)+1e-9;s=np.cross(n,tn);W_=np.full(n_,w) if wfun is None else np.array([wfun(i/(n_-1)) for i in range(n_)]);pr=[(-.5,0),(-.46,1),(-.2,1.25),(.2,1.25),(.46,1),(.5,0)];V=np.vstack([p+s*(a*W_)[:,None]+n*(b*t) for a,b in pr]);k=len(pr);F=[]
    for q in range(k-1):
        for i in range(n_ if closed else n_-1):a,b=q*n_+i,q*n_+(i+1)%n_;F+=[[a,b,b+n_],[a,b+n_,a+n_]]
    L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))];uv=np.vstack([np.stack([a*W_,L],1) for a,_ in pr]);F=np.array(F);nn=normals(V,F)
    if (nn[2*n_:3*n_]*n).sum()<0:F=F[:,::-1]
    return part(V,F,np.tile(wt,(k,1)),slot,uv)
def hoop(d,src,y,N=72,tilt=0,dy=None):
    """en linje runt midjan"""
    th=np.arange(N)/N*2*np.pi;c=src.V[np.abs(src.V[:,1]-y)<.016];c=c[np.abs(c[:,0])<.24];cz=(c[:,2].max()+c[:,2].min())/2;r=polar(c-[0,0,0],N,cz);r=np.convolve(np.r_[r[-3:],r,r[:3]],np.ones(5)/5,'same')[3:-3];return np.stack([np.sin(th)*r,y+(np.zeros(N) if dy is None else np.array([dy(t) for t in th])),np.cos(th)*r+cz],1)
def belt(d,src,y,w=.03,slot='trim',buckle=True,off=.004):
    M=[ribbon(src,hoop(d,src,y),w,off,slot,.004,closed=True)]
    if buckle:
        p,n,wt=surf(src,front(src,0,y)[None],off+.006);s=w*.72;q=[[-s,-s*.8],[s,-s*.8],[s,s*.8],[-s,s*.8]];pts=[]
        for i in range(4):
            a,b=np.array(q[i]),np.array(q[(i+1)%4]);pts+=[a+(b-a)*t for t in(.12,.5,.88)]
        V,F=tube([[p[0][0]+a,p[0][1]+b,p[0][2]-a*a*2] for a,b in pts],.0032,8,True);M.append(part(V,F,np.repeat(wt,len(V),0),'metal'))
    return M
def bow(src,x,y,size=.06,slot='trim',tails=.12,back=False,z=None):
    p0=front(src,x,y) if not back else np.array([x,y,src.V[(np.abs(src.V[:,1]-y)<.02)&(np.abs(src.V[:,0]-x)<.03)][:,2].min()]);p,n,wt=surf(src,p0[None],.006);p,n=p[0],n[0];n=np.array([0,0,1. if not back else -1]);sx=1 if not back else -1;M=[];A=14;K=9
    for s in(-1,1):
        V=[];
        for i in range(A+1):
            t=i/A;a=t*2*np.pi;ex=(1-np.cos(a))/2;th_=np.sin(a)*.30*size*(ex**.5);h=size*(.16+.62*ex**.8)
            for j in range(K):v=j/(K-1)-.5;V.append(p+np.array([s*sx*size*1.15*ex,v*h*1.1-(.10*size*ex),0])+n*(th_+.22*size*ex*(1-abs(v)*1.0)+.014*size*np.sin(v*19)*(1-ex)*4+.01))
        V=np.array(V);F=[]
        for i in range(A):
            for j in range(K-1):q=i*K+j;F+=[[q,q+K,q+K+1],[q,q+K+1,q+1]]
        M.append(part(V,F,np.repeat(wt,len(V),0),slot))
        if tails:
            V=[];m=16
            for i in range(m+1):
                t=i/m
                for j in range(5):v=j/4-.5;V.append(p+np.array([s*sx*(size*(.12+.55*t)+v*size*(.2+.55*t)),-tails*t-(.02 if j in(0,4) else -.0)*t*(i==m),0])+n*(.008+.012*np.sin(t*5+s)+.006*np.cos(v*6)))
            V=np.array(V);F=[]
            for i in range(m):
                for j in range(4):q=i*5+j;F+=[[q,q+5,q+6],[q,q+6,q+1]]
            q=part(V,F,np.repeat(wt,len(V),0),slot);q.A['loose']=np.clip((p[1]-V[:,1]),0,1)*.5;M.append(q)
    g=np.linspace(0,np.pi*2,13)[:-1];V,F=tube([p+n*(.012+.010*np.cos(a))+np.array([0,np.sin(a)*size*.17,0]) for a in g],size*.14,8,True,flat=.35,N=np.tile([1.,0,0],(12,1)));M.append(part(V,F,np.repeat(wt,len(V),0),slot));r=join(*M);r.slot=slot;return r
def ruffle(src,path,h=.05,amp=.012,n=30,closed=False,slot='main',down=True,out=.35,rows=5):
    P_=np.array(path,float);
    # tätare punkter
    if closed:P_=np.vstack([P_,P_[:1]])
    L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P_,axis=0),axis=1))];K=int(max(24,n*6));t=np.linspace(0,L[-1],K);p=np.stack([np.interp(t,L,P_[:,i]) for i in range(3)],1);q,nn,wt=surf(src,p,.004);nn[:,1]*=.3;nn/=np.linalg.norm(nn,axis=1,keepdims=True);V=[];ph=t/L[-1]*n*2*np.pi
    for r in range(rows+1):
        s=r/rows;V.append(q+np.array([0,-1. if down else 1.,0])*h*s+nn*(out*h*s**1.2+amp*s**.7*np.sin(ph+.7*np.sin(ph*.37)))[:,None])
    V=np.vstack(V);F=[]
    for r in range(rows):
        i=np.arange(K-1)+r*K;F+=[np.stack([i,i+K,i+K+1],1),np.stack([i,i+K+1,i+1],1)]
    m=part(V,np.vstack(F),np.tile(wt,(rows+1,1)),slot,np.stack([np.tile(t*1.4,rows+1),np.repeat(np.arange(rows+1)/rows*h,K)],1));m.A['loose']=np.repeat(np.arange(rows+1)/rows,K)*.05;return m
def loop_near(m,p):
    L=[q for q in loops(m) if len(q)>8];return m.V[min(L,key=lambda q:np.linalg.norm(m.V[q].mean(0)-p))]
def straps(d,src,x=.082,r=.0032,back=.06,w=None):
    M=[];J=d.J;xs=J['upperarm_l'][0]/.162
    for s in(-1,1):
        X=s*x*xs;f=src.V[(np.abs(src.V[:,0]-X)<.014)&(src.V[:,2]>0)];b=src.V[(np.abs(src.V[:,0]-s*back*xs)<.016)&(src.V[:,2]<0)];a=f[np.argmax(f[:,1])];c=b[np.argmax(b[:,1])];pts=[]
        for t in np.linspace(0,1,22):
            q=a*(1-t)+c*t;q[1]+=.5*np.sin(np.pi*t);pts.append(q)
        ys_=d.J['upperarm_l'][1];zz=np.linspace(c[2]-.01,a[2]+.01,60);yy=np.linspace(ys_-.16,ys_+.075,60);g=np.stack(np.meshgrid(zz,yy,indexing='ij'),-1).reshape(-1,2);tt=np.clip((g[:,0]-c[2])/(a[2]-c[2]),0,1);X3=np.stack([c[0]+(a[0]-c[0])*tt,g[:,1],g[:,0]],1);ins=g[d.dist(X3)<.0035];q=np.vstack([ins,[[c[2],c[1]],[a[2],a[1]]]]);q=q[np.argsort(q[:,0]+1e-6*q[:,1])];H=[]
        for p in q:
            while len(H)>1 and (H[-1][0]-H[-2][0])*(p[1]-H[-2][1])-(H[-1][1]-H[-2][1])*(p[0]-H[-2][0])>=0:H.pop()
            H.append(p)
        H=np.array(H);H=H[(H[:,0]>=c[2]-1e-6)&(H[:,0]<=a[2]+1e-6)];l=np.r_[0,np.cumsum(np.hypot(*np.diff(H,axis=0).T))];tq=np.linspace(0,l[-1],34);z=np.interp(tq,l,H[:,0]);y=np.interp(tq,l,H[:,1]);y[1:-1]=.25*y[:-2]+.5*y[1:-1]+.25*y[2:]+.0004;t=(z-c[2])/(a[2]-c[2]);pts=np.stack([c[0]+(a[0]-c[0])*t,y,z],1);pts[0,1]-=.012;pts[-1,1]-=.012
        i=cKDTree(d.BV).query(pts)[1];wt=d.BW[i];gN=d.BN[i]
        if w:V,F=tube(pts,w/2,8,flat=.22,N=gN)
        else:V,F=tube(pts,r,8)
        Wt=np.vstack([np.repeat(wt,8,0),wt[:1],wt[-1:]]);M.append(part(V,F,Wt,'main'))
    q=join(*M);q.slot='main';return q
def collar(d,src,kind='shirt',slot='main'):
    """krage runt halsen: skjorta, rund, kavajslag"""
    J=d.J;yn=J['neck_01'][1];c=np.array([0,yn-.005,J['neck_01'][2]+.012]);n=61;V=[];R0=.066 if d.g=='f' else .078
    for i in range(n):
        a=np.radians(-172+344*i/(n-1))+np.pi;t=abs(i/(n-1)*2-1);dr=np.array([np.sin(a),0,np.cos(a)]);b=c+dr*R0*np.array([1,1,1.08]);yy=.016-.052*t**2.2
        if kind=='shirt':pr=[(0,-.012,0),(.0,.026-.006*t,0),(.006,.032-.006*t,0),(.016+.006*t,.012-.010*t,0),(.026+.012*t**3,-.012-.034*t**5,0)]
        elif kind=='round':pr=[(0,-.006,0),(.004,.006,0),(.014,.004,0),(.036,-.014,0),(.058,-.036+.02*t**6,0)]
        else:pr=[(0,-.006,0),(.002,.022,0),(.01,.026,0),(.022,.008,0),(.034,-.012,0)]
        for r,h,_ in pr:V.append(b+dr*r+np.array([0,yy+h,0]))
    k=5;V=np.array(V);dd,g=d.dist(V,True);g/=np.linalg.norm(g,axis=1,keepdims=True)+1e-6;V+=g*np.clip(np.tile([.006,.007,.010,.015,.016],n)-dd,0,.05)[:,None]
    dd,i=cKDTree(src.V).query(V);sn=normals(src.V,src.F)[i];h=((V-src.V[i])*sn).sum(1);lay=np.tile([0,.002,.004,.007,.0065],n);V+=sn*np.where(dd<.035,np.clip(lay-h,0,.03),0)[:,None]
    F=[]
    for i in range(n-1):
        for j in range(k-1):q=i*k+j;F+=[[q,q+1,q+k+1],[q,q+k+1,q+k]]
    wt=d.BW[cKDTree(d.BV).query(V)[1]];nk,s3=bi('neck_01','spine_03');W_=np.zeros_like(wt);W_[:,s3]=1-.35*np.tile([.2,1,1,.6,.3],n);W_[:,nk]=.35*np.tile([.2,1,1,.6,.3],n);return part(V,F,W_,slot)

def hang(d,m,thick=.006,grav=5,steps=110,ease=1.,hold=.45,near=.022,**k):
    """låt överdelen falla, men håll kvar halsringningen där den är sydd"""
    b=m.V[m.border()];yb=d.J['upperarm_l'][1]-.17;b=b[(b[:,1]>yb)&(np.abs(b[:,0])<d.J['upperarm_l'][0]-.004)];t=np.full(len(m.V),thick) if np.isscalar(thick) else thick
    pin=np.zeros(len(m.V))
    if len(b):dd=cKDTree(b).query(m.V)[0];pin=hold*(1-ss(near*.4,near*1.4,dd))
    return d.drape(m,t,grav,steps,10,pin=pin,ease=ease,**k)
def opening(m,w):
    """öppna framtill: w(y) = halva glipan"""
    x=np.abs(m.V[:,0]);f=np.where(m.V[:,2]>.0,x-w(m.V[:,1]),.05);r=m.clip(f);r.weld();return r
