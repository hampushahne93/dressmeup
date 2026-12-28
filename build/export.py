import sys,json,struct,os,traceback
from multiprocessing import get_context
from catalog import *
import trimesh
OUT='/home/claude/dmu/public/assets/';SLOT=['main','trim','sheer','metal','sole','tryck']
RD=np.array([[np.cos(a)*np.cos(e),np.sin(e),np.sin(a)*np.cos(e)] for e in(0,.5) for a in np.arange(8)/8*2*np.pi])
def pack(P,N,gap,edg,loose,uv,W_,parts,extra,f):
    n=len(P);o=np.argsort(-W_,1)[:,:4];w=np.take_along_axis(W_,o,1);w/=w.sum(1,keepdims=True)+1e-12;w=np.floor(w*255+.5);w[:,0]+=255-w.sum(1);o=np.where(w>0,o,0)
    b=np.zeros((n,24),np.uint8);b[:,0:6]=np.round(P*16000).clip(-32767,32767).astype('<i2').view(np.uint8).reshape(n,6);b[:,6]=np.clip(gap*4000,0,255);b[:,7]=np.clip(edg*4000,0,255);b[:,8:11]=np.round(N*127).astype(np.int8).view(np.uint8);b[:,11]=np.clip(loose*255,0,255);b[:,12:16]=np.round(uv*10000).clip(-32767,32767).astype('<i2').view(np.uint8).reshape(n,4);b[:,16:20]=o;b[:,20:24]=w.clip(0,255)
    F=np.vstack([p[1] for p in parts]);big=n>65535;st=0;pp=[]
    for s,q in parts:pp.append([s,st,len(q)*3]);st+=len(q)*3
    h=json.dumps(dict(n=n,i=st,big=big,p=pp,**{k:v for k,v in extra.items() if k not in('mask','_e')})).encode();h+=b' '*(-len(h)%4);mk=np.packbits(extra['mask'],bitorder='little').tobytes() if 'mask' in extra else b'';mk+=b'\0'*(-len(mk)%4)
    open(f,'wb').write(struct.pack('<II',len(h),len(mk))+h+mk+b.tobytes()+F.astype('<u4' if big else '<u2').tobytes()+(b'\0\0' if not big and F.size%2 else b'')+extra['_e'].tobytes())
g_=np.arange(56)+.5;_p=np.arccos(1-g_/56);_t=np.pi*(1+5**.5)*g_;HEMI=np.stack([np.cos(_t)*np.sin(_p),np.sin(_t)*np.sin(_p),np.cos(_p)],1)
def shade(d,parts,cat):
    """skuggor i djupet: hur mycket av himlen varje punkt ser, och hur skrynkligt tyget är där"""
    V=[];F=[];n=0
    for m in parts: # rör och luvor kan ha insidan ut
        if m.A.get('fix') is not None and m.A['fix'].min()>.5 and m.slot not in('metal','tryck'):
            v=m.V;t=v[m.F];vol=np.einsum('ij,ij->i',t[:,0]-v.mean(0),np.cross(t[:,1]-v.mean(0),t[:,2]-v.mean(0))).sum()
            from scipy.sparse.csgraph import connected_components as cc
            k_=len(v);_,lb=cc(sp.csr_matrix((np.ones(len(m.F)*2),(np.r_[m.F[:,0],m.F[:,1]],np.r_[m.F[:,1],m.F[:,2]])),(k_,k_)),False);w0=lb[m.F[:,0]];cnt=np.bincount(lb)+0.;C0=np.stack([np.bincount(lb,v[:,i])/cnt for i in range(3)],1);b_=np.zeros(len(cnt))
            e_=np.sort(np.vstack([m.F[:,[0,1]],m.F[:,[1,2]],m.F[:,[2,0]]]),1);key,inv,ct=np.unique(e_[:,0]*k_+e_[:,1],return_inverse=True,return_counts=True);op=np.bincount(np.tile(w0,3),(ct[inv]==1)*1.,minlength=len(cnt))/np.maximum(np.bincount(np.tile(w0,3),minlength=len(cnt)),1)
            q=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);vol=np.bincount(w0,np.einsum('ij,ij->i',t[:,0]-C0[w0],q),minlength=len(cnt));gr=d.dist(v,True)[1];gr/=np.linalg.norm(gr,axis=1,keepdims=True)+1e-9;ut=np.bincount(w0,np.einsum('ij,ij->i',q,gr[m.F[:,0]]),minlength=len(cnt));bad=np.where(op<.06,vol<0,ut<0);fl=bad[w0];m.F=np.where(fl[:,None],m.F[:,::-1],m.F)
    for v,f in [(m.V,m.F) for m in parts if m.slot in('main','trim','sole')]+[(d.BV,d.BF)]:V.append(v);F.append(f+n);n+=len(v)
    t=trimesh.Trimesh(np.vstack(V),np.vstack(F),process=False);B=[]
    for m in parts:
        N=normals(m.V,m.F);a=np.where(np.abs(N[:,1:2])<.9,[[0,1.,0]],[[1.,0,0]]);u=np.cross(a,N);u/=np.linalg.norm(u,axis=1,keepdims=True)+1e-9;w=np.cross(N,u);o=np.zeros(len(m.V));q=np.zeros(1);P=m.V+N*.0022
        for h in HEMI:o+=~t.ray.intersects_any(P,u*h[0]+w*h[1]+N*h[2])*h[2]
        if m.A.get('fix') is not None and m.A['fix'].min()>.5 and m.slot!='tryck': # tunna band och rosetter: den sida som syns räknas
            o2=np.zeros(len(m.V));P=m.V-N*.0022
            for h in HEMI:o2+=~t.ray.intersects_any(P,u*h[0]+w*h[1]-N*h[2])*h[2]
            o=np.maximum(o,o2)
        ao=o/HEMI[:,2].sum();e=np.vstack([m.F[:,[0,1]],m.F[:,[1,2]],m.F[:,[2,0]]]);e=np.vstack([e,e[:,::-1]]);A=sp.csr_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(len(m.V),)*2);A.data[:]=1;dg=np.maximum(np.asarray(A.sum(1)).ravel(),1)
        for _ in range(2):ao=.5*ao+.5*(A@ao)/dg
        c=(((A@m.V)/dg[:,None]-m.V)*N).sum(1);c=.4*c+.6*(A@c)/dg;ao=ao*(1-np.clip(c*170,-.12,.45)) if m.slot in('main','sheer','trim') else ao;B.append(np.clip((.52+.48*ao if cat=='shoes' else ao)*1.12,0,1))
    return B
