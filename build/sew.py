import numpy as np, ctypes as C, os, scipy.sparse as sp
from scipy.spatial import cKDTree
from mh import *
L_=C.CDLL(os.path.dirname(os.path.abspath(__file__))+'/cloth.so')
P=lambda a:a.ctypes.data_as(C.c_void_p)
f4=lambda a:np.ascontiguousarray(a,np.float32); i4=lambda a:np.ascontiguousarray(a,np.int32)
def tri(q):return np.vstack([q[:,[0,1,2]],q[:,[0,2,3]]])
def normals(V,F):
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);N=np.zeros_like(V)
    for k in range(3):np.add.at(N,F[:,k],n)
    return N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-12)
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def compact(F,*A):
    u,i=np.unique(F,return_inverse=True);return (i.reshape(F.shape),)+tuple(a[u] for a in A)
def catmull(F,n):
    """en Catmull-Clark-delning: ger nya fyrhörningar och matrisen nya = S @ gamla"""
    e=np.sort(np.vstack([F[:,[k,(k+1)%4]] for k in range(4)]),1);ue,inv,cnt=np.unique(e,axis=0,return_inverse=True,return_counts=True);inv=inv.ravel();nf,ne=len(F),len(ue)
    I=np.arange(nf);Sf=sp.csr_matrix((np.full(nf*4,.25),(np.repeat(I,4),F.ravel())),(nf,n))
    Me=sp.csr_matrix((np.full(ne*2,.5),(np.repeat(np.arange(ne),2),ue.ravel())),(ne,n));ef=sp.csr_matrix((np.ones(nf*4),(inv,np.tile(I,4))),(ne,nf))
    inn=cnt==2;Se=sp.diags(np.where(inn,.5,1.))@Me+sp.diags(np.where(inn,.25,0.))@(ef@Sf)
    val=np.bincount(F.ravel(),minlength=n).astype(float);bv=np.zeros(n,bool);bv[ue[~inn].ravel()]=1;used=val>0;v=np.maximum(val,1)
    vf=sp.csr_matrix((np.ones(nf*4),(F.ravel(),np.repeat(I,4))),(n,nf));ve=sp.csr_matrix((np.ones(ne*2),(ue.ravel(),np.repeat(np.arange(ne),2))),(n,ne))
    Q=sp.diags(np.where(bv,0,1/v**2))@vf@Sf+sp.diags(np.where(bv,0,2/v**2))@ve@Me+sp.diags(np.where(bv,0,(v-3)/v))
    be=ue[~inn];b=sp.csr_matrix((np.full(len(be)*2,.125),(np.r_[be[:,0],be[:,1]],np.r_[be[:,1],be[:,0]])),(n,n));Q=Q+b+sp.diags(np.where(bv,.75,0))
    S=sp.vstack([Q,Se,Sf]).tocsr();ei=inv.reshape(4,nf)
    G=np.vstack([np.stack([F[:,k],n+ei[k],n+ne+I,n+ei[(k+3)%4]],1) for k in range(4)]);return G,S
