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
    h=json.dumps(dict(n=n,i=st,big=big,p=pp,**{k:v for k,v in extra.items() if k!='mask'})).encode();h+=b' '*(-len(h)%4);mk=np.packbits(extra['mask'],bitorder='little').tobytes() if 'mask' in extra else b'';mk+=b'\0'*(-len(mk)%4)
    open(f,'wb').write(struct.pack('<II',len(h),len(mk))+h+mk+b.tobytes()+F.astype('<u4' if big else '<u2').tobytes())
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
        for m in I.parts:
            fix=m.A.get('fix')
            if fix is None:m.A['fix']=np.zeros(len(m.V))
            for q in('fu','fv','loose','chart','u','v','sk'):m.A.setdefault(q,np.zeros(len(m.V)))
            e=edge(m,(lambda q:np.abs(q[:,1]-d.yw)>.04) if c['cat'] in('dress','skirt') else (lambda q:np.abs(q[:,1]-d.yw-.03)>.035) if 'sk' in m.A and m.A['sk'].max()>0 else None) if fix is None else np.full(len(m.V),.0637)
            m.A['e']=e
            if fix is None and m.slot in('main','sheer') and c['cat']!='socks' :lip(m,.012,.003 if m.slot=='main' else .0005)
            if c['cat'] not in('socks',) and m.slot=='sheer':pass
            N=normals(m.V,m.F);ix,F,uv=charts(d,m);gp=np.clip(d.dist(m.V),0,.063);A['P'].append(m.V[ix]);A['N'].append(N[ix]);A['g'].append(gp[ix]);A['e'].append(m.A['e'][ix]);A['l'].append(m.A['loose'][ix]);A['u'].append(uv);A['W'].append(m.W[ix]);bys.setdefault(m.slot,[]).append(F+off);off+=len(ix)
        A={k:np.concatenate(v) for k,v in A.items()};assert np.isfinite(A['P']).all()
        parts=[(SLOT.index(s),np.vstack(bys[s])) for s in SLOT if s in bys];x=dict(I.x);y=A['P'][:,1];x['y0'],x['y1']=round(float(y.min()),3),round(float(y.max()),3);f=f'{OUT}k/{g}{i}.bin';pack(A['P'],A['N'],A['g'],A['e'],A['l'],A['u'],A['W'],parts,dict(x,mask=mask),f);return g,i,x,os.path.getsize(f),off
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
