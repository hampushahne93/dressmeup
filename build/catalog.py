from shoe import *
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
    K=dict(mini=dict(y1=.68,flare=.14,hug=1,wave=(.004,7)),bodycon=dict(y1=.62,flare=.02,hug=1,wave=(.001,5),follow=.85),skater=dict(y1=.62,flare=.46,wave=(.015,9),hug=.5),circle=dict(y1=.47,flare=.55,wave=(.020,10),hug=.5,N=140),
     pleat=dict(y1=.60,flare=.17,pleat=32,hug=.5,N=192,row=.028,hold=.03,steps=60),pleatmidi=dict(y1=.36,flare=.15,pleat=36,hug=.5,N=216,row=.034,hold=.03,steps=60),pencil=dict(y1=.47,flare=-.02,hug=1,wave=(.0,5),follow=.8),midi=dict(y1=.34,flare=.24,wave=(.012,7),hug=.5,follow=.6),
     maxi=dict(y1=.06,flare=.25,wave=(.016,8),hug=.5,follow=.6,N=132,row=.024),column=dict(y1=.06,flare=.045,wave=(.006,6),hug=1,follow=.75,row=.024),mermaid=dict(y1=.03,flare=lambda l:.95*max(0,l-.50)**1.25,wave=(.022,8),start=.45,hug=1,follow=.8,N=140,row=.024),trumpet=dict(y1=.05,flare=lambda l:.62*max(0,l-.33)**1.15,wave=(.018,8),start=.3,hug=1,follow=.7,N=140,row=.024),
     ball=dict(y1=-.10,to=.012,flare=lambda l:.50*l+.075*(1-np.exp(-l/.09)),wave=(.020,11),hug=.5,hold=.012,follow=.22,N=168,row=.03),bigball=dict(y1=-.22,to=.012,flare=lambda l:.56*l+.14*(1-np.exp(-l/.12)),wave=(.026,12),hug=.5,hold=.03,follow=.12,N=180,row=.032),tutu=dict(y1=.66,flare=lambda l:1.0*l+.03*(1-np.exp(-l/.04)),wave=(.018,16),hug=.5,hold=.10,follow=.3,N=190,row=.02,steps=30,grav=2),
     bubble=dict(y1=.62,flare=.16,bulge=.085,wave=(.011,9),hug=.5,hold=.12,follow=.4,steps=30,grav=2),highlow=dict(y1=.16,flare=.42,wave=(.02,9),hug=.5,length=lambda t:.56+.44*(1-np.cos(t))/2,N=150,row=.022),slit=dict(y1=.06,flare=.17,wave=(.012,7),hug=.5,slit=(28,.38),follow=.6,N=132,row=.024),
     hanky=dict(y1=.40,flare=.42,wave=(.018,8),hug=.5,length=lambda t:.86+.14*np.cos(4*t),N=144),aline=dict(y1=.60,flare=.23,wave=(.003,6),hug=.5,hold=.02))[kind].copy();K.update(k);m=skirt(d,**K);return slot(m,'main')
def over(d,base):
    """genomskinligt lager strax utanpå kjolen"""
    y=base.V[:,1];y0=y.max();cz=d.J['spine_01'][2]*.6;q=base.V-[0,0,cz];q[:,1]=0;q/=np.linalg.norm(q,axis=1,keepdims=True)+1e-9;l=np.clip((y0-y)/max(y0-y.min(),.1),0,1);m=Mesh(base.V+q*(.0035+.016*l+.006*np.sin(np.arctan2(q[:,0],q[:,2])*23+y*4)*l)[:,None],base.F.copy(),base.W.copy(),**{k:v.copy() for k,v in base.A.items()});m.per=getattr(base,'per',.96);return slot(m,'sheer')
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
def dress(d,neck,sl,kind,sheer=False,belt_=None,bow_=None,st=None,ruf=None,fl=None,depth=0,back=False,inn=0,sheersl=False,**k):
    I=Item();b=bodice(d,neck,sl,depth=depth,inn=inn);s=sk(d,kind,**k) if isinstance(kind,str) else tiers(d,*kind[0],**kind[1]);src=b;I.add(b)
    I.add(s)
    if sheer:I.add(over(d,s))
    w=s if not isinstance(s,list) else s[0]
    if belt_:I.add(ribbon(b,hoop(d,b,d.yw+.012),belt_,.004,'trim',.002,closed=True))
    if bow_:I.add(bow(b,0,d.yw+.012,bow_,back=back,tails=bow_*(3.2 if back else 1.9)))
    if st:I.add(straps(d,b,**st))
    if ruf:
        h,dn,o=ruf;p=loop_near(b,np.array([0,d.J['upperarm_l'][1]+.02,0]));I.add(ruffle(b,p-[0,.004,0],h,.010,34,True,'main',dn,o))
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
    I.x['arm']=.16 if kind in('ball','bigball') else .08;return I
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
def add(cat,name,fn,fab,col,tags,trim=None,pat=None,pc=None,rib=0,rank=0,sheer=None,m=0):C.append(dict(cat=cat,name=name,fn=fn,fab=fab,col=col,trim=trim or col,tags=tags,pat=pat,pc=pc,rib=rib,rank=rank,sheer=sheer,m=m))
D=lambda n,*a,fab='satin',col='#c22b4a',tags='',**k:add('dress',n,(lambda d,a=a,kk={q:v for q,v in k.items() if q not in('trim','pat','pc','rib','rank','shc')}:dress(d,*a,**kk)),fab,col,tags,k.get('trim'),k.get('pat'),k.get('pc'),k.get('rib',0),k.get('rank',0),k.get('shc'))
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
D('Volangbalen','heart','none',(([.80,.55,.28,.04],.42),dict(amp=.014,n=14)),fab='satin',col='#e8a7b8',tags='gala saga romantisk',rank=1)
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
C[:]=[c for c in C if c]
if __name__=='__main__':
    from collections import Counter;print(len(C),Counter(c['cat'] for c in C),'m',sum(c['m'] for c in C));n=[c['name'] for c in C];print([x for x in n if n.count(x)>1])
