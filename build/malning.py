"""ansiktsmålningar: ritas platt framifrån (cairo) och läggs ut på huden"""
import numpy as np,cv2,cairocffi as K
from PIL import Image
PI=np.pi;S=7000;N=1400
hx=lambda c,a=1:(int(c[1:3],16)/255,int(c[3:5],16)/255,int(c[5:7],16)/255,a)
class P:
    def __init__(p,ex,ey,no,ym):
        p.s=K.ImageSurface(K.FORMAT_ARGB32,N,N);p.c=c=K.Context(p.s);c.translate(N/2,N*.45);c.scale(S,-S);c.translate(0,-ey);p.ex,p.ey,p.no,p.ym=ex,ey,no,ym;c.set_line_cap(K.LINE_CAP_ROUND);c.set_line_join(K.LINE_JOIN_ROUND)
    def fill(p,col,a=1):p.c.set_source_rgba(*hx(col,a));p.c.fill()
    def line(p,pts,w,col,a=1,cl=False):
        c=p.c;c.new_path();c.move_to(*pts[0])
        if len(pts)==4 and not cl:c.curve_to(*pts[1],*pts[2],*pts[3])
        else:
            for q in pts[1:]:c.line_to(*q)
        if cl:c.close_path()
        c.set_line_width(w);c.set_source_rgba(*hx(col,a));c.stroke()
    def dot(p,x,y,r,col,ry=None,rot=0,a=1):
        c=p.c;c.save();c.translate(x,y);c.rotate(rot);c.scale(r,ry or r);c.new_path();c.arc(0,0,1,0,2*PI);c.restore();p.fill(col,a)
    def heart(p,x,y,r,col,rot=0):
        c=p.c;c.save();c.translate(x,y);c.rotate(rot);c.scale(r,r);c.new_path();c.move_to(0,-1);c.curve_to(-1.5,0,-1.05,1.1,0,.45);c.curve_to(1.05,1.1,1.5,0,0,-1);c.restore();p.fill(col)
    def star(p,x,y,r,col,n=5,k=.45,rot=0):
        c=p.c;c.new_path()
        for i in range(2*n):a=PI/2+rot+i*PI/n;q=r if i%2==0 else r*k;c.line_to(x+np.cos(a)*q,y+np.sin(a)*q)
        c.close_path();p.fill(col)
    def gem(p,x,y,r,col='#dff2ff'):p.dot(x,y,r*1.18,'#8fa3b8');p.dot(x,y,r,col);p.dot(x-r*.3,y+r*.32,r*.36,'#ffffff');p.dot(x+r*.3,y-r*.3,r*.2,'#ffffff',a=.8)
    def leaf(p,x,y,l,w,rot,col,a=1):
        c=p.c;c.save();c.translate(x,y);c.rotate(rot);c.new_path();c.move_to(0,0);c.curve_to(l*.3,w,l*.8,w*.7,l,0);c.curve_to(l*.8,-w*.7,l*.3,-w,0,0);c.restore();p.fill(col,a)
    def flower(p,x,y,r,col,mid='#ffd24a',n=5):
        for i in range(n):a=i*2*PI/n+.3;p.dot(x+np.cos(a)*r*.58,y+np.sin(a)*r*.58,r*.52,col,r*.40,a)
        p.dot(x,y,r*.30,mid)
    def glit(p,x,y,rx,ry,n,cols,seed=1,r=.0008):
        g=np.random.default_rng(seed)
        for i in range(n):
            a,q=g.random()*2*PI,np.sqrt(g.random());k=.5+g.random();p.dot(x+np.cos(a)*q*rx,y+np.sin(a)*q*ry,r*k,cols[g.integers(len(cols))]) if i%7 else p.star(x+np.cos(a)*q*rx,y+np.sin(a)*q*ry,r*2.6*k,'#ffffff',4,.28)
def both(f):
    for s in(-1,1):f(s)
