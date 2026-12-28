from shoe import *
import trimesh
G=lambda c,w:(lambda s:np.exp(-((s-c)/w)**2))
SL=dict(none=(0,None),cap=(.2,None),short=(.42,None),puff=(.40,lambda s:1+1.0*G(.2,.17)(s)),bigpuff=(.62,lambda s:1+1.55*G(.3,.24)(s)),elbow=(.95,None),flutter=(.5,lambda s:1+1.5*ss(.05,.5,s)),
 three=(1.5,None),long=(1.97,None),bell=(1.9,lambda s:1+1.9*ss(1.0,1.9,s)),bishop=(1.93,lambda s:1+1.15*G(1.45,.36)(s)),juliet=(1.97,lambda s:1+1.35*G(.24,.2)(s)),wide=(1.6,lambda s:1+.75*ss(0,1.4,s)))
class Item:
    def __init__(s):s.parts=[];s.x={}
    def add(s,*p):
        for q in p:
            if isinstance(q,list):s.add(*q)
            elif q is not None:s.parts.append(q)
        return s
def slot(m,n):m.slot=n;return m
def bodice(d,neck='heart',sl='none',ease=.005,ybot=None,depth=0,fit=True,inn=0,soft=None):
    L,sh=SL[sl];m=torso(d,neck,L,ybot=(d.yw-.022) if ybot is None else ybot,ease=ease,shape=sh,depth=depth,inn=inn)
    puff=sh is not None;aw=m.A['aw']
    if neck in STRAPLESS or neck=='off':d.drape(m,.005,.0 if not puff else .6,50,10,ease=.97 if not puff else 1.,pin=.05+0*aw)
    else:hang(d,m,.005,0 if not puff else .8,50,ease=.965 if not puff else 1.,hold=.6)
    return slot(m,'main')
def sk(d,kind,**k):
    K=dict(mini=dict(y1=.68,flare=.14,hug=1,wave=(.004,7)),bodycon=dict(y1=.62,flare=.02,hug=1,wave=(.001,5),follow=.85),skater=dict(y1=.62,flare=.44,wave=(.020,12),hug=.5),circle=dict(y1=.47,flare=.52,wave=(.026,13),hug=.5,N=140),
     pleat=dict(y1=.60,flare=.17,pleat=32,hug=.5,N=192,row=.028,hold=.03,steps=60),pleatmidi=dict(y1=.36,flare=.15,pleat=36,hug=.5,N=216,row=.034,hold=.03,steps=60),pencil=dict(y1=.47,flare=-.02,hug=1,wave=(.0,5),follow=.8),midi=dict(y1=.34,flare=.24,wave=(.012,7),hug=.5,follow=.6),
     maxi=dict(y1=.06,flare=.25,wave=(.016,8),hug=.5,follow=.6,N=132,row=.024),column=dict(y1=.06,flare=.045,wave=(.006,6),hug=1,follow=.75,row=.024),mermaid=dict(y1=.03,flare=lambda l:.95*max(0,l-.50)**1.25,wave=(.022,8),start=.45,hug=1,follow=.8,N=140,row=.024),trumpet=dict(y1=.05,flare=lambda l:.62*max(0,l-.33)**1.15,wave=(.018,8),start=.3,hug=1,follow=.7,N=140,row=.024),
     ball=dict(y1=-.10,to=.012,flare=lambda l:.46*l+.075*(1-np.exp(-l/.09)),wave=(.034,17),hug=.5,hold=.03,follow=.22,N=252,row=.036,steps=50),bigball=dict(y1=-.20,to=.012,flare=lambda l:.50*l+.12*(1-np.exp(-l/.12)),wave=(.040,19),hug=.5,hold=.05,follow=.12,N=270,row=.038,steps=45),tutu=dict(y1=.70,flare=lambda l:.72*l+.03*(1-np.exp(-l/.04)),wave=(.024,24),hug=.5,hold=.14,follow=.3,N=290,row=.026,steps=24,grav=2),
     bubble=dict(y1=.62,flare=.16,bulge=.085,wave=(.011,9),hug=.5,hold=.12,follow=.4,steps=30,grav=2),highlow=dict(y1=.16,flare=.42,wave=(.02,9),hug=.5,length=lambda t:.56+.44*(1-np.cos(t))/2,N=150,row=.022),slit=dict(y1=.06,flare=.17,wave=(.012,7),hug=.5,slit=(28,.38),follow=.6,N=132,row=.024),
     hanky=dict(y1=.40,flare=.42,wave=(.018,8),hug=.5,length=lambda t:.86+.14*np.cos(4*t),N=144),aline=dict(y1=.60,flare=.23,wave=(.003,6),hug=.5,hold=.02))[kind].copy();K.update(k);m=skirt(d,**K);return slot(m,'main')
def over(d,base,n=2):
    """tyll i flera lager utanpå kjolen, med egna veck"""
    y=base.V[:,1];y0=y.max();cz=d.J['spine_01'][2]*.6;q=base.V-[0,0,cz];q[:,1]=0;q/=np.linalg.norm(q,axis=1,keepdims=True)+1e-9;l=np.clip((y0-y)/max(y0-y.min(),.1),0,1);th=np.arctan2(q[:,0],q[:,2]);O=[]
    for i in range(n):
        m=Mesh(base.V+q*(.003+.004*i+(.014+.024*i)*l+(.012+.004*i)*np.sin(th*(31+8*i)+i*2+3*np.sin(th*5+i))*l**.7)[:,None],base.F.copy(),base.W.copy(),**{k:v.copy() for k,v in base.A.items()});m.V[:,1]=np.maximum(m.V[:,1]+.02*i*l,.008);m.per=getattr(base,'per',.96);O.append(slot(m,'sheer'))
    return O
def tiers(d,ys,fl=.3,amp=.012,n=12,slotn='main',**k):
    """volanger i våningar"""
    M=[];y0=d.yw;r=None
    for i,y in enumerate(ys):
        N=150;kk=dict(flare=fl,wave=(amp*(1+.35*i),n+3*i),hug=.5,N=N,row=.022,follow=.45,seed=i+2);kk.update(k)
        if i==0:m=skirt(d,y1=y,**kk)
        else:
            p=lastring(M[-1]);cz=d.J['spine_01'][2]*.6;rr=polar(p,N,cz);rr=np.convolve(np.r_[rr[-12:],rr,rr[:12]],np.ones(25)/25,'same')[12:-12]-.004;yy=p[:,1].mean()+.018;m=skirt(d,y0=yy,y1=y,r0=rr,start=0,**{**kk,'flare':fl*.9});m.A['v']+=y0-yy;m.A['loose']=np.clip((y0-m.V[:,1]),0,1)**1.35*.7
        M.append(slot(m,slotn))
    return M
def ribs(V,rows,cols,closed=False):
    i=np.arange(rows-1).repeat(cols-1)*cols+np.tile(np.arange(cols-1),rows-1);return np.vstack([np.stack([i,i+cols,i+cols+1],1),np.stack([i,i+cols+1,i+1],1)])
def roses(src,P_,r=.024,sl='trim',seed=3):
    """tygrosor: kronblad i spiral, lagda på plaggets yta"""
    rng=np.random.default_rng(seed);p,n,w=surf(src,np.asarray(P_,float),.002);M=[]
    for k in range(len(p)):
        R=r*(.75+.5*rng.random());z=n[k];a=np.cross(z,[0,1,0]);a/=np.linalg.norm(a)+1e-9;b=np.cross(z,a);K=64;t=np.linspace(0,1,K);an=t*2*np.pi*3.4+rng.random()*6;rr=R*(.10+.90*t**.8)*(1+.15*np.sin(an*2.45));V=[]
        for j,(h,o) in enumerate(((0,-.16),(.45,-.02),(.8,.05),(.95,.20))):
            q=rr*(1+o*(.4+t));hh=R*(h*(1.35-.85*t)+.05);V.append(p[k]+a*(np.cos(an)*q)[:,None]+b*(np.sin(an)*q)[:,None]+z*hh[:,None])
        V=np.vstack(V);M.append(part(V,ribs(V,4,K),np.repeat(w[k][None],len(V),0),sl))
    r_=join(*M);r_.slot=sl;return r_
def feathers(src,path,L=.10,n=60,sl='main',seed=5,out=.6,down=1.,lay=3):
    """fjädrar längs en linje"""
    P_=np.asarray(path,float);P_=np.vstack([P_,P_[:1]]) if np.linalg.norm(P_[0]-P_[-1])<.08 and len(P_)>20 else P_;l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P_,axis=0),axis=1))];rng=np.random.default_rng(seed);M=[]
    for q in range(lay):
        t=(np.arange(n)+rng.random(n)*.8)/n*l[-1];p=np.stack([np.interp(t,l,P_[:,i]) for i in range(3)],1);p[:,1]+=q*L*.16;p,nn,w=surf(src,p,.003+.002*q);nn[:,1]*=.3
        for k in range(n):
            z=nn[k]/(np.linalg.norm(nn[k])+1e-9);s=np.cross([0,1,0],z);s/=np.linalg.norm(s)+1e-9;LL=L*(.7+.5*rng.random());sw=(rng.random()-.5)*.7;m=7;V=[]
            for i in range(m):
                u=i/(m-1);c=p[k]+(-down*np.array([0,1.,0])*(u-.18*u*u)+z*(out*u-.35*out*u*u)+s*sw*u*u)*LL;wd=LL*.13*np.sin(np.pi*min(1,.12+u*.88))**.7+.0006;V+=[c-s*wd-z*wd*.35,c,c+s*wd-z*wd*.35]
            V=np.array(V);x=part(V,ribs(V,m,3),np.repeat(w[k][None],len(V),0),sl);x.A['loose']=np.repeat(np.linspace(0,1,m)**1.5,3)*.10;M.append(x)
    r_=join(*M);r_.slot=sl;return r_
def fringe(src,y,L=.10,n=150,sl='main',d=None):
    """fransar runt plagget"""
    p0=hoop(d,src,y,n);p,nn,w=surf(src,p0,.003);M=[]
    for k in range(n):
        z=nn[k]*[1,.2,1];z/=np.linalg.norm(z)+1e-9;s=np.cross([0,1.,0],z);V=[]
        for i in range(5):
            u=i/4;c=p[k]+np.array([0,-L*u,0])+z*(.004+.010*u*(1+.5*np.sin(k*2.4)));V+=[c-s*.0016,c+s*.0016+z*.0006]
        V=np.array(V);x=part(V,ribs(V,5,2),np.repeat(w[k][None],len(V),0),sl);x.A['loose']=np.repeat(np.linspace(0,1,5),2)*.22;M.append(x)
    r_=join(*M);r_.slot=sl;return r_
def beads(src,path,r=.0042,step=.0095,sl='metal'):
    """pärlor eller stenar tätt längs en linje"""
    P_=np.asarray(path,float);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P_,axis=0),axis=1))];t=np.arange(0,l[-1],step);p=np.stack([np.interp(t,l,P_[:,i]) for i in range(3)],1);p,nn,w=surf(src,p,r*.55);g=trimesh.creation.icosphere(1,r);V=(p[:,None]+g.vertices[None]).reshape(-1,3);F=(g.faces[None]+np.arange(len(p))[:,None,None]*len(g.vertices)).reshape(-1,3);return part(V,F,np.repeat(w,len(g.vertices),0),sl)
def lacing(src,y0,y1,w=.022,n=7,back=False,sl='trim'):
    """korsettsnörning"""
    ys=np.linspace(y0,y1,n);M=[]
    for s in(-1,1):
        for i in range(n-1):p=[front(src,s*w*(1-2*t),ys[i]+(ys[i+1]-ys[i])*t) for t in np.linspace(0,1,7)];q,nn,wt=surf(src,np.array(p),.0045+.0015*(s>0));V,F=tube(q,.0017,6);M.append(part(V,F,np.vstack([np.repeat(wt,6,0),wt[:1],wt[-1:]]),sl))
        M.append(buttons(src,s*w,ys,.0040))
    M.append(bow(src,0,y1-.004,.026,sl,tails=.09));return M
def boning(src,d,xs=(-.075,-.045,.045,.075),sl='trim'):
    return [ribbon(src,np.array([front(src,x*(1-.25*t),d.yb+.03-(d.yb+.05-d.yw)*t) for t in np.linspace(0,1,14)]),.007,.001,sl,.002) for x in xs]
def peplum(d,b,L=.15,fl=.55,sl='main',**k):
    m=skirt(d,d.yw+.004,d.yw-L,flare=fl,wave=k.get('wave',(.012,13)),hug=.5,N=180,row=.018,follow=.1,fit=.012,length=k.get('length'));return slot(m,sl)
def train(d,b,y1=-.55,w0=1.05,sl='main',fl=.40):
    """öppen överkjol med släp bak"""
    m=skirt(d,d.yw+.006,y1,flare=lambda l:fl*l+.07*(1-np.exp(-l/.09)),wave=(.034,16),hug=.5,hold=.05,N=252,row=.036,follow=.12,steps=40,fit=.016,to=.014,length=lambda t:.74+.26*(1-np.cos(t))/2);a=np.abs(np.arctan2(m.V[:,0],m.V[:,2]));m=m.clip(a-w0*(.35+.65*np.clip((d.yw-m.V[:,1])/.5,0,1)));return slot(m,sl)
def neckloop(d,b):
    return loop_near(b,np.array([0,b.V[:,1].max()-.02,0]))
FX=dict(
 roshals=lambda d,b,s:roses(b,(lambda p:p[p[:,2]>-.03][::5])(neckloop(d,b)),.021),
 rosmidja=lambda d,b,s:roses(b,hoop(d,b,d.yw+.01,15),.026),
 roskjol=lambda d,b,s:roses(s,(lambda y,a:np.stack([np.sin(a)*3,y,np.cos(a)*3],1))(*(lambda n:(s.V[:,1].min()+.08+.45*np.random.default_rng(4).random(n)**1.6,np.random.default_rng(6).random(n)*6.28))(58))*0+(lambda i:s.V[i])(np.random.default_rng(4).choice(np.where(s.V[:,1]<d.yw-.18)[0],58,False)),.034),
 fjaderfall=lambda d,b,s:feathers(s,lastring(s)+[0,.075,0],.13,120,'trim',lay=4),
 fjaderbyst=lambda d,b,s:feathers(b,neckloop(d,b)-[0,.018,0],.075,90,'trim',lay=3,down=.75,out=.8),
 fransar=lambda d,b,s:[fringe(s,y,.13,150,'trim',d) for y in np.linspace(d.yw-.05,s.V[:,1].min()+.05,4)],
 parlhals=lambda d,b,s:beads(b,neckloop(d,b)-[0,.004,0],.0042,.0092,'sheer' if 0 else 'metal'),
 snorning=lambda d,b,s:lacing(b,d.yb+.0,d.yw+.02),stang=lambda d,b,s:boning(b,d),
 skarp=lambda d,b,s:[bow(b,0,d.yw+.01,.12,back=True,tails=.55)],stornbow=lambda d,b,s:bow(b,0,d.yb+.0,.10,tails=0),
 slap=lambda d,b,s:train(d,b,sl='trim'),slaptyll=lambda d,b,s:[slot(train(d,b,fl=.44),'sheer'),slot(train(d,b,fl=.38),'sheer')],skort=lambda d,b,s:peplum(d,b),skortbak=lambda d,b,s:peplum(d,b,.30,.6,length=lambda t:.45+.55*(1-np.cos(t))/2),
 axelvolang=lambda d,b,s:ruffle(b,neckloop(d,b)-[0,.004,0],.085,.012,36,True,'main',True,.55),dubbelvolang=lambda d,b,s:[ruffle(b,neckloop(d,b)-[0,.004,0],.11,.012,36,True,'main',True,.42),ruffle(b,neckloop(d,b)-[0,.002,0],.06,.012,40,True,'main',True,.7)],
 fallvolang=lambda d,b,s:ruffle(s,lastring(s)+[0,.02,0],.075,.014,60,True,'trim',True,.45),
 guldbalte=lambda d,b,s:belt(d,b,d.yw+.012,.034,'trim',True))
def dress(d,neck,sl,kind,sheer=False,belt_=None,bow_=None,st=None,ruf=None,fl=None,depth=0,back=False,inn=0,sheersl=False,fx=(),**k):
    I=Item();b=bodice(d,neck,sl,depth=depth,inn=inn);s=sk(d,kind,**k) if isinstance(kind,str) else tiers(d,*kind[0],**kind[1]);src=b;I.add(b)
    I.add(s)
    if sheer:I.add(over(d,s))
    w=s if not isinstance(s,list) else s[0]
    if belt_:I.add(ribbon(b,hoop(d,b,d.yw+.012),belt_,.004,'trim',.002,closed=True))
    if bow_:I.add(bow(b,0,d.yw+.012,bow_,back=back,tails=bow_*(3.2 if back else 1.9)))
    if st:I.add(straps(d,b,**st))
    if ruf:
        h,dn,o=ruf;p=loop_near(b,np.array([0,d.J['upperarm_l'][1]+.02,0]));I.add(ruffle(b,p-[0,.004,0],h,.010,34,True,'main',dn,o))
    for f in fx:I.add(FX[f](d,b,s if not isinstance(s,list) else s[-1]))
    I.x['yw']=round(float(d.yw),3);I.x['ga']={'ball':1.,'bigball':1.,'circle':.7,'skater':.7,'tutu':.8,'bubble':1.,'maxi':.6,'midi':.4,'highlow':.7,'hanky':.6}.get(kind if isinstance(kind,str) else '',.8 if not isinstance(kind,str) else 0)
    I.x['arm']=.16 if kind in('ball','bigball') else .1 if kind in('tutu','bubble','highlow','circle','skater') else .05;return I
def top(d,neck,sl='short',ease=.014,ybot=None,thick=.009,grav=5,flare=.0,follow=.7,ext=None,steps=110,armease=None,depth=0,inn=0,wave=(.002,5),tuck=False):
    L,sh=SL[sl];yj=d.yw+.03;m=torso(d,neck,L,ybot=yj if ext is None or ext<yj else ext,ease=ease,shape=sh,armease=armease,depth=depth,inn=inn)
    if ext is None:ext=d.yh+.02
    if ext<yj:m=extend(d,m,ext,flare,follow,wave)
    hang(d,m,thick,grav,steps);return slot(m,'main')
def T(d,*a,x=(),**k):
    m=top(d,*a,**k);I=Item().add(m)
    for f in x:I.add(f(m))
    I.x['arm']=.05;return I
def B(d,*a,x=(),neck='heart',sl='none',st=None,**k):
    m=bodice(d,neck,sl,**k);I=Item().add(m)
    if st:I.add(straps(d,m,**st))
    for f in x:I.add(f(m))
    return I
def S(d,kind,waist=.035,sheer=False,x=(),**k):
    I=Item();m=sk(d,kind,y0=d.yw,**k) if isinstance(kind,str) else tiers(d,*kind[0],**kind[1]);m0=m if not isinstance(m,list) else m[0];I.add(m)
    if sheer:I.add(over(d,m))
    if waist:I.add(ribbon(m0,hoop(d,m0,d.yw-.013),waist,.0015,'main',.0025,closed=True))
    for f in x:I.add(f(m0))
    I.x['yw']=round(float(d.yw-.03),3);I.x['ga']={'ball':1.,'circle':.7,'skater':.7,'tutu':.8,'bubble':1.,'maxi':.6,'midi':.4}.get(kind if isinstance(kind,str) else '',0);I.x['arm']=.16 if kind in('ball','bigball') else .08;return I
def P_(d,x=(),waist=.036,**k):
    m=slot(pants(d,**k),'main');I=Item().add(m);y=(k.get('rise') or d.yw)-.016
    if waist:I.add(ribbon(m,hoop(d,m,y),waist,.001,'main',.002,closed=True))
    for f in x:I.add(f(m))
    return I
pocket=lambda x,y,w=.10,h=.11,s='main':lambda m:ribbon(m,np.stack([np.full(7,x),np.linspace(y+h/2,y-h/2,7),np.full(7,front(m,x,y)[2])],1),w,.002,s,.0025)
zipp=lambda y0,y1,x=0,w=.009:lambda m:ribbon(m,np.array([front(m,x,y) for y in np.linspace(y0,y1,24)]),w,.002,'metal',.002)
butt=lambda y0,y1,n,x=0,r=.0058:lambda m:buttons(m,x,np.linspace(y0,y1,n),r)
placket=lambda y0,y1,w=.03:lambda m:ribbon(m,np.array([front(m,0,y) for y in np.linspace(y0,y1,24)]),w,.001,'main',.0015)
def coat(d,sl='long',ybot=None,ease=.026,thick=.02,V=.12,gap=.012,lap=.055,col='blazer',btn=2,flare=.03,neck='crew',belted=False,shoulder=0,x=(),db=False,over_=0,cl='main'):
    """jacka eller kappa, öppen framtill"""
    L,sh=SL[sl];ybot=d.yh-.02 if ybot is None else ybot;yj=d.yw+.03;m=torso(d,neck,L,ybot=max(yj,ybot),ease=ease,shape=sh,armease=ease*.8)
    if ybot<yj:m=extend(d,m,ybot,flare,.8,(.004,5))
    yt=d.J['neck_01'][1]-.03;yv=yt-V;w=lambda y:gap+.058*np.clip((y-yv)/(yt-yv),0,1)**1.0 if V else gap+0*y
    m=opening(m,w);b=m.V[m.border()];hang(d,m,thick,4,80,hold=.5);slot(m,'main');I=Item().add(m)
    if belted:
        q=np.abs(m.V[:,1]-(d.yw+.01));k=np.exp(-(q/.05)**2)*(1-m.A['aw']);c=np.array([0,0,d.J['spine_01'][2]]);dd=d.dist(m.V);g=d.dist(m.V,True)[1];g/=np.linalg.norm(g,axis=1,keepdims=True)+1e-6;m.V-=g*(k*np.clip(dd-.019,0,.08))[:,None];p=hoop(d,m,d.yw+.01);I.add(ribbon(m,p,.038,.005,'main',.004,closed=True));I.add(bow(m,.015,d.yw+.01,.035,tails=.16,slot='main'))
    if lap:
        for s in(-1,1):
            ys=np.linspace(yt+.016,yv-.01,22);p=[]
            for i,y in enumerate(ys):t=i/21;ww=lap*(.55+1.15*t)*(1-ss(.62,1.,t))+.004;p.append(front(m,s*(w(y)+ww*.5),y))
            I.add(ribbon(m,p,1,.003,cl,.0035,wfun=lambda t:lap*(.55+1.15*t)*(1-ss(.62,1.,t))+.004))
    if col:I.add(slot(collar(d,m,col),cl))
    if btn:I.add(buttons(m,gap+.012,np.linspace(yv-.02,yv-.02-.075*(btn-1),btn),.0085))
    if btn and db:I.add(buttons(m,-gap-.05,np.linspace(yv-.02,yv-.02-.075*(btn-1),btn),.0085))
    for f in x:I.add(f(m))
    I.x['arm']=.08;return I
def cape(d,y1=.5,flare=.5,slotn='main',fast=True):
    cz=d.J['neck_01'][2];y0=d.J['neck_01'][1]-.012;N=140;r=np.full(N,.066 if d.g=='f' else .078);m=skirt(d,y0=y0,y1=y1,r0=r,cz=cz,N=N,wave=(.02,9),start=.12,sim=False,follow=0,flare=lambda l:.22*(1-np.exp(-l/.07))+flare*max(0,l-.1),row=.02)
    m=opening(m,lambda y:.02+.16*np.clip((y0-y),0,1));arm=ss(.2,.9,0*m.V[:,0]);d.drape(m,.016,6,120,10,pin=1-ss(y0-.03,y0-.008,m.V[:,1]) if 0 else ss(y0-.03,y0-.01,m.V[:,1]),bend=.35)
    y=m.V[:,1];W_=np.zeros_like(m.W);s3,s2,pv=bi('spine_03','spine_02','pelvis');a=ss(d.yw,d.yb,y);W_[:,s3]=a;W_[:,pv]=(1-a);m.W=W_;m.A['loose']=np.clip(y0-.15-y,0,1)**1.3;I=Item().add(slot(m,slotn));V,F=tube([[-.022,y0-.004,cz+.083],[0,y0-.012,cz+.09],[.022,y0-.004,cz+.083]],.004,8);I.add(part(V,F,np.repeat(onehot(('spine_03',1))[None],len(V),0),'metal'));I.x['arm']=.12;return I
def hood(d,m):
    n=26;a=np.linspace(-1.95,1.95,n)+np.pi;c=np.array([0,d.J['neck_01'][1]-.012,d.J['neck_01'][2]+.006]);r=.016+.030*np.cos((a-np.pi)/2.05*np.pi/2)**.8;R0=.074+r*.55;p=np.stack([np.sin(a)*R0,c[1]-.012*np.cos((a-np.pi)*.9)-.02+.0*a,c[2]+np.cos(a)*R0*1.05],1);V,F=tube(p,r,14,flat=1.25);return part(V,F,np.repeat(onehot(('spine_03',.8),('neck_01',.2))[None],len(V),0),'main')
def cord(d,m):
    M=[]
    for s in(-1,1):
        q=[front(m,s*(.022+.004*np.sin(i*.6)),d.J['neck_01'][1]-.055-i*.013) for i in range(11)];p,n,w=surf(m,np.array(q),.004);V,F=tube(p,.0022,6);M.append(part(V,F,np.vstack([np.repeat(w,6,0),w[:1],w[-1:]]),'trim'))
    return M
def socks(d,ytop,ease=.0016):
    k=d.BW[:,LEG['l']+LEG['r']].sum(1);m=Mesh(d.BV+d.BN*ease,d.BF,d.BW);m=m.clip(np.where(k>.02,ytop-m.V[:,1],-.05)) if ytop<d.yc-.03 else m.clip(ytop-m.V[:,1]).clip(.2-0*m.V[:,1]);a=m.W[:,ARM].sum(1);m=m.clip(.5-a);return Item().add(slot(attrs(m,loose=0.),'main'))