def veck(d,m,cat,gap,arm):
    """var tyget veckar sig: tvärs, snett och på längden, och avståndet till närmaste söm"""
    V=m.V;y=V[:,1];x=np.abs(V[:,0]);sg=np.sign(V[:,0]);n=len(V);z=np.zeros(n);G_=lambda a,b,w:np.exp(-((a-b)/w)**2)
    if cat=='shoes' or m.slot in('metal','sole'):return z,z,z,z+1.
    s,r,ax=d.armpos(V);aw=m.W[:,ARM].sum(1);lw=m.W[:,LEG['l']+LEG['r']].sum(1);k=ss(.35,.7,aw);loose=.30+.70*ss(.0015,.013,gap);sk=m.A.get('sk',z)>.5 if 'sk' in m.A else z>0;ch=m.A.get('chart',z)>.5
    ap=np.array([d.J['upperarm_l'][0]-.028,d.J['upperarm_l'][1]-.105,d.J['upperarm_l'][2]]);da=np.linalg.norm((V*[1,1,.6]-ap*[1,1,.6])*[1,1,1] if 0 else np.stack([x-ap[0],y-ap[1],(V[:,2]-ap[2])*.7],1),axis=1);yk=d.J['calf_l'][1];ymin=y.min()
    if cat=='socks':return .10+.55*G_(y,d.ya+.01,.035)+.18*G_(y,yk,.05),z,z,z+1.
    smax=np.percentile(s[aw>.6],98) if (aw>.6).sum()>20 else 0
    # ärmar
    Ha=.09+1.*G_(s,1.,.20)+(.75*G_(s,smax,.26) if smax>1.5 else 0)+.35*G_(s,.35,.25);Da=.75*G_(s,.05,.32)
    # bål
    Hb=.06+.85*G_(y,d.yw+.035,.050)*(cat in('top','jacket'))+.45*G_(y,d.yw+.02,.05)*(cat=='dress');Db=1.05*np.exp(-(da/.085)**1.5)+.35*G_(y,d.yb-.03,.05)*ss(.02,.07,x);Vb=.22*ss(d.yb,d.yw,y)*(cat in('top','jacket'))
    H=Hb*(1-k)+Ha*k;D=Db*(1-k)+Da*k;L=Vb*(1-k)
    if cat=='pants' or (cat=='dress' and (lw>.5).any() and not ch.any()):
        leg=ss(d.yc+.10,d.yc,y);H=np.where(y<d.yw-.02,.045+.70*G_(y,yk+.01,.060)+(1.*G_(y,ymin+.045,.055) if ymin<.13 else 0)+.35*G_(y,d.yc-.02,.05),H);D=np.where(y<d.yw-.02,.95*G_(y,d.yc+.015,.060)*ss(.0,.03,x)*(1-.4*ss(.10,.16,x))+.40*G_(y,yk+.05,.09),D);L=np.where(y<d.yw-.02,.30*leg*(1-G_(y,yk,.08)),L)
    if ch.any():
        t=d.yw-y;q=ch;H=np.where(q,.05+.30*G_(t,.03,.03),H);D=np.where(q,.05+.0*t,D);L=np.where(q,.55*ss(.0,.08,t)*np.clip(1.1-t*.55,.45,1),L)
    if cat=='jacket' and m.V[:,1].min()<.7:L=np.maximum(L,.35*ss(d.yw,d.yw-.2,y)*(1-k))
    sm=np.maximum(np.arctan2(x,np.sign(V[:,2]-d.J['spine_02'][2])*np.abs(V[:,2]-d.J['spine_02'][2]))*.14-.22,s*.27-.012) if 0 else None
    th=np.arctan2(V[:,0],V[:,2]-d.J['spine_02'][2]);sd=np.abs(th)*.14-.2199;xs=d.J['upperarm_l'][0];ys=d.J['upperarm_l'][1];ah=x-(xs-.010-.9*np.clip(ys-.035-y,0,.05)**1.4+.10*np.clip(y-ys,0,.05))-2.*np.clip(ap[1]-.012-y,0,1)*(aw<.5);a=np.maximum(sd,ah);a=np.where(ch,1.,a)
    if cat=='pants' or (lw>.55).any() and not ch.any():
        J=d.J;ii=y<d.yc;cx=J['thigh_l'][0]+(J['foot_l'][0]-J['thigh_l'][0])*np.clip((J['thigh_l'][1]-y)/(J['thigh_l'][1]-J['foot_l'][1]),0,1);cz=J['thigh_l'][2]+(J['foot_l'][2]-J['thigh_l'][2])*np.clip((J['thigh_l'][1]-y)/(J['thigh_l'][1]-J['foot_l'][1]),0,1)+.01;a=np.where(ii,(np.abs(np.arctan2(x-cx,V[:,2]-cz))-np.pi/2)*.0764,a)
    return H*loose,D*loose*sg,L*loose,a