class Mesh:
    """trianglar med hud-vikter; clip() skär tyget längs en mjuk linje"""
    def __init__(self,V,F,W,/,**A):self.V,self.F,self.W=V,F,W;self.A=A
    def clip(s,f):
        """behåll f>=0"""
        f=np.where(np.abs(f)<1e-6,1e-6,f);F=s.F;k=f[F]>=0;c=k.sum(1);n=len(s.V);keep=[F[c==3]];new={};L=[];
        def mid(a,b):
            key=(min(a,b),max(a,b))
            if key not in new:new[key]=n+len(L);L.append((a,b,f[a]/(f[a]-f[b])))
            return new[key]
        ex=[]
        for t in F[(c==1)|(c==2)]:
            q=f[t]>=0;o=int(np.argmax(q if q.sum()==1 else ~q));a,b,d=t[o],t[(o+1)%3],t[(o+2)%3];x,y=mid(a,b),mid(a,d)
            if q.sum()==1:ex.append((a,x,y))
            else:ex+=[(x,b,d),(x,d,y)]
        if L:
            a,b,t=[np.array(z) for z in zip(*L)];a=a.astype(int);b=b.astype(int);m=lambda Z:np.concatenate([Z,Z[a]*(1-t.reshape((-1,)+(1,)*(Z.ndim-1)))+Z[b]*t.reshape((-1,)+(1,)*(Z.ndim-1))])
        else:m=lambda Z:Z
        F2=np.vstack(keep+([np.array(ex)] if ex else []));V,W,A=m(s.V),m(s.W),{q:m(z) for q,z in s.A.items()}
        ks=list(A);r=compact(F2.astype(int),V,W,*[A[q] for q in ks]);return Mesh(r[1],r[0],r[2],**dict(zip(ks,r[3:])))
    def weld(s,eps=4e-4):
        """slå ihop punkter som hamnat nästan på varandra"""
        t=cKDTree(s.V);pr=t.query_pairs(eps,output_type='ndarray');n=len(s.V)
        if len(pr):
            from scipy.sparse.csgraph import connected_components as cc
            _,l=cc(sp.csr_matrix((np.ones(len(pr)),(pr[:,0],pr[:,1])),(n,n)),False);_,fi=np.unique(l,return_index=True);F=fi[l][s.F];F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])];r=compact(F,s.V,s.W,*s.A.values());s.F,s.V,s.W=r[:3];s.A=dict(zip(list(s.A),r[3:]))
        return s
    def edges(s):
        e=np.sort(np.vstack([s.F[:,[0,1]],s.F[:,[1,2]],s.F[:,[2,0]]]),1);u,i,c=np.unique(e,axis=0,return_inverse=True,return_counts=True);return u,c,i.ravel()
    def border(s):
        u,c,_=s.edges();return np.unique(u[c==1])
def join(*M):
    n=0;V=[];F=[];W=[];ks=set.union(*[set(m.A) for m in M]);A={k:[] for k in ks}
    for m in M:
        V.append(m.V);F.append(m.F+n);W.append(m.W);n+=len(m.V)
        for k in ks:A[k].append(m.A[k] if k in m.A else np.zeros(len(m.V)))
    return Mesh(np.vstack(V),np.vstack(F),np.vstack(W),**{k:np.concatenate(v) for k,v in A.items()})