def hjartan(p):both(lambda s:[p.heart(s*.047,p.ey-.036,.0095,'#f0386e'),p.heart(s*.062,p.ey-.026,.0052,'#ff86ad',s*-.3),p.heart(s*.034,p.ey-.030,.0038,'#ff86ad',s*.3)])
def stjarnor(p):both(lambda s:[p.star(s*.052,p.ey-.030,.0105,'#ffc62e'),p.star(s*.066,p.ey-.014,.0058,'#ffe08a'),p.star(s*.037,p.ey-.036,.0046,'#ffe08a'),p.star(s*.063,p.ey+.022,.0050,'#ffc62e')])
def glitter(p):both(lambda s:p.glit(s*.053,p.ey-.022,.017,.010,230,['#ffd6ea','#ffffff','#ff9ccb','#ffe7a8','#c9b4ff'],3+s))
def strass(p):
    both(lambda s:[p.gem(s*(p.ex+np.cos(a)*.026),p.ey-.004+np.sin(a)*.020,r,c) for a,r,c in((-2.5,.0016,'#dff2ff'),(-2.05,.0021,'#dff2ff'),(-1.57,.0027,'#ffb3d6'),(-1.1,.0021,'#dff2ff'),(-.62,.0017,'#dff2ff'))]);p.gem(0,p.ey+.034,.0036,'#ff8fc2');[p.gem(s*.0085,p.ey+.036,.0020) for s in(-1,1)];p.gem(0,p.ey+.0435,.0020)
def fjaril(p):
    def w(s):
        e=s*p.ex
        for col,k in(('#3a1f78',1.10),('#7d5cf0',1.0),('#ff8fd0',.70)):
            p.leaf(s*.010,p.ey+.004,.062*k,.030*k,(.62 if s>0 else PI-.62),col,.88);p.leaf(s*.012,p.ey-.006,.052*k,.024*k,(-.50 if s>0 else PI+.50),col,.88)
        for i in range(5):a=.95-i*.17;p.dot(s*(.010+.055*np.cos(a)),p.ey+.004+.055*np.sin(a),.0015,'#ffffff')
        p.line([(s*.002,p.ey+.018),(s*.005,p.ey+.034),(s*.012,p.ey+.042),(s*.017,p.ey+.042)],.0014,'#3a1f78');p.dot(s*.017,p.ey+.042,.0018,'#3a1f78')
    both(w);p.dot(0,p.ey+.004,.0028,'#3a1f78',.018)
def katt(p):
    x,y=0,p.no;p.c.new_path();p.c.move_to(-.0085,y+.003);p.c.curve_to(-.004,y+.008,.004,y+.008,.0085,y+.003);p.c.curve_to(.004,y-.007,-.004,y-.007,-.0085,y+.003);p.fill('#1b1417');p.line([(0,y-.004),(0,p.ym+.007)],.0013,'#1b1417')
    both(lambda s:[p.line([(s*.026,y-.006+i*.0055),(s*.042,y-.005+i*.0075),(s*.056,y-.006+i*.0105),(s*.070,y-.006+i*.013)],.0013,'#1b1417') for i in range(3)]+[p.dot(s*(.014+i*.005),y-.010+(i%2)*.0035,.0011,'#1b1417') for i in range(3)])
def kanin(p):
    p.heart(0,p.no,.0078,'#ff7fae');both(lambda s:[p.dot(s*.013,p.no-.011,.013,'#ffffff',.009,a=.85)]+[p.line([(s*.022,p.no-.008+i*.004),(s*.036,p.no-.006+i*.006),(s*.048,p.no-.007+i*.008),(s*.060,p.no-.007+i*.010)],.0011,'#c78a9c') for i in range(3)]+[p.dot(s*.052,p.ey-.034,.012,'#ffb3cd',a=.55)])
def tiger(p):
    p.dot(0,p.ey+.036,.040,'#ff9a2e',.022,a=.75);both(lambda s:[p.dot(s*.054,p.ey-.030,.022,'#ff9a2e',.034,s*.2,a=.75),p.dot(s*.014,p.no-.011,.014,'#ffffff',.010,a=.9)]+[p.leaf(s*.074,p.ey-.012-i*.013,.028-.002*i,.0036,(PI+.15 if s>0 else -.15),'#1b1417') for i in range(4)]+[p.leaf(s*(.006+i*.013),p.ey+.056-i*.004,.020-.002*i,.0030,-PI/2+s*.12*i,'#1b1417') for i in range(3)]);katt_nos=p.no;p.c.new_path();p.c.move_to(-.0085,katt_nos+.003);p.c.curve_to(-.004,katt_nos+.008,.004,katt_nos+.008,.0085,katt_nos+.003);p.c.curve_to(.004,katt_nos-.007,-.004,katt_nos-.007,-.0085,katt_nos+.003);p.fill('#1b1417')