def cover(d,parts,cat,x={}):
    """vilka kroppspunkter syns inte"""
    ms=[m for m in parts if m.slot in('main','sole')];V=[];F=[];n=0
    for m in ms:V.append(m.V);F.append(m.F+n);n+=len(m.V)
    t=trimesh.Trimesh(np.vstack(V),np.vstack(F),process=False);P=d.BV;N=d.BN;hit=np.zeros(len(P))
    if cat=='shoes':D=[None]
    loc=t.ray.intersects_any(P-N*.0005,N);far=np.full(len(P),9.)
    c=np.zeros(len(P))
    for r in RD:
        dd=(N@r)>-.2;q=np.where(dd[:,None],r,N);c+=t.ray.intersects_any(P+N*.0002,q)
    near=cKDTree(t.vertices).query(P)[0]<.05
    m=(loc&near&(c>=9))|(c>=15.5)
    if cat=='shoes':
        fw=d.BW[:,[BONES.index(q) for q in('foot_l','foot_r','ball_l','ball_r')]].sum(1);k=x.get('kind');m=(cKDTree(np.vstack([q.V for q in ms])).query(P)[0]<.02)&loc
        if k!='sandal':m=m|((fw>.4)&(P[:,1]<{'pump':.016,'ballet':.016,'loafer':.030,'sneaker':.040,'boot':.2}[k]))|(fw>.4)&(d.BW[:,[BONES.index(q) for q in('ball_l','ball_r')]].sum(1)>.35)
        if k=='sandal':return np.zeros(len(P),bool)
    # dra in kanten två steg så att huden aldrig tar slut före tyget
    e=np.vstack([d.BF[:,[0,1]],d.BF[:,[1,2]],d.BF[:,[2,0]]]);
    for _ in range(2 if cat not in('socks',) else 1):
        b=~m;b2=b.copy();np.logical_or.at(b2,e[:,0],b[e[:,1]]);np.logical_or.at(b2,e[:,1],b[e[:,0]]);m=~b2
    return m
