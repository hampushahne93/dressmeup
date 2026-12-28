from cut import *
def foot(d,s='l',toe='round',off=.004,N=36,M=30,ytop=.115,ext=0.):
    """en slät läst runt foten: ringar från häl till tå"""
    b=d.BV[d.BW[:,LEG[s][1:]].sum(1)>.5];b=b[b[:,1]<ytop+.05];J=d.J;A,Bb=J['foot_'+s],J['ball_'+s];z0,z1=b[b[:,1]<.09][:,2].min(),b[:,2].max();zs=z0+(z1-z0)*(1-np.cos(np.linspace(0,np.pi,M)))/2;C_=[];
    lo=b[b[:,1]<.1];rings=[]
    for z in zs:
        w=np.abs(b[:,2]-z)<.012;p=b[w];q=p[p[:,1]<ytop];x0,x1=np.percentile(q[:,0],[1,99]) if len(q)>4 else (np.nan,np.nan);yt=q[:,1].max() if len(q)>4 else np.nan;rings.append((x0,x1,yt))
    R=np.array(rings);
    for k in range(3):
        g=np.isfinite(R[:,k]);R[:,k]=np.interp(zs,zs[g],R[g,k]);
        for _ in range(3):R[1:-1,k]=R[1:-1,k]*.5+(R[:-2,k]+R[2:,k])*.25
    t=(zs-z0)/(z1-z0);cx=(R[:,0]+R[:,1])/2;hw=(R[:,1]-R[:,0])/2+off;ht=np.maximum(R[:,2]+off,.022)
    L=z1-z0;z=zs.copy();fr=ss(.62,1,t)
    if toe=='point':z=z+ext*fr**1.5;hw=hw*(1-.0*fr);cx=cx-(cx-(cx[int(M*.62)]))*.25*fr
    else:z=z+ext*.4*fr
    e=np.sqrt(np.clip(1-((t-.72)/.285)**2,0,1));end=np.where(t>.72,e if toe=='round' else np.clip((1.005-t)/.285,0,1)**.62,1);he=np.where(t<.16,np.sqrt(np.clip(1-((.16-t)/.165)**2,0,1)),1);hw=hw*end*he;hw=np.maximum(hw,.001);z[0]-=off;z[-1]+=off
    ht=ht*np.where(t>.8,1-.35*ss(.8,1,t),1);th=np.arange(N)/N*2*np.pi;V=[]
    for i in range(M):
        c,s_=np.cos(th),np.sin(th);yb=0.;h=ht[i];ex=.62;X=np.sign(c)*np.abs(c)**ex*hw[i]*np.where(s_>0,1-.22*s_**2*(h>.05),1);Y=np.where(s_>0,.35*h+.65*h*np.abs(s_)**1.1,.35*h*(1-np.abs(s_)**.45));V.append(np.stack([cx[i]+X,Y,np.full(N,z[i])],1))
    V=np.vstack(V);F=[]
    for i in range(M-1):
        a=i*N+np.arange(N);b_=np.roll(a,-1);F+=[np.stack([a,b_,b_+N],1),np.stack([a,b_+N,a+N],1)]
    for i,rv in((0,1),(M-1,0)):
        c=len(V);V=np.vstack([V,V[i*N:(i+1)*N].mean(0)]);a=i*N+np.arange(N);q=np.stack([np.full(N,c),a,np.roll(a,-1)],1);F.append(q[:,::-1] if rv else q)
    F=np.vstack(F);
    if (normals(V,F)*(V-V.mean(0))).sum()<0:F=F[:,::-1]
    zb=J['ball_'+s][2];wb=ss(zb-.018,zb+.018,V[:,2]);W_=np.zeros((len(V),len(BONES)));W_[:,BONES.index('ball_'+s)]=wb;W_[:,BONES.index('foot_'+s)]=1-wb;m=Mesh(V,F,W_,ty=V[:,1].copy(),tt=(V[:,2]-z0)/(z1-z0));m.info=dict(z0=z0,z1=z1,cx=cx,hw=hw,z=z,t=t,s=s);return m