def blommor(p):
    def f(s):
        p.line([(s*.040,p.ey-.040),(s*.055,p.ey-.036),(s*.066,p.ey-.020),(s*.068,p.ey+.010)],.0015,'#4f9a4a')
        for x,y,r in((.050,-.036,.24),(.066,-.014,2.6),(.069,.004,.8)):p.leaf(s*x,p.ey+y,.010,.0032,r if s>0 else PI-r,'#5fae58')
        p.flower(s*.048,p.ey-.033,.0100,'#ff6f9f');p.flower(s*.064,p.ey-.022,.0072,'#ffffff');p.flower(s*.068,p.ey+.006,.0078,'#a98af5')
    both(f)
def regnbage(p):
    c=p.c
    for i,q in enumerate(('#f0506e','#ff9a3c','#ffd84d','#56c07a','#4aa3e8','#9a6fe0')):c.new_path();c.arc(.050,p.ey-.040,.0185-i*.0021,0,PI);c.set_line_width(.0022);c.set_line_cap(K.LINE_CAP_BUTT);c.set_source_rgba(*hx(q));c.stroke()
    for x in(.0355,.0645):[p.dot(x+dx,p.ey-.0405+dy,r,'#ffffff') for dx,dy,r in((-.0035,0,.0032),(0,.0014,.0042),(.0036,0,.0032))]
    p.star(-.050,p.ey-.030,.0088,'#ffc62e');p.heart(-.064,p.ey-.018,.0050,'#ff6f9f')
def snoflinga(p):
    def fl(x,y,r):
        for i in range(6):
            a=i*PI/3;q=lambda k,o=0:(x+np.cos(a)*r*k-np.sin(a)*r*o,y+np.sin(a)*r*k+np.cos(a)*r*o);p.line([q(0),q(1)],r*.13,'#ffffff')
            for k in(.5,.75):p.line([q(k+.18,.18),q(k),q(k+.18,-.18)],r*.10,'#ffffff')
    both(lambda s:[p.dot(s*.054,p.ey-.028,.019,'#8fd0ff',.017,a=.45),fl(s*.052,p.ey-.030,.0110),fl(s*.067,p.ey-.012,.0062),fl(s*.062,p.ey+.024,.0066),p.glit(s*.056,p.ey-.020,.018,.016,50,['#ffffff','#cfeaff'],9)])
def sjojungfru(p):
    def f(s):
        for j in range(9):
            for i in range(8):
                x=.040+i*.0072+(j%2)*.0036;y=p.ey+.034-j*.0088;w=(x-.046-.0006*abs(j-3)**2.0*1.0)
                if w<0:continue
                c=['#35c4bc','#4a9ae0','#8a6cf0','#5fe0c4'][(i+j*3)%4];p.dot(s*x,y,.0044,'#ffffff',.0056,a=.5);p.dot(s*x,y+.0007,.0037,c,.0048,a=.85)
        [p.gem(s*x,p.ey+y,.0019) for x,y in((.044,-.028),(.052,-.038),(.043,.030))]
    both(f)
def drottning(p):
    for i in range(-3,4):p.gem(i*.0095,p.ey+.044-abs(i)*.0028,.0030-abs(i)*.0003,['#ffd257','#ff7fae'][i%2]);
    p.line([(-.034,p.ey+.036),(-.018,p.ey+.0475),(.018,p.ey+.0475),(.034,p.ey+.036)],.0011,'#e0ac3a');p.gem(0,p.ey+.0335,.0042,'#ff5f98');both(lambda s:[p.line([(s*.040,p.ey+.016),(s*.056,p.ey+.026),(s*.068,p.ey+.018),(s*.062,p.ey+.006)],.0016,'#e0ac3a'),p.line([(s*.054,p.ey+.023),(s*.060,p.ey+.036),(s*.070,p.ey+.034),(s*.068,p.ey+.026)],.0013,'#e0ac3a'),p.gem(s*.062,p.ey+.004,.0022,'#ffd257')])
def fe(p):
    def f(s):
        for i,c in enumerate(('#58c878','#8fe0a0','#4aa3e8')):p.leaf(s*(p.ex+.014),p.ey+.004-i*.004,.036-i*.006,.0060,(.55-i*.42 if s>0 else PI-.55+i*.42),c,.85)
        p.line([(s*.052,p.ey-.012),(s*.062,p.ey-.026),(s*.054,p.ey-.036),(s*.047,p.ey-.030)],.0013,'#3f9a55');[p.dot(s*x,p.ey+y,.0014,'#ffffff') for x,y in((.040,-.030),(.066,-.020),(.070,-.006),(.050,.028),(.058,.032))];p.glit(s*.058,p.ey-.004,.018,.028,80,['#fff3b8','#c9ffd8','#ffffff'],5+s)
    both(f)