class Doll:
    """provdockan: kroppen i meter, leder, och avståndsfältet som tyget krockar mot"""
    def __init__(d,g):
        h=Human(g);d.h=h;d.g=g;bf,bu=h.faces('body');y0=h.V[bf].min((0,1))[1];d.sc=(1.76 if g=='f' else 1.86)/np.ptp(h.V[np.unique(bf)][:,1]);d.y0=y0
        tf,_=h.faces('helper-tights');h.V=(h.V-[0,y0,0])*d.sc;z=h.V[np.unique(bf)];h.V[:,2]-=h.joints()[0][BONES.index('pelvis'),2];d.H,d.T=h.joints();d.J={b:d.H[i] for i,b in enumerate(BONES)};d.J.update({b+'_end':d.T[i] for i,b in enumerate(BONES)})
        U_=1/d.sc # en slät provdocka över bysten
        f=np.vstack([bf,tf]);e=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,3]],f[:,[3,0]]]);n=len(h.V);A=sp.csr_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n));A.data[:]=1;deg=np.maximum(np.asarray(A.sum(1)).ravel(),1);yb=h.joints()[0][BONES.index('spine_03'),1]+.0;v=h.V;yb=h.joints()[0][BONES.index('upperarm_l'),1]-.14*U_
        k=(np.exp(-((v[:,1]-yb)/(.075*U_))**4)*np.exp(-(v[:,0]/(.15*U_))**8)*ss(.03*U_,.07*U_,v[:,2])*ss(.0,.5,W[:,[BONES.index(q) for q in('spine_01','spine_02','spine_03','clavicle_l','clavicle_r')]].sum(1)))[:,None]
        for _ in range(12):h.V=h.V*(1-.6*k)+.6*k*(A@h.V/deg[:,None])
        d.bf,d.bu=bf,bu;r=compact(tri(bf),h.V,W);d.BF,d.BV,d.BW=r;d.BN=normals(d.BV,d.BF);d.ub=np.unique(tri(bf))
        tf,_=h.faces('helper-tights');F,V,Wt=compact(tf,h.V,W);
        # höj halsen: tights går upp på halsen redan
        G,S=catmull(F,len(V));d.TQ=G;d.TV=S@V;d.TW=S@Wt;d.TN=normals(d.TV,tri(G))
        d.grid(d.BV,d.BF);J=d.J;d.yw=J['spine_01'][1]*.55+J['spine_02'][1]*.45;d.yh=J['thigh_l'][1]-.01;d.yk=J['calf_l'][1];d.ya=J['foot_l'][1];d.yb=J['spine_03'][1]+.055;d.yn=J['neck_01'][1];d.yc=d.yh-.075
        d.arm=[np.array([J[f'upperarm_{s}'],J[f'lowerarm_{s}'],J[f'hand_{s}']]) for s in 'lr']
    def grid(d,V,F,h=.0075,band=.05):
        o=V.min(0)-.09;n=np.ceil((V.max(0)+.09-o)/h).astype(int)+1;S=np.zeros(n,np.float32);N=normals(V,F);a=f4(V),f4(N),i4(F),f4(o),i4(n);L_.sdf(P(a[0]),P(a[1]),len(V),P(a[2]),len(F),P(a[3]),C.c_float(h),P(a[4]),C.c_float(band),P(S));d.S,d.o,d.hh,d.n=S,a[3],h,a[4]
    def dist(d,X,grad=False):
        X=f4(X);r=np.zeros(len(X),np.float32);g=np.zeros_like(X);L_.sample(P(d.S),P(d.o),C.c_float(d.hh),P(d.n),P(X),len(X),P(r),P(g));return (r,g) if grad else r
    def armpos(d,V):
        """läge längs armen: 0 axel, 1 armbåge, 2 handled; negativt = på kroppen. Och avståndet från armens mitt"""
        out=np.full(len(V),-1.);rad=np.zeros(len(V));ax=np.zeros_like(V)
        for k,(a,b,c) in enumerate(d.arm):
            m=(V[:,0]>0)==(a[0]>0);p=V[m];u=b-a;t=(p-a)@u/(u@u);w=c-b;q=(p-b)@w/(w@w);s_=np.where(t<1,t,1+np.maximum(q,0));c0=np.where((s_<1)[:,None],a+t[:,None]*u,b+np.maximum(q,0)[:,None]*w);out[m]=s_;ax[m]=c0;rad[m]=np.linalg.norm(p-c0,axis=1)
        return out,rad,ax
    def drape(d,m,thick=.004,grav=6,steps=140,iters=10,pin=None,goal=None,bend=.25,ease=1.,damp=.96,fric=.25,rest=None):
        V0=m.V if rest is None else rest;u,c,inv=m.edges();E=[u];K=[np.ones(len(u))]
        # böjstyvhet: mitt emot varandra över varje kant
        nf=len(m.F);opp=np.concatenate([m.F[:,2],m.F[:,0],m.F[:,1]]);o=np.argsort(inv,kind='stable');s_=inv[o];k=np.where(s_[1:]==s_[:-1])[0];b=np.stack([opp[o[k]],opp[o[k+1]]],1);b=b[b[:,0]!=b[:,1]];E.append(b);K.append(np.full(len(b),bend))
        E=np.vstack(E);K=np.concatenate(K);r=np.random.default_rng(3).permutation(len(E));E=E[r];K=K[r];Ln=np.linalg.norm(V0[E[:,0]]-V0[E[:,1]],axis=1)*ease
        X=f4(m.V).copy();G=f4(m.V if goal is None else goal);pn=f4(np.zeros(len(X)) if pin is None else pin);t=f4(np.full(len(X),thick) if np.isscalar(thick) else thick);E=i4(E);Ln=f4(Ln);K=f4(K)
        L_.sim(P(X),P(G),P(pn),len(X),P(E),P(Ln),P(K),len(E),P(d.S),P(d.o),C.c_float(d.hh),P(d.n),P(t),C.c_float(grav),C.c_float(damp),C.c_float(fric),steps,iters);m.V=X.astype(float);return m
