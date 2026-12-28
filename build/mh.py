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
            F+=[(f'eyes/{s_}-eye-scale-incr',.65 if fem else .1),(f'cheek/{s_}-cheek-bones-incr',0 if fem else .4),(f'eyes/{s_}-eye-corner2-up',.25 if fem else 0),(f'cheek/{s_}-cheek-volume-decr',.3)]
        for n,k in F:
            if k: h.t(n,k)
        h.glam(fem)
    def glam(h,fem):
        """från fotomodell till modedocka"""
        L=[]
        if fem:
            L=[('head/head-round',.35),('head/head-invertedtriangular',.12),('nose/nose-scale-horiz-decr',.4),('nose/nose-scale-vert-decr',.25),('nose/nose-scale-depth-decr',.2),('nose/nose-point-up',.35),('nose/nose-hump-decr',.5),('nose/nose-point-width-decr',.5),('nose/nose-flaring-decr',.5),
               ('mouth/mouth-upperlip-volume-incr',.45),('mouth/mouth-lowerlip-volume-incr',.35),('mouth/mouth-cupidsbow-incr',.35),('mouth/mouth-angles-up',.55),('mouth/mouth-laugh-lines-in',.5),('mouth/mouth-dimples-out',.4),('mouth/mouth-scale-horiz-incr',.35),('expression/units/caucasian/mouth-corner-puller',.12),('chin/chin-width-decr',.45),('chin/chin-prominent-decr',.25),('chin/chin-bones-decr',.6),('chin/chin-jaw-drop-decr',.5),('head/head-age-decr',.4),('forehead/forehead-scale-vert-decr',.25),('expression/units/caucasian/eye-left-closure',.13),('expression/units/caucasian/eye-right-closure',.13),('expression/units/caucasian/eyebrows-left-inner-up',.08),('expression/units/caucasian/eyebrows-left-up',.45),('expression/units/caucasian/eyebrows-right-inner-up',.08),('expression/units/caucasian/eyebrows-right-up',.45)]
            for s_ in 'lr':L+=[(f'eyes/{s_}-eye-scale-incr',.7),(f'eyes/{s_}-eye-height3-incr',.25),(f'eyes/{s_}-eye-corner2-up',.7),(f'eyes/{s_}-eye-height2-incr',.45),(f'eyes/{s_}-eye-corner1-down',.25),(f'eyes/{s_}-eye-bag-decr',.6),(f'eyes/{s_}-eye-trans-in',.55),(f'eyes/{s_}-eye-trans-down',.12),(f'cheek/{s_}-cheek-volume-incr',.55),(f'cheek/{s_}-cheek-inner-incr',.35),
                (f'armslegs/{s_}-hand-scale-decr',.35),(f'armslegs/{s_}-hand-fingers-diameter-decr',.6),(f'armslegs/{s_}-upperarm-fat-decr',.5),(f'armslegs/{s_}-lowerarm-fat-decr',.4),(f'armslegs/{s_}-upperarm-shoulder-muscle-decr',.6),(f'armslegs/{s_}-foot-scale-decr',.35),(f'armslegs/{s_}-lowerleg-muscle-decr',.3)]
            L+=[('armslegs/upperlegs-height-incr',.55),('armslegs/lowerlegs-height-incr',.55),('measure/measure-waist-circ-decr',.62),('measure/measure-hips-circ-incr',.12),('measure/measure-underbust-circ-decr',.40),('measure/measure-bust-circ-incr',.12),('torso/torso-scale-horiz-decr',.40),('torso/torso-scale-depth-decr',.15),('measure/measure-neck-height-incr',.25),('measure/measure-thigh-circ-decr',.15),('stomach/stomach-tone-incr',.4),('measure/measure-upperarm-circ-decr',.35)]
        else:
            L=[('nose/nose-scale-vert-decr',.25),('nose/nose-hump-decr',.4),('mouth/mouth-angles-up',.5),('head/head-age-decr',.5),('chin/chin-bones-decr',.3)]
            for s_ in 'lr':L+=[(f'eyes/{s_}-eye-scale-incr',.8),(f'eyes/{s_}-eye-height2-incr',.35)]
        for n,k in L:h.t(n,k)
        # förstora ögonpartiet mjukt
        amp,rad=(.43,.37) if fem else (.16,.34);gi={n:np.unique(FV[GROUP==GN.index(n)]) for n in('helper-l-eye','helper-r-eye')};cs=[h.V[gi[n]].mean(0) for n in gi];v=h.V.copy()
        for c in cs:
            q=h.V-c;r=np.hypot(q[:,0],q[:,1]*1.15);f=amp*np.exp(-(r/rad)**4)*(h.V[:,2]>c[2]-.35)*(h.V[:,1]>c[1]-1.2);med=np.clip(-q[:,0]*np.sign(c[0])/.16,0,1);f=f*(1-.62*med);v[:,:2]+=q[:,:2]*f[:,None];v[:,2]+=.25*q[:,2]*f*(r<rad*1.2)
        for n,c in zip(gi,cs):v[gi[n]]=c+(h.V[gi[n]]-c)*(1+amp*.72)-np.array([0,0,.012 if fem else 0])
        h.V=v
        if fem: # smalare käke och lägre panna
            e=cs[0];v=h.V;fr=np.clip((v[:,2]-(e[2]-1.1))/.9,0,1);hd=(W[:,BONES.index('head')]>.3)|((np.arange(len(v))>=13380)&(v[:,1]>e[1]-1.2)&(np.abs(v[:,0])<1.6));t=np.clip((e[1]-.12-v[:,1])/.95,0,1);v[:,0]*=1-.17*hd*t*t*(3-2*t)*fr;v[:,0]*=1-.035*hd*fr;up=np.clip(v[:,1]-(e[1]+.42),0,None);v[:,1]-=.13*up*hd
        # slät, mjuk yta på kinder, käke och panna; ögon, näsa, läppar och öron rörs inte
        import scipy.sparse as sp
        f=FV[GROUP==GN.index('body')];n=len(h.V);ed=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,3]],f[:,[3,0]]]);A=sp.csr_matrix((np.ones(len(ed)*2),(np.r_[ed[:,0],ed[:,1]],np.r_[ed[:,1],ed[:,0]])),(n,n));A.data[:]=1;dg=np.maximum(np.asarray(A.sum(1)).ravel(),1)[:,None]
        v=h.V;e=cs[0];ax=np.abs(v[:,0]);reye=np.hypot(ax-abs(e[0]),(v[:,1]-e[1])*1.25);S1=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
        lip=np.zeros(n)
        for q in W0:
            if q.startswith('oris') and len(W0[q]):z=np.array(W0[q]);lip[z[:,0].astype(int)]+=z[:,1]
        mo=(v[:13380]*lip[:13380,None]).sum(0)/lip[:13380].sum();rm=np.hypot(v[:,0]/1.45,v[:,1]-mo[1]);rn=np.hypot(v[:,0]/.62,(v[:,1]-(mo[1]*.60+e[1]*.40))/1.0);h.mouth=mo
        k=S1(.26,.44,reye)*S1(.24,.42,rn)*S1(.20,.36,rm)*S1(e[2]-1.5,e[2]-.7,v[:,2])*S1(e[1]-1.5,e[1]-1.0,v[:,1])*(1-S1(.62,.80,ax)*(1-S1(e[1]+.35,e[1]+.7,v[:,1])))*S1(.4,.9,W[:,BONES.index('head')])*(np.arange(n)<13380);k=k[:,None]
        for i in range(34 if fem else 12):
            for l in(.55,-.575):h.V=h.V+l*k*((A@h.V)/dg-h.V)
        # större huvud och smalare hals och axlar
        J=S['joints'];jh=h.V[J[S['bones']['head']['head']]].mean(0);jn=h.V[J[S['bones']['neck_01']['head']]].mean(0);v=h.V;hw=W[:,BONES.index('head')];nw=W[:,BONES.index('neck_01')];sc_=1.20 if fem else 1.08
        hel=(np.arange(len(v))>=13380)&(v[:,1]>jh[1]-.3)&(np.abs(v[:,0])<2.2);hw=np.where(hel,1,hw);k=(1+(sc_-1)*hw)[:,None];v=jh+(v-jh)*k
        if fem:
            t=np.clip((v[:,1]-jn[1])/(jh[1]-jn[1]),-.4,1.4);r=nw*np.exp(-((t-.45)/.55)**2)*.13;v[:,0]*=1-r;v[:,2]=jn[2]+.25+(v[:,2]-jn[2]-.25)*(1-r)
            ar=sum(W[:,BONES.index(b)] for b in BONES if any(q in b for q in('clavicle','arm','hand','thumb','index_','middle','ring','pinky')));ys=h.V[J[S['bones']['upperarm_l']['head']]].mean(0)[1];v[:,0]-=np.sign(v[:,0])*.16*np.clip(ar,0,1)*1.0
        h.V=v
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