def rot(a):return np.array([[1,0,0],[0,np.cos(a),-np.sin(a)],[0,np.sin(a),np.cos(a)]])
def pose(d,V,s,a):
    """vart punkterna på fotbenet hamnar när hälen lyfts"""
    A=d.J['foot_'+s];return (V-A)@rot(a).T+A
def floor(d,s,a):
    b=pose(d,d.J['ball_'+s][None],s,a)[0];return b[1]-d.J['ball_'+s][1]
def sole(d,last,th,a=0,lift=0,grow=.004,slot='sole'):
    """sula under lästen. th(t) = tjocklek i meter"""
    I=last.info;s=I['s'];M=len(I['z']);k=9;V=[];rows=5;zs=I['z'].copy();zs[0]-=grow*.6;zs[-1]+=grow;x=I['cx'];w=I['hw']+grow
    prof=[(1.,.55),(1.03,.2),(1.03,-.4),(1.,-1.)]
    out=[]
    ang=np.r_[np.arange(M),np.arange(M)[::-1]];sd=np.r_[np.ones(M),-np.ones(M)];P0=np.stack([x[ang]+sd*w[ang],0*sd,zs[ang]],1);n=len(P0);T_=np.array([th(t) for t in I['t']])[ang]
    ys=[.007,.002,-.4,-1.]
    for j,(g,q) in enumerate(prof):
        p=P0.copy();p[:,0]=x[ang]+sd*(w[ang]*g);p[:,1]=ys[j] if j<2 else ys[j]*T_;out.append(p)
    V=np.vstack(out);F=[]
    for j in range(3):
        A=j*n+np.arange(n);B=A+n;A2,B2=np.roll(A,-1),np.roll(B,-1);F+=[np.stack([A,B,B2],1),np.stack([A,B2,A2],1)]
    A=3*n+np.arange(M);B=3*n+(2*M-1-np.arange(M));F+=[np.stack([A[:-1],B[:-1],B[1:]],1),np.stack([A[:-1],B[1:],A[1:]],1)];F=np.vstack(F)
    if (normals(V,F)[:3*n]*(V[:3*n]-np.r_[P0,P0,P0].mean(0))*[1,0,1]).sum()<0:F=F[:,::-1]
    zb=d.J['ball_'+s][2];wb=ss(zb-.018,zb+.018,V[:,2]);W_=np.zeros((len(V),len(BONES)));W_[:,BONES.index('ball_'+s)]=wb;W_[:,BONES.index('foot_'+s)]=1-wb;return part(V,F,W_,slot,np.stack([V[:,2],V[:,1]],1))
def heel(d,last,a,plat,kind='block',slot='sole'):
    I=last.info;s=I['s'];fl=floor(d,s,a)-plat;L=I['z1']-I['z0'];M=[];ks=dict(block=(.030,.027,.026,.024),stil=(.026,.0055,.026,.0055),wedge=(.03,.028,.09,.08),kitten=(.022,.007,.022,.007),low=(.031,.031,.03,.03))[kind];cx=I['cx'][4];zc=I['z0']+(.026 if kind!='wedge' else .075);tp=[]
    n=20;th=np.arange(n)/n*2*np.pi;rings=[];K=9
    top=np.stack([cx+np.sign(np.cos(th))*np.abs(np.cos(th))**.7*ks[0],np.full(n,.0),zc+np.sin(th)*ks[2]],1);tw=pose(d,top,s,a);yb=fl;c0=tw.mean(0)
    for q in np.linspace(0,1,K):
        e=q**.55 if kind in('stil','kitten') else q;c=c0+(np.array([cx,yb,c0[2]+(-.004 if kind=='stil' else 0)])-c0)*q;rx=ks[0]+(ks[1]-ks[0])*e;rz=ks[2]+(ks[3]-ks[2])*e;p=np.stack([cx+np.sign(np.cos(th))*np.abs(np.cos(th))**.7*rx,0*th,c[2]+np.sin(th)*rz],1);p[:,1]=tw[:,1]*(1-q)+yb*q;rings.append(p)
    V=np.vstack(rings+[rings[-1].mean(0)[None]]);F=[]
    for j in range(K-1):A=j*n+np.arange(n);B=A+n;F+=[np.stack([A,np.roll(B,-1),B],1),np.stack([A,np.roll(A,-1),np.roll(B,-1)],1)]
    A=(K-1)*n+np.arange(n);F.append(np.stack([A,np.roll(A,-1),np.full(n,K*n)],1));F=np.vstack(F)
    if (normals(V,F)[n:-n]*(V[n:-n]-c0)*[1,0,1]).sum()<0:F=F[:,::-1]
    A_=d.J['foot_'+s];V=(V-A_)@rot(a)+A_;return part(V,F,np.repeat(onehot(('foot_'+s,1))[None],len(V),0),slot,np.stack([V[:,2],V[:,1]],1))