def shoes(d,**k):p,i=shoe(d,**k);I=Item().add(p);I.x.update(i);return I
def jump(d,neck,sl,**k):
    I=Item();b=bodice(d,neck,sl);I.add(b);p=slot(pants(d,**k),'main');I.add(p);I.add(ribbon(b,hoop(d,b,d.yw+.008),.035,.004,'trim',.003,closed=True));return I
# ------------------------------------------------------------------ kollektionen
C=[]
def add(cat,name,fn,fab,col,tags,trim=None,pat=None,pc=None,rib=0,rank=0,sheer=None,m=0,gem=None,lac=None,gc=None):C.append(dict(gem=gem,lac=lac,gc=gc,cat=cat,name=name,fn=fn,fab=fab,col=col,trim=trim or col,tags=tags,pat=pat,pc=pc,rib=rib,rank=rank,sheer=sheer,m=m))
D=lambda n,*a,fab='satin',col='#c22b4a',tags='',**k:add('dress',n,(lambda d,a=a,kk={q:v for q,v in k.items() if q not in('trim','pat','pc','rib','rank','shc','gem','lac','gc')}:dress(d,*a,**kk)),fab,col,tags,k.get('trim'),k.get('pat'),k.get('pc'),k.get('rib',0),k.get('rank',0),k.get('shc'),gem=k.get('gem'),lac=k.get('lac'),gc=k.get('gc'))
# --- balklänningar och gala
D('Midnattsbalen','heart','none','bigball',sheer=True,belt_=.03,fab='satin',col='#1d2a66',tags='gala saga',trim='#c9d3ff',shc='#4a5fc0')
D('Rosenbalen','off','puff','ball',bow_=.075,fab='satin',col='#d98c9c',tags='gala romantisk saga',trim='#b65a72')
D('Askungen','off','cap','bigball',sheer=True,ruf=(.06,True,.5),fab='satin',col='#9cc4ec',tags='gala saga',shc='#dbeeff')
D('Champagnedrömmen','heart','none','ball',sheer=True,fab='sequin',col='#d9b98c',tags='gala party lyx',shc='#f1dfc2')
D('Smaragddrottningen','square','juliet','ball',belt_=.035,fab='velvet',col='#0f5a43',tags='gala saga lyx',trim='#d4ad4e')
D('Snödrottningen','v','bell','bigball',sheer=True,fab='satin',col='#eaf3fb',tags='gala saga vinter',trim='#a9cde8',shc='#cfe6f7',rank=2)
D('Rubinbalen','straight','none','ball',belt_=.03,bow_=.11,back=True,fab='satin',col='#a30f2d',tags='gala lyx romantisk')
D('Svarta svanen','heart','none','bigball',sheer=True,fab='velvet',col='#141218',tags='gala gotisk',shc='#2b2733',rank=1)
D('Vita svanen','heart','flutter','ball',sheer=True,fab='satin',col='#fbfaf7',tags='gala saga brud',shc='#ffffff')
D('Solrosbalen','off','short','ball',fab='satin',col='#f0b63a',tags='gala sommar saga',trim='#a8701a',belt_=.035)
D('Lavendelprinsessan','square','bigpuff','ball',sheer=True,bow_=.06,fab='satin',col='#b7a2dc',tags='gala saga romantisk',shc='#dccff2')
D('Volangbalen','heart','none',(([.80,.55,.28,.04],.42),dict(amp=.014,n=14,hold=.16,steps=30,follow=.2)),fab='satin',col='#e8a7b8',tags='gala saga romantisk',rank=1)
D('Stjärnhimlen','v','none','bigball',st=dict(x=.09,w=.03),sheer=True,fab='sequin',col='#23205a',tags='gala futur saga',shc='#5b57b8',rank=3)
D('Persikobalen','one','none','ball',fab='chiffon',col='#f4b393',tags='gala sommar romantisk',belt_=.025)
D('Hovdansen','boat','three','ball',fab='brocade',col='#7a2447',tags='gala saga retro',trim='#d8b25a',belt_=.04,pat='brocade',pc='#c68a4f')
D('Brudklänningen','v','long','ball',sheer=True,belt_=.03,fab='lace',col='#fdfbf6',tags='gala brud romantisk',shc='#ffffff',rank=1)
D('Klassisk brud','heart','none','bigball',sheer=True,fab='satin',col='#fcfaf5',tags='gala brud saga',shc='#ffffff',belt_=.03,rank=2)
# --- aftonklänningar
D('Röda mattan','heart','none','mermaid',fab='satin',col='#b3112c',tags='gala lyx party')
D('Sjöjungfrun','one','none','mermaid',fab='sequin',col='#1c8a8c',tags='gala saga strand')
D('Guldstatyetten','halter','none','trumpet',fab='sequin',col='#d1a23c',tags='gala lyx party')
D('Silverskärmen','v','long','mermaid',fab='sequin',col='#b9bec8',tags='gala futur lyx',rank=1)
D('Hollywoodnatt','straight','none','slit',st=dict(x=.085,r=.003),fab='satin',col='#7d0f22',tags='gala lyx retro')
D('Svart elegans','halter','none','slit',fab='crepe',col='#121214',tags='gala lyx kontor')
D('Sidenvåg','deepv','none','slit',st=None,fab='satin',col='#2c6e5a',tags='gala lyx party',inn=.03,belt_=.02)
D('Grekisk gudinna','one','none','maxi',fab='chiffon',col='#f7f3ea',tags='gala saga sommar',trim='#d2a73e',belt_=.03)
D('Vinröd sammet','off','long','trumpet',fab='velvet',col='#5a1026',tags='gala vinter lyx gotisk')
D('Havsbris','v','flutter','maxi',fab='chiffon',col='#7fb7cf',tags='gala strand sommar')
D('Kopparflamman','square','none','column',st=dict(x=.088,w=.028),fab='satin',col='#b5602f',tags='gala retro lyx')
D('Isblå slits','heart','none','slit',fab='sequin',col='#a6cfe8',tags='gala vinter party')
D('Art deco','v','cap','column',fab='sequin',col='#1b1b1f',tags='gala retro party',pat='deco',pc='#c9a24a',trim='#c9a24a',belt_=.022)
D('Mörk ros','mock','long','trumpet',fab='lace',col='#1a1418',tags='gala gotisk',rank=2)
D('Turkos dröm','halter','none','maxi',fab='chiffon',col='#26a7a5',tags='gala strand sommar',belt_=.03)
D('Plommonviol','boat','cap','mermaid',fab='crepe',col='#5b2a63',tags='gala lyx')
D('Vit kolumn','one','none','column',fab='crepe',col='#f8f7f4',tags='gala brud lyx futur')
# --- fest
D('Lilla svarta','straight','none','bodycon',st=dict(x=.08,r=.0032),fab='crepe',col='#101012',tags='party lyx y2k')
D('Discokula','v','none','mini',st=dict(x=.085,r=.003),fab='sequin',col='#c3c8d3',tags='party y2k futur')
D('Paljettstorm','crew','long','mini',fab='sequin',col='#c21f63',tags='party y2k')
D('Rosa ballong','heart','none','bubble',bow_=.07,back=True,fab='satin',col='#f07ba8',tags='party söt y2k')
D('Tyllmolnet','heart','none','tutu',sheer=True,fab='satin',col='#f7b6cf',tags='party söt saga',shc='#ffd9e8')
D('Svart tyll','straight','none','tutu',sheer=True,belt_=.03,st=dict(x=.08,r=.004),fab='satin',col='#17161a',tags='party gotisk rock',shc='#2d2a33')
D('Cocktail i rött','v','cap','skater',fab='crepe',col='#c4122f',tags='party romantisk',belt_=.025)
D('Neonnatt','square','none','bodycon',st=dict(x=.09,w=.025),fab='latex',col='#d4ff2a',tags='party futur y2k')
D('Metallic mini','halter','none','mini',fab='latex',col='#b46bff',tags='party futur y2k',rank=1)
D('Volangfest','off','flutter',(([.88,.76,.64],.34),dict(amp=.012,n=13)),fab='crepe',col='#ff5a3c',tags='party sommar')
D('Smoking','v','long','mini',fab='crepe',col='#15151a',tags='party kontor lyx',x=None) if 0 else None
D('Sammetsnatt','square','juliet','skater',fab='velvet',col='#2b1a55',tags='party gotisk vinter')
D('Guldregn','heart','none','skater',sheer=True,fab='sequin',col='#d9a733',tags='party lyx',shc='#f5d98d')
D('Asymmetri','one','none','highlow',fab='satin',col='#ff7a59',tags='party gala sommar')
D('Hög och låg','heart','none','highlow',sheer=True,belt_=.03,fab='satin',col='#7a3bbd',tags='party gala',shc='#b48be0')
D('Fuchsia båge','one','none','bodycon',bow_=.09,fab='satin',col='#d6157d',tags='party y2k')
D('Körsbärsbubbel','square','puff','bubble',fab='satin',col='#8f1030',tags='party söt romantisk')
# --- sommar och vardag
D('Blomsteräng','square','puff','midi',fab='cotton',col='#fdf6e9',tags='sommar romantisk vardag',pat='flower',pc='#d9576b')
D('Citronklänningen','heart','none','skater',st=dict(x=.085,w=.03),fab='cotton',col='#ffe36b',tags='sommar söt retro',pat='flower',pc='#ffffff')
D('Picknick','square','cap','skater',st=dict(x=.09,w=.034),fab='cotton',col='#ffffff',tags='sommar retro vardag söt',pat='gingham',pc='#d12f3f',belt_=.03)
D('Polkadot','heart','none','circle',belt_=.035,fab='cotton',col='#c4172f',tags='retro söt party',pat='dots',pc='#ffffff',trim='#1a1a1a')
D('Marinrand','boat','short','skater',fab='jersey',col='#f7f7f2',tags='sommar vardag strand',pat='stripes',pc='#1f3566')
D('Linneklänningen','v','short','midi',fab='linen',col='#d9c7a5',tags='sommar vardag boho',belt_=.03)
D('Bohodröm','v','bell','maxi',fab='cotton',col='#c9693a',tags='boho sommar',pat='paisley',pc='#f3dcae')
D('Trappvolang','straight','none',(([.82,.60,.36,.14],.22),dict(amp=.009,n=12)),st=dict(x=.085,r=.0035),fab='cotton',col='#ffffff',tags='boho sommar strand romantisk')
D('Tropisk natt','halter','none','maxi',fab='chiffon',col='#0d5c63',tags='strand sommar party',pat='tropic',pc='#ff8a5c')
D('Solnedgång','heart','none','hanky',st=dict(x=.085,r=.003),fab='chiffon',col='#ff9466',tags='strand sommar boho',pat='ombre',pc='#d63a7a')
D('Skoldagen','round','short','pleat',fab='cotton',col='#23345c',tags='vardag retro söt') if 0 else None
D('Prickig blå','v','flutter','midi',fab='chiffon',col='#33509b',tags='sommar vardag romantisk',pat='dots',pc='#ffffff')
D('Rosenknopp','heart','cap','midi',fab='cotton',col='#f5d3da',tags='romantisk sommar söt',pat='flower',pc='#b23a5c',bow_=.05)
D('Leopardslip','straight','none','midi',st=dict(x=.08,r=.003),fab='satin',col='#d1a05e',tags='party y2k rock',pat='leopard',pc='#2a1a10')
D('Slipklänningen','straight','none','midi',st=dict(x=.08,r=.003),fab='satin',col='#cdbfae',tags='vardag y2k lyx')
D('Plisserad mynta','v','short','pleatmidi',fab='chiffon',col='#9fd8c0',tags='sommar vardag romantisk',belt_=.025)
D('Tennisklänningen','crew','none','pleat',fab='jersey',col='#ffffff',tags='sport sommar',trim='#1d7a4b',belt_=.02)
D('Hjärteklänningen','square','puff','skater',fab='cotton',col='#ffc3d6',tags='söt romantisk',pat='hearts',pc='#e0315f')
D('Denimklänningen','square','cap','aline',st=dict(x=.09,w=.036),fab='denim',col='#4b70a3',tags='vardag y2k retro',belt_=.03)
D('Ribbad stickklänning','polo','long','bodycon',fab='knit',col='#b89f86',tags='vinter vardag',y1=.52)
D('Vinterväv','mock','long','aline',fab='wool',col='#7b2f36',tags='vinter kontor',pat='tartan',pc='#1f3b32')
D('Kontorsfodralet','boat','cap','pencil',fab='crepe',col='#27324a',tags='kontor lyx',belt_=.028,trim='#c69a5b')
D('Femtiotalet','boat','short','circle',belt_=.04,fab='cotton',col='#7cc2b8',tags='retro sommar',trim='#f3f0e6')
D('Sextiotalet','mock','three','aline',fab='crepe',col='#f27a2a',tags='retro',pat='mod',pc='#fff2d6')
D('Häxans nattlinne','v','bell','maxi',fab='velvet',col='#1b1524',tags='gotisk saga',belt_=.03)
D('Älvan','heart','none','hanky',sheer=False,st=dict(x=.08,r=.003),fab='chiffon',col='#9ed08a',tags='saga boho sommar')
D('Medeltidsdamen','square','bell','maxi',fab='velvet',col='#6a1b2e',tags='saga gotisk',trim='#cfa14a',belt_=.035)
D('Lolita','mock','puff','bubble',bow_=.07,fab='cotton',col='#1c1b22',tags='gotisk söt',trim='#ffffff')
D('Rymdprinsessan','mock','cap','aline',fab='latex',col='#dfe6f2',tags='futur party',belt_=.04,trim='#54d6ff')
# --- couture
D('Kristallbalen','heart','none','bigball',sheer=True,fab='satin',col='#f3dfe6',tags='gala saga lyx',shc='#ffeaf1',gem='fall',gc='#ffffff')
D('Rosenträdgården','off','cap','ball',sheer=True,fx=('roshals','roskjol'),fab='satin',col='#f7c9d4',trim='#d6496f',tags='gala saga romantisk',shc='#ffe3ea')
D('Spetsdrottningen','heart','long','mermaid',fab='satin',col='#e9d3c0',tags='gala brud lyx',lac='bada',gc='#ffffff')
D('Fjäderfesten','straight','none','mini',fx=('fjaderfall',),fab='sequin',col='#f49ac0',trim='#ffb9d6',tags='party lyx y2k')
D('Charleston','v','none','mini',st=dict(x=.085,r=.003),fx=('fransar',),fab='satin',col='#1b1a20',trim='#cfa14a',tags='party retro',gem='liv',gc='#e7c877')
D('Drottningens släp','square','juliet','trumpet',fx=('slap','parlhals'),fab='satin',col='#7a1030',trim='#a3183f',tags='gala saga lyx',gem='liv',gc='#f3d28a',rank=2)
D('Isprinsessan','heart','none','bigball',sheer=True,fx=('parlhals',),fab='satin',col='#a9d4ff',tags='gala saga vinter',shc='#d6ecff',gem='bada',gc='#f4fbff')
D('Korsettbalen','heart','none','ball',sheer=True,fx=('snorning','stang'),fab='satin',col='#c9a4e8',trim='#f3e6ff',tags='gala saga romantisk',shc='#e6d3fa')
D('Champagnespets','v','none','slit',st=dict(x=.09,w=.02),fab='satin',col='#e6cda6',tags='gala lyx brud',lac='lang',gc='#fff6e4')
D('Svart fjäder','heart','none','trumpet',fx=('fjaderbyst',),fab='velvet',col='#121114',tags='gala gotisk lyx',gem='gles',gc='#cfd6ff')
for a in [
 ('Pärlmoln','sweet','heart','none','bigball',dict(sheer=True,fx=('parlhals','rosmidja'),col='#fff4ea',shc='#fffaf4',trim='#f3c9b8',gem='gles',gc='#fff',tags='gala brud saga')),
 ('Midnattssammet','','square','bigpuff','ball',dict(sheer=True,fab='velvet',col='#141a4a',shc='#4654b8',gem='fall',gc='#c9d6ff',tags='gala saga lyx')),
 ('Rosa molnbalen','','heart','flutter','bigball',dict(sheer=True,fx=('skarp',),col='#ff9fc6',shc='#ffd0e4',trim='#ff6fae',tags='gala saga söt')),
 ('Smaragdglitter','','v','none','ball',dict(st=dict(x=.09,w=.03),sheer=True,fab='sequin',col='#0c7a55',shc='#4fc79c',tags='gala lyx party')),
 ('Körsbärsblom','','off','cap','ball',dict(sheer=True,fx=('roshals',),col='#ffe4ec',shc='#fff2f6',trim='#ff8fb3',lac='fall',gc='#ff9fbe',tags='gala saga romantisk')),
 ('Guldgudinnan','','halter','none','ball',dict(fab='sequin',col='#e0b24a',sheer=True,shc='#ffe6a3',fx=('guldbalte',),tags='gala lyx saga',rank=1)),
 ('Violdrömmen','','heart','none','bigball',dict(sheer=True,fx=('snorning','fallvolang'),col='#8d6be0',shc='#c7b3ff',trim='#e4d9ff',tags='gala saga romantisk')),
 ('Scharlakansdrottningen','','deepv','long','ball',dict(fab='velvet',col='#a10f22',fx=('guldbalte',),gem='bada',gc='#ffd98a',tags='gala saga lyx')),
 ('Pastellregnbågen','','heart','none','bigball',dict(sheer=True,fab='satin',col='#bfe3ff',pat='ombre',pc='#ffb3dc',shc='#fff0fb',gem='gles',gc='#fff',tags='gala saga söt')),
 ('Silverfén','','square','flutter','ball',dict(sheer=True,fab='sequin',col='#cfd6e6',shc='#eef2ff',tags='gala saga vinter')),
 ('Svarta rosen','','heart','none','ball',dict(sheer=True,fx=('roshals','roskjol'),fab='satin',col='#18141b',shc='#352c3b',trim='#a3112f',tags='gala gotisk romantisk')),
 ('Persikoros','','square','puff','ball',dict(sheer=True,fx=('rosmidja',),col='#ffc4a3',shc='#ffe3d3',trim='#ff8b6a',tags='gala romantisk sommar')),
 ('Azurbalen','','one','none','bigball',dict(sheer=True,fx=('skarp',),col='#2f7fe0',shc='#8fc0ff',tags='gala saga')),
 ('Brud i spets','','off','long','bigball',dict(sheer=True,col='#fdfaf4',shc='#ffffff',lac='bada',gc='#ffffff',tags='gala brud saga')),
 ('Bröllopsrosen','','heart','none','mermaid',dict(fx=('slaptyll','rosmidja'),col='#fcf8f2',shc='#ffffff',trim='#f7dfe0',sheer=False,tags='gala brud romantisk')),
 ('Boho-brud','','v','bell','maxi',dict(fab='lace',col='#fbf5ea',fx=('guldbalte',),tags='brud boho sommar')),
 ('Vintagebrud','','boat','cap','circle',dict(sheer=True,col='#fffaf2',shc='#ffffff',lac='liv',gc='#ffffff',fx=('parlhals',),tags='brud retro romantisk',y1=.36)),
 ('Vintervigsel','','v','long','trumpet',dict(col='#f7f5f2',fx=('fjaderfall',),trim='#ffffff',gem='liv',gc='#ffffff',tags='brud vinter gala')),
 ('Prinsessbruden','','square','bigpuff','bigball',dict(sheer=True,fx=('skarp','parlhals'),col='#ffffff',shc='#ffffff',gem='fall',gc='#ffffff',tags='brud saga gala',rank=2)),
]:
    D(a[0],*a[2:5],**{'fab':'satin',**a[5]})
for n,neck,sl,kind,k in [
 ('Rubinsjöjungfrun','heart','none','mermaid',dict(fab='satin',col='#c20a34',gem='bada',gc='#ffb3c4',fx=('skortbak',),tags='gala lyx')),
 ('Pärlsjöjungfrun','v','none','mermaid',dict(st=dict(x=.09,w=.02),col='#bfe6df',gem='allt',gc='#ffffff',fx=('fallvolang',),trim='#e4fff9',tags='gala strand saga')),
 ('Fjäderdivan','deepv','long','slit',dict(col='#f7f1ea',fx=('fjaderfall',),trim='#ffffff',gem='liv',gc='#ffe9b8',tags='gala lyx party')),
 ('Operanatt','off','none','trumpet',dict(fab='velvet',col='#0f3b36',fx=('axelvolang',),trim='#caa24e',gem='gles',gc='#e9cf8a',tags='gala lyx retro')),
 ('Oscarsnatt','one','none','slit',dict(col='#f2cf63',fx=('slap',),trim='#f7dd8c',tags='gala lyx party',rank=1)),
 ('Röd rosett','straight','none','column',dict(col='#cc1230',fx=('stornbow',),tags='gala lyx romantisk')),
 ('Svartvit diva','heart','none','mermaid',dict(fab='velvet',col='#111113',fx=('dubbelvolang',),trim='#ffffff',tags='gala lyx retro')),
 ('Kristallregn','halter','none','column',dict(fab='satin',col='#cfd8ea',gem='allt',gc='#ffffff',tags='gala futur lyx')),
 ('Champagnefjäder','heart','none','slit',dict(col='#e8cfa8',fx=('fjaderbyst',),trim='#fff1d9',gem='fall',gc='#fff3d6',tags='gala lyx party')),
 ('Orientalisk pärla','mock','cap','slit',dict(fab='brocade',col='#b3122a',pat='brocade',pc='#e6b84f',trim='#e6b84f',fx=('parlhals',),tags='gala lyx saga')),
 ('Lagunen','one','none','maxi',dict(fab='chiffon',col='#35c4c0',pat='ombre',pc='#1c4fa0',fx=('guldbalte',),tags='strand gala sommar')),
 ('Skymningsljus','v','flutter','maxi',dict(fab='chiffon',col='#ffb27a',pat='ombre',pc='#7a3fa8',gem='gles',gc='#fff1c9',tags='gala sommar romantisk')),
 ('Aubergine','square','long','column',dict(fab='velvet',col='#3c1238',gem='liv',gc='#e9b3ff',tags='gala vinter lyx')),
 ('Bronsormen','halter','none','trumpet',dict(fab='sequin',col='#8a4a22',tags='gala lyx rock')),
 ('Rosékvarts','off','cap','mermaid',dict(fab='satin',col='#f0b8c0',lac='bada',gc='#ffe9ec',tags='gala romantisk')),
 ('Vit fjäder','straight','none','column',dict(col='#ffffff',fx=('fjaderbyst','fjaderfall'),trim='#ffffff',tags='gala brud lyx')),
 ('Blå safir','v','none','mermaid',dict(st=dict(x=.09,w=.024),fab='velvet',col='#0d2d8f',gem='fall',gc='#a9c8ff',tags='gala lyx vinter')),
 ('Neonsirenen','heart','none','trumpet',dict(fab='latex',col='#ff2f92',tags='party futur y2k gala')),
 ('Champagnetornet','straight','none',(([.86,.62,.38,.08],.16),dict(amp=.010,n=16)),dict(st=dict(x=.085,r=.003),col='#f0dcbb',tags='gala party lyx')),
 ('Flamencon','v','flutter',(([.70,.46,.22,.03],.34),dict(amp=.016,n=15)),dict(col='#d3122c',pat='dots',pc='#ffffff',fab='cotton',tags='party retro romantisk')),
 ('Tyllsagan','heart','none',(([.80,.55,.28,.04],.40),dict(amp=.014,n=18,hold=.16,steps=30,follow=.2)),dict(col='#ffd5e6',gem='liv',gc='#ffffff',fx=('skarp',),trim='#ff9cc6',tags='gala saga söt')),
 ('Fjäderboa-mini','halter','none','bodycon',dict(fab='sequin',col='#22d0c4',fx=('fjaderfall',),trim='#b8fff8',tags='party y2k')),
 ('Rosmini','heart','none','bubble',dict(col='#ff6f9f',fx=('roshals',),trim='#ffd0df',tags='party söt romantisk')),
 ('Svart rosmini','straight','none','skater',dict(st=dict(x=.085,r=.003),fab='velvet',col='#141216',fx=('rosmidja',),trim='#d01c45',tags='party gotisk romantisk')),
 ('Fransdansen','heart','none','bodycon',dict(st=dict(x=.08,r=.003),col='#e81b4f',trim='#ff5c80',fx=('fransar',),tags='party retro')),
 ('Silverfransar','straight','none','mini',dict(st=dict(x=.08,r=.003),fab='sequin',col='#c9cfdb',trim='#eef1f7',fx=('fransar',),tags='party y2k futur')),
 ('Kristallmini','square','long','mini',dict(col='#17161c',gem='allt',gc='#ffffff',tags='party lyx')),
 ('Tyllrosett','straight','none','tutu',dict(sheer=True,fx=('stornbow',),col='#ff5fa2',shc='#ffb7d6',tags='party söt y2k')),
 ('Glittertutu','heart','none','tutu',dict(sheer=True,fab='sequin',col='#b48cff',shc='#e2d3ff',gem='gles',gc='#ffffff',tags='party saga söt')),
 ('Balettdrömmen','scoop','none','tutu',dict(sheer=True,col='#ffe1e8',shc='#fff0f4',lac='liv',gc='#ffffff',tags='söt saga sport')),
 ('Korsettmini','heart','none','skater',dict(fx=('snorning','stang'),col='#6b1530',trim='#e6b0bf',tags='party gotisk romantisk')),
 ('Skörtklänningen','square','none','pencil',dict(st=dict(x=.09,w=.03),fx=('skort',),fab='crepe',col='#f04f6e',tags='kontor party lyx')),
 ('Svart skört','heart','none','bodycon',dict(fx=('skortbak',),fab='crepe',col='#131316',tags='party lyx')),
 ('Volanghals','off','none','bodycon',dict(fx=('dubbelvolang',),fab='crepe',col='#ffd23f',tags='party sommar')),
 ('Puffmini','square','bigpuff','mini',dict(col='#5fd0ff',tags='party söt y2k')),
 ('Leopardmini','v','long','bodycon',dict(fab='jersey',col='#d3a262',pat='leopard',pc='#24170d',tags='party rock y2k')),
 ('Zebramini','one','none','mini',dict(col='#ffffff',pat='zebra',pc='#141416',tags='party y2k rock')),
 ('Galaxklänningen','v','flutter','skater',dict(col='#3a1f8a',pat='galaxy',pc='#e04fd0',gem='gles',gc='#ffffff',tags='party futur saga')),
 ('Stjärnglans','heart','none','circle',dict(sheer=True,col='#22306f',shc='#6d7fe0',pat='stars',pc='#ffe08a',tags='party saga')),
 ('Spetscocktail','boat','three','skater',dict(col='#8c1d4a',lac='bada',gc='#ffb7cf',tags='party romantisk')),
 ('Svart spets','heart','long','bodycon',dict(col='#6b5348',lac='allt',gc='#121114',tags='party gotisk lyx')),
 ('Rosenträdgård midi','square','puff','midi',dict(fab='cotton',col='#fff3f0',pat='roses',pc='#e0567a',tags='sommar romantisk')),
 ('Körsbärsklänningen','heart','none','circle',dict(st=dict(x=.09,w=.03),fab='cotton',col='#fff8f0',pat='cherry',pc='#d3122f',belt_=.03,trim='#d3122f',tags='retro sommar söt')),
 ('Lila äng','v','flutter','maxi',dict(fab='chiffon',col='#efe4ff',pat='flower',pc='#8a5fd0',tags='sommar boho romantisk')),
 ('Trädgårdsfesten','square','cap','circle',dict(fab='cotton',col='#e6f4d8',pat='roses',pc='#ff8fa8',bow_=.06,trim='#ff8fa8',tags='sommar romantisk söt')),
 ('Rivieran','halter','none','circle',dict(fab='cotton',col='#ffffff',pat='wide',pc='#2a6fd0',belt_=.035,trim='#d3122f',tags='strand sommar retro')),
 ('Capri','off','cap','midi',dict(fab='cotton',col='#fff1c7',pat='tropic',pc='#ff7a4a',tags='strand sommar')),
 ('Tropisk volang','off','flutter',(([.84,.64,.42],.24),dict(amp=.012,n=12)),dict(fab='cotton',col='#0fa08d',pat='tropic',pc='#ffd15c',tags='strand sommar party')),
 ('Stranddans','v','none','hanky',dict(st=dict(x=.09,r=.003),fab='chiffon',col='#ffffff',lac='liv',gc='#ffe9c9',tags='strand boho sommar')),
 ('Havsvågen','straight','none','highlow',dict(st=dict(x=.085,r=.003),fab='chiffon',col='#bdeaf5',pat='ombre',pc='#1f78b8',tags='strand sommar romantisk')),
 ('Rutig picknickmidi','heart','puff','midi',dict(fab='cotton',col='#ffffff',pat='gingham',pc='#4f86d8',tags='sommar söt retro')),
 ('Denimmini','heart','none','aline',dict(st=dict(x=.09,w=.03),fab='denim',col='#2f4e7f',fx=('guldbalte',),tags='vardag y2k rock')),
 ('T-shirtklänning','crew','elbow','aline',dict(fab='jersey',col='#d9dce3',tags='vardag sport')),
 ('Pikéklänning','crew','short','pleat',dict(fab='jersey',col='#0f5f46',belt_=.022,trim='#ffffff',tags='sport vardag')),
 ('Stickad volang','crew','long','skater',dict(fab='knit',col='#e9b7c5',tags='vinter söt vardag')),
 ('Kabelstickad mini','polo','long','bodycon',dict(fab='cable',col='#f4eee2',tags='vinter vardag lyx',y1=.60)),
 ('Tweeddröm','crew','short','aline',dict(fab='tweed',col='#f6d5de',belt_=.028,trim='#17161a',fx=('parlhals',),tags='kontor lyx retro')),
 ('Svart kontor','v','three','pencil',dict(fab='crepe',col='#17171b',fx=('guldbalte',),tags='kontor lyx')),
 ('Pepitaklänning','square','cap','pencil',dict(fab='tweed',col='#ffffff',pat='hounds',pc='#17171b',belt_=.03,trim='#c2122f',tags='kontor retro')),
 ('Omlott','v','three','midi',dict(fab='jersey',col='#1f7a62',belt_=.03,bow_=.04,tags='kontor vardag romantisk')),
 ('Prickig retro','v','short','circle',dict(fab='cotton',col='#1a2a5c',pat='dots',pc='#ffffff',belt_=.035,trim='#e0314f',tags='retro party')),
 ('Vampyrdrottningen','v','bell','trumpet',dict(fab='velvet',col='#1a0f16',fx=('slap','snorning'),trim='#7d0f22',tags='gotisk saga gala',rank=1)),
 ('Spindelväv','mock','long','highlow',dict(col='#141217',lac='allt',gc='#5d5566',fx=('snorning',),tags='gotisk rock')),
 ('Skogsfén','heart','none','hanky',dict(sheer=True,fab='chiffon',col='#7fc26a',shc='#d3f0b8',fx=('roshals',),trim='#ffd36b',tags='saga sommar boho')),
 ('Vattenandens klänning','off','flutter','hanky',dict(sheer=True,fab='chiffon',col='#4fb8d8',shc='#c4f1ff',gem='liv',gc='#e4fbff',tags='saga strand')),
 ('Eldfågeln','heart','none','highlow',dict(fab='satin',col='#ff9a1f',pat='ombre',pc='#c4102a',fx=('fjaderbyst',),trim='#ff5a1f',tags='saga party gala')),
 ('Påfågeln','v','none','mermaid',dict(st=dict(x=.09,w=.02),fab='sequin',col='#0f8f7a',fx=('fjaderfall',),trim='#1d4fd0',tags='saga gala lyx')),
 ('Renässansdamen','square','juliet','ball',dict(fab='brocade',col='#1e4a3a',pat='brocade',pc='#d2ab52',trim='#d2ab52',fx=('snorning','parlhals'),tags='saga retro gala')),
 ('Rokoko','square','three','bigball',dict(fab='brocade',col='#f3c6d0',pat='brocade',pc='#ffffff',trim='#ff9ab5',fx=('stornbow','fallvolang'),tags='saga retro gala')),
 ('Hologram','mock','long','bodycon',dict(fab='latex',col='#9fe8ff',gem='gles',gc='#ff9ff0',tags='futur party y2k')),
 ('Krom','halter','none','mermaid',dict(fab='latex',col='#dfe4ee',tags='futur gala')),
 ('Cybermini','mock','none','mini',dict(fab='latex',col='#17171f',belt_=.035,trim='#3dffb0',tags='futur rock party')),
]:
    D(n,neck,sl,kind,**{'fab':'satin','trim':k.get('col'),**k})