def one(a):
    g,i=a;global DD
    try:DD
    except NameError:DD={}
    if g not in DD:DD[g]=Doll(g)
    d=DD[g];c=C[i]
    try:
        I=c['fn'](d);mask=cover(d,I.parts,c['cat'],I.x) if c['fab'] not in('sheerleg','glass') else np.zeros(len(d.BV),bool);O=[];off=0;A={k:[] for k in('P','N','g','e','l','u','W')};bys={}
        for m in I.parts: # tygflisor som blivit över vid tillskärningen
            if m.A.get('fix') is None and len(m.F)>300:
                from scipy.sparse.csgraph import connected_components as cc
                n_=len(m.V);_,lb=cc(sp.csr_matrix((np.ones(len(m.F)*2),(np.r_[m.F[:,0],m.F[:,1]],np.r_[m.F[:,1],m.F[:,2]])),(n_,n_)),False);q=np.bincount(lb[m.F[:,0]]);bad=q[lb[m.F[:,0]]]<.02*len(m.F)
                if bad.any():
                    F_=m.F[~bad];ks=list(m.A);r=compact(F_,m.V,m.W,*[m.A[k] for k in ks]);m.F,m.V,m.W=r[:3];m.A=dict(zip(ks,r[3:]))
        E_=[];AOS=None
        for m in I.parts:
            fix=m.A.get('fix')
            if fix is None:m.A['fix']=np.zeros(len(m.V))
            for q in('fu','fv','loose','chart','u','v','sk'):m.A.setdefault(q,np.zeros(len(m.V)))
            e=edge(m,(lambda q:np.abs(q[:,1]-d.yw)>.04) if c['cat'] in('dress','skirt') else (lambda q:np.abs(q[:,1]-d.yw-.03)>.035) if 'sk' in m.A and m.A['sk'].max()>0 else None) if fix is None else np.full(len(m.V),.0637)
            m.A['e']=e
            if fix is None and m.slot in('main','sheer') and c['cat']!='socks' :lip(m,.012,.003 if m.slot=='main' else .0005)
        AOS=shade(d,I.parts,c['cat'])
        for m in I.parts:
            N=normals(m.V,m.F);ix,F,uv=charts(d,m);gp=np.clip(d.dist(m.V),0,.063);vH,vD,vL,sm=veck(d,m,c['cat'],gp,None);j_=[i for i,q in enumerate(I.parts) if q is m][0];E_.append(np.stack([AOS[j_]*255,128+np.clip(sm,-.03,.03)*4000,np.clip(vH*200,0,255),128+np.clip(vD,-1,1)*127,np.clip(vL*200,0,255)],1).clip(0,255).astype(np.uint8)[ix]);A['P'].append(m.V[ix]);A['N'].append(N[ix]);A['g'].append(gp[ix]);A['e'].append(m.A['e'][ix]);A['l'].append(m.A['loose'][ix]);A['u'].append(uv);A['W'].append(m.W[ix]);bys.setdefault(m.slot,[]).append(F+off);off+=len(ix)
        A={k:np.concatenate(v) for k,v in A.items()};assert np.isfinite(A['P']).all();ek=np.concatenate(E_)
        parts=[(SLOT.index(s),np.vstack(bys[s])) for s in SLOT if s in bys];x=dict(I.x);y=A['P'][:,1];x['y0'],x['y1']=round(float(y.min()),3),round(float(y.max()),3);f=f'{OUT}k/{g}{i}.bin';pack(A['P'],A['N'],A['g'],A['e'],A['l'],A['u'],A['W'],parts,dict(x,sh=1,mask=mask,_e=ek),f);return g,i,x,os.path.getsize(f),off
    except Exception as e:return g,i,'FEL '+c['name']+' '+traceback.format_exc()[-400:],0,0
if __name__=='__main__':
    os.makedirs(OUT+'k',exist_ok=True);only=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else None;J=[(g,i) for g in sys.argv[1] for i,c in enumerate(C) if (g=='f' or c['m']) and (only is None or i in only) and 'geo' not in c];M=[];tot=0;nv=0
    with get_context("spawn").Pool(2) as p:
        for g,i,x,s,n in p.imap(one,J,4):
            if isinstance(x,str):print(x)
            else:
                tot+=s;nv+=n
                pass
    for i,c in enumerate(C): # vilka plagg som har plats för tryck
        with open(f"{OUT}k/f{c.get('geo',i)}.bin",'rb') as b:
            q=struct.unpack('<II',b.read(8))
            if any(x[0]==5 for x in json.loads(b.read(q[0]))['p']):c['tr']=1
    for i,c in enumerate(C): # stora kjolar märks, så att datorn inte sätter jacka på dem
        if c['cat'] in('dress','skirt'):
            b=open(f"{OUT}k/f{c.get('geo',i)}.bin",'rb');q=struct.unpack('<II',b.read(8))
            if json.loads(b.read(q[0])).get('arm',0)>=.1:c['big']=1
    L=[{k:v for k,v in c.items() if k not in('fn','sheer')}|({'sheer':c['sheer']} if c['sheer'] else {}) for c in C]
    for c in L:c['tags']=c['tags'].split()
    json.dump(L,open(OUT+'plagg.json','w'),ensure_ascii=False,separators=(',',':'));print(len(J),'plagg',round(tot/1e6,1),'MB',nv)