def panda(p):both(lambda s:p.dot(s*(p.ex+.002),p.ey-.002,.030,'#1b1a1e',.024,s*-.45,a=.9));p.dot(0,p.no,.0085,'#1b1a1e',.0062);p.line([(0,p.no-.005),(0,p.ym+.008)],.0013,'#1b1a1e')
def superhjalte(p):
    c=p.c;c.new_path();c.move_to(0,p.ey+.012);c.curve_to(.018,p.ey+.030,.050,p.ey+.032,.078,p.ey+.026);c.curve_to(.070,p.ey+.004,.066,p.ey-.020,.046,p.ey-.024);c.curve_to(.026,p.ey-.026,.014,p.ey-.014,0,p.ey-.008);c.curve_to(-.014,p.ey-.014,-.026,p.ey-.026,-.046,p.ey-.024);c.curve_to(-.066,p.ey-.020,-.070,p.ey+.004,-.078,p.ey+.026);c.curve_to(-.050,p.ey+.032,-.018,p.ey+.030,0,p.ey+.012);path=c.copy_path();c.set_source_rgba(*hx('#d8203a',.93));c.fill_preserve();c.set_line_width(.0022);c.set_source_rgba(*hx('#ffc62e'));c.stroke();p.star(0,p.ey+.036,.0090,'#ffc62e')
def pumpa(p):both(lambda s:[p.dot(s*.050,p.ey-.032,.0125,'#ff8a1f',.0105),p.dot(s*.050,p.ey-.032,.0052,'#ffab52',.0104),p.line([(s*.050,p.ey-.022),(s*.051,p.ey-.018)],.0026,'#4f8a3a'),p.star(s*.0465,p.ey-.030,.0024,'#2a1512',3,.5),p.star(s*.0540,p.ey-.030,.0024,'#2a1512',3,.5),p.line([(s*.044,p.ey-.036),(s*.048,p.ey-.039),(s*.053,p.ey-.039),(s*.0565,p.ey-.036)],.0015,'#2a1512')]);
def kattoga(p):both(lambda s:(p.c.new_path(),p.c.move_to(s*(p.ex+.012),p.ey+.0085),p.c.curve_to(s*(p.ex+.020),p.ey+.0085,s*(p.ex+.028),p.ey+.016,s*(p.ex+.036),p.ey+.023),p.c.curve_to(s*(p.ex+.029),p.ey+.010,s*(p.ex+.024),p.ey+.002,s*(p.ex+.017),p.ey-.0005),p.c.close_path(),p.fill('#140d10')))
ALL=dict(hjartan=hjartan,stjarnor=stjarnor,glitter=glitter,strass=strass,blommor=blommor,regnbage=regnbage,fjaril=fjaril,katt=katt,kanin=kanin,tiger=tiger,panda=panda,sjojungfru=sjojungfru,snoflinga=snoflinga,drottning=drottning,fe=fe,superhjalte=superhjalte,pumpa=pumpa,kattoga=kattoga)
def spara(px,mk,nz,eye,nose,ym,g,OUT):
    x,y,z=px[...,0].astype(np.float32),px[...,1].astype(np.float32),px[...,2];mx=x*S+N/2;my=N*.45-(y-eye[1])*S;f=np.clip((z-(eye[2]-.060))/.030,0,1)*mk
    for n,fn in ALL.items():
        p=P(eye[0],eye[1],nose[1]-.001,ym);fn(p);p.s.flush();im=np.frombuffer(p.s.get_data(),np.uint8).reshape(N,N,4);q=cv2.remap(im,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_AREA if 0 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT).astype(np.float32);a=q[...,3]*f;rgb=np.where(q[...,3:]>0,q[...,:3]*255/np.maximum(q[...,3:],1),0)[...,::-1]
        k=cv2.dilate((a>0).astype(np.uint8),np.ones((5,5)))*(1-mk.astype(np.uint8));Image.fromarray(np.dstack([rgb,a]).clip(0,255).astype(np.uint8)).save(f'{OUT}{g}_malning_{n}.webp',quality=88)
