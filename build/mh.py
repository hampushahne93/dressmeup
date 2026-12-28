import numpy as np, json
D='/home/claude/dl/deb/usr/share/makehuman/data/'
B=np.load(D+'3dobjs/base.npz'); T=np.load(D+'targets.npz',allow_pickle=True)
s=B['fgstr'].tobytes().decode();ix=list(B['fgidx']);GN=[s[i:j] for i,j in zip(ix,ix[1:]+[len(s)])]
GROUP=B['group'];FV=B['fvert'].astype(int);FU=B['fuvs'].astype(int);UV=B['texco'].astype(float)
S=json.load(open(D+'rigs/game_engine.mhskel'));W0=json.load(open(D+'rigs/default_weights.mhw'))['weights']
def order():
    o=[];
    def go(p):
        for b,v in S['bones'].items():
            if v['parent']==p:o.append(b);go(b)
    go(None);return o
BONES=order();PAR=[BONES.index(S['bones'][b]['parent']) if S['bones'][b]['parent'] else -1 for b in BONES]
W=np.zeros((len(B['coord']),len(BONES)))
for i,b in enumerate(BONES):
    for r in S['bones'][b].get('weights_reference') or S['bones'][b].get('reference') or [b]:
        if r in W0:
            a=np.array(W0[r]);W[a[:,0].astype(int),i]+=a[:,1]
W[(W.sum(1)<.01)&(B['coord'][:,1]>5),BONES.index('head')]=1;ss=W.sum(1,keepdims=True);W=np.where(ss>0,W/np.maximum(ss,1e-9),0)
class Human:
    def __init__(h,g):
        h.g=g;h.V=B['coord'].astype(float).copy();fem=g=='f';x='female' if fem else 'male';m='macrodetails/'
        h.t(m+f'caucasian-{x}-young',1)
        if fem: mus,wt,hg,ideal=.35,-.42,.55,.85
        else: mus,wt,hg,ideal=.68,-.12,.45,.8
        MU=[('minmuscle',max(0,1-2*mus)),('averagemuscle',1-abs(2*mus-1)),('maxmuscle',max(0,2*mus-1))]
        WE=[('minweight',max(0,-wt)),('averageweight',1-abs(wt)),('maxweight',max(0,wt))]
        for a,p in MU:
            for b,q in WE:
                if p*q<1e-4: continue
                for n,k in((m+f'universal-{x}-young-{a}-{b}',1),(m+f'height/{x}-young-{a}-{b}-maxheight',hg),(m+f'proportions/{x}-young-{a}-{b}-idealproportions',ideal)): h.t(n,p*q*k)
        F=[('head/head-oval',.5),('nose/nose-width3-decr',.35),('nose/nose-point-up',.15),('mouth/mouth-upperlip-volume-incr',.35),('mouth/mouth-lowerlip-volume-incr',.35),('chin/chin-triangle',.35),('head/head-age-decr',.35),('chin/chin-height-decr',.2),('nose/nose-scale-horiz-decr',.25)] if fem else [('head/head-rectangular',.25),('chin/chin-width-incr',.2),('chin/chin-jaw-drop-incr',.15)]
        for s_ in 'lr':
            F+=[(f'eyes/{s_}-eye-scale-incr',.65 if fem else .1),(f'cheek/{s_}-cheek-bones-incr',.4),(f'eyes/{s_}-eye-corner2-up',.25 if fem else 0),(f'cheek/{s_}-cheek-volume-decr',.3)]
        for n,k in F:
            if k: h.t(n,k)
    def t(h,n,w):
        k='targets/'+n
        if k+'.index' not in T: print('saknas',n);return
        i=T[k+'.index'];h.V[i]+=T[k+'.vector'].astype(float)*1e-3*w
    def joints(h):
        J=S['joints'];H=[h.V[J[S['bones'][b]['head']]].mean(0) for b in BONES];Tt=[h.V[J[S['bones'][b]['tail']]].mean(0) for b in BONES]
        return np.array(H),np.array(Tt)
    def faces(h,name):
        k=GROUP==GN.index(name);return FV[k],FU[k]
def mhclo(f,V):
    """placera ett MakeHuman-tillbehör på kroppen: läget, och tre basvertexar per punkt för vikterna"""
    sc=np.ones(3);R=[];d=[];mode=None;dele=[]
    for l in open(f):
        p=l.split()
        if not p or p[0]=='#':continue
        if p[0] in('x_scale','y_scale','z_scale'):a='xyz'.index(p[0][0]);sc[a]=abs(V[int(p[1])][a]-V[int(p[2])][a])/float(p[3])
        elif p[0]=='verts':mode='v'
        elif p[0]=='delete_verts':mode='d'
        elif mode=='v' and (p[0].lstrip('-').isdigit()):
            if len(p)==1:R.append(([int(p[0])]*3,[1,0,0],[0,0,0]))
            else:R.append(([int(x) for x in p[:3]],[float(x) for x in p[3:6]],[float(x) for x in p[6:9]] if len(p)>8 else [0,0,0]))
        elif mode=='d':dele+=p
        elif p[0]=='weights':break
    i=np.array([r[0] for r in R]);w=np.array([r[1] for r in R]);o=np.array([r[2] for r in R])
    return (V[i]*w[:,:,None]).sum(1)+o*sc,i,w,dele