# äldre klänningar får broderier och detaljer
for n,k in {'Midnattsbalen':dict(gem='fall',gc='#dfe6ff'),'Askungen':dict(gem='fall',gc='#ffffff'),'Smaragddrottningen':dict(gem='liv',gc='#f0d58c'),'Snödrottningen':dict(gem='bada',gc='#ffffff'),'Svarta svanen':dict(gem='fall',gc='#b9b3d6'),'Vita svanen':dict(lac='fall',gc='#ffffff'),'Lavendelprinsessan':dict(lac='bada',gc='#f2eaff'),'Brudklänningen':dict(gem='fall',gc='#ffffff',fab='satin',lac='bada'),'Klassisk brud':dict(gem='liv',gc='#ffffff'),'Röda mattan':dict(gem='liv',gc='#ffb0be'),'Hovdansen':dict(gem='liv',gc='#f5d98d'),'Vinröd sammet':dict(gem='gles',gc='#f3c2cf'),'Mörk ros':dict(fab='satin',lac='allt',gc='#4c3a44'),'Svart elegans':dict(gem='liv',gc='#e8ecff'),'Tyllmolnet':dict(gem='fall',gc='#ffffff'),'Sammetsnatt':dict(gem='gles',gc='#d9c9ff'),'Plommonviol':dict(lac='bada',gc='#c79ad0'),'Hög och låg':dict(gem='fall',gc='#eadcff'),'Grekisk gudinna':dict(gem='liv',gc='#f0d080'),'Medeltidsdamen':dict(lac='bada',gc='#d9b25c'),'Havsbris':dict(gem='liv',gc='#eafaff')}.items():
    for c in C:
        if c and c['name']==n:c.update(k)
