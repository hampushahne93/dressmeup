// gcc -O3 -march=native -ffast-math -shared -fPIC cloth.c -o cloth.so -lm
#include <math.h>
#include <stdlib.h>
#include <string.h>
typedef float f;
static inline f dot(const f*a,const f*b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
static int closest(const f*p,const f*a,const f*b,const f*c,f*q){ // Ericson; returnerar region
  f ab[3],ac[3],ap[3];for(int i=0;i<3;i++){ab[i]=b[i]-a[i];ac[i]=c[i]-a[i];ap[i]=p[i]-a[i];}
  f d1=dot(ab,ap),d2=dot(ac,ap);if(d1<=0&&d2<=0){memcpy(q,a,12);return 0;}
  f bp[3];for(int i=0;i<3;i++)bp[i]=p[i]-b[i];f d3=dot(ab,bp),d4=dot(ac,bp);if(d3>=0&&d4<=d3){memcpy(q,b,12);return 1;}
  f vc=d1*d4-d3*d2;if(vc<=0&&d1>=0&&d3<=0){f v=d1/(d1-d3);for(int i=0;i<3;i++)q[i]=a[i]+v*ab[i];return 3;}
  f cp[3];for(int i=0;i<3;i++)cp[i]=p[i]-c[i];f d5=dot(ab,cp),d6=dot(ac,cp);if(d6>=0&&d5<=d6){memcpy(q,c,12);return 2;}
  f vb=d5*d2-d1*d6;if(vb<=0&&d2>=0&&d6<=0){f w=d2/(d2-d6);for(int i=0;i<3;i++)q[i]=a[i]+w*ac[i];return 5;}
  f va=d3*d6-d5*d4;if(va<=0&&(d4-d3)>=0&&(d5-d6)>=0){f w=(d4-d3)/((d4-d3)+(d5-d6));for(int i=0;i<3;i++)q[i]=b[i]+w*(c[i]-b[i]);return 4;}
  f den=1/(va+vb+vc),v=vb*den,w=vc*den;for(int i=0;i<3;i++)q[i]=a[i]+ab[i]*v+ac[i]*w;return 6;
}
void sdf(const f*V,const f*N,int nv,const int*F,int nf,const f*o,f h,const int*n,f band,f*out){
  long T=(long)n[0]*n[1]*n[2];f*ab=malloc(T*4);for(long i=0;i<T;i++){out[i]=1e9;ab[i]=1e9;}
  for(int t=0;t<nf;t++){const f*a=V+3*F[3*t],*b=V+3*F[3*t+1],*c=V+3*F[3*t+2];int lo[3],hi[3];
    for(int k=0;k<3;k++){f mn=fminf(a[k],fminf(b[k],c[k]))-band,mx=fmaxf(a[k],fmaxf(b[k],c[k]))+band;lo[k]=(int)ceilf((mn-o[k])/h);hi[k]=(int)floorf((mx-o[k])/h);if(lo[k]<0)lo[k]=0;if(hi[k]>n[k]-1)hi[k]=n[k]-1;}
    for(int x=lo[0];x<=hi[0];x++)for(int y=lo[1];y<=hi[1];y++)for(int z=lo[2];z<=hi[2];z++){
      f p[3]={o[0]+x*h,o[1]+y*h,o[2]+z*h},q[3];closest(p,a,b,c,q);f d[3]={p[0]-q[0],p[1]-q[1],p[2]-q[2]};f l=dot(d,d);long i=((long)x*n[1]+y)*n[2]+z;
      if(l<ab[i]){ab[i]=l;f e0[3];for(int k=0;k<3;k++)e0[k]=N[3*F[3*t]+k]+N[3*F[3*t+1]+k]+N[3*F[3*t+2]+k];out[i]=sqrtf(l)*(dot(d,e0)<0?-1:1);}}}
  // fyll inuti: utifrån är allt okänt positivt, resten negativt
  long*st=malloc(T*sizeof(long));long sp=0;char*vis=calloc(T,1);st[sp++]=0;vis[0]=1;
  while(sp){long i=st[--sp];int z=i%n[2],y=(i/n[2])%n[1],x=i/((long)n[1]*n[2]);int D[6][3]={{1,0,0},{-1,0,0},{0,1,0},{0,-1,0},{0,0,1},{0,0,-1}};
    for(int k=0;k<6;k++){int X=x+D[k][0],Y=y+D[k][1],Z=z+D[k][2];if(X<0||Y<0||Z<0||X>=n[0]||Y>=n[1]||Z>=n[2])continue;long j=((long)X*n[1]+Y)*n[2]+Z;if(!vis[j]&&(ab[j]>1e8||out[j]>0)){vis[j]=1;st[sp++]=j;}}}
  for(long i=0;i<T;i++)if(ab[i]>1e8)out[i]=vis[i]?band:-band;free(ab);free(st);free(vis);
}
static f samp(const f*S,const f*o,f h,const int*n,const f*p,f*g){
  f u[3];int c[3];for(int k=0;k<3;k++){f a=(p[k]-o[k])/h;if(a<0)a=0;if(a>n[k]-1.001f)a=n[k]-1.001f;c[k]=(int)a;u[k]=a-c[k];}
  #define S_(x,y,z) S[((long)(c[0]+x)*n[1]+c[1]+y)*n[2]+c[2]+z]
  f a=S_(0,0,0),b=S_(0,0,1),d=S_(0,1,0),e=S_(0,1,1),A=S_(1,0,0),B=S_(1,0,1),C=S_(1,1,0),E=S_(1,1,1);f X=u[0],Y=u[1],Z=u[2];
  f v00=a+(b-a)*Z,v01=d+(e-d)*Z,v10=A+(B-A)*Z,v11=C+(E-C)*Z,v0=v00+(v01-v00)*Y,v1=v10+(v11-v10)*Y;
  if(g){g[0]=(v1-v0)/h;g[1]=((v01-v00)*(1-X)+(v11-v10)*X)/h;f w0=(b-a)+((e-d)-(b-a))*Y,w1=(B-A)+((E-C)-(B-A))*Y;g[2]=(w0+(w1-w0)*X)/h;}
  return v0+(v1-v0)*X;
}
void sample(const f*S,const f*o,f h,const int*n,const f*P,int m,f*d,f*g){for(int i=0;i<m;i++)d[i]=samp(S,o,h,n,P+3*i,g?g+3*i:0);}
// e: ne kanter (i,j) vila, styvhet 0..1. pin 0..1 drar mot mål
void sim(f*X,const f*G,const f*pin,int m,const int*E,const f*L,const f*K,int ne,const f*S,const f*o,f h,const int*n,const f*thick,f grav,f damp,f fric,int steps,int iters){
  f*P=malloc(m*12);memcpy(P,X,m*12);f dt=1.f/60;
  for(int s=0;s<steps;s++){
    for(int i=0;i<m;i++)for(int k=0;k<3;k++){f v=(X[3*i+k]-P[3*i+k])*damp;f mx=.02f;if(v>mx)v=mx;if(v<-mx)v=-mx;P[3*i+k]=X[3*i+k];X[3*i+k]+=v-(k==1?grav*dt*dt:0);}
    for(int it=0;it<iters;it++){
      for(int q=0;q<ne;q++){int e=(it&1)?ne-1-q:q;int i=E[2*e],j=E[2*e+1];f d[3];for(int k=0;k<3;k++)d[k]=X[3*j+k]-X[3*i+k];f l=sqrtf(dot(d,d))+1e-9f;f c=(l-L[e])/l*K[e]*.5f;
        f wi=1-pin[i],wj=1-pin[j],w=wi+wj;if(w<1e-4f)continue;c*=2/w;for(int k=0;k<3;k++){X[3*i+k]+=d[k]*c*wi;X[3*j+k]-=d[k]*c*wj;}}
      for(int i=0;i<m;i++){if(pin[i]>0)for(int k=0;k<3;k++)X[3*i+k]+=(G[3*i+k]-X[3*i+k])*pin[i];
        f g[3],d=samp(S,o,h,n,X+3*i,g);if(d<thick[i]){f l=sqrtf(dot(g,g))+1e-6f,p=thick[i]-d;if(p>.01f)p=.01f;f mv[3];for(int k=0;k<3;k++){g[k]/=l;X[3*i+k]+=g[k]*p;mv[k]=X[3*i+k]-P[3*i+k];}f a=dot(mv,g);for(int k=0;k<3;k++)X[3*i+k]-=(mv[k]-a*g[k])*fric;}}
    }}
  free(P);
}