def leg(d,s,y0,y1,ease=.008,flare=lambda t:0.):
    V=d.TV+d.TN*ease;c=d.J['calf_'+s]*.5+d.J['foot_'+s]*.5;t=(V[:,1]-y0)/(y1-y0);a,b=d.J['calf_'+s],d.J['foot_'+s];ax=b+(a-b)*np.clip((V[:,1]-b[1])/(a[1]-b[1]),0,2)[:,None];q=V-ax;q[:,1]=0;q/=np.linalg.norm(q,axis=1,keepdims=True)+1e-9;V=V+q*np.array([flare(np.clip(z,0,1)) for z in t])[:,None];sg=1 if c[0]>0 else -1
    m=Mesh(V,tri(d.TQ),d.TW).clip(sg*V[:,0]-.005);m=m.clip(m.V[:,1]-y0);return m.clip(y1-m.V[:,1]).weld()
def shoe(d,kind='pump',h=.0,plat=0.,hk='stil',toe='round',ext=0.,top=None,shaft=0,sf=lambda t:0.,strap=(),sth=None,lace=False,bowy=False,closed=1,trim=False,grow=.004):
    """h = hur mycket hälen lyfts (radianer)"""
    P0=[]
    for s in 'lr':
        L=foot(d,s,toe,ext=ext);I=L.info;t=L.A['tt'];y=L.V[:,1];zc=t
        sg=1 if I['cx'].mean()>0 else -1
        if kind=='pump':f=.052*(1-ss(.0,.3,t))+.030*ss(0,.3,t)*(1-ss(.55,.75,t))+.2*ss(.60,.86,t)-y
        elif kind=='ballet':f=.047*(1-ss(.0,.3,t))+.028*ss(0,.3,t)*(1-ss(.62,.8,t))+.2*ss(.66,.9,t)-y
        elif kind=='loafer':f=.058*(1-ss(.0,.25,t))+.045*ss(0,.25,t)*(1-ss(.38,.5,t))+.2*ss(.38,.6,t)-y
        elif kind=='sneaker':f=.072*(1-ss(.0,.25,t))+.058*ss(0,.25,t)*(1-ss(.24,.4,t))+.2*ss(.22,.5,t)-y
        elif kind=='boot':f=np.where(t<.45,.108,.3)-y
        elif kind=='sandal':f=.012-y
        L=L.clip(f);L.A={'loose':np.zeros(len(L.V)),'fix':np.ones(len(L.V)),'fu':L.V[:,2]*1.,'fv':L.V[:,1]+L.V[:,0]};L.slot='main';L.info=I
        if kind!='boot':L=lip(L,.02,.0025);L.slot='main';L.info=I
        P0.append(L)
        if kind=='boot' or shaft:
            g=leg(d,s,.062,d.ya+.04 if not shaft else shaft,.009,sf);d.drape(g,.0075,0,30,8,pin=np.full(len(g.V),.12));g=lip(g,.02,.003);attrs(g,loose=0.);g.slot='main';P0.append(g)
        st=sth or (lambda q:.004+plat)
        if st(0) is not None:P0.append(sole(d,L,(lambda q:st(q)) if h==0 else (lambda q:.003+plat*ss(.35,.6,q)),h,grow=grow))
        if h>0:P0.append(heel(d,L,h,plat+.003,hk))
        full=foot(d,s,toe,ext=ext,off=.0055)
        for (ty,q,w) in strap:
            n=26;pts=[]
            if ty=='ankle':
                c=d.J['foot_'+s]+[0,q,.0];V=d.TV if 0 else d.BV;bb=next(z for z in(V[(np.abs(V[:,1]-c[1])<e)&(V[:,0]*c[0]>0)] for e in(.012,.020,.032,.06)) if len(z)>9);cc=bb.mean(0);a=np.arange(n)/n*2*np.pi;r=np.array([np.max((bb-cc)[:,[0,2]]@np.array([np.sin(z),np.cos(z)])) for z in a])+.002;pts=np.stack([cc[0]+np.sin(a)*r,np.full(n,c[1]),cc[2]+np.cos(a)*r],1);nn=np.stack([np.sin(a),0*a,np.cos(a)],1);V,F=tube(pts,w/2,8,True,.3,nn);src=d.BW[cKDTree(d.BV).query(V)[1]]
            else:
                a=np.linspace(-.12,np.pi+.12,n);fz=I['z0']+(I['z1']-I['z0'])*q;k=np.argmin(np.abs(full.V[:900,2]-fz));z=full.V[k,2];rr=full.V[np.abs(full.V[:,2]-z)<1e-6];cc=np.array([rr[:,0].mean(),0,z]);aa=np.arctan2(rr[:,1]-.012,rr[:,0]-cc[0]);o=np.argsort(aa);rd=np.hypot(rr[:,0]-cc[0],rr[:,1]-.012);r=np.interp(a,aa[o],rd[o])+.0015
                pts=np.stack([cc[0]+np.cos(a)*r,.012+np.sin(a)*r,np.full(n,z)+np.sin(a)*(-.016 if ty=='bar' else 0)],1);nn=np.stack([np.cos(a),np.sin(a),0*a],1);V,F=tube(pts,w/2,8,False,.28,nn);zb=d.J['ball_'+s][2];wb=ss(zb-.018,zb+.018,V[:,2]);src=np.zeros((len(V),len(BONES)));src[:,LEG[s][3]]=wb;src[:,LEG[s][2]]=1-wb
            P0.append(part(V,F,src,'main'))
        if lace:
            for q in np.linspace(.46,.62,5) if kind!='boot' else np.linspace(.42,.6,5):
                z=I['z0']+(I['z1']-I['z0'])*q;k=np.argmin(np.abs(full.V[:900,2]-z));z=full.V[k,2];rr=full.V[np.abs(full.V[:,2]-z)<1e-6];rr=rr[np.argsort(rr[:,0])];up=rr[rr[:,1]>rr[:,1].max()*.72];xs=np.linspace(up[:,0].min(),up[:,0].max(),9);pt=np.stack([xs,np.interp(xs,up[:,0],up[:,1])+.002,np.full(9,z)+np.linspace(-.004,.004,9)],1);V,F=tube(pt,.0022,6);wb=ss(d.J['ball_'+s][2]-.018,d.J['ball_'+s][2]+.018,V[:,2]);src=np.zeros((len(V),len(BONES)));src[:,LEG[s][3]]=wb;src[:,LEG[s][2]]=1-wb;P0.append(part(V,F,src,'trim'))
        if bowy:
            z=I['z0']+(I['z1']-I['z0'])*.74;k=np.argmin(np.abs(full.V[:900,2]-z));rr=full.V[np.abs(full.V[:,2]-full.V[k,2])<1e-6];p=rr[np.argmax(rr[:,1])]+[0,.003,0]
            for q in(-1,1):
                a=np.arange(12)/12*2*np.pi;V,F=tube(p+np.stack([q*.011*(1-np.cos(a)),.002+.004*np.abs(np.sin(a/2)),.007*np.sin(a)],1),.0028,6,True);src=np.repeat(onehot(('ball_'+s,1))[None],len(V),0);P0.append(part(V,F,src,'trim'))
    dy=floor(d,'l',h) if h else 0
    g={}
    for p in P0:g.setdefault(p.slot,[]).append(p)
    out=[]
    for k,v in g.items():m=join(*v);m.slot=k;out.append(m)
    lift=-(dy)+plat+.003 if h else st(.7)
    return out,dict(kind=kind,pitch=round(h,3),lift=round(float(lift),4))