# --- toppar
X=lambda n,fn,fab,col,tags,**k:add('top',n,fn,fab,col,tags,**k)
fr=lambda d:d.J['neck_01'][1]
X('T-shirt',lambda d:T(d,'crew','short'),'jersey','#f7f6f2','vardag sport y2k',rib=.018,m=1)
X('Randig t-shirt',lambda d:T(d,'crew','short',ease=.011),'jersey','#ffffff','vardag strand retro',pat='stripes',pc='#23365f',rib=.018,m=1)
X('Oversize t-shirt',lambda d:T(d,'crew','elbow',ease=.03,thick=.013,ext=d.yh-.09),'jersey','#2f2f36','vardag y2k rock',rib=.02,m=1)
X('Babytee',lambda d:T(d,'crew','cap',ease=.006,thick=.006,ext=d.yw+.035,grav=2),'jersey','#ffb3cd','y2k söt',rib=.014,pat='hearts',pc='#e23d72')
X('Långärmad tröja',lambda d:T(d,'crew','long',ease=.010),'jersey','#8fa8c9','vardag',rib=.02,m=1)
X('Ribbat linne',lambda d:T(d,'scoop','none',ease=.006,thick=.0065,grav=2),'rib','#ffffff','vardag sommar sport',rib=.012,m=1)
X('Högt linne',lambda d:T(d,'halter','none',ease=.006,thick=.0065,grav=2),'rib','#1b1b1f','vardag y2k')
X('Spetslinne',lambda d:B(d,neck='heart',st=dict(x=.08,r=.0028),ybot=d.yw-.06),'satin','#f3dfe3','romantisk y2k')
X('Sidentopp',lambda d:B(d,neck='straight',st=dict(x=.08,r=.0026),ybot=d.yw-.06),'satin','#3c6b58','party lyx')
X('Korsett',lambda d:B(d,neck='heart',x=[lambda m:buttons(m,0,np.linspace(d.yb+.0,d.yw+.02,7),.005)],ybot=d.yw-.045),'satin','#f6efe6','party romantisk gotisk',rib=0)
X('Svart korsett',lambda d:B(d,neck='heart',st=dict(x=.09,w=.02),x=[zipp(d.yb,d.yw-.03)],ybot=d.yw-.045),'leather','#141316','rock gotisk party')
X('Brokadkorsett',lambda d:B(d,neck='straight',ybot=d.yw-.045,x=[lambda m:bow(m,0,d.yb+.012,.03,tails=.05)]),'brocade','#7b1f3a','gotisk saga lyx',pat='brocade',pc='#cf9f55',trim='#cf9f55')
X('Off shoulder',lambda d:B(d,neck='off',sl='short',ybot=d.yw-.05),'jersey','#d14b4b','sommar party romantisk')
X('Off shoulder med volang',lambda d:B(d,neck='off',sl='cap',ybot=d.yw-.05,x=[lambda m:ruffle(m,loop_near(m,np.array([0,d.J['upperarm_l'][1],0]))-[0,.004,0],.085,.012,34,True,'main',True,.5)]),'cotton','#ffffff','sommar boho romantisk strand')
X('Puffblus',lambda d:B(d,neck='square',sl='puff',ybot=d.yw-.05),'cotton','#fbe9c9','romantisk sommar söt',pat='flower',pc='#cf6d52')
X('Dramablus',lambda d:B(d,neck='square',sl='bigpuff',ybot=d.yw-.05),'satin','#c8a5e0','romantisk party saga')
X('Biskopsblus',lambda d:T(d,'v','bishop',ease=.012,grav=3,x=[]),'chiffon','#f2ede4','kontor boho romantisk')
X('Rosettblus',lambda d:T(d,'mock','bishop',ease=.012,grav=3,x=[lambda m:bow(m,0,fr(d)-.035,.06,tails=.16,slot='main')]),'satin','#efe2d2','kontor retro romantisk')
X('Vit skjorta',lambda d:T(d,'crew','long',ease=.014,x=[placket(fr(d)-.045,d.yh+.04),butt(fr(d)-.06,d.yh+.06,6),lambda m:collar(d,m,'shirt')]),'cotton','#fbfbfa','kontor vardag',trim='#e8e6e0',m=1)
X('Jeansskjorta',lambda d:T(d,'crew','long',ease=.016,x=[placket(fr(d)-.045,d.yh+.04),butt(fr(d)-.06,d.yh+.06,6),lambda m:collar(d,m,'shirt'),pocket(.075,d.yb+.0,.085,.09),pocket(-.075,d.yb+.0,.085,.09)]),'denim','#5f84b5','vardag retro rock',m=1)
X('Rutig flanell',lambda d:T(d,'crew','long',ease=.020,thick=.011,ext=d.yh-.05,x=[placket(fr(d)-.045,d.yh-.02),butt(fr(d)-.06,d.yh,6),lambda m:collar(d,m,'shirt')]),'cotton','#a8262e','vardag vinter rock',pat='tartan',pc='#17181d',m=1)
X('Hawaiiskjorta',lambda d:T(d,'crew','elbow',ease=.024,thick=.012,ext=d.yh-.04,x=[placket(fr(d)-.045,d.yh-.01),butt(fr(d)-.06,d.yh+.01,5),lambda m:collar(d,m,'shirt')]),'chiffon','#138a8f','strand sommar retro',pat='tropic',pc='#ffd15c',m=1)
X('Skolblus',lambda d:T(d,'crew','puff',ease=.011,grav=2,x=[placket(fr(d)-.045,d.yh+.04),butt(fr(d)-.06,d.yh+.06,6),lambda m:collar(d,m,'round')]),'cotton','#ffffff','söt retro kontor')
X('Polotröja',lambda d:T(d,'polo','long',ease=.008,thick=.007,grav=2),'rib','#17171b','vinter kontor vardag',m=1)
X('Stickad tröja',lambda d:T(d,'crew','long',ease=.024,thick=.014,armease=.02,ext=d.yh-.01),'knit','#d8c4a4','vinter vardag',rib=.045,m=1)
X('Kabelstickad polo',lambda d:T(d,'polo','long',ease=.026,thick=.015,armease=.02,ext=d.yh-.01),'cable','#f3ece0','vinter vardag lyx',rib=.05,m=1)
X('Jultröjan',lambda d:T(d,'crew','long',ease=.024,thick=.014,ext=d.yh-.01),'knit','#a81f2b','vinter söt',rib=.045,pat='nordic',pc='#ffffff',m=1)
X('Croppad stickad',lambda d:T(d,'v','long',ease=.02,thick=.013,ext=d.yw+.02,grav=3),'knit','#e59db4','söt vinter y2k',rib=.04)
X('Hoodie',lambda d:T(d,'crew','long',ease=.030,thick=.017,armease=.024,ext=d.yh-.02,x=[lambda m:hood(d,m),lambda m:cord(d,m),pocket(0,d.yw-.045,.22,.14)]),'jersey','#8c8f98','vardag sport y2k',rib=.045,m=1)
X('Croppad hoodie',lambda d:T(d,'crew','long',ease=.026,thick=.015,ext=d.yw+.025,grav=3,x=[lambda m:hood(d,m),lambda m:cord(d,m)]),'jersey','#c9b4ee','sport y2k söt',rib=.04)
X('Collegetröja',lambda d:T(d,'crew','long',ease=.026,thick=.015,ext=d.yh-.02),'jersey','#1f5a45','vardag sport retro',rib=.045,trim='#f3f0e4',m=1)
X('Sporttopp',lambda d:T(d,'scoop','none',ease=.004,thick=.0055,ext=d.yw+.075,grav=0),'jersey','#ff5d8f','sport',rib=.02)
X('Paljettlinne',lambda d:T(d,'scoop','none',ease=.008,thick=.008,ext=d.yh+.03),'sequin','#d8b04a','party y2k')
X('Discotopp',lambda d:B(d,neck='halter',ybot=d.yw+.03),'sequin','#aeb7d1','party y2k futur')
X('One shoulder',lambda d:B(d,neck='one',ybot=d.yw-.05),'jersey','#1a1a1e','party y2k')
X('Omlott-topp',lambda d:B(d,neck='v',sl='three',ybot=d.yw-.05,x=[lambda m:bow(m,.07,d.yw+.01,.04,tails=.13,slot='main')]),'jersey','#b0482f','vardag boho romantisk')
X('Meshtröja',lambda d:Item().add(slot(bodice(d,'mock','long',ybot=d.yw-.06),'sheer'),slot(bodice(d,'scoop','none',ybot=d.yw+.06,ease=.0035),'main')),'jersey','#141417','rock y2k party gotisk',sheer='#141417')
X('Trumpetärm',lambda d:B(d,neck='square',sl='bell',ybot=d.yw-.05),'velvet','#6b2140','boho retro gotisk')
X('Fladderärm',lambda d:B(d,neck='v',sl='flutter',ybot=d.yw-.05),'chiffon','#a9d6e5','sommar romantisk')
X('Latextopp',lambda d:B(d,neck='mock',sl='cap',ybot=d.yw-.05,x=[zipp(fr(d)-.01,d.yw)]),'latex','#e2264d','futur rock party')
X('Pikétröja',lambda d:T(d,'crew','short',ease=.013,x=[placket(fr(d)-.045,fr(d)-.16),butt(fr(d)-.065,fr(d)-.145,3),lambda m:collar(d,m,'shirt')]),'jersey','#2d6fb0','sport vardag sommar',rib=.02,m=1)
X('Fotbollströja',lambda d:T(d,'v','elbow',ease=.024,thick=.012,ext=d.yh-.06),'jersey','#1746a2','sport',pat='wide',pc='#ffffff',rib=.02,m=1)
X('Sjömansblus',lambda d:T(d,'v','short',ease=.013,x=[lambda m:bow(m,0,fr(d)-.115,.05,tails=.07)]),'cotton','#ffffff','retro söt strand',trim='#c4243b',rib=.016)
# --- kjolar
K_=lambda n,fn,fab,col,tags,**k:add('skirt',n,fn,fab,col,tags,**k)
K_('Minikjol',lambda d:S(d,'mini'),'crepe','#1c1c21','party y2k vardag')
K_('Jeanskjol',lambda d:S(d,'aline',y1=.66,flare=.15,x=[butt(d.yw-.013,d.yw-.013,1),pocket(.075,d.yh+.02,.075,.07),pocket(-.075,d.yh+.02,.075,.07)]),'denim','#6b90bd','vardag y2k sommar')
K_('Skinnkjol',lambda d:S(d,'aline',y1=.66,flare=.12,x=[zipp(d.yw-.03,.67,.07)]),'leather','#17161a','rock party')
K_('Tenniskjol',lambda d:S(d,'pleat',y1=.68),'jersey','#ffffff','sport sommar söt')
K_('Rutig plisserad',lambda d:S(d,'pleat'),'wool','#a32834','retro söt rock',pat='tartan',pc='#17252b')
K_('Rosa plisserad',lambda d:S(d,'pleat',y1=.65),'cotton','#ffb7cf','söt y2k')
K_('Skaterkjol',lambda d:S(d,'skater'),'jersey','#3a4a8c','vardag söt')
K_('Prickig cirkelkjol',lambda d:S(d,'circle'),'cotton','#17171b','retro',pat='dots',pc='#ffffff')
K_('Körsbärskjolen',lambda d:S(d,'circle'),'cotton','#fff6ec','retro sommar söt',pat='cherry',pc='#c8102e')
K_('Pennkjol',lambda d:S(d,'pencil'),'crepe','#3b3f4c','kontor lyx')
K_('Pepitakjol',lambda d:S(d,'pencil',y1=.5),'tweed','#f1eee7','kontor retro lyx',pat='hounds',pc='#17171b')
K_('Satinkjol',lambda d:S(d,'midi',flare=.17),'satin','#c9b79a','vardag lyx kontor')
K_('Leopardkjol',lambda d:S(d,'midi',flare=.17),'satin','#c9975a','rock party',pat='leopard',pc='#24160d')
K_('Plisserad midi',lambda d:S(d,'pleatmidi'),'satin','#7a9c86','kontor vardag romantisk')
K_('Metallic plissé',lambda d:S(d,'pleatmidi'),'latex','#d6a5b4','party futur lyx',rank=1)
K_('Tyllkjol',lambda d:S(d,'circle',sheer=True,y1=.42),'satin','#eecdd6','söt romantisk party saga',sheer='#ffe6ee')
K_('Ballerinatutu',lambda d:S(d,'tutu',sheer=True),'satin','#ffd2de','söt saga',sheer='#ffe9f0')
K_('Svart tutu',lambda d:S(d,'tutu',sheer=True),'satin','#17161b','gotisk rock party',sheer='#2a2830')
K_('Bubbelkjol',lambda d:S(d,'bubble'),'satin','#e6e0f5','y2k söt party')
K_('Volangkjol',lambda d:S(d,([.90,.78,.66],.30),) if 0 else S(d,(([.90,.78,.66],.30),dict(amp=.011,n=13))),'cotton','#ffffff','sommar söt boho')
K_('Bohokjol',lambda d:S(d,(([.80,.55,.30,.07],.20),dict(amp=.010,n=12))),'cotton','#b4552f','boho sommar',pat='paisley',pc='#f0d6a4')
K_('Maxikjol',lambda d:S(d,'maxi'),'linen','#e7d9c0','boho sommar strand')
K_('Slitsad maxi',lambda d:S(d,'slit'),'satin','#1d1d22','party lyx gala')
K_('Sjöjungfrukjol',lambda d:S(d,'mermaid'),'sequin','#31a59b','saga strand party gala',rank=1)
K_('Balkjol',lambda d:S(d,'ball',sheer=True),'satin','#8c1c3c','gala saga lyx',sheer='#c4587a')
K_('Högt och lågt',lambda d:S(d,'highlow'),'taffeta','#20484f','party gala')
K_('Näsdukskjol',lambda d:S(d,'hanky'),'chiffon','#6f8f5a','saga boho')
K_('Paljettkjol',lambda d:S(d,'mini'),'sequin','#b52a7c','party y2k')
K_('Cargokjol',lambda d:S(d,'aline',y1=.55,flare=.12,x=[pocket(.12,.70,.10,.12),pocket(-.12,.70,.10,.12)]),'cotton','#8a8a5e','y2k vardag')
# --- byxor
Y=lambda n,fn,fab,col,tags,**k:add('pants',n,fn,fab,col,tags,**k)
fly=lambda d:[butt(d.yw-.024,d.yw-.024,1,0,.0075),lambda m:ribbon(m,np.array([front(m,.012,y) for y in np.linspace(d.yw-.04,d.yw-.13,10)]),.026,.0008,'main',.001)]
bp=lambda d:[pocket(.082,d.yw-.075,.07,.012,'main'),pocket(-.082,d.yw-.075,.07,.012,'main')]
Y('Skinny jeans',lambda d:P_(d,y1=.095,ease=.005,steps=40,grav=2,x=fly(d)+bp(d)),'denim','#35517d','vardag y2k rock',m=1)
Y('Raka jeans',lambda d:P_(d,y1=.05,ease=.008,flare=lambda t:.022*t,x=fly(d)+bp(d)),'denim','#6f94c2','vardag retro',m=1)
Y('Vida jeans',lambda d:P_(d,y1=.02,ease=.010,flare=lambda t:.055*t**.7,x=fly(d)+bp(d)),'denim','#86a7cf','y2k vardag',m=1)
Y('Utsvängda jeans',lambda d:P_(d,y1=.02,ease=.006,flare=lambda t:.10*max(0,t-.5)**1.1*2,x=fly(d)+bp(d)),'denim','#4a6a99','retro boho y2k')
Y('Svarta jeans',lambda d:P_(d,y1=.07,ease=.006,flare=lambda t:.010*t,x=fly(d)+bp(d)),'denim','#26262b','rock vardag',m=1)
Y('Kostymbyxor',lambda d:P_(d,y1=.045,ease=.012,flare=lambda t:.026*t**.6,x=fly(d)),'wool','#2b2f3a','kontor lyx',m=1)
Y('Vida kostymbyxor',lambda d:P_(d,y1=.02,ease=.014,flare=lambda t:.07*t**.6,x=fly(d)),'crepe','#e8dcc8','kontor lyx sommar')
Y('Palazzobyxor',lambda d:P_(d,y1=.02,ease=.012,flare=lambda t:.11*t**.8),'chiffon','#c65b3a','boho strand sommar',pat='paisley',pc='#ffe2ae')
Y('Cargobyxor',lambda d:P_(d,y1=.06,ease=.014,flare=lambda t:.042*t**.5,x=fly(d)+[pocket(.165,.62,.10,.14),pocket(-.165,.62,.10,.14)]),'cotton','#7d7a56','y2k vardag rock',m=1)
Y('Skinnbyxor',lambda d:P_(d,y1=.085,ease=.005,steps=40,grav=2,x=fly(d)),'leather','#121114','rock party')
Y('Latexbyxor',lambda d:P_(d,y1=.085,ease=.004,steps=30,grav=1),'latex','#c0c6d6','futur party')
Y('Leggings',lambda d:P_(d,y1=.09,ease=.003,steps=20,grav=0,waist=.05),'jersey','#1a1a1f','sport vardag')
Y('Mönstrade leggings',lambda d:P_(d,y1=.09,ease=.003,steps=20,grav=0,waist=.05),'jersey','#7043b8','sport futur',pat='zebra',pc='#ff5fb2')
Y('Mjukisbyxor',lambda d:P_(d,y1=.085,ease=.016,flare=lambda t:.03*np.sin(np.pi*min(t,1))**.6),'jersey','#9a9ca4','sport vardag',rib=.045,m=1)
Y('Träningsbyxor',lambda d:P_(d,y1=.06,ease=.012,flare=lambda t:.03*t**.5),'jersey','#17306b','sport retro',m=1)
Y('Harembyxor',lambda d:P_(d,y1=.10,ease=.014,flare=lambda t:.075*np.sin(np.pi*min(t,1))**.7),'chiffon','#d9a441','saga boho')
Y('Caprijeans',lambda d:P_(d,y1=.30,ease=.006,flare=lambda t:.006,x=fly(d)+bp(d)),'denim','#7fa3cf','sommar retro y2k')
Y('Jeansshorts',lambda d:P_(d,y1=.715,ease=.010,flare=lambda t:.045*t**.5,steps=50,x=fly(d)+bp(d)),'denim','#7ea3d0','sommar y2k strand',m=1)
Y('Kostymshorts',lambda d:P_(d,y1=.68,ease=.012,flare=lambda t:.09*t**.6,steps=50,x=fly(d)),'linen','#dccfb8','sommar kontor',m=1)
Y('Träningsshorts',lambda d:P_(d,y1=.73,ease=.010,flare=lambda t:.08*t**.5,steps=50),'satin','#e8344f','sport sommar',m=1)
Y('Cykelbyxor',lambda d:P_(d,y1=.60,ease=.003,steps=20,grav=0,waist=.045),'jersey','#25252b','sport y2k')
Y('Paljettbyxor',lambda d:P_(d,y1=.02,ease=.008,flare=lambda t:.07*max(0,t-.35)**1.1*1.4),'sequin','#5b3fc4','party retro futur')
Y('Rutiga byxor',lambda d:P_(d,y1=.06,ease=.009,flare=lambda t:.016*t,x=fly(d)),'wool','#c9b48c','retro kontor rock',pat='tartan',pc='#4c2c22',m=1)
# --- jumpsuits räknas som klänningar i garderoben
D2=lambda n,fn,fab,col,tags,**k:add('dress',n,fn,fab,col,tags,**k)
D2('Vid jumpsuit',lambda d:jump(d,'v','none',y1=.02,ease=.010,flare=lambda t:.08*t**.7),'crepe','#1e5a55','party kontor lyx')
D2('Discojumpsuit',lambda d:jump(d,'deepv','bell',y1=.02,ease=.006,flare=lambda t:.10*max(0,t-.5)**1.1*2),'sequin','#e05a2a','retro party')
D2('Rymddräkten',lambda d:jump(d,'mock','long',y1=.08,ease=.006),'latex','#e9edf5','futur',trim='#3fc6ff')
D2('Utility-jumpsuit',lambda d:jump(d,'crew','elbow',y1=.06,ease=.014,flare=lambda t:.03*t**.5),'cotton','#a06f4c','vardag retro')
# --- jackor
J_=lambda n,fn,fab,col,tags,**k:add('jacket',n,fn,fab,col,tags,**k)
J_('Kavaj',lambda d:coat(d),'wool','#26272e','kontor lyx vardag',m=1)
J_('Oversize kavaj',lambda d:coat(d,ease=.040,thick=.026,ybot=d.yh-.09,lap=.065),'wool','#cdbfa7','kontor y2k vardag')
J_('Rosa kavaj',lambda d:coat(d,ybot=d.yh-.01,btn=1),'crepe','#ee5e9b','party y2k kontor')
J_('Smokingjacka',lambda d:coat(d,btn=1,cl='trim'),'velvet','#14131a','gala lyx',trim='#0b0b0e',m=1)
J_('Tweedjacka',lambda d:coat(d,V=0,lap=0,col=None,ybot=d.yw-.03,btn=0,x=[lambda m:buttons(m,.03,np.linspace(d.yb+.07,d.yw,5),.008),pocket(.085,d.yb+.0,.08,.02,'trim'),pocket(-.085,d.yb+.0,.08,.02,'trim')]),'tweed','#ecd9dc','lyx kontor retro',trim='#1a1a1e')
J_('Skinnjacka',lambda d:coat(d,V=.10,ybot=d.yw-.02,btn=0,lap=.06,x=[zipp(d.yb-.02,d.yw,.055),pocket(.09,d.yw+.05,.075,.012,'metal'),pocket(-.09,d.yw+.05,.075,.012,'metal')]),'leather','#131215','rock y2k',m=1)
J_('Vit skinnjacka',lambda d:coat(d,V=.10,ybot=d.yw-.0,btn=0,lap=.06,x=[zipp(d.yb-.02,d.yw+.01,.055)]),'leather','#f1eee8','rock futur party')
J_('Jeansjacka',lambda d:coat(d,V=0,lap=0,col='shirt',btn=0,ybot=d.yw-.03,x=[lambda m:buttons(m,.024,np.linspace(d.yb+.08,d.yw,5),.0075),pocket(.09,d.yb+.0,.09,.085),pocket(-.09,d.yb+.0,.09,.085)]),'denim','#5d83b6','vardag retro y2k',m=1)
J_('Bomberjacka',lambda d:coat(d,sl='bishop',V=0,lap=0,col=None,btn=0,ybot=d.yw-.03,ease=.032,x=[zipp(d.yb+.09,d.yw-.01,.02)]),'satin','#3f4a35','y2k sport vardag',rib=.045,m=1)
J_('Varsityjacka',lambda d:coat(d,V=0,lap=0,col=None,btn=0,ybot=d.yw-.04,ease=.032,x=[lambda m:buttons(m,.028,np.linspace(d.yb+.08,d.yw,5),.008)]),'wool','#8f1b2c','sport retro y2k',rib=.045,trim='#f6f1e3',m=1)
J_('Trenchcoat',lambda d:coat(d,ybot=.42,flare=.13,belted=True,btn=3,db=True,lap=.06),'cotton','#cdb58c','kontor lyx vardag')
J_('Ullkappa',lambda d:coat(d,ybot=.36,flare=.09,btn=2,lap=.07,ease=.032,thick=.022),'wool','#b98a5c','vinter lyx kontor',m=1)
J_('Röd vinterkappa',lambda d:coat(d,ybot=.45,flare=.24,belted=True,btn=0,lap=.05),'wool','#a81d2b','vinter romantisk saga')
J_('Lång skinnrock',lambda d:coat(d,ybot=.22,flare=.09,btn=2,lap=.06),'leather','#0f0f12','futur gotisk rock',rank=1,m=1)
J_('Teddyjacka',lambda d:coat(d,V=0,lap=0,col='shirt',btn=0,ybot=d.yh+.02,ease=.040,thick=.028),'fur','#d9bd98','vinter söt vardag')
J_('Fluffig festjacka',lambda d:coat(d,V=0,lap=0,col=None,btn=0,ybot=d.yw+.0,ease=.045,thick=.030),'fur','#f7a8cf','party y2k')
J_('Vit fuskpäls',lambda d:coat(d,V=0,lap=0,col=None,btn=0,ybot=.55,flare=.08,ease=.045,thick=.030),'fur','#f7f4ee','vinter gala lyx',rank=1)
J_('Stickad kofta',lambda d:coat(d,V=.16,lap=0,col=None,btn=0,ybot=d.yh-.02,ease=.026,x=[]),'knit','#b9c7a6','vardag vinter söt',rib=.03,m=1)
J_('Bolero',lambda d:coat(d,sl='three',V=0,gap=.06,lap=0,col=None,btn=0,ybot=d.yb-.03,ease=.02,thick=.016),'lace','#f6f1ea','gala romantisk')
J_('Kimono',lambda d:coat(d,sl='wide',V=0,gap=.05,lap=0,col=None,btn=0,ybot=.42,flare=.06,ease=.024),'satin','#1f3f56','boho strand',pat='flower',pc='#f1a9a0')
J_('Sagocape',lambda d:cape(d,.18),'velvet','#5b1330','saga gotisk gala vinter')
J_('Superhjältecape',lambda d:cape(d,.30,.45),'satin','#d11f2f','saga futur')
J_('Kort cape',lambda d:cape(d,.92,.5),'wool','#2f3f5c','vinter lyx retro')
J_('Regnjacka',lambda d:coat(d,V=0,lap=0,col='shirt',btn=0,ybot=d.yh-.10,flare=.06,ease=.034,x=[lambda m:buttons(m,.026,np.linspace(d.yb+.08,d.yh-.02,5),.008)]),'latex','#f6c81e','vardag söt',m=1)
# --- skor
Z=lambda n,fab,col,tags,trim=None,sole=None,rank=0,m=0,**k:add('shoes',n,(lambda d,k=k:shoes(d,**k)),fab,col,tags,trim=trim,sheer=sole,rank=rank,m=m)
Z('Svarta pumps','patent','#111114','gala kontor party lyx',kind='pump',h=.62,hk='stil',toe='point',ext=.022)
Z('Röda pumps','patent','#c1122b','gala party lyx',kind='pump',h=.62,hk='stil',toe='point',ext=.022,sole='#1a1214')
Z('Nude pumps','leather','#d9b395','gala kontor brud',kind='pump',h=.62,hk='stil',toe='point',ext=.022,sole='#8f1220')
Z('Guldpumps','sequin','#d3a43e','gala party lyx',kind='pump',h=.62,hk='stil',toe='point',ext=.02)
Z('Glasskorna','glass','#d8f1ff','saga gala brud',kind='pump',h=.55,hk='stil',toe='round',ext=.008,sole='#cfeaff',rank=2)
Z('Kitten heels','satin','#e8a8bb','romantisk kontor retro',kind='pump',h=.30,hk='kitten',toe='point',ext=.02)
Z('Blockklack','suede','#8a4b36','retro vardag kontor',kind='pump',h=.48,hk='block',toe='round')
Z('Mary Janes','patent','#17161a','söt retro gotisk',kind='ballet',h=.30,hk='block',strap=[('bar',.52,.013)])
Z('Platå-Mary Janes','patent','#17161a','gotisk y2k rock',kind='ballet',h=.44,plat=.032,hk='block',strap=[('bar',.52,.014)])
Z('Rosa platåpumps','patent','#ff5fa2','party y2k söt',kind='pump',h=.58,plat=.034,hk='block',toe='round')
Z('Glitterplatå','sequin','#c0c6da','party futur y2k',kind='pump',h=.62,plat=.036,hk='stil',toe='round')
Z('Remsandaletter','satin','#d2a955','gala party sommar',kind='sandal',h=.62,hk='stil',strap=[('ankle',.035,.010),('over',.73,.014)])
Z('Svarta sandaletter','suede','#141316','gala party',kind='sandal',h=.62,hk='stil',strap=[('ankle',.035,.012),('over',.72,.022)])
Z('Silversandaletter','sequin','#c9ced8','gala party brud',kind='sandal',h=.55,hk='block',strap=[('ankle',.03,.012),('over',.73,.016),('over',.63,.010)])
Z('Kilklack','linen','#c98f5e','sommar boho strand',kind='sandal',h=.46,plat=.022,hk='wedge',strap=[('ankle',.03,.014),('over',.70,.034)],sole='#c9a878')
Z('Platta sandaler','leather','#a8683c','sommar strand boho',kind='sandal',strap=[('ankle',.02,.009),('over',.74,.014),('over',.62,.009)],sole='#8a5a38')
Z('Tofflor','jersey','#f39ab4','söt vardag',kind='sandal',strap=[('over',.66,.07)],sth=lambda t:.018,sole='#ffffff')
Z('Ballerinaskor','satin','#f1c3cd','söt romantisk vardag',kind='ballet',bowy=True)
Z('Spetsiga ballerinor','leather','#1a1a1d','kontor vardag',kind='ballet',toe='point',ext=.015)
Z('Loafers','patent','#3a1f1a','kontor retro vardag',kind='loafer',sth=lambda t:.012+.012*(t<.32),strap=[('over',.52,.020)],m=1)
Z('Platåloafers','patent','#131215','y2k rock retro',kind='loafer',sth=lambda t:.036,strap=[('over',.52,.022)])
Z('Vita sneakers','leather','#f8f8f6','vardag sport y2k',kind='sneaker',sth=lambda t:.024,lace=True,grow=.006,trim='#ffffff',sole='#ffffff',m=1)
Z('Svarta sneakers','cotton','#1c1c21','vardag rock sport',kind='sneaker',sth=lambda t:.022,lace=True,grow=.006,trim='#ffffff',sole='#f2f0ea',m=1)
Z('Platåsneakers','leather','#ffffff','y2k sport',kind='sneaker',sth=lambda t:.045,lace=True,grow=.008,trim='#ff8fbc',sole='#ffffff')
Z('Löparskor','jersey','#28c7b7','sport futur',kind='sneaker',sth=lambda t:.030-.012*ss(.6,1,t),lace=True,grow=.007,trim='#ff4f81',sole='#ffffff',m=1)
Z('Höga sneakers','cotton','#c22433','vardag rock retro',kind='boot',shaft=.175,sth=lambda t:.022,lace=True,grow=.006,trim='#ffffff',sole='#ffffff',m=1)
Z('Ankelboots','leather','#1a191c','vardag rock kontor',kind='boot',h=.36,hk='block',shaft=.17,m=0)
Z('Kängor','leather','#17161a','rock gotisk vinter vardag',kind='boot',sth=lambda t:.032+.010*(t<.33),shaft=.24,lace=True,grow=.006,trim='#d8b23e',m=1)
Z('Knähöga stövlar','leather','#2a1b17','vinter lyx kontor',kind='boot',h=.42,hk='block',shaft=.44)
Z('Stilettstövlar','patent','#121114','party rock lyx',kind='boot',h=.62,hk='stil',toe='point',ext=.02,shaft=.44)
Z('Overknees','suede','#19181b','party y2k rock',kind='boot',h=.55,hk='block',toe='point',ext=.012,shaft=.62)
Z('Vita go go-stövlar','patent','#fbfbfb','retro futur party',kind='boot',h=.30,hk='block',shaft=.42,sole='#ffffff')
Z('Cowboyboots','leather','#a8673a','boho rock retro',kind='boot',h=.34,hk='block',toe='point',ext=.016,shaft=.36,sf=lambda t:.018*t)
Z('Vinterkängor','fur','#cbb89d','vinter söt',kind='boot',sth=lambda t:.028,shaft=.24,sf=lambda t:.012,sole='#e7ddcd')
Z('Rymdstövlar','sequin','#d5dcea','futur',kind='boot',h=.40,plat=.045,hk='wedge',shaft=.46,sole='#3fc6ff',rank=1)
# --- strumpor
H_=lambda n,fn,fab,col,tags,**k:add('socks',n,fn,fab,col,tags,**k)
H_('Tubsockor',lambda d:socks(d,.24),'rib','#ffffff','sport vardag y2k',rib=.03,m=1)
H_('Knästrumpor',lambda d:socks(d,.44),'rib','#ffffff','söt retro',rib=.02)
H_('Randiga strumpor',lambda d:socks(d,.62),'jersey','#17161a','gotisk söt rock',pat='wide',pc='#ffffff')
H_('Svarta strumpbyxor',lambda d:socks(d,d.yw-.03),'sheerleg','#17161a','party gotisk kontor vinter')
H_('Vita strumpbyxor',lambda d:socks(d,d.yw-.03),'jersey','#fbfaf7','söt saga vinter')
H_('Glitterstrumpbyxor',lambda d:socks(d,d.yw-.03),'sequin','#c9a7d8','party y2k saga')
# --- fler toppar
tx=lambda *f:[(lambda m,f=f_:f(m)) for f_ in f]
def TB(n,neck,sl,fab,col,tags,fx=(),st=None,yb=.05,**k):X(n,lambda d:B(d,neck=neck,sl=sl,st=st,ybot=d.yw-yb,x=[(lambda m,q=q:FX[q](d,m,m)) for q in fx]),fab,col,tags,**k)
TB('Rosbustier','heart','none','satin','#f3a9bd','romantisk party söt',('roshals',),trim='#e0446c')
TB('Fjäderbustier','heart','none','satin','#ffffff','party lyx gala',('fjaderbyst',),trim='#ffffff',gem='liv',gc='#ffffff')
TB('Kristallbustier','heart','none','satin','#c9d3ee','party lyx gala',('stang',),gem='liv',gc='#ffffff')
TB('Rubinkorsett','heart','none','velvet','#8f0f2a','gotisk party romantisk',('snorning','stang'),trim='#e8b1bd')
TB('Spetskorsett','straight','none','satin','#f2d9c8','romantisk brud party',('stang',),lac='allt',gc='#ffffff')
TB('Denimkorsett','heart','none','denim','#5a7fae','y2k vardag rock',('snorning',),trim='#ffffff')
TB('Rosettopp','straight','none','satin','#ff7fb4','söt party y2k',('stornbow',))
TB('Volangtopp','off','none','cotton','#fff','sommar romantisk boho',('dubbelvolang',))
TB('Skörttopp','square','cap','crepe','#17171b','kontor party lyx',('skort',),yb=.0)
TB('Skörtkorsett','heart','none','satin','#d9b7f2','party romantisk saga',('skort','snorning'),yb=.0,trim='#ffffff')
TB('Sammetstopp','square','long','velvet','#0f4a3e','vinter gotisk lyx')
TB('Spetsblus','mock','bishop','satin','#fff','romantisk retro kontor',lac='allt',gc='#f4e9d8')
TB('Sagoblus','off','bigpuff','cotton','#fffaf0','saga boho romantisk',('snorning',),trim='#a8703a')
TB('Glitterhalter','halter','none','sequin','#ff5fa8','party y2k')
TB('Solnedgångstopp','scoop','none','jersey','#ffe27a','y2k söt sommar',pat='ombre',pc='#ff6fb8')
TB('Galaxtopp','crew','cap','jersey','#2a1f6e','futur y2k',pat='galaxy',pc='#e052c6')
TB('Leopardtopp','v','long','jersey','#d3a262','rock party',pat='leopard',pc='#24170d')
TB('Zebratopp','one','none','jersey','#ffffff','rock party y2k',pat='zebra',pc='#17171a')
TB('Sidenbandeau','straight','none','satin','#e9c36b','sommar strand party',yb=-.08)
TB('Körsbärstopp','heart','cap','cotton','#fff8f2','retro söt sommar',pat='cherry',pc='#d3122f')
TB('Rosentopp','square','puff','cotton','#fff0f2','romantisk sommar',pat='roses',pc='#e0567a')
TB('Romantisk volang','v','flutter','chiffon','#f7c7d6','romantisk sommar',('axelvolang',))
TB('Pärltopp','boat','three','knit','#f3e8dc','lyx kontor romantisk',('parlhals',),gem='gles',gc='#ffffff')
TB('Kromtopp','halter','none','latex','#d9dfeb','futur party')
TB('Brokadtopp','square','juliet','brocade','#26407f','saga retro',('parlhals',),pat='brocade',pc='#d9b45c')
# --- fler kjolar
def SK(n,kind,fab,col,tags,fx=(),shr=False,kw={},**k):K_(n,lambda d:S(d,kind,sheer=bool(shr),x=[(lambda m,q=q:FX[q](d,m,m)) for q in fx],**kw),fab,col,tags,sheer=shr or None,**k)
SK('Prinsesskjol','bigball','satin','#ffc2dc','saga gala söt',shr='#ffe3ef',gem='fall',gc='#ffffff')
SK('Midnattskjol','ball','satin','#18205a','saga gala',shr='#5f6fd0',gem='fall',gc='#dfe6ff')
SK('Vit tyllkjol','ball','satin','#ffffff','brud saga gala',shr='#ffffff',lac='bada',gc='#ffffff')
SK('Fjäderkjol','mini','satin','#ffffff','party lyx',('fjaderfall',),trim='#ffffff')
SK('Svart fjäderkjol','mini','sequin','#1b1a20','party gotisk',('fjaderfall',),trim='#2a2730')
SK('Franskjol','mini','satin','#c79a3f','party retro',('fransar',),trim='#ecc96a')
SK('Roskjol','circle','satin','#f8b6c8','romantisk söt',('fallvolang',),trim='#ffffff')
SK('Glitterkjol','skater','sequin','#e6b24a','party y2k')
SK('Silverplissé','pleat','latex','#d9dee8','futur party')
SK('Rosa jeanskjol','aline','denim','#f2a3c0','y2k söt',kw=dict(y1=.66,flare=.15))
SK('Vit jeanskjol','aline','denim','#f7f6f2','sommar vardag',kw=dict(y1=.66,flare=.15))
SK('Sammetskjol','skater','velvet','#5b1030','vinter gotisk',gem='gles',gc='#ffc3d0')
SK('Spetskjol','midi','satin','#e8cdb8','romantisk lyx',lac='allt',gc='#ffffff')
SK('Sockervaddskjol','circle','satin','#7fd4ff','söt party',pat='ombre',pc='#ff7fc4',shr='#ffffff')
SK('Tropisk omlott','hanky','chiffon','#0f8f8a','strand sommar',pat='tropic',pc='#ffcf5c')
SK('Blommig maxi','maxi','chiffon','#fff3ea','sommar boho romantisk',pat='roses',pc='#e8708c')
SK('Rutig vinterkjol','midi','wool','#2a4a3a','vinter retro kontor',pat='tartan',pc='#b32a38')
SK('Zebrakjol','mini','satin','#ffffff','rock party',pat='zebra',pc='#141416')
SK('Galaxkjol','skater','satin','#30207a','futur party',pat='galaxy',pc='#e052c6',gem='gles',gc='#ffffff')
SK('Läderplissé','pleat','leather','#6d1626','rock gotisk')
SK('Hjärtkjol','circle','cotton','#fff0f5','söt romantisk',pat='hearts',pc='#ff3f7f')
SK('Tyllvolang',(([.86,.68,.48],.36),dict(amp=.013,n=16)),'satin','#d8c4ff','söt saga party')
SK('Sirenkjol','mermaid','satin','#16151a','gala lyx',('fallvolang',),trim='#16151a')
# --- fler byxor, jackor, skor och strumpor: nya tyger och snitt
C[:]=[c for c in C if c]
def clone(src,n,fab=None,col=None,tags=None,**k):
    c=[q for q in C if q and q['name']==src][0].copy();c.update(name=n,geo=[i for i,q in enumerate(C) if q and q['name']==src][0]);
    if col:c.update(col=col,trim=col)
    if fab:c['fab']=fab
    if tags:c['tags']=tags
    c.update(k);C.append(c)
for a in [('Skinny jeans','Rosa skinny','denim','#ee9dbd','y2k söt'),('Skinny jeans','Vita skinny','denim','#f8f7f3','sommar vardag'),('Vida jeans','Stjärnjeans','denim','#6f8fbd','y2k rock',dict(pat='stars',pc='#ffffff')),('Utsvängda jeans','Hjärtjeans','denim','#8fb0d8','y2k söt retro',dict(pat='hearts',pc='#ff5f98')),('Utsvängda jeans','Sjuttiotalsbyxor','velvet','#a8481f','retro boho'),('Palazzobyxor','Sidenpalazzo','satin','#e9d5b5','lyx gala sommar'),('Palazzobyxor','Tropisk palazzo','chiffon','#0f8f8a','strand sommar',dict(pat='tropic',pc='#ffcf5c')),('Vida kostymbyxor','Vita kostymbyxor','crepe','#fbfaf6','kontor lyx brud'),('Vida kostymbyxor','Glitterbyxor','satin','#17161c','party lyx',dict(gem='allt',gc='#ffffff')),('Skinnbyxor','Röda skinnbyxor','leather','#a8122a','rock party'),('Skinnbyxor','Zebrabyxor','satin','#ffffff','rock y2k',dict(pat='zebra',pc='#17171a')),('Leggings','Galaxleggings','jersey','#2a1f6e','futur sport',dict(pat='galaxy',pc='#e052c6')),('Leggings','Leopardleggings','jersey','#d3a262','rock sport',dict(pat='leopard',pc='#24170d')),('Mjukisbyxor','Rosa mjukis','velvet','#ff9cc4','y2k söt sport'),('Kostymshorts','Tweedshorts','tweed','#f6d5de','kontor lyx retro'),('Kostymshorts','Satinshorts','satin','#e8c79a','party sommar'),
 ('Kavaj','Vit kavaj','crepe','#fbfaf7','kontor lyx brud'),('Kavaj','Paljettkavaj','sequin','#c9a7ff','party y2k'),('Oversize kavaj','Pepitakavaj','tweed','#ffffff','kontor retro',dict(pat='hounds',pc='#17171b')),('Rosa kavaj','Kristallkavaj','satin','#17161c','party lyx',dict(gem='allt',gc='#ffffff')),('Tweedjacka','Rosa tweedjacka','tweed','#f7bfd2','lyx söt kontor'),('Tweedjacka','Pärljacka','knit','#fbf5ea','lyx romantisk',dict(gem='allt',gc='#fff3e6')),('Skinnjacka','Rosa skinnjacka','leather','#ff7fb0','y2k rock söt'),('Skinnjacka','Röd lackjacka','patent','#d11230','rock party'),('Jeansjacka','Vit jeansjacka','denim','#f4f3ee','sommar vardag'),('Jeansjacka','Glittrig jeansjacka','denim','#5a7fae','y2k party',dict(gem='gles',gc='#ffffff')),('Fluffig festjacka','Rosa fluff','fur','#ff8fc0','party y2k söt'),('Fluffig festjacka','Svart fluff','fur','#1a191d','party gotisk lyx'),('Vit fuskpäls','Leopardpäls','fur','#c9975a','lyx party vinter',dict(pat='leopard',pc='#24170d')),('Vit fuskpäls','Karamellpäls','fur','#b57a45','lyx vinter'),('Kimono','Tropisk kimono','chiffon','#0f7f86','strand boho',dict(pat='tropic',pc='#ffb24a')),('Kimono','Sidenkimono','satin','#c21f3f','lyx boho saga',dict(pat='roses',pc='#ffd0b0')),('Sagocape','Stjärncape','velvet','#1a2160','saga vinter gala',dict(gem='gles',gc='#fff0b8')),('Sagocape','Brudcape','satin','#ffffff','brud saga gala',dict(lac='allt',gc='#ffffff')),('Kort cape','Pälscape','fur','#fbf8f2','lyx vinter gala'),('Trenchcoat','Lacktrench','patent','#17161a','rock futur lyx'),('Ullkappa','Rosa ullkappa','wool','#f4b3c8','söt vinter'),('Stickad kofta','Blomkofta','knit','#fff3e2','söt boho',dict(pat='flower',pc='#e0567a')),
 ('Svarta pumps','Vita pumps','patent','#ffffff','brud kontor gala'),('Svarta pumps','Rosa pumps','patent','#ff6fa8','party söt'),('Nude pumps','Leopardpumps','suede','#cf9b5c','rock party',dict(pat='leopard',pc='#24170d')),('Guldpumps','Silverpumps','sequin','#cfd5e0','gala party'),('Guldpumps','Smaragdpumps','sequin','#0f8a60','gala lyx'),('Kitten heels','Spetsklackar','satin','#fbf2ea','brud romantisk',dict(lac='allt',gc='#ffffff')),('Mary Janes','Röda Mary Janes','patent','#c1122b','söt retro'),('Rosa platåpumps','Neonplatå','patent','#c8ff2a','y2k futur party'),('Glitterplatå','Rosa glitterplatå','sequin','#ff7fbf','party y2k söt'),('Remsandaletter','Kristallsandaletter','satin','#dfe6f5','gala brud party',dict(gem='allt',gc='#ffffff')),('Svarta sandaletter','Röda sandaletter','satin','#c8102e','gala party'),('Kilklack','Vita kilar','leather','#fbfaf6','sommar strand'),('Ballerinaskor','Glitterballerina','sequin','#f3b8cf','söt saga'),('Vita sneakers','Rosa sneakers','leather','#ffb0cc','söt vardag sport'),('Höga sneakers','Glittersneakers','sequin','#a88cff','y2k party'),('Stilettstövlar','Röda stilettstövlar','patent','#b50f28','party rock'),('Overknees','Glitteroverknees','sequin','#c9cfdd','party futur'),('Vita go go-stövlar','Rosa go go-stövlar','patent','#ff8fc0','retro y2k'),('Cowboyboots','Vita cowboyboots','leather','#fbf8f2','boho y2k'),('Cowboyboots','Rosa cowboyboots','leather','#ff8fbf','y2k söt'),
 ('Knästrumpor','Svarta knästrumpor','rib','#17161a','gotisk rock'),('Randiga strumpor','Rosa ränder','jersey','#ff9cc4','söt y2k',dict(pat='wide',pc='#ffffff')),('Randiga strumpor','Rutiga strumpor','jersey','#a32834','rock retro',dict(pat='tartan',pc='#17252b')),('Vita strumpbyxor','Prickiga strumpbyxor','jersey','#17161a','retro söt',dict(pat='dots',pc='#ffffff')),('Vita strumpbyxor','Rosa strumpbyxor','jersey','#ff9fc6','söt party'),('Glitterstrumpbyxor','Silverstrumpbyxor','sequin','#d5dae4','party futur')]:clone(*a[:5],**(a[5] if len(a)>5 else {}))
# ================================================================== tredje kollektionen: mys, pyjamas, bad, bal och utklädning
def put(I,m,*f):
    for q in f:I.add(q(m))
    return I
def pj(d,neck='crew',sl='long',ext=None,y1=.06,pe=.013,fl=lambda t:.028*t**.5,x=(),te=.022,short=False):
    """pyjamas: löst överdel och byxor i samma tyg"""
    ext=d.yh-.03 if ext is None else ext;m=top(d,neck,sl,ease=te,thick=.012,ext=ext,grav=4);I=Item().add(m);p=slot(pants(d,y1=y1,ease=pe,flare=fl,rise=ext+.06 if ext<d.yw-.05 else None,steps=60),'main');I.add(p)
    if short:I.add(ruffle(p,max(loops(p),key=lambda q:-p.V[q][:,1].mean())*0+0,.02)) if 0 else None
    for f in x:I.add(f(m))
    I.x['arm']=.06;return I
pjk=lambda d,col='shirt':[placket(fr(d)-.045,d.yh+.0),butt(fr(d)-.06,d.yh+.02,5),lambda m:collar(d,m,col)]
def patch(m,x,y,rx,ry,sl='trim',off=.003,lyft=0):
    """rundad fläck, som en nallemage eller ficka"""
    n=28;M=[];K=7;th=np.arange(n)/n*2*np.pi;P=[front(m,x,y)]
    for k in range(1,K+1):P+=[front(m,x+np.cos(t)*rx*k/K,y+np.sin(t)*ry*k/K) for t in th]
    p,nn,w=surf(m,np.array(P),off);p=p+nn*((.002+lyft)*np.r_[1,np.repeat(1-(np.arange(1,K+1)/K)**(12 if lyft else 4),n)])[:,None];F=[[0,1+i,1+(i+1)%n] for i in range(n)]
    for k in range(K-1):
        for i in range(n):a=1+k*n+i;b=1+k*n+(i+1)%n;F+=[[a,a+n,b+n],[a,b+n,b]]
    return part(p,np.array(F),w,sl)
def form(m,x,y,r,f,sl='trim',off=.003):
    """applikation med valfri form, f(vinkel) = radie"""
    n=48;K=7;th=np.arange(n)/n*2*np.pi;P=[front(m,x,y)]
    for k in range(1,K+1):P+=[front(m,x+np.sin(t)*r*f(t)*k/K,y+np.cos(t)*r*f(t)*k/K) for t in th]
    p,nn,w=surf(m,np.array(P),off);p=p+nn*(.0025*np.r_[1,np.repeat(1-(np.arange(1,K+1)/K)**4,n)])[:,None];F=[[0,1+(i+1)%n,1+i] for i in range(n)]
    for k in range(K-1):
        for i in range(n):a=1+k*n+i;b=1+k*n+(i+1)%n;F+=[[a,b,b+n],[a,b+n,a+n]]
    return part(p,np.array(F),w,sl)
heartf=lambda t:(lambda a:.62+.34*np.abs(np.sin(a))**.8-.28*np.cos(a)**9*(np.cos(a)>0)+.50*np.clip(-np.cos(a),0,1)**7)(t)
def nalle(m,x,y,r):
    return [form(m,x+s*r*.72,y+r*.74,r*.42,lambda t:1,off=.0025) for s in(-1,1)]+[form(m,x,y,r,lambda t:1,off=.004),form(m,x,y-r*.30,r*.46,lambda t:1-.18*np.abs(np.cos(t)),'main',off=.0085),form(m,x,y-r*.16,r*.16,lambda t:1-.25*np.abs(np.cos(t)),'sole',off=.013)]+[form(m,x+s*r*.38,y+r*.16,r*.115,lambda t:1,'sole',off=.0095) for s in(-1,1)]
def onesie(d,tail=True,sl='long',belly=True):
    I=Item();m=torso(d,'crew',SL[sl][0],ybot=d.yw,ease=.020);hang(d,m,.012,2,60);I.add(slot(m,'main'));p=slot(pants(d,y1=.06,ease=.018,flare=lambda t:.03*np.sin(np.pi*min(t,1))**.7+.004,steps=60,grav=3),'main');I.add(p);I.add(hood(d,m));I.add(ribbon(m,np.array([front(m,0,y) for y in np.linspace(fr(d)-.05,d.yw+.02,24)]),.014,.002,'trim',.010))
    if belly:I.add(patch(p,0,d.yh+.03,.085,.075,lyft=.012));
    if tail:
        V=p.V;q=V[(np.abs(V[:,0])<.03)&(np.abs(V[:,1]-d.yh)<.03)];z=q[:,2].min();g=trimesh.creation.icosphere(3,.036);I.add(part(g.vertices+[0,d.yh+.01,z-.018],g.faces,np.repeat(onehot(('pelvis',1))[None],len(g.vertices),0),'trim'))
    I.x['arm']=.09;return I
def swim(d,neck='scoop',sl='none',leg='bas',st=None,x=(),fx=(),depth=0,skirt_=None,sheer=False,inn=.02):
    """baddräkt: bålen i ett stycke med skuren benlinje"""
    L,sh=SL[sl];yb=d.yc-.055 if leg!='ben' else d.yc-.13;m=torso(d,neck,L,ybot=yb,ease=.0032,shape=sh,depth=depth,inn=inn);V=m.V;aw=m.A['aw']
    if leg!='ben':
        ax=np.abs(V[:,0]);hi={'bas':.045,'hog':.075,'lag':.015}[leg];bk=ss(.02,-.05,V[:,2]) if 0 else 1-ss(-.05,.01,V[:,2]);line=d.yc-.045+(hi+.045+(d.yh-d.yc)*.35)*ss(.018,.135,ax)*(1-.45*bk);m=m.clip(np.where(aw>.4,.05,V[:,1]-line)).weld()
    slot(m,'main');I=Item().add(m)
    if st:I.add(straps(d,m,**st))
    sk_=None
    if skirt_:sk_=slot(skirt(d,d.yw-.02,d.yc-.035-skirt_,flare=.42,wave=(.010,12),hug=.5,N=168,row=.016,follow=.3,fit=.006,steps=40),'sheer' if sheer else 'main');I.add(sk_)
    for f in x:I.add(f(m))
    for f in fx:I.add(FX[f](d,m,sk_ or m))
    I.x['arm']=.05;return I
def shorts(d,y1=.70,fl=.06,ease=.012,x=(),**k):return P_(d,y1=y1,ease=ease,flare=lambda t:fl*t**.55,steps=50,x=x,**k)
def robe(d,y1=.42,sl='long',ease=.032,thick=.018):return coat(d,sl=sl,V=.22,ybot=y1,flare=.05,ease=ease,thick=thick,btn=0,col=None,lap=.055,belted=True,cl='trim')
def bunny(d,ear=1):
    """fluffiga djurtofflor"""
    I=shoes(d,kind='loafer',sth=lambda t:.020)
    for s in 'lr':
        J=d.J['ball_'+s];b=d.BV[d.BW[:,bi('ball_'+s)].sum(1)>.5];c=np.array([J[0],b[:,1].max()+.030,J[2]+.012]);w=onehot(('ball_'+s,.4),('foot_'+s,.6))
        for q in(-1,1):
            g=trimesh.creation.icosphere(3,1.);V=g.vertices*([.0075,.030,.005] if ear==1 else [.013,.013,.007]);V=V+[0,.026 if ear==1 else .012,0];I.add(part(V@rot(-.35).T+c+[q*.017,0,0],g.faces,np.repeat(w[None],len(V),0),'main'));g2=trimesh.creation.icosphere(2,.0042);I.add(part(g2.vertices+c+[q*.012,-.004,.030],g2.faces,np.repeat(w[None],len(g2.vertices),0),'sole'))
        g3=trimesh.creation.icosphere(2,.006);I.add(part(g3.vertices*[1,.8,1]+c+[0,-.012,.042],g3.faces,np.repeat(w[None],len(g3.vertices),0),'trim'))
    return I
def shell(d,s,off):
    y=s.V[:,1];cz=d.J['spine_01'][2]*.6;q=s.V-[0,0,cz];q[:,1]=0;q/=np.linalg.norm(q,axis=1,keepdims=True)+1e-9;l=np.clip((d.yw-y)/.08,0,1);m=Mesh(s.V+q*(.003+off*l)[:,None],s.F.copy(),s.W.copy(),**{k:v.copy() for k,v in s.A.items()});m.per=getattr(s,'per',.96);return m,np.arctan2(q[:,0],q[:,2])
def swag(d,s,L,sl,off):
    """draperat överlager med bågar, följer kjolens veck"""
    m,t=shell(d,s,off);return slot(m.clip(m.V[:,1]-(d.yw-L(t))),sl)
def apron(d,s):
    m,t=shell(d,s,.007);h=d.yw-s.V[:,1].min();yy=(d.yw-m.V[:,1])/h;w=.62*(1-.0*yy);f=np.minimum((w-np.abs(t))*.2,(.80-yy)*h);r=np.hypot(np.clip((np.abs(t)-w+.25)/.25,0,None),np.clip((yy-.62)/.18,0,None));return slot(m.clip(np.minimum(f,(1-r)*.05)),'trim')
FX.update(
 draperi=lambda d,b,s:swag(d,s,lambda t:.30+.22*np.abs(np.cos(2.5*t)),'trim',.016),
 draperityll=lambda d,b,s:[swag(d,s,lambda t:.40+.26*np.abs(np.cos(2.5*t)),'sheer',.030),swag(d,s,lambda t:.28+.18*np.abs(np.sin(2.5*t)),'sheer',.038)],
 roskant=lambda d,b,s:roses(s,(lambda p:p[::max(1,len(p)//24)])(lastring(s))+[0,.06,0],.038),
 rosfall=lambda d,b,s:roses(s,(lambda V,r:V[r.choice(np.where((V[:,1]<d.yw-.02)&(np.arctan2(V[:,0],V[:,2])>-.2)&(np.arctan2(V[:,0],V[:,2])<1.1)&(r.random(len(V))<np.exp(-(d.yw-V[:,1])/.4)))[0],30,False)])(s.V,np.random.default_rng(8)),.030),
 axelrosett=lambda d,b,s:[bow(b,q*.115,d.J['upperarm_l'][1]-.035,.055,tails=.10) for q in(-1,1)],
 rosettrad=lambda d,b,s:[bow(b,0,y,.040,tails=0) for y in np.linspace(d.yb+.03,d.yw+.03,4)],
 capetyll=lambda d,b,s:[slot(q,'sheer') for q in cape(d,.12,.45).parts[:1]],
 hangslen=lambda d,b,s:[ribbon(b,np.array([front(b,x*(1-.12*t),d.yw+.0+(d.J['upperarm_l'][1]-.01-d.yw)*t) for t in np.linspace(0,1,18)]),.022,.003,'trim',.0025) for x in(-.075,.075)],
 forklade=lambda d,b,s:[apron(d,s),ribbon(b,hoop(d,b,d.yw+.008),.028,.004,'trim',.002,closed=True),bow(b,0,d.yw+.01,.07,back=True,tails=.16)],
 hjartficka=lambda d,b,s:patch(b,.07,d.yb+.02,.024,.024),mage=lambda d,b,s:patch(b,0,d.yw+.08,.075,.085),
 kors=lambda d,b,s:[ribbon(b,np.array([front(b,.065,d.yb+.03+q) for q in np.linspace(-.022,.022,8)]),.015,.003,'trim',.0025),ribbon(b,np.array([front(b,.065+q,d.yb+.03) for q in np.linspace(-.022,.022,8)]),.015,.003,'trim',.0025)],
 drag=lambda d,b,s:zipp(fr(d)-.03,d.yw+.01)(b),knappar=lambda d,b,s:[butt(d.yb+.05,d.yw+.03,5,.045)(b),butt(d.yb+.05,d.yw+.03,5,-.045)(b)],
 krage=lambda d,b,s:collar(d,b,'round','trim'),rander=lambda d,b,s:[ribbon(b,hoop(d,b,y),.014,.002,'trim',.0015,closed=True) for y in(d.yb-.045,d.yb-.08)],
 kjolrander=lambda d,b,s:[ribbon(s,lastring(s)[::2]+[0,h,0],.016,.003,'trim',.0015,closed=True) for h in(.035,.065)],
 palskant=lambda d,b,s:[feathers(s,lastring(s)+[0,.030,0],.045,170,'trim',lay=4,out=.9,down=.7)]+([feathers(b,neckloop(d,b)-[0,.004,0],.035,90,'trim',lay=3,out=.9,down=.7)] if b is not s else []))
SR=lambda d:[ribbon] 
def side(d,m,w=.014):
    """rand längs byxans utsida"""
    M=[]
    for s in(-1,1):
        p=[];ys=np.linspace(d.yw-.05,m.V[:,1].min()+.02,26)
        for y in ys:
            q=m.V[(np.abs(m.V[:,1]-y)<.018)&(m.V[:,0]*s>0)];i=np.argmax(q[:,0]*s-np.abs(q[:,2]-np.median(q[:,2]))*.3);p.append([q[i][0],y,q[i][2]])
        p=np.array(p)
        for _ in range(8 if len(p) else 0):p[1:-1]=(p[:-2]+2*p[1:-1]+p[2:])/4
        M.append(ribbon(m,p,w,.0015,'trim',.0012))
    return M
JOG=dict(smal=dict(y1=.085,ease=.010,flare=lambda t:.016*np.sin(np.pi*min(t,1))),vanlig=dict(y1=.075,ease=.016,flare=lambda t:.030*np.sin(np.pi*min(t,1))**.8),vid=dict(y1=.03,ease=.016,flare=lambda t:.062*t**.6),pasig=dict(y1=.09,ease=.020,flare=lambda t:.055*np.sin(np.pi*min(t,1))**.7),utsvangd=dict(y1=.02,ease=.008,flare=lambda t:.10*max(0,t-.45)**1.1*1.9),kort=dict(y1=.70,ease=.014,flare=lambda t:.05*t**.5),halv=dict(y1=.33,ease=.014,flare=lambda t:.020*t**.5))
def JB(n,kind,fab,col,tags='mys vardag sport',x='',m=0,**k):
    def f(d):
        I=P_(d,waist=.046,**JOG[kind]);p=I.parts[0]
        if 'r' in x:I.add(side(d,p))
        if 'f' in x:I.add(pocket(.10,.62,.095,.11)(p),pocket(-.10,.62,.095,.11)(p))
        if 's' in x:I.add(bow(p,0,d.yw-.02,.026,tails=.10))
        return I
    Y(n,f,fab,col,tags,m=m,**k)
for a in [('Grå mjukisbyxor','vanlig','jersey','#9b9da6','s',1),('Svarta mjukisbyxor','smal','jersey','#1c1c21','s',1),('Rosa mjukisbyxor','vanlig','jersey','#ffb3cd','s'),('Lila mjukisbyxor','pasig','jersey','#c9b4ee','s'),('Randiga mjukisbyxor','vanlig','jersey','#1f3a6e','r',1,'#ffffff'),('Röda träningsbyxor','smal','jersey','#c3203a','r',1,'#ffffff'),('Gröna träningsbyxor','vid','satin','#1d7a5a','r',0,'#ffffff'),('Rosa träningsbyxor','utsvangd','jersey','#ff6fa8','r',0,'#ffffff'),('Beige mjukisbyxor','vid','jersey','#dccab0','s'),('Molnbyxor','pasig','jersey','#a9cdf2','s',0,None,'moln','#ffffff'),('Nallebyxor','vanlig','jersey','#fff0e2','s',0,None,'nallar','#c98a55'),('Stjärnbyxor','vanlig','jersey','#2a2f66','s',1,None,'stars','#ffe08a'),('Hjärtmjukis','vid','jersey','#ffe3ec','s',0,None,'hearts','#f0447c'),('Tassbyxor','pasig','jersey','#e9e2f7','s',0,None,'tassar','#8a6fc0'),('Regnbågsmjukis','vanlig','jersey','#ffffff','s',0,None,'rander3','#ffffff'),('Leopardmjukis','smal','velvet','#d8ab72','s',0,None,'leopard','#2a1a10'),('Sammetsmjukis','utsvangd','velvet','#7a2050','s'),('Teddybyxor','pasig','fur','#e6d2b5','s'),('Fickbyxor','pasig','cotton','#8a8f6a','fs',1),('Batikbyxor','vid','jersey','#ffd1e6','s',0,None,'marble','#7fc4ff'),('Mysshorts','kort','jersey','#c9d8f0','s',1),('Teddyshorts','kort','fur','#ffc6d8','s'),('Halvlånga mjukis','halv','jersey','#5a6a86','s',1),('Snöflingebyxor','vanlig','knit','#a8263a','s',0,None,'snoflingor','#ffffff')]:
    n,kd,fab,col,x=a[:5];JB(n,kd,fab,col,x=x,m=a[5] if len(a)>5 else 0,trim=a[6] if len(a)>6 else None,pat=a[7] if len(a)>7 else None,pc=a[8] if len(a)>8 else None,rib=.04)
# --- pyjamas
PJ=lambda n,fn,fab,col,tags='mys',**k:add('dress',n,fn,fab,col,tags,**k)
for a in [('Nallepyjamas','crew','long',.07,'jersey','#fff1e4','nallar','#c98a55','#e0a070'),('Molnpyjamas','crew','long',.07,'cotton','#9cc6f2','moln','#ffffff','#ffffff'),('Regnbågspyjamas','crew','long',.07,'jersey','#f4e4ff','regnbagar','#ffffff','#ff9cc6'),('Jordgubbspyjamas','crew','short',.71,'cotton','#fff6f2','jordgubbar','#e8304f','#e8304f'),('Prickpyjamas','crew','elbow',.33,'jersey','#ffc7da','dots','#ffffff','#ffffff'),('Julpyjamas','crew','long',.07,'cotton','#b3202f','snoflingor','#ffffff','#ffffff'),('Tasspyjamas','crew','long',.07,'jersey','#dff0e6','tassar','#4f9a7a','#4f9a7a'),('Fjärilspyjamas','crew','short',.33,'cotton','#e4ecff','fjarilar','#8a6fe0','#8a6fe0'),('Godispyjamas','crew','short',.71,'cotton','#fff3f8','godis','#ff5f98','#ff5f98'),('Hjärtpyjamas','v','long',.05,'satin','#ffdbe6','hearts','#e8366e','#e8366e')]:
    n,nk,sl,y1,fab,col,pat,pc,tr=a;PJ(n,lambda d,nk=nk,sl=sl,y1=y1:pj(d,nk,sl,y1=y1),fab,col,'mys söt',pat=pat,pc=pc,trim=tr,rib=.02)
for a in [('Sidenpyjamas','long',.05,'satin','#e9cfc4','#ffffff',None,None),('Svart sidenpyjamas','long',.05,'satin','#17161c','#f3e6d8',None,None),('Rosa sidenpyjamas','short',.70,'satin','#ff9cc0','#ffffff',None,None),('Randig pyjamas','long',.05,'cotton','#ffffff','#5a86c8','vstripes','#5a86c8'),('Rutig pyjamas','long',.05,'cotton','#b3283a','#ffffff','tartan','#17352b'),('Månskenspyjamas','long',.05,'satin','#26306e','#ffe08a','moln','#c9d6ff'),('Körsbärspyjamas','short',.70,'satin','#fff6ef','#d3122f','cherry','#d3122f'),('Smaragdpyjamas','three',.05,'satin','#0f6b50','#e8c97a',None,None)]:
    n,sl,y1,fab,col,tr,pat,pc=a;PJ(n,lambda d,sl=sl,y1=y1:pj(d,'crew',sl,y1=y1,x=pjk(d)),fab,col,'mys lyx',pat=pat,pc=pc,trim=tr)
for a in [('Kaninonesie','fur','#fbf6f2','#ffc0d4'),('Björnonesie','fur','#a8713f','#f0d3a8'),('Enhörningsonesie','fur','#ffffff','#d6b4ff'),('Grodonesie','fur','#7cc65a','#eaf7c8'),('Pandaonesie','fur','#2a292e','#ffffff'),('Tigeronesie','jersey','#ff9a3c','#fff0d8','zebra','#2a1a14'),('Drakonesie','fur','#52b8a8','#ffe08a'),('Stjärnonesie','jersey','#30357a','#ffe08a','stars','#ffe08a'),('Renonesie','fur','#8a5a3a','#ffffff')]:
    PJ(a[0],lambda d:onesie(d),a[1],a[2],'mys söt saga',trim=a[3],pat=a[4] if len(a)>4 else None,pc=a[5] if len(a)>5 else None)
for a in [('Långt nattlinne','round' if 0 else 'square','bigpuff','maxi','cotton','#ffffff',('krage',)[:0],dict(lac='liv',gc='#f2dfe6')),('Volangnattlinne','v','flutter','midi','cotton','#f6d6e4',('fallvolang',),dict(trim='#ffffff')),('Sidennattlinne','straight','none','midi','satin','#c7b0e6',(),dict(st=dict(x=.08,r=.003),lac='liv',gc='#f1e6ff')),('Stjärnnattlinne','crew','long','aline','jersey','#27306b',(),dict(pat='stars',pc='#ffe08a')),('Prinsessnattlinne','square','puff','maxi','satin','#ffc9de',('axelrosett',),dict(trim='#ffffff')),('Nallenattlinne','crew','short','aline','jersey','#e8f1ff',('hjartficka',),dict(pat='nallar',pc='#b98050',trim='#ff9cc0')),('Molnnattlinne','v','bell','maxi','cotton','#cfe3fb',(),dict(pat='moln',pc='#ffffff')),('Regnbågsnattlinne','crew','elbow','aline','jersey','#ffffff',(),dict(pat='rander3',pc='#ffffff'))]:
    n,nk,sl,kd,fab,col,fx,k=a;D(n,nk,sl,kd,fab=fab,col=col,tags='mys romantisk söt',fx=fx,**k)
for a in [('Fluffig morgonrock','fur','#ffd0de','#ffffff'),('Vit badrock','fur','#ffffff','#e4ecf4'),('Stjärnmorgonrock','fur','#2f3a80','#ffe08a')]:J_(a[0],lambda d:robe(d),a[1],a[2],'mys vinter',trim=a[3])
J_('Sidenmorgonrock',lambda d:robe(d,.50,'wide',.024,.012),'satin','#e8a9bd','mys lyx',trim='#ffffff');J_('Kort sidenrock',lambda d:robe(d,.72,'wide',.022,.012),'satin','#3f8f86','mys lyx strand',pat='roses',pc='#ffc9d6',trim='#e8c97a');J_('Myskofta lång',lambda d:coat(d,V=.18,lap=0,col=None,btn=0,ybot=.55,flare=.03,ease=.034,x=[pocket(.10,.80,.11,.13),pocket(-.10,.80,.11,.13)]),'cable','#efe4d2','mys vinter',rib=.04);J_('Teddyväst',lambda d:coat(d,sl='none',V=0,lap=0,col=None,btn=0,ybot=d.yw-.02,ease=.030,thick=.022),'fur','#f3e3cd','mys vinter vardag');J_('Mjukisjacka',lambda d:coat(d,V=0,lap=0,col='shirt',btn=0,ybot=d.yw-.06,ease=.026,x=[zipp(d.yb+.09,d.yw-.03,.02)]),'jersey','#b9a6e6','mys sport vardag',rib=.045,m=1);J_('Sammetsmunkjacka',lambda d:coat(d,V=0,lap=0,col=None,btn=0,ybot=d.yw-.05,ease=.024,x=[zipp(d.yb+.09,d.yw-.03,.02),lambda m:hood(d,m)]),'velvet','#ff6fa8','mys y2k söt',rib=.04);J_('Poncho',lambda d:cape(d,.78,.62),'knit','#c9764a','mys boho vinter',pat='nordic',pc='#fff0da')
MT=lambda n,fab,col,ex=.0,x='',tags='mys vardag',**k:X(n,lambda d,n=n:T(d,'crew','long',ease=.030,thick=.017,armease=.024,ext=d.yh-ex,x=([lambda m:hood(d,m),lambda m:cord(d,m),pocket(0,d.yw-.045,.22,.14)] if 'h' in x else [])+(([lambda m:nalle(m,0,d.yb-.02,.058)] if 'Nalle' in n else [lambda m:form(m,0,d.yb-.02,.078,heartf)]) if 'p' in x else [])),fab,col,tags,rib=.045,**k)
for a in [('Nallehoodie','jersey','#d9b48a',.02,'hp','#fff0dc'),('Rosa mystroja','fur','#ffbcd2',.02,'','#ffbcd2'),('Teddytröja','fur','#f1e2c9',.0,'','#f1e2c9'),('Molntröja','jersey','#a9cdf2',.02,'','#ffffff','moln','#ffffff'),('Regnbågshoodie','jersey','#ffffff',.02,'h','#ffffff','rander3','#ffffff'),('Stjärnhoodie','jersey','#2a2f66',.02,'h','#ffe08a','stars','#ffe08a'),('Jättemjuk stickad','cable','#cfe0d2',.10,'','#cfe0d2'),('Hjärttröja','knit','#ffffff',.02,'p','#f0447c'),('Batikhoodie','jersey','#d9c4ff',.02,'h','#d9c4ff','marble','#ff8fc6')]:MT(a[0],a[1],a[2],a[3],a[4],trim=a[5],pat=a[6] if len(a)>6 else None,pc=a[7] if len(a)>7 else None)
# --- bad
B_S=lambda n,fab,col,tags='bad strand sommar',trim=None,pat=None,pc=None,gem=None,lac=None,gc=None,shc=None,**k:add('dress',n,lambda d:swim(d,**k),fab,col,tags,trim,pat,pc,gem=gem,lac=lac,gc=gc,sheer=shc)
RB=dict(st=dict(x=.085,w=.022))
for a in [('Röd baddräkt','jersey','#d3122f',dict(neck='scoop',leg='bas')),('Marinblå baddräkt','jersey','#1a2a5c',dict(neck='boat',leg='lag')),('Randig baddräkt','jersey','#ffffff',dict(neck='heart',**RB,pat='stripes',pc='#23365f')),('Prickig baddräkt','jersey','#d3122f',dict(neck='heart',**RB,leg='lag',pat='dots',pc='#ffffff')),('Volangbaddräkt','jersey','#ff8fb3',dict(neck='off',fx=('axelvolang',))),('Asymmetrisk baddräkt','jersey','#0f8f86',dict(neck='one')),('Halterbaddräkt','jersey','#ffb02e',dict(neck='halter')),('Sjöjungfrubaddräkt','jersey','#2fb8b0',dict(neck='heart',**RB,pat='fjall',pc='#8a5fe0',gem='gles',gc='#e4fffb')),('Jordgubbsbaddräkt','jersey','#fff3f3',dict(neck='square',skirt_=.02,pat='jordgubbar',pc='#e8304f')),('Melonbaddräkt','jersey','#c9f0d0',dict(neck='heart',**RB,skirt_=.0,pat='melon',pc='#ff5a72')),('Ananasbaddräkt','jersey','#8fe0e6',dict(neck='scoop',pat='ananas',pc='#ffc93c')),('Tropisk baddräkt','jersey','#0f7f86',dict(neck='v',pat='tropic',pc='#ff8a5c')),('Ankarbaddräkt','jersey','#ffffff',dict(neck='square',leg='lag',belt=1,pat='ankare',pc='#1f3566')),('Regnbågsbaddräkt','jersey','#ffffff',dict(neck='crew',leg='lag',pat='rander3',pc='#ffffff')),('Guldbaddräkt','sequin','#d8a93a',dict(neck='halter')),('Leopardbaddräkt','jersey','#d8a55e',dict(neck='one',pat='leopard',pc='#24160d')),('Rosettbaddräkt','jersey','#ff5f98',dict(neck='straight',fx=('stornbow',))),('Kjolbaddräkt','jersey','#7a5fd0',dict(neck='v',skirt_=.05)),('Ballerinabaddräkt','jersey','#ffc2d8',dict(neck='heart',**RB,skirt_=.03,sheer=True,shc='#ffe3ee')),('Vågsurfaren','jersey','#1f86d0',dict(neck='mock',sl='long',leg='ben',fx=('drag',),pat='ombre',pc='#8ff0e0')),('UV-dräkten','jersey','#ff7f6a',dict(neck='mock',sl='elbow',leg='ben',fx=('drag',),trim='#ffe08a')),('Fjärilsbaddräkt','jersey','#e8f4ff',dict(neck='scoop',skirt_=.0,pat='fjarilar',pc='#ff7fb0')),('Simmaren','latex','#16305f',dict(neck='crew',leg='lag',fx=('rander',),trim='#ffd23f')),('Fluffig poolfest','jersey','#ffe14d',dict(neck='off',leg='lag',fx=('dubbelvolang',)))]:
    k=a[3].copy();k.pop('belt',None);B_S(a[0],a[1],a[2],**k)
Y('Badshorts',lambda d:shorts(d),'cotton','#1f86d0','bad strand sommar',m=1);Y('Tropiska badshorts',lambda d:shorts(d,.62),'cotton','#0f7f86','bad strand sommar',pat='tropic',pc='#ff8a5c',m=1);Y('Ananasshorts',lambda d:shorts(d),'cotton','#8fe0e6','bad strand sommar',pat='ananas',pc='#ffc93c',m=1);Y('Surfshorts',lambda d:shorts(d,.55,.04),'jersey','#2a2f3a','bad strand sport',pat='wide',pc='#ff5f5f',m=1);Y('Melonshorts',lambda d:shorts(d,.73,.09),'cotton','#c9f0d0','bad strand söt',pat='melon',pc='#ff5a72')
K_('Sarong',lambda d:S(d,'highlow',y1=.30,waist=.03),'chiffon','#ff8a6a','bad strand sommar',pat='tropic',pc='#ffe08a');K_('Strandkjol',lambda d:S(d,'hanky',waist=.03),'chiffon','#ffffff','bad strand boho',lac='allt',gc='#ffe3c4')
X('Badtröja',lambda d:T(d,'mock','long',ease=.0045,thick=.0055,ext=d.yh+.02,grav=1),'jersey','#24a6b8','bad strand sport',m=1);X('Badlinne',lambda d:T(d,'scoop','none',ease=.006,thick=.0065,grav=2,ext=d.yh+.03),'jersey','#ff7fa8','bad strand sport',pat='wide',pc='#ffffff')
D('Strandtunika','v','wide' if 0 else 'elbow','mini',fab='linen',col='#ffffff',tags='bad strand sommar',lac='bada',gc='#e9cfa6');D('Kaftanen','v','bell','maxi',fab='chiffon',col='#22a7b8',tags='bad strand boho lyx',pat='paisley',pc='#ffe3a0');D('Virkad strandklänning','scoop','none','midi',fab='lace',col='#fff6e6',tags='bad strand boho')
# --- baler
def BD(n,neck,sl,kind,col,fx=(),fab='satin',tags='gala saga lyx',**k):D(n,neck,sl,kind,fab=fab,col=col,fx=fx,tags=tags,**k)
for a in [('Slottsbalen','heart','none','bigball','#5aa7e8',('draperi','parlhals'),dict(sheer=False,trim='#e4f2ff',gem='liv',gc='#ffffff')),('Rosendrottningen','off','cap','bigball','#c21840',('draperi','rosmidja'),dict(trim='#e8557a',gem='liv',gc='#ffc9d6')),('Guldbalen','off','puff','ball','#ffd257',('draperi',),dict(trim='#fff0b0',gem='bada',gc='#fff6d0')),('Persikofluffet','heart','none','bigball','#ffd2bd',('draperityll','roshals'),dict(sheer=True,shc='#fff0e8',trim='#ff9a7a')),('Midsommarbalen','square','puff','ball','#fffdf6',('rosfall',),dict(sheer=True,shc='#ffffff',trim='#f0699a')),('Violinen','v','flutter','bigball','#7a4fd0',('capetyll',),dict(sheer=True,shc='#c9b0ff',gem='fall',gc='#f0e6ff')),('Isdrottningen','v','bell','bigball','#d8f0ff',('capetyll','parlhals'),dict(sheer=True,shc='#f2fbff',gem='bada',gc='#ffffff')),('Skogsdrottningen','square','juliet','ball','#2f6b45',('rosfall','guldbalte'),dict(fab='velvet',trim='#f3d9a0',tags='gala saga')),('Rosettbalen','straight','none','bigball','#ff86b4',('rosettrad','skarp'),dict(sheer=True,shc='#ffd3e3',trim='#ffffff',tags='gala saga söt')),('Svartvita balen','heart','none','bigball','#17161b',('draperi',),dict(trim='#ffffff',gem='liv',gc='#ffffff')),('Champagnerosen','v','none','ball','#eed3b0',('roskant','parlhals'),dict(st=dict(x=.09,w=.024),sheer=True,shc='#fff1dc',trim='#fbe6cf')),('Blåregnsbalen','off','flutter','bigball','#b9a4f0',('rosfall',),dict(sheer=True,shc='#e6dcff',trim='#7a5fd0')),('Vinterbalen','mock','long','ball','#a8192e',('palskant',),dict(fab='velvet',trim='#ffffff',tags='gala vinter saga')),('Snöbalen','heart','none','bigball','#eef7ff',('palskant',),dict(trim='#ffffff',pat='snoflingor',pc='#b4d8f5',tags='gala vinter saga')),('Fjärilsbalen','heart','none','bigball','#c4ecff',('capetyll',),dict(sheer=True,shc='#eefaff',pat='fjarilar',pc='#7a8cf0')),('Regnbågsbalen','heart','none',(([.82,.62,.42,.22,.03],.40),dict(amp=.014,n=16,hold=.16,steps=30,follow=.2)),'#ffffff',('skarp',),dict(pat='rander3',pc='#ffffff',trim='#ff9cc6',tags='gala saga söt')),('Rosa kakan','square','bigpuff',(([.84,.62,.36,.05],.44),dict(amp=.016,n=18,hold=.16,steps=30,follow=.2)),'#ffb0ce',('axelrosett',),dict(trim='#ffffff',tags='gala saga söt')),('Röda kronan','heart','none',(([.80,.55,.28,.04],.42),dict(amp=.015,n=17,hold=.16,steps=30,follow=.2)),'#c4122f',('parlhals',),dict(gem='liv',gc='#ffd0a0')),('Nattens drottning','v','long','bigball','#0f1030',('capetyll',),dict(sheer=True,shc='#2f3580',fab='velvet',gem='fall',gc='#ffe9a8')),('Mintbalen','boat','cap','ball','#a8ecd0',('draperityll','rosmidja'),dict(sheer=True,shc='#e4fff4',trim='#ffffff')),('Solstrålen','halter','none','bigball','#ffc83a',(),dict(sheer=True,shc='#fff0b8',gem='fall',gc='#ffffff',pat='ombre',pc='#ff8a3a')),('Körsbärsrosen','off','bigpuff','ball','#ff6f91',('roskant',),dict(trim='#ffffff',tags='gala romantisk söt')),('Pärlornas bal','boat','three','bigball','#fff4ec',('parlhals','rosettrad'),dict(sheer=True,shc='#ffffff',lac='bada',gc='#ffffff',trim='#f3d8c9')),('Sjöjungfrubalen','heart','none','mermaid','#37c0b4',('skortbak','parlhals'),dict(pat='fjall',pc='#8a5fe0',gem='gles',gc='#e4fffb')),('Eldbalen','one','none','bigball','#ff6a2a',('draperi',),dict(trim='#ffb52a',gem='liv',gc='#ffe08a')),('Orkidén','one','none','ball','#c04fd8',('rosfall','capetyll'),dict(sheer=True,shc='#f0c4ff',trim='#f7dcff')),('Silverbröllopet','square','long','bigball','#dfe5ee',('skarp','parlhals'),dict(sheer=True,fab='sequin',shc='#ffffff',tags='gala brud lyx')),('Hjärtdamen','heart','juliet','ball','#d3122f',('draperi',),dict(trim='#ffffff',pat='hearts',pc='#ffffff',tags='gala saga')),('Stjärnbalen','v','flutter','bigball','#2c3a9a',('parlhals',),dict(sheer=True,shc='#93a4ff',pat='stars',pc='#ffe08a',gem='gles',gc='#fff3c0')),('Askprinsessan','boat','puff','ball','#c9ccd6',('forklade',),dict(fab='cotton',trim='#ffffff',tags='saga retro'))]:
    n,nk,sl,kd,col,fx,k=a;BD(n,nk,sl,kd,col,fx,**k)
# --- utklädning och tema
def CO(n,neck,sl,kind,col,fx=(),fab='cotton',tags='saga',**k):D(n,neck,sl,kind,fab=fab,col=col,fx=fx,tags=tags+' lek',**k)
for a in [('Doktorsklänning','v','short','aline','#ffffff',('kors','knappar'),dict(trim='#d3122f',tags='kontor')),('Kockklänning','mock','long','aline','#ffffff',('knappar','forklade'),dict(trim='#d9dfe8',tags='kontor retro')),('Pirattjejen','off','bigpuff','hanky','#a8182c',('snorning',),dict(pat='wide',pc='#1a1a1e',trim='#f3e2c0',tags='saga rock')),('Älvprinsessan','heart','flutter','tutu','#8fd97a',('rosmidja',),dict(sheer=True,shc='#d8f7c4',trim='#ff9cc6',tags='saga söt')),('Tomteflickan','crew','long','skater','#c4122f',('palskant','guldbalte'),dict(fab='velvet',trim='#ffffff',tags='vinter söt saga')),('Pepparkaksklänning','square','puff','skater','#b5713c',('forklade','knappar'),dict(trim='#fff6ea',tags='vinter söt saga')),('Lucialinne','mock','bell','maxi','#ffffff',(),dict(tags='vinter saga romantisk',belt_=.035,trim='#c4122f')),('Folkdräkten','square','puff','midi','#23408a',('forklade','snorning'),dict(trim='#d3122f',tags='sommar retro saga')),('Hejarklack','v','none','pleat','#1f4fc0',('rander','kjolrander'),dict(fab='jersey',trim='#ffffff',tags='sport retro')),('Cirkusdirektören','v','long','skater','#c4122f',('knappar','guldbalte'),dict(fab='velvet',trim='#e8b84a',tags='party saga')),('Clownklänning','mock','puff','bubble','#ffe14d',('knappar','krage'),dict(pat='dots',pc='#f0506e',trim='#3f9fe8',tags='party söt')),('Biet','scoop','none','tutu','#ffd02a',(),dict(sheer=True,shc='#ffe98a',pat='wide',pc='#1b1a1e',st=dict(x=.09,r=.004),tags='söt saga party')),('Nyckelpigan','heart','none','tutu','#d8152f',(),dict(sheer=True,shc='#ff8a98',pat='dots',pc='#17161a',st=dict(x=.09,r=.004),tags='söt saga party')),('Jordgubben','square','puff','bubble','#e8243f',('krage',),dict(pat='dots',pc='#ffe9a0',trim='#4fa04a',tags='söt party sommar')),('Kattklänning','scoop','long','skater','#17161b',('krage',),dict(fab='velvet',trim='#ffffff',tags='söt gotisk')),('Pumpan','square','puff','bubble','#ff8a1f',('snorning',),dict(trim='#3f7a35',tags='gotisk söt party')),('Spindelprinsessan','v','bell','tutu','#1c1424',(),dict(sheer=True,shc='#6a4a90',gem='gles',gc='#d9b8ff',tags='gotisk saga party')),('Sockervaddet','heart','none','bubble','#ff9fd0',('axelrosett','roshals'),dict(sheer=False,trim='#8fdcff',tags='söt party')),('Godisklänningen','square','puff','circle','#ffffff',('stornbow',),dict(pat='godis',pc='#ff4f8f',trim='#ff4f8f',tags='söt party')),('Polkagrisen','heart','none','skater','#ffffff',('skarp',),dict(pat='polka',pc='#e0203f',trim='#e0203f',st=dict(x=.09,w=.024),tags='söt vinter')),('Ridklänning','mock','long','pleat','#2b2f4a',('knappar',),dict(fab='wool',belt_=.03,trim='#c79a48',tags='sport kontor')),('Skoluniform','crew','short','pleat','#24386b',('krage',),dict(trim='#ffffff',belt_=.025,tags='retro vardag söt')),('Skridskoprinsessan','v','long','mini','#7fc4f5',(),dict(fab='jersey',gem='fall',gc='#ffffff',tags='sport vinter')),('Tennisdrottningen','v','none','pleat','#ffffff',('kjolrander',),dict(fab='jersey',trim='#1f8a5a',tags='sport sommar'))]:
    n,nk,sl,kd,col,fx,k=a;CO(n,nk,sl,kd,col,fx,**k)
for a in [('Skidoverall','mock','long','#28b4d8',dict(y1=.07,ease=.016,flare=lambda t:.018*t**.5),'nylon','vinter sport','#ff5f98'),('Astronauten','mock','long','#ffffff',dict(y1=.07,ease=.018,flare=lambda t:.022*t**.4),'nylon','futur saga','#ff7a2a'),('Brandkvinnan','mock','long','#c9a34a',dict(y1=.06,ease=.018,flare=lambda t:.030*t**.4),'cotton','vardag','#e8f03a'),('Piloten','crew','long','#4a5a3a',dict(y1=.07,ease=.014,flare=lambda t:.018*t**.4),'cotton','vardag futur','#e07a2a'),('Superhjälten','mock','long','#1f3fc0',dict(y1=.09,ease=.004),'latex','futur sport saga','#ffcf2a'),('Superhjältinnan','v','none','#d3122f',dict(y1=.09,ease=.004),'latex','futur sport saga','#ffcf2a'),('Gymnasten','scoop','long','#7a2fd0',dict(y1=.60,ease=.0035),'sequin','sport party','#ffffff'),('Racerföraren','mock','long','#e8243f',dict(y1=.07,ease=.010,flare=lambda t:.012*t**.4),'jersey','sport futur','#ffffff')]:
    n,nk,sl,col,pk,fab,tags,tr=a
    def f(d,nk=nk,sl=sl,pk=pk,z=nk in('mock','crew')):
        I=jump(d,nk,sl,**pk);b=I.parts[0]
        if z:I.add(zipp(fr(d)-.03,d.yw+.03)(b))
        I.add(patch(b,.066,d.yb+.03,.020,.020));return I
    add('dress',n,f,'cotton' if fab=='nylon' else fab,col,tags+' lek',tr)
D2('Hängselbyxor',lambda d:(lambda I:I.add(FX['hangslen'](d,I.parts[0],I.parts[0])))(jump(d,'square','none',y1=.05,ease=.012,flare=lambda t:.03*t**.5)),'denim','#4f7ab0','vardag söt retro',trim='#4f7ab0')
# --- skor till mys, bad och lek
add('shoes','Kanintofflor',lambda d:bunny(d),'fur','#ffffff','mys söt','#ff9cc0',sheer='#2a2024');add('shoes','Rosa kanintofflor',lambda d:bunny(d),'fur','#ffb3cd','mys söt','#ffffff',sheer='#2a2024');add('shoes','Björntofflor',lambda d:bunny(d,0),'fur','#a8713f','mys söt','#3a2018',sheer='#2a2024',m=1);add('shoes','Pandatofflor',lambda d:bunny(d,0),'fur','#f7f7f7','mys söt','#17161a',sheer='#17161a',m=1)
Z('Fluffiga tofflor','fur','#ffc4d8','mys söt',kind='sandal',strap=[('over',.66,.085)],sth=lambda t:.018);Z('Teddytofflor','fur','#e6cfae','mys vinter',kind='loafer',sth=lambda t:.014,m=1);Z('Badtofflor','jersey','#1f86d0','bad strand sport',kind='sandal',strap=[('over',.66,.07)],sth=lambda t:.014,m=1);Z('Strandsandaler','satin','#ffd25a','bad strand sommar',kind='sandal',strap=[('over',.70,.03)],sth=lambda t:.010);Z('Glittriga badtofflor','sequin','#8fe0f0','bad strand y2k',kind='sandal',strap=[('over',.66,.07)],sth=lambda t:.022);Z('Gummistövlar','latex','#ffcf2a','vardag söt',kind='boot',sth=lambda t:.016,shaft=.26,sf=lambda t:.012,sole='#2a2a30');Z('Prickiga gummistövlar','latex','#d3122f','vardag söt',kind='boot',sth=lambda t:.016,shaft=.26,sf=lambda t:.012,sole='#ffffff');Z('Ridstövlar','leather','#17120f','sport kontor',kind='boot',h=.12,hk='low',shaft=.42);Z('Ballerina med tå','satin','#ffb9cf','sport söt saga',kind='ballet',toe='point',ext=.012,bowy=True);Z('Skridskokängor','leather','#ffffff','vinter sport',kind='boot',h=.22,hk='low',shaft=.19,lace=True,sole='#c9d3df')
H_('Mysstrumpor',lambda d:socks(d,.22,.005),'fur','#ffd0de','mys vinter');H_('Randiga mysstrumpor',lambda d:socks(d,.30,.004),'knit','#ffffff','mys söt',pat='rander3',pc='#ffffff');H_('Raggsockor',lambda d:socks(d,.24,.004),'knit','#e6ddcd','mys vinter',rib=.05,trim='#a8263a',m=1);H_('Nallestrumpor',lambda d:socks(d,.30,.003),'jersey','#fff1e4','mys söt',pat='nallar',pc='#c98a55');H_('Benvärmare',lambda d:(lambda I:[setattr(I,'parts',[slot(q.clip(q.V[:,1]-.10),'main') for q in I.parts]),I][1])(socks(d,.40,.008)),'knit','#ff8fb8','mys sport söt',rib=.03);H_('Jordgubbsstrumpor',lambda d:socks(d,.40,.0025),'jersey','#fff6f2','söt mys',pat='jordgubbar',pc='#e8304f')
for a in [('Jordgubbstopp','square','puff','cotton','#fff3f3','söt sommar','jordgubbar','#e8304f'),('Fjärilstopp','heart','flutter','chiffon','#e8f4ff','söt sommar romantisk','fjarilar','#ff7fb0'),('Regnbågslinne','scoop','none','jersey','#ffffff','söt sommar mys','rander3','#ffffff'),('Sjöjungfrutopp','heart','none','satin','#2fb8b0','saga strand party','fjall','#8a5fe0'),('Sjömanströja','boat','three','jersey','#ffffff','strand retro','ankare','#1f3566')]:TB(a[0],a[1],a[2],a[3],a[4],a[5],pat=a[6],pc=a[7])
for a in [('Jordgubbskjol','circle','#fff3f3','söt sommar','jordgubbar','#e8304f'),('Regnbågskjolen','pleat','#ffffff','söt sommar party','rander3','#ffffff'),('Sjöjungfrustjärt','mermaid','#2fb8b0','saga strand lek','fjall','#8a5fe0'),('Fjärilskjol','skater','#e8f4ff','söt saga','fjarilar','#ff7fb0'),('Molnkjol','circle','#a9cdf2','söt saga','moln','#ffffff'),('Godiskjol','bubble','#ffffff','söt party','godis','#ff4f8f'),('Snöflingekjol','skater','#7fb4e0','vinter söt','snoflingor','#ffffff')]:SK(a[0],a[1],'satin' if a[1]!='pleat' else 'cotton',a[2],a[3],pat=a[4],pc=a[5])
SK('Rosa tyllmoln','bigball','satin','#ff9cc6','saga gala söt',('rosfall',),shr='#ffd6e8',trim='#ffffff');SK('Kristallkjol','ball','satin','#dbe7fb','saga gala lyx',shr='#f3f8ff',gem='bada',gc='#ffffff')
J_('Doktorsrock',lambda d:coat(d,ybot=.62,flare=.05,btn=3,lap=.05,x=[pocket(.10,.86,.09,.10),pocket(-.10,.86,.09,.10)]),'cotton','#ffffff','kontor lek',m=1);J_('Piratrock',lambda d:coat(d,ybot=.50,flare=.12,btn=4,db=True,lap=.07,cl='trim'),'velvet','#1f2350','saga rock lek',trim='#d8a93a',m=1);J_('Skidjacka',lambda d:coat(d,V=0,lap=0,col=None,btn=0,ybot=d.yh-.02,ease=.040,thick=.024,x=[zipp(d.yb+.09,d.yh+.02,.02),lambda m:hood(d,m)]),'satin','#ff5f98','vinter sport',m=1);J_('Pälsbolero',lambda d:coat(d,sl='three',V=0,gap=.06,lap=0,col=None,btn=0,ybot=d.yb-.03,ease=.030,thick=.022),'fur','#ffffff','gala vinter lyx')
for c in C:
    if c and c['name']=='Prickiga gummistövlar':c.update(pat='dots',pc='#ffffff')
C[:]=[c for c in C if c]
# ================================================================== fjärde kollektionen: delade set, sport, tryck och skor
def bak(src,x,y):
    q=np.hypot(src.V[:,0]-x,src.V[:,1]-y)+src.V[:,2]*.25;m=src.V[:,2]<.03;i=np.where(m)[0][np.argmin(q[m])];return np.array([x,y,src.V[i][2]])
def tryck(m,y,w=.17,h=.17,x=0.,back=False,off=.0035,n=22):
    """rektangel som följer plagget, med bildens hörn i 0 till 1"""
    f=bak if back else front;g=np.linspace(0,1,n);P=[];uv=[]
    for v in g:
        for u in g:P.append(f(m,x+(u-.5)*w,y+(v-.5)*h));uv.append((1-u if back else u,v))
    P=np.array(P);z=P[:,2].reshape(n,n)
    for _ in range(4):
        z=np.pad(z,1,mode='edge');z=(z[1:-1,1:-1]*2+z[:-2,1:-1]+z[2:,1:-1]+z[1:-1,:-2]+z[1:-1,2:])/6
    P[:,2]=z.ravel();p,nn,W_=surf(m,P,off);i=np.arange(n-1).repeat(n-1)*n+np.tile(np.arange(n-1),n-1);F=np.vstack([np.stack([i,i+1,i+n+1],1),np.stack([i,i+n+1,i+n],1)])
    if (normals(p,F)*nn).sum()<0:F=F[:,::-1]
    return part(p,F,W_,'tryck',np.array(uv))
tk=lambda d,**k:lambda m:tryck(m,d.yb+.005,**k)
def armrand(d,m,w=.016,s1=None,o=(0,),sl='trim'):
    """rand uppe på ärmen, från axeln till ärmslutet"""
    s,r,ax=d.armpos(m.V);aw=m.A['aw'] if 'aw' in m.A else m.W[:,ARM].sum(1);M=[]
    for sg in(-1,1):
        k=(m.V[:,0]*sg>0)&(aw>.35)
        if k.sum()<20:continue
        V=m.V[k];S_=s[k];t1=min(s1 or 9,np.percentile(S_,99.5)-.02)
        for q in o:
            p=[]
            for t in np.linspace(.03,t1,20):
                j=np.abs(S_-t)<.05
                if j.sum()<3:continue
                U_=V[j];A_=ax[k][j];e=(U_-A_);e/=np.linalg.norm(e,axis=1,keepdims=True)+1e-9;p.append(U_[np.argmax(e[:,1]*.55+e[:,0]*sg*.8-np.abs(e[:,2]-q*8)*.8)])
            if len(p)<5:continue
            p=np.array(p)
            for _ in range(3):p[1:-1]=(p[:-2]+2*p[1:-1]+p[2:])/4
            M.append(ribbon(m,p,w,.002,sl,.0018))
    return M
def panel(d,m,y0=None,y1=None,w=.05,sl='trim'):
    """sidopaneler"""
    y0=(d.J['upperarm_l'][1]-.205) if y0 is None else y0;y1=m.V[:,1].min()+.012 if y1 is None else y1;M=[]
    for s in(-1,1):
        p=[]
        for y in np.linspace(y0,y1,18):
            k=(np.abs(m.V[:,1]-y)<.02)&(m.V[:,0]*s>0)&(m.W[:,ARM].sum(1)<.35);q=m.V[k];
            if len(q)<3:continue
            i=np.argmax(q[:,0]*s-np.abs(q[:,2]-.02)*.2);p.append([q[i][0],y,q[i][2]])
        p=np.array(p)
        for _ in range(6):p[1:-1]=(p[:-2]+2*p[1:-1]+p[2:])/4
        M.append(ribbon(m,p,w,.002,sl,.0015))
    return M
IX=lambda n:[i for i,c in enumerate(C) if c and c['name']==n][0]
def rad(cat,name,fn,fab,col,tags,trim=None,**k):
    add(cat,name,fn,fab,col,tags,trim,**{q:v for q,v in k.items() if q not in('set','pr','geo')});c=C.pop();c.update({q:v for q,v in k.items() if q in('set','pr','geo')});return c
def ny(cat,name,fn,fab,col,tags,trim=None,**k):C.append(rad(cat,name,fn,fab,col,tags,trim,**k))
def sam(src,name,col,trim=None,tags=None,**k):
    """samma snitt, ny färg och nytt tryck"""
    clone(src,name,tags=tags,**k);c=C[-1];s=C[IX(src)];c['geo']=s.get('geo',IX(src));c.pop('set',None) if 'set' not in k else 0
    if col:c['col']=col
    c['trim']=trim or (s['trim'] if not col else col)
# ---- delar upp allt som satt ihop: överdelen tar den gamla platsen, byxorna läggs till sist
def dela(gammal,a,b):
    i=IX(gammal);a['set']=b['name'];b['set']=a['name'];C[i]=a;C.append(b)
sorter={}
def form_(nyckel,c):
    """plagg med samma snitt delar fil"""
    if nyckel in sorter:c['geo']=sorter[nyckel]
    return c
def pjtopp(d,nk,sl,skjorta):
    return T(d,'crew' if skjorta else nk,sl,ease=.022,thick=.012,ext=d.yh-.03,grav=4,x=pjk(d) if skjorta else [])
def pjbyx(d,y1):return P_(d,y1=y1,ease=.013,flare=lambda t:.028*t**.5,steps=60,waist=.034,x=[lambda p:bow(p,0,d.yw-.018,.024,tails=.09)])
for c0 in [c for c in C if c['cat']=='dress' and c['name'].endswith('pyjamas')]:
    n=c0['name'];i=IX(n)
    long={'Jordgubbspyjamas':('crew','short',.71),'Godispyjamas':('crew','short',.71),'Prickpyjamas':('crew','elbow',.33),'Fjärilspyjamas':('crew','short',.33),'Hjärtpyjamas':('v','long',.06)}.get(n)
    skj=n in('Sidenpyjamas','Svart sidenpyjamas','Rosa sidenpyjamas','Randig pyjamas','Rutig pyjamas','Månskenspyjamas','Körsbärspyjamas','Smaragdpyjamas')
    nk,sl,y1=long or (('crew','short',.71) if n in('Rosa sidenpyjamas','Körsbärspyjamas') else ('crew','three',.06) if n=='Smaragdpyjamas' else ('crew','long',.06))
    q=dict(pat=c0['pat'],pc=c0['pc'],rib=c0['rib'],m=1);t=c0['tags']
    A=rad('top',n+' tröja' if not skj else n+' skjorta',lambda d,nk=nk,sl=sl,skj=skj:pjtopp(d,nk,sl,skj),c0['fab'],c0['col'],t,c0['trim'],**q);B2=rad('pants',n+' byxor',lambda d,y1=y1:pjbyx(d,y1),c0['fab'],c0['col'],t,c0['trim'],**q)
    ka,kb=('pt',nk,sl,skj),('pb',y1);form_(ka,A);form_(kb,B2);sorter.setdefault(ka,i);sorter.setdefault(kb,len(C));dela(n,A,B2)
def ontopp(d,mage=True):
    x=[lambda m:hood(d,m),lambda m:ribbon(m,np.array([front(m,0,y) for y in np.linspace(fr(d)-.05,d.yh+.02,26)]),.014,.002,'trim',.010)]+([lambda m:patch(m,0,d.yw-.045,.082,.075,lyft=.012)] if mage else [])
    I=T(d,'crew','long',ease=.026,thick=.016,armease=.022,ext=d.yh-.03,x=x);I.x['arm']=.09;return I
def onbyx(d):
    I=P_(d,waist=.040,**JOG['vanlig']);V=I.parts[0].V;q=V[(np.abs(V[:,0])<.03)&(np.abs(V[:,1]-d.yh)<.03)];g=trimesh.creation.icosphere(3,.036);I.add(part(g.vertices+[0,d.yh-.015,q[:,2].min()-.018],g.faces,np.repeat(onehot(('pelvis',1))[None],len(g.vertices),0),'trim'));return I
for c0 in [c for c in C if c['cat']=='dress' and c['name'].endswith('onesie')]:
    n=c0['name'];i=IX(n);r=n[:-6];q=dict(pat=c0['pat'],pc=c0['pc'],m=1);A=rad('top',r+'tröja mys',lambda d:ontopp(d),c0['fab'],c0['col'],c0['tags'],c0['trim'],**q);B2=rad('pants',r+'byxor mys',lambda d:onbyx(d),c0['fab'],c0['col'],c0['tags'],c0['trim'],**q)
    form_('ot',A);form_('ob',B2);sorter.setdefault('ot',i);sorter.setdefault('ob',len(C));dela(n,A,B2)
def overtopp(d):return T(d,'mock','long',ease=.013,thick=.009,ext=d.yh+.015,x=[zipp(fr(d)-.03,d.yh+.03),lambda m:patch(m,.066,d.yb+.03,.020,.020),lambda m:armrand(d,m,.018)])
def overbyx(d):
    I=P_(d,y1=.07,ease=.013,flare=lambda t:.022*t**.45);I.add(side(d,I.parts[0],.020));return I
for n,a,b,m in [('Skidoverall','Skiddräkt jacka','Skiddräkt byxor',1),('Astronauten','Astronauttröja','Astronautbyxor',1),('Brandkvinnan','Brandjacka','Brandbyxor',1),('Piloten','Pilottröja','Pilotbyxor',1),('Racerföraren','Racertröja','Racerbyxor',1)]:
    c0=C[IX(n)];i=IX(n);t=c0['tags']+{'Skidoverall':' idrott skidor','Racerföraren':' idrott racing'}.get(n,'')
    A=rad('top',a,lambda d:overtopp(d),c0['fab'],c0['col'],t,c0['trim'],m=m);B2=rad('pants',b,lambda d:overbyx(d),c0['fab'],c0['col'],t,c0['trim'],m=m);form_('vt',A);form_('vb',B2);sorter.setdefault('vt',i);sorter.setdefault('vb',len(C));dela(n,A,B2)
tl=lambda d,**k:P_(d,y1=.085,ease=.004,steps=30,grav=1,**k)
for n,a,b,ft,fb in [('Superhjälten','Superhjältetröja','Superhjältetights',lambda d:B(d,neck='mock',sl='long',ybot=d.yw-.05,x=[tk(d,w=.15,h=.15)]),'Latexbyxor'),('Superhjältinnan','Superhjältelinne','Röda hjältetights',lambda d:B(d,neck='scoop',sl='none',ybot=d.yw-.05,x=[tk(d,w=.13,h=.13)]),'Latexbyxor'),('Gymnasten','Gymnasttröja','Gymnastshorts',lambda d:B(d,neck='scoop',sl='long',ybot=d.yw-.05),'Cykelbyxor'),
 ('Vid jumpsuit','Elegant v-topp','Elegant vida byxor',lambda d:B(d,neck='v',sl='none',ybot=d.yw-.05),'Vida kostymbyxor'),('Discojumpsuit','Discotopp med vid ärm','Discobyxor',lambda d:B(d,neck='deepv',sl='bell',ybot=d.yw-.05),'Paljettbyxor'),('Rymddräkten','Rymdtopp','Rymdtights',None,'Latexbyxor'),('Utility-jumpsuit','Arbetsskjorta','Arbetsbyxor',lambda d:T(d,'crew','elbow',ease=.014,x=[placket(fr(d)-.045,d.yh+.04),butt(fr(d)-.06,d.yh+.06,6),lambda m:collar(d,m,'shirt'),pocket(.075,d.yb,.085,.09),pocket(-.075,d.yb,.085,.09)]),'Cargobyxor')]:
    c0=C[IX(n)];t=c0['tags']+(' idrott gympa' if n=='Gymnasten' else '');A=rad('top',a,ft or c0['fn'],c0['fab'],c0['col'],t,c0['trim'],**({'pr':'blixt' if n=='Superhjälten' else 'stjarna'} if 'hjäl' in n.lower() else {}));B2=rad('pants',b,None,c0['fab'],c0['col'],t,c0['trim'],geo=IX(fb))
    if ft is None:A['geo']=IX('Superhjälten') if 0 else IX('Superhjältetröja');A['pr']='raket'
    dela(n,A,B2)
# ---- tröjor med plats för tryck: de gamla får en egen ruta på magen, från början tom
for n,w,dy in [('T-shirt',.20,.03),('Oversize t-shirt',.24,.02),('Babytee',.165,.035),('Långärmad tröja',.20,.03),('Ribbat linne',.165,.0),('Croppad hoodie',.20,.005),('Collegetröja',.23,.02),('Sporttopp',.14,.005)]:
    c=C[IX(n)];c['fn']=(lambda d,f=c['fn'],w=w,dy=dy:(lambda I:I.add(tryck(I.parts[0],d.yb+.005+dy,w,w)))(f(d)))
HV,SV=dict(tags='vardag y2k söt'),dict(tags='vardag y2k rock')
for a in [('T-shirt','T-shirt enhörning','#ffe3f0','enhorning','söt vardag saga'),('T-shirt','T-shirt kattunge','#ffffff','katt','söt vardag'),('T-shirt','T-shirt dino','#bfe8b0','dino','söt vardag'),('T-shirt','T-shirt panda','#a9d8f0','panda','söt vardag'),('T-shirt','T-shirt raket','#1f2a5c','raket','futur vardag'),('T-shirt','T-shirt smiley','#17161a','smiley','y2k vardag rock'),('T-shirt','T-shirt jordgubbe','#fff6f0','jordgubbe','söt sommar'),('T-shirt','T-shirt regnbåge','#ffffff','regnbage','söt sommar'),('T-shirt','T-shirt blixt','#ffd23f','blixt','rock y2k'),('T-shirt','T-shirt haj','#7fd0e8','haj','vardag strand'),('T-shirt','T-shirt gitarr','#17161a','gitarr','rock vardag'),
 ('Oversize t-shirt','Oversize solros','#fff1d0','solros','boho sommar vardag'),('Oversize t-shirt','Oversize berg','#5a7a6a','berg','vardag boho'),('Oversize t-shirt','Oversize våg','#f4efe4','vag','strand sommar'),('Oversize t-shirt','Oversize spöke','#5b2a83','spoke','söt gotisk'),('Babytee','Babytee krona','#ff8fc0','krona','y2k söt'),('Babytee','Babytee hjärta','#ffffff','hjarta','y2k söt romantisk'),('Babytee','Babytee fjäril','#d9c4ff','fjaril','y2k söt'),('Babytee','Babytee körsbär','#fff0f3','korsbar','y2k retro'),
 ('Långärmad tröja','Långärmad räv','#e8dcc4','rav','vinter söt vardag'),('Långärmad tröja','Långärmad måne','#26305e','mane','mys vardag'),('Croppad hoodie','Hoodie stjärna','#ff9cc6','stjarna','y2k söt'),('Croppad hoodie','Hoodie enhörning','#c4e4ff','enhorning','söt y2k'),('Croppad hoodie','Hoodie haj','#3a4a6a','haj','y2k rock'),('Collegetröja','College kanin','#ffd9e4','kanin','söt mys'),('Collegetröja','College igelkott','#cfe0d2','igelkott','söt mys'),('Collegetröja','College TEAM','#1f3566','team','sport retro'),('Ribbat linne','Linne sol','#ffb27a','sol','sommar strand'),('Ribbat linne','Linne glass','#d8f5ee','glass','sommar söt')]:
    sam(a[0],a[1],a[2],{'Collegetröja':'#ffffff'}.get(a[0]),a[4],pr=a[3],pat=None)
# ---- sport
SP=lambda s,*x:'idrott sport '+s+(' '+' '.join(x) if x else '')
def lagtroja(d,sl='elbow',nk='v',ease=.020,ext=None):return T(d,nk,sl,ease=ease,thick=.011,ext=d.yh-.04 if ext is None else ext,x=[lambda m:tryck(m,d.yb+.02,.20,.20),lambda m:tryck(m,d.yb+.03,.22,.22,back=True)]+([lambda m:armrand(d,m,.018)] if sl!='none' else [lambda m:panel(d,m)]))
def lagshorts(d,y1=.70,fl=.08,ease=.012):
    I=P_(d,y1=y1,ease=ease,flare=lambda t:fl*t**.5,steps=50);I.add(side(d,I.parts[0],.018));return I
ny('top','Fotbollströja 10',lambda d:lagtroja(d),'jersey','#ffd23f',SP('fotboll'),'#1746a2',pr='nr10',rib=.02,m=1)
for a in [('Fotbollströja 7','#d3122f','#ffffff','nr7',None,None),('Fotbollströja randig','#ffffff','#17161a','nr9','vwide','#17161a'),('Fotbollströja rosa','#ff7fb0','#ffffff','nr11',None,None),('Målvaktströja','#39c26a','#17161a','nr1',None,None),('Fotbollströja himmelsblå','#8fd0f5','#ffffff','nr8','vwide','#ffffff'),('Handbollströja','#1f8f6a','#ffe14d','nr5',None,None),('Innebandytröja','#7a2fd0','#ffffff','nr22',None,None)]:sam('Fotbollströja 10',a[0],a[1],a[2],SP('fotboll' if 'boll' in a[0] and 'Hand' not in a[0] or 'Mål' in a[0] else 'bollsport'),pr=a[3],pat=a[4],pc=a[5])
ny('pants','Fotbollsshorts vita',lambda d:lagshorts(d),'jersey','#ffffff',SP('fotboll'),'#1746a2',m=1)
for a in [('Fotbollsshorts blå','#1746a2','#ffd23f','fotboll'),('Fotbollsshorts röda','#d3122f','#ffffff','fotboll'),('Fotbollsshorts svarta','#17161a','#ffffff','fotboll'),('Fotbollsshorts rosa','#ff7fb0','#ffffff','fotboll'),('Löparshorts neon','#d4ff3a','#17161a','lopning'),('Handbollsshorts','#1f8f6a','#ffe14d','bollsport')]:sam('Fotbollsshorts vita',a[0],a[1],a[2],SP(a[3]))
ny('top','Basketlinne 23',lambda d:lagtroja(d,'none','scoop',.022,d.yh-.03),'jersey','#f27a2a',SP('basket'),'#ffffff',pr='nr23',rib=.014,m=1)
for a in [('Basketlinne lila','#5b2fa8','#ffd23f','nr3','basket'),('Basketlinne rött','#c8102e','#ffffff','nr23','basket'),('Basketlinne svart','#17161a','#ff5fa2','nr33','basket'),('Löparlinne med nummerlapp','#d4ff3a','#ff4f81','lapp','lopning'),('Löparlinne blått','#2f8fe0','#ffffff','lapp','lopning'),('Volleybollinne','#ffffff','#e8243f','nr4','bollsport')]:sam('Basketlinne 23',a[0],a[1],a[2],SP(a[4]),pr=a[3])
ny('pants','Basketshorts',lambda d:lagshorts(d,.55,.07,.018),'satin','#f27a2a',SP('basket'),'#ffffff',m=1)
for a in [('Basketshorts lila','#5b2fa8','#ffd23f','basket'),('Basketshorts röda','#c8102e','#ffffff','basket'),('Basketshorts svarta','#17161a','#ff5fa2','basket'),('Boxningsshorts röda','#d3122f','#ffd23f','boxning'),('Boxningsshorts guld','#d8a93a','#17161a','boxning')]:sam('Basketshorts',a[0],a[1],a[2],SP(a[3]))
ny('top','Hockeytröja',lambda d:T(d,'v','long',ease=.034,thick=.017,armease=.026,ext=d.yh-.08,x=[tk(d,w=.21,h=.21),lambda m:tryck(m,d.yb+.03,.25,.25,back=True),lambda m:cord(d,m)]),'jersey','#ffd23f',SP('hockey','vinter'),'#1746a2',pr='nr13',pat='wide',pc='#1746a2',rib=.03,m=1)
for a in [('Hockeytröja röd','#c8102e','#ffffff','nr99','wide','#ffffff'),('Hockeytröja isblå','#bfe6fa','#1f3566','pingvin',None,None),('Hockeytröja svart','#17161a','#ff5fa2','stjarna',None,None),('Amerikansk fotbollströja','#7a1528','#ffd23f','nr12',None,None)]:sam('Hockeytröja',a[0],a[1],a[2],SP('hockey' if 'Hock' in a[0] else 'bollsport'),pr=a[3],pat=a[4],pc=a[5])
ny('pants','Hockeybyxor',lambda d:lagshorts(d,.56,.055,.034),'cotton','#1f3566',SP('hockey','vinter'),'#ffd23f',m=1);sam('Hockeybyxor','Hockeybyxor svarta','#17161a','#ff5fa2',SP('hockey','vinter'))
# gym, yoga, löpning
ny('top','Gymtopp',lambda d:B(d,neck='scoop',sl='none',ybot=d.yw+.085,inn=.03,x=[lambda m:panel(d,m,w=.045),lambda m:ribbon(m,hoop(d,m,d.yw+.100),.026,.0015,'trim',.002,closed=True)]),'jersey','#ff4f81',SP('gym'),'#17161a')
for a in [('Gymtopp svart','#17161a','#d4ff3a',None,None),('Gymtopp lila','#a98cf0','#ffffff',None,None),('Gymtopp havsgrön','#2fb8a8','#ffe14d',None,None),('Yogatopp marmor','#ffe3ec','#e8a8bb','marble','#c98ab0'),('Gymtopp leopard','#d3a262','#17161a','leopard','#24170d')]:sam('Gymtopp',a[0],a[1],a[2],SP('gym'),pat=a[3],pc=a[4])
ny('pants','Gymtights',lambda d:(lambda I:I.add(side(d,I.parts[0],.030)))(P_(d,y1=.09,ease=.0035,steps=20,grav=0,waist=.060)),'jersey','#ff4f81',SP('gym'),'#17161a',m=1)
for a in [('Gymtights svarta','#17161a','#d4ff3a',None,None,'gym'),('Gymtights lila','#a98cf0','#ffffff',None,None,'gym'),('Gymtights havsgröna','#2fb8a8','#ffe14d',None,None,'gym'),('Yogatights marmor','#ffe3ec','#e8a8bb','marble','#c98ab0','gym'),('Gymtights leopard','#d3a262','#17161a','leopard','#24170d','gym'),('Löpartights','#1f2a5c','#ff7a2a',None,None,'lopning'),('Längdskidtights','#e8f4ff','#d3122f',None,None,'skidor')]:sam('Gymtights',a[0],a[1],a[2],SP(a[5]),pat=a[3],pc=a[4])
sam('Ribbat linne','Gymlinne GYM','#8c8f98',None,SP('gym'),pr='gym');sam('Långärmad tröja','Löpartröja','#ff7a2a',None,SP('lopning'),pr='blixt');sam('Croppad hoodie','Gymhoodie','#17161a',None,SP('gym','y2k'),pr='gym');sam('Oversize t-shirt','Dansarens t-shirt','#ff9cc6',None,SP('dans'),pr='dans');sam('Collegetröja','Collegejacka HEJA','#d3122f','#ffffff',SP('cheer','retro'),pr='heja')
# tennis, golf, baseball, cykel, volleyboll
ny('top','Tennislinne',lambda d:T(d,'v','none',ease=.008,thick=.008,ext=d.yh+.02,x=[lambda m:panel(d,m,w=.035)]),'jersey','#ffffff',SP('tennis','sommar'),'#1f8f6a',rib=.016,m=1);sam('Tennislinne','Tennislinne rosa','#ffc3d6','#d6157d',SP('tennis','sommar'));sam('Pikétröja','Tennispiké','#ffffff','#1f3566',SP('tennis','sommar'));sam('Pikétröja','Golfpiké','#f7c948','#ffffff',SP('golf','sommar'));sam('Pikétröja','Golfpiké rosa','#ff9cc0','#ffffff',SP('golf','sommar'),pat='stripes',pc='#ffffff')
sam('Tenniskjol','Tenniskjol marin','#1f3566',None,SP('tennis','sommar'));sam('Tenniskjol','Golfkjol rutig','#f7f3ea',None,SP('golf','sommar'),pat='gingham',pc='#3f8f5a');sam('Rosa plisserad','Hejarkjol röd','#d3122f',None,SP('cheer'),pat='vwide',pc='#ffffff');sam('Rosa plisserad','Hejarkjol blå','#1f4fc0',None,SP('cheer'),pat='vwide',pc='#ffd23f')
ny('top','Hejartopp',lambda d:B(d,neck='v',sl='none',ybot=d.yw+.03,x=[lambda m:tryck(m,d.yb-.005,.15,.15),lambda m:ribbon(m,hoop(d,m,d.yw+.048),.022,.0015,'trim',.002,closed=True)]),'jersey','#d3122f',SP('cheer'),'#ffffff',pr='heja');sam('Hejartopp','Hejartopp blå','#1f4fc0','#ffd23f',SP('cheer'),pr='stjarna')
sam('Pikétröja','Baseballtröja','#ffffff','#c8102e',SP('baseball','retro'),pat='vstripes',pc='#1f3566');ny('pants','Baseballbyxor',lambda d:(lambda I:I.add(side(d,I.parts[0],.012)))(P_(d,y1=.36,ease=.010,flare=lambda t:.016*np.sin(np.pi*min(t,1)),waist=.036)),'cotton','#ffffff',SP('baseball','retro'),'#c8102e',m=1);sam('Baseballbyxor','Ridbyxor vita','#fffaf0','#fffaf0',SP('ridning'));sam('Baseballbyxor','Golfbyxor','#d9c7a5','#d9c7a5',SP('golf'))
ny('top','Cykeltröja',lambda d:T(d,'mock','elbow',ease=.006,thick=.0065,ext=d.yh-.01,grav=1,x=[zipp(fr(d)-.03,d.yh+.01),lambda m:panel(d,m,w=.05),lambda m:armrand(d,m,.022)]),'jersey','#ffd23f',SP('cykel'),'#17161a',m=1)
for a in [('Cykeltröja prickig','#ffffff','#d3122f','dots','#d3122f','cykel'),('Cykeltröja rosa','#ff7fb0','#ffffff',None,None,'cykel'),('Längdskidtröja','#e8f4ff','#d3122f',None,None,'skidor'),('Speedwaytröja','#1f8f6a','#ffd23f',None,None,'racing')]:sam('Cykeltröja',a[0],a[1],a[2],SP(a[5]),pat=a[3],pc=a[4])
sam('Cykelbyxor','Cykelbyxor med linje','#17161a',None,SP('cykel'));sam('Cykelbyxor','Gymnastikshorts rosa','#ff5fa2',None,SP('gympa'))
# racing
ny('jacket','Racingjacka',lambda d:coat(d,V=0,lap=0,col=None,btn=0,ybot=d.yw-.05,ease=.028,x=[zipp(d.yb+.09,d.yw-.02,.02),lambda m:tryck(m,d.yb+.03,.24,.24,back=True),lambda m:armrand(d,m,.026)]),'leather','#d3122f',SP('racing','rock'),'#ffffff',pr='flagga',rib=.04,m=1)
for a in [('Racingjacka svart','#17161a','#ffd23f','blixt','racing'),('Racingjacka blå','#1f6fe0','#ffffff','flagga','racing'),('Racingjacka rosa','#ff5fa2','#ffffff','nr7','racing')]:sam('Racingjacka',a[0],a[1],a[2],SP(a[4],'rock'),pr=a[3])
ny('pants','Racingbyxor',lambda d:(lambda I:I.add(side(d,I.parts[0],.034),patch(I.parts[0],d.J['calf_l'][0],d.J['calf_l'][1]+.03,.034,.05),patch(I.parts[0],-d.J['calf_l'][0],d.J['calf_l'][1]+.03,.034,.05)))(P_(d,y1=.075,ease=.008,flare=lambda t:.010*t,steps=40)),'leather','#d3122f',SP('racing','rock'),'#ffffff',m=1)
for a in [('Racingbyxor svarta','#17161a','#ffd23f'),('Racingbyxor blå','#1f6fe0','#ffffff'),('Racingbyxor rosa','#ff5fa2','#ffffff')]:sam('Racingbyxor',a[0],a[1],a[2],SP('racing','rock'))
# skidor och snowboard
def skidbyx(d):
    I=P_(d,y1=.055,ease=.020,flare=lambda t:.040*t**.45,steps=60,waist=.05);p=I.parts[0];I.add(side(d,p,.022));I.add(pocket(.10,.66,.085,.10)(p),pocket(-.10,.66,.085,.10)(p));return I
ny('pants','Skidbyxor',lambda d:skidbyx(d),'cotton','#ff5f98',SP('skidor','vinter'),'#ffffff',m=1)
for a in [('Skidbyxor svarta','#17161a','#3fc6ff',None,None),('Skidbyxor turkosa','#28b4d8','#ffe14d',None,None),('Skidbyxor vita','#f7f9fc','#c9d3df',None,None),('Snowboardbyxor camo','#7d8a5a','#17161a','camo','#3f4a2a'),('Snowboardbyxor gula','#ffcf2a','#17161a',None,None)]:sam('Skidbyxor',a[0],a[1],a[2],SP('skidor','vinter'),pat=a[3],pc=a[4])
for a in [('Skidjacka turkos','#28b4d8','#ffe14d',None,None),('Skidjacka vit','#f7f9fc','#c9d3df',None,None),('Skidjacka gul','#ffcf2a','#17161a',None,None),('Snowboardjacka galax','#2a1f6e','#ffffff','galaxy','#e052c6'),('Skidjacka snöflingor','#1f4f9a','#ffffff','snoflingor','#ffffff')]:sam('Skidjacka',a[0],a[1],a[2],SP('skidor','vinter'),pat=a[3],pc=a[4])
def dunjacka(d,sl='long',yb=None):
    ys=lambda m:[y for y in np.arange((d.yh+.03 if yb is None else yb+.05),fr(d)-.07,.062)];I=coat(d,sl=sl,V=0,lap=0,col=None,btn=0,ybot=d.yh-.01 if yb is None else yb,ease=.044,thick=.028,x=[zipp(d.yb+.09,d.yh+.02,.02)]);m=I.parts[0];V=m.V;t=np.abs(np.sin((V[:,1]-d.yh)/.062*np.pi));aw=m.A['aw'];s,_,_=d.armpos(V);t=np.where(aw>.5,np.abs(np.sin(s*5.2*np.pi/1.0)),t);N=normals(V,m.F);m.V=V+N*(.013*t**.6-.004)[:,None]*(1-m.A.get('fix',0*t))[:,None];return I
ny('jacket','Dunjacka',lambda d:dunjacka(d),'satin','#d3122f',SP('skidor','vinter','vardag'),m=1)
for a in [('Dunjacka rosa','#ff9cc6'),('Dunjacka svart','#17161a'),('Dunjacka silver','#c9d3df'),('Dunjacka mint','#a8e6cf')]:sam('Dunjacka',a[0],a[1],None,SP('skidor','vinter','vardag','y2k'))
# simning och vattensport
ny('top','Våtdräkt överdel',lambda d:T(d,'mock','long',ease=.005,thick=.006,ext=d.yh+.02,grav=1,x=[zipp(fr(d)-.03,d.yb-.02),lambda m:panel(d,m,w=.06),lambda m:armrand(d,m,.028)]),'latex','#17161a',SP('simning','bad','strand'),'#28b4d8',m=1);ny('pants','Våtdräkt byxor',lambda d:(lambda I:I.add(side(d,I.parts[0],.040)))(P_(d,y1=.10,ease=.004,steps=20,grav=0)),'latex','#17161a',SP('simning','bad','strand'),'#28b4d8',m=1)
sam('Våtdräkt överdel','Våtdräkt rosa överdel','#1f2a5c','#ff5fa2',SP('simning','bad','strand'));sam('Våtdräkt byxor','Våtdräkt rosa byxor','#1f2a5c','#ff5fa2',SP('simning','bad','strand'))
ny('pants','Simbyxor lång',lambda d:(lambda I:I.add(side(d,I.parts[0],.030)))(P_(d,y1=.56,ease=.003,steps=20,grav=0,waist=.03)),'latex','#1f2a5c',SP('simning','bad'),'#3fc6ff',m=1);sam('Simbyxor lång','Simbyxor röda','#c8102e','#ffffff',SP('simning','bad'))
ny('dress','Tävlingsbaddräkt',lambda d:swim(d,'scoop','none','hog',inn=.035,x=[lambda m:panel(d,m,y1=d.yc+.02,w=.05)]),'latex','#1746a2',SP('simning','bad'),'#ffd23f');sam('Tävlingsbaddräkt','Tävlingsbaddräkt röd','#c8102e','#ffffff',SP('simning','bad'));sam('Tävlingsbaddräkt','Tävlingsbaddräkt svart','#17161a','#d4ff3a',SP('simning','bad'))
# gymnastik, dans, konståkning
ny('dress','Gymnastikdräkt',lambda d:swim(d,'scoop','long','hog',inn=.0),'sequin','#e8367f',SP('gympa','party'),'#ffffff',gem='gles',gc='#ffffff');sam('Gymnastikdräkt','Gymnastikdräkt blå','#1f4fc0','#ffffff',SP('gympa','party'));sam('Gymnastikdräkt','Gymnastikdräkt regnbåge','#ff9cc6','#ffffff',SP('gympa','party'),fab='jersey',pat='rander3',pc='#ffffff')
ny('dress','Balettdräkt',lambda d:swim(d,'scoop','cap','bas'),'jersey','#ffc3d6',SP('dans','söt'));sam('Balettdräkt','Balettdräkt svart','#17161a',None,SP('dans'))
D('Konståkningsklänning','deepv','long','mini',fab='velvet',col='#5b2fa8',tags=SP('skridskor','vinter','party'),gem='fall',gc='#ffffff');sam('Konståkningsklänning','Konståkningsklänning isblå','#a9dcf5',None,SP('skridskor','vinter','party'));sam('Konståkningsklänning','Konståkningsklänning röd','#c8102e',None,SP('skridskor','vinter','party'))
# kampsport, boxning, ridning
ny('jacket','Judojacka',lambda d:coat(d,sl='three',V=.20,ybot=d.yh-.10,flare=.05,ease=.032,thick=.020,btn=0,col=None,lap=.040,belted=True),'cotton','#ffffff',SP('kampsport'),m=1);sam('Judojacka','Judojacka blå','#1f4fa8',None,SP('kampsport'));sam('Judojacka','Karatejacka svart','#17161a',None,SP('kampsport'))
ny('pants','Judobyxor',lambda d:P_(d,y1=.13,ease=.016,flare=lambda t:.045*t**.5,steps=60,x=[lambda p:bow(p,0,d.yw-.018,.024,tails=.10,slot='main')]),'cotton','#ffffff',SP('kampsport'),m=1);sam('Judobyxor','Judobyxor blå','#1f4fa8',None,SP('kampsport'));sam('Judobyxor','Karatebyxor svarta','#17161a',None,SP('kampsport'))
sam('Sidenmorgonrock','Boxningsrock','#d3122f','#ffd23f',SP('boxning'));sam('Sidenmorgonrock','Boxningsrock svart','#17161a','#d8a93a',SP('boxning'))
ny('jacket','Ridkavaj',lambda d:coat(d,V=.13,ybot=d.yh-.08,flare=.10,btn=3,lap=.045,cl='trim'),'wool','#1f2a4a',SP('ridning','kontor'),'#7a1528',m=1);sam('Ridkavaj','Ridkavaj röd','#b3202f','#17161a',SP('ridning','kontor'))
# ---- skor: nya snitt
def under(d,I,f,h):
    """delar under sulan, skon står h högre"""
    st=I.x['lift']
    for s in 'lr':
        i=foot(d,s,'round',ext=0).info;z0,z1=i['z0'],i['z1'];cx=float(np.mean(i['cx'][8:22]))
        for (g,sl) in f(z0,z1,-st):I.add(part(g.vertices+[cx,0,0],g.faces,np.repeat(onehot(('foot_'+s,1))[None],len(g.vertices),0),sl))
    I.x['lift']=round(st+h,4);return I
bx=lambda w,h,l,y,z:(lambda g:(g.apply_translation([0,y,z]),g)[1])(trimesh.creation.box((w,h,l)))
def cyl(r,h,x,y,z,ax='x',n=24):
    g=trimesh.creation.cylinder(r,h,sections=n)
    if ax=='x':g.apply_transform(trimesh.transformations.rotation_matrix(np.pi/2,[0,1,0]))
    if ax=='y':g.apply_transform(trimesh.transformations.rotation_matrix(np.pi/2,[1,0,0]))
    g.apply_translation([x,y,z]);return g
def skrid(z0,z1,y):
    n=26;t=np.linspace(-.02,z1-z0+.015,n);b=[];
    up=np.clip(1-(t[-1]-t)/.035,0,1)**2*.018;V=[];F=[]
    for sx in(-.0016,.0016):
        for j,q in enumerate(t):V+=[[sx,y-.022,z0+q],[sx,y-.040+up[j],z0+q]]
    V=np.array(V);m=2*n
    for j in range(n-1):
        a=2*j;F+=[[a,a+1,a+3],[a,a+3,a+2],[m+a,m+a+3,m+a+1],[m+a,m+a+2,m+a+3],[a+1,m+a+1,m+a+3],[a+1,m+a+3,a+3],[a,a+2,m+a+2],[a,m+a+2,m+a]]
    F+=[[0,m,m+1],[0,m+1,1],[m-2,m-1,2*m-1],[m-2,2*m-1,2*m-2]];g=trimesh.Trimesh(V,np.array(F),process=False);return [(g,'metal'),(bx(.020,.024,.040,y-.012,z0+.035),'metal'),(bx(.022,.024,.050,y-.012,z1-.080),'metal')]
hjul=lambda z0,z1,y:[(bx(.034,.010,z1-z0-.05,y-.004,(z0+z1)/2),'metal')]+[(cyl(.022,.020,q*.026,y-.028,z),'trim') for q in(-1,1) for z in(z0+.045,z1-.065)]
inline=lambda z0,z1,y:[(bx(.016,.020,z1-z0-.04,y-.009,(z0+z1)/2),'sole')]+[(cyl(.022,.016,0,y-.028,z),'trim') for z in np.linspace(z0+.022,z1-.030,4)]
dobb=lambda z0,z1,y:[(cyl(.0055,.011,q*.020,y-.005,z,'y',10),'trim') for q in(-1,1) for z in(z0+.03,z0+.055,z1-.095,z1-.065,z1-.035)]
def fena(d):
    I=shoes(d,kind='loafer',sth=lambda t:.010,strap=[('over',.40,.03)])
    for s in 'lr':
        i=foot(d,s).info;z0,z1=i['z0'],i['z1'];cx=float(np.mean(i['cx'][14:24]));sg=1 if cx>0 else -1;n,k=14,11;V=[];zb=d.J['ball_'+s][2]
        for a in range(n):
            t=a/(n-1);z=zb+.005+t*(z1-zb+.17);w=.040+.050*t**.8
            for b in range(k):u=b/(k-1)*2-1;V.append([cx+u*w+sg*.012*t,.010+.030*(1-t)**2*(1-u*u)+.004*np.cos(u*np.pi*3),z-.018*abs(u)**2*t+.012*np.cos(u*np.pi*2)*t])
        V=np.array(V);j=np.arange(n-1).repeat(k-1)*k+np.tile(np.arange(k-1),n-1);F=np.vstack([np.stack([j,j+k,j+k+1],1),np.stack([j,j+k+1,j+1],1)])
        if normals(V,F)[:,1].mean()<0:F=F[:,::-1]
        U_=np.vstack([V,V-[0,.005,0]]);F=np.vstack([F,F[:,::-1]+len(V)]);I.add(part(U_,F,np.repeat(onehot(('ball_'+s,1))[None],len(U_),0),'main'))
    return I
def SK_(n,fn,fab,col,tags,trim=None,sole=None,m=0,**k):ny('shoes',n,fn,fab,col,tags,trim,sheer=sole,m=m,**k)
SN=dict(kind='sneaker',lace=True,grow=.006)
SK_('Fotbollsskor',lambda d:under(d,shoes(d,**SN,sth=lambda t:.010),dobb,.010),'patent','#d4ff3a',SP('fotboll'),'#17161a','#17161a',1);SK_('Skridskor',lambda d:under(d,shoes(d,kind='boot',shaft=.20,lace=True,sth=lambda t:.012+.016*(t<.33)),skrid,.040),'leather','#ffffff',SP('skridskor','vinter','söt'),'#c9d3df','#7a4a2c',1);SK_('Rullskridskor',lambda d:under(d,shoes(d,kind='boot',shaft=.20,lace=True,sth=lambda t:.014+.014*(t<.33)),hjul,.050),'leather','#ffffff',SP('rull','retro','y2k'),'#ff5fa2','#ff9cc6',1);SK_('Inlines',lambda d:under(d,shoes(d,kind='boot',shaft=.22,sth=lambda t:.016,grow=.010,strap=[('over',.60,.020)]),inline,.050),'patent','#7a5cf0',SP('rull','y2k'),'#d4ff3a','#17161a',1)
SK_('Pjäxor',lambda d:shoes(d,kind='boot',shaft=.32,sf=lambda t:.016+.006*t,sth=lambda t:.030,grow=.011,strap=[('over',.52,.020),('over',.64,.020)]),'patent','#ffffff',SP('skidor','vinter'),'#d3122f','#d3122f',1);SK_('Moonboots',lambda d:shoes(d,kind='boot',shaft=.28,sf=lambda t:.026,sth=lambda t:.034,grow=.014,lace=True),'satin','#ff9cc6',SP('skidor','vinter','y2k'),'#ffffff','#ffffff',1)
SK_('Basketskor',lambda d:shoes(d,kind='boot',shaft=.155,lace=True,sth=lambda t:.032-.010*ss(.7,1,t),grow=.009,strap=[('over',.56,.026)]),'leather','#ffffff',SP('basket','y2k'),'#f27a2a','#f27a2a',1);SK_('Boxningsskor',lambda d:shoes(d,kind='boot',shaft=.27,lace=True,sth=lambda t:.010),'leather','#d3122f',SP('boxning'),'#ffffff','#ffffff',1);SK_('Racingstövlar',lambda d:shoes(d,kind='boot',shaft=.24,sth=lambda t:.012,strap=[('over',.55,.030)]),'leather','#ffffff',SP('racing'),'#d3122f','#17161a',1)
SK_('Tåskor med band',lambda d:shoes(d,kind='ballet',toe='point',ext=.012,strap=[('ankle',.02,.011),('ankle',.05,.011),('ankle',.08,.011)]),'satin','#ffc3d6',SP('dans','söt','saga'));SK_('Simfötter',lambda d:fena(d),'latex','#ffcf2a',SP('simning','bad','strand'),None,'#17161a',1);SK_('Skateskor',lambda d:shoes(d,kind='sneaker',sth=lambda t:.020,lace=True,grow=.010),'suede','#17161a',SP('rull','rock','y2k'),'#ffffff','#ffffff',1);SK_('Golfskor',lambda d:shoes(d,kind='loafer',sth=lambda t:.012+.010*(t<.32),lace=True,strap=[('over',.50,.016)]),'leather','#ffffff',SP('golf','retro'),'#7a4a2c','#7a4a2c',1)
SK_('Träskor',lambda d:shoes(d,kind='sandal',h=.30,hk='block',plat=.020,strap=[('over',.72,.075)]),'leather','#c8402e','retro boho sommar',None,'#c99a62');SK_('Espadriller',lambda d:shoes(d,kind='loafer',sth=lambda t:.018),'linen','#f3ece0','sommar strand boho',None,'#c9a878',1);SK_('Mules',lambda d:shoes(d,kind='sandal',h=.55,hk='stil',strap=[('over',.70,.060)]),'satin','#ff7fb4','party lyx romantisk');SK_('Gladiatorsandaler',lambda d:shoes(d,kind='sandal',sth=lambda t:.008,strap=[('ankle',.02,.009),('ankle',.055,.009),('ankle',.09,.009),('over',.74,.012),('over',.64,.010),('over',.54,.010)]),'leather','#b8864a','sommar boho saga',None,'#7a4a2c')
SK_('Chelseaboots',lambda d:shoes(d,kind='boot',h=.12,hk='low',shaft=.17),'leather','#7a4a2c','vardag retro vinter',None,'#2a1b14');SK_('Snörstövlar',lambda d:shoes(d,kind='boot',h=.40,hk='block',shaft=.42,lace=True,plat=.012),'leather','#17161a','gotisk rock saga','#ffffff');SK_('Fårskinnsstövlar',lambda d:shoes(d,kind='boot',shaft=.22,sf=lambda t:.014,sth=lambda t:.018,grow=.007),'suede','#c98f5e','vinter vardag mys y2k',None,'#e7ddcd',1);SK_('Rosettpumps',lambda d:shoes(d,kind='pump',h=.50,hk='stil',toe='point',ext=.018,bowy=True),'satin','#c9b4ee','gala romantisk party','#ffffff');SK_('T-remsskor',lambda d:shoes(d,kind='ballet',h=.42,hk='kitten',strap=[('bar',.50,.011),('ankle',.03,.010)]),'velvet','#7a1f4b','retro party lyx');SK_('Platåsandaler',lambda d:shoes(d,kind='sandal',h=.40,plat=.050,hk='wedge',strap=[('ankle',.03,.016),('over',.70,.050)]),'leather','#ffffff','y2k sommar party',None,'#c9a878');SK_('Flipflops',lambda d:shoes(d,kind='sandal',sth=lambda t:.012,strap=[('over',.72,.018),('over',.62,.014)]),'jersey','#ff7a5a','strand sommar bad',None,'#3fc6ff',1);SK_('Klumpsneakers',lambda d:shoes(d,kind='sneaker',sth=lambda t:.052-.018*ss(.55,1,t),lace=True,grow=.012,strap=[('over',.60,.018)]),'leather','#f3ece0','y2k vardag','#ff9466','#ffffff',1)
for a in [('Fotbollsskor','Fotbollsskor rosa','#ff4f9a','#ffffff','#ffffff',SP('fotboll')),('Fotbollsskor','Fotbollsskor vita','#ffffff','#1746a2','#1746a2',SP('fotboll')),('Skridskor','Hockeyskridskor','#17161a','#ffffff','#2a2a30',SP('hockey','vinter')),('Skridskor','Skridskor rosa','#ff9cc6','#ffffff','#ffffff',SP('skridskor','vinter','söt')),('Rullskridskor','Rullskridskor regnbåge','#ffe14d','#3fc6ff','#ff5fa2',SP('rull','retro')),('Rullskridskor','Rullskridskor svarta','#17161a','#d3122f','#ffffff',SP('rull','rock')),('Inlines','Inlines turkosa','#28c7b7','#ff5fa2','#ffffff',SP('rull')),('Pjäxor','Pjäxor svarta','#17161a','#3fc6ff','#3fc6ff',SP('skidor','vinter')),('Pjäxor','Pjäxor rosa','#ff7fb0','#ffffff','#ffffff',SP('skidor','vinter')),('Moonboots','Moonboots silver','#d5dcea','#17161a','#17161a',SP('skidor','vinter','futur')),('Moonboots','Moonboots svarta','#17161a','#ffffff','#ffffff',SP('skidor','vinter')),
 ('Basketskor','Basketskor lila','#5b2fa8','#ffd23f','#ffd23f',SP('basket')),('Basketskor','Basketskor svarta','#17161a','#ff5fa2','#ffffff',SP('basket','y2k')),('Boxningsskor','Boxningsskor vita','#ffffff','#d8a93a','#d8a93a',SP('boxning')),('Racingstövlar','Racingstövlar svarta','#17161a','#ffd23f','#ffd23f',SP('racing')),('Tåskor med band','Tåskor svarta','#17161a',None,None,SP('dans','gotisk')),('Simfötter','Simfötter blå','#1f86d0',None,'#17161a',SP('simning','bad')),('Skateskor','Skateskor röda','#c8102e','#ffffff','#ffffff',SP('rull','rock')),('Löparskor','Löparskor neon','#ff5a2a','#d4ff3a','#d4ff3a',SP('lopning')),('Löparskor','Löparskor rosa','#ff9cc6','#7a2fd0','#ffffff',SP('lopning','gym')),('Vita sneakers','Tennisskor','#ffffff','#1f8f6a','#1f8f6a',SP('tennis')),('Vita sneakers','Gymskor lila','#c9b4ee','#ffffff','#ffffff',SP('gym')),('Svarta sneakers','Cykelskor','#17161a','#ffd23f','#ffd23f',SP('cykel')),
 ('Vita sneakers','Stjärnsneakers','#8fd0f5','#ffffff','#ffffff','vardag söt y2k',dict(pat='stars',pc='#ffffff')),('Vita sneakers','Hjärtsneakers','#ffd9e4','#d3122f','#ffffff','vardag söt',dict(pat='hearts',pc='#d3122f')),('Platåsneakers','Regnbågssneakers','#ffffff','#ff5fa2','#ffe14d','y2k söt party',dict(pat='rander3',pc='#ffffff')),('Höga sneakers','Höga sneakers rosa','#ff7fb0','#ffffff','#ffffff','vardag söt y2k'),('Höga sneakers','Höga sneakers gula','#ffcf2a','#ffffff','#ffffff','vardag y2k'),('Höga sneakers','Höga sneakers svarta','#17161a','#ffffff','#ffffff','rock vardag'),('Klumpsneakers','Klumpsneakers mint','#c4f2d2','#7a5cf0','#ffffff','y2k vardag söt'),('Träskor','Träskor blå','#3a6fb0',None,'#c99a62','retro boho'),('Espadriller','Espadriller randiga','#ffffff',None,'#c9a878','strand sommar',dict(pat='stripes',pc='#1f3566')),('Mules','Mules guld','#d8a93a',None,None,'lyx gala party'),('Gladiatorsandaler','Gladiatorsandaler guld','#e0b84a',None,'#c9a24a','saga lyx sommar'),('Chelseaboots','Chelseaboots svarta','#17161a',None,'#17161a','rock vardag kontor'),('Snörstövlar','Snörstövlar vinröda','#6a1426','#d8a93a',None,'gotisk saga retro'),('Fårskinnsstövlar','Fårskinnsstövlar rosa','#ff9cc0',None,'#ffffff','vinter mys söt'),('Rosettpumps','Rosettpumps röda','#c8102e','#ffffff',None,'gala party romantisk'),('T-remsskor','T-remsskor smaragd','#0f5a43',None,None,'retro lyx'),('Platåsandaler','Platåsandaler rosa','#ff5fa2',None,'#ffffff','y2k party sommar'),('Flipflops','Flipflops gula','#ffd23f',None,'#ff5fa2','strand sommar bad'),('Kängor','Kängor rosa','#ff7fb0','#ffffff','#ffffff','y2k rock söt'),('Kängor','Kängor blommiga','#17161a','#ffffff','#17161a','boho rock',dict(pat='roses',pc='#e0567a')),('Loafers','Loafers vinröda','#6a1426','#6a1426','#17161a','kontor retro')]:sam(a[0],a[1],a[2],a[3],a[5],**(dict(sheer=a[4]) if a[4] else {}),**(a[6] if len(a)>6 else {}))
# ---- strumpor till sporten
ny('socks','Fotbollsstrumpor',lambda d:socks(d,.46,.003),'rib','#1746a2',SP('fotboll'),'#ffd23f',rib=.045,m=1)
for a in [('Fotbollsstrumpor vita','#ffffff','#1746a2','fotboll'),('Fotbollsstrumpor röda','#d3122f','#ffffff','fotboll'),('Fotbollsstrumpor rosa','#ff7fb0','#ffffff','fotboll'),('Baseballstrumpor','#ffffff','#c8102e','baseball'),('Hockeystrumpor','#ffd23f','#1746a2','hockey')]:sam('Fotbollsstrumpor',a[0],a[1],a[2],SP(a[3]),**(dict(pat='wide',pc='#1746a2') if 'Hock' in a[0] else {}))
sam('Tubsockor','Tubsockor med rand','#ffffff','#ff5fa2',SP('basket','gym','y2k'));sam('Tubsockor','Tubsockor gröna','#ffffff','#1f8f6a',SP('tennis','lopning'))
# gamla sportplagg får rätt sport
for n,s in {'Fotbollströja':'fotboll','Tennisklänningen':'tennis','Tennisdrottningen':'tennis','Tenniskjol':'tennis','Pikétröja':'golf','Pikéklänning':'golf','Hejarklack':'cheer','Ridklänning':'ridning','Skridskoprinsessan':'skridskor','Skridskokängor':'skridskor','Ridstövlar':'ridning','Sporttopp':'gym','Leggings':'gym','Mönstrade leggings':'gym','Galaxleggings':'gym','Leopardleggings':'gym','Träningsshorts':'lopning','Cykelbyxor':'cykel','Löparskor':'lopning','Skidjacka':'skidor','Balettdrömmen':'dans','Ballerina med tå':'dans','Benvärmare':'dans','Simmaren':'simning','Badtröja':'simning','Varsityjacka':'baseball','Träningsbyxor':'lopning','Tubsockor':'lopning'}.items():
    c=C[IX(n)];c['tags']+=' idrott '+s+('' if 'sport' in c['tags'].split() else ' sport')
if __name__=='__main__':
    from collections import Counter;print(len(C),Counter(c['cat'] for c in C),'m',sum(c['m'] for c in C));n=[c['name'] for c in C];print([x for x in n if n.count(x)>1])
