var zm=0,Cd=1,Gm=2;var Pr=1,Vm=2,Ba=3,xi=0,Tn=1,Rt=2,Ir=0,za=1,Ga=2,Pd=3,Id=4,Hm=5;var Lr=100,Wm=101,qm=102,Xm=103,jm=104,Km=200,Ym=201,Jm=202,Zm=203,Ld=204,Dd=205,$m=206,Qm=207,e0=208,t0=209,n0=210,i0=211,s0=212,r0=213,a0=214,Lc=0,Dc=1,Nc=2,ba=3,kc=4,Fc=5,Uc=6,Oc=7,lh=0,o0=1,l0=2,_i=0,Nd=1,kd=2,Fd=3,hl=4,Ud=5,Od=6,Bd=7,bd="attached",c0="detached",zd=300,Ds=301,Zs=302,ul=303,dl=304,Sn=1e3,Qn=1001,xa=1002,Xt=1003,Va=1004;var fl=1005;var Qt=1006,ch=1007;var ii=1008;var si=1009,Gd=1010,Vd=1011,Ha=1012,hh=1013,zi=1014,On=1015,ui=1016,uh=1017,dh=1018,Dr=1020,Hd=35902,Wd=35899,qd=1021,Xd=1022,vi=1023,Qi=1026,ss=1027,fh=1028,ph=1029,$s=1030,mh=1031;var gh=1033,pl=33776,ml=33777,gl=33778,bl=33779,bh=35840,xh=35841,_h=35842,vh=35843,yh=36196,Mh=37492,Sh=37496,wh=37488,Th=37489,xl=37490,Ah=37491,Eh=37808,Rh=37809,Ch=37810,Ph=37811,Ih=37812,Lh=37813,Dh=37814,Nh=37815,kh=37816,Fh=37817,Uh=37818,Oh=37819,Bh=37820,zh=37821,Gh=36492,Vh=36494,Hh=36495,Wh=36283,qh=36284,_l=36285,Xh=36286,jh=2200,Kh=2201,Yh=2202,br=2300,xr=2301,Pc=2302,xd=2303,mr=2400,gr=2401,Fo=2402,Jh=2500,h0=2501,jd=0,vl=1,Wa=2,u0=3200;var yl=0,d0=1,Ns="",Nt="srgb",Xn="srgb-linear",Uo="linear",Ft="srgb";var Ic=7680;var f0=519,p0=512,m0=513,g0=514,Kd=515,b0=516,x0=517,Yd=518,Jd=519,Zd=35044;var $d="300 es",mi=2e3,_a=2001;function _b(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var vb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vb.Float16Array=Float16Array);function yb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _0(){let i=va("canvas");return i.style.display="block",i}var Hp={},ya=null;function Oo(...i){let e="THREE."+i.shift();ya?ya("log",e,...i):console.log(e,...i)}function v0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=v0(i);let e="THREE."+i.shift();if(ya)ya("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=v0(i);let e="THREE."+i.shift();if(ya)ya("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gi(...i){let e=i.join(" ");e in Hp||(Hp[e]=!0,Ue(...i))}function y0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var M0={[Lc]:Lc,[Nc]:Uc,[kc]:kc,[ba]:Fc,[Dc]:Dc,[Uc]:Nc,[Oc]:Oc,[Fc]:ba},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wp=1234567,Lo=Math.PI/180,_r=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Qd(i,e){return(i%e+e)%e}function Mb(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sb(i,e,t){return i!==e?(t-i)/(e-i):0}function Do(i,e,t){return(1-t)*i+t*e}function wb(i,e,t,n){return Do(i,e,1-Math.exp(-t*n))}function Tb(i,e=1){return e-Math.abs(Qd(i,e*2)-e)}function Ab(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Eb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Cb(i,e){return i+Math.random()*(e-i)}function Pb(i){return i*(.5-Math.random())}function Ib(i){i!==void 0&&(Wp=i);let e=Wp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lb(i){return i*Lo}function Db(i){return i*_r}function Nb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function kb(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ml(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function tf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var rs={DEG2RAD:Lo,RAD2DEG:_r,generateUUID:Gi,clamp:ot,euclideanModulo:Qd,mapLinear:Mb,inverseLerp:Sb,lerp:Do,damp:wb,pingpong:Tb,smoothstep:Ab,smootherstep:Eb,randInt:Rb,randFloat:Cb,randFloatSpread:Pb,seededRandom:Ib,degToRad:Lb,radToDeg:Db,isPowerOfTwo:Nb,ceilPowerOfTwo:kb,floorPowerOfTwo:Ml,setQuaternionFromProperEuler:Fb,normalize:tf,denormalize:ef},te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gu.copy(this).projectOnVector(e),this.sub(Gu)}reflect(e){return this.sub(Gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gu=new D,qp=new Ot,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],v=s[1],y=s[4],x=s[7],w=s[2],S=s[5],b=s[8];return r[0]=a*_+o*v+l*w,r[3]=a*g+o*y+l*S,r[6]=a*m+o*x+l*b,r[1]=c*_+h*v+u*w,r[4]=c*g+h*y+u*S,r[7]=c*m+h*x+u*b,r[2]=d*_+f*v+p*w,r[5]=d*g+f*y+p*S,r[8]=d*m+f*x+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vu.makeScale(e,t)),this}rotate(e){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vu.makeRotation(-e)),this}translate(e,t){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vu=new et,Xp=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jp=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ub(){let i={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xn]:{primaries:e,whitePoint:n,transfer:Uo,toXYZ:Xp,fromXYZ:jp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:Xp,fromXYZ:jp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var pt=Ub();function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ga(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $r,Bc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$r===void 0&&($r=va("canvas")),$r.width=e.width,$r.height=e.height;let s=$r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=va("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vs(t[n]/255)*255):t[n]=vs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ob=0,Ma=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ob++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hu(s[a].image)):r.push(Hu(s[a]))}else r=Hu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Bb=0,Wu=new D,bn=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=Qt,a=ii,o=vi,l=si,c=i.DEFAULT_ANISOTROPY,h=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bb++}),this.uuid=Gi(),this.name="",this.source=new Ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=zd;bn.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(f+1)/2,w=(m+1)/2,S=(h+d)/4,b=(u+_)/4,M=(p+g)/4;return y>x&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=b/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=b/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ma(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bo=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Qr.setFromMatrixColumn(e,0).length(),r=1/Qr.setFromMatrixColumn(e,1).length(),a=1/Qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zb,e,Gb)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Gs.crossVectors(n,oi),Gs.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Gs.crossVectors(n,oi)),Gs.normalize(),Yl.crossVectors(oi,Gs),s[0]=Gs.x,s[4]=Yl.x,s[8]=oi.x,s[1]=Gs.y,s[5]=Yl.y,s[9]=oi.y,s[2]=Gs.z,s[6]=Yl.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],y=n[7],x=n[11],w=n[15],S=s[0],b=s[4],M=s[8],R=s[12],E=s[1],P=s[5],N=s[9],I=s[13],U=s[2],O=s[6],W=s[10],V=s[14],Z=s[3],X=s[7],ne=s[11],de=s[15];return r[0]=a*S+o*E+l*U+c*Z,r[4]=a*b+o*P+l*O+c*X,r[8]=a*M+o*N+l*W+c*ne,r[12]=a*R+o*I+l*V+c*de,r[1]=h*S+u*E+d*U+f*Z,r[5]=h*b+u*P+d*O+f*X,r[9]=h*M+u*N+d*W+f*ne,r[13]=h*R+u*I+d*V+f*de,r[2]=p*S+_*E+g*U+m*Z,r[6]=p*b+_*P+g*O+m*X,r[10]=p*M+_*N+g*W+m*ne,r[14]=p*R+_*I+g*V+m*de,r[3]=v*S+y*E+x*U+w*Z,r[7]=v*b+y*P+x*O+w*X,r[11]=v*M+y*N+x*W+w*ne,r[15]=v*R+y*I+x*V+w*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15],v=l*f-c*d,y=o*f-c*u,x=o*d-l*u,w=a*f-c*h,S=a*d-l*h,b=a*u-o*h;return t*(_*v-g*y+m*x)-n*(p*v-g*w+m*S)+s*(p*y-_*w+m*b)-r*(p*x-_*S+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],v=t*o-n*a,y=t*l-s*a,x=t*c-r*a,w=n*l-s*o,S=n*c-r*o,b=s*c-r*l,M=h*_-u*p,R=h*g-d*p,E=h*m-f*p,P=u*g-d*_,N=u*m-f*_,I=d*m-f*g,U=v*I-y*N+x*P+w*E-S*R+b*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return e[0]=(o*I-l*N+c*P)*O,e[1]=(s*N-n*I-r*P)*O,e[2]=(_*b-g*S+m*w)*O,e[3]=(d*S-u*b-f*w)*O,e[4]=(l*E-a*I-c*R)*O,e[5]=(t*I-s*E+r*R)*O,e[6]=(g*x-p*b-m*y)*O,e[7]=(h*b-d*x+f*y)*O,e[8]=(a*N-o*E+c*M)*O,e[9]=(n*E-t*N-r*M)*O,e[10]=(p*S-_*x+m*v)*O,e[11]=(u*x-h*S-f*v)*O,e[12]=(o*R-a*P-l*M)*O,e[13]=(t*P-n*R+s*M)*O,e[14]=(_*y-p*w-g*v)*O,e[15]=(h*w-u*y+d*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,g=a*u,m=o*u,v=l*c,y=l*h,x=l*u,w=n.x,S=n.y,b=n.z;return s[0]=(1-(_+m))*w,s[1]=(f+x)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(d+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+y)*b,s[9]=(g-v)*b,s[10]=(1-(d+_))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Qr.set(s[0],s[1],s[2]).length(),o=Qr.set(s[4],s[5],s[6]).length(),l=Qr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let c=1/a,h=1/o,u=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,t.setFromRotationMatrix(Ri),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=mi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===mi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===_a)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===mi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===_a)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qr=new D,Ri=new Ge,zb=new D(0,0,0),Gb=new D(1,1,1),Gs=new D,Yl=new D,oi=new D,Kp=new Ge,Yp=new Ot,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yp.setFromEuler(this),this.setFromQuaternion(Yp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vb=0,Jp=new D,ea=new Ot,ps=new Ge,Jl=new D,xo=new D,Hb=new D,Wb=new Ot,Zp=new D(1,0,0),$p=new D(0,1,0),Qp=new D(0,0,1),em={type:"added"},qb={type:"removed"},ta={type:"childadded",child:null},qu={type:"childremoved",child:null},Xu=!0,ju=!0,Zt=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new ei,n=new Ot,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new et}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=Xu,this.matrixWorldAutoUpdate=ju,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.multiply(ea),this}rotateOnWorldAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.premultiply(ea),this}rotateX(e){return this.rotateOnAxis(Zp,e)}rotateY(e){return this.rotateOnAxis($p,e)}rotateZ(e){return this.rotateOnAxis(Qp,e)}translateOnAxis(e,t){return Jp.copy(e).applyQuaternion(this.quaternion),this.position.add(Jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zp,e)}translateY(e){return this.translateOnAxis($p,e)}translateZ(e){return this.translateOnAxis(Qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jl.copy(e):Jl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(xo,Jl,this.up):ps.lookAt(Jl,xo,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),ea.setFromRotationMatrix(ps),this.quaternion.premultiply(ea.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(em),ta.child=e,this.dispatchEvent(ta),ta.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qb),qu.child=e,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(em),ta.child=e,this.dispatchEvent(ta),ta.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,Hb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Wb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ju}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ju=e}};Zt.DEFAULT_UP=new D(0,1,0);var nt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xb={type:"move"},Sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},S0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Ku(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Qd(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ku(a,r,e+1/3),this.g=Ku(a,r,e),this.b=Ku(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=S0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return pt.workingToColorSpace(Ln.copy(this),e),Math.round(ot(Ln.r*255,0,255))*65536+Math.round(ot(Ln.g*255,0,255))*256+Math.round(ot(Ln.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Nt){pt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(hr),Ci.s===0&&(Ci.h=hr.h),hr.s===0&&(hr.h=Ci.h);let n=Do(Ci.h,hr.h,t),s=Do(Ci.s,hr.s,t),r=Do(Ci.l,hr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new ge;ge.NAMES=S0;var Go=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xs=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pi=new D,ms=new D,Yu=new D,gs=new D,na=new D,ia=new D,tm=new D,Ju=new D,Zu=new D,$u=new D,Qu=new ht,ed=new ht,td=new ht,wa=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pi.subVectors(e,t),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pi.subVectors(s,t),ms.subVectors(n,t),Yu.subVectors(e,t);let a=Pi.dot(Pi),o=Pi.dot(ms),l=Pi.dot(Yu),c=ms.dot(ms),h=ms.dot(Yu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(a,gs.y),l.addScaledVector(o,gs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Qu.setScalar(0),ed.setScalar(0),td.setScalar(0),Qu.fromBufferAttribute(e,t),ed.fromBufferAttribute(e,n),td.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qu,r.x),a.addScaledVector(ed,r.y),a.addScaledVector(td,r.z),a}static isFrontFacing(e,t,n,s){return Pi.subVectors(n,t),ms.subVectors(e,t),Pi.cross(ms).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Pi.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;na.subVectors(s,n),ia.subVectors(r,n),Ju.subVectors(e,n);let l=na.dot(Ju),c=ia.dot(Ju);if(l<=0&&c<=0)return t.copy(n);Zu.subVectors(e,s);let h=na.dot(Zu),u=ia.dot(Zu);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(na,a);$u.subVectors(e,r);let f=na.dot($u),p=ia.dot($u);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ia,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return tm.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(tm,o);let m=1/(g+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(na,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zl.copy(n.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_o),$l.subVectors(this.max,_o),sa.subVectors(e.a,_o),ra.subVectors(e.b,_o),aa.subVectors(e.c,_o),!nd(jb,sa,ra,aa,$l)))return!1;Vs.subVectors(ra,sa),Hs.subVectors(aa,ra),ur.subVectors(sa,aa);let t=[0,-Vs.z,Vs.y,0,-Hs.z,Hs.y,0,-ur.z,ur.y,Vs.z,0,-Vs.x,Hs.z,0,-Hs.x,ur.z,0,-ur.x,-Vs.y,Vs.x,0,-Hs.y,Hs.x,0,-ur.y,ur.x,0];return nd(t,sa,ra,aa,$l)?(Ql.crossVectors(Vs,Hs),t=[Ql.x,Ql.y,Ql.z],nd(t,sa,ra,aa,$l)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bs=[new D,new D,new D,new D,new D,new D,new D,new D],Ii=new D,Zl=new Kn,sa=new D,ra=new D,aa=new D,Vs=new D,Hs=new D,ur=new D,_o=new D,$l=new D,Ql=new D,dr=new D,jb=[1,0,0,0,1,0,0,0,1];function nd(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){dr.fromArray(i,r);let o=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=e.dot(dr),c=t.dot(dr),h=n.dot(dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new D,ec=new te,Kb=0,ct=class extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zd,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?Zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ef(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tf(e,this.array)}};var Ta=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Aa=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yb=new Kn,vo=new D,id=new D,ti=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(id)),this.expandByPoint(vo.copy(e.center).sub(id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jb=0,pi=new Ge,sd=new Zt,oa=new D,li=new Kn,yo=new Kn,Yi=new D,tc=new D,nc=new D,st=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jb++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_b(e)?Aa:Ta)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return sd.lookAt(e),sd.updateMatrix(),this.applyMatrix4(sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(tc.addVectors(this.boundingBox.min,li.min),nc.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(tc),this.boundingBox.expandByPoint(nc)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];yo.setFromBufferAttribute(o),this.morphTargetsRelative?(tc.addVectors(li.min,yo.min),nc.addVectors(li.max,yo.max),li.expandByPoint(tc),li.expandByPoint(nc)):(li.expandByPoint(yo.min),li.expandByPoint(yo.max))}li.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yi.fromBufferAttribute(o,c),l&&(oa.fromBufferAttribute(e,c),Yi.add(oa)),s=Math.max(s,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;let h=new D,u=new D,d=new D,f=new te,p=new te,_=new te,g=new D,m=new D;function v(R,E,P){c[R]=c[E]=c[P]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(N),o[R].add(g),o[E].add(g),o[P].add(g),l[R].add(m),l[E].add(m),l[P].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,E=y.length;R<E;++R){let P=y[R],N=P.start,I=P.count;for(let U=N,O=Math.min(e.count,N+I);U<O;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let x=new D,w=new D,S=new D,b=new D;function M(R){S.fromBufferAttribute(s,R),b.copy(S);let E=o[R];x.copy(E),x.sub(S.multiplyScalar(S.dot(E))).normalize(),x.lengthSq()===0&&(Math.abs(b.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(b,x).normalize()),w.crossVectors(b,E);let N=w.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,N)}for(let R=0,E=n.count;R<E;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new ct(d,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zd,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function nm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new D,js=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Zh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ef(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tf(e,this.data.array)}},rd=new D,Zb=new D,$b=new et,ci=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rd.subVectors(n,t).cross(Zb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(rd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$b.getNormalMatrix(e),s=this.coplanarPoint(rd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qb=0,Dn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qb++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=za,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ld,this.blendDst=Dd,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ic,this.stencilZFail=Ic,this.stencilZPass=Ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ea=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},la,Mo=new D,ca=new D,ha=new D,ua=new te,So=new te,w0=new Ge,ic=new D,wo=new D,sc=new D,im=new te,ad=new te,sm=new te,Vo=class extends Zt{constructor(e=new Ea){if(super(),this.isSprite=!0,this.type="Sprite",la===void 0){la=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vr(t,5);la.setIndex([0,1,2,0,2,3]),la.setAttribute("position",new js(n,3,0,!1)),la.setAttribute("uv",new js(n,2,3,!1))}this.geometry=la,this.material=e,this.center=new te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ca.setFromMatrixScale(this.matrixWorld),w0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ha.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ca.multiplyScalar(-ha.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;rc(ic.set(-.5,-.5,0),ha,a,ca,s,r),rc(wo.set(.5,-.5,0),ha,a,ca,s,r),rc(sc.set(.5,.5,0),ha,a,ca,s,r),im.set(0,0),ad.set(1,0),sm.set(1,1);let o=e.ray.intersectTriangle(ic,wo,sc,!1,Mo);if(o===null&&(rc(wo.set(-.5,.5,0),ha,a,ca,s,r),ad.set(0,1),o=e.ray.intersectTriangle(ic,sc,wo,!1,Mo),o===null))return;let l=e.ray.origin.distanceTo(Mo);l<e.near||l>e.far||t.push({distance:l,point:Mo.clone(),uv:wa.getInterpolation(Mo,ic,wo,sc,im,ad,sm,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function rc(i,e,t,n,s,r){ua.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(So.x=r*ua.x-s*ua.y,So.y=s*ua.x+r*ua.y):So.copy(ua),i.copy(e),i.x+=So.x,i.y+=So.y,i.applyMatrix4(w0)}var xs=new D,od=new D,ac=new D,oc=new D,yr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){od.copy(e).add(t).multiplyScalar(.5),ac.copy(t).sub(e).normalize(),oc.copy(this.origin).sub(od);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ac),o=oc.dot(this.direction),l=-oc.dot(ac),c=oc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(od).addScaledVector(ac,d),f}intersectSphere(e,t){if(e.radius<0)return null;xs.subVectors(e.center,this.origin);let n=xs.dot(this.direction),s=xs.dot(xs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,y=n.z-a.z,x=Math.abs(l),w=Math.abs(c),S=Math.abs(h),b,M,R,E,P,N,I,U,O,W,V,Z;if(x>=w&&x>=S?(R=l,N=u,O=p,Z=m,l>=0?(b=c,M=h,E=d,P=f,I=_,U=g,W=v,V=y):(b=h,M=c,E=f,P=d,I=g,U=_,W=y,V=v)):w>=S?(R=c,N=d,O=_,Z=v,c>=0?(b=h,M=l,E=f,P=u,I=g,U=p,W=y,V=m):(b=l,M=h,E=u,P=f,I=p,U=g,W=m,V=y)):(R=h,N=f,O=g,Z=y,h>=0?(b=l,M=c,E=u,P=d,I=p,U=_,W=m,V=v):(b=c,M=l,E=d,P=u,I=_,U=p,W=v,V=m)),R===0)return null;let X=b/R,ne=M/R,de=1/R,Ae=E-X*N,tt=P-ne*N,K=I-X*O,_e=U-ne*O,Re=W-X*Z,Ve=V-ne*Z,ve=Re*_e-Ve*K,He=Ae*Ve-tt*Re,Yt=K*tt-_e*Ae;if(s){if(ve<0||He<0||Yt<0)return null}else if((ve<0||He<0||Yt<0)&&(ve>0||He>0||Yt>0))return null;let Xe=ve+He+Yt;if(Xe===0)return null;let ft=de*(ve*N+He*O+Yt*Z);return(Xe>0?ft<0:ft>0)?null:this.at(ft/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rm=new Ge,fr=new yr,lc=new ti,am=new D,cc=new D,hc=new D,uc=new D,om=new D,lm=new D,cm=new D,dc=new te,fc=new te,pc=new te,ld=new ht,mc=new ht,hm=new D,gc=new D,Ut=class extends Zt{constructor(e=new st,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){mc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(ld.fromBufferAttribute(a[c],t),o?mc.addScaledVector(ld,u):mc.addScaledVector(ld.sub(n),u))}n.add(mc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(lc.containsPoint(fr.origin)===!1&&(fr.intersectSphere(lc,am)===null||fr.origin.distanceToSquared(am)>(e.far-e.near)**2))&&(rm.copy(r).invert(),fr.copy(e.ray).applyMatrix4(rm),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,w=y;x<w;x+=3){let S=o.getX(x),b=o.getX(x+1),M=o.getX(x+2);s=bc(this,m,e,n,c,h,u,S,b,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);s=bc(this,a,e,n,c,h,u,v,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,w=y;x<w;x+=3){let S=x,b=x+1,M=x+2;s=bc(this,m,e,n,c,h,u,S,b,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=g,y=g+1,x=g+2;s=bc(this,a,e,n,c,h,u,v,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ex(i,e,t,n,s,r,a,o){let l;if(e.side===Tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===xi,o),l===null)return null;gc.copy(o),gc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(gc);return c<t.near||c>t.far?null:{distance:c,point:gc.clone(),object:i}}function bc(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,cc),i.getVertexAttribute("position",l,hc),i.getVertexAttribute("position",c,uc);let h=ex(i,e,t,n,cc,hc,uc,hm);if(h){let u=new D;wa.getBarycoord(hm,cc,hc,uc,u),s&&(i.getVertexAttribute("uv",o,dc),i.getVertexAttribute("uv",l,fc),i.getVertexAttribute("uv",c,pc),h.uv=new te().addScaledVector(dc,u.x).addScaledVector(fc,u.y).addScaledVector(pc,u.z)),r&&(i.getVertexAttribute("uv1",o,dc),i.getVertexAttribute("uv1",l,fc),i.getVertexAttribute("uv1",c,pc),h.uv1=new te().addScaledVector(dc,u.x).addScaledVector(fc,u.y).addScaledVector(pc,u.z)),a&&(i.getVertexAttribute("normal",o,om),i.getVertexAttribute("normal",l,lm),i.getVertexAttribute("normal",c,cm),h.normal=new D().addScaledVector(om,u.x).addScaledVector(lm,u.y).addScaledVector(cm,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};wa.getNormal(cc,hc,uc,d.normal),h.face=d,h.barycoord=u}return h}var To=new ht,um=new ht,dm=new ht,fm=new ht,Ao=new ht,xc=new D,cd=new ti,pm=new Ge,hd=new yr,Ks=class extends Ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bd,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xc),this.boundingBox.expandByPoint(xc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xc),this.boundingSphere.expandByPoint(xc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cd.copy(this.boundingSphere),cd.applyMatrix4(s),e.ray.intersectsSphere(cd)!==!1&&(pm.copy(s).invert(),hd.copy(e.ray).applyMatrix4(pm),!(this.boundingBox!==null&&hd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ao.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ao),n.x=Ao.x,n.y=Ao.y,n.z=Ao.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===c0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;um.fromBufferAttribute(s.attributes.skinIndex,e),dm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(To.copy(t),t.set(0,0,0,0)):(To.set(t.x,t.y,t.z,1),t.set(0,0,0)),To.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=dm.getComponent(r);if(a!==0){let o=um.getComponent(r);fm.copy(To).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(fm,a)}}return t.isVector4&&(t.w=To.w),t.applyMatrix4(this.bindMatrixInverse)}},Ys=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},es=class extends bn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Xt,h=Xt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mm=new Ge,tx=new Ge,Mr=class i{constructor(e=[],t=[]){this.uuid=Gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:tx;mm.multiplyMatrices(o,t[r]),mm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new es(t,e,e,vi,On);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ue("Skeleton: No bone found with UUID:",r),a=new Ys),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ys=class extends ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},da=new Ge,gm=new Ge,_c=[],bm=new Kn,nx=new Ge,Eo=new Ut,Ro=new ti,Di=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,da),bm.copy(e.boundingBox).applyMatrix4(da),this.boundingBox.union(bm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,da),Ro.copy(e.boundingSphere).applyMatrix4(da),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,da),gm.multiplyMatrices(n,da),Eo.matrixWorld=gm,Eo.raycast(e,_c);for(let a=0,o=_c.length;a<o;a++){let l=_c[a];l.instanceId=r,l.object=this,t.push(l)}_c.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,fh,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pr=new ti,ix=new te(.5,.5),vc=new D,Js=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],y=r[13],x=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,m-p,w-v).normalize(),s[1].setComponents(c+a,f+h,m+p,w+v).normalize(),s[2].setComponents(c+o,f+u,m+_,w+y).normalize(),s[3].setComponents(c-o,f-u,m-_,w-y).normalize(),n)s[4].setComponents(l,d,g,x).normalize(),s[5].setComponents(c-l,f-d,m-g,w-x).normalize();else if(s[4].setComponents(c-l,f-d,m-g,w-x).normalize(),t===mi)s[5].setComponents(c+l,f+d,m+g,w+x).normalize();else if(t===_a)s[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=ix.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vc.x=s.normal.x>0?e.max.x:e.min.x,vc.y=s.normal.y>0?e.max.y:e.min.y,vc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xm=new Ge,Vc=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Js),n[s].setFromProjectionMatrix(xm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Js),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ra=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hc=new D,Wc=new D,_m=new Ge,Co=new yr,yc=new ti,ud=new D,vm=new D,Sr=class extends Zt{constructor(e=new st,t=new Ra){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hc.fromBufferAttribute(t,s-1),Wc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hc.distanceTo(Wc);e.setAttribute("lineDistance",new We(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(s),yc.radius+=r,e.ray.intersectsSphere(yc)===!1)return;_m.copy(s).invert(),Co.copy(e.ray).applyMatrix4(_m);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=h.getX(_),v=h.getX(_+1),y=Mc(this,e,Co,l,m,v,_);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=Mc(this,e,Co,l,_,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=Mc(this,e,Co,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Mc(this,e,Co,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Hc.fromBufferAttribute(o,s),Wc.fromBufferAttribute(o,r),t.distanceSqToSegment(Hc,Wc,ud,vm)>n)return;ud.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ud);if(!(c<e.near||c>e.far))return{distance:c,point:vm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ym=new D,Mm=new D,Ho=class extends Sr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ym.fromBufferAttribute(t,s),Mm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ym.distanceTo(Mm);e.setAttribute("lineDistance",new We(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wo=class extends Sr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ca=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sm=new Ge,_d=new yr,Sc=new ti,wc=new D,qo=class extends Zt{constructor(e=new st,t=new Ca){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(s),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;Sm.copy(s).invert(),_d.copy(e.ray).applyMatrix4(Sm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let g=c.getX(p);wc.fromBufferAttribute(u,g),wm(wc,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)wc.fromBufferAttribute(u,p),wm(wc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wm(i,e,t,n,s,r,a){let o=_d.distanceSqToPoint(i);if(o<t){let l=new D;_d.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xo=class extends bn{constructor(e=[],t=Ds,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nn=class extends bn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ms=class extends bn{constructor(e,t,n=zi,s,r,a,o=Xt,l=Xt,c,h=Qi,u=1){if(h!==Qi&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},jo=class extends Ms{constructor(e,t=zi,n=Ds,s,r,a=Xt,o=Xt,l,c=Qi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ko=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ni=class i extends st{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function p(_,g,m,v,y,x,w,S,b,M,R){let E=x/b,P=w/M,N=x/2,I=w/2,U=S/2,O=b+1,W=M+1,V=0,Z=0,X=new D;for(let ne=0;ne<W;ne++){let de=ne*P-I;for(let Ae=0;Ae<O;Ae++){let tt=Ae*E-N;X[_]=tt*v,X[g]=de*y,X[m]=U,c.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[m]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ae/b),u.push(1-ne/M),V+=1}}for(let ne=0;ne<M;ne++)for(let de=0;de<b;de++){let Ae=d+de+O*ne,tt=d+de+O*(ne+1),K=d+(de+1)+O*(ne+1),_e=d+(de+1)+O*ne;l.push(Ae,tt,_e),l.push(tt,K,_e),Z+=6}o.addGroup(f,Z,R),f+=Z,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Pa=class i extends st{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,_=s+1,g=new D,m=new D;for(let v=0;v<=p;v++){let y=0,x=0,w=0,S=0;if(v<=n){let R=v/n,E=R*Math.PI/2;x=-h-e*Math.cos(E),w=e*Math.sin(E),S=-e*Math.cos(E),y=R*u}else if(v<=n+r){let R=(v-n)/r;x=-h+R*t,w=e,S=0,y=u+R*d}else{let R=(v-n-r)/n,E=R*Math.PI/2;x=h+e*Math.sin(E),w=e*Math.cos(E),S=e*Math.sin(E),y=u+d+R*u}let b=Math.max(0,Math.min(1,y/f)),M=0;v===0?M=-.5/s:v===p&&(M=.5/s);for(let R=0;R<=s;R++){let E=R/s,P=E*Math.PI*2,N=Math.sin(P),I=Math.cos(P);m.x=-w*I,m.y=x,m.z=w*N,o.push(m.x,m.y,m.z),g.set(-w*I,S,w*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+M,b)}if(v>0){let R=(v-1)*_;for(let E=0;E<s;E++){let P=R+E,N=R+E+1,I=v*_+E,U=v*_+E+1;a.push(P,N,I),a.push(N,U,I)}}}this.setIndex(a),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ia=class i extends st{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ln=class i extends st{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2));function v(){let x=new D,w=new D,S=0,b=(t-e)/n;for(let M=0;M<=r;M++){let R=[],E=M/r,P=E*(t-e)+e;for(let N=0;N<=s;N++){let I=N/s,U=I*l+o,O=Math.sin(U),W=Math.cos(U);w.x=P*O,w.y=-E*n+g,w.z=P*W,u.push(w.x,w.y,w.z),x.set(O,b,W).normalize(),d.push(x.x,x.y,x.z),f.push(I,1-E),R.push(p++)}_.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let E=_[R][M],P=_[R+1][M],N=_[R+1][M+1],I=_[R][M+1];(e>0||R!==0)&&(h.push(E,P,I),S+=3),(t>0||R!==r-1)&&(h.push(P,N,I),S+=3)}c.addGroup(m,S,0),m+=S}function y(x){let w=p,S=new te,b=new D,M=0,R=x===!0?e:t,E=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let P=p;for(let N=0;N<=s;N++){let U=N/s*l+o,O=Math.cos(U),W=Math.sin(U);b.x=R*W,b.y=g*E,b.z=R*O,u.push(b.x,b.y,b.z),d.push(0,E,0),S.x=O*.5+.5,S.y=W*.5*E+.5,f.push(S.x,S.y),p++}for(let N=0;N<s;N++){let I=w+N,U=P+N;x===!0?h.push(U,U+1,I):h.push(U+1,U,I),M+=3}c.addGroup(m,M,x===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ss=class i extends ln{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yo=class i extends st{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new D,x=new D,w=new D;for(let S=0;S<t.length;S+=3)f(t[S+0],y),f(t[S+1],x),f(t[S+2],w),l(y,x,w,v)}function l(v,y,x,w){let S=w+1,b=[];for(let M=0;M<=S;M++){b[M]=[];let R=v.clone().lerp(x,M/S),E=y.clone().lerp(x,M/S),P=S-M;for(let N=0;N<=P;N++)N===0&&M===S?b[M][N]=R:b[M][N]=R.clone().lerp(E,N/P)}for(let M=0;M<S;M++)for(let R=0;R<2*(S-M)-1;R++){let E=Math.floor(R/2);R%2===0?(d(b[M][E+1]),d(b[M+1][E]),d(b[M][E])):(d(b[M][E+1]),d(b[M+1][E+1]),d(b[M+1][E]))}}function c(v){let y=new D;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let v=new D;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let x=g(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;a.push(x,1-w)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],x=a[v+2],w=a[v+4],S=Math.max(y,x,w),b=Math.min(y,x,w);S>.9&&b<.1&&(y<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function p(){let v=new D,y=new D,x=new D,w=new D,S=new te,b=new te,M=new te;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),x.set(r[R+6],r[R+7],r[R+8]),S.set(a[E+0],a[E+1]),b.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),w.copy(v).add(y).add(x).divideScalar(3);let P=g(w);_(S,E+0,v,P),_(b,E+2,y,P),_(M,E+4,x,P)}}function _(v,y,x,w){w<0&&v.x===1&&(a[y]=v.x-1),x.x===0&&x.z===0&&(a[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new te:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Ge;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ot(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ot(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},La=class extends hi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qc=class extends La{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Tm=new D,Am=new D,dd=new nf,fd=new nf,pd=new nf,ki=class extends hi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Am.subVectors(s[0],s[1]).add(s[0]),c=Am);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Tm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),dd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),fd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),pd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(dd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),pd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(dd.calc(l),fd.calc(l),pd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Em(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function sx(i,e){let t=1-i;return t*t*e}function rx(i,e){return 2*(1-i)*i*e}function ax(i,e){return i*i*e}function No(i,e,t,n){return sx(i,e)+rx(i,t)+ax(i,n)}function ox(i,e){let t=1-i;return t*t*t*e}function lx(i,e){let t=1-i;return 3*t*t*i*e}function cx(i,e){return 3*(1-i)*i*i*e}function hx(i,e){return i*i*i*e}function ko(i,e,t,n,s){return ox(i,e)+lx(i,t)+cx(i,n)+hx(i,s)}var Jo=class extends hi{constructor(e=new te,t=new te,n=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new te){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ko(e,s.x,r.x,a.x,o.x),ko(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xc=class extends hi{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ko(e,s.x,r.x,a.x,o.x),ko(e,s.y,r.y,a.y,o.y),ko(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends hi{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jc=class extends hi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends hi{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(No(e,s.x,r.x,a.x),No(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends hi{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(No(e,s.x,r.x,a.x),No(e,s.y,r.y,a.y),No(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Em(o,l.x,c.x,h.x,u.x),Em(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new te().fromArray(s))}return this}},Kc=Object.freeze({__proto__:null,ArcCurve:qc,CatmullRomCurve3:ki,CubicBezierCurve:Jo,CubicBezierCurve3:Xc,EllipseCurve:La,LineCurve:Zo,LineCurve3:jc,QuadraticBezierCurve:$o,QuadraticBezierCurve3:Qo,SplineCurve:el}),Yc=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Kc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ws=class extends Yc{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zo(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $o(this.currentPoint.clone(),new te(e,t),new te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Jo(this.currentPoint.clone(),new te(e,t),new te(n,s),new te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new el(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new La(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},kn=class extends ws{constructor(e){super(e),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ws().fromJSON(s))}return this}};function ux(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=T0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=gx(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return tl(r,a,t,o,l,c,0),a}function T0(i,e,t,n,s){let r;if(s===Ex(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Rm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Rm(a/n|0,i[a],i[a+1],r);return r&&Da(r,r.next)&&(il(r),r=r.next),r}function wr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Da(t,t.next)||$t(t.prev,t,t.next)===0)){if(il(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function tl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&yx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?fx(i,n,s,r):dx(i)){e.push(l.i,i.i,c.i),il(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=px(wr(i),e),tl(i,e,t,n,s,r,2)):a===2&&mx(i,e,t,n,s,r):tl(wr(i),e,t,n,s,r,1);break}}}function dx(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Po(s,o,r,l,a,c,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fx(i,e,t,n){let s=i.prev,r=i,a=i.next;if($t(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=vd(f,p,e,t,n),v=vd(_,g,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=m&&x&&x.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Po(o,h,l,u,c,d,y.x,y.y)&&$t(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Po(o,h,l,u,c,d,x.x,x.y)&&$t(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Po(o,h,l,u,c,d,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Po(o,h,l,u,c,d,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function px(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Da(n,s)&&E0(n,t,t.next,s)&&nl(n,s)&&nl(s,n)&&(e.push(n.i,t.i,s.i),il(t),il(t.next),t=i=s),t=t.next}while(t!==i);return wr(t)}function mx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wx(a,o)){let l=R0(a,o);a=wr(a,a.next),l=wr(l,l.next),tl(a,e,t,n,s,r,0),tl(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function gx(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=T0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Sx(c))}s.sort(bx);for(let r=0;r<s.length;r++)t=xx(s[r],t);return t}function bx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function xx(i,e){let t=_x(i,e);if(!t)return e;let n=R0(t,i);return wr(n,n.next),wr(t,t.next)}function _x(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Da(i,t))return t;do{if(Da(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&A0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);nl(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&vx(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function vx(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function yx(i,e,t,n){let s=i;do s.z===0&&(s.z=vd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mx(s)}function Mx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function vd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function A0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Po(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&A0(i,e,t,n,s,r,a,o)}function wx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Tx(i,e)&&(nl(i,e)&&nl(e,i)&&Ax(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Da(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Da(i,e){return i.x===e.x&&i.y===e.y}function E0(i,e,t,n){let s=Ac($t(i,e,t)),r=Ac($t(i,e,n)),a=Ac($t(t,n,i)),o=Ac($t(t,n,e));return!!(s!==r&&a!==o||s===0&&Tc(i,t,e)||r===0&&Tc(i,n,e)||a===0&&Tc(t,i,n)||o===0&&Tc(t,e,n))}function Tc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ac(i){return i>0?1:i<0?-1:0}function Tx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&E0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function nl(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function Ax(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function R0(i,e){let t=yd(i.i,i.x,i.y),n=yd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Rm(i,e,t,n){let s=yd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function il(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ex(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Md=class{static triangulate(e,t,n=2){return ux(e,t,n)}},Zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cm(e),Pm(n,e);let a=e.length;t.forEach(Cm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Pm(n,t[l]);let o=Md.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fi=class i extends st{constructor(e=new kn([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Rx,y,x=!1,w,S,b,M;if(m){y=m.getSpacedPoints(h),x=!0,d=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,ee),S=new D,b=new D,M=new D}d||(g=0,f=0,p=0,_=0);let R=o.extractPoints(c),E=R.shape,P=R.holes;!Zi.isClockWise(E)&&(E=E.reverse());for(let ee=0,he=P.length;ee<he;ee++){let oe=P[ee];Zi.isClockWise(oe)&&(P[ee]=oe.reverse())}function I(ee){let oe=10000000000000001e-36,Ee=ee[0];for(let be=1;be<=ee.length;be++){let it=be%ee.length,Be=ee[it],bt=Be.x-Ee.x,Mt=Be.y-Ee.y,Lt=bt*bt+Mt*Mt,F=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ee.x),Math.abs(Ee.y)),un=oe*F*F;if(Lt<=un){ee.splice(it,1),be--;continue}Ee=Be}}I(E),P.forEach(I);let U=P.length,O=E;for(let ee=0;ee<U;ee++){let he=P[ee];E=E.concat(he)}function W(ee,he,oe){return he||Ke("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(he,oe)}let V=E.length;function Z(ee,he,oe){let Ee,be,it,Be=ee.x-he.x,bt=ee.y-he.y,Mt=oe.x-ee.x,Lt=oe.y-ee.y,F=Be*Be+bt*bt,un=Be*Lt-bt*Mt;if(Math.abs(un)>Number.EPSILON){let xt=Math.sqrt(F),Gt=Math.sqrt(Mt*Mt+Lt*Lt),le=he.x-bt/xt,sn=he.y+Be/xt,je=oe.x-Lt/Gt,Qe=oe.y+Mt/Gt,C=((je-le)*Lt-(Qe-sn)*Mt)/(Be*Lt-bt*Mt);Ee=le+Be*C-ee.x,be=sn+bt*C-ee.y;let T=Ee*Ee+be*be;if(T<=2)return new te(Ee,be);it=Math.sqrt(T/2)}else{let xt=!1;Be>Number.EPSILON?Mt>Number.EPSILON&&(xt=!0):Be<-Number.EPSILON?Mt<-Number.EPSILON&&(xt=!0):Math.sign(bt)===Math.sign(Lt)&&(xt=!0),xt?(Ee=-bt,be=Be,it=Math.sqrt(F)):(Ee=Be,be=bt,it=Math.sqrt(F/2))}return new te(Ee/it,be/it)}let X=[];for(let ee=0,he=O.length,oe=he-1,Ee=ee+1;ee<he;ee++,oe++,Ee++)oe===he&&(oe=0),Ee===he&&(Ee=0),X[ee]=Z(O[ee],O[oe],O[Ee]);let ne=[],de,Ae=X.concat();for(let ee=0,he=U;ee<he;ee++){let oe=P[ee];de=[];for(let Ee=0,be=oe.length,it=be-1,Be=Ee+1;Ee<be;Ee++,it++,Be++)it===be&&(it=0),Be===be&&(Be=0),de[Ee]=Z(oe[Ee],oe[it],oe[Be]);ne.push(de),Ae=Ae.concat(de)}let tt;if(g===0)tt=Zi.triangulateShape(O,P);else{let ee=[],he=[];for(let oe=0;oe<g;oe++){let Ee=oe/g,be=f*Math.cos(Ee*Math.PI/2),it=p*Math.sin(Ee*Math.PI/2)+_;for(let Be=0,bt=O.length;Be<bt;Be++){let Mt=W(O[Be],X[Be],it);He(Mt.x,Mt.y,-be),Ee===0&&ee.push(Mt)}for(let Be=0,bt=U;Be<bt;Be++){let Mt=P[Be];de=ne[Be];let Lt=[];for(let F=0,un=Mt.length;F<un;F++){let xt=W(Mt[F],de[F],it);He(xt.x,xt.y,-be),Ee===0&&Lt.push(xt)}Ee===0&&he.push(Lt)}}tt=Zi.triangulateShape(ee,he)}let K=tt.length,_e=p+_;for(let ee=0;ee<V;ee++){let he=d?W(E[ee],Ae[ee],_e):E[ee];x?(b.copy(w.normals[0]).multiplyScalar(he.x),S.copy(w.binormals[0]).multiplyScalar(he.y),M.copy(y[0]).add(b).add(S),He(M.x,M.y,M.z)):He(he.x,he.y,0)}for(let ee=1;ee<=h;ee++)for(let he=0;he<V;he++){let oe=d?W(E[he],Ae[he],_e):E[he];x?(b.copy(w.normals[ee]).multiplyScalar(oe.x),S.copy(w.binormals[ee]).multiplyScalar(oe.y),M.copy(y[ee]).add(b).add(S),He(M.x,M.y,M.z)):He(oe.x,oe.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let he=ee/g,oe=f*Math.cos(he*Math.PI/2),Ee=p*Math.sin(he*Math.PI/2)+_;for(let be=0,it=O.length;be<it;be++){let Be=W(O[be],X[be],Ee);He(Be.x,Be.y,u+oe)}for(let be=0,it=P.length;be<it;be++){let Be=P[be];de=ne[be];for(let bt=0,Mt=Be.length;bt<Mt;bt++){let Lt=W(Be[bt],de[bt],Ee);x?He(Lt.x,Lt.y+y[h-1].y,y[h-1].x+oe):He(Lt.x,Lt.y,u+oe)}}}Re(),Ve();function Re(){let ee=s.length/3;if(d){let he=0,oe=V*he;for(let Ee=0;Ee<K;Ee++){let be=tt[Ee];Yt(be[2]+oe,be[1]+oe,be[0]+oe)}he=h+g*2,oe=V*he;for(let Ee=0;Ee<K;Ee++){let be=tt[Ee];Yt(be[0]+oe,be[1]+oe,be[2]+oe)}}else{for(let he=0;he<K;he++){let oe=tt[he];Yt(oe[2],oe[1],oe[0])}for(let he=0;he<K;he++){let oe=tt[he];Yt(oe[0]+V*h,oe[1]+V*h,oe[2]+V*h)}}n.addGroup(ee,s.length/3-ee,0)}function Ve(){let ee=s.length/3,he=0;ve(O,he),he+=O.length;for(let oe=0,Ee=P.length;oe<Ee;oe++){let be=P[oe];ve(be,he),he+=be.length}n.addGroup(ee,s.length/3-ee,1)}function ve(ee,he){let oe=ee.length;for(;--oe>=0;){let Ee=oe,be=oe-1;be<0&&(be=ee.length-1);for(let it=0,Be=h+g*2;it<Be;it++){let bt=V*it,Mt=V*(it+1),Lt=he+Ee+bt,F=he+be+bt,un=he+be+Mt,xt=he+Ee+Mt;Xe(Lt,F,un,xt)}}}function He(ee,he,oe){l.push(ee),l.push(he),l.push(oe)}function Yt(ee,he,oe){ft(ee),ft(he),ft(oe);let Ee=s.length/3,be=v.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);At(be[0]),At(be[1]),At(be[2])}function Xe(ee,he,oe,Ee){ft(ee),ft(he),ft(Ee),ft(he),ft(oe),ft(Ee);let be=s.length/3,it=v.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);At(it[0]),At(it[1]),At(it[3]),At(it[1]),At(it[2]),At(it[3])}function ft(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function At(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Kc[s.type]().fromJSON(s)),new i(n,e.options)}},Rx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new te(r,a),new te(o,l),new te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new te(a,1-l),new te(c,1-u),new te(d,1-p),new te(_,1-m)]:[new te(o,1-l),new te(h,1-u),new te(f,1-p),new te(g,1-m)]}};function Cx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Na=class i extends Yo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Tr=class i extends st{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new D,d=new te,f=new D,p=new D,_=new D,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let v=0;v<=t;v++){let y=n+v*h*s,x=Math.sin(y),w=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*x,u.y=e[S].y,u.z=e[S].x*w,a.push(u.x,u.y,u.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let b=l[3*S+0]*x,M=l[3*S+1],R=l[3*S+0]*w;c.push(b,M,R)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let x=y+v*e.length,w=x,S=x+e.length,b=x+e.length+1,M=x+1;r.push(w,S,M),r.push(b,M,S)}this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(o,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ts=class i extends Yo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fn=class i extends st{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let y=0;y<c;y++){let x=y*u-r;p.push(x,-v,0),_.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let y=v+c*m,x=v+c*(m+1),w=v+1+c*(m+1),S=v+1+c*m;f.push(y,x,S),f.push(x,w,S)}this.setIndex(f),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var As=class i extends st{constructor(e=new kn([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Zi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Zi.isClockWise(v)===!0&&(p[g]=v.reverse())}let _=Zi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];f=f.concat(v)}for(let g=0,m=f.length;g<m;g++){let v=f[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=_.length;g<m;g++){let v=_[g],y=v[0]+u,x=v[1]+u,w=v[2]+u;n.push(y,x,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Px(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Px(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var jt=class i extends st{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],y=m/n,x=a+y*o,w=e*Math.cos(x),S=Math.sqrt(e*e-w*w),b=0;m===0&&a===0?b=.5/t:m===n&&l===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let R=M/t,E=s+R*r;u.x=-S*Math.cos(E),u.y=w,u.z=S*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(R+b,1-y),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let y=h[m][v+1],x=h[m][v],w=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&f.push(y,x,S),(m!==n-1||l<Math.PI)&&f.push(x,w,S)}this.setIndex(f),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Un=class i extends st{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new D,f=new D,p=new D;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,y=(s+1)*(_-1)+g,x=(s+1)*_+g;l.push(m,v,x),l.push(v,y,x)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Es=class i extends st{constructor(e=new Qo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new te,h=new D,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2));function _(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),v(),m()}function g(y){h=e.getPointAt(y/t,h);let x=a.normals[y],w=a.binormals[y];for(let S=0;S<=s;S++){let b=S/s*Math.PI*2,M=Math.sin(b),R=-Math.cos(b);l.x=R*x.x+M*w.x,l.y=R*x.y+M*w.y,l.z=R*x.z+M*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let w=(s+1)*(y-1)+(x-1),S=(s+1)*y+(x-1),b=(s+1)*y+x,M=(s+1)*(y-1)+x;p.push(w,S,M),p.push(S,b,M)}}function v(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)c.x=y/t,c.y=x/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Kc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Im(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Im(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=Nr(i[t]);for(let s in n)e[s]=n[s]}return e}function Im(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ix(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var C0={clone:Nr,merge:Bn},Lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lx,this.fragmentShader=Dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=Ix(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jc=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ht=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kt=class extends Ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var sl=class extends Dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=lh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zc=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$c=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Nx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Lm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function kx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qc=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mr,endingEnd:mr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gr:r=e,o=2*t-n;break;case Fo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gr:a=e,l=2*n-t;break;case Fo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*_+.5*p,x=f*g-f*_;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+v*a[c+w]+y*a[l+w]+x*a[u+w];return r}},rl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},eh=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},th=class extends ts{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=f*d+p*2,v=u[m],y=u[m+1],x=e*d+p*2,w=h[x],S=h[x+1],b=Ux(n,t,v,w,s);r[p]=P0(b,_,y,S,g)}return r}};function P0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Fx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ux(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=P0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Fx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ni=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qs(t,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qs(e.times,Array),values:qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Io(e.settings)&&(n.settings={inTangents:qs(e.settings.inTangents,Array),outTangents:qs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new th(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case xr:t=this.InterpolantFactoryMethodLinear;break;case Pc:t=this.InterpolantFactoryMethodSmooth;break;case xd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return Pc;case this.InterpolantFactoryMethodBezier:return xd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Io(this.settings)&&(Dm(this.settings.inTangents,e),Dm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Io(this.settings)&&(Nm(this.settings.inTangents,e),Nm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&yb(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Nm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=xr;var Rs=class extends ni{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=br;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="color";var Cs=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};Cs.prototype.ValueTypeName="number";var nh=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ot.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ui=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName="quaternion";Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends ni{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=br;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="vector";var Is=class{constructor(e="",t=-1,n=[],s=Jh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Bx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ni.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Nx(l);l=Lm(l,1,h),c=Lm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Cs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ox(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Cs;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return al;case"quaternion":return Ui;case"bool":case"boolean":return Rs;case"string":return Ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Bx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ox(i.type);if(i.times===void 0){let n=[],s=[];kx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Io(i.settings)&&(t.settings={inTangents:qs(i.settings.inTangents,Float32Array),outTangents:qs(i.settings.outTangents,Float32Array)}),t}var $i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(km(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!km(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function km(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ih=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},I0=new ih,ns=class{constructor(e){this.manager=e!==void 0?e:I0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s={},Sd=class extends Error{constructor(e,t){super(e),this.response=t}},ka=class extends ns{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$i.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(_s[e]!==void 0){_s[e].push({onLoad:t,onProgress:n,onError:s});return}_s[e]=[],_s[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=_s[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:y,value:x})=>{if(y)m.close();else{_+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let S=0,b=h.length;S<b;S++){let M=h[S];M.onProgress&&M.onProgress(w)}m.enqueue(x),v()}},y=>{m.error(y)})}}});return new Response(g)}else throw new Sd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{$i.add(`file:${e}`,c);let h=_s[e];delete _s[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=_s[e];if(h===void 0)throw this.manager.itemError(e),c;delete _s[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fa=new WeakMap,sh=class extends ns{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$i.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=fa.get(a);u===void 0&&(u=[],fa.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=va("img");function l(){h(),t&&t(this);let u=fa.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}fa.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),$i.remove(`image:${e}`);let d=fa.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}fa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$i.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ar=class extends ns{constructor(e){super(e)}load(e,t,n,s){let r=new bn,a=new sh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Er=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fa=class extends Er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},md=new Ge,Fm=new D,Um=new D,Ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fm),Um.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Um),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){md.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(md,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_a||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(md)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ec=new D,Rc=new Ot,Ji=new D,ol=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ec,Rc,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Rc,Ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ec,Rc,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Rc,Ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ws=new D,Om=new te,Bm=new te,pn=class extends ol{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,t){return this.getViewBounds(e,Om,Bm),t.subVectors(Bm,Om)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wd=class extends Ua{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_r*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},is=class extends Er{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new wd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Td=class extends Ua{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},Bi=class extends Er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Td}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Rr=class extends ol{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ad=class extends Ua{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Ad}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ls=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var gd=new WeakMap,ll=class extends ns{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$i.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{gd.has(a)===!0?(s&&s(gd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return $i.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),gd.set(l,c),$i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$i.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pa=-90,ma=1,Oa=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(pa,ma,e,t);s.layers=this.layers,this.add(s);let r=new pn(pa,ma,e,t);r.layers=this.layers,this.add(r);let a=new pn(pa,ma,e,t);a.layers=this.layers,this.add(a);let o=new pn(pa,ma,e,t);o.layers=this.layers,this.add(o);let l=new pn(pa,ma,e,t);l.layers=this.layers,this.add(l);let c=new pn(pa,ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rh=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ah=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Ot.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Ot.multiplyQuaternionsFlat(e,a,e,t,e,n),Ot.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},rf="\\[\\]\\.:\\/",zx=new RegExp("["+rf+"]","g"),af="[^"+rf+"]",Gx="[^"+rf.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",af),Hx=/(WCOD+)?/.source.replace("WCOD",Gx),Wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",af),qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",af),Xx=new RegExp("^"+Vx+Hx+Wx+qx+"$"),jx=["material","materials","bones","map"],Cc=["__proto__","constructor","prototype"],Ed=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zx,"")}static parseTrackName(e){let t=Xx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cc.includes(n)||Cc.includes(t.objectIndex)||Cc.includes(s)||Cc.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Ed;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:mr,endingEnd:mr};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Kh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case h0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Jh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Yh;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===jh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=gr,s.endingEnd=gr):(e?s.endingStart=this.zeroSlopeAtStart?gr:mr:s.endingStart=Fo,t?s.endingEnd=this.zeroSlopeAtEnd?gr:mr:s.endingEnd=Fo),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Kx=new Float32Array(1),cl=class extends Li{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=s[u],f=d.name,p=h.get(f);if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;p=new ah(Bt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new rl(new Float32Array(2),new Float32Array(2),1,Kx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Is.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Jh),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new oh(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Is.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Rd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function of(i,e,t,n){let s=Yx(n);switch(t){case qd:return i*e;case fh:return i*e/s.components*s.byteLength;case ph:return i*e/s.components*s.byteLength;case $s:return i*e*2/s.components*s.byteLength;case mh:return i*e*2/s.components*s.byteLength;case Xd:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case gh:return i*e*4/s.components*s.byteLength;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gl:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xh:case vh:return Math.max(i,16)*Math.max(e,8)/4;case bh:case _h:return Math.max(i,8)*Math.max(e,8)/2;case yh:case Mh:case wh:case Th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sh:case xl:case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gh:case Vh:case Hh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wh:case qh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _l:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yx(i){switch(i){case si:case Gd:return{byteLength:1,components:1};case Ha:case Vd:case ui:return{byteLength:2,components:1};case uh:case dh:return{byteLength:2,components:4};case zi:case hh:case On:return{byteLength:4,components:1};case Hd:case Wd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Q0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zx(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var $x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,e_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,r_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,o_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,u_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,d_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,__=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,y_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,M_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,S_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E_="gl_FragColor = linearToOutputTexel( gl_FragColor );",R_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,P_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,I_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,N_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,B_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,H_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,W_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Y_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,J_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,av=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ov=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,pv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Av=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Fv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ov=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$v=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ry=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ay=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,dy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,py=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,my=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,by=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_y=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,My=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ty=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ay=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ey=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:$x,alphahash_pars_fragment:Qx,alphamap_fragment:e_,alphamap_pars_fragment:t_,alphatest_fragment:n_,alphatest_pars_fragment:i_,aomap_fragment:s_,aomap_pars_fragment:r_,batching_pars_vertex:a_,batching_vertex:o_,begin_vertex:l_,beginnormal_vertex:c_,bsdfs:h_,iridescence_fragment:u_,bumpmap_pars_fragment:d_,clipping_planes_fragment:f_,clipping_planes_pars_fragment:p_,clipping_planes_pars_vertex:m_,clipping_planes_vertex:g_,color_fragment:b_,color_pars_fragment:x_,color_pars_vertex:__,color_vertex:v_,common:y_,defaultnormal_vertex:M_,displacementmap_pars_vertex:S_,displacementmap_vertex:w_,emissivemap_fragment:T_,emissivemap_pars_fragment:A_,colorspace_fragment:E_,colorspace_pars_fragment:R_,envmap_fragment:C_,envmap_common_pars_fragment:P_,envmap_pars_fragment:I_,envmap_pars_vertex:L_,envmap_physical_pars_fragment:H_,envmap_vertex:D_,fog_vertex:N_,fog_pars_vertex:k_,fog_fragment:F_,fog_pars_fragment:U_,gradientmap_pars_fragment:O_,lightmap_pars_fragment:B_,lights_lambert_fragment:z_,lights_lambert_pars_fragment:G_,lights_pars_begin:V_,lights_toon_fragment:W_,lights_toon_pars_fragment:q_,lights_phong_fragment:X_,lights_phong_pars_fragment:j_,lights_physical_fragment:K_,lights_physical_pars_fragment:Y_,lights_fragment_begin:J_,lights_fragment_maps:Z_,lights_fragment_end:$_,lightprobes_pars_fragment:Q_,logdepthbuf_fragment:ev,logdepthbuf_pars_fragment:tv,logdepthbuf_pars_vertex:nv,logdepthbuf_vertex:iv,map_fragment:sv,map_pars_fragment:rv,map_particle_fragment:av,map_particle_pars_fragment:ov,metalnessmap_fragment:lv,metalnessmap_pars_fragment:cv,morphinstance_vertex:hv,morphcolor_vertex:uv,morphnormal_vertex:dv,morphtarget_pars_vertex:fv,morphtarget_vertex:pv,normal_fragment_begin:mv,normal_fragment_maps:gv,normal_pars_fragment:bv,normal_pars_vertex:xv,normal_vertex:_v,normalmap_pars_fragment:vv,clearcoat_normal_fragment_begin:yv,clearcoat_normal_fragment_maps:Mv,clearcoat_pars_fragment:Sv,iridescence_pars_fragment:wv,opaque_fragment:Tv,packing:Av,premultiplied_alpha_fragment:Ev,project_vertex:Rv,dithering_fragment:Cv,dithering_pars_fragment:Pv,roughnessmap_fragment:Iv,roughnessmap_pars_fragment:Lv,shadowmap_pars_fragment:Dv,shadowmap_pars_vertex:Nv,shadowmap_vertex:kv,shadowmask_pars_fragment:Fv,skinbase_vertex:Uv,skinning_pars_vertex:Ov,skinning_vertex:Bv,skinnormal_vertex:zv,specularmap_fragment:Gv,specularmap_pars_fragment:Vv,tonemapping_fragment:Hv,tonemapping_pars_fragment:Wv,transmission_fragment:qv,transmission_pars_fragment:Xv,uv_pars_fragment:jv,uv_pars_vertex:Kv,uv_vertex:Yv,worldpos_vertex:Jv,background_vert:Zv,background_frag:$v,backgroundCube_vert:Qv,backgroundCube_frag:ey,cube_vert:ty,cube_frag:ny,depth_vert:iy,depth_frag:sy,distance_vert:ry,distance_frag:ay,equirect_vert:oy,equirect_frag:ly,linedashed_vert:cy,linedashed_frag:hy,meshbasic_vert:uy,meshbasic_frag:dy,meshlambert_vert:fy,meshlambert_frag:py,meshmatcap_vert:my,meshmatcap_frag:gy,meshnormal_vert:by,meshnormal_frag:xy,meshphong_vert:_y,meshphong_frag:vy,meshphysical_vert:yy,meshphysical_frag:My,meshtoon_vert:Sy,meshtoon_frag:wy,points_vert:Ty,points_frag:Ay,shadow_vert:Ey,shadow_frag:Ry,sprite_vert:Cy,sprite_frag:Py},Tl=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ni(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Ir});r.uniforms.tEquirect.value=t;let a=new Ut(s,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=Qt),new Oa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},eu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Oa(1,10,null),this._boxMesh=new Ut(new Ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ds||e.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=D0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=L0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tu(i,e,t){return new Tl(i,{minFilter:ii,generateMipmaps:e,type:ui,colorSpace:Xn,depthBuffer:t})}function ja(i,e,t){return new bi({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Tn,blending:Ir,depthTest:!1,depthWrite:!1})}function L0(i){return ja(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function D0(i){return ja(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Iy=256,N0=256,Ly=512,hf=class{constructor(e){this._cubeMapGenerator=new eu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ml(6/r),16),Iy),o=Math.min(2*a,N0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tu(a,!1,!1),n.texture.minFilter=Qt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Dy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ds||e.mapping===Zs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ml(s),N0),Ly);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Dy(){return ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Se={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},os={basic:{uniforms:Bn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Bn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Bn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Bn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Bn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new ge(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Bn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Bn([Se.points,Se.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Bn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Bn([Se.common,Se.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Bn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Bn([Se.sprite,Se.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Bn([Se.common,Se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Bn([Se.lights,Se.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};os.physical={uniforms:Bn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var $h={r:0,b:0,g:0},Ny=new Ge,eg=new et;eg.set(-1,0,0,0,1,0,0,0,1);function ky(i,e,t,n,s,r){let a=new ge(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let b=S.mapping;(b===Ds||b===Zs||b===ul||b===dl)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(w):S=e.get(S)}return S}function g(w){let S=w.background,b=f.get(w);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(w,b));let M=w.backgroundBlurriness;if(b.texture!==S||b.version!==S.pmremVersion||b.blurriness!==M){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new hf(i)),b.renderTarget=p.fromTexture(S,M,b.renderTarget),b.texture!==S&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),S.addEventListener("dispose",b.onTextureDispose),b.texture=S),b.version=S.pmremVersion,b.blurriness=M}return b.renderTarget.texture}function m(w){let S=!1,b=_(w);b===null?y(a,o):b&&b.isColor&&(y(b,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,S){let b=_(S);b&&b.isCubeTexture?(c===void 0&&(c=new Ut(new Ni(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Nr(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(eg),c.material.toneMapped=pt.getTransfer(b.colorSpace)!==Ft,(h!==b||u!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ut(new Fn(2,2),new bi({name:"BackgroundMaterial",uniforms:Nr(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=pt.getTransfer(b.colorSpace)!==Ft,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,S){w.getRGB($h,sf(i)),t.buffers.color.setClear($h.r,$h.g,$h.b,S,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:m,addToRenderList:v,dispose:x}}function Fy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,N,I,U,O){let W=!1,V=u(P,U,I,N);r!==V&&(r=V,c(r.object)),W=f(P,U,I,O),W&&p(P,U,I,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(P,N,I,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,N,I,U){let O=U.wireframe===!0,W=n[N.id];W===void 0&&(W={},n[N.id]=W);let V=P.isInstancedMesh===!0?P.id:0,Z=W[V];Z===void 0&&(Z={},W[V]=Z);let X=Z[I.id];X===void 0&&(X={},Z[I.id]=X);let ne=X[O];return ne===void 0&&(ne=d(l()),X[O]=ne),ne}function d(P){let N=[],I=[],U=[];for(let O=0;O<t;O++)N[O]=0,I[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:U,object:P,attributes:{},index:null}}function f(P,N,I,U){let O=r.attributes,W=N.attributes,V=0,Z=I.getAttributes();for(let X in Z)if(Z[X].location>=0){let de=O[X],Ae=W[X];if(Ae===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Ae=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Ae=P.instanceColor)),de===void 0||de.attribute!==Ae||Ae&&de.data!==Ae.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function p(P,N,I,U){let O={},W=N.attributes,V=0,Z=I.getAttributes();for(let X in Z)if(Z[X].location>=0){let de=W[X];de===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(de=P.instanceColor));let Ae={};Ae.attribute=de,de&&de.data&&(Ae.data=de.data),O[X]=Ae,V++}r.attributes=O,r.attributesNum=V,r.index=U}function _(){let P=r.newAttributes;for(let N=0,I=P.length;N<I;N++)P[N]=0}function g(P){m(P,0)}function m(P,N){let I=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;I[P]=1,U[P]===0&&(i.enableVertexAttribArray(P),U[P]=1),O[P]!==N&&(i.vertexAttribDivisor(P,N),O[P]=N)}function v(){let P=r.newAttributes,N=r.enabledAttributes;for(let I=0,U=N.length;I<U;I++)N[I]!==P[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function y(P,N,I,U,O,W,V){V===!0?i.vertexAttribIPointer(P,N,I,O,W):i.vertexAttribPointer(P,N,I,U,O,W)}function x(P,N,I,U){_();let O=U.attributes,W=I.getAttributes(),V=N.defaultAttributeValues;for(let Z in W){let X=W[Z];if(X.location>=0){let ne=O[Z];if(ne===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor)),ne!==void 0){let de=ne.normalized,Ae=ne.itemSize,tt=e.get(ne);if(tt===void 0)continue;let K=tt.buffer,_e=tt.type,Re=tt.bytesPerElement,Ve=_e===i.INT||_e===i.UNSIGNED_INT||ne.gpuType===hh;if(ne.isInterleavedBufferAttribute){let ve=ne.data,He=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Yt=ne.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Xe=0;Xe<X.locationSize;Xe++)m(X.location+Xe,ve.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Xe=0;Xe<X.locationSize;Xe++)g(X.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Xe=0;Xe<X.locationSize;Xe++)y(X.location+Xe,Ae/X.locationSize,_e,de,He*Re,(Yt+Ae/X.locationSize*Xe)*Re,Ve)}else{if(ne.isInstancedBufferAttribute){for(let ve=0;ve<X.locationSize;ve++)m(X.location+ve,ne.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ve=0;ve<X.locationSize;ve++)g(X.location+ve);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ve=0;ve<X.locationSize;ve++)y(X.location+ve,Ae/X.locationSize,_e,de,Ae*Re,Ae/X.locationSize*ve*Re,Ve)}}else if(V!==void 0){let de=V[Z];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(X.location,de);break;case 3:i.vertexAttrib3fv(X.location,de);break;case 4:i.vertexAttrib4fv(X.location,de);break;default:i.vertexAttrib1fv(X.location,de)}}}}v()}function w(){R();for(let P in n){let N=n[P];for(let I in N){let U=N[I];for(let O in U){let W=U[O];for(let V in W)h(W[V].object),delete W[V];delete U[O]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let I in N){let U=N[I];for(let O in U){let W=U[O];for(let V in W)h(W[V].object),delete W[V];delete U[O]}}delete n[P.id]}function b(P){for(let N in n){let I=n[N];for(let U in I){let O=I[U];if(O[P.id]===void 0)continue;let W=O[P.id];for(let V in W)h(W[V].object),delete W[V];delete O[P.id]}}}function M(P){for(let N in n){let I=n[N],U=P.isInstancedMesh===!0?P.id:0,O=I[U];if(O!==void 0){for(let W in O){let V=O[W];for(let Z in V)h(V[Z].object),delete V[Z];delete O[W]}delete I[U],Object.keys(I).length===0&&delete n[N]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Uy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Oy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==vi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let M=b===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==si&&b!==On&&!M&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,maxSamples:w,samples:S}}function By(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ci,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,y=v*4,x=m.clippingState||null;l.value=x,x=h(p,d,y,f);for(let w=0;w!==y;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,x=f;y!==_;++y,x+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var k0=256,zy=3,Gy=20,tg=256,ng=16,Vy=3,Hy=new D,Wy=new ge,Xa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Hy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Wy));let g=new Oa(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(k0,Ml(e))}_fromTexture(e,t){e.mapping===Ds||e.mapping===Zs?this._setSize(e.image.length===0?k0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tu(e,!1,!1),n=Math.log2(e)-zy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qy(),this._integrationMaterial=Xy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ng);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Vy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(tg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function qy(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xy(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ng}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jy(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ky(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ul||f===dl)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Tl(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ul||f===dl,_=f===Ds||f===Zs;if(p||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Xa(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Xa(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ul?d.mapping=Ds:f===dl&&(d.mapping=Zs),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Yy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function Jy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,y=g.count>=65535?Aa:Ta,x=new y(Math.ceil(v/3)*6,1),w=x.array;if(_!==null){let b=_.array;m=_.version;for(let M=0,R=0;M<v;M+=3){let E=b[M+0],P=b[M+1],N=b[M+2];w[R++]=E,w[R++]=P,w[R++]=P,w[R++]=N,w[R++]=N,w[R++]=E}}else{m=g.version;for(let b=0,M=0;b<v;b+=3){let R=b+0,E=b+1,P=b+2;w[M++]=R,w[M++]=E,w[M++]=E,w[M++]=P,w[M++]=P,w[M++]=R}}x.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,x)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Zy(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $y(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qy(i,e,t){let n=new WeakMap,s=new ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let x=o.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*w*4*u),b=new Bo(S,x,w,u);b.type=On,b.needsUpdate=!0;let M=y*4;for(let E=0;E<u;E++){let P=g[E],N=m[E],I=v[E],U=x*w*4*E;for(let O=0;O<P.count;O++){let W=O*M;f===!0&&(s.fromBufferAttribute(P,O),S[U+W+0]=s.x,S[U+W+1]=s.y,S[U+W+2]=s.z,S[U+W+3]=0),p===!0&&(s.fromBufferAttribute(N,O),S[U+W+4]=s.x,S[U+W+5]=s.y,S[U+W+6]=s.z,S[U+W+7]=0),_===!0&&(s.fromBufferAttribute(I,O),S[U+W+8]=s.x,S[U+W+9]=s.y,S[U+W+10]=s.z,S[U+W+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new te(x,w)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function e1(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var t1={[Nd]:"LINEAR_TONE_MAPPING",[kd]:"REINHARD_TONE_MAPPING",[Fd]:"CINEON_TONE_MAPPING",[hl]:"ACES_FILMIC_TONE_MAPPING",[Od]:"AGX_TONE_MAPPING",[Bd]:"NEUTRAL_TONE_MAPPING",[Ud]:"CUSTOM_TONE_MAPPING"};function n1(i,e,t,n,s,r){let a=new jn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new st;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let u=new Jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ut(h,u),f=new Rr(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,y=[],x=!1,w=performance.now();this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),l!==null&&l.setSize(S,b);for(let M=0;M<y.length;M++){let R=y[M];R.setSize&&R.setSize(S,b)}},this.setEffects=function(S){y=S,x=y.length>0&&y[0].isRenderPass===!0;let b=a.width,M=a.height;y.length>0&&o===null&&(o=new jn(b,M,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new jn(b,M,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&y.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ms(b,M),r===!0&&(c.format=ss,c.type=Dr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<y.length;E++){let P=y[E];P.setSize&&P.setSize(b,M),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,b){if(g||S.toneMapping===_i&&y.length===0)return!1;if(v=b,b!==null){let M=b.width,R=b.height;(a.width!==M||a.height!==R)&&this.setSize(M,R)}return x===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=_i,!0},this.hasRenderPass=function(){return x},this.end=function(S){S.toneMapping=m,g=!0;let b=performance.now(),M=(b-w)/1e3;w=b;let R=a,E=o;for(let P=0;P<y.length;P++){let N=y[P];N.enabled!==!1&&(N.render(S,E,R,M),N.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,u.defines={},pt.getTransfer(p)===Ft&&(u.defines.SRGB_TRANSFER="");let P=t1[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(v),S.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ig=new bn,sg=new Ms(1,1),rg=new jo(1),ag=new Bo,og=new Gc,lg=new Xo,F0=[],U0=[],O0=new Float32Array(16),B0=new Float32Array(9),z0=new Float32Array(4);function Ka(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=F0[s];if(r===void 0&&(r=new Float32Array(s),F0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function iu(i,e){let t=U0[e];t===void 0&&(t=new Int32Array(e),U0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function i1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function o1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;z0.set(n),i.uniformMatrix2fv(this.addr,!1,z0),_n(t,n)}}function l1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;B0.set(n),i.uniformMatrix3fv(this.addr,!1,B0),_n(t,n)}}function c1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;O0.set(n),i.uniformMatrix4fv(this.addr,!1,O0),_n(t,n)}}function h1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function p1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function su(i){return i.version===0&&(i.compareFunction=Jd,i.needsUpdate=!0),i}function x1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=su(sg):r=ig,t.setTexture2D(e||r,s)}function _1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||og,s)}function v1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=su(rg):r=lg,t.setTextureCube(e||r,s)}function y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ag,s)}function M1(i){switch(i){case 5126:return i1;case 35664:return s1;case 35665:return r1;case 35666:return a1;case 35674:return o1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return d1;case 35669:case 35673:return f1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return y1}}function S1(i,e){i.uniform1fv(this.addr,e)}function w1(i,e){let t=Ka(e,this.size,2);i.uniform2fv(this.addr,t)}function T1(i,e){let t=Ka(e,this.size,3);i.uniform3fv(this.addr,t)}function A1(i,e){let t=Ka(e,this.size,4);i.uniform4fv(this.addr,t)}function E1(i,e){let t=Ka(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function R1(i,e){let t=Ka(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function C1(i,e){let t=Ka(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function P1(i,e){i.uniform1iv(this.addr,e)}function I1(i,e){i.uniform2iv(this.addr,e)}function L1(i,e){i.uniform3iv(this.addr,e)}function D1(i,e){i.uniform4iv(this.addr,e)}function N1(i,e){i.uniform1uiv(this.addr,e)}function k1(i,e){i.uniform2uiv(this.addr,e)}function F1(i,e){i.uniform3uiv(this.addr,e)}function U1(i,e){i.uniform4uiv(this.addr,e)}function O1(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=su(sg):a=ig;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function B1(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||og,r[a])}function z1(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=su(rg):a=lg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function G1(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ag,r[a])}function V1(i){switch(i){case 5126:return S1;case 35664:return w1;case 35665:return T1;case 35666:return A1;case 35674:return E1;case 35675:return R1;case 35676:return C1;case 5124:case 35670:return P1;case 35667:case 35671:return I1;case 35668:case 35672:return L1;case 35669:case 35673:return D1;case 5125:return N1;case 36294:return k1;case 36295:return F1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return G1}}var uf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=M1(t.type)}},df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V1(t.type)}},ff=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},lf=/(\w+)(\])?(\[|\.)?/g;function G0(i,e){i.seq.push(e),i.map[e.id]=e}function H1(i,e,t){let n=i.name,s=n.length;for(lf.lastIndex=0;;){let r=lf.exec(n),a=lf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){G0(t,c===void 0?new uf(o,i,e):new df(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ff(o),G0(t,u)),t=u}}}var qa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);H1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function V0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var W1=37297,q1=0;function X1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var H0=new et;function j1(i){pt._getMatrix(H0,pt.workingColorSpace,i);let e=`mat3( ${H0.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Uo:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function W0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+X1(i.getShaderSource(e),o)}else return r}function K1(i,e){let t=j1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y1={[Nd]:"Linear",[kd]:"Reinhard",[Fd]:"Cineon",[hl]:"ACESFilmic",[Od]:"AgX",[Bd]:"Neutral",[Ud]:"Custom"};function J1(i,e){let t=Y1[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qh=new D;function Z1(){pt.getLuminanceCoefficients(Qh);let i=Qh.x.toFixed(4),e=Qh.y.toFixed(4),t=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function Q1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function eM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function wl(i){return i!==""}function q0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function X0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tM=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(i){return i.replace(tM,nM)}function nM(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pf(t)}var iM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j0(i){return i.replace(iM,sM)}function sM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function K0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var rM={[Pr]:"SHADOWMAP_TYPE_PCF",[Ba]:"SHADOWMAP_TYPE_VSM"};function aM(i){return rM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var oM={[Zs]:"ENVMAP_MODE_REFRACTION"};function lM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":oM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cM={[lh]:"ENVMAP_BLENDING_MULTIPLY",[o0]:"ENVMAP_BLENDING_MIX",[l0]:"ENVMAP_BLENDING_ADD"};function hM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cM[i.combine]||"ENVMAP_BLENDING_NONE"}function uM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=aM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lM(t),u=hM(t),d=$1(t),f=Q1(r),p=s.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(wl).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(wl).join(`
`),g.length>0&&(g+=`
`)):(_=[K0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),g=[K0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?rt.tonemapping_pars_fragment:"",t.toneMapping!==_i?J1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,K1("linearToOutputTexel",t.outputColorSpace),Z1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wl).join(`
`)),a=pf(a),a=q0(a,t),a=X0(a,t),o=pf(o),o=q0(o,t),o=X0(o,t),a=j0(a),o=j0(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===$d?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+a,y=m+g+o,x=V0(s,s.VERTEX_SHADER,v),w=V0(s,s.FRAGMENT_SHADER,y);s.attachShader(p,x),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(x)||"",I=s.getShaderInfoLog(w)||"",U=P.trim(),O=N.trim(),W=I.trim(),V=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,w);else{let X=W0(s,x,"vertex"),ne=W0(s,w,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+X+`
`+ne)}else U!==""?Ue("WebGLProgram: Program Info Log:",U):(O===""||W==="")&&(Z=!1);Z&&(E.diagnostics={runnable:V,programLog:U,vertexShader:{log:O,prefix:_},fragmentShader:{log:W,prefix:g}})}s.deleteShader(x),s.deleteShader(w),b=new qa(s,p),M=eM(s,p)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,W1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=w,this}var dM=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gf(e),t.set(e,n)),n}},gf=class{constructor(e){this.id=dM++,this.code=e,this.usedTimes=0}};function fM(i){return i===$s||i===xl||i===_l}function pM(i,e,t,n,s,r){let a=new zo,o=new mf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,R,E,P,N){let I=E.fog,U=P.geometry,O=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?E.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,V=e.get(b.envMap||O,W),Z=d[b.type],X=n.precision;b.precision!==null&&(X=n.getMaxPrecision(b.precision),X!==b.precision&&Ue("WebGLProgram.getParameters:",b.precision,"not supported, using",X,"instead."));let ne=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,de=ne!==void 0?ne.length:0,Ae=0;U.morphAttributes.position!==void 0&&(Ae=1),U.morphAttributes.normal!==void 0&&(Ae=2),U.morphAttributes.color!==void 0&&(Ae=3);let tt,K,_e,Re;if(Z){let Me=os[Z];tt=Me.vertexShader,K=Me.fragmentShader}else{tt=b.vertexShader,K=b.fragmentShader;let Me=o.getVertexShaderStage(b),lt=o.getFragmentShaderStage(b);o.update(b,Me,lt),_e=Me.id,Re=lt.id}let Ve=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),He=P.isInstancedMesh===!0,Yt=P.isBatchedMesh===!0,Xe=!!b.map,ft=!!b.matcap,At=!!V,ee=At&&V.isPMREMTexture===!0,he=!!b.aoMap,oe=!!b.lightMap,Ee=!!b.bumpMap&&b.wireframe===!1,be=!!b.normalMap,it=!!b.displacementMap,Be=!!b.emissiveMap,bt=!!b.metalnessMap,Mt=!!b.roughnessMap,Lt=b.anisotropy>0,F=b.clearcoat>0,un=b.diffuseRoughness>0,xt=b.dispersion>0,Gt=b.retroreflectivity>0,le=b.iridescence>0,sn=b.sheen>0,je=b.transmission>0,Qe=Lt&&!!b.anisotropyMap,C=F&&!!b.clearcoatMap,T=F&&!!b.clearcoatNormalMap,z=F&&!!b.clearcoatRoughnessMap,ie=un&&!!b.diffuseRoughnessMap,$=le&&!!b.iridescenceMap,ce=le&&!!b.iridescenceThicknessMap,fe=sn&&!!b.sheenColorMap,Y=sn&&!!b.sheenRoughnessMap,J=!!b.specularMap,ue=!!b.specularColorMap,Ie=!!b.specularIntensityMap,L=je&&!!b.transmissionMap,j=je&&!!b.thicknessMap,se=!!b.gradientMap,ae=!!b.alphaMap,xe=b.alphaTest>0,ye=!!b.alphaHash,Je=!!b.extensions,re=_i;b.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(re=i.toneMapping);let at=ee?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Fe={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:tt,fragmentShader:K,defines:b.defines,customVertexShaderID:_e,customFragmentShaderID:Re,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:X,batching:Yt,batchingColor:Yt&&P._colorsTexture!==null,instancing:He,instancingColor:He&&P.instanceColor!==null,instancingMorph:He&&P.morphTexture!==null,outputColorSpace:Ve===null?i.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Xe,matcap:ft,envMap:At,envMapMode:At&&V.mapping,envMapPMREM:ee,envMapMaxLod:ee?at.length-1:null,envMapSize:ee?at[0].width:null,aoMap:he,lightMap:oe,bumpMap:Ee,normalMap:be,displacementMap:it,emissiveMap:Be,normalMapObjectSpace:be&&b.normalMapType===d0,normalMapTangentSpace:be&&b.normalMapType===yl,packedNormalMap:be&&b.normalMapType===yl&&fM(b.normalMap.format),metalnessMap:bt,roughnessMap:Mt,anisotropy:Lt,anisotropyMap:Qe,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:z,diffuseRoughness:un,diffuseRoughnessMap:ie,dispersion:xt,retroreflection:Gt,iridescence:le,iridescenceMap:$,iridescenceThicknessMap:ce,sheen:sn,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:J,specularColorMap:ue,specularIntensityMap:Ie,transmission:je,transmissionMap:L,thicknessMap:j,gradientMap:se,opaque:b.transparent===!1&&b.blending===za&&b.alphaToCoverage===!1,alphaMap:ae,alphaTest:xe,alphaHash:ye,combine:b.combine,mapUv:Xe&&f(b.map.channel),aoMapUv:he&&f(b.aoMap.channel),lightMapUv:oe&&f(b.lightMap.channel),bumpMapUv:Ee&&f(b.bumpMap.channel),normalMapUv:be&&f(b.normalMap.channel),displacementMapUv:it&&f(b.displacementMap.channel),emissiveMapUv:Be&&f(b.emissiveMap.channel),metalnessMapUv:bt&&f(b.metalnessMap.channel),roughnessMapUv:Mt&&f(b.roughnessMap.channel),anisotropyMapUv:Qe&&f(b.anisotropyMap.channel),clearcoatMapUv:C&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(b.sheenRoughnessMap.channel),specularMapUv:J&&f(b.specularMap.channel),specularColorMapUv:ue&&f(b.specularColorMap.channel),specularIntensityMapUv:Ie&&f(b.specularIntensityMap.channel),transmissionMapUv:L&&f(b.transmissionMap.channel),thicknessMapUv:j&&f(b.thicknessMap.channel),alphaMapUv:ae&&f(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(be||Lt),vertexNormals:!!U.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(Xe||ae),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||U.attributes.normal===void 0&&be===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Xe&&b.map.isVideoTexture===!0&&pt.getTransfer(b.map.colorSpace)===Ft,decodeVideoTextureEmissive:Be&&b.emissiveMap.isVideoTexture===!0&&pt.getTransfer(b.emissiveMap.colorSpace)===Ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rt,flipSided:b.side===Tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Je&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&b.extensions.multiDraw===!0||Yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function _(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(M,b),m(M,b)),M.push(b.customProgramCacheKey),M.join()}function g(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapPMREM),b.push(M.envMapMaxLod),b.push(M.envMapSize),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.diffuseRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.numSunLights),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numSunLightShadows),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbeGrids),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function m(b,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let M=d[b.type],R;if(M){let E=os[M];R=C0.clone(E.uniforms)}else R=b.uniforms;return R}function y(b,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new uM(i,M,b,s),c.push(R),h.set(M,R)),R}function x(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:S}}function mM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Y0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function J0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,f,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let y=o(d,f,p,_,g,m);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function c(d,f,p,_,g,m){let v=o(d,f,p,_,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||gM),n.length>1&&n.sort(f||Y0),s.length>1&&s.sort(f||Y0)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function bM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new J0,i.set(n,[a])):s>=r.length?(a=new J0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function xM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new ge};break;case"SpotLight":t={position:new D,direction:new D,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function _M(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var vM=0;function yM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function MM(i){let e=new xM,t=_M(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ge,a=new Ge;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,v=0,y=0,x=0,w=0,S=0,b=0,M=0,R=0;c.sort(yM);for(let P=0,N=c.length;P<N;P++){let I=c[P],U=I.color,O=I.intensity,W=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===$s?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*O,u+=U.g*O,d+=U.b*O;else if(I.isSunLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,ne=t.get(I);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=ne,n.sunShadowMap[p]=V;let de=X.getViewportCount();for(let Ae=0;Ae<de;Ae++)n.sunShadowMatrix[_+Ae]=X.getMatrix(Ae),n.sunShadowCascade[_+Ae]=X._cascadeData[Ae];_+=de,p++}n.sun[f]=Z,f++}else if(I.isDirectionalLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,ne=t.get(I);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,n.directionalShadow[g]=ne,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=I.shadow.matrix,w++}n.directional[g]=Z,g++}else if(I.isSpotLight){let Z=e.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(U).multiplyScalar(O),Z.distance=W,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[v]=Z;let X=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,X.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[v]=X.matrix,I.castShadow){let ne=t.get(I);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,n.spotShadow[v]=ne,n.spotShadowMap[v]=V,b++}v++}else if(I.isRectAreaLight){let Z=e.get(I);Z.color.copy(U).multiplyScalar(O),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=Z,y++}else if(I.isPointLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let X=I.shadow,ne=t.get(I);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,ne.shadowCameraNear=X.camera.near,ne.shadowCameraFar=X.camera.far,n.pointShadow[m]=ne,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=Z,m++}else if(I.isHemisphereLight){let Z=e.get(I);Z.skyColor.copy(I.color).multiplyScalar(O),Z.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[x]=Z,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==y||E.hemiLength!==x||E.numSunShadows!==p||E.numDirectionalShadows!==w||E.numPointShadows!==S||E.numSpotShadows!==b||E.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=g,E.pointLength=m,E.spotLength=v,E.rectAreaLength=y,E.hemiLength=x,E.numSunShadows=p,E.numDirectionalShadows=w,E.numPointShadows=S,E.numSpotShadows=b,E.numSpotMaps=M,n.version=vM++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let x=c[v];if(x.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),u++}else if(x.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(x.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Z0(i){let e=new MM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function SM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Z0(i),e.set(s,[o])):r>=a.length?(o=new Z0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var wM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,AM=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],EM=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],$0=new Ge,Sl=new D,cf=new D;function RM(i,e,t){let n=new Js,s=new te,r=new te,a=new ht,o=new Zc,l=new $c,c={},h=t.maxTextureSize,u={[xi]:Tn,[Tn]:xi,[Rt]:Rt},d=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:wM,fragmentShader:TM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new st;p.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ut(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let m=this.type;this.render=function(S,b,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Vm&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ir),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=m!==this.type;I&&b.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=S.length;U<O;U++){let W=S[U],V=W.shadow;if(V===void 0){Ue("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Z=V.getFrameExtents();s.multiply(Z),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,V.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ba){if(W.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new jn(s.x,s.y,{format:$s,type:ui,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new Ms(s.x,s.y,On),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=Qi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Xt,V.map.depthTexture.magFilter=Xt}else W.isPointLight?(V.map=new Tl(s.x),V.map.depthTexture=new jo(s.x,zi)):(V.map=new jn(s.x,s.y),V.map.depthTexture=new Ms(s.x,s.y,zi)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=Qi,this.type===Pr?(V.map.depthTexture.compareFunction=X?Yd:Kd,V.map.depthTexture.minFilter=Qt,V.map.depthTexture.magFilter=Qt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Xt,V.map.depthTexture.magFilter=Xt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ne=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,M);let de=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let Ae=0;Ae<ne;Ae++){let tt=V.getCamera(Ae);if(W.isPointLight){let K=V.camera,_e=V.matrix,Re=W.distance||K.far;Re!==K.far&&(K.far=Re,K.updateProjectionMatrix()),Sl.setFromMatrixPosition(W.matrixWorld),K.position.copy(Sl),cf.copy(K.position),cf.add(AM[Ae]),K.up.copy(EM[Ae]),K.lookAt(cf),K.updateMatrixWorld(),_e.makeTranslation(-Sl.x,-Sl.y,-Sl.z),$0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix($0,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(V.map),i.clear());let K=V.getViewport(Ae);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(a)}n=V.getFrustum(Ae),x(b,M,tt,W,de,this.type)}V.isPointLightShadow!==!0&&this.type===Ba&&v(V,M),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,E,P)};function v(S,b){let M=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new jn(s.x,s.y,{format:$s,type:ui}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,M,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,M,f,_,null)}function y(S,b,M,R){let E=null,P=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)E=P;else if(E=M.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=E.uuid,I=b.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let O=U[I];O===void 0&&(O=E.clone(),U[I]=O,b.addEventListener("dispose",w)),E=O}if(E.visible=b.visible,E.wireframe=b.wireframe,R===Ba?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:u[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=M}return E}function x(S,b,M,R,E,P){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Ba)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let U=e.update(S),O=S.material;if(Array.isArray(O)){let W=U.groups;for(let V=0,Z=W.length;V<Z;V++){let X=W[V],ne=O[X.materialIndex];if(ne&&ne.visible){let de=y(S,ne,R,P);S.onBeforeShadow(i,S,b,M,U,de,X),i.renderBufferDirect(M,null,U,de,S,X),S.onAfterShadow(i,S,b,M,U,de,X)}}}else if(O.visible){let W=y(S,O,R,P);S.onBeforeShadow(i,S,b,M,U,W,null),i.renderBufferDirect(M,null,U,W,S,null),S.onAfterShadow(i,S,b,M,U,W,null)}}let I=S.children;for(let U=0,O=I.length;U<O;U++)x(I[U],b,M,R,E,P)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let R=c[M],E=S.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function CM(i,e){function t(){let L=!1,j=new ht,se=null,ae=new ht(0,0,0,0);return{setMask:function(xe){se!==xe&&!L&&(i.colorMask(xe,xe,xe,xe),se=xe)},setLocked:function(xe){L=xe},setClear:function(xe,ye,Je,re,at){at===!0&&(xe*=re,ye*=re,Je*=re),j.set(xe,ye,Je,re),ae.equals(j)===!1&&(i.clearColor(xe,ye,Je,re),ae.copy(j))},reset:function(){L=!1,se=null,ae.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,se=null,ae=null,xe=null;return{setReversed:function(ye){if(j!==ye){let Je=e.get("EXT_clip_control");ye?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),j=ye;let re=xe;xe=null,this.setClear(re)}},getReversed:function(){return j},setTest:function(ye){ye?ve(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(ye){se!==ye&&!L&&(i.depthMask(ye),se=ye)},setFunc:function(ye){if(j&&(ye=M0[ye]),ae!==ye){switch(ye){case Lc:i.depthFunc(i.NEVER);break;case Dc:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case ba:i.depthFunc(i.LEQUAL);break;case kc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case Oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=ye}},setLocked:function(ye){L=ye},setClear:function(ye){xe!==ye&&(xe=ye,j&&(ye=1-ye),i.clearDepth(ye))},reset:function(){L=!1,se=null,ae=null,xe=null,j=!1}}}function s(){let L=!1,j=null,se=null,ae=null,xe=null,ye=null,Je=null,re=null,at=null;return{setTest:function(Fe){L||(Fe?ve(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(Fe){j!==Fe&&!L&&(i.stencilMask(Fe),j=Fe)},setFunc:function(Fe,Me,lt){(se!==Fe||ae!==Me||xe!==lt)&&(i.stencilFunc(Fe,Me,lt),se=Fe,ae=Me,xe=lt)},setOp:function(Fe,Me,lt){(ye!==Fe||Je!==Me||re!==lt)&&(i.stencilOp(Fe,Me,lt),ye=Fe,Je=Me,re=lt)},setLocked:function(Fe){L=Fe},setClear:function(Fe){at!==Fe&&(i.clearStencil(Fe),at=Fe)},reset:function(){L=!1,j=null,se=null,ae=null,xe=null,ye=null,Je=null,re=null,at=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,y=null,x=null,w=null,S=null,b=null,M=new ge(0,0,0),R=0,E=!1,P=null,N=null,I=null,U=null,O=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=Z>=2);let ne=null,de={},Ae=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),K=new ht().fromArray(Ae),_e=new ht().fromArray(tt);function Re(L,j,se,ae){let xe=new Uint8Array(4),ye=i.createTexture();i.bindTexture(L,ye),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<se;Je++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(j+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ye}let Ve={};Ve[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(ba),be(!1),it(Cd),ve(i.CULL_FACE),oe(Ir);function ve(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function He(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Yt(L,j){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===j&&d[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),d[i.DRAW_FRAMEBUFFER]=j,d[i.READ_FRAMEBUFFER]=j,!0):d[L]===j?!1:(i.bindFramebuffer(L,j),d[L]=j,!0)}function Xe(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function ft(L,j){let se=p,ae=!1;if(L){se=f.get(j),se===void 0&&(se=[],f.set(j,se));let xe=L.textures;if(se.length!==xe.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Je=xe.length;ye<Je;ye++)se[ye]=i.COLOR_ATTACHMENT0+ye;se.length=xe.length,ae=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,ae=!0);ae&&i.drawBuffers(se)}function At(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let ee={[Lr]:i.FUNC_ADD,[Wm]:i.FUNC_SUBTRACT,[qm]:i.FUNC_REVERSE_SUBTRACT};ee[Xm]=i.MIN,ee[jm]=i.MAX;let he={[Km]:i.ZERO,[Ym]:i.ONE,[Jm]:i.SRC_COLOR,[Ld]:i.SRC_ALPHA,[n0]:i.SRC_ALPHA_SATURATE,[e0]:i.DST_COLOR,[$m]:i.DST_ALPHA,[Zm]:i.ONE_MINUS_SRC_COLOR,[Dd]:i.ONE_MINUS_SRC_ALPHA,[t0]:i.ONE_MINUS_DST_COLOR,[Qm]:i.ONE_MINUS_DST_ALPHA,[i0]:i.CONSTANT_COLOR,[s0]:i.ONE_MINUS_CONSTANT_COLOR,[r0]:i.CONSTANT_ALPHA,[a0]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(L,j,se,ae,xe,ye,Je,re,at,Fe){if(L===Ir){g===!0&&(He(i.BLEND),g=!1);return}if(g===!1&&(ve(i.BLEND),g=!0),L!==Hm){if(L!==m||Fe!==E){if((v!==Lr||w!==Lr)&&(i.blendEquation(i.FUNC_ADD),v=Lr,w=Lr),Fe)switch(L){case za:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ga:i.blendFunc(i.ONE,i.ONE);break;case Pd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Id:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",L);break}else switch(L){case za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pd:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Id:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",L);break}y=null,x=null,S=null,b=null,M.set(0,0,0),R=0,m=L,E=Fe}return}xe=xe||j,ye=ye||se,Je=Je||ae,(j!==v||xe!==w)&&(i.blendEquationSeparate(ee[j],ee[xe]),v=j,w=xe),(se!==y||ae!==x||ye!==S||Je!==b)&&(i.blendFuncSeparate(he[se],he[ae],he[ye],he[Je]),y=se,x=ae,S=ye,b=Je),(re.equals(M)===!1||at!==R)&&(i.blendColor(re.r,re.g,re.b,at),M.copy(re),R=at),m=L,E=!1}function Ee(L,j){L.side===Rt?He(i.CULL_FACE):ve(i.CULL_FACE);let se=L.side===Tn;j&&(se=!se),be(se),L.blending===za&&L.transparent===!1?oe(Ir):oe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ae=L.stencilWrite;o.setTest(ae),ae&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function it(L){L!==zm?(ve(i.CULL_FACE),L!==N&&(L===Cd?i.cullFace(i.BACK):L===Gm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),N=L}function Be(L){L!==I&&(V&&i.lineWidth(L),I=L)}function bt(L,j,se){L?(ve(i.POLYGON_OFFSET_FILL),(U!==j||O!==se)&&(U=j,O=se,a.getReversed()&&(j=-j,se=-se),i.polygonOffset(j,se))):He(i.POLYGON_OFFSET_FILL)}function Mt(L){L?ve(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function Lt(L){L===void 0&&(L=i.TEXTURE0+W-1),ne!==L&&(i.activeTexture(L),ne=L)}function F(L,j,se){se===void 0&&(ne===null?se=i.TEXTURE0+W-1:se=ne);let ae=de[se];ae===void 0&&(ae={type:void 0,texture:void 0},de[se]=ae),(ae.type!==L||ae.texture!==j)&&(ne!==se&&(i.activeTexture(se),ne=se),i.bindTexture(L,j||Ve[L]),ae.type=L,ae.texture=j)}function un(){let L=de[ne];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function Gt(){try{i.compressedTexImage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function le(){try{i.texSubImage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function sn(){try{i.texSubImage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function je(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function z(){try{i.texImage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function ie(){try{i.texImage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function $(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function ce(L,j){u[L]!==j&&(i.pixelStorei(L,j),u[L]=j)}function fe(L){K.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function Y(L){_e.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),_e.copy(L))}function J(L,j){let se=c.get(j);se===void 0&&(se=new WeakMap,c.set(j,se));let ae=se.get(L);ae===void 0&&(ae=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,ae,ae),se.set(L,ae))}function ue(L,j,se){let xe=c.get(j).get(L);l[xe]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,se),l[xe]=se)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ne=null,de={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,y=null,x=null,w=null,S=null,b=null,M=new ge(0,0,0),R=0,E=!1,P=null,N=null,I=null,U=null,O=null,K.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:He,bindFramebuffer:Yt,getBoundFramebuffer:Xe,drawBuffers:ft,useProgram:At,setBlending:oe,setMaterial:Ee,setFlipSided:be,setCullFace:it,setLineWidth:Be,setPolygonOffset:bt,setScissorTest:Mt,activeTexture:Lt,bindTexture:F,unbindTexture:un,compressedTexImage2D:xt,compressedTexImage3D:Gt,texImage2D:z,texImage3D:ie,pixelStorei:ce,getParameter:$,updateUBOMapping:J,uniformBlockBinding:ue,texStorage2D:C,texStorage3D:T,texSubImage2D:le,texSubImage3D:sn,compressedTexSubImage2D:je,compressedTexSubImage3D:Qe,scissor:fe,viewport:Y,reset:Ie}}function PM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return g?new OffscreenCanvas(C,T):va("canvas")}function v(C,T,z){let ie=1,$=Qe(C);if(($.width>z||$.height>z)&&(ie=z/Math.max($.width,$.height)),ie<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(ie*$.width),fe=Math.floor(ie*$.height);d===void 0&&(d=m(ce,fe));let Y=T?m(ce,fe):d;return Y.width=ce,Y.height=fe,Y.getContext("2d").drawImage(C,0,0,ce,fe),Ue("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ce+"x"+fe+")."),Y}else return"data"in C&&Ue("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function y(C){return C.type===On&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function x(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,T,z,ie,$,ce=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8),z===i.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),z===i.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),T===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8),z===i.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),z===i.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),T===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),T===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),T===i.RGB&&(z===i.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),z===i.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),T===i.RGBA){let J=ce?Uo:pt.getTransfer($);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=J===Ft?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),z===i.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(C,T){let z;return C?T===null||T===zi||T===Dr?z=i.DEPTH24_STENCIL8:T===On?z=i.DEPTH32F_STENCIL8:T===Ha&&(z=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===zi||T===Dr?z=i.DEPTH_COMPONENT24:T===On?z=i.DEPTH_COMPONENT32F:T===Ha&&(z=i.DEPTH_COMPONENT16),z}function M(C,T){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xt&&C.minFilter!==Qt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),_.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function P(C){I(C.target)}function N(C){U(C.target)}function I(C){C.removeEventListener("dispose",P),E(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function U(C){C.removeEventListener("dispose",N),E(C),Z(C)}function O(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):I(T))}p.clear(),u.clear()}function W(C){let T=n.get(C);if(T.__webglInit===void 0)return;let z=C.source,ie=f.get(z);if(ie){let $=ie[T.__cacheKey];$.usedTimes--,$.usedTimes===0&&V(C),Object.keys(ie).length===0&&f.delete(z)}n.remove(C)}function V(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let z=C.source,ie=f.get(z);delete ie[T.__cacheKey],a.memory.textures--}function Z(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&I(z),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let ce=0;ce<T.__webglFramebuffer[$].length;ce++)i.deleteFramebuffer(T.__webglFramebuffer[$][ce]);else i.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)i.deleteFramebuffer(T.__webglFramebuffer[$]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ie=C.textures;for(let $=0,ce=ie.length;$<ce;$++){let fe=n.get(ie[$]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(ie[$])}n.remove(C)}let X=0;function ne(){X=0}function de(){return X}function Ae(C){X=C}function tt(){let C=X;return C>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function K(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function _e(C,T){let z=n.get(C);if(C.isVideoTexture&&sn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let ie=C.image;if(ie===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(z,C,T);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+T)}function Re(C,T){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){oe(z,C,T);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+T)}function Ve(C,T){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){oe(z,C,T);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+T)}function ve(C,T){let z=n.get(C);if(C.version>0&&z.__version!==C.version){Ee(z,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+T)}let He={[Sn]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},Yt={[Xt]:i.NEAREST,[Va]:i.NEAREST_MIPMAP_NEAREST,[fl]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[ch]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Xe={[p0]:i.NEVER,[Jd]:i.ALWAYS,[m0]:i.LESS,[Kd]:i.LEQUAL,[g0]:i.EQUAL,[Yd]:i.GEQUAL,[b0]:i.GREATER,[x0]:i.NOTEQUAL};function ft(C,T){let z=T.magFilter,ie=T.minFilter;if(T.type===On&&T.format!==Qi&&T.format!==ss&&e.has("OES_texture_float_linear")===!1&&((z!==Xt||ie!==Xt&&ie!==Va)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Xt,ie=ie!==Xt&&ie!==Qt&&T.mipmaps.length>0?Va:Xt),i.texParameteri(C,i.TEXTURE_WRAP_S,He[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,He[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,He[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Yt[z]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Yt[ie]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Xt||T.minFilter!==fl&&T.minFilter!==ii||T.type===On&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function At(C,T){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P),R(T));let ie=T.source,$=f.get(ie);$===void 0&&($={},f.set(ie,$));let ce=K(T);if(ce!==C.__cacheKey){$[ce]===void 0&&($[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),$[ce].usedTimes++;let fe=$[C.__cacheKey];fe!==void 0&&($[C.__cacheKey].usedTimes--,fe.usedTimes===0&&V(T)),C.__cacheKey=ce,C.__webglTexture=$[ce].texture}return z}function ee(C,T,z){return Math.floor(Math.floor(C/z)/T)}function he(C,T,z,ie){let ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,z,ie,T.data);else{ce.sort((Ie,L)=>Ie.start-L.start);let fe=0;for(let Ie=1;Ie<ce.length;Ie++){let L=ce[fe],j=ce[Ie],se=L.start+L.count,ae=ee(j.start,T.width,4),xe=ee(L.start,T.width,4);j.start<=se+1&&ae===xe&&ee(j.start+j.count-1,T.width,4)===ae?L.count=Math.max(L.count,j.start+j.count-L.start):(++fe,ce[fe]=j)}ce.length=fe+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ie=0,L=ce.length;Ie<L;Ie++){let j=ce[Ie],se=Math.floor(j.start/4),ae=Math.ceil(j.count/4),xe=se%T.width,ye=Math.floor(se/T.width),Je=ae,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,xe,ye,Je,re,z,ie,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function oe(C,T,z){let ie=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=i.TEXTURE_3D);let $=At(C,T),ce=T.source;t.bindTexture(ie,C.__webglTexture,i.TEXTURE0+z);let fe=n.get(ce);if(ce.version!==fe.__version||$===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let re=pt.getPrimaries(pt.workingColorSpace),at=T.colorSpace===Ns?null:pt.getPrimaries(T.colorSpace),Fe=T.colorSpace===Ns||re===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let J=v(T.image,!1,s.maxTextureSize);J=je(T,J);let ue=r.convert(T.format,T.colorSpace),Ie=r.convert(T.type),L=S(T.internalFormat,ue,Ie,T.normalized,T.colorSpace,T.isVideoTexture);ft(ie,T);let j,se=T.mipmaps,ae=T.isVideoTexture!==!0,xe=fe.__version===void 0||$===!0,ye=ce.dataReady,Je=M(T,J);if(T.isDepthTexture)L=b(T.format===ss,T.type),xe&&(ae?t.texStorage2D(i.TEXTURE_2D,1,L,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,ue,Ie,null));else if(T.isDataTexture)if(se.length>0){ae&&xe&&t.texStorage2D(i.TEXTURE_2D,Je,L,se[0].width,se[0].height);for(let re=0,at=se.length;re<at;re++)j=se[re],ae?ye&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,j.width,j.height,ue,Ie,j.data):t.texImage2D(i.TEXTURE_2D,re,L,j.width,j.height,0,ue,Ie,j.data);T.generateMipmaps=!1}else ae?(xe&&t.texStorage2D(i.TEXTURE_2D,Je,L,J.width,J.height),ye&&he(T,J,ue,Ie)):t.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,ue,Ie,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,L,se[0].width,se[0].height,J.depth);for(let re=0,at=se.length;re<at;re++)if(j=se[re],T.format!==vi)if(ue!==null)if(ae){if(ye)if(T.layerUpdates.size>0){let Fe=of(j.width,j.height,T.format,T.type);for(let Me of T.layerUpdates){let lt=j.data.subarray(Me*Fe/j.data.BYTES_PER_ELEMENT,(Me+1)*Fe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Me,j.width,j.height,1,ue,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,j.width,j.height,J.depth,ue,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,L,j.width,j.height,J.depth,0,j.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,j.width,j.height,J.depth,ue,Ie,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,L,j.width,j.height,J.depth,0,ue,Ie,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&xe&&t.texStorage2D(i.TEXTURE_2D,Je,L,se[0].width,se[0].height);for(let re=0,at=se.length;re<at;re++)j=se[re],T.format!==vi?ue!==null?ae?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,j.width,j.height,ue,j.data):t.compressedTexImage2D(i.TEXTURE_2D,re,L,j.width,j.height,0,j.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ye&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,j.width,j.height,ue,Ie,j.data):t.texImage2D(i.TEXTURE_2D,re,L,j.width,j.height,0,ue,Ie,j.data)}else if(T.isDataArrayTexture)if(ae){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,L,J.width,J.height,J.depth),ye)if(T.layerUpdates.size>0){let re=of(J.width,J.height,T.format,T.type);for(let at of T.layerUpdates){let Fe=J.data.subarray(at*re/J.data.BYTES_PER_ELEMENT,(at+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,J.width,J.height,1,ue,Ie,Fe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,Ie,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,ue,Ie,J.data);else if(T.isData3DTexture)ae?(xe&&t.texStorage3D(i.TEXTURE_3D,Je,L,J.width,J.height,J.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,Ie,J.data)):t.texImage3D(i.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,ue,Ie,J.data);else if(T.isFramebufferTexture){if(xe)if(ae)t.texStorage2D(i.TEXTURE_2D,Je,L,J.width,J.height);else{let re=J.width,at=J.height;for(let Fe=0;Fe<Je;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,L,re,at,0,ue,Ie,null),re>>=1,at>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==re){re.appendChild(J),u.add(T),re.onpaint=lt=>{let dn=lt.changedElements;for(let Ai of u)dn.includes(Ai.image)&&(Ai.needsUpdate=!0)},re.requestPaint();return}let at;try{at=re.getElementImageDefaultSize(J)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;re.requestPaint();return}let Fe=Math.ceil(at.width),Me=Math.ceil(at.height);if(Fe===0||Me===0)return;(xe||C.__width!==Fe||C.__height!==Me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,Me,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Fe,C.__height=Me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Fe,height:Me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(ae&&xe){let re=Qe(se[0]);t.texStorage2D(i.TEXTURE_2D,Je,L,re.width,re.height)}for(let re=0,at=se.length;re<at;re++)j=se[re],ae?ye&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ue,Ie,j):t.texImage2D(i.TEXTURE_2D,re,L,ue,Ie,j);T.generateMipmaps=!1}else if(ae){if(xe){let re=Qe(J);t.texStorage2D(i.TEXTURE_2D,Je,L,re.width,re.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ie,J)}else t.texImage2D(i.TEXTURE_2D,0,L,ue,Ie,J);y(T)&&T.mipmapsAutoUpdate===!0&&x(ie),fe.__version=ce.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ee(C,T,z){if(T.image.length!==6)return;let ie=At(C,T),$=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let ce=n.get($);if($.version!==ce.__version||ie===!0){t.activeTexture(i.TEXTURE0+z);let fe=pt.getPrimaries(pt.workingColorSpace),Y=T.colorSpace===Ns?null:pt.getPrimaries(T.colorSpace),J=T.colorSpace===Ns||fe===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ue=T.isCompressedTexture||T.image[0].isCompressedTexture,Ie=T.image[0]&&T.image[0].isDataTexture,L=[];for(let Me=0;Me<6;Me++)!ue&&!Ie?L[Me]=v(T.image[Me],!0,s.maxCubemapSize):L[Me]=Ie?T.image[Me].image:T.image[Me],L[Me]=je(T,L[Me]);let j=L[0],se=r.convert(T.format,T.colorSpace),ae=r.convert(T.type),xe=S(T.internalFormat,se,ae,T.normalized,T.colorSpace),ye=T.isVideoTexture!==!0,Je=ce.__version===void 0||ie===!0,re=$.dataReady,at=M(T,j);ft(i.TEXTURE_CUBE_MAP,T);let Fe;if(T.isDepthTexture){if(xe=b(T.format===ss,T.type),Je)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,j.width,j.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,xe,j.width,j.height,0,se,ae,null)}else if(ue){ye&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,xe,j.width,j.height);for(let Me=0;Me<6;Me++){Fe=L[Me].mipmaps;for(let lt=0;lt<Fe.length;lt++){let dn=Fe[lt];T.format!==vi?se!==null?ye?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt,0,0,dn.width,dn.height,se,dn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt,xe,dn.width,dn.height,0,dn.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt,0,0,dn.width,dn.height,se,ae,dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt,xe,dn.width,dn.height,0,se,ae,dn.data)}}}else{if(Fe=T.mipmaps,ye&&Je){Fe.length>0&&at++;let Me=Qe(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,xe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ie){ye?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,L[Me].width,L[Me].height,se,ae,L[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,xe,L[Me].width,L[Me].height,0,se,ae,L[Me].data);for(let lt=0;lt<Fe.length;lt++){let Ai=Fe[lt].image[Me].image;ye?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt+1,0,0,Ai.width,Ai.height,se,ae,Ai.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt+1,xe,Ai.width,Ai.height,0,se,ae,Ai.data)}}else{ye?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,se,ae,L[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,xe,se,ae,L[Me]);for(let lt=0;lt<Fe.length;lt++){let dn=Fe[lt];ye?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt+1,0,0,se,ae,dn.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,lt+1,xe,se,ae,dn.image[Me])}}}y(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ce.__version=$.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function be(C,T,z,ie,$,ce){let fe=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),J=S(z.internalFormat,fe,Y,z.normalized,z.colorSpace),ue=n.get(T),Ie=n.get(z);if(Ie.__renderTarget=T,!ue.__hasExternalTextures){let L=Math.max(1,T.width>>ce),j=Math.max(1,T.height>>ce);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,ce,J,L,j,T.depth,0,fe,Y,null):t.texImage2D($,ce,J,L,j,0,fe,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),le(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,$,Ie.__webglTexture,0,Gt(T)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,$,Ie.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(C,T,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let ie=T.depthTexture,$=ie&&ie.isDepthTexture?ie.type:null,ce=b(T.stencilBuffer,$),fe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(T),ce,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(T),ce,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ce,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,C)}else{let ie=T.textures;for(let $=0;$<ie.length;$++){let ce=ie[$],fe=r.convert(ce.format,ce.colorSpace),Y=r.convert(ce.type),J=S(ce.internalFormat,fe,Y,ce.normalized,ce.colorSpace);le(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(T),J,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(T),J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(C,T,z){let ie=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(T.depthTexture);$.__renderTarget=T;let ce=ie?T.depthTexture.image[0]:T.depthTexture.image;(!$.__webglTexture||ce.width!==T.width||ce.height!==T.height)&&(ce.width=T.width,ce.height=T.height,T.depthTexture.needsUpdate=!0),ie?ve(T.depthTexture,0):_e(T.depthTexture,0);let fe=$.__webglTexture,Y=Gt(T),J=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ue=T.depthTexture.format===ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Qi)le(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,J,fe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ue,J,fe,0);else if(T.depthTexture.format===ss)le(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,J,fe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ue,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(C){let T=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ie=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let $=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",$)};ie.addEventListener("dispose",$),T.__depthDisposeCallback=$}T.__boundDepthTexture=ie}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(z)for(let ie=0;ie<6;ie++)Be(T.__webglFramebuffer[ie],C,ie);else C.texture.mipmaps.length>0?Be(T.__webglFramebuffer[0],C,0):Be(T.__webglFramebuffer,C,0);else if(z){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=i.createRenderbuffer(),it(T.__webglDepthbuffer[ie],C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ce)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),it(T.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(C,T,z){let ie=n.get(C);T!==void 0&&be(ie.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&bt(C)}function Lt(C){let T=C.texture,z=n.get(C),ie=n.get(T);C.addEventListener("dispose",N),R(C);let $=C.textures,ce=C.isWebGLCubeRenderTarget===!0,fe=$.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=T.version,a.memory.textures++),ce){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let J=0;J<T.mipmaps.length;J++)z.__webglFramebuffer[Y][J]=i.createFramebuffer()}else z.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(T.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)z.__webglFramebuffer[Y]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Y=0,J=$.length;Y<J;Y++){let ue=n.get($[Y]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&le(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){let J=$[Y];z.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);let ue=r.convert(J.format,J.colorSpace),Ie=r.convert(J.type),L=S(J.internalFormat,ue,Ie,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),j=Gt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),it(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),ft(i.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)be(z.__webglFramebuffer[Y][J],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else be(z.__webglFramebuffer[Y],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,J=$.length;Y<J;Y++){let ue=$[Y],Ie=n.get(ue),L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Ie.__webglTexture),ft(L,ue),be(z.__webglFramebuffer,C,ue,i.COLOR_ATTACHMENT0+Y,L,0),y(ue)&&x(L)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ie.__webglTexture),ft(Y,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)be(z.__webglFramebuffer[J],C,T,i.COLOR_ATTACHMENT0,Y,J);else be(z.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,Y,0);y(T)?x(Y):T.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&bt(C)}function F(C){let T=C.textures;for(let z=0,ie=T.length;z<ie;z++){let $=T[z];if(y($)&&$.mipmapsAutoUpdate===!0){let ce=w(C),fe=n.get($).__webglTexture;t.bindTexture(ce,fe),x(ce),t.unbindTexture()}}}let un=[];function xt(C){if(C.samples>0){if(le(C)===!1){let T=C.textures,z=C.width,ie=C.height,$=i.COLOR_BUFFER_BIT,ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(C),Y=T.length>1;if(Y)for(let ue=0;ue<T.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<T.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ie=n.get(T[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,z,ie,0,0,z,ie,$,i.NEAREST),l===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&un.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ue=0;ue<T.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ie=n.get(T[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Gt(C){return Math.min(s.maxSamples,C.samples)}function le(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function sn(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function je(C,T){let z=C.colorSpace,ie=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Xn&&z!==Ns&&(pt.getTransfer(z)===Ft?(ie!==vi||$!==si)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",z)),T}function Qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=ne,this.getTextureUnits=de,this.setTextureUnits=Ae,this.setTexture2D=_e,this.setTexture2DArray=Re,this.setTexture3D=Ve,this.setTextureCube=ve,this.rebindTextures=Mt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=le,this.dispose=O}function IM(i,e){function t(n,s=Ns){let r,a=pt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===uh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gd)return i.BYTE;if(n===Vd)return i.SHORT;if(n===Ha)return i.UNSIGNED_SHORT;if(n===hh)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===qd)return i.ALPHA;if(n===Xd)return i.RGB;if(n===vi)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===fh)return i.RED;if(n===ph)return i.RED_INTEGER;if(n===$s)return i.RG;if(n===mh)return i.RG_INTEGER;if(n===gh)return i.RGBA_INTEGER;if(n===pl||n===ml||n===gl||n===bl)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bh||n===xh||n===_h||n===vh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yh||n===Mh||n===Sh||n===wh||n===Th||n===xl||n===Ah)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yh||n===Mh)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wh)return r.COMPRESSED_R11_EAC;if(n===Th)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xl)return r.COMPRESSED_RG11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Eh||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===kh||n===Fh||n===Uh||n===Oh||n===Bh||n===zh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ch)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ph)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ih)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gh||n===Vh||n===Hh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gh)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wh||n===qh||n===_l||n===Xh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var LM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bi({vertexShader:LM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new bf,m={},v=t.getContextAttributes(),y=null,x=null,w=[],S=[],b=new te,M=null,R=null,E=new pn;E.viewport=new ht;let P=new pn;P.viewport=new ht;let N=[E,P],I=new rh,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let _e=w[K];return _e===void 0&&(_e=new Sa,w[K]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(K){let _e=w[K];return _e===void 0&&(_e=new Sa,w[K]=_e),_e.getGripSpace()},this.getHand=function(K){let _e=w[K];return _e===void 0&&(_e=new Sa,w[K]=_e),_e.getHandSpace()};function W(K){let _e=S.indexOf(K.inputSource);if(_e===-1)return;let Re=w[_e];Re!==void 0&&(Re.update(K.inputSource,K.frame,c||a),Re.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<w.length;K++){let _e=S[K];_e!==null&&(S[K]=null,w[K].disconnect(_e))}U=null,O=null,g.reset();for(let K in m)delete m[K];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,x=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ve=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?ss:Qi,Ve=v.stencil?Dr:zi);let He={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new jn(d.textureWidth,d.textureHeight,{format:vi,type:si,depthTexture:new Ms(d.textureWidth,d.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new jn(f.framebufferWidth,f.framebufferHeight,{format:vi,type:si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(K){for(let _e=0;_e<K.removed.length;_e++){let Re=K.removed[_e],Ve=S.indexOf(Re);Ve>=0&&(S[Ve]=null,w[Ve].disconnect(Re))}for(let _e=0;_e<K.added.length;_e++){let Re=K.added[_e],Ve=S.indexOf(Re);if(Ve===-1){for(let He=0;He<w.length;He++)if(He>=S.length){S.push(Re),Ve=He;break}else if(S[He]===null){S[He]=Re,Ve=He;break}if(Ve===-1)break}let ve=w[Ve];ve&&ve.connect(Re)}}function X(K,_e){_e===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(_e.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let _e=K.near,Re=K.far;g.texture!==null&&(g.depthNear>0&&(_e=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),I.near=P.near=E.near=_e,I.far=P.far=E.far=Re,(U!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,O=I.far),I.layers.mask=K.layers.mask|6,E.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Ve=K.parent,ve=I.cameras;X(I,Ve);for(let He=0;He<ve.length;He++)X(ve[He],Ve);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),ne(K,I,Ve)};function ne(K,_e,Re){Re===null?K.matrix.copy(_e.matrixWorld):(K.matrix.copy(Re.matrixWorld),K.matrix.invert(),K.matrix.multiply(_e.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(_e.projectionMatrix),K.projectionMatrixInverse.copy(_e.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=_r*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(K){return m[K]};let de=null;function Ae(K,_e){if(h=_e.getViewerPose(c||a),p=_e,h!==null){let Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ve=!1;Re.length!==I.cameras.length&&(I.cameras.length=0,Ve=!0);for(let Xe=0;Xe<Re.length;Xe++){let ft=Re[Xe],At=null;if(f!==null)At=f.getViewport(ft);else{let he=u.getViewSubImage(d,ft);At=he.viewport,Xe===0&&(e.setRenderTargetTextures(x,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(x))}let ee=N[Xe];ee===void 0&&(ee=new pn,ee.layers.enable(Xe),ee.viewport=new ht,N[Xe]=ee),ee.matrix.fromArray(ft.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ft.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(At.x,At.y,At.width,At.height),Xe===0&&(I.matrix.copy(ee.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ve===!0&&I.cameras.push(ee)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Xe=u.getDepthInformation(Re[0]);Xe&&Xe.isValid&&Xe.texture&&g.init(Xe,s.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Xe=0;Xe<Re.length;Xe++){let ft=Re[Xe].camera;if(ft){let At=m[ft];At||(At=new Ko,m[ft]=At);let ee=u.getCameraImage(ft);At.sourceTexture=ee}}}}for(let Re=0;Re<w.length;Re++){let Ve=S[Re],ve=w[Re];Ve!==null&&ve!==void 0&&ve.update(Ve,_e,c||a)}de&&de(K,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),p=null}let tt=new Q0;tt.setAnimationLoop(Ae),this.setAnimationLoop=function(K){de=K},this.dispose=function(){}}},NM=new Ge,cg=new et;cg.set(-1,0,0,0,1,0,0,0,1);function kM(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,sf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,y,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),y=v.envMap,x=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(NM.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function FM(i,e,t,n){let s={},r={};function a(v,y){let x=y.program;n.uniformBlockBinding(v,x,s[v.id])}function o(v,y){let x=s[v.id];x===void 0&&(p(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(v,w);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let y=i.createBuffer(),x=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],x=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,b=x.length;S<b;S++){let M=x[S];if(Array.isArray(M))for(let R=0,E=M.length;R<E;R++)h(M[R],S,R,w);else h(M,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,x,w){if(d(v,y,x,w)===!0){let S=v.__offset,b=v.value;if(Array.isArray(b)){let M=0;for(let R=0;R<b.length;R++){let E=b[R],P=_(E,!0);u(E,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,y,x){typeof v=="number"||typeof v=="boolean"?y[x]=v:v.isMatrix3?(y[x]=v.elements[0],y[x+1]=v.elements[1],y[x+2]=v.elements[2],y[x+3]=0,y[x+4]=v.elements[3],y[x+5]=v.elements[4],y[x+6]=v.elements[5],y[x+7]=0,y[x+8]=v.elements[6],y[x+9]=v.elements[7],y[x+10]=v.elements[8],y[x+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-x),x):v.toArray(y,x)}function d(v,y,x,w){let S=v.value,b=y+"_"+x;if(Array.isArray(S)){w[b]===void 0&&(w[b]=[]);let M=w[b],R=!1;for(let E=0;E<S.length;E++)f(S[E],M,E)===!0&&(R=!0);return R}return f(S,w,b)}function f(v,y,x){if(y[x]===void 0)return typeof v=="number"||typeof v=="boolean"?y[x]=v:ArrayBuffer.isView(v)?y[x]=v.slice():y[x]=v.clone(),!0;{let w=y[x];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let y=v.uniforms,x=0,w=16;for(let b=0,M=y.length;b<M;b++){let R=Array.isArray(y[b])?y[b]:[y[b]];for(let E=0,P=R.length;E<P;E++){let N=R[E],I=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(y[b])||Array.isArray(N.value),O=x;for(let V=0,Z=I.length;V<Z;V++){let X=I[V],ne=_(X,U),de=x%w,Ae=de%ne.boundary,tt=de+Ae;x+=Ae,tt!==0&&w-tt<ne.storage&&(x+=w-tt),V===0&&(O=x),x+=ne.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((x-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let S=x%w;return S>0&&(x+=w-S),v.__size=x,v.__cache={},this}function _(v,y){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(v){let y=v.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var UM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function OM(){return as===null&&(as=new es(UM,16,16,$s,ui),as.name="DFG_LUT",as.minFilter=Qt,as.magFilter=Qt,as.wrapS=Qn,as.wrapT=Qn,as.generateMipmaps=!1,as.needsUpdate=!0),as}var nu=class{constructor(e={}){let{canvas:t=_0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=si}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,g=new Set([gh,mh,ph]),m=new Set([si,zi,Ha,Dr,uh,dh]),v=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,b=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,N=null,I=null,U=null,O=null;this._outputColorSpace=Nt;let W=0,V=0,Z=null,X=-1,ne=null,de=new ht,Ae=new ht,tt=null,K=new ge(0),_e=0,Re=t.width,Ve=t.height,ve=1,He=null,Yt=null,Xe=new ht(0,0,Re,Ve),ft=new ht(0,0,Re,Ve),At=!1,ee=new Js,he=new Vc,oe=!1,Ee=!1,be=new Ge,it=new D,Be=new ht,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Lt(){return Z===null?ve:1}let F=n;function un(A,k){return t.getContext(A,k)}let xt,Gt,le,sn,je,Qe,C,T,z,ie,$,ce,fe,Y,J,ue,Ie,L,j,se,ae,xe,ye;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),F===null){let k="webgl2";if(F=un(k,A),F===null)throw un(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(A){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ke("WebGLRenderer: "+A.message),A}function Je(){xt=new Yy(F),xt.init(),ae=new IM(F,xt),Gt=new Oy(F,xt,e,ae),le=new CM(F,xt),Gt.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),I=F.createFramebuffer(),U=F.createFramebuffer(),O=F.createFramebuffer(),sn=new $y(F),je=new mM,Qe=new PM(F,xt,le,je,Gt,ae,sn),C=new Ky(E),T=new Zx(F),xe=new Fy(F,T),z=new Jy(F,T,sn,xe),ie=new e1(F,z,T,xe,sn),L=new Qy(F,Gt,Qe),J=new By(je),$=new pM(E,C,xt,Gt,xe,J),ce=new kM(E,je),fe=new bM,Y=new SM(xt),Ie=new ky(E,C,le,ie,p,l),ue=new RM(E,ie,Gt),ye=new FM(F,sn,Gt,le),j=new Uy(F,xt,sn),se=new Zy(F,xt,sn),sn.programs=$.programs,E.capabilities=Gt,E.extensions=xt,E.properties=je,E.renderLists=fe,E.shadowMap=ue,E.state=le,E.info=sn}_!==si&&(R=new n1(_,t.width,t.height,o,s,r));let re=new xf(E,F);this.xr=re,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A===void 0||A===ve||(ve=A,this.setSize(Re,Ve,!1))},this.getSize=function(A){return A.set(Re,Ve)},this.setSize=function(A,k,q=!0){if(re.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=A,Ve=k,t.width=Math.floor(A*ve),t.height=Math.floor(k*ve),q===!0&&(t.style.width=A+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(Re*ve,Ve*ve).floor()},this.setDrawingBufferSize=function(A,k,q){Re=A,Ve=k,ve=q,t.width=Math.floor(A*q),t.height=Math.floor(k*q),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(_===si){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(de)},this.getViewport=function(A){return A.copy(Xe)},this.setViewport=function(A,k,q,G){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,k,q,G),le.viewport(de.copy(Xe).multiplyScalar(Lt()).round())},this.getScissor=function(A){return A.copy(ft)},this.setScissor=function(A,k,q,G){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,k,q,G),le.scissor(Ae.copy(ft).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(A){le.setScissorTest(At=A)},this.setOpaqueSort=function(A){He=A},this.setTransparentSort=function(A){Yt=A},this.getClearColor=function(A){return A.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,q=!0){let G=0;if(A){let H=!1;if(Z!==null){let pe=Z.texture.format;H=g.has(pe)}if(H){let pe=Z.texture.type,De=m.has(pe),me=Ie.getClearColor(),we=Ie.getClearAlpha(),ze=me.r,Ze=me.g,St=me.b;De?(v[0]=ze,v[1]=Ze,v[2]=St,v[3]=we,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=ze,y[1]=Ze,y[2]=St,y[3]=we,F.clearBufferiv(F.COLOR,0,y))}else G|=F.COLOR_BUFFER_BIT}k&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),R!==null&&R.dispose(),Ie.dispose(),fe.dispose(),Y.dispose(),Qe.dispose(),je.dispose(),C.dispose(),ie.dispose(),z.dispose(),xe.dispose(),ye.dispose(),$.dispose(),re.dispose(),re.removeEventListener("sessionstart",Dp),re.removeEventListener("sessionend",Np),or.stop()};function at(A){A.preventDefault(),Oo("WebGLRenderer: Context Lost."),P=!0}function Fe(){Oo("WebGLRenderer: Context Restored."),P=!1;let A=sn.autoReset,k=ue.enabled,q=ue.autoUpdate,G=ue.needsUpdate,H=ue.type;Je(),sn.autoReset=A,ue.enabled=k,ue.autoUpdate=q,ue.needsUpdate=G,ue.type=H}function Me(A){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function lt(A){let k=A.target;k.removeEventListener("dispose",lt),dn(k)}function dn(A){Ai(A),je.remove(A)}function Ai(A){let k=je.get(A).programs;k!==void 0&&(k.forEach(function(q){$.releaseProgram(q)}),(A.isShaderMaterial||A.isNodeMaterial)&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,q,G,H,pe){k===null&&(k=bt);let De=H.isMesh&&H.matrixWorld.determinantAffine()<0,me=gb(A,k,q,G,H);le.setMaterial(G,De);let we=q.index,ze=1;if(G.wireframe===!0){if(we=z.getWireframeAttribute(q),we===void 0)return;ze=2}let Ze=q.drawRange,St=q.attributes.position,ke=Ze.start*ze,_t=(Ze.start+Ze.count)*ze;pe!==null&&(ke=Math.max(ke,pe.start*ze),_t=Math.min(_t,(pe.start+pe.count)*ze)),we!==null?(ke=Math.max(ke,0),_t=Math.min(_t,we.count)):St!=null&&(ke=Math.max(ke,0),_t=Math.min(_t,St.count));let rn=_t-ke;if(rn<0||rn===1/0)return;xe.setup(H,G,me,q,we);let qt,Vt=j;if(we!==null&&(qt=T.get(we),Vt=se,Vt.setIndex(qt)),H.isMesh)G.wireframe===!0?(le.setLineWidth(G.wireframeLinewidth*Lt()),Vt.setMode(F.LINES)):Vt.setMode(F.TRIANGLES);else if(H.isLine){let Cn=G.linewidth;Cn===void 0&&(Cn=1),le.setLineWidth(Cn*Lt()),H.isLineSegments?Vt.setMode(F.LINES):H.isLineLoop?Vt.setMode(F.LINE_LOOP):Vt.setMode(F.LINE_STRIP)}else H.isPoints?Vt.setMode(F.POINTS):H.isSprite&&Vt.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Cn=H._multiDrawStarts,Ne=H._multiDrawCounts,Wn=H._multiDrawCount,Dt=we?T.get(we).bytesPerElement:1,lr=je.get(G).currentProgram.getUniforms();for(let Pn=0;Pn<Wn;Pn++)lr.setValue(F,"_gl_DrawID",Pn),Vt.render(Cn[Pn]/Dt,Ne[Pn])}else if(H.isInstancedMesh)Vt.renderInstances(ke,rn,H.count);else if(q.isInstancedBufferGeometry){let Cn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ne=Math.min(q.instanceCount,Cn);Vt.renderInstances(ke,rn,Ne)}else Vt.render(ke,rn)};function Lp(A,k,q,G){N!==null&&A.isNodeMaterial&&N.setObject(G,A),oe===!0&&J.setState(A,q,!1),A.transparent===!0&&A.side===Rt&&A.forceSinglePass===!1?(A.side=Tn,A.needsUpdate=!0,bo(A,k,G),A.side=xi,A.needsUpdate=!0,bo(A,k,G),A.side=Rt):bo(A,k,G)}this.compile=function(A,k,q=null){q===null&&(q=A),N!==null&&N.renderStart(A,k,q),S=Y.get(q),S.init(k),M.push(S),q.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),A!==q&&A.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Ee=this.localClippingEnabled,oe=J.init(this.clippingPlanes,Ee),oe===!0&&J.setGlobalState(this.clippingPlanes,k),N!==null&&ue.render(S.state.shadowsArray,q,k);let G=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let De=0;De<pe.length;De++){let me=pe[De];Lp(me,q,k,H),G.add(me)}else Lp(pe,q,k,H),G.add(pe)}),S=M.pop(),N!==null&&N.renderEnd(),G},this.compileAsync=function(A,k,q=null){let G=this.compile(A,k,q);return new Promise(H=>{function pe(){if(G.forEach(function(De){let we=je.get(De).currentProgram;(we===void 0||we.isReady())&&G.delete(De)}),G.size===0){H(A);return}setTimeout(pe,10)}xt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Bu=null;function pb(A){Bu&&Bu(A)}function Dp(){or.stop()}function Np(){or.start()}let or=new Q0;or.setAnimationLoop(pb),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(A){Bu=A,re.setAnimationLoop(A),A===null?or.stop():or.start()},re.addEventListener("sessionstart",Dp),re.addEventListener("sessionend",Np),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(A,k);let q=re.enabled===!0&&re.isPresenting===!0,G=R!==null&&(Z===null||q)&&R.begin(E,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(k),k=re.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,k,Z),S=Y.get(A,M.length),S.init(k),S.state.textureUnits=Qe.getTextureUnits(),M.push(S),be.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?he.setFromArrayCamera(k):ee.setFromProjectionMatrix(be,mi,k.reversedDepth),Ee=this.localClippingEnabled,oe=J.init(this.clippingPlanes,Ee),w=fe.get(A,b.length),w.init(),b.push(w),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let De=E.xr.getDepthSensingMesh();De!==null&&zu(De,k,-1/0,E.sortObjects)}zu(A,k,0,E.sortObjects),w.finish(),N!==null&&N.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(He,Yt),Mt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Mt&&Ie.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),oe===!0&&J.beginShadows();let H=S.state.shadowsArray;if(ue.render(H,A,k),oe===!0&&J.endShadows(),(G&&R.hasRenderPass())===!1){let De=w.opaque,me=w.transmissive;if(S.setupLights(),k.isArrayCamera){let we=k.cameras;if(me.length>0)for(let ze=0,Ze=we.length;ze<Ze;ze++){let St=we[ze];Fp(De,me,A,St)}Mt&&Ie.render(A);for(let ze=0,Ze=we.length;ze<Ze;ze++){let St=we[ze];kp(w,A,St,St.viewport)}}else me.length>0&&Fp(De,me,A,k),Mt&&Ie.render(A),kp(w,A,k)}Z!==null&&V===0&&(Qe.updateMultisampleRenderTarget(Z),Qe.updateRenderTargetMipmap(Z)),G&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,k),xe.resetDefaultState(),X=-1,ne=null,M.pop(),M.length>0?(S=M[M.length-1],Qe.setTextureUnits(S.state.textureUnits),oe===!0&&J.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,N!==null&&N.renderEnd()};function zu(A,k,q,G){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let De=k.isArrayCamera?he:ee;if(!A.frustumCulled||A.intersectsFrustum(De)){G&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);let me=ie.update(A),we=A.material;we.visible&&w.push(A,me,we,q,Be.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let De=k.isArrayCamera?he:ee;if(!A.frustumCulled||A.intersectsFrustum(De)){let me=ie.update(A),we=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Be.copy(me.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(we)){let ze=me.groups;for(let Ze=0,St=ze.length;Ze<St;Ze++){let ke=ze[Ze],_t=we[ke.materialIndex];_t&&_t.visible&&w.push(A,me,_t,q,Be.z,ke,k)}}else we.visible&&w.push(A,me,we,q,Be.z,null,k)}}}let pe=A.children;for(let De=0,me=pe.length;De<me;De++)zu(pe[De],k,q,G)}function kp(A,k,q,G){let{opaque:H,transmissive:pe,transparent:De}=A;S.setupLightsView(q),oe===!0&&J.setGlobalState(E.clippingPlanes,q),G&&le.viewport(de.copy(G)),H.length>0&&jl(H,k,q),pe.length>0&&jl(pe,k,q),De.length>0&&jl(De,k,q),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Fp(A,k,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let ke=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new jn(1,1,{generateMipmaps:!0,type:ke?ui:si,minFilter:ii,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let pe=S.state.transmissionRenderTarget[G.id],De=G.viewport||de;pe.setSize(De.z*E.transmissionResolutionScale,De.w*E.transmissionResolutionScale);let me=E.getRenderTarget(),we=E.getActiveCubeFace(),ze=E.getActiveMipmapLevel();E.setRenderTarget(pe),E.getClearColor(K),_e=E.getClearAlpha(),_e<1&&E.setClearColor(16777215,.5),E.clear(),Mt&&Ie.render(q);let Ze=E.toneMapping;E.toneMapping=_i;let St=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),oe===!0&&J.setGlobalState(E.clippingPlanes,G),jl(A,q,G),Qe.updateMultisampleRenderTarget(pe),Qe.updateRenderTargetMipmap(pe),xt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let _t=0,rn=k.length;_t<rn;_t++){let qt=k[_t],{object:Vt,geometry:Cn,material:Ne,group:Wn}=qt;if(Ne.side===Rt&&Vt.layers.test(G.layers)){let Dt=Ne.side;Ne.side=Tn,Ne.needsUpdate=!0,Up(Vt,q,G,Cn,Ne,Wn),Ne.side=Dt,Ne.needsUpdate=!0,ke=!0}}ke===!0&&(Qe.updateMultisampleRenderTarget(pe),Qe.updateRenderTargetMipmap(pe))}E.setRenderTarget(me,we,ze),E.setClearColor(K,_e),St!==void 0&&(G.viewport=St),E.toneMapping=Ze}function jl(A,k,q){let G=k.isScene===!0?k.overrideMaterial:null;for(let H=0,pe=A.length;H<pe;H++){let De=A[H],{object:me,geometry:we,group:ze}=De,Ze=De.material;Ze.allowOverride===!0&&G!==null&&(Ze=G),me.layers.test(q.layers)&&Up(me,k,q,we,Ze,ze)}}function Up(A,k,q,G,H,pe){N!==null&&H.isNodeMaterial&&N.setObject(A,H),A.onBeforeRender(E,k,q,G,H,pe),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(E,k,q,G,A,pe),H.transparent===!0&&H.side===Rt&&H.forceSinglePass===!1?(H.side=Tn,H.needsUpdate=!0,E.renderBufferDirect(q,k,G,H,A,pe),H.side=xi,H.needsUpdate=!0,E.renderBufferDirect(q,k,G,H,A,pe),H.side=Rt):E.renderBufferDirect(q,k,G,H,A,pe),A.onAfterRender(E,k,q,G,H,pe)}function Op(A){let k=0;for(let q of A)q.texture!==null&&k++;return k}function bo(A,k,q){k.isScene!==!0&&(k=bt);let G=je.get(A),H=S.state.lights,pe=S.state.shadowsArray,De=H.state.version,me=$.getParameters(A,H.state,pe,k,q,S.state.lightProbeGridArray),we=$.getProgramCacheKey(me),ze=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,G.fog=k.fog;let Ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=C.get(A.envMap||G.environment,Ze),G.envMapRotation=G.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,ze===void 0&&(A.addEventListener("dispose",lt),ze=new Map,G.programs=ze,G.programVariants=new Map);let St=ze.get(we);if(St!==void 0){if(G.currentProgram===St&&G.lightsStateVersion===De)return zp(A,me),St}else me.uniforms=$.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,q,me),A.onBeforeCompile(me,E),St=$.acquireProgram(me,we),ze.set(we,St),G.uniforms=me.uniforms;let ke=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=J.uniform),zp(A,me),G.needsLights=xb(A),G.lightsStateVersion=De,G.needsLights&&(ke.ambientLightColor.value=H.state.ambient,ke.sunLights.value=H.state.sun,ke.sunLightShadows.value=H.state.sunShadow,ke.directionalLights.value=H.state.directional,ke.directionalLightShadows.value=H.state.directionalShadow,ke.spotLights.value=H.state.spot,ke.spotLightShadows.value=H.state.spotShadow,ke.rectAreaLights.value=H.state.rectArea,ke.ltc_1.value=H.state.rectAreaLTC1,ke.ltc_2.value=H.state.rectAreaLTC2,ke.pointLights.value=H.state.point,ke.pointLightShadows.value=H.state.pointShadow,ke.hemisphereLights.value=H.state.hemi,ke.sunShadowMatrix.value=H.state.sunShadowMatrix,ke.sunShadowCascade.value=H.state.sunShadowCascade,ke.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ke.spotLightMatrix.value=H.state.spotLightMatrix,ke.spotLightMap.value=H.state.spotLightMap,ke.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=Op(S.state.lightProbeGridArray),G.currentProgram=St,G.uniformsList=null,St}function mb(A,k,q,G,H){let pe=je.get(A),De=pe.currentProgram.id+","+G+","+H,me=pe.programVariants.get(De);return me===void 0?(me=bo(A,k,q),pe.programVariants.set(De,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=G,pe.toneMapping=H),me}function Bp(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=qa.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function zp(A,k){let q=je.get(A);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function gb(A,k,q,G,H){k.isScene!==!0&&(k=bt),Qe.resetTextureUnits();let pe=k.fog,De=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?k.environment:null,me=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:pt.workingColorSpace,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,ze=C.get(G.envMap||De,we),Ze=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,St=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ke=!!q.morphAttributes.position,_t=!!q.morphAttributes.normal,rn=!!q.morphAttributes.color,qt=_i;G.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(qt=E.toneMapping);let Vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Cn=Vt!==void 0?Vt.length:0,Ne=je.get(G),Wn=S.state.lights;if(oe===!0&&(Ee===!0||A!==ne)){let Jt=A===ne&&G.id===X;J.setState(G,A,Jt)}let Dt=!1,lr=!1;G.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Wn.state.version||H.isBatchedMesh&&Ne.batching===!1||!H.isBatchedMesh&&Ne.batching===!0||H.isBatchedMesh&&Ne.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ne.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ne.instancing===!1||!H.isInstancedMesh&&Ne.instancing===!0||H.isSkinnedMesh&&Ne.skinning===!1||!H.isSkinnedMesh&&Ne.skinning===!0||H.isInstancedMesh&&Ne.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ne.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ne.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ne.instancingMorph===!1&&H.morphTexture!==null||Ne.envMap!==ze||G.fog===!0&&Ne.fog!==pe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==J.numPlanes||Ne.numIntersection!==J.numIntersection)||Ne.vertexAlphas!==Ze||Ne.vertexTangents!==St||Ne.morphTargets!==ke||Ne.morphNormals!==_t||Ne.morphColors!==rn||Ne.morphTargetsCount!==Cn||Ne.numLightProbeGrids!==Op(S.state.lightProbeGridArray)?Dt=!0:(Ne.outputColorSpace!==me||Ne.toneMapping!==qt)&&(lr=!0):(Dt=!0,Ne.__version=G.version);let Pn=Ne.currentProgram;(Dt===!0||lr===!0)&&(Pn=lr===!0?mb(G,k,H,me,qt):bo(G,k,H),N&&G.isNodeMaterial&&N.onUpdateProgram(G,Pn,Ne));let Kl=!1,zs=!1,cr=!1,Et=Pn.getUniforms(),Mn=Ne.uniforms;if(le.useProgram(Pn.program)&&(Kl=!0,zs=!0,cr=!0),G.id!==X&&(X=G.id,zs=!0),Kl||ne!==A){le.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Et.setValue(F,"projectionMatrix",A.projectionMatrix),Et.setValue(F,"viewMatrix",A.matrixWorldInverse);let gn=Et.map.cameraPosition;gn!==void 0&&gn.setValue(F,it.setFromMatrixPosition(A.matrixWorld)),Gt.logarithmicDepthBuffer&&Et.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Et.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),ne!==A&&(ne=A,zs=!0,cr=!0)}if(Ne.needsLights&&(Wn.state.sunShadowMap.length>0&&Et.setValue(F,"sunShadowMap",Wn.state.sunShadowMap,Qe),Wn.state.directionalShadowMap.length>0&&Et.setValue(F,"directionalShadowMap",Wn.state.directionalShadowMap,Qe),Wn.state.spotShadowMap.length>0&&Et.setValue(F,"spotShadowMap",Wn.state.spotShadowMap,Qe),Wn.state.pointShadowMap.length>0&&Et.setValue(F,"pointShadowMap",Wn.state.pointShadowMap,Qe)),H.isSkinnedMesh){Et.setOptional(F,H,"bindMatrix"),Et.setOptional(F,H,"bindMatrixInverse");let Jt=H.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Et.setValue(F,"boneTexture",Jt.boneTexture,Qe))}H.isBatchedMesh&&(Et.setOptional(F,H,"batchingTexture"),Et.setValue(F,"batchingTexture",H._matricesTexture,Qe),Et.setOptional(F,H,"batchingIdTexture"),Et.setValue(F,"batchingIdTexture",H._indirectTexture,Qe),Et.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&Et.setValue(F,"batchingColorTexture",H._colorsTexture,Qe));let Ei=q.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&L.update(H,q,Pn),(zs||Ne.receiveShadow!==H.receiveShadow)&&(Ne.receiveShadow=H.receiveShadow,Et.setValue(F,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&k.environment!==null&&(Mn.envMapIntensity.value=k.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=OM()),zs){if(Et.setValue(F,"toneMappingExposure",E.toneMappingExposure),Ne.needsLights&&bb(Mn,cr),pe&&G.fog===!0&&ce.refreshFogUniforms(Mn,pe),ce.refreshMaterialUniforms(Mn,G,ve,Ve,S.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Jt=x,gn=0;for(let Ki of S.state.lightProbeGridArray)Ki.texture!==null&&(Jt.textures[gn]=Ki.texture,Jt.min[gn]=Ki.boundingBox.min,Jt.max[gn]=Ki.boundingBox.max,Jt.resolution[gn]=Ki.resolution,Jt.intensity[gn]=Ki.intensity,gn++);for(let Ki in Jt)Jt[Ki].length=gn;Mn.probesSH.value=Jt.textures,Mn.probesMin.value=Jt.min,Mn.probesMax.value=Jt.max,Mn.probesResolution.value=Jt.resolution,Mn.probesIntensity.value=Jt.intensity}qa.upload(F,Bp(Ne),Mn,Qe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qa.upload(F,Bp(Ne),Mn,Qe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Et.setValue(F,"center",H.center),Et.setValue(F,"modelViewMatrix",H.modelViewMatrix),Et.setValue(F,"normalMatrix",H.normalMatrix),Et.setValue(F,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let Jt=G.uniformsGroups;for(let gn=0,Ki=Jt.length;gn<Ki;gn++){let Vp=Jt[gn];ye.update(Vp,Pn),ye.bind(Vp,Pn)}}return Pn}function bb(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function xb(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,k,q){let G=je.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),je.get(A.texture).__webglTexture=k,je.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let q=je.get(A);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,q=0){Z=A,W=k,V=q;let G=null,H=!1,pe=!1;if(A){let me=je.get(A);if(me.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(F.FRAMEBUFFER,me.__webglFramebuffer),de.copy(A.viewport),Ae.copy(A.scissor),tt=A.scissorTest,le.viewport(de),le.scissor(Ae),le.setScissorTest(tt),X=-1;return}else if(me.__webglFramebuffer===void 0)Qe.setupRenderTarget(A);else if(me.__hasExternalTextures)Qe.rebindTextures(A,je.get(A.texture).__webglTexture,je.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ze=A.depthTexture;if(me.__boundDepthTexture!==Ze){if(Ze!==null&&je.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(pe=!0);let ze=je.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[k])?G=ze[k][q]:G=ze[k],H=!0):A.samples>0&&Qe.useMultisampledRTT(A)===!1?G=je.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?G=ze[q]:G=ze,de.copy(A.viewport),Ae.copy(A.scissor),tt=A.scissorTest}else de.copy(Xe).multiplyScalar(ve).round(),Ae.copy(ft).multiplyScalar(ve).round(),tt=At;if(q!==0&&(G=I),le.bindFramebuffer(F.FRAMEBUFFER,G)&&le.drawBuffers(A,G),le.viewport(de),le.scissor(Ae),le.setScissorTest(tt),H){let me=je.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,me.__webglTexture,q)}else if(pe){let me=k;for(let we=0;we<A.textures.length;we++){let ze=je.get(A.textures[we]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+we,ze.__webglTexture,q,me)}}else if(A!==null&&q!==0){let me=je.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,me.__webglTexture,q)}X=-1};function Gp(A){let k=je.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=Gt.textureFormatReadable(A.format),k.__typeReadable=Gt.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,q,G,H,pe,De,me=0){if(!(A&&A.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(we=we[De]),Array.isArray(we)&&(we=we[0]),we){let ze=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,we);try{let Ze=A.textures[me],St=Ze.format,ke=Ze.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let _t=Gp(Ze);if(_t.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-G&&q>=0&&q<=A.height-H&&F.readPixels(k,q,G,H,ae.convert(St),ae.convert(ke),pe)}finally{le.bindFramebuffer(F.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,k,q,G,H,pe,De,me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(we=we[De]),Array.isArray(we)&&(we=we[0]),we)if(k>=0&&k<=A.width-G&&q>=0&&q<=A.height-H){let ze=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,we);let Ze=A.textures[me],St=Ze.format,ke=Ze.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+me);let _t=Gp(Ze);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,rn),F.bufferData(F.PIXEL_PACK_BUFFER,pe.byteLength,F.STREAM_READ),F.readPixels(k,q,G,H,ae.convert(St),ae.convert(ke),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(F.READ_FRAMEBUFFER,ze);let qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await y0(F,qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,rn),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(rn),F.deleteSync(qt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,q=0){let G=Math.pow(2,-q),H=Math.floor(A.image.width*G),pe=Math.floor(A.image.height*G),De=k!==null?k.x:0,me=k!==null?k.y:0;Qe.setTexture2D(A,0),le.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,De,me,H,pe),le.unbindTexture()},this.copyTextureToTexture=function(A,k,q=null,G=null,H=0,pe=0){let De,me,we,ze,Ze,St,ke,_t,rn,qt=A.isCompressedTexture?A.mipmaps[pe]:A.image;if(q!==null)De=q.max.x-q.min.x,me=q.max.y-q.min.y,we=q.isBox3?q.max.z-q.min.z:1,ze=q.min.x,Ze=q.min.y,St=q.isBox3?q.min.z:0;else{let Et=Math.pow(2,-H);De=Math.floor(A.width*Et),me=Math.floor(A.height*Et),A.isDataArrayTexture?we=qt.depth:A.isData3DTexture?we=Math.floor(qt.depth*Et):we=1,ze=0,Ze=0,St=0}G!==null?(ke=G.x,_t=G.y,rn=G.z):(ke=0,_t=0,rn=0);let Vt=ae.convert(k.format),Cn=ae.convert(k.type),Ne;k.isData3DTexture?(Qe.setTexture3D(k,0),Ne=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Qe.setTexture2DArray(k,0),Ne=F.TEXTURE_2D_ARRAY):(Qe.setTexture2D(k,0),Ne=F.TEXTURE_2D),le.activeTexture(F.TEXTURE0),le.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),le.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),le.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let Wn=le.getParameter(F.UNPACK_ROW_LENGTH),Dt=le.getParameter(F.UNPACK_IMAGE_HEIGHT),lr=le.getParameter(F.UNPACK_SKIP_PIXELS),Pn=le.getParameter(F.UNPACK_SKIP_ROWS),Kl=le.getParameter(F.UNPACK_SKIP_IMAGES);le.pixelStorei(F.UNPACK_ROW_LENGTH,qt.width),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,qt.height),le.pixelStorei(F.UNPACK_SKIP_PIXELS,ze),le.pixelStorei(F.UNPACK_SKIP_ROWS,Ze),le.pixelStorei(F.UNPACK_SKIP_IMAGES,St);let zs=A.isDataArrayTexture||A.isData3DTexture,cr=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let Et=je.get(A),Mn=je.get(k),Ei=je.get(Et.__renderTarget),Jt=je.get(Mn.__renderTarget);le.bindFramebuffer(F.READ_FRAMEBUFFER,Ei.__webglFramebuffer),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let gn=0;gn<we;gn++)zs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,je.get(A).__webglTexture,H,St+gn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,je.get(k).__webglTexture,pe,rn+gn)),F.blitFramebuffer(ze,Ze,ze+De,Ze+me,ke,_t,ke+De,_t+me,F.DEPTH_BUFFER_BIT,F.NEAREST);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||je.has(A)){let Et=je.get(A),Mn=je.get(k);le.bindFramebuffer(F.READ_FRAMEBUFFER,U),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let Ei=0;Ei<we;Ei++)zs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.__webglTexture,H,St+Ei):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,H),cr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Mn.__webglTexture,pe,rn+Ei):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mn.__webglTexture,pe),H!==0?F.blitFramebuffer(ze,Ze,ze+De,Ze+me,ke,_t,ke+De,_t+me,F.COLOR_BUFFER_BIT,F.NEAREST):cr?F.copyTexSubImage3D(Ne,pe,ke,_t,rn+Ei,ze,Ze,De,me):F.copyTexSubImage2D(Ne,pe,ke,_t,ze,Ze,De,me);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else cr?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ne,pe,ke,_t,rn,De,me,we,Vt,Cn,qt.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Ne,pe,ke,_t,rn,qt.width,qt.height,we,Vt,qt.data):F.texSubImage3D(Ne,pe,ke,_t,rn,De,me,we,Vt,Cn,qt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pe,ke,_t,De,me,Vt,Cn,qt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pe,ke,_t,qt.width,qt.height,Vt,qt.data):F.texSubImage2D(F.TEXTURE_2D,pe,ke,_t,De,me,Vt,Cn,qt);le.pixelStorei(F.UNPACK_ROW_LENGTH,Wn),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Dt),le.pixelStorei(F.UNPACK_SKIP_PIXELS,lr),le.pixelStorei(F.UNPACK_SKIP_ROWS,Pn),le.pixelStorei(F.UNPACK_SKIP_IMAGES,Kl),pe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(Ne),le.unbindTexture()},this.initRenderTarget=function(A){je.get(A).__webglFramebuffer===void 0&&Qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Qe.setTextureCube(A,0):A.isData3DTexture?Qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Qe.setTexture2DArray(A,0):Qe.setTexture2D(A,0),le.unbindTexture()},this.resetState=function(){W=0,V=0,Z=null,le.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var ru=class extends Xs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ni;e.deleteAttribute("uv");let t=new Ht({side:Tn}),n=new Ht,s=new Bi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ut(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Di(e,n,6),o=new Zt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ut(e,Ya(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ut(e,Ya(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ut(e,Ya(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ut(e,Ya(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Ut(e,Ya(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Ut(e,Ya(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ya(i){return new sl({color:0,emissive:16777215,emissiveIntensity:i})}function ug(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new st;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=hg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=hg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function hg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?On:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new ct(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var BM=new Float64Array(1),RA=new Int32Array(BM.buffer);function _f(i,e){if(e===jd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Wa||e===vl){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Wa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function au(i){let e=new Map,t=new Map,n=i.clone();return dg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function dg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)dg(i.children[n],e.children[n],t)}var ou=class extends ns{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Af(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new lu(t,mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lu(t,mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ls.extractUrlBase(e);a=Ls.resolveURL(c,this.path)}else a=Ls.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ka(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===bg){try{a[mt.KHR_BINARY_GLTF]=new Gf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Kf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case mt.KHR_MATERIALS_UNLIT:a[u]=new wf;break;case mt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Vf(r,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:a[u]=new Hf;break;case mt.KHR_MESH_QUANTIZATION:a[u]=new Wf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function zM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function en(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Sf=class{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Xn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Cr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bi(h),c.distance=u;break;case"spot":c=new is(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ls(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},wf=class{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Yn}extendParams(e,t,n){let s=[];e.color=new ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Xn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},Tf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Af=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new te(r,r)}return Promise.all(s)}},Ef=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return en(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Cf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Nt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(r[0],r[1],r[2],Xn),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Nf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(r[0],r[1],r[2],Xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Nt)),Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?kt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Of=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Bf=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},lu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},zf=class{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==yi.TRIANGLES&&c.mode!==yi.TRIANGLE_STRIP&&c.mode!==yi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let _=new Ge,g=new D,m=new Ot,v=new D(1,1,1),y=new Di(p.geometry,p.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),y.setMatrixAt(w,_.compose(g,m,v));let x=null;for(let w in l)if(w==="_COLOR_0"){let S=l[w];y.instanceColor=new ys(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(x===null){let b=y.geometry;x=new st,x.name=b.name;for(let M in b.attributes)x.setAttribute(M,b.attributes[M]);for(let M in b.morphAttributes)x.morphAttributes[M]=b.morphAttributes[M];b.index!==null&&x.setIndex(b.index),x.morphTargetsRelative=b.morphTargetsRelative;for(let M of b.groups)x.addGroup(M.start,M.count,M.materialIndex);b.boundingBox!==null&&(x.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(x.boundingSphere=b.boundingSphere.clone()),x.drawRange.start=b.drawRange.start,x.drawRange.count=b.drawRange.count,x.userData=Object.assign({},b.userData),y.geometry=x}let S=l[w];x.setAttribute(w,new ys(S.array,S.itemSize,S.normalized))}Zt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},bg="glTF",El=12,fg={JSON:1313821514,BIN:5130562},Gf=class{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,El),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-El,r=new DataView(e,El),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===fg.JSON){let c=new Uint8Array(e,El+a,o);this.content=n.decode(c)}else if(l===fg.BIN){let c=El+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Xf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Xf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ja[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let _=f.attributes[p],g=l[p];g!==void 0&&(_.normalized=g)}u(f)},o,c,Xn,d)})})}},Hf=class{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Wf=class{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}},cu=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,_=p-c,g=-2*f+3*d,m=f-d,v=1-g,y=m-d+u;for(let x=0;x!==o;x++){let w=a[_+x+o],S=a[_+x+l]*h,b=a[p+x+o],M=a[p+x]*h;r[x]=v*w+y*S+g*b+m*M}return r}},GM=new Ot,qf=class extends cu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return GM.fromArray(r).normalize().toArray(r),r}},yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ja={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pg={9728:Xt,9729:Qt,9984:Va,9985:ch,9986:fl,9987:ii},mg={33071:Qn,33648:xa,10497:Sn},vf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},VM={CUBICSPLINE:void 0,LINEAR:xr,STEP:br},yf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function HM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),i.DefaultMaterial}function kr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ls(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function WM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function qM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function XM(i){let e,t=i.extensions&&i.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Mf(t.attributes):e=i.indices+":"+Mf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Mf(i.targets[n]);return e}function Mf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function jf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var KM=new Ge,Kf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ar(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ll(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ka(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return kr(r,o,s),ls(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ls.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=vf[s.type],o=Ja[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new ct(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=vf[s.type],c=Ja[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,g;if(f&&f!==u){let m=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=t.cache.get(v);y||(_=new c(o,m*f,s.count*f/h),y=new vr(_,f/h),t.cache.add(v,y)),g=new js(y,l,d%f/h,p)}else o===null?_=new c(s.count*l):_=new c(o,d,s.count*l),g=new ct(_,l,p);if(s.sparse!==void 0){let m=vf.SCALAR,v=Ja[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,w=new v(a[1],y,s.sparse.count*m),S=new c(a[2],x,s.sparse.count*l);o!==null&&(g=new ct(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,M=w.length;b<M;b++){let R=w[b];if(g.setX(R,S[b*l]),l>=2&&g.setY(R,S[b*l+1]),l>=3&&g.setZ(R,S[b*l+2]),l>=4&&g.setW(R,S[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=pg[d.magFilter]||Qt,h.minFilter=pg[d.minFilter]||ii,h.wrapS=mg[d.wrapS]||Sn,h.wrapT=mg[d.wrapT]||Sn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xt&&h.minFilter!==Qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let m=new bn(g);m.needsUpdate=!0,f(m)}),t.load(Ls.resolveURL(d,r.path),_,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),ls(d,a),d.userData.mimeType=a.mimeType||jM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[mt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ca,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ra,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ht}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[mt.KHR_MATERIALS_UNLIT]){let u=s[mt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ge(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Xn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Nt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Rt);let h=r.alphaMode||yf.OPAQUE;if(h===yf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===yf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Yn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new te(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Yn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Yn){let u=r.emissiveFactor;o.emissive=new ge().setRGB(u[0],u[1],u[2],Xn)}return r.emissiveTexture!==void 0&&a!==Yn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ls(u,r),t.associations.set(u,{materials:e}),r.extensions&&kr(s,u,r),u})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return gg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=XM(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=gg(new st,c,t),c.mode===yi.TRIANGLE_STRIP?d=d.then(f=>_f(f,vl)):c.mode===yi.TRIANGLE_FAN&&(d=d.then(f=>_f(f,Wa))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?HM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let _=h[f],g=a[f],m,v=c[f];if(g.mode===yi.TRIANGLES||g.mode===yi.TRIANGLE_STRIP||g.mode===yi.TRIANGLE_FAN||g.mode===void 0){let y=r.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");y&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&x?new Ks(_,v):new Ut(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===yi.LINES)m=new Ho(_,v);else if(g.mode===yi.LINE_STRIP)m=new Sr(_,v);else if(g.mode===yi.LINE_LOOP)m=new Wo(_,v);else if(g.mode===yi.POINTS)m=new qo(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&qM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ls(m,r),g.extensions&&kr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&kr(s,u[0],r),u[0];let d=new nt;r.extensions&&kr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pn(rs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Rr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ls(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ge;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Mr(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],_=f.target,g=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let y=0,x=d.length;y<x;y++){let w=d[y],S=f[y],b=p[y],M=_[y],R=g[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let E=n._createAnimationTracks(w,S,b,M,R);if(E)for(let P=0;P<E.length;P++)m.push(E[P])}let v=new Is(r,void 0,m);return ls(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,KM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Ys:c.length>1?h=new nt:c.length===1?h=c[0]:h=new Zt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ls(h,r),r.extensions&&kr(n,h,r),r.matrix!==void 0){let u=new Ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new nt;n.name&&(r.name=s.createUniqueName(n.name)),ls(r,n),n.extensions&&kr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(au(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Dn||d instanceof bn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Qs[r.path]===Qs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Qs[r.path]){case Qs.weights:h=Cs;break;case Qs.rotation:h=Ui;break;case Qs.translation:case Qs.scale:h=Oi;break;default:switch(n.itemSize){case 1:h=Cs;break;case 2:case 3:default:h=Oi;break}break}let u=s.interpolation!==void 0?VM[s.interpolation]:xr,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let _=new h(l[f]+"."+Qs[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ui?qf:cu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function YM(i,e,t){let n=e.attributes,s=new Kn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let h=jf(Ja[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let _=jf(Ja[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new ti;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function gg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Xf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return pt.workingColorSpace!==Xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),ls(i,e),YM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?WM(i,e.targets,t):i})}var xg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),y=0;y<m.length;++y){var x=m.charCodeAt(y);v[y]=x>96?x-97:x>64?x-39:x+4}for(var w=0,y=0;y<m.length;++y)v[w++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,w)}function l(m,v,y,x,w,S,b){var M=m.exports.sbrk,R=x+3&-4,E=M(R*w),P=M(S.length),N=new Uint8Array(m.exports.memory.buffer);N.set(S,P);var I=v(E,x,w,P,S.length);if(I==0&&b&&b(E,R,w),y.set(N.subarray(E,E+x*w)),M(E-M(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(y){var x=y.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),y=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(y),w=u.length;w<m;++w)u[w]=f(x);for(var w=m;w<u.length;++w)u[w].object.postMessage({});u.length=m,URL.revokeObjectURL(x)}function _(m,v,y,x,w){for(var S=u[0],b=1;b<u.length;++b)u[b].pending<S.pending&&(S=u[b]);return new Promise(function(M,R){var E=new Uint8Array(y),P=++d;S.pending+=m,S.requests[P]={resolve:M,reject:R},S.object.postMessage({id:P,count:m,size:v,source:E,mode:x,filter:w},[E.buffer])})}function g(m){var v=m.data;self.ready.then(function(y){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);l(y,y.exports[v.mode],x,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(w){self.postMessage({id:v.id,count:v.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,y,x,w){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,y,x,r.exports[c[w]])},decodeIndexBuffer:function(m,v,y,x){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,y,x)},decodeIndexSequence:function(m,v,y,x){l(r,r.exports.meshopt_decodeIndexSequence,m,v,y,x)},decodeGltfBuffer:function(m,v,y,x,w,S){l(r,r.exports[h[w]],m,v,y,x,r.exports[c[S]])},decodeGltfBufferAsync:function(m,v,y,x,w){return u.length>0?_(m,v,y,h[x],c[w]):a.then(function(){var S=new Uint8Array(m*v);return l(r,r.exports[h[x]],S,m,v,y,r.exports[c[w]]),S})}}})();var JM=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},Si=i=>()=>(i=Math.imul(i^i>>>15,2246822519)+2654435769|0,((i^i>>>13)>>>0)/4294967296),_g=.24;function ZM(i,e,t=1){let n=new Float32Array(i*i);for(let o=0;o<i;o++)for(let l=0;l<i;l++)n[o*i+l]=e(l/i,o/i);let s=new Uint8Array(i*i*4),r=(o,l)=>n[(l+i)%i*i+(o+i)%i];for(let o=0;o<i;o++)for(let l=0;l<i;l++){let c=(r(l-1,o)-r(l+1,o))*t*i/64,h=(r(l,o-1)-r(l,o+1))*t*i/64,u=1/Math.hypot(c,h,1),d=(o*i+l)*4;s[d]=(c*u*.5+.5)*255,s[d+1]=(h*u*.5+.5)*255,s[d+2]=(u*.5+.5)*255,s[d+3]=255}let a=new es(s,i,i);return a.wrapS=a.wrapT=Sn,a.magFilter=Qt,a.minFilter=ii,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var cn=Math.sin,Ur=Math.cos,zt=Math.PI*2,Yf=i=>Math.abs((i%1+1)%1-.5)*2,Jf={};function Vi(i,e){let t=i+"_"+e;if(Jf[t])return Jf[t];let n=Si(e*7919+i),s=Float32Array.from({length:i*i},n),r=a=>a*a*(3-2*a);return Jf[t]=(a,o)=>{a=(a%1+1)%1*i,o=(o%1+1)%1*i;let l=a|0,c=o|0,h=r(a-l),u=r(o-c),d=(f,p)=>s[p%i*i+f%i];return(d(l,c)*(1-h)+d(l+1,c)*h)*(1-u)+(d(l,c+1)*(1-h)+d(l+1,c+1)*h)*u}}var Mi=(i,e,t=8,n=1)=>Vi(t,n)(i,e)*.5+Vi(t*2,n+1)(i,e)*.28+Vi(t*4,n+2)(i,e)*.16+Vi(t*8,n+3)(i,e)*.08,vg=(i,e,t)=>{let n=i*t,s=e*t;return(n|0)+(s|0)&1?cn(s%1*Math.PI)*.8:cn(n%1*Math.PI)},$M={weave:[16,.55,(i,e)=>vg(i,e,24)*.5+Mi(i,e,16,3)*.3],twill:[14,.8,(i,e)=>Yf(i*26+e*26)*.6+Mi(i,e,24,5)*.35],knit:[9,1,(i,e)=>{let t=i*12%1-.5,n=(e*14+Math.abs(t)*1.1)%1;return Math.exp(-(((Math.abs(t)-.25)/.17)**2))*(.55+.45*cn(n*Math.PI))}],cable:[4.2,1,(i,e)=>{let t=i*2%1,n=i*24%1-.5,s=(e*28+Math.abs(n)*1.1)%1,r=Math.exp(-(((Math.abs(n)-.25)/.18)**2))*cn(s*Math.PI)*.3;if(t>.55)return r;let a=.275,o=e*zt*2,l=Math.exp(-(((t-a-.12*cn(o))/.075)**2))*(1.15+.5*Ur(o)),c=Math.exp(-(((t-a+.12*cn(o))/.075)**2))*(1.15-.5*Ur(o));return Math.max(l,c)*1.5+r}],rib:[10,.9,(i,e)=>Math.pow(Math.abs(cn(i*Math.PI*20)),.6)+.12*cn(e*zt*40)],jersey:[16,.35,(i,e)=>cn(i*zt*30)*.3*(.6+.4*cn(e*zt*40))+Mi(i,e,20,9)*.3],satin:[3,.16,(i,e)=>Mi(i,e,5,11)*1.6+cn(e*zt*90)*.02],crepe:[14,.4,(i,e)=>Mi(i,e,40,13)],leather:[7,.8,(i,e)=>{let n=9,s=9,r=i*26,a=e*26;for(let o=-1;o<2;o++)for(let l=-1;l<2;l++){let c=(r|0)+o,h=(a|0)+l,u=Vi(26,21),d=Vi(26,22),f=c+u((c+.01)/26,(h+.01)/26)-r,p=h+d((c+.01)/26,(h+.01)/26)-a,_=f*f+p*p;_<n?(s=n,n=_):_<s&&(s=_)}return Math.min(1,(Math.sqrt(s)-Math.sqrt(n))*2.6)*.7+Mi(i,e,12,25)*.3}],velvet:[18,.5,(i,e)=>Mi(i,e,48,17)],tweed:[10,1.1,(i,e)=>vg(i,e,14)*.8+Mi(i,e,28,19)*.9],fur:[5,1.1,(i,e)=>Mi(i,e*.5+.1*cn(i*zt*2),24,23)],smooth:[2,.05,(i,e)=>Mi(i,e,4,27)],lace:[8,.9,(i,e)=>Yf(i*8+e*8)*Yf(i*8-e*8)+.4*cn(i*zt*4)*cn(e*zt*4)]},QM={};function Qf(i){let[e,t,n]=$M[i],s=QM[i]??=ZM(i==="cable"||i==="leather"||i==="knit"?256:192,n,t);return s.userData={rep:e},s}var hu={cotton:{n:"weave",r:.82,ns:.5},linen:{n:"tweed",r:.88,ns:.45},denim:{n:"twill",r:.84,ns:.9,denim:1},jersey:{n:"jersey",r:.84,ns:.5,sh:.25},rib:{n:"rib",r:.84,ns:.9,sh:.25},knit:{n:"knit",r:.92,ns:1.3,sh:.5},cable:{n:"cable",r:.92,ns:1.5,sh:.5},wool:{n:"crepe",r:.94,ns:.8,sh:.6},tweed:{n:"tweed",r:.92,ns:1.2,sh:.3},crepe:{n:"crepe",r:.66,ns:.25,sh:.15},satin:{n:"satin",r:.3,ns:.5,sp:1,sat:1},taffeta:{n:"satin",r:.34,ns:1,sp:1,sat:1},silk:{n:"satin",r:.38,ns:.4,sat:1},chiffon:{n:"crepe",r:.7,ns:.2,sh:.3},brocade:{n:"twill",r:.45,ns:.7,sat:.6},velvet:{n:"velvet",r:.95,ns:.35,sh:1.6,vel:1},lace:{n:"lace",r:.8,ns:1.1},leather:{n:"leather",r:.36,ns:.55,cc:.35},suede:{n:"velvet",r:.97,ns:.5,sh:.7},patent:{n:"smooth",r:.12,ns:.3,cc:1},latex:{n:"smooth",r:.18,ns:.6,cc:1,me:.35},sequin:{n:"smooth",r:.24,ns:.1,me:.85,seq:1},fur:{n:"fur",r:.97,ns:1,sh:.8,fur:1},glass:{n:"smooth",r:.03,ns:0,cc:1,glass:1},sheerleg:{n:"jersey",r:.6,ns:.2,a:.72}},Fs=i=>{let e=parseInt(i.slice(1),16);return[e>>16,e>>8&255,e&255]},Zf=(i,e,t)=>(i=Fs(i),e=Fs(e),`rgb(${i.map((n,s)=>n+(e[s]-n)*t|0)})`),$f=(i,e,t,n,s,r,a=5,o=0)=>{i.fillStyle=s;for(let l=0;l<a;l++){i.beginPath();let c=o+l*zt/a;i.ellipse(e+Ur(c)*n*.55,t+cn(c)*n*.55,n*.52,n*.33,c,0,zt),i.fill()}i.fillStyle=r,i.beginPath(),i.arc(e,t,n*.24,0,zt),i.fill()},ks=(i,e,t,n,s)=>{for(let r of[-i,0,i])for(let a of[-i,0,i])e+r>-n&&e+r<i+n&&t+a>-n&&t+a<i+n&&s(e+r,t+a)},er=(i,e,t,n)=>{let s=Si(n),r=[];for(let a=0;a<900&&r.length<e;a++){let o=s()*i,l=s()*i;r.every(c=>{let h=Math.abs(c[0]-o),u=Math.abs(c[1]-l);return h=Math.min(h,i-h),u=Math.min(u,i-u),h*h+u*u>t*t})&&r.push([o,l,s(),s()])}return r},ep={stripes:["R\xE4nder",(i,e,t,n)=>{i.fillStyle=n;for(let s=0;s<12;s++)i.fillRect(0,s*e/12,e,e/26)}],vstripes:["Kritstreck",(i,e,t,n)=>{i.fillStyle=n,i.globalAlpha=.85;for(let s=0;s<8;s++)i.fillRect(s*e/8,0,e/90,e)}],wide:["Breda r\xE4nder",(i,e,t,n)=>{i.fillStyle=n;for(let s=0;s<3;s++)i.fillRect(0,s*e/3,e,e/6)}],gingham:["Bomullsrutor",(i,e,t,n)=>{i.fillStyle=n,i.globalAlpha=.5;let s=e/12;for(let r=0;r<12;r+=2)i.fillRect(r*s,0,s,e),i.fillRect(0,r*s,e,s)}],tartan:["Skotskrutigt",(i,e,t,n)=>{let s=[[0,.16,n,.55],[.25,.16,n,.55],[.5,.02,"#f2d27a",.8],[.6,.05,"#f7f3ea",.55],[.7,.05,n,.8],[.82,.02,"#f2d27a",.6]];for(let[r,a,o,l]of s)i.fillStyle=o,i.globalAlpha=l*.72,i.fillRect(r*e,0,a*e,e),i.fillRect(0,r*e,e,a*e);i.globalAlpha=.1,i.fillStyle="#000";for(let r=0;r<e;r+=4)for(let a=r/4%2*2;a<e;a+=4)i.fillRect(r,a,2,2)}],dots:["Prickar",(i,e,t,n)=>{i.fillStyle=n;let s=e/6;for(let r=0;r<6;r++)for(let a=0;a<7;a++)i.beginPath(),i.arc((r+a%2/2+.25)*s,a*s,s*.2,0,zt),i.fill(),r===5&&a%2&&(i.beginPath(),i.arc(-.25*s,a*s,s*.2,0,zt),i.fill())}],hearts:["Hj\xE4rtan",(i,e,t,n)=>{i.fillStyle=n;for(let[s,r,a]of er(e,26,e*.15,3))ks(e,s,r,40,(o,l)=>{let c=e*.026*(1+a*.4);i.beginPath(),i.moveTo(o,l+c*1.2),i.bezierCurveTo(o-c*2.4,l-c*.5,o-c*1.1,l-c*2,o,l-c*.7),i.bezierCurveTo(o+c*1.1,l-c*2,o+c*2.4,l-c*.5,o,l+c*1.2),i.fill()})}],stars:["Stj\xE4rnor",(i,e,t,n)=>{i.fillStyle=n;for(let[s,r,a]of er(e,30,e*.13,5))ks(e,s,r,40,(o,l)=>{let c=e*(.02+a*.022);i.beginPath();for(let h=0;h<10;h++){let u=h%2?c*.42:c,d=h*Math.PI/5-Math.PI/2;i.lineTo(o+Ur(d)*u,l+cn(d)*u)}i.fill()})}],flower:["Sm\xE5blommor",(i,e,t,n)=>{for(let[s,r,a,o]of er(e,44,e*.1,7))ks(e,s,r,60,(l,c)=>{o<.35?(i.strokeStyle="#5d8a4a",i.lineWidth=e*.006,i.beginPath(),i.moveTo(l-8,c+9),i.quadraticCurveTo(l,c,l+9,c-8),i.stroke(),i.fillStyle="#6d9c56",i.beginPath(),i.ellipse(l+5,c+3,8,3.5,.6+a,0,zt),i.fill()):$f(i,l,c,e*(.026+a*.024),o>.78?Zf(n,"#ffffff",.45):n,"#f6cf5b",5,a*6)})}],roses:["Stora blommor",(i,e,t,n)=>{for(let[s,r,a]of er(e,9,e*.27,9))ks(e,s,r,120,(o,l)=>{i.fillStyle="#4f7d49";for(let c=0;c<3;c++){i.beginPath();let h=a*6+c*2.1;i.ellipse(o+Ur(h)*e*.09,l+cn(h)*e*.09,e*.055,e*.024,h,0,zt),i.fill()}for(let c=4;c>=0;c--){i.fillStyle=Zf(n,c%2?"#ffffff":"#30000f",c%2?.28:.1);for(let h=0;h<5;h++){let u=a*6+h*zt/5+c*.6,d=e*.0165*(c+.6);i.beginPath(),i.ellipse(o+Ur(u)*d,l+cn(u)*d,e*.012*(c+1.6),e*.0095*(c+1.8),u+1.57,0,zt),i.fill()}}})}],cherry:["K\xF6rsb\xE4r",(i,e,t,n)=>{for(let[s,r,a]of er(e,13,e*.2,11))ks(e,s,r,70,(o,l)=>{i.strokeStyle="#4d7a3a",i.lineWidth=e*.007;let c=e*.032;i.beginPath(),i.moveTo(o-c,l+c),i.quadraticCurveTo(o-c*.4,l-c,o+c*.3,l-c*1.8),i.quadraticCurveTo(o+c,l-c,o+c*1.3,l+c*1.2),i.stroke(),i.fillStyle="#5d9444",i.beginPath(),i.ellipse(o+c,l-c*1.9,c*.8,c*.36,-.3,0,zt),i.fill(),i.fillStyle=n;for(let[h,u]of[[-1,1.4],[1.3,1.7]])i.beginPath(),i.arc(o+h*c,l+u*c,c*.8,0,zt),i.fill();i.fillStyle="#ffffffaa";for(let[h,u]of[[-1.3,1.1],[1,1.4]])i.beginPath(),i.arc(o+h*c,l+u*c,c*.18,0,zt),i.fill()})}],leopard:["Leopard",(i,e,t,n)=>{let s=Si(13);for(let[r,a,o,l]of er(e,58,e*.093,13)){let c=e*(.026+o*.016),h=Array.from({length:9},()=>.75+s()*.5);ks(e,r,a,60,(u,d)=>{i.fillStyle=Zf(t,n,.35),i.beginPath(),i.ellipse(u,d,c*.75,c*.6,l*3,0,zt),i.fill(),i.strokeStyle=n,i.lineWidth=c*.52,i.lineCap="round";for(let f=0;f<3;f++){i.beginPath();for(let p=0;p<3;p++){let _=l*6+f*2.1+p*.62;i.lineTo(u+Ur(_)*c*h[f*3+p],d+cn(_)*c*.85*h[f*3+p])}i.stroke()}})}}],zebra:["Zebra",(i,e,t,n)=>{let s=i.getImageData(0,0,e,e),r=Fs(n),a=Vi(4,31),o=Vi(8,33);for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=c/e,u=l/e;if(cn(zt*(u*7+(a(h,u)-.5)*2.2+(o(h,u)-.5)*.6))>.12){let f=(l*e+c)*4;s.data[f]=r[0],s.data[f+1]=r[1],s.data[f+2]=r[2]}}i.putImageData(s,0,0)}],hounds:["Hundtand",(i,e,t,n)=>{i.fillStyle=n;let s=e/10,r=s/4;for(let a=0;a<10;a++)for(let o=0;o<10;o++){let l=a*s,c=o*s;i.beginPath();for(let[h,u]of[[0,0],[2,0],[2,1],[3,0],[4,0],[2,2],[2,3],[1,4],[0,4],[1,3],[1,2],[0,2]])i.lineTo(l+h*r,c+u*r);i.fill()}}],paisley:["Paisley",(i,e,t,n)=>{for(let[s,r,a]of er(e,13,e*.21,17))ks(e,s,r,90,(o,l)=>{i.save(),i.translate(o,l),i.rotate(a*6);let c=e*.05;for(let[h,u]of[[1.25,n],[.95,t],[.7,n],[.35,t]])i.fillStyle=u,i.beginPath(),i.moveTo(0,-c*1.7*h),i.bezierCurveTo(c*2*h,-c*.6*h,c*1.3*h,c*1.5*h,0,c*1.3*h),i.bezierCurveTo(-c*1.4*h,c*1.1*h,-c*.9*h,-c*.4*h,-c*.1*h,-c*.5*h),i.quadraticCurveTo(c*.5*h,-c*.9*h,0,-c*1.7*h),i.fill();i.restore()})}],tropic:["Tropiskt",(i,e,t,n)=>{for(let[s,r,a,o]of er(e,15,e*.19,19))ks(e,s,r,110,(l,c)=>{if(i.save(),i.translate(l,c),i.rotate(a*6.3),o<.6){i.strokeStyle=i.fillStyle=o<.3?"#2f8a5b":"#7cc06a",i.lineWidth=2;for(let h=-6;h<7;h++)i.beginPath(),i.ellipse(h*e*.012,0,e*.005,e*.062*(1-Math.abs(h)/9),h*.11,0,zt),i.fill();i.fillRect(-e*.09,-1.5,e*.18,3)}else $f(i,0,0,e*.062,n,"#fff0b8",5,0);i.restore()})}],nordic:["Nordiskt",(i,e,t,n)=>{i.fillStyle=n;let s=e/48,r=(a,o)=>i.fillRect((a%48+48)%48*s,(o%48+48)%48*s,s+.5,s+.5);for(let a=0;a<4;a++){let o=a*12+6;for(let l=-5;l<6;l++)for(let c=-5;c<6;c++){let h=Math.abs(l),u=Math.abs(c);(h===u&&h<5||h+u===5&&h&&u||!h&&u<3||!u&&h<3)&&r(o+l,12+c)}for(let l=0;l<12;l++)r(a*12+l,2+Math.abs(l%6-3)),r(a*12+l,24+Math.abs(l%6-3)),l%4===0&&(r(a*12+l,32),r(a*12+l+2,36),r(a*12+l,40),r(a*12+l+2,44))}}],deco:["Art deco",(i,e,t,n)=>{i.strokeStyle=n;let s=e/4;for(let r=-1;r<9;r++)for(let a=-1;a<5;a++){let o=(a+(r&1)/2)*s+s/2,l=r*s/2+s/2;i.fillStyle=t,i.beginPath(),i.arc(o,l,s/2,Math.PI,0),i.fill(),i.lineWidth=e*.006;for(let c of[.48,.36,.24,.12])i.beginPath(),i.arc(o,l,s*c,Math.PI,0),i.stroke()}}],brocade:["Brokad",(i,e,t,n)=>{i.fillStyle=n,i.globalAlpha=.85;for(let s=0;s<2;s++)for(let r=0;r<2;r++)for(let a of[0,.5]){let o=(s+.5+a)*e/2,l=(r+.25+a)*e/2;ks(e,o,l,90,(c,h)=>{for(let u of[-1,1])for(let d=0;d<4;d++)i.beginPath(),i.ellipse(c+u*e*.035*(1+d*.32),h-e*.07+d*e*.043,e*.014,e*.038,u*(.5+d*.28),0,zt),i.fill();i.beginPath(),i.ellipse(c,h-e*.02,e*.016,e*.07,0,0,zt),i.fill(),$f(i,c,h+e*.085,e*.022,n,t,6)})}}],mod:["Retrocirklar",(i,e,t,n)=>{let s=e/3;for(let r=0;r<3;r++)for(let a=0;a<3;a++){let o=(r+.5)*s,l=(a+.5)*s;for(let[c,h]of[[.44,n],[.32,t],[.2,r+a&1?"#7a2f12":n],[.09,t]])i.fillStyle=h,i.beginPath(),i.arc(o,l,s*c,0,zt),i.fill()}}],camo:["Kamouflage",(i,e,t,n)=>{let s=i.getImageData(0,0,e,e),r=Fs(t),a=Fs(n),o=a.map(d=>d*.55|0),l=r.map(d=>Math.min(255,d*1.25)),c=Vi(5,41),h=Vi(6,43),u=Vi(12,47);for(let d=0;d<e;d++)for(let f=0;f<e;f++){let p=f/e,_=d/e,g=c(p,_)*.75+u(p,_)*.25,m=h(_,p)*.75+u(_,p)*.25,v=g>.6?a:m>.62?o:m<.36?l:r,y=(d*e+f)*4;s.data[y]=v[0],s.data[y+1]=v[1],s.data[y+2]=v[2]}i.putImageData(s,0,0)}],galaxy:["Galax",(i,e,t,n)=>{let s=i.getImageData(0,0,e,e),r=Fs(t),a=Fs(n);for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=c/e,u=l/e,d=Math.max(0,Math.min(1,Mi(h,u,4,51)*2.4-.8)),f=(l*e+c)*4;for(let p=0;p<3;p++)s.data[f+p]=r[p]*.55*(1-d)+a[p]*d}i.putImageData(s,0,0);let o=Si(53);i.fillStyle="#fff";for(let l=0;l<260;l++){i.globalAlpha=.3+o()*.7;let c=o()**4*3+.6;i.beginPath(),i.arc(o()*e,o()*e,c,0,zt),i.fill()}}],marble:["Marmor",(i,e,t,n)=>{let s=i.getImageData(0,0,e,e),r=Fs(t),a=Fs(n);for(let o=0;o<e;o++)for(let l=0;l<e;l++){let c=l/e,h=o/e,u=Math.pow(1-Math.abs(cn(zt*(c+h+Mi(c,h,4,61)*2.4))),5),d=(o*e+l)*4;for(let f=0;f<3;f++)s.data[d+f]=r[f]*(1-u*.8)+a[f]*u*.8}i.putImageData(s,0,0)}]};function tp(i,e,t,n=512){let s=JM(n),r=s.getContext("2d",{willReadFrequently:!0});r.fillStyle=e,r.fillRect(0,0,n,n);let a=ep[i];return a&&(r.save(),a[1](r,n,e,t),r.restore()),s}var Fr=new Map;function eS(i,e,t){let n=i+e+t,s=Fr.get(n);if(s)return Fr.delete(n),Fr.set(n,s),s;if(s=new Nn(tp(i,e,t)),s.wrapS=s.wrapT=Sn,s.repeat.set(1/_g,1/_g),s.colorSpace=Nt,s.anisotropy=8,Fr.set(n,s),Fr.size>40){let[r,a]=Fr.entries().next().value;a.dispose(),Fr.delete(r)}return s}var tS=`varying vec3 vAux; varying vec3 vRest; uniform vec3 uTrim; uniform vec4 uOpt; uniform vec4 uCut; uniform vec3 uOmb; uniform float uShell; uniform vec2 uYr;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`;function tr(i){let e=hu[i.fab]??hu.cotton,t=new kt({side:Rt,roughness:e.r,metalness:e.me??0,color:16777215}),n=Qf(e.n),s=n.clone();s.repeat.set(n.userData.rep,n.userData.rep),s.needsUpdate=!0,t.normalMap=s,t.normalScale.setScalar(e.ns),i.pat&&i.pat!=="ombre"?t.map=eS(i.pat,i.col,i.pc):t.color.set(i.col),e.cc&&(t.clearcoat=e.cc,t.clearcoatRoughness=e.r*.5),e.sh&&(t.sheen=e.sh>1?1:e.sh,t.sheenRoughness=e.vel?.38:.6,t.sheenColor.set(i.col).lerp(new ge(1,1,1),e.vel?.25:.3).multiplyScalar(e.vel?1:.6),e.vel&&t.color.multiplyScalar(.75)),e.sat&&(t.anisotropy=.55*e.sat,t.anisotropyRotation=0,t.specularIntensity=1,t.sheen=.5,t.sheenRoughness=.3,t.sheenColor.set(i.col).lerp(new ge(1,1,1),.35).multiplyScalar(.6)),e.glass&&(t.transparent=!0,t.opacity=.42,t.envMapIntensity=2,t.iridescence=.6,t.depthWrite=!0),e.a&&(t.transparent=!0,t.opacity=e.a,t.side=xi),i.sheer&&(t.transparent=!0,t.opacity=i.sheer,t.depthWrite=!1,t.roughness=.6,t.sheen=.6,t.sheenColor.set(i.col),t.side=Rt);let r=t.userData.u={uTrim:{value:new ge(i.trim??i.col)},uOpt:{value:new ht(i.rib??0,i.plain?0:e.denim?2:1,e.seq?1:0,i.pat==="ombre"?1:0)},uCut:{value:new ht(-9,9,9,.0637)},uOmb:{value:new ge(i.pc??i.col)},uSway:{value:new ht},uT:{value:0},uShell:{value:i.shell??0},uTwist:{value:0},uYr:{value:new te(...i.yr??[0,1])}};return t.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aux; varying vec3 vAux; varying vec3 vRest; uniform vec4 uCut; uniform vec4 uSway; uniform float uT; uniform float uShell; uniform float uTwist;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAux=aux; vRest=position; { float lim=mix(uCut.w,1.,smoothstep(uCut.z,uCut.z-.045,position.y)); transformed-=normal*max(0.,aux.x*.06375-lim); transformed+=normal*uShell; transformed.y-=uShell*uShell*9.; }`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
{ float l=aux.z; float a=uTwist*l; float c=cos(a),s=sin(a); transformed.xz=mix(transformed.xz,mat2(c,-s,s,c)*transformed.xz,step(.001,l)); transformed.xyz+=uSway.xyz*l+vec3(sin(uT*2.1+transformed.y*7.+transformed.x*4.),0.,cos(uT*1.7+transformed.y*6.+transformed.x*5.))*l*uSway.w; transformed.y=max(transformed.y,mix(-9.,.004,step(.001,l))); }`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
`+tS).replace("#include <map_fragment>",`#include <map_fragment>
if(vRest.y<uCut.x||vRest.y>uCut.y) discard;
float ed=vAux.y*.06375; if(uOpt.w>.5) diffuseColor.rgb=mix(uOmb,diffuseColor.rgb,smoothstep(uYr.x,uYr.y,vRest.y));
float ribb=uOpt.x>.001?1.-smoothstep(uOpt.x-.0012,uOpt.x+.0012,ed):0.; diffuseColor.rgb=mix(diffuseColor.rgb,uTrim,ribb);
if(uOpt.y>.5&&ribb<.5){ float g=1.-smoothstep(.0006,.0018,abs(ed-.011)); float ln=uOpt.y>1.5?1.:.35; vec2 q=vMapUvX; float da=step(.35,fract((q.x+q.y)*170.)); diffuseColor.rgb=uOpt.y>1.5?mix(diffuseColor.rgb*(1.-.25*g),vec3(.78,.5,.2),g*da*.85):diffuseColor.rgb*(1.-g*.16); diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.004,ed)); }
if(uOpt.y>1.5){ diffuseColor.rgb*=.88+.24*h21(floor(vMapUvX*vec2(900.,260.))); }
if(uShell>.0001){ vec2 q=vMapUvX*420.; q+=vec2(sin(vMapUvX.y*60.),cos(vMapUvX.x*50.))*1.2; vec2 id=floor(q),f=fract(q)-.5; float h=h21(id); if(length(f)>.5*(1.-uShell/(.022*(.45+.55*h)))) discard; diffuseColor.rgb*=.62+.55*uShell/.022; }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.85,ribb);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-ribb;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(ribb>.5){ vec3 tx=normalize(dFdx(vViewPosition)); float w=cos(vMapUvX.x*1300.)*clamp(1.-fwidth(vMapUvX.x)*600.,0.,1.); vec3 du=normalize(dFdx(vMapUvX.x)*dFdx(-vViewPosition)+dFdy(vMapUvX.x)*dFdy(-vViewPosition)+1e-7); normal=normalize(normal+du*w*.55); diffuseColor.rgb*=.86+.14*(1.-w*w); }
if(uOpt.z>.5&&ribb<.5){ vec2 q=vMapUvX*210.; q.x+=mod(floor(q.y),2.)*.5; vec2 id=floor(q),f=fract(q)-.5; float k=clamp(1.3-fwidth(q.x)*1.1,0.,1.); vec3 r=vec3(h21(id),h21(id+17.3),h21(id+41.7))-.5; float rim=smoothstep(.5,.42,length(f)); normal=normalize(normal+r*mix(.30,.62,k)); diffuseColor.rgb*=mix(1.,.45+.55*rim,k); }`).replace("void main() {",`varying vec2 vUvM; 
#define vMapUvX vUvM
void main() {`),a.vertexShader=a.vertexShader.replace("void main() {",`varying vec2 vUvM;
void main() { vUvM=uv;`)},t.customProgramCacheKey=()=>"tyg",t}var Le=(i=0,e=0,t=0)=>new D(i,e,t),vt=Math.PI,Oe=Math.sin,Ye=Math.cos,zr={head:["Huvud",{tiara:["Tiara","#e8e4da"],krona:["Kungakrona","#d8a93a"],diadem:["Diadem","#c22b4a"],parlband:["P\xE4rldiadem","#f6f1e8"],rosett:["Stor rosett","#e23d72"],blomkrans:["Blomsterkrans","#f28aa5"],basker:["Basker","#a31f2c"],mossa:["Stickad m\xF6ssa","#d9cdb8"],keps:["Keps","#23345c"],solhatt:["Solhatt","#e6cfa0"],fedora:["Fedora","#3b3230"],cowboy:["Cowboyhatt","#a06a3c"],hoghatt:["H\xF6g hatt","#17161a"],haxhatt:["H\xE4xhatt","#231a35"],kattoron:["Katt\xF6ron","#17161a"],kaninoron:["Kanin\xF6ron","#ffffff"],horn:["Dj\xE4vulshorn","#c0142b"],gloria:["Gloria","#f3cf63"],sloja:["Brudsl\xF6ja","#ffffff"],horlurar:["H\xF6rlurar","#ff7fb0"],fascinator:["Fascinator","#17161a"]}],eyes:["\xD6gon",{solglas:["Solglas\xF6gon","#141316"],kattglas:["Cat eye","#c1122b"],runda:["Runda glas\xF6gon","#c79a48"],hjartglas:["Hj\xE4rtglas\xF6gon","#ff4f8f"],aviator:["Pilotglas\xF6gon","#c9a24a"],visir:["Rymdvisir","#54d6ff"],mask:["Maskeradmask","#7a1f4b"]}],ears:["\xD6ron",{ringar:["Guldringar","#d8a93a"],parlor:["P\xE4rl\xF6rh\xE4ngen","#f6f1e8"],droppar:["Kristalldroppar","#bfe4ff"],stjarnor:["Stj\xE4rnor","#d8dce6"],tofs:["Tofs\xF6rh\xE4ngen","#e23d72"]}],neck:["Hals",{parlor:["P\xE4rlhalsband","#f8f3ea"],choker:["Choker","#17161a"],kedja:["Guldkedja","#d8a93a"],hjarta:["Hj\xE4rtberlock","#e0315f"],juvel:["Juvelcollier","#58b7e8"],halsduk:["Halsduk","#a81f2b"],scarf:["Sidenscarf","#e9a13b"],fluga:["Fluga","#17161a"],slips:["Slips","#7a1528"]}],hands:["H\xE4nder",{langhandske:["L\xE5nga handskar","#17161a"],korthandske:["Korta handskar","#ffffff"],armband:["Armband","#d8a93a"],klocka:["Klocka","#c9ced8"],manschett:["Breda manschetter","#d8a93a"]}],bag:["V\xE4ska",{handvaska:["Handv\xE4ska","#8f1b2c"],kuvert:["Kuvertv\xE4ska","#d8a93a"],kedjevaska:["Kedjev\xE4ska","#17161a"],hjartvaska:["Hj\xE4rtv\xE4ska","#ff5f98"],korg:["Korgv\xE4ska","#d2ab6d"],ryggsack:["Ryggs\xE4ck","#3a5a40"]}],back:["Rygg",{angel:["\xC4nglavingar","#ffffff"],fjaril:["Fj\xE4rilsvingar","#5b6ff0"],alv:["\xC4lvvingar","#c4f2d2"],drake:["Drakvingar","#5a1026"]}],prop:["I handen",{bukett:["Bukett","#f28aa5"],trollspo:["Trollsp\xF6","#f3cf63"],solfjader:["Solfj\xE4der","#b3112c"],mikrofon:["Mikrofon","#c9ced8"],ballong:["Hj\xE4rtballong","#ff3d6e"],mobil:["Mobil","#17161a"],kaffe:["Kaffe to go","#f3efe6"]}]};var ap=(i,e={})=>new kt({color:i,roughness:.5,side:Rt,...e}),tn=i=>new Ht({color:i,metalness:1,roughness:.2}),$a=i=>ap(i,{roughness:.2,clearcoat:1,sheen:1,sheenColor:new ge(16767208),iridescence:.5}),Hi=i=>new kt({color:i,roughness:.03,metalness:.25,clearcoat:1,envMapIntensity:2.6,iridescence:.4});var Ce=(i,e={})=>ap(i,{roughness:.8,sheen:.5,sheenColor:new ge(i).lerp(new ge(1,1,1),.4),...e}),Q=(i,e)=>new Ut(i,e),Pe=(i,e,t,n,s=0,r=0,a=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,a),i),wt=(...i)=>{let e=new nt;return e.add(...i),e},Wt=(i,e,t=48,n=8,s=!1)=>new Es(new ki(i,s,"centripetal"),t,e,n,s),zn=(i,e,t,n)=>Array.from({length:i},(s,r)=>n(e+(t-e)*r/(i-1),r/(i-1))),An=(i,e=48)=>new Tr(i.map(([t,n])=>new te(Math.max(t,1e-4),n)),e),op=(i,e,t=.15)=>{let n=new kn;n.moveTo(0,-1),n.bezierCurveTo(-.5,-.55,-1.05,-.15,-1.02,.32),n.bezierCurveTo(-1,.82,-.35,1,0,.5),n.bezierCurveTo(.35,1,1,.82,1.02,.32),n.bezierCurveTo(1.05,-.15,.5,-.55,0,-1);let s=new Fi(n,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:5,curveSegments:18});return s.center(),s.scale(i,i,i),s},sp=(i,e=.3)=>{let t=new kn;for(let s=0;s<10;s++){let r=s%2?.42:1,a=vt/2+s*vt/5;t.lineTo(Ye(a)*r,Oe(a)*r)}let n=new Fi(t,{depth:e,bevelEnabled:!0,bevelThickness:.12,bevelSize:.08,bevelSegments:3});return n.center(),n.scale(i,i,i),n};function pu(i,e,t=0){let n=new nt,s=Ce(e,{roughness:.65});for(let r=0;r<3;r++)for(let a=0;a<6;a++){let o=new jt(i*(.55-r*.1),10,7);o.scale(1,.26,.72);let l=Q(o,s),c=a*vt/3+r*.5+t;Pe(l,Ye(c)*i*(.52-r*.16),r*i*.16,Oe(c)*i*(.52-r*.16),0,-c,.35+r*.35),n.add(l)}return n.add(Pe(Q(new jt(i*.2,10,8),Ce("#f0c24f")),0,i*.42,0)),n}function rp(i,e,t="satin"){let n=Ce(e,{roughness:t==="satin"?.32:.8,side:Rt}),s=new nt;for(let a of[-1,1]){let c=[],h=[];for(let d=0;d<=20;d++){let f=d/20*2*vt,p=(1-Ye(f))/2;for(let _=0;_<9;_++){let g=_/8-.5,m=i*(.18+.62*p**.8);c.push(a*i*p*1.05,g*m-.06*i*p,Oe(f)*.22*i*p**.5+.05*i*Oe(g*17)*(1-p))}}for(let d=0;d<20;d++)for(let f=0;f<8;f++){let p=d*9+f;h.push(p,p+9,p+9+1,p,p+9+1,p+1)}let u=new st;u.setAttribute("position",new We(c,3)),u.setAttribute("uv",new We(new Float32Array(c.length/3*2),2)),u.setIndex(h),u.computeVertexNormals(),s.add(Q(u,n))}let r=new jt(i*.15,14,10);return r.scale(.85,1.1,.8),s.add(Q(r,n)),s}function vn(i){let e=i.L.ank,t=e.skull[0],n=(e.skull[1]+e.skull[2])/2,s=(e.skull[2]-e.skull[1])/2,r=/^(kort|ingen|snagg)/.test(i.look.hair)?0:/afro|lockar/.test(i.look.hair)?.026:.012;return{hw:t+.008+r,hz:s+.008+r,zc:n,top:e.top[1]+r*.8,y:e.eye[1]+.058,k:e,hy:e.eye[1]+.034}}function Or(i,e,t,n,s={}){let r=vn(i);r.hw*=1.045,r.hz*=1.045;let a=new nt,o=c=>(c.scale(r.hw,1,r.hz),c),l=An(e.map(([c,h])=>[c,h*(r.top+.014-r.hy)]));if(s.pinch){let c=l.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),d=c.getY(h),f=c.getZ(h),p=Math.max(0,d/(r.top-r.hy)-.55)/.6;c.setY(h,d-s.pinch*p*Math.exp(-((u/.32)**2))*(.6+.4*f)),c.setX(h,u*(1-.25*p*Math.max(0,f)))}l.computeVertexNormals()}if(a.add(Q(o(l),n)),t){let c=An([...t,...t.slice().reverse().map(([h,u])=>[h,u-.0025])],72);if(s.bend){let h=c.attributes.position;for(let u=0;u<h.count;u++){let d=h.getX(u),f=h.getZ(u),p=Math.hypot(d,f);p>1&&h.setY(u,h.getY(u)+s.bend(d,f,p-1))}c.computeVertexNormals()}a.add(Q(o(c),n))}return s.band&&a.add(Q(o(An([[1.012,.004],[1.022,.006],[1.018,.024],[1.008,.026]])),s.band)),Pe(a,0,r.hy,r.zc,s.tilt??-.1,0,s.roll??0),a}var Mg=i=>{let e=new nt;return e.add(i),e},uu=(i,e,t)=>{let n=vn(i),s=Math.max(0,Math.min(1,(t-n.y)/(n.top-n.y))),r=Math.sqrt(1-s*s*.98);return Le(Oe(e)*n.hw*r,t,n.zc+Ye(e)*n.hz*r)},Za=(i,e,t)=>{let n=vn(i);return zn(41,-vt/2,vt/2,(s,r)=>{let a=Oe(s),o=Ye(s);return Le(a*(n.hw+.001),n.k.ear[1]+.02+o*(n.top-n.k.ear[1]-.018),n.zc+.004+e*o)})},nS={tiara(i,e){let t=vn(i),n=new nt,s=tn(e),r=t.y+.034,a=(o,l)=>uu(i,o,r+0).multiply(Le(1,1,1)).add(Le(0,l,l*-.18));n.add(Q(Wt(zn(33,-1.35,1.35,o=>a(o,0)),.0022,60),s));for(let o=-4;o<=4;o++){let l=o*.25,c=.046-Math.abs(o)*.0065;n.add(Q(Wt([a(l-.11,0),a(l-.09,c*.5),a(l,c),a(l+.09,c*.5),a(l+.11,0)],.0014,24,6),s));let h=a(l,c+.003);n.add(Pe(Q(new Ts(o?.0048:.0085),Hi("#dff1ff")),h.x,h.y,h.z));let u=a(l,c*.42),d=Q(new jt(o?.0042:.0068,12,10),Hi(o%2?"#dff1ff":"#ffb6cf"));d.position.copy(u),n.add(d)}return[["head",n]]},krona(i,e){let t=vn(i),n=new nt,s=tn(e),r=t.y+.022,a=An([[1,0],[1.03,.002],[1.03,.018],[1,.02]],60);a.scale(t.hw*.985,1,t.hz*.985),n.add(Q(a,s));for(let o=0;o<10;o++){let l=o*vt/5,c=Le(Oe(l)*t.hw,.02,Ye(l)*t.hz),h=o%2===0,u=h?.052:.032,d=new Ss(.013,u,4);d.scale(1,1,.35);let f=Q(d,s);f.position.copy(c).add(Le(Oe(l)*.004,u/2-.002,Ye(l)*.004)),f.rotation.y=l,n.add(f);let p=Q(new jt(h?.0062:.0045,14,10),h?Hi(["#c0142b","#1f5fd0","#0f8a4f"][o/2%3]):$a("#fff6ea"));p.position.copy(c).add(Le(Oe(l)*.006,u+.002,Ye(l)*.006)),n.add(p);let _=Q(new Ts(.006),Hi(o%2?"#1f5fd0":"#c0142b"));_.position.set(Oe(l)*t.hw*1.03,.01,Ye(l)*t.hz*1.03),n.add(_)}return Pe(n,0,r,t.zc-.006,-.14),[["head",n]]},diadem(i,e){return[["head",Q(Wt(Za(i,.012),.0058,60,10),Ce(e,{roughness:.35}))]]},parlband(i,e){let t=new nt;return Za(i,.012).forEach((s,r)=>{if(r<3||r>37)return;let a=Q(new jt(.0068-Math.abs(r-20)*12e-5,14,10),$a(e));a.position.copy(s),t.add(a)}),[["head",t]]},rosett(i,e){let t=vn(i),n=rp(.085,e);return Pe(n,0,t.top-.008,t.zc-.035,-.5),[["head",wt(n,Q(Wt(Za(i,-.012),.003,50,8),Ce(e,{roughness:.4})))]]},blomkrans(i,e){let t=new nt,n=vn(i);t.add(Q(Wt(zn(40,0,2*vt*39/40,r=>uu(i,r,n.y+.022).add(Le(0,Ye(r)*.012,0))),.003,90,6,!0),Ce("#5d8a4a")));let s=[e,"#ffffff","#f6cf5b",new ge(e).lerp(new ge("#ffffff"),.45)];for(let r=0;r<22;r++){let a=r/22*2*vt,o=uu(i,a,n.y+.022).add(Le(0,Ye(a)*.012,0)),l=pu(.011+r*7%5*.0022,s[r%4],r),c=Le(Oe(a),.35,Ye(a)).normalize();if(l.position.copy(o).addScaledVector(c,.004),l.quaternion.setFromUnitVectors(Le(0,1,0),c),t.add(l),r%2){let h=new jt(.011,8,6);h.scale(1,.12,.42);let u=Q(h,Ce("#6a9c55"));u.position.copy(o).addScaledVector(c,.002),u.rotation.set(0,a,.4),t.add(u)}}return[["head",t]]},basker(i,e){let t=vn(i),n=new jt(1,40,24);n.scale(t.hw*1.36,.034,t.hz*1.28);let s=n.attributes.position;for(let a=0;a<s.count;a++)s.getY(a)<0&&s.setY(a,s.getY(a)*.75);n.computeVertexNormals();let r=wt(Q(n,Ce(e,{roughness:.95,sheen:1})),Pe(Q(new ln(.002,.003,.012,8),Ce(e)),0,.036,0));return Pe(r,.016,t.top-.034,t.zc-.02,-.3,0,-.26),[["head",r]]},mossa(i,e){let t=vn(i),n=tr({fab:"rib",col:e,plain:1}),s=Sg(e),r=Or(i,[[1.02,-.12],[1.05,.1],[1.04,.45],[.92,.78],[.62,1.02],[.2,1.14],[0,1.16]],null,s),a=An([[1.03,-.012],[1.085,-.008],[1.09,.036],[1.03,.04]]);a.scale(t.hw,1,t.hz),r.add(Q(a,s));let o=new Na(.026,4),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=.82+.36*Math.abs(Oe(l.getX(c)*900)*Ye(l.getY(c)*800)*Oe(l.getZ(c)*1e3));l.setXYZ(c,l.getX(c)*h,l.getY(c)*h,l.getZ(c)*h)}return o.computeVertexNormals(),r.add(Pe(Q(o,Ce("#ffffff",{roughness:1})),0,(t.top-t.hy)*1.18+.026,0)),[["head",r]]},keps(i,e){let t=vn(i),n=Ce(e),s=Or(i,[[1.02,-.05],[1.04,.3],[.98,.62],[.72,.92],[.3,1.05],[0,1.07]],null,n),r=[],a=[],o=24;for(let c=0;c<=o;c++){let h=-1.15+2.3*c/o;for(let u=0;u<=6;u++){let d=u/6,f=1.02+d*.72*Math.max(0,Ye(h/1.15*vt/2))**.55;if(r.push(Oe(h)*t.hw*(1.02+(f-1.02)*.35),-.004-.02*d*d-Math.abs(Oe(h))**2*.012*(1+d),Ye(h)*t.hz*f),c<o&&u<6){let p=c*7+u;a.push(p,p+7,p+8,p,p+8,p+1)}}}let l=new st;return l.setAttribute("position",new We(r,3)),l.setIndex(a),l.computeVertexNormals(),s.add(Q(l,n)),s.add(Pe(Q(new jt(.006,10,8),n),0,(t.top-t.hy)*1.07+.012,0)),[["head",s]]},solhatt(i,e){return[["head",Or(i,[[1.02,0],[1.03,.3],[.97,.75],[.8,.98],[.4,1.08],[0,1.09]],[[1,.001],[1.4,-.004],[1.9,-.012],[2.35,-.03]],Ce(e,{roughness:.9}),{band:Ce("#17161a"),bend:(t,n,s)=>Oe(Math.atan2(t,n)*3)*.01*s,tilt:-.16})]]},fedora(i,e){return[["head",Or(i,[[1.02,0],[1.04,.3],[1,.75],[.9,1.05],[.55,1.22],[0,1.2]],[[1,.001],[1.3,-.002],[1.62,.004]],Ce(e,{roughness:.92}),{band:Ce("#120f10",{roughness:.4}),pinch:.03,bend:(t,n,s)=>(Math.abs(t)-n*.6)*.022*s,tilt:-.1,roll:-.06})]]},cowboy(i,e){return[["head",Or(i,[[1.02,0],[1.04,.35],[.98,.85],[.86,1.22],[.5,1.36],[0,1.32]],[[1,.001],[1.35,-.002],[1.95,0]],Ce(e,{roughness:.75}),{band:Ce("#3a2214",{roughness:.4}),pinch:.045,bend:(t,n,s)=>Math.max(0,Math.abs(t)-.5)**1.6*.04*(1+s)-Math.abs(n)*.012*s})]]},hoghatt(i,e){let t=vn(i);return[["head",Or(i,[[.98,0],[1,.3],[1,1.4],[1.05,1.9],[1.04,1.93],[0,1.93]],[[.98,.001],[1.3,-.003],[1.5,.003]],Ce(e,{roughness:.35}),{band:Ce("#8f1b2c",{roughness:.3}),bend:(n,s,r)=>Math.abs(n)**2*.02*r})]]},haxhatt(i,e){return[["head",Or(i,[[1.02,0],[1,.3],[.8,.9],[.55,1.6],[.32,2.3],[.14,3],[0,3.35]],[[1,.001],[1.5,-.006],[2.15,-.022]],Ce(e,{roughness:.9}),{band:Ce("#c9a24a",{roughness:.3}),bend:(t,n,s)=>Oe(Math.atan2(t,n)*2+1)*.012*s,tilt:-.2})]]},kattoron(i,e){let t=vn(i),n=wt(Q(Wt(Za(i,.01),.0042,60,8),Ce(e,{roughness:.4})));for(let s of[-1,1]){let r=new Ss(.03,.056,20,6,!0);r.scale(1,1,.45);let a=new Ss(.021,.042,20,1,!0);a.scale(1,1,.4);let o=wt(Q(r,Ce(e,{roughness:.95,sheen:1})),Pe(Q(a,Ce("#f5a3b8")),0,-.004,.0065));Pe(o,s*.052,t.top+.012,t.zc+.012,.05,s*-.25,s*-.32),n.add(o)}return[["head",n]]},kaninoron(i,e){let t=vn(i),n=wt(Q(Wt(Za(i,.01),.0042,60,8),Ce(e,{roughness:.5})));for(let s of[-1,1]){let r=new jt(1,20,20);r.scale(.022,.078,.009);let a=r.clone();a.scale(.62,.84,1);let o=wt(Q(r,Ce(e,{roughness:.95,sheen:1})),Pe(Q(a,Ce("#f7b4c6")),0,-.002,.0035));Pe(o,s*.038,t.top+.07,t.zc+.004,-.08,s*-.2,s*-.16),n.add(o)}return[["head",n]]},horn(i,e){let t=vn(i),n=new nt;for(let s of[-1,1]){let r=[Le(0,0,0),Le(s*.012,.02,.002),Le(s*.014,.042,.008),Le(s*.004,.062,.014)],a=Wt(r,.01,24,12),o=a.attributes.position;for(let l=0;l<o.count;l++){let c=Math.floor(l/13)/24,h=new ki(r,!1,"centripetal").getPointAt(c),u=Le().fromBufferAttribute(o,l).sub(h).multiplyScalar(1-c*.96).add(h);o.setXYZ(l,u.x,u.y,u.z)}a.computeVertexNormals(),n.add(Pe(Q(a,Ce(e,{roughness:.25,clearcoat:.8})),s*.046,t.top-.01,t.zc+.035))}return[["head",n]]},gloria(i,e){let t=vn(i),n=Q(new Un(.072,.0045,12,60),new Ht({color:e,emissive:e,emissiveIntensity:1.6,roughness:.3}));return Pe(n,0,t.top+.055,t.zc,vt/2-.12),[["head",n]]},sloja(i,e){let t=vn(i),n=[],s=[],r=44,a=26;for(let h=0;h<=r;h++){let u=-1.25+2.5*h/r+vt;for(let d=0;d<=a;d++){let f=d/a,p=t.top+.004-f*1.05,_=f<.12?Math.sin(f/.12*vt/2):1+(f-.12)*1.5,g=.012*Oe(h*1.35+Oe(h)*1.2)*Math.min(1,f*3);if(n.push(Oe(u)*(t.hw*1.02*_+g),p,t.zc-.01+Ye(u)*(t.hz*1.02*_+g)-(f>.2?.05*(f-.2):0)),h<r&&d<a){let m=h*(a+1)+d;s.push(m,m+a+1,m+a+2,m,m+a+2,m+1)}}}let o=new st;o.setAttribute("position",new We(n,3)),o.setIndex(s),o.computeVertexNormals();let l=Q(o,ap(e,{transparent:!0,opacity:.34,depthWrite:!1,roughness:.7}));l.renderOrder=3,l.userData.noShadow=1;let c=Q(Wt(zn(20,vt-1.1,vt+1.1,h=>uu(i,h,t.top-.022)),.004,30,8),$a("#fff8ee"));return[["head",wt(l,c)]]},horlurar(i,e){let t=vn(i),n=t.k,s=Ce(e,{roughness:.3,clearcoat:.5}),r=wt(Q(Wt(Za(i,0).map(a=>a.multiply(Le(1.06,1,1)).add(Le(0,.006,0))),.006,60,10),s));for(let a of[-1,1]){let o=An([[0,-.014],[.03,-.013],[.036,-.004],[.036,.006],[.028,.014],[0,.015]],32);r.add(Pe(Q(o,s),a*(Math.abs(n.ear[0])+.008),n.ear[1]-.004,n.ear[2]+.004,0,0,a*-vt/2)),r.add(Pe(Q(new Un(.024,.009,12,28),Ce("#1a181c")),a*(Math.abs(n.ear[0])-.004),n.ear[1]-.004,n.ear[2]+.004,0,vt/2,0))}return[["head",r]]},fascinator(i,e){let t=vn(i),n=new nt;n.add(Q(An([[0,.006],[.045,.004],[.058,-.002],[.052,-.005],[0,-.002]]),Ce(e,{roughness:.5})));let s=pu(.028,e);s.position.set(.01,.006,0),n.add(s);for(let r=0;r<9;r++){let a=-1+r*.25;n.add(Q(Wt([Le(0,.01,0),Le(Oe(a)*.03,.05,-.02),Le(Oe(a)*.075,.085-r%3*.01,-.05-r%2*.02)],.0011,20,5),Ce(e)))}return Pe(n,.058,t.top-.012,t.zc+.035,.25,0,-.62),[["head",n]]}},Sg=i=>{let e=Ce(i,{roughness:.95}),t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,64,64);for(let r=0;r<4;r++)for(let a=0;a<8;a++)n.strokeStyle="#e8e8e8",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(r*16+3,a*8),n.lineTo(r*16+8,a*8+7),n.lineTo(r*16+13,a*8),n.stroke();let s=new Nn(t);return s.wrapS=s.wrapT=Sn,s.repeat.set(16,7),e.bumpMap=s,e.bumpScale=2.5,e};function Rl(i,e,t){let n=i.L.ank,s=new nt,r=n.eye[0],a=n.eye[1]-.002,o=n.nose[2]-.01,l=t.metal?tn(e):Ce(e,{roughness:.15,clearcoat:1}),c=new kt({color:t.lens??"#1a1418",roughness:.04,metalness:.1,transparent:!0,opacity:t.op??.82,clearcoat:1,side:Rt,envMapIntensity:1.5,depthWrite:!1}),h=d=>{let f=d.attributes.position;for(let p=0;p<f.count;p++){let _=f.getX(p);f.setZ(p,f.getZ(p)-_*_*3.4)}return d.computeVertexNormals(),d};for(let d of[-1,1]){let f=zn(41,0,2*vt*40/41,v=>{let[y,x]=t.shape(v);return Le(d*(r+y),a+x,o)});s.add(Q(h(Wt(f,t.t??.0021,80,8,!0)),l));let p=new kn(f.map(v=>new te(v.x,v.y))),_=new As(p,24);_.translate(0,0,o);let g=Q(h(_),c);g.renderOrder=4,s.add(g);let m=Math.max(...f.map(v=>Math.abs(v.x)));s.add(Q(Wt([Le(d*m,a+.007,o-m*m*3.4),Le(d*(m+.006),a+.007,o-m*m*3.4-.012),Le(d*(Math.abs(n.ear[0])-.004),a+.003,n.ear[2]+.012),Le(d*(Math.abs(n.ear[0])-.008),a-.014,n.ear[2]-.01)],.0017,30,6),l))}let u=r-Math.abs(Math.min(...zn(41,0,6.28,d=>t.shape(d)[0])));return s.add(Q(h(Wt([Le(-u,a+.005,o),Le(0,a+.009,o+.002),Le(u,a+.005,o)],.0018,16,6)),l)),[["head",s]]}var iS={solglas:(i,e)=>Rl(i,e,{shape:t=>[Ye(t)*.0265*(1+.1*Oe(t)),Oe(t)*.0205+(Oe(t)>0?-.002:0)],t:.003}),kattglas:(i,e)=>Rl(i,e,{shape:t=>{let n=Ye(t)*.027,s=Oe(t)*.0165;return[n+(n>0&&s>0?.004:0),s+Math.max(0,n)*.42*(s>-.004?1:.3)]},t:.0027,lens:"#2a0f16",op:.75}),runda:(i,e)=>Rl(i,e,{shape:t=>[Ye(t)*.0225,Oe(t)*.0225],metal:1,t:.0011,lens:"#ffffff",op:.1}),hjartglas:(i,e)=>Rl(i,e,{shape:t=>{let n=16*Oe(t)**3,s=13*Ye(t)-5*Ye(2*t)-2*Ye(3*t)-Ye(4*t);return[n*.00168,s*.00155+.003]},lens:e,op:.6,t:.0024}),aviator:(i,e)=>Rl(i,e,{shape:t=>{let n=Ye(t),s=Oe(t);return[n*.0265*(s<0?1-.18*s*s:1),s*.0215-.003+(s>0?-s*.005:0)]},metal:1,t:.0012,lens:"#3b2a18",op:.74}),visir(i,e){let t=i.L.ank,n=vn(i),s=[],r=[];for(let o=0;o<=40;o++){let l=-1.5+3*o/40;for(let c=0;c<5;c++){let h=t.eye[1]+.019-c*.0095*(1-.15*Math.abs(Oe(l)));if(s.push(Oe(l)*(n.hw+.004),h,n.zc+Ye(l)*(t.nose[2]-n.zc+.004)),o<40&&c<4){let u=o*5+c;r.push(u,u+5,u+6,u,u+6,u+1)}}}let a=new st;return a.setAttribute("position",new We(s,3)),a.setIndex(r),a.computeVertexNormals(),[["head",Q(a,new kt({color:e,emissive:e,emissiveIntensity:.35,roughness:.05,metalness:.6,transparent:!0,opacity:.78,side:Rt,clearcoat:1}))]]},mask(i,e){let t=i.L.ank,n=new kn,s=zn(60,0,2*vt,c=>{let h=Ye(c),u=Oe(c);return new te(h*.066,u>0?u*.03+Math.max(0,Math.abs(h)-.45)*.04:u*.026*(1-.75*Math.exp(-((h/.28)**2))))});n.setFromPoints(s);for(let c of[-1,1]){let h=new ws;h.setFromPoints(zn(24,0,2*vt,u=>new te(c*t.eye[0]+Ye(u)*.0165,Oe(u)*.0092+Ye(u)*c*.002))),n.holes.push(h)}let r=new As(n,24),a=r.toNonIndexed(),o=a.attributes.position;for(let c=0;c<o.count;c++){let h=o.getX(c);o.setZ(c,-h*h*7.5+.01*Math.exp(-((h/.011)**2)))}a.computeVertexNormals();let l=wt(Q(a,Ce(e,{roughness:.35,sheen:1})));l.add(Q(Wt(s.map(c=>Le(c.x,c.y,-c.x*c.x*7.5+.01*Math.exp(-((c.x/.011)**2)))),.0014,100,6,!0),tn("#d8a93a")));for(let c=0;c<7;c++){let h=-.7+c*.22,u=new jt(1,8,12);u.scale(.008,.04,.0015),l.add(Pe(Q(u,Ce(c%2?e:"#d8a93a")),.046+Oe(h)*.018,.05+Ye(h)*.016,-.018,-.3,0,-h))}return Pe(l,0,t.eye[1],t.nose[2]-.006),[["head",l]]}},Cl=(i,e)=>{let t=i.L.ank.lobe;return[-1,1].map(n=>{let s=e(n);return s.position.set(n*(t[0]+.001),t[1]+.004,t[2]+.002),["head",Mg(s)]})},sS={ringar:(i,e)=>Cl(i,t=>wt(Pe(Q(new Un(.017,.0017,10,36),tn(e)),0,-.018,0,0,vt/2-t*.3))),parlor:(i,e)=>Cl(i,t=>wt(Q(new jt(.0058,16,12),$a(e)),Pe(Q(new jt(.0085,16,12),$a(e)),0,-.017,0))),droppar:(i,e)=>Cl(i,t=>wt(Q(new Ts(.0048),Hi(e)),Pe(Q(new ln(6e-4,6e-4,.018,5),tn("#d9dce4")),0,-.012,0),Pe(Q(An([[0,.013],[.0035,.004],[.0065,-.004],[.0045,-.01],[0,-.012]],7),Hi(e)),0,-.032,0))),stjarnor:(i,e)=>Cl(i,t=>wt(Pe(Q(sp(.0075),tn(e)),t*.002,0,0,0,vt/2*t*.6),Pe(Q(sp(.012),tn(e)),t*.003,-.026,0,0,t*.9),Pe(Q(new ln(5e-4,5e-4,.018,5),tn(e)),0,-.012,0))),tofs:(i,e)=>Cl(i,t=>{let n=wt(Q(new jt(.005,12,10),tn("#d8a93a")));for(let s=0;s<16;s++){let r=s*2.4,a=.0045*Math.sqrt(s/16);n.add(Pe(Q(new ln(8e-4,.0011,.042,5),Ce(e)),Ye(r)*a,-.028,Oe(r)*a))}return n.add(Pe(Q(new ln(.0045,.005,.006,12),tn("#d8a93a")),0,-.007,0)),n})},du=(i,e,t=.064,n=0)=>s=>{let r=i.L.ank,a=Math.max(0,Ye(s)*.5+.5);return Le(Oe(s)*(t+e*.55*a),r.neck[1]-.012-e*a**1.6+.018*(1-a),r.neck[2]+.012+Ye(s)*(t+.012+e*.42)+(Ye(s)>0?n:0))},rS={parlor(i,e){let t=du(i,.034),n=new nt;for(let s=0;s<52;s++){let r=Q(new jt(.0052+.0012*(Ye(s/52*2*vt)+1)/2,14,10),$a(e));r.position.copy(t(s/52*2*vt)),n.add(r)}return[["spine_03",n]]},choker(i,e){let t=i.L.ank,n=An([[1,-.007],[1.03,-.007],[1.03,.007],[1,.007]],60);n.scale(.0565,1,.0595);let s=wt(Q(n,Ce(e,{roughness:.9})),Pe(Q(new Ts(.006),Hi("#dfe9ff")),0,-.002,.063));return Pe(s,0,t.neck[1]+.046,t.neck[2]+.022,.22),[["neck_01",s]]},kedja(i,e){let t=du(i,.075),n=new nt,s=tn(e);for(let r=0;r<74;r++){let a=r/74*2*vt,o=Q(new Un(.005,.0014,7,14),s);o.position.copy(t(a)),o.scale.x=1.35;let l=t(a+.03).sub(t(a-.03)).normalize();o.quaternion.setFromUnitVectors(Le(1,0,0),l),o.rotateX(r%2?1.2:.3),n.add(o)}return[["spine_03",n]]},hjarta(i,e){let t=du(i,.07),n=wt(Q(Wt(zn(60,0,2*vt*59/60,t),9e-4,120,5,!0),tn("#d8a93a"))),s=Q(op(.0095,.4),Hi(e)),r=t(0);return s.position.copy(r).add(Le(0,-.011,.004)),n.add(s),[["spine_03",n]]},juvel(i,e){let t=du(i,.042),n=wt(Q(Wt(zn(60,0,2*vt*59/60,t),.0014,120,5,!0),tn("#d9dce4")));for(let s=-9;s<=9;s++){let r=s*.115,a=.0085-Math.abs(s)*45e-5,o=Q(new Ts(a,1),Hi(s%2?"#eaf4ff":e));if(o.position.copy(t(r)).add(Le(0,-.003,.002)),o.scale.z=.6,n.add(o),Math.abs(s)<6&&s%2===0){let l=Q(An([[0,.012],[.0045,.003],[.0065,-.004],[0,-.01]],7),Hi(e));l.position.copy(t(r)).add(Le(0,-.02+Math.abs(s)*.001,.004)),n.add(l)}}return[["spine_03",n]]},halsduk(i,e){let t=i.L.ank,n=Sg(e);n.bumpMap.repeat.set(30,5);let s=new nt,r=(a,o,l)=>zn(50,0,2*vt*49/50,c=>Le(Oe(c)*a,t.neck[1]+o+Oe(c*2+l)*.008,t.neck[2]+.016+Ye(c)*a*1.06));s.add(Q(Wt(r(.076,.014,0),.021,90,12,!0),n),Q(Wt(r(.071,.04,2),.017,90,12,!0),n));for(let a of[0,1]){let o=new Ni(.085,.3+a*.06,.014,4,16,2),l=o.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,l.getZ(c)+Oe(l.getY(c)*14)*.005+Ye(l.getX(c)*50)*.003);o.computeVertexNormals(),s.add(Pe(Q(o,n),.038-a*.03,t.neck[1]-.17-a*.03,t.chest+.046+a*.012,-.07,0,.06-a*.1))}return[["spine_03",s]]},scarf(i,e){let t=i.L.ank,n=Ce(e,{roughness:.28}),s=wt(Q(Wt(zn(40,0,2*vt*39/40,a=>Le(Oe(a)*.064,t.neck[1]+.026+Ye(a)*-.01,t.neck[2]+.018+Ye(a)*.068)),.0095,70,10,!0),n)),r=rp(.045,e);return Pe(r,.046,t.neck[1]+.02,t.neck[2]+.072,0,.7,-.5),s.add(r),[["neck_01",s]]},fluga(i,e){let t=i.L.ank,n=rp(.036,e),s=wt(n,Q(Wt(zn(40,0,2*vt*39/40,r=>Le(Oe(r)*.063,.004+Ye(r)*-.004,-.078+Ye(r)*.072)),.0035,60,8,!0),Ce(e)));return Pe(s,0,t.neck[1]+.008,t.neck[2]+.1),[["neck_01",s]]},slips(i,e){let t=i.L.ank,n=t.neck[1]-.008,s=.36,r=[],a=[],o=[[0,.012],[.05,.011],[.1,.015],[.75,.032],[.92,.036],[1,.001]],l=u=>{for(let d=1;d<o.length;d++)if(u<=o[d][0]){let f=o[d-1],p=o[d];return f[1]+(p[1]-f[1])*(u-f[0])/(p[0]-f[0])}return 0};for(let u=0;u<=30;u++){let d=u/30,f=n-d*s,p=t.neck[2]+.092+(t.chest+.02-t.neck[2]-.092)*Math.min(1,d*2)**.8-Math.max(0,d-.5)*.02;for(let _ of[-1,-.5,0,.5,1])r.push(_*l(d),f,p-Math.abs(_)*.004);if(u<30)for(let _=0;_<4;_++){let g=u*5+_;a.push(g,g+5,g+6,g,g+6,g+1)}}let c=new st;c.setAttribute("position",new We(r,3)),c.setIndex(a),c.computeVertexNormals();let h=new ln(.019,.012,.028,4,1);return h.scale(1,1,.55),[["spine_03",wt(Q(c,Ce(e,{roughness:.35})),Pe(Q(h,Ce(e,{roughness:.35})),0,n+.006,t.neck[2]+.092,-.3,vt/4))]]}};function yg(i,e,t,n="satin"){let s=i.L,r=s.get("body.w"),a=s.get("body.j"),o=s.get("body.p"),l=s.get("body.n"),c=s.get("body.i"),h=s.bones,u=h.map(x=>/hand|thumb|index|middle|ring|pinky/.test(x)),d=h.map(x=>/lowerarm/.test(x)),f=h.map(x=>/upperarm/.test(x)),p=o.length/3,_=new Uint8Array(p);for(let x=0;x<p;x++){let w=0,S=0,b=0;for(let I=0;I<4;I++){let U=a[x*4+I],O=r[x*4+I];u[U]&&(w+=O),d[U]&&(S+=O),f[U]&&(b+=O)}if(w+S+b<150)continue;let M=o[x*3]>0?"l":"r",R=i.rest["lowerarm_"+M],E=i.rest["hand_"+M];Le(o[x*3],o[x*3+1],o[x*3+2]).sub(R).dot(E.clone().sub(R))/E.distanceToSquared(R)>e&&(_[x]=1)}let g=[];for(let x=0;x<c.length;x+=3)_[c[x]]&&_[c[x+1]]&&_[c[x+2]]&&g.push(c[x],c[x+1],c[x+2]);let m=new st,v=o.slice();for(let x=0;x<v.length;x++)v[x]+=l[x]/127*.0016;m.setAttribute("position",new ct(v,3)),m.setAttribute("normal",new ct(l,3,!0)),m.setAttribute("skinIndex",new ct(a,4)),m.setAttribute("skinWeight",new ct(r,4,!0)),m.setIndex(g);let y=i.skinned(m,Ce(t,{roughness:.34,sheen:.15}));return i.mesh.nail.visible=!1,y.userData.gone=()=>i.mesh.nail.visible=!0,[y]}var np=(i,e,t=!0)=>(t?["l","r"]:["l"]).map(n=>{let s=i.rest["hand_"+n],r=i.rest["lowerarm_"+n],a=s.clone().sub(r).normalize(),o=e(n);return o.quaternion.setFromUnitVectors(Le(0,1,0),a),o.position.copy(s).addScaledVector(a,-.022),["lowerarm_"+n,Mg(o)]}),aS={langhandske:(i,e)=>yg(i,-.35,e),korthandske:(i,e)=>yg(i,.93,e),armband:(i,e)=>np(i,()=>wt(...[0,1,2].map(t=>Pe(Q(new Un(.0345+t*.001,.0018,10,40),tn(e)),0,-t*.009,0,vt/2+(t-1)*.12)))),klocka:(i,e)=>np(i,t=>{let n=An([[.031,-.007],[.0335,-.007],[.0335,.007],[.031,.007]],40),s=i.hb.l.n.clone().negate(),r=wt(Q(n,tn(e))),a=wt(Q(new ln(.0165,.0165,.006,32),tn(e)),Pe(Q(new ln(.0142,.0142,8e-4,32),Ce("#ffffff",{roughness:.1,clearcoat:1})),0,.0034,0)),o=i.rest.hand_l,l=i.rest.lowerarm_l,c=o.clone().sub(l).normalize(),h=new Ot().setFromUnitVectors(Le(0,1,0),c).invert();return s.addScaledVector(c,-s.dot(c)).normalize().applyQuaternion(h),a.quaternion.setFromUnitVectors(Le(0,1,0),s),a.position.copy(s).multiplyScalar(.0355),r.add(a),r},!1),manschett:(i,e)=>np(i,()=>wt(Q(An([[.0335,-.03],[.0365,-.03],[.035,0],[.0365,.024],[.0335,.024]],44),tn(e))))},oS=i=>{let e=Ce(i,{roughness:.3,clearcoat:.4}),t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,34);s.addColorStop(0,"#fff"),s.addColorStop(1,"#333"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Nn(t);return r.wrapS=r.wrapT=Sn,r.repeat.set(8,6),r.rotation=vt/4,e.bumpMap=r,e.bumpScale=5,e},cs=(i,e,t,n=.012)=>{let s=new kn;s.moveTo(-i/2+n,-e/2),s.lineTo(i/2-n,-e/2),s.quadraticCurveTo(i/2,-e/2,i/2,-e/2+n),s.lineTo(i/2,e/2-n),s.quadraticCurveTo(i/2,e/2,i/2-n,e/2),s.lineTo(-i/2+n,e/2),s.quadraticCurveTo(-i/2,e/2,-i/2,e/2-n),s.lineTo(-i/2,-e/2+n),s.quadraticCurveTo(-i/2,-e/2,-i/2+n,-e/2);let r=new Fi(s,{depth:t-.01,bevelEnabled:!0,bevelThickness:.005,bevelSize:.004,bevelSegments:4,curveSegments:8});r.translate(0,0,-(t-.01)/2);let a=r.attributes.uv;for(let o=0;o<a.count;o++)a.setXY(o,a.getX(o)/i,a.getY(o)/e);return r},Pl=(i,e)=>{let t=new nt;return t.add(e),t.position.copy(i.rest.hand_l).add(i.rest.middle_01_l.clone().sub(i.rest.hand_l).multiplyScalar(.86)).addScaledVector(i.hb.l.n,.016),t.userData.hang=1,[["hand_l",t]]},ip=(i,e,t,n)=>Pe(Q(Wt(zn(20,vt,0,s=>Le(Ye(s)*i,Oe(s)*e,0)),t,40,8),n),0,-e,0),lS={handvaska:(i,e)=>Pl(i,wt(ip(.055,.075,.0042,Ce(e,{roughness:.3})),Pe(Q(cs(.21,.145,.085,.02),Ce(e,{roughness:.32,clearcoat:.4})),0,-.148,0),Pe(Q(cs(.21,.06,.088,.02),Ce(e,{roughness:.3,clearcoat:.5})),0,-.105,.002),Pe(Q(cs(.026,.018,.012,.004),tn("#d8a93a")),0,-.135,.046))),kuvert:(i,e)=>Pl(i,wt(Pe(Q(cs(.235,.125,.03,.008),Ce(e,{roughness:.28,metalness:.35})),0,-.052,0),Pe(Q(new jt(.008,12,10),Hi("#ffffff")),0,-.052,.018))),kedjevaska:(i,e)=>Pl(i,wt(Pe(Q(Wt(zn(24,vt,0,t=>Le(Ye(t)*.085,Oe(t)*.19,0)),.003,60,6),tn("#d8a93a")),0,-.19,0),Pe(Q(cs(.21,.135,.06,.012),oS(e)),0,-.255,0),Pe(Q(cs(.026,.018,.01,.003),tn("#d8a93a")),0,-.25,.036))),hjartvaska:(i,e)=>Pl(i,wt(ip(.05,.085,.0036,tn("#d8a93a")),Pe(Q(op(.082,.5,.2),Ce(e,{roughness:.16,clearcoat:1})),0,-.15,0))),korg:(i,e)=>{let t=Ce(e,{roughness:.95}),n=An([[0,-.13],[.085,-.13],[.1,-.06],[.118,0],[.112,0],[.09,-.12]],40);n.scale(1,1,.62);let s=n.attributes.position;for(let a=0;a<s.count;a++){let o=s.getY(a),l=Math.atan2(s.getZ(a),s.getX(a)),c=1+.02*Oe(l*40)*Oe(o*500);s.setX(a,s.getX(a)*c),s.setZ(a,s.getZ(a)*c)}n.computeVertexNormals();let r=wt(ip(.07,.085,.004,t),Pe(Q(n,t),0,-.085,0));for(let a=0;a<6;a++){let o=pu(.018,["#fff","#f28aa5","#f6cf5b"][a%3],a);o.position.set(-.06+a*.024,-.08,a%2*.03-.012),r.add(o)}return Pl(i,r)},ryggsack(i,e){let t=i.L.ank,n=Ce(e),s=wt(Pe(Q(cs(.24,.32,.11,.05),n),0,i.L.ank.yw+.155,t.back-.072),Pe(Q(cs(.17,.12,.035,.03),n),0,i.L.ank.yw+.085,t.back-.14),Pe(Q(cs(.22,.09,.125,.04),n),0,i.L.ank.yw+.285,t.back-.075)),r=t.neck[1]-.055;for(let a of[-1,1])s.add(Q(Wt([Le(a*.075,i.L.ank.yw+.27,t.back-.025),Le(a*.085,r+.022,t.back+.03),Le(a*.092,r+.03,t.neck[2]+.02),Le(a*.098,r-.035,t.chest-.04),Le(a*.108,r-.14,t.chest+.012),Le(a*.135,i.L.ank.yw+.1,.06),Le(a*.12,i.L.ank.yw+.05,t.back-.03)],.0085,60,8),n));return[["spine_03",s]]}};function fu(i,e,t){let n=i.L.ank,s=[];for(let r of[-1,1]){let a=new nt;if(t==="angel"){let l=Ce(e,{roughness:.85,side:Rt}),c=(h,u)=>{let d=new kn;return d.moveTo(0,0),d.bezierCurveTo(u,-h*.25,u,-h*.8,0,-h),d.bezierCurveTo(-u*.8,-h*.8,-u*.8,-h*.25,0,0),new As(d,8)};for(let h=0;h<4;h++)for(let u=0;u<17-h*2;u++){let d=u/(16-h*2),f=.02+d*.42,p=.13*Oe(d*vt*.72)+.1*d,_=[.34,.25,.17,.1][h]*(.65+.75*Oe(d*2.4)),g=Q(c(_,.022+.006*(3-h)),l);Pe(g,r*f,p-h*.004,-.03-h*.004-d*.02,.1,0,r*(d*1.05-.12)),a.add(g)}a.add(Q(Wt(zn(16,0,1,h=>Le(r*(.02+h*.42),.13*Oe(h*vt*.72)+.1*h+.004,-.036-h*.02)),.013,30,8),l))}else{let l=document.createElement("canvas");l.width=l.height=512;let c=l.getContext("2d"),h=new ge(e),u="#"+h.clone().multiplyScalar(.18).getHexString(),d="#"+h.clone().lerp(new ge("#fff"),.6).getHexString(),f=t==="fjaril"?[[[0,260],[60,90],[300,0],[500,40],[500,180],[360,280],[0,270]],[[0,262],[230,270],[380,340],[330,500],[160,480],[0,290]]]:t==="alv"?[[[0,250],[120,120],[340,10],[470,20],[420,130],[220,240],[0,262]],[[0,262],[200,280],[340,380],[300,460],[140,380],[0,280]]]:[[[0,250],[90,60],[300,10],[500,60],[440,170],[430,280],[330,260],[280,360],[190,290],[120,380],[0,290]]];for(let m of f){if(c.beginPath(),t==="drake")m.forEach(([y,x],w)=>w?c.quadraticCurveTo((m[w-1][0]+y)/2,(m[w-1][1]+x)/2-14,y,x):c.moveTo(y,x));else{c.moveTo(m[0][0],m[0][1]);for(let y=1;y<m.length;y++){let x=m[(y+1)%m.length];c.quadraticCurveTo(m[y][0],m[y][1],(m[y][0]+x[0])/2,(m[y][1]+x[1])/2)}}c.closePath();let v=c.createRadialGradient(20,260,20,60,250,480);v.addColorStop(0,d),v.addColorStop(.45,e),v.addColorStop(1,t==="alv"?d:u),c.globalAlpha=t==="alv"?.55:1,c.fillStyle=v,c.fill(),c.globalAlpha=1,c.strokeStyle=t==="alv"?d:u,c.lineWidth=12,c.stroke(),c.save(),c.clip(),c.strokeStyle=t==="alv"?"#ffffff":u,c.lineWidth=t==="alv"?3:7;for(let y=0;y<9;y++){c.beginPath(),c.moveTo(0,262);let x=-1.25+y*.3;c.quadraticCurveTo(200*Ye(x),262+180*Oe(x),560*Ye(x+.1),262+560*Oe(x+.1)),c.stroke()}if(t==="fjaril"){c.fillStyle="#fff";for(let[y,x,w]of[[440,70,9],[470,120,7],[400,45,7],[340,440,8],[290,480,7],[355,380,6]])c.beginPath(),c.arc(y,x,w,0,7),c.fill()}c.restore()}let p=new Nn(l);p.colorSpace=Nt;let _=new Fn(.6,.72,16,12),g=_.attributes.position;for(let m=0;m<g.count;m++){let v=g.getX(m)/.6+.5;g.setXYZ(m,r*(v*.6+.012),g.getY(m)+.02,-.03-v*v*.16+Oe(v*9)*.006)}_.computeVertexNormals(),a.add(Q(_,new kt({map:p,side:Rt,alphaTest:.3,transparent:t==="alv",opacity:t==="alv"?.8:1,roughness:.35,iridescence:t==="drake"?0:1,iridescenceIOR:1.6,emissive:t==="alv"?e:"#000",emissiveIntensity:.12,metalness:.05})))}let o=new nt;o.add(a),o.position.set(0,n.neck[1]-.16,n.back-.006),o.userData.flap=r,s.push(["spine_03",o])}return s}var cS={angel:(i,e)=>fu(i,e,"angel"),fjaril:(i,e)=>fu(i,e,"fjaril"),alv:(i,e)=>fu(i,e,"alv"),drake:(i,e)=>fu(i,e,"drake")},Br=(i,e,t=!1)=>{let n=i.rest.hand_r,s=i.rest.middle_01_r,r=s.clone().sub(n),a=new nt;a.add(e),a.position.copy(n).addScaledVector(r,.95).addScaledVector(i.hb.r.n,.022);let o=Le().crossVectors(r.clone().normalize(),i.hb.r.n).normalize();return o.y<0&&o.negate(),t?a.userData.hang=1:a.quaternion.setFromUnitVectors(Le(0,1,0),o.addScaledVector(Le(0,.4,.5),1).normalize()),[["hand_r",a]]},hS={bukett(i,e){let t=new nt;for(let n=0;n<17;n++){let s=.055*Math.sqrt(n/17),r=n*2.4,a=pu(.021+n%3*.004,[e,"#ffffff","#f7d6de",new ge(e).multiplyScalar(.7)][n%4],n);a.position.set(Ye(r)*s,.125-s*s*9,Oe(r)*s),a.quaternion.setFromUnitVectors(Le(0,1,0),Le(Ye(r)*s*9,1,Oe(r)*s*9).normalize()),t.add(a,Q(Wt([Le(Ye(r)*s,.12-s*s*9,Oe(r)*s),Le(Ye(r)*s*.3,.04,Oe(r)*s*.3),Le(Ye(r)*.008,-.07,Oe(r)*.008)],.0016,12,5),Ce("#5d8a4a")))}return t.add(Pe(Q(new ln(.013,.011,.05,16),Ce("#ffffff",{roughness:.3})),0,0,0)),Br(i,t)},trollspo:(i,e)=>Br(i,wt(Pe(Q(new ln(.0035,.0045,.3,10),Ce("#f6efe2",{roughness:.2,clearcoat:1})),0,.1,0),Pe(Q(sp(.034),new Ht({color:e,emissive:e,emissiveIntensity:.5,metalness:.8,roughness:.2})),0,.275,0))),solfjader(i,e){let t=new nt,n=[],s=[],r=36;for(let l=0;l<=r;l++){let c=-1.25+2.5*l/r,h=l%2?.004:-.004;for(let u of[.05,.2])n.push(Oe(c)*u,Ye(c)*u,h);if(l<r){let u=l*2;s.push(u,u+1,u+3,u,u+3,u+2)}}let a=new st;a.setAttribute("position",new We(n,3)),a.setIndex(s);let o=a.toNonIndexed();o.computeVertexNormals(),t.add(Q(o,Ce(e,{roughness:.45})));for(let l=0;l<=12;l++){let c=-1.25+2.5*l/12;t.add(Pe(Q(new Ni(.005,.2,.0014),Ce("#2a1812",{roughness:.3})),Oe(c)*.1,Ye(c)*.1,.005,0,0,-c))}return Br(i,t)},mikrofon:(i,e)=>Br(i,wt(Pe(Q(An([[0,-.09],[.01,-.09],[.013,.03],[.015,.045],[0,.045]],24),Ce("#17161a",{roughness:.35})),0,0,0),Pe(Q(new Na(.024,2),tn(e)),0,.062,0))),ballong:(i,e)=>Br(i,wt(Pe(Q(op(.15,.55,.45),Ce(e,{roughness:.08,clearcoat:1,metalness:.3})),.02,.85,0),Q(Wt([Le(0,0,0),Le(.02,.25,.01),Le(-.01,.48,0),Le(.02,.7,0)],.0011,40,5),Ce("#ffffff"))),!0),mobil:(i,e)=>Br(i,wt(Pe(Q(cs(.072,.148,.012,.01),Ce(e,{roughness:.1,clearcoat:1})),0,.03,0),Pe(Q(new Fn(.064,.138),new Ht({color:"#0d1530",emissive:"#6d8cff",emissiveIntensity:.7})),0,.03,.0075))),kaffe:(i,e)=>Br(i,wt(Pe(Q(An([[0,-.055],[.026,-.055],[.036,.055],[0,.055]],32),Ce(e)),0,0,0),Pe(Q(An([[.0315,-.022],[.0345,-.022],[.0375,.022],[.034,.022]],32),Ce("#a9764a")),0,0,0),Pe(Q(An([[.037,.052],[.039,.054],[.038,.064],[.03,.068],[0,.068]],32),Ce("#1b1a1d",{roughness:.4})),0,0,0)),!0)},uS={head:nS,eyes:iS,ears:sS,neck:rS,hands:aS,bag:lS,back:cS,prop:hS};function wg(i,e,t){let n=uS[e]?.[t.id];return n?n(i,t.col??zr[e][1][t.id][1]).map(r=>{if(!Array.isArray(r))return r;let[a,o]=r,l=new nt;return l.add(o),i.b[a].add(l),l.position.copy(i.rest[a]).negate(),l.traverse(c=>{c.userData.noShadow&&(c.castShadow=!1),c.userData.hang&&(i.hangers??=[]).push(c),c.userData.flap&&(i.flaps??=[]).push(c)}),l}):[]}var $e=(i=0,e=0,t=0)=>new D(i,e,t),wi=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),En=Math.sin,di=Math.cos,ri=Math.PI,mu={afro:"afro01",page:"bob02",sned:"bob01",flata:"braid01",silke:"long01",lagsvans:"ponytail01",kort1:"short01",kort2:"short02",kort3:"short03",kort4:"short04"},up={lang_vag:"L\xE5ngt och v\xE5gigt",lang_rak:"L\xE5ngt och rakt",lang_lugg:"L\xE5ngt med lugg",hollywood:"Hollywoodv\xE5gor",lockar:"Stora lockar",axel:"Axell\xE5ngt",bob_lugg:"Page med lugg",hogsvans:"H\xF6g h\xE4stsvans",bubbel:"Bubbelsvans",knut:"H\xF6g knut",lagknut:"L\xE5g knut",space:"Dubbla knutar",tofsar:"Tofsar",halvt:"Halvt uppsatt",prinsessa:"Prinsessh\xE5r",silke:"Silkeslent",page:"Klassisk page",sned:"Sned page",flata:"Fl\xE4ta",lagsvans:"L\xE5g h\xE4stsvans",afro:"Afro",kort1:"Kort",kort2:"Rufsigt kort",kort3:"Sidbena",kort4:"Snaggad sida",ingen:"Rakat"},nr;function dS(){if(nr)return nr;let i=512,e=512,t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d"),s=Si(5);for(let o=0;o<4;o++){let l=o*i/4;n.save(),n.beginPath(),n.rect(l+1,0,i/4-2,e),n.clip();let c=[210,160,95,40][o];for(let h=0;h<c;h++){let u=(s()+s())/2,d=l+5+u*(i/4-10),f=e*(.62+.38*s())*(1-.22*Math.abs(u-.5)),p=118+s()*86|0,_=(s()-.5)*18;n.strokeStyle=`rgb(${p},${p},${p})`,n.lineWidth=.9+s()*1.5,n.beginPath(),n.moveTo(d,-4),n.bezierCurveTo(d+_*.4,e*.35,d+_,e*.6,d+_*.6,f),n.stroke()}n.restore()}let r=n.getImageData(0,0,i,e),a=r.data;for(let o=0;o<a.length;o+=4)if(a[o+3]<250&&a[o+3]>0){let l=a[o+3]/255;for(let c=0;c<3;c++)a[o+c]=Math.min(255,a[o+c]);a[o+3]=l*255}return n.putImageData(r,0,0),nr=new Nn(t),nr.colorSpace=Nt,nr.anisotropy=8,nr.flipY=!1,nr.generateMipmaps=!0,nr}var hp=class{constructor(e){let t=e.ank,n=e.get("head.p");this.k=t,this.c=$e(0,t.top[1]-.098,(t.skull[1]+t.skull[2])/2-.004),this.nu=48,this.nv=30;let s=this.R=new Float32Array(1440),r=new Float32Array(1440),a=$e(),o=e.get("head.i"),l=(c,h,u)=>{a.set(c,h,u).sub(this.c);let d=a.length();if(d<.06||d>.16)return;let f=(Math.atan2(a.x,a.z)/(2*ri)+1)%1*48,p=Math.acos(a.y/d)/ri*30,_=Math.min(29,p|0)*48+(f|0)%48;d>s[_]&&(s[_]=d)};for(let c=0;c<o.length;c+=3){let h=o[c]*3,u=o[c+1]*3,d=o[c+2]*3;for(let f=0;f<7;f++){let p=[1,0,0,.33,.5,.5,0][f],_=[0,1,0,.33,.5,0,.5][f],g=1-p-_;l(n[h]*p+n[u]*_+n[d]*g,n[h+1]*p+n[u+1]*_+n[d+1]*g,n[h+2]*p+n[u+2]*_+n[d+2]*g)}}for(let c=0;c<s.length;c++)s[c]||(s[c]=.09);for(let c=10;c<22;c++)for(let h of[10,11,12,13,14,34,35,36,37,38])s[c*48+h]=Math.min(s[c*48+h],.083);for(let c=0;c<2;c++){let h=s.slice();for(let u=1;u<29;u++)for(let d=0;d<48;d++)s[u*48+d]=(h[u*48+d]*2+h[(u-1)*48+d]+h[(u+1)*48+d]+h[u*48+(d+1)%48]+h[u*48+(d+47)%48])/6}}rad(e){let t=(Math.atan2(e.x,e.z)/(2*ri)+1)%1*48-.5,n=Math.acos(rs.clamp(e.y/e.length(),-1,1))/ri*30-.5,s=Math.floor(t),r=Math.max(0,Math.min(28,Math.floor(n))),a=t-s,o=rs.clamp(n-r,0,1),l=(c,h)=>this.R[h*48+(c%48+48)%48];return(l(s,r)*(1-a)+l(s+1,r)*a)*(1-o)+(l(s,r+1)*(1-a)+l(s+1,r+1)*a)*o}at(e,t,n=0){let s=$e(En(e)*di(t),En(t),di(e)*di(t));return s.multiplyScalar(this.rad(s)+n).add(this.c)}push(e,t){let n=e.clone().sub(this.c),s=n.length();if(n.y>-.13){let o=this.rad(n)+t;s<o&&e.copy(n.multiplyScalar(o/s).add(this.c))}let r=this.k,a=r.neck;if(e.y<this.c.y-.06){let o=.058+t,l=e.x,c=e.z-a[2]-.012,h=Math.hypot(l,c);h<o&&e.y>a[1]-.03&&(e.x=l/h*o,e.z=a[2]+.012+c/h*o);let u=a[1]-.045-Math.pow(Math.abs(e.x)/.19,1.7)*.075,d=r.chest+.014+.022*Math.exp(-(((Math.abs(e.x)-.08)/.05)**2))*wi(a[1]-.1,a[1]-.2,e.y)-Math.max(0,Math.abs(e.x)-.07)*.25-wi(a[1]-.22,a[1]-.03,e.y)*.085,f=r.back-.004+wi(a[1]-.1,a[1],e.y)*.045;if(e.y<u&&e.z<d+t&&e.z>f-t&&Math.abs(e.x)<.2){let p=u-e.y,_=d+t-e.z,g=e.z-f+t;p<_&&p<g?e.y=u:_<g?e.z=d+t:e.z=f-t}}return e}};function fS(i,e){let t=new hp(i),n=[],s=[],r=[],a=[],o=[],l=[],c=[],h=Si(e),u=i.bones.indexOf("head"),d=i.bones.indexOf("spine_03"),f=i.ank.neck[1];return{H:t,r:h,card(p,_,g=0,m,v=0){let y=p.length,x=n.length/3,w=[0,1,2,3][g]/4,S=3,b=$e(),M=$e(),R=$e();for(let E=0;E<y;E++){let P=p[E],N=E/(y-1);b.subVectors(p[Math.min(y-1,E+1)],p[Math.max(0,E-1)]).normalize(),m?M.copy(m(P,E)):(M.subVectors(P,t.c),P.y<t.c.y-.05&&(M.y=0,M.z+=P.y<f?P.z>.02?.08:-.08:0)),M.addScaledVector(b,-M.dot(b)).normalize(),R.crossVectors(b,M).normalize();let I=_*(N<.08?.75+N*3:1)*(1-.45*wi(.6,1,N));for(let U=0;U<S;U++){let O=U/(S-1)-.5;n.push(P.x+R.x*O*I-M.x*O*O*I*.5,P.y+R.y*O*I-M.y*O*O*I*.5,P.z+R.z*O*I-M.z*O*O*I*.5);let W=$e().copy(M).addScaledVector(R,O*.3).normalize();s.push(W.x,W.y,W.z),r.push(w+.008+(O+.5)*.234,N*.985);let V=P.y<f+.05?wi(f+.05,f-.1,P.y)*.72*(1-v):0;l.push(u,d,0,0),o.push(1-V,V,0,0),c.push(wi(f+.1,f-.38,P.y)*.55*(1-v*.5))}if(E)for(let U=0;U<S-1;U++){let O=x+(E-1)*S+U,W=O+S;a.push(O,O+1,W+1,O,W+1,W)}}},solid(p,_=0){let g=n.length/3,m=p.attributes.position,v=p.attributes.normal,y=p.attributes.uv,x=p.index.array;for(let w=0;w<m.count;w++)n.push(m.getX(w),m.getY(w),m.getZ(w)),s.push(v.getX(w),v.getY(w),v.getZ(w)),r.push(.02+y.getX(w)*3%1*.2,y.getY(w)*.3+.02),l.push(u,0,0,0),o.push(1,0,0,0),c.push(0);for(let w of x)a.push(g+w)},done(){let p=new st,_=(g,m,v,y=Float32Array)=>p.setAttribute(g,new ct(new y(m),v));return _("position",n,3),_("normal",s,3),_("uv",r,2),_("skinIndex",l,4,Uint8Array),_("skinWeight",o,4),_("loose",c,1),p.setIndex(n.length/3>65535?new ct(new Uint32Array(a),1):new ct(new Uint16Array(a),1)),{geo:p,map:dS(),loose:1,at:.32}}}}var dp=i=>{let e=Math.abs(i)/ri;return .6-.22*wi(.08,.28,e)-.3*wi(.28,.4,e)-.95*wi(.5,.74,e)};function Eg(i,e,t,n){let s=i.H,r=i.r,a=n.off??.004,o=s.at(e,t,a*.5),l=o.clone().sub(s.c).normalize(),c=(n.freq??0)>60?.0095:.0165,h=Math.round(n.len*(1-(n.jit??.12)*r())/c),u=[o.clone()],d=n.part??0,f=Math.sign(o.x-d)||1,p=s.c.z-.04,_=Math.max(p,Math.min(s.c.z+.1,o.z)),g=$e((o.x-d)*9+f*.1,0,(o.z-_)*9-.22*Math.max(0,di(e)));g.normalize(),g.y=-.25,n.dir&&g.copy(n.dir(o,e,t)),g.addScaledVector(l,-g.dot(l)).normalize();let m=n.phase??e*1.7+t*1.2+(r()-.5)*.8,v=o.clone(),y=s.k.eye[1],x=s.c.z+.035;for(let w=1;w<=h;w++){let S=w/h,b=v.y>s.c.y-.005;g.y-=(n.grav??.22)*(b?1:1.6);let M=v.clone().sub(s.c),R=M.length();if(M.normalize(),b){let P=R-s.rad(M)-a;g.addScaledVector(M,-Math.max(0,g.dot(M))-Math.min(.5,Math.max(0,P)*40))}else g.x*=.74,g.z*=.74,g.x-=Math.sign(v.x)*Math.max(0,Math.abs(v.x)-.1)*2.2;if(v.z>x&&v.y<y+.058&&v.y>y-.16){let P=(n.face2??.064)+.012*r();Math.abs(v.x)<P&&(g.x+=f*.9,g.z-=.5)}if(g.normalize(),v.addScaledVector(g,c),s.push(v,a+(n.puff??0)*En(ri*Math.min(1,S*1.15))*.5),v.y<.02)break;let E=v.clone();if(n.wave){let P=n.wave*wi(.12,.5,S),N=w*c*(n.freq??42)+m,I=$e(v.x,0,v.z-s.c.z).normalize(),U=$e(-I.z,0,I.x);E.addScaledVector(U,En(N)*P).addScaledVector(I,di(N)*P*.8+P*.8)}u.push(E)}return u}function Us(i,e){let t=i.r,n=e.rows??9,s=e.face??0;for(let r=0;r<(e.layers??3);r++)for(let a=0;a<n;a++){let o=Math.round((e.dens??34)*di(.05+a/n*1.35))+3;for(let l=0;l<o;l++){let c=((l+t()*.8)/o*2-1)*ri,h=dp(c),u=h+(1.5-h)*((a+t()*.7)/n);if(Math.abs(c)<s&&u<.9&&!e.bangs||e.skip?.(c,u))continue;let d=Math.abs(c)<ri*.3;i.card(Eg(i,c,u,{...e,off:.003+r*.0045+a*.0011+t()*.003,frontal:d}),(e.w??.026)*(.8+t()*.5),r===(e.layers??3)-1?1+(t()<.3):0)}}}function Tg(i,e=.075,t=.62,n=0){let s=i.r;for(let r=0;r<3;r++)for(let a=0;a<17;a++){let o=((a+s()*.6)/16*2-1)*t,l=i.H.at(o*.85,1.02-r*.06,.006),c=[l.clone()],h=l.clone(),u=$e(En(o)*.9+n*.8,.05,1.15).normalize(),d=9,f=(e+.055)/d;for(let p=0;p<d;p++)u.y-=.3,u.normalize(),h.addScaledVector(u,f),i.H.push(h,.007+r*.003),c.push(h.clone());i.card(c,.021,r?1:0)}}function Gr(i,e,t={}){let n=i.r;for(let s=0;s<3;s++)for(let r=0;r<58;r++){let a=((r+n()*.7)/58*2-1)*ri;if(t.side&&Math.sign(En(a))!==t.side)continue;let o=dp(a)+s*.16+n()*.05,l=i.H.at(a,o,.001+s*.0012),c=[],h=11,u=l.clone().sub(i.H.c).normalize(),d=e.clone().sub(i.H.c).normalize(),f=new Ot().setFromUnitVectors(u,d),p=new Ot;if(!(t.side&&Math.abs(l.x)<.004)){for(let _=0;_<=h;_++){let g=_/h,m=u.clone().applyQuaternion(p.clone().identity().slerp(f,g)),v=m.multiplyScalar(i.H.rad(m)+.0025+s*.0014+wi(.75,1,g)*.01).add(i.H.c);c.push(v)}i.card(c,.026,s===2?1:0,_=>_.clone().sub(i.H.c).normalize())}}}function gu(i,e,t,n,s={}){let r=i.r;for(let a=0;a<(s.n??80);a++){let o=r()*2*ri,l=Math.sqrt(r())*(s.r??.016),c=$e().crossVectors(t,$e(0,0,1)).normalize();c.lengthSq()<.1&&c.set(1,0,0);let h=$e().crossVectors(t,c).normalize(),u=e.clone().addScaledVector(c,di(o)*l).addScaledVector(h,En(o)*l),d=t.clone().addScaledVector(c,di(o)*.35).addScaledVector(h,En(o)*.35).normalize(),f=[e.clone().addScaledVector(t,-.008),u.clone()],p=n*(.82+.18*r()),_=.018,g=Math.round(p/_),m=(s.ph??0)+r()*.9;for(let v=0;v<g;v++){let y=v/g;d.y-=s.g??.16,d.normalize(),u.addScaledVector(d,_),i.H.push(u,.012+l);let x=u.clone(),w=(s.wave??.006)*wi(0,.4,y),S=s.bubble?Math.abs(En(v*_/.085*ri)):0;x.x+=En(v*_*38+m)*w+di(o)*(.01*En(ri*y)+S*.022),x.z+=di(v*_*38+m)*w*.8+En(o)*(.01*En(ri*y)+S*.022),f.push(x)}i.card(f,.024,r()<.35?2:r()<.5?1:0,s.bubble?(v,y)=>$e(di(o),.1,En(o)):void 0,.2)}}function bu(i,e,t,n=.017,s=.005){let r=new Un(n,s,8,20);r.applyQuaternion(new Ot().setFromUnitVectors($e(0,0,1),t.clone().normalize())),r.translate(e.x,e.y,e.z),i.solid(r)}function lp(i,e,t,n=0){let s=i.r,r=e.clone().sub(i.H.c).normalize(),a=new jt(t*.84,18,14);a.scale(1,.82,1),a.applyQuaternion(new Ot().setFromUnitVectors($e(0,1,0),r)),a.translate(e.x,e.y,e.z),i.solid(a);let o=new Ot().setFromUnitVectors($e(0,1,0),r);for(let l=0;l<46;l++){let c=s()*6.28,h=(s()-.5)*1.1,u=[],d=12,f=(s()-.5)*.9;for(let p=0;p<=d;p++){let _=c+p/d*2.5,g=f+En(_*1+h*3)*.22,m=Math.sqrt(Math.max(.05,1-g*g));u.push($e(di(_)*m*t,g*t*.84,En(_)*m*t).applyQuaternion(o).add(e))}i.card(u,.019,s()<.4?1:0,p=>p.clone().sub(e).normalize(),1)}for(let l=0;l<9;l++){let c=s()*6.28,h=e.clone().add($e(di(c)*t*.9,0,En(c)*t*.9).applyQuaternion(o)),u=[h.clone()];for(let d=0;d<5;d++)h.add($e((s()-.5)*.014,.002-d*.004,(s()-.5)*.014)),u.push(h.clone());i.card(u,.007,3)}}var Qa=(i,e=5,t=.15)=>{for(let n of[-1,1])for(let s=0;s<e;s++)i.card(Eg(i,n*(.78+i.r()*.28),dp(.9)+.04,{len:t*(.6+i.r()*.7),off:.008,part:0,sidew:.5,grav:.5,wave:.006,freq:48}),.01,2)},Il=i=>i.H.k.top[1],GA=$e(0,.25,-1).normalize(),Ag={lang_vag:i=>Us(i,{len:.56,wave:.013,freq:25,w:.03,dens:32,part:.018,puff:.012}),lang_rak:i=>Us(i,{len:.62,wave:0,dens:36,jit:.05,part:0,w:.025}),lang_lugg:i=>{Us(i,{len:.58,wave:0,dens:34,jit:.06,face:.5}),Tg(i,.062)},hollywood:i=>Us(i,{len:.46,wave:.017,freq:26,phase:1.2,dens:34,part:.035,puff:.022,jit:.06}),lockar:i=>Us(i,{len:.42,wave:.013,freq:95,dens:58,part:.02,puff:.05,w:.013,jit:.3}),axel:i=>Us(i,{len:.33,wave:.005,freq:36,dens:36,part:-.02,puff:.01}),bob_lugg:i=>{Us(i,{len:.235,wave:0,dens:38,jit:.03,face:.5,inw:.06,puff:.012}),Tg(i,.058)},hogsvans:i=>{let e=$e(0,Il(i)-.012,i.H.c.z-.068);Gr(i,e),gu(i,e.clone().add($e(0,.008,-.008)),$e(0,.5,-.85).normalize(),.52,{wave:.01,r:.014,g:.27}),bu(i,e.clone().add($e(0,.008,-.008)),$e(0,.55,-.85)),Qa(i,3)},bubbel:i=>{let e=$e(0,Il(i)-.012,i.H.c.z-.068);Gr(i,e),gu(i,e.clone().add($e(0,.008,-.008)),$e(0,.25,-.9).normalize(),.5,{wave:0,r:.01,bubble:1,n:90,g:.34}),bu(i,e.clone().add($e(0,.008,-.008)),$e(0,.55,-.85))},knut:i=>{let e=$e(0,Il(i)-.004,i.H.c.z-.045);Gr(i,e),lp(i,e.clone().add($e(0,.026,-.012)),.043),Qa(i,5,.16)},lagknut:i=>{let e=$e(0,i.H.c.y-.035,i.H.k.skull[1]-.004);Gr(i,e),lp(i,e.clone().add($e(0,-.004,-.018)),.04),Qa(i,4,.14)},space:i=>{for(let e of[-1,1]){let t=$e(e*.062,Il(i)-.02,i.H.c.z-.012);Gr(i,t,{side:e}),lp(i,t.clone().add($e(e*.012,.022,0)),.034)}Qa(i,4,.18)},tofsar:i=>{for(let e of[-1,1]){let t=$e(e*.083,i.H.c.y+.012,i.H.c.z-.03);Gr(i,t,{side:e}),gu(i,t.clone().add($e(e*.008,0,0)),$e(e*.95,.1,-.1).normalize(),.4,{wave:.01,r:.013,n:70,g:.36}),bu(i,t.clone().add($e(e*.008,0,0)),$e(e,0,0),.016)}Qa(i,3,.12)},halvt:i=>{Us(i,{len:.52,wave:.012,freq:25,w:.03,dens:30,rows:8,skip:(t,n)=>n>.55&&Math.abs(t)<2.3});let e=$e(0,Il(i)-.03,i.H.c.z-.08);Gr(i,e),gu(i,e.clone().add($e(0,.004,-.006)),$e(0,.35,-.95).normalize(),.4,{wave:.01,n:50}),bu(i,e.clone().add($e(0,.004,-.006)),$e(0,.35,-.95),.014),Qa(i,4,.2)},prinsessa:i=>{Us(i,{len:.66,wave:.018,freq:30,w:.03,dens:34,part:0,puff:.02})}},cp=new Map;async function Rg(i,e,t,n,s){let r=i+t.ank.top[1].toFixed(3);if(cp.has(r))return cp.get(r);let a;if(mu[i])a=[{geo:n(e,"hair_"+mu[i]),map:await s(`har_${mu[i]}.webp`),at:mu[i]==="afro01"?.25:.45,ar:ri/2}];else{let o=fS(t,7);(Ag[i]??Ag.lang_vag)(o),a=[o.done()]}return cp.set(r,a),a}var Ct=(i=0,e=0,t=0)=>new D(i,e,t),mn=()=>new Ot,io="assets/",pS={f4:Float32Array,i1:Int8Array,u1:Uint8Array,u2:Uint16Array,u4:Uint32Array},Pt={plagg:[],f:null,m:null,clips:null},mS=new Ar,Cg=new Map,eo=new Map,Ll=(i,e=!0)=>{let t=Cg.get(i);return t||Cg.set(i,t=mS.loadAsync(io+i).then(n=>(e&&(n.colorSpace=Nt),n.flipY=!1,n.anisotropy=8,n))),t},Nl=(i,e=new Map)=>{let t=Nl.c.get(i);return t||Nl.c.set(i,t=new Promise((n,s)=>{let r=new Image;r.onload=()=>n(r),r.onerror=s,r.src=io+i})),t};Nl.c=new Map;async function xu(i){let e=await fetch(io+i);if(!e.ok)throw new Error(i);let t=await e.arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n)));return s.get=r=>{let a=s.a[r];return a&&new pS[a[0]](t,4+n+a[1],a[2])},s}async function Fg(i=()=>{}){let e=0,t=s=>s.then(r=>(i(++e/8),r));[Pt.plagg,Pt.f,Pt.m,Pt.fh,Pt.mh]=await Promise.all([t(fetch(io+"plagg.json").then(s=>s.json())),t(xu("f.bin")),t(xu("m.bin")),t(xu("f_har.bin")),t(xu("m_har.bin"))]),Pt.byName={},Pt.plagg.forEach((s,r)=>{s.i=r,Pt.byName[s.name]=r});let n=await t(fetch(io+"ror.json").then(s=>s.json()));Pt.clips={};for(let s in n){let r=n[s],a=[];for(let c in r.t){let h=r.t[c],u=h.length/4;a.push(new Ui(c+".quaternion",Array.from({length:u},(d,f)=>f/r.fps),h))}let o=(r.n-1)/r.fps,l=r.p.slice();if(s.startsWith("walk")){Pt.step??={},Pt.step[s]=l[l.length-1]/o;for(let c=0;c<r.n;c++)l[c*3+2]=0}a.push(new Oi("pelvis.position",Array.from({length:r.n},(c,h)=>h/r.fps),l)),Pt.clips[s]={d:o,tr:a}}}function gS(i,e){let t=Pt.clips[i],n=e.hipY;return e.clips[i]??=new Is(i,t.d,t.tr.map(s=>s.name==="pelvis.position"?new Oi(s.name,s.times,Array.from(s.values,(r,a)=>r*n)):s))}function Pg(i,e,t){let n=new st,s=(a,o,l)=>{let c=i.get(e+"."+a);return c&&new ct(c,o,l)};n.setAttribute("position",s("p",3)),n.setAttribute("normal",s("n",3,!0));let r=s("uv",2);return r&&n.setAttribute("uv",r),n.setAttribute("skinIndex",s("j",4)),n.setAttribute("skinWeight",s("w",4,!0)),n.setIndex(s("i",1)),t&&(n.morphAttributes.position=Dl.map(a=>s("m."+a,3)),i.a[e+".mn."+Dl[0]]&&(n.morphAttributes.normal=Dl.map(a=>{let o=i.get(`${e}.mn.${a}`),l=new Float32Array(o.length);for(let c=0;c<l.length;c++)l[c]=o[c]/63;return new ct(l,3)})),n.morphTargetsRelative=!0),n}var Dl=["blink","smile","a","b","c","d"];function bS(i,e){let t=i+e,n=eo.get(t);return n||(eo.set(t,n=fetch(`${io}k/${t}.bin`).then(s=>{if(!s.ok)throw new Error("plagg "+t);return s.arrayBuffer()}).then(xS)),n.catch(()=>eo.delete(t)),eo.size>70&&eo.delete(eo.keys().next().value)),n}function xS(i){let e=new DataView(i),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,t))),r=8+t;s.mask=new Uint8Array(i,r,n),r+=n;let a=s.n,o=new Float32Array(a*3),l=new Int8Array(a*3),c=new Uint8Array(a*3),h=new Float32Array(a*2),u=new Uint8Array(a*4),d=new Uint8Array(a*4),f=new Int16Array(i,r,a*12),p=new Uint8Array(i,r,a*24),_=new Int8Array(i,r,a*24);for(let m=0;m<a;m++){let v=m*12,y=m*24;for(let x=0;x<3;x++)o[m*3+x]=f[v+x]/16e3,l[m*3+x]=_[y+8+x];c[m*3]=p[y+6],c[m*3+1]=p[y+7],c[m*3+2]=p[y+11],h[m*2]=f[v+6]/1e4,h[m*2+1]=f[v+7]/1e4;for(let x=0;x<4;x++)u[m*4+x]=p[y+16+x],d[m*4+x]=p[y+20+x]}r+=a*24;let g=new st;return g.setAttribute("position",new ct(o,3)),g.setAttribute("normal",new ct(l,3,!0)),g.setAttribute("uv",new ct(h,2)),g.setAttribute("aux",new ct(c,3,!0)),g.setAttribute("skinIndex",new ct(u,4)),g.setAttribute("skinWeight",new ct(d,4,!0)),g.setIndex(new ct(s.big?new Uint32Array(i,r,s.i):new Uint16Array(i,r,s.i),1)),s.geo=g,s}var _S=["main","trim","sheer","metal","sole"];var yu=["dress","top","skirt","pants","jacket","shoes","socks"],vS,yS=()=>vS??=(()=>{let e=new Uint8Array(65536),t=new Float32Array(16384);for(let s=0;s<1500;s++){let r=Math.random()*128,a=Math.random()*128,o=.8+Math.random()*1.1;for(let l=-3;l<4;l++)for(let c=-3;c<4;c++)t[(a+c+128|0)%128*128+(r+l+128|0)%128]-=Math.exp(-(l*l+c*c)/o)}for(let s=0;s<128;s++)for(let r=0;r<128;r++){let a=(u,d)=>t[(s+d+128)%128*128+(r+u+128)%128],o=(a(-1,0)-a(1,0))*.35,l=(a(0,-1)-a(0,1))*.35,c=1/Math.hypot(o,l,1),h=(s*128+r)*4;e[h]=(o*c+1)*127,e[h+1]=(l*c+1)*127,e[h+2]=(c+1)*127,e[h+3]=255}let n=new es(e,128,128);return n.wrapS=n.wrapT=Sn,n.magFilter=Qt,n.minFilter=ii,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n})();function Ig(i){let e=new kt({roughness:.52,sheen:.15,sheenRoughness:.5,sheenColor:16746598,specularIntensity:.5}),t=e.userData.suit={value:new ht(.045,.043,.05,1)};return e.normalMap=yS().clone(),e.normalMap.repeat.set(i,i),e.normalMap.needsUpdate=!0,e.normalScale.setScalar(.22),e.onBeforeCompile=n=>{n.uniforms.uSuit=t,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uSuit;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float su=clamp((1.-diffuseColor.a)*2.33,0.,1.); diffuseColor.rgb=mix(diffuseColor.rgb,uSuit.rgb,su*uSuit.w); diffuseColor.a=1.; }`).replace("#include <lights_physical_pars_fragment>",rt.lights_physical_pars_fragment.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );","float rawNL = dot( geometryNormal, directLight.direction ); float dotNL = saturate( rawNL ); vec3 sss = max( vec3( 0. ), smoothstep( vec3( -.34, -.14, -.08 ), vec3( .75 ), vec3( rawNL ) ) * .55 - dotNL * .55 );").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += ( irradiance + sss * directLight.color ) * BRDF_Lambert( material.diffuseColor );"))},e.customProgramCacheKey=()=>"hud",e}var fp={};async function MS(i){return fp[i]?fp[i]:fp[i]=(async()=>{let e=await Nl(i+"_mask.webp"),t=e.width/3,n=e.height,s=document.createElement("canvas");s.width=e.width,s.height=n;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0);let a={};return[["lips","lid","liner"],["blush","scalp","freckles"],["smoky","glow","all"]].forEach((o,l)=>{let c=r.getImageData(l*t,0,t,n).data;o.forEach((h,u)=>{let d=document.createElement("canvas");d.width=t,d.height=n;let f=d.getContext("2d"),p=f.createImageData(t,n);for(let _=0;_<t*n;_++)p.data[_*4+3]=Math.max(0,c[_*4+u]-5)*1.02;f.putImageData(p,0,0),a[h]=d})}),a})()}var _u=document.createElement("canvas"),Ug={g:"f",skin:"s2",face:"",eye:"green",brow:0,lash:1,hair:"silke",hairc:"#5a3420",lips:"#b5484f",lipA:.55,lid:null,liner:0,blush:"#e2726a",blushA:.3,freckles:0,smoky:0,nail:"#e9b8b0",w:{},acc:{}},Vr=class{constructor(){this.root=new nt,this.fig=new nt,this.root.add(this.fig),this.clips={},this.t=Math.random()*9,this.lift=0,this.liftNow=0,this.pitch=0,this.armOut=0,this.sway=Ct(),this.swayV=Ct(),this.tw=0,this.twV=0,this.lastP=Ct(),this.lastY=0,this.ver=0,this.mats=[],this.poseW=0,this.pose=null,this.blink=2,this.smile=.25,this.wear={},this.acc={},this.speed=1,this.hairLoose=[]}setBody(e){if(this.g===e)return;this.g=e;let t=Pt[e];this.L=t;for(let a of[...this.fig.children])this.fig.remove(a);this.mats=[],this.wear={},this.acc={},this.sq=this.sp=null,this.hangers=[],this.flaps=[],this.hairKey=this.fkey=null,this.hairM=null,this.clips={},this.b={};let n=t.bones.map(a=>{let o=new Ys;return o.name=a,this.b[a]=o,o});t.par.forEach((a,o)=>{n[o].position.set(...t.head[o]),a>=0?(n[o].position.sub(Ct(...t.head[a])),n[a].add(n[o])):this.fig.add(n[o])}),this.fig.updateMatrixWorld(!0),this.rest=Object.fromEntries(t.bones.map((a,o)=>[a,Ct(...t.head[o])])),this.hipY=this.rest.pelvis.y,this.pel0=this.b.pelvis.position.clone(),this.rootY=t.head[0][1];let s=n.map((a,o)=>new Ge().makeTranslation(-t.head[o][0],-t.head[o][1],-t.head[o][2]));this.skel=new Mr(n,s),this.skinB=Ig(38),this.skinH=Ig(20),this.mesh={};let r=(a,o,l)=>{let c=this.skinned(Pg(t,a,l),o);return l&&(c.morphTargetInfluences=Dl.map(()=>0)),this.mesh[a]=c,c};r("body",this.skinB),r("head",this.skinH,!0),r("nail",this.nailM=new kt({roughness:.18,clearcoat:1,clearcoatRoughness:.1})),r("eyes",this.eyeM=new kt({roughness:.22,clearcoat:1,clearcoatRoughness:.02,specularIntensity:.6}),!0),r("teeth",new kt({color:15130322,roughness:.3}),!0),this.browM=new Ht({transparent:!0,roughness:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,side:Rt}),this.lashM=new Ht({transparent:!0,roughness:.8,color:722952,side:Rt,depthWrite:!1});for(let a=0;a<6;a++)r("brow"+a,this.browM,!0).castShadow=!1;for(let a=1;a<4;a++)r("lash"+a,this.lashM,!0).castShadow=!1;this.full={body:this.mesh.body.geometry.index,head:this.mesh.head.geometry.index},this.mixer=new cl(this.fig),this.act={},this.cur=null,this.play(e==="f"?"idle":"idlem",0),this.mixer.setTime(Math.random()*5),this.hb={};for(let a of"lr"){let o=this.rest["hand_"+a],l=this.rest["middle_01_"+a].clone().sub(o).normalize(),c=this.rest["index_01_"+a].clone().sub(this.rest["pinky_01_"+a]),h=Ct().crossVectors(c,l).multiplyScalar(a==="l"?1:-1).normalize();h.dot(Ct(a==="l"?-1:1,-.6,0))<0&&h.negate(),this.hb[a]={f:l,n:h,m:Dg(l,h)}}}skinned(e,t,n=!0){let s=new Ks(e,t);return s.bind(this.skel,new Ge),s.frustumCulled=!1,s.castShadow=n,s.receiveShadow=!0,this.fig.add(s),s}async setLook(e){let t=++this.ver;this.look=e,this.setBody(e.g);let n=this.face(e),s=[n,this.setHair(e)],r={};for(let l of yu){let c=e.w?.[l];c&&Pt.plagg[c.i]?.cat===l&&(e.g==="f"||Pt.plagg[c.i].m)&&(r[l]=c)}r.dress&&(delete r.top,delete r.skirt,delete r.pants),r.skirt&&delete r.pants;let a=l=>({i:Pt.byName[l],col:"#1d1b20"});r.dress||(r.top||(r.top=a("Ribbat linne")),!r.skirt&&!r.pants&&(r.pants=a(e.g==="f"?"Cykelbyxor":"Tr\xE4ningsshorts")));let o={};if(await Promise.all([...s,...Object.keys(r).map(async l=>{try{o[l]=await bS(e.g,r[l].i)}catch(c){console.warn(c)}})]),t!==this.ver)return!1;for(let l of yu){let c=r[l],h=this.wear[l];if(!o[l]){h&&(this.fig.remove(h.o),delete this.wear[l]);continue}let u=JSON.stringify(c);h?.key!==u&&(h&&this.fig.remove(h.o),this.wear[l]=this.dressOne(o[l],c,u))}return this.layers(),this.accessories(e),this.refreshMats(),!0}dressOne(e,t,n){let s=Pt.plagg[t.i],r=new nt,a=[],o={fab:t.fab??s.fab,col:t.col??s.col,trim:t.trim??(t.col&&s.trim===s.col?t.col:s.trim),pat:t.pat===void 0?s.pat:t.pat,pc:t.pc??s.pc??"#ffffff",rib:s.rib,yr:[e.y0,e.y1-(e.y1-e.y0)*.25]},l=(c,h,u)=>{let d=new st;for(let p in e.geo.attributes)d.setAttribute(p,e.geo.attributes[p]);d.setIndex(new ct(e.geo.index.array.subarray(h,h+u),1));let f=new Ks(d,c);return f.bind(this.skel,new Ge),f.frustumCulled=!1,f.castShadow=f.receiveShadow=!0,r.add(f),c.userData.u&&a.push(c.userData.u),f};for(let[c,h,u]of e.p){let d=_S[c],f;d==="main"?f=tr(o):d==="trim"?f=tr({...o,fab:["sequin","lace","fur","denim","knit"].includes(o.fab)?"satin":o.fab,col:o.trim,pat:null,rib:0,plain:1}):d==="sheer"?f=tr({...o,fab:"chiffon",col:t.col?o.col:s.sheer??o.col,pat:null,sheer:s.cat==="top"?.45:.36,plain:1}):d==="metal"?f=new Ht({color:14266972,metalness:1,roughness:.28}):f=tr({fab:s.fab==="glass"?"glass":s.fab==="sequin"?"sequin":"patent",col:s.fab==="sequin"?o.col:t.trim&&s.cat==="shoes"?t.trim:s.sheer??Ng(o.col,"#0c0a0c",.72),plain:1}),d==="sole"&&(f.roughness=.4);let p=l(f,h,u);if(d==="sheer"&&(p.castShadow=!1,p.renderOrder=2),d==="main"&&hu[o.fab]?.fur)for(let _=1;_<15;_++){let g=tr({...o,shell:_/14*.021});g.userData.u.uShell.value=_/14*.021;let m=l(g,h,u);m.castShadow=!1}}return this.fig.add(r),{o:r,h:e,M:a,key:n,p:s}}layers(){let e=this.wear,t=this.L.ank.yw;for(let o in e)for(let l of e[o].M)l.uCut.value.set(-9,9,9,.0637);let n=(o,l)=>{if(e[o])for(let c of e[o].M)l(c.uCut.value)},s=e.skirt?"skirt":e.pants?"pants":null;if(e.top&&s){let o=e.top.h.y0<t-.075,l=this.look.w.top?.tuck??(s==="skirt"||!o);if(l?n("top",c=>{c.x=t-.034,c.z=t+.02,c.w=.006}):n(s,c=>{c.z=e.top.h.y0+.05,c.w=.0055,c.y=e.top.h.y0+.05}),l)for(let c of e.top.M)c.uCut.value.z=t-0,c.uCut.value.w=.0637}if(e.jacket&&!(/cape/i.test(e.jacket.p.name)&&e.dress?.h.arm>.14))for(let o of["top","dress","pants","skirt"])n(o,l=>{l.z=e.jacket.h.y0+.05,l.w=Math.min(l.w,.0115)});if(e.socks&&n("socks",o=>{o.w=.0016,o.z=9}),e.socks)for(let o of e.socks.M)o.uShell.value=e.shoes?-.0035:0;e.shoes&&e.pants&&e.shoes.h.y1>.3&&[0,4,9,10,11,12].length&&e.pants.h.y0>.05&&n("pants",l=>{l.x=e.shoes.h.y1-.035,l.w=Math.min(l.w,.006)}),this.skinB.userData.suit.value.w=0;let r=[];for(let o in e)r.push(e[o].h.mask);for(let o of["body","head"]){let l=this.L.get(o+".src"),c=this.full[o],h=c.array;if(!r.length){this.mesh[o].geometry.setIndex(c);continue}let u=f=>{let p=l[f];for(let _ of r)if(_[p>>3]>>(p&7)&1)return!0;return!1},d=[];for(let f=0;f<h.length;f+=3)u(h[f])&&u(h[f+1])&&u(h[f+2])||d.push(h[f],h[f+1],h[f+2]);this.mesh[o].geometry.setIndex(d)}let a=e.shoes?.h;this.lift=a?.lift??0,this.pitch=a?.pitch??0,this.armOut=Math.max(0,...Object.values(e).map(o=>o.h.arm??0))}async face(e){let t=this.fv=(this.fv??0)+1,n=e.g,[s,r,a,o,l,c]=await Promise.all([Ll(`${n}_${e.skin}_k.webp`),Nl(`${n}_${e.skin}_a.webp`),Ll(`oga_${e.eye}.webp`),MS(n),Ll(`bryn${e.brow}.webp`),Ll(`frans${e.lash||1}.webp`)]);if(t!==this.fv||this.g!==n)return;this.skinB.map=s,this.eyeM.map=a,this.browM.map=l,this.browM.color.set(e.hairc).multiplyScalar(.35).lerp(new ge(1707786),.45),this.lashM.map=c;for(let v=0;v<6;v++)this.mesh["brow"+v].visible=v===e.brow;for(let v=1;v<4;v++)this.mesh["lash"+v].visible=v===(e.lash||1);this.lashM.opacity=e.lash?1:.55,this.nailM.color.set(e.nail);let h=JSON.stringify([n,e.skin,e.hair,e.hairc,e.lips,e.lipA,e.lid,e.liner,e.blush,e.blushA,e.freckles,e.smoky]);if(h===this.fkey)return;this.fkey=h;let u=960,d=1800;this.fc||(this.fc=document.createElement("canvas"),this.fc.width=u,this.fc.height=d,this.ft=new Nn(this.fc),this.ft.flipY=!1,this.ft.colorSpace=Nt,this.ft.anisotropy=8);let f=this.fc.getContext("2d");_u.width=480,_u.height=900;let p=_u.getContext("2d"),_=(v,y,x,w="source-over")=>{!y||x<=0||(p.globalCompositeOperation="copy",p.drawImage(o[v],0,0),p.globalCompositeOperation="source-in",p.fillStyle=y,p.fillRect(0,0,480,900),f.globalAlpha=x,f.globalCompositeOperation=w,f.drawImage(_u,0,0,u,d))};f.globalAlpha=1,f.globalCompositeOperation="source-over",f.drawImage(r,0,0,u,d);let g=e.skin>"s4";_("scalp",Ng(e.hairc,"#140c08",.45),e.hair==="ingen"?0:.82),_("freckles",g?"#3a1c10":"#8f4d2c",e.freckles,"multiply"),_("blush",e.blush,e.blushA,"multiply"),_("blush",e.blush,e.blushA*.35),_("smoky","#1a1016",e.smoky*.75,"multiply"),_("lid",e.lid,e.lid?.72:0),_("lid","#ffffff",e.lid?.1:0,"overlay"),_("liner","#0b0709",e.liner),_("lips",e.lips,e.lipA,"multiply"),_("lips",e.lips,e.lipA*.62),_("glow","#fff4e6",g?.1:.16,"soft-light"),f.globalAlpha=1,f.globalCompositeOperation="source-over",this.ft.needsUpdate=!0,this.skinH.map=this.ft,this.skinB.needsUpdate=this.skinH.needsUpdate=this.eyeM.needsUpdate=!0;let m=Dl.indexOf(e.face);for(let v in this.mesh){let y=this.mesh[v].morphTargetInfluences;if(y)for(let x=2;x<6;x++)y[x]=x===m?1:0}}async setHair(e){let t=e.g+e.hair;if(this.hairKey!==t){let s=this.hv=(this.hv??0)+1,r=e.hair==="ingen"?null:await Rg(e.hair,Pt[e.g+"h"],Pt[e.g],Pg,Ll);if(s!==this.hv||this.g!==e.g)return;if(this.hairM)for(let a of this.hairM)this.fig.remove(a);if(this.hairM=[],this.hairKey=t,this.hairU=[],r)for(let a of r){let o=CS(a.map,a),l=this.skinned(a.geo,o);l.renderOrder=a.order??0,this.hairM.push(l),o.userData.u&&this.hairU.push(o.userData.u)}}let n=new ge(e.hairc);for(let s of this.hairM??[])s.material.color.copy(n).multiplyScalar(1.55),s.material.sheenColor?.copy(n).lerp(new ge(1,.92,.8),.35)}accessories(e){let t=e.acc??{};for(let s in this.acc)if(JSON.stringify(t[s])!==this.acc[s].key){for(let r of this.acc[s].o)r.parent?.remove(r),r.userData.gone?.();this.hangers=this.hangers?.filter(r=>!this.acc[s].o.some(a=>{let o=!1;return a.traverse(l=>o||=l===r),o})),this.flaps=s==="back"?[]:this.flaps,delete this.acc[s]}for(let s in t)if(t[s]&&!this.acc[s]){let r=wg(this,s,t[s])??[];for(let a of r)a.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1)});this.acc[s]={o:r,key:JSON.stringify(t[s])}}this.refreshMats();let n=["mossa","keps","solhatt","fedora","cowboy","hoghatt","haxhatt"].includes(t.head?.id);for(let s of this.hairU??[])s.uHat.value=n?this.L.ank.eye[1]+.056:9}refreshMats(){this.U=[];for(let e in this.wear)this.U.push(...this.wear[e].M);for(let e of this.hairU??[])this.U.push(e)}attach(e,t){this.b[e].add(t);let n=this.rest[e];return t.position.sub(n),t}play(e,t=.35,n=!1,s=1){this.g==="m"&&(e={idle:"idlem",walk:"walkm",wave:"wavem"}[e]??e);let r=this.act[e]??=this.mixer.clipAction(gS(e,this));return r.timeScale=s,this.cur===r&&!n||(r.reset(),r.setLoop(n?jh:e.startsWith("walk")?Kh:Yh),r.clampWhenFinished=!0,r.fadeIn(t).play(),this.cur&&this.cur!==r&&this.cur.fadeOut(t),this.cur=r,this.name=e),r}walkSpeed(){return(Pt.step[this.g==="m"?"walkm":"walk"]??1.5)*this.hipY}setPose(e){this.pose!==e&&(this.from=this.poseNow?kg(this.poseNow):null,this.pose=e,this.mixT=this.from?0:1,e&&!this.poseNow&&(this.poseNow=kg(e)))}update(e){if(this.t+=e,!this.L)return;let t=this.fig,n=this.skel.bones;if(this.sq)for(let y=0;y<n.length;y++)n[y].quaternion.copy(this.sq[y]);this.sp&&this.b.pelvis.position.copy(this.sp),this.mixer.update(e),this.sq??=n.map(()=>mn());for(let y=0;y<n.length;y++)this.sq[y].copy(n[y].quaternion);(this.sp??=Ct()).copy(this.b.pelvis.position);let s=this.b.pelvis.position;s.y-=this.rootY,s.z+=this.pel0.z;let r=Math.sin(this.t*1.6),a=to.setFromAxisAngle(vu,r*.008);if(this.b.spine_03.quaternion.multiply(a),this.armOut)for(let y of"lr"){let x=this.b["upperarm_"+y],w=this.armOut*(1-(this.poseW??0));if(w>.01){let S=this.b["hand_"+y].getWorldPosition(pp);t.worldToLocal(S);let b=.16+this.armOut*1.6,M=Math.abs(S.x);M<b&&S.y<1.12*this.hipY/.95&&this.preWorld(x,mn().setFromAxisAngle(Lg,(y==="l"?1:-1)*Math.min(.75,(b-M)*1.5)*w))}}if(this.poseW+=((this.pose?1:0)-this.poseW)*(1-Math.exp(-7*e)),this.pose){this.mixT=Math.min(1,(this.mixT??1)+e*2.6);let y=this.mixT*this.mixT*(3-2*this.mixT);this.poseNow=this.from?RS(this.from,this.pose,y):this.pose}if(this.poseW>.004&&this.poseNow?this.applyPose(this.poseNow,this.poseW,r):this.pose||(this.poseNow=null),this.liftNow+=(this.lift-this.liftNow)*Math.min(1,e*10),this.pitchNow=(this.pitchNow??0)+(this.pitch-(this.pitchNow??0))*Math.min(1,e*10),this.pitchNow>.01){let y=mn().setFromAxisAngle(vu,this.pitchNow),x=mn().setFromAxisAngle(vu,-this.pitchNow);for(let w of"lr")this.b["foot_"+w].quaternion.multiply(y),this.b["ball_"+w].quaternion.premultiply(x)}t.position.y=this.liftNow,this.blink-=e;let o=this.blink<0?Math.sin(Math.min(1,-this.blink/.15)*Math.PI):0;this.blink<-.15&&(this.blink=1.6+Math.random()*4);for(let y of["head","eyes","teeth",...SS]){let x=this.mesh[y]?.morphTargetInfluences;x&&(x[0]=y==="eyes"?0:o,x[1]+=(this.smile-x[1])*Math.min(1,e*5))}if(this.hangers?.length){this.root.updateMatrixWorld(!0);for(let y of this.hangers)y.parent&&(y.parent.getWorldQuaternion(Os),this.root.getWorldQuaternion(hs),y.quaternion.copy(Os.invert().multiply(hs)).multiply(to.setFromAxisAngle(vu,this.sway.z*1.2)).multiply(hs.setFromAxisAngle(Lg,-this.sway.x*1.5)),y.parent.name!=="x"&&y.rotateY(.55))}if(this.flaps)for(let y of this.flaps)y.rotation.y=y.userData.flap*(.16+Math.sin(this.t*1.7)*.13);this.root.updateWorldMatrix(!0,!1);let l=TS.setFromMatrixPosition(this.root.matrixWorld),c=this.root.rotation.y,h=Math.max(e,1/240),u=Ct().subVectors(l,this.lastP).divideScalar(h);u.length()>6&&u.set(0,0,0),this.lastP.copy(l);let d=c-this.lastY;d=Math.atan2(Math.sin(d),Math.cos(d)),this.lastY=c,Math.abs(d)>.6&&(d=0);let f=u.applyAxisAngle(wS,-c).multiplyScalar(-.085);f.y=-f.length()*-.18;let p=this.b.pelvis.position.x*-.9;f.x+=p;let _=Math.min(4,Math.ceil(e/.012)),g=e/_,m=rs.clamp(-d/h*.11,-.8,.8);for(let y=0;y<_;y++)this.swayV.addScaledVector(AS.subVectors(f,this.sway),60*g).multiplyScalar(Math.exp(-7*g)),this.sway.addScaledVector(this.swayV,g),this.twV+=(m-this.tw)*55*g,this.twV*=Math.exp(-6*g),this.tw+=this.twV*g;this.sway.clampLength(0,.3);let v=.004+Math.min(.02,u.length()*.09);for(let y of this.U??[])y.uSway.value.set(this.sway.x,this.sway.y,this.sway.z,v),y.uT.value=this.t,y.uTwist&&(y.uTwist.value=this.tw)}preWorld(e,t){e.parent.getWorldQuaternion(Os),this.root.getWorldQuaternion(hs),t=hs.clone().multiply(t).multiply(hs.invert()),e.quaternion.premultiply(Os.clone().invert().multiply(t).multiply(Os)),e.updateMatrixWorld(!0)}setLocalToFig(e,t,n){e.parent.getWorldQuaternion(Os),this.root.getWorldQuaternion(hs);let s=Os.invert().multiply(hs).multiply(t);e.quaternion.slerp(s,n),e.updateMatrixWorld(!0)}applyPose(e,t,n){let s=this.b,r=this.hipY/.95;s.pelvis.position.lerp(pp.copy(this.pel0).add(Ct(e.hip[0]*r,e.hip[1]*r,e.hip[2]*r)).sub(Ct(0,0,0)),t);let a=new ei;this.fig.updateMatrixWorld(!0),this.setLocalToFig(s.pelvis,mn().setFromEuler(a.set(...e.hr)),t);let o=e.ch;for(let[l,c]of[["spine_01",.3],["spine_02",.6],["spine_03",1]])this.setLocalToFig(s[l],mn().setFromEuler(a.set(...e.hr)).slerp(mn().setFromEuler(a.set(o[0]+n*.008,o[1],o[2])),c),t);this.setLocalToFig(s.neck_01,mn().setFromEuler(a.set(...o)).slerp(mn().setFromEuler(a.set(...e.hd)),.5),t),this.setLocalToFig(s.head,mn().setFromEuler(a.set(...e.hd)),t);for(let l of"lr"){let c=e["f"+l],h=this.rest["foot_"+l],u=h.y+(c[3]??0)*r;this.limb(["thigh_","calf_","foot_"].map(d=>d+l),Ct(c[0]*r,u,c[1]*r+h.z),Ct((l==="l"?1:-1)*(.25+(c[4]??0)),0,1),t),this.setLocalToFig(s["foot_"+l],mn().setFromEuler(a.set(c[5]??0,c[2],0,"YXZ")),t),this.setLocalToFig(s["ball_"+l],mn().setFromEuler(a.set(0,c[2],0)),t)}for(let l of"lr"){let c=e[l];if(!c)continue;let h=Ct(...c.p).multiplyScalar(r);if(h.y+=n*.002,c.rel==="head"){let u=s.head.getWorldPosition(Ct());this.fig.worldToLocal(u),h.add(u)}if(c.rel==="hip"&&(h.applyQuaternion(mn().setFromEuler(a.set(...e.hr))),h.add(s.pelvis.position).add(pp.set(0,this.rootY,0))),this.limb(["upperarm_","lowerarm_","hand_"].map(u=>u+l),h,Ct(...c.pole),t),c.f){let u=Dg(Ct(...c.f).normalize(),Ct(...c.n)).multiply(this.hb[l].m.clone().invert()),d=s["lowerarm_"+l];d.getWorldQuaternion(Os),this.root.getWorldQuaternion(hs);let f=hs.clone().invert().multiply(Os),p=f.clone().invert().multiply(u),_=this.rest["hand_"+l].clone().sub(this.rest["lowerarm_"+l]).normalize(),g=Ct(p.x,p.y,p.z).dot(_),m=new Ot(_.x*g,_.y*g,_.z*g,p.w);m.lengthSq()>1e-6&&(m.normalize(),d.quaternion.multiply(mn().slerp(m,.5*t)),d.updateMatrixWorld(!0)),this.setLocalToFig(s["hand_"+l],u,t)}this.curl(l,c.c??.25,t,c.fin)}}curl(e,t,n,s){let r=this.hb[e];["index","middle","ring","pinky"].forEach((c,h)=>{let u=s?s[h]:t*(1+h*.12),d=this.rest[`${c}_02_${e}`].clone().sub(this.rest[`${c}_01_${e}`]).normalize(),f=Ct().crossVectors(d,r.n).normalize();[.9,1.1,.8].forEach((p,_)=>this.b[`${c}_0${_+1}_${e}`].quaternion.slerp(to.setFromAxisAngle(f,u*p),n))});let a=s?s[4]??.3:t*.6,o=this.rest["thumb_03_"+e].clone().sub(this.rest["thumb_02_"+e]).normalize(),l=Ct().crossVectors(o,r.n).normalize();this.b["thumb_01_"+e].quaternion.slerp(to.setFromAxisAngle(l,a*.3),n),this.b["thumb_02_"+e].quaternion.slerp(to.setFromAxisAngle(l,a*.6),n),this.b["thumb_03_"+e].quaternion.slerp(to.setFromAxisAngle(l,a*.8),n)}limb([e,t,n],s,r,a){let o=this.b[e],l=this.b[t],c=this.b[n],h=this.fig,u=h.worldToLocal(o.getWorldPosition(Ct())),d=h.worldToLocal(l.getWorldPosition(Ct())),f=h.worldToLocal(c.getWorldPosition(Ct())),p=s.clone().lerp(f,1-a),_=u.distanceTo(d),g=d.distanceTo(f),m=p.clone().sub(u),v=Math.min(m.length(),(_+g)*.9985);m.normalize();let y=rs.clamp((_*_+v*v-g*g)/(2*_*v),-1,1),x=r.clone().addScaledVector(m,-r.dot(m)).normalize(),w=d.clone().sub(u).normalize();if(a<.999){let E=w.addScaledVector(m,-w.dot(m));E.lengthSq()>1e-6&&x.lerp(E.normalize(),1-a).normalize()}let S=u.clone().addScaledVector(m,_*y).addScaledVector(x,_*Math.sqrt(Math.max(0,1-y*y))),b=u.clone().addScaledVector(m,v);this.preWorld(o,mn().setFromUnitVectors(d.sub(u).normalize(),S.clone().sub(u).normalize()));let M=h.worldToLocal(l.getWorldPosition(Ct())),R=h.worldToLocal(c.getWorldPosition(Ct()));this.preWorld(l,mn().setFromUnitVectors(R.sub(M).normalize(),b.sub(M).normalize()))}},SS=["brow0","brow1","brow2","brow3","brow4","brow5","lash1","lash2","lash3"],vu=Ct(1,0,0),wS=Ct(0,1,0),Lg=Ct(0,0,1),pp=Ct(),TS=Ct(),AS=Ct(),to=mn(),Os=mn(),hs=mn(),ES=new Ge;function Dg(i,e){let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize();return mn().setFromRotationMatrix(ES.makeBasis(t,n,Ct().crossVectors(t,n)))}var Ng=(i,e,t)=>"#"+new ge(i).lerp(new ge(e),t).getHexString(),kg=i=>JSON.parse(JSON.stringify(i)),no=(i,e,t)=>i.map((n,s)=>n+((e[s]??0)-n)*t);function RS(i,e,t){let n={...e};for(let s of["hip","hr","ch","hd"])n[s]=no(i[s],e[s],t);for(let s of["fl","fr"]){let r=Math.max(i[s].length,e[s].length),a=o=>Array.from({length:r},(l,c)=>o[c]??0);n[s]=no(a(i[s]),a(e[s]),t)}for(let s of"lr"){let r=i[s],a=e[s];r&&a&&r.rel===a.rel?n[s]={...a,p:no(r.p,a.p,t),f:no(r.f,a.f,t),n:no(r.n,a.n,t),pole:no(r.pole,a.pole,t),c:(r.c??.25)+((a.c??.25)-(r.c??.25))*t,fin:t>.5?a.fin:r.fin}:r&&a&&(n[s]=t>.5?a:r)}return n}function CS(i,e){let t=new kt({map:i,side:Rt,roughness:.5,alphaTest:e.at??.4,anisotropy:.8,anisotropyRotation:e.ar??Math.PI/2,sheen:.2,sheenRoughness:.4,specularIntensity:.4,envMapIntensity:.5});t.alphaToCoverage=!0;let n=t.userData.u={uSway:{value:new ht},uT:{value:0},uHat:{value:9}};return t.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying float vHy; uniform vec4 uSway; uniform float uT;`+(e.loose?"attribute float loose;":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vHy=position.y-position.z*.10;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
`+(e.loose?"transformed.xyz+=uSway.xyz*loose*.6+vec3(sin(uT*1.9+transformed.y*9.),0.,cos(uT*1.6+transformed.y*8.))*loose*uSway.w*.6;":"")),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vHy; uniform float uHat;`).replace("#include <map_fragment>",`if(vHy>uHat) discard;
#include <map_fragment>`)},t.customProgramCacheKey=()=>"har"+!!e.loose,t}var mp={rel:"hip",p:[.165,.055,.035],f:[-.35,-.35,.85],n:[-.9,.1,-.25],pole:[1,-.1,-.55],c:.45},so={rel:"hip",p:[-.165,.055,.035],f:[.35,-.35,.85],n:[.9,.1,-.25],pole:[-1,-.1,-.55],c:.45},PS={p:[.225,.8,.04],f:[.05,-1,.15],n:[-1,0,0],pole:[.35,0,-1],c:.3},IS={p:[-.225,.8,.04],f:[-.05,-1,.15],n:[1,0,0],pole:[-.35,0,-1],c:.3},LS={hip:[.035,-.012,0],hr:[0,.06,-.075],ch:[-.03,-.05,.05],hd:[0,.12,-.04],fl:[.085,-.01,.25],fr:[-.13,.09,-.35]},Jn=(i,e,t)=>({...LS,l:e,r:t,...i}),ro={hoft:["Hand p\xE5 h\xF6ften",Jn({},mp,IS)],bada:["B\xE5da p\xE5 h\xF6ften",Jn({hip:[0,-.004,0],hr:[0,0,0],ch:[-.05,0,0],hd:[-.03,0,0],fl:[.17,0,.3],fr:[-.17,0,-.3]},mp,so)],modell:["Supermodell",Jn({hip:[-.045,-.018,0],hr:[0,-.25,.09],ch:[-.05,-.05,-.05],hd:[-.04,.25,.05],fl:[.06,.17,.1],fr:[-.09,-.05,-.45]},PS,{rel:"hip",p:[-.17,.06,.01],f:[.5,-.5,.6],n:[.8,.2,.1],pole:[-1,0,-.7],c:.5})],har:["Fixa h\xE5ret",Jn({hd:[.02,-.2,.12]},{rel:"head",p:[.115,.075,-.02],f:[-.45,.75,-.45],n:[-.75,-.3,.3],pole:[1,.15,.25],c:.35},so)],haka:["Hand under hakan",Jn({hd:[.03,.15,.08],ch:[.02,.05,.03]},{rel:"head",p:[.062,-.075,.125],f:[-.75,.55,-.2],n:[-.2,.8,-.55],pole:[.5,-1,.3],c:.75},{p:[.045,1.045,.185],f:[1,-.02,.1],n:[0,.3,-1],pole:[-.6,-1,.1],c:.3})],vink:["Vinka",Jn({hd:[0,.1,.06]},{p:[.36,1.5,.16],f:[.12,1,0],n:[0,0,1],pole:[.6,-1,-.1],c:.06},so)],peace:["Fredstecken",Jn({hd:[0,.05,.12],ch:[0,0,.05]},{rel:"head",p:[.155,.005,.14],f:[.12,1,.05],n:[0,0,1],pole:[.7,-1,0],c:.2,fin:[.02,.02,1.45,1.45,1]},so)],kyss:["Sl\xE4ngkyss",Jn({hd:[-.05,.1,0]},{rel:"head",p:[.055,-.03,.205],f:[-.35,.8,.1],n:[0,-.35,-1],pole:[.8,-1,.2],c:.12},so)],hjarta:["Hj\xE4rta",Jn({hip:[0,-.004,0],hr:[0,0,0],ch:[0,0,0],hd:[0,0,.08],fl:[.1,0,.2],fr:[-.1,0,-.2]},{p:[.062,1.285,.285],f:[-.42,.88,.1],n:[-.6,-.3,-.2],pole:[1,-.7,0],fin:[.75,.8,.85,.9,.35]},{p:[-.062,1.285,.285],f:[.42,.88,.1],n:[.6,-.3,-.2],pole:[-1,-.7,0],fin:[.75,.8,.85,.9,.35]})],arm:["Armarna i kors",Jn({hip:[.02,-.008,0],ch:[-.04,0,0],hd:[-.05,.1,0]},{p:[-.095,1.135,.175],f:[-1,.12,.15],n:[0,-.2,-1],pole:[.8,-1,-.1],c:.5},{p:[.095,1.165,.2],f:[1,.22,-.12],n:[0,-.2,-1],pole:[-.8,-1,-.1],c:.5})],segra:["Segergest",Jn({hip:[0,-.004,0],hr:[0,0,0],ch:[-.08,0,0],hd:[-.15,0,0],fl:[.13,0,.25],fr:[-.13,0,-.25]},{p:[.33,1.8,.06],f:[.35,1,0],n:[-.2,0,1],pole:[1,.1,-.3],c:.1},{p:[-.33,1.8,.06],f:[-.35,1,0],n:[.2,0,1],pole:[-1,.1,-.3],c:.1})],diva:["Diva",Jn({hip:[.05,-.02,0],hr:[0,.2,-.1],ch:[-.1,.05,.1],hd:[-.22,-.35,.1]},mp,{rel:"head",p:[-.06,.11,.05],f:[.75,.15,-.3],n:[.1,-.85,-.3],pole:[-1,.5,.25],c:.3})],nig:["Nigning",Jn({hip:[0,-.105,-.02],hr:[.1,0,0],ch:[.14,0,0],hd:[.2,0,0],fl:[.075,.12,.2],fr:[-.05,-.2,-.2,.035,0,.35]},{p:[.42,.84,.12],f:[.6,-.55,.4],n:[-.4,.1,.9],pole:[.7,.1,-1],c:.5,fin:[.7,.4,.2,.1,.7]},{p:[-.42,.84,.12],f:[-.6,-.55,.4],n:[.4,.1,.9],pole:[-.7,.1,-1],c:.5,fin:[.7,.4,.2,.1,.7]})],prins:["Drottningvink",Jn({hip:[.01,-.004,0],hr:[0,0,-.02],ch:[-.04,0,0],hd:[0,.08,0],fl:[.05,.04,.15],fr:[-.05,-.02,-.25]},{p:[.25,1.44,.2],f:[.05,1,.02],n:[.25,0,1],pole:[.5,-1,0],c:.22},{p:[-.03,1.02,.175],f:[.95,-.15,.1],n:[0,.1,-1],pole:[-.8,-.8,0],c:.35})],rock:["Rockstj\xE4rna",Jn({hip:[-.03,-.03,0],hr:[0,-.15,.07],ch:[-.1,0,-.08],hd:[.05,.15,-.15],fl:[.24,.02,.4],fr:[-.18,-.04,-.35]},{p:[.4,1.66,.1],f:[.2,1,.05],n:[0,0,1],pole:[1,-.3,-.2],fin:[.02,1.5,1.5,.04,1]},so)]},jA=Object.keys(ro);var yt=(i=0,e=0,t=0)=>new D(i,e,t),gt=Math.PI,yn=Math.sin,sr=Math.cos,Tt=(i,e,t=1)=>{let n=new Ut(i,e);return n.castShadow=!!(t&1),n.receiveShadow=!0,n},It=(i,e,t,n,s=0,r=0,a=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,a),i),ao=(i,e,t)=>i+(e-i)*t,Og=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),Zn=(i,e={})=>new kt({color:i,roughness:.6,...e}),us=()=>new Ht({color:13213786,metalness:1,roughness:.28});function kl(i,e,t,n=[1,1],s=!0){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let a=new Nn(r);return a.wrapS=a.wrapT=Sn,a.repeat.set(...n),s&&(a.colorSpace=Nt),a.anisotropy=8,a}var ir=(i,e=64)=>(i[0][1]>i[i.length-1][1]&&(i=i.slice().reverse()),new Tr(i.map(([t,n])=>new te(Math.max(t,1e-4),n)),e));function Mu(i,e,t,n=.02,s=5){let r=new kn,a=i/2-n,o=e/2-n;r.absarc(a,o,n,0,gt/2),r.absarc(-a,o,n,gt/2,gt),r.absarc(-a,-o,n,gt,gt*1.5),r.absarc(a,-o,n,gt*1.5,gt*2);let l=new Fi(r,{depth:t-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n*.6,bevelSegments:s,curveSegments:8});return l.translate(0,0,-t/2+n),l}function Bg(i,e,t,n,s,r=1){let a=new Fn(i,e,t*12,24),o=a.attributes.position,l=Si(r),c=Array.from({length:t+2},()=>l()*.9);for(let h=0;h<o.count;h++){let u=o.getX(h)/i+.5,d=.5-o.getY(h)/e,f=Math.max(0,Math.floor(u*t)),p=u*t*2*gt+yn(u*9+d*1.4)*.5+c[f]*d;o.setZ(h,(yn(p)*n+yn(p*2+1)*n*.22)*(.75+.35*d)),o.setX(h,o.getX(h)+sr(p)*n*.35)}return a.computeVertexNormals(),Tt(a,s)}var Fl=i=>Zn(i,{roughness:.95,sheen:1,sheenRoughness:.4,sheenColor:new ge(i).lerp(new ge("#fff"),.35),side:Rt}),Su=class{constructor(e){this.r=new nu({canvas:e,antialias:!0,powerPreference:"high-performance"});let t=this.r;t.shadowMap.enabled=!0,t.shadowMap.type=Pr,t.toneMapping=hl,this.touch=matchMedia("(pointer:coarse)").matches,this.pr=Math.min(devicePixelRatio,this.touch?1.6:2),this.hq=!this.touch;let n=new Xa(t);this.env=n.fromScene(new ru,.04).texture,this.cam=new pn(28,1,.05,80),this.inset={r:0,b:0,t:0,l:0},this.mode="studio",this.yaw=0,this.yawV=0,this.zoom="full",this.eye=yt(0,1.1,5),this.tgt=yt(0,.95,0),this.studio(),this.runway(),this.me=new Vr,this.st.add(this.me.root),this.pool=[new Vr,new Vr,new Vr],this.walker=null,this.clock=performance.now(),this.t=0,this.slow=0,this.drag(e),this.size()}size(){let e=innerWidth,t=innerHeight;this.r.setPixelRatio(this.pr),this.r.setSize(e,t,!1),this.w=e,this.h=t}drag(e){let t=null,n=0;e.addEventListener("pointerdown",r=>{t=r.clientX,e.setPointerCapture(r.pointerId)}),e.addEventListener("pointermove",r=>{if(t==null||this.mode!=="studio")return;let a=(r.clientX-t)*.0095;this.yaw+=a,this.yawV=a*40,t=r.clientX});let s=()=>{t=null};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("wheel",r=>{this.mode==="studio"&&(this.zoom=r.deltaY<0?"upper":"full")},{passive:!0})}studio(){let e=this.st=new Xs;e.environment=this.env,e.environmentIntensity=.38,e.background=new ge(14927035);let t=kl(512,512,(x,w,S)=>{x.fillStyle="#e9cdc3",x.fillRect(0,0,w,S);let b=Si(3);for(let M=0;M<1400;M++)x.globalAlpha=.035,x.fillStyle=b()<.5?"#ffffff":"#b98778",x.beginPath(),x.ellipse(b()*w,b()*S,10+b()*60,4+b()*22,b()*3,0,7),x.fill()},[5,2]),n=Zn(16777215,{map:t,roughness:.92,normalMap:Qf("satin").clone(),side:Rt});n.normalMap.repeat.set(9,4),n.normalMap.needsUpdate=!0,n.normalScale.setScalar(1.2);let s=[];for(let x=0;x<=26;x++)s.push([5.2,x/26*3.4]);for(let x=1;x<=16;x++){let w=x/16*gt/2;s.push([5.2-(1-sr(w))*1.2,3.4+yn(w)*1.2])}s.push([0,4.6]),e.add(Tt(ir(s,128),n,0));for(let[x,w,S]of[[.09,.18,.035],[.98,.035,.03],[3.3,.07,.05]])e.add(Tt(ir([[5.2,x-w/2],[5.2-S,x-w/2+.01],[5.2-S*1.1,x],[5.2-S,x+w/2-.01],[5.2,x+w/2]],128),Zn(15982550,{side:Rt,roughness:.5}),0));let r=kl(1024,1024,(x,w,S)=>{let b=Si(9),M=256,R=64;x.fillStyle="#8a5a3a",x.fillRect(0,0,w,S);let E=(I,U,O)=>{x.save(),x.translate(I,U),x.rotate(O);let W=b();x.fillStyle=`hsl(${24+W*8},${38+b()*12}%,${46+b()*14}%)`,x.fillRect(0,0,M,R);for(let V=0;V<26;V++){x.globalAlpha=.05+b()*.12,x.strokeStyle=b()<.6?"#4a2a16":"#e9c196",x.lineWidth=.6+b()*1.6;let Z=b()*R;x.beginPath(),x.moveTo(0,Z),x.bezierCurveTo(M*.3,Z+(b()-.5)*14,M*.6,Z+(b()-.5)*14,M,Z+(b()-.5)*8),x.stroke()}x.globalAlpha=.55,x.strokeStyle="#3a2012",x.lineWidth=1.6,x.strokeRect(0,0,M,R),x.restore()},P=R*Math.SQRT2,N=M/Math.SQRT2;for(let I=-1;I<4;I++)for(let U=-5;U<14;U++)E(I*N*2,U*P,gt/4),E(I*N*2+N*2,U*P,gt*.75)},[4,4]),a=Tt(new Ia(5.3,96),Zn(16777215,{map:r,roughness:.34,clearcoat:.35,clearcoatRoughness:.25}),0);a.rotation.x=-gt/2,e.add(a),e.add(Tt(ir([[0,.1],[.98,.1],[1.02,.095],[1.04,.08],[1.05,.012],[1.07,0]],96),Zn(16181471,{roughness:.35,clearcoat:.4}))),e.add(Tt(ir([[0,.116],[.9,.116],[.925,.111],[.93,.1]],96),Fl("#b3263c"))),e.add(Tt(new Un(1.045,.01,12,120),us()).rotateX(gt/2).translateZ(-.052)),this.floorY=.116;let o=new nt,l=(x,w)=>{let S=new kn;return S.moveTo(-x,0),S.lineTo(-x,w-x),S.absarc(0,w-x,x,gt,0,!0),S.lineTo(x,0),S.closePath(),S},c=l(.62,2.35);c.holes.push(l(.53,2.25)),o.add(Tt(new Fi(c,{depth:.05,bevelEnabled:!0,bevelSize:.018,bevelThickness:.022,bevelSegments:6,curveSegments:40}),us())),o.add(It(Tt(new As(l(.55,2.26),40),new Ht({color:14672872,metalness:1,roughness:.03,envMapIntensity:1.6}),0),0,0,.01));let h=new Ht({color:16773590,emissive:16767392,emissiveIntensity:2.6});for(let x=0;x<=18;x++){let w=x/18,S=1.55,b=gt*.59,M=S*2+b,R=w*M,E,P;if(R<S)E=-.59,P=.18+R;else if(R>S+b)E=.59,P=.18+M-R;else{let N=gt-(R-S)/.59;E=sr(N)*.59,P=.18+S+yn(N)*.59}o.add(It(Tt(new jt(.028,20,14),h,0),E,P,.1))}It(o,-2.35,0,-3.1,0,.52),e.add(o);for(let[x,w]of[[-.02,"#8f1f36"],[2,"#8f1f36"],[-2.1,"#8f1f36"]]){let S=new nt;for(let M of[-1,1])S.add(It(Bg(1.05,3.05,7,.06,Fl(w),3+M),M*.6,1.53,.1));S.add(It(Tt(new ln(.018,.018,2.6,16).rotateZ(gt/2),us()),0,3.08,.12));for(let M of[-1,1])S.add(It(Tt(new jt(.04,24,16),us()),M*1.31,3.08,.12));let b=4.95;It(S,yn(x+gt)*b,0,sr(x+gt)*b,0,x),e.add(S)}let u=new nt,d=(x,w)=>Tt(new Es(new ki(x,!1,"catmullrom",.1),90,w,12),us());u.add(d([yt(-.75,.04,0),yt(-.75,1.55,0),yt(-.68,1.64,0),yt(.68,1.64,0),yt(.75,1.55,0),yt(.75,.04,0)],.015));for(let x of[-1,1])u.add(It(Tt(new Pa(.015,.5,8,14).rotateX(gt/2),us()),x*.75,.04,0));["#e9a13b","#c22b4a","#1c8a8c","#f3dfe3","#23205a","#d98c9c","#6f8f5a","#17161a","#cdb58c","#b7a2dc"].forEach((x,w)=>{let S=.75+w*37%5*.09,b=new ln(.05,.13+w%3*.02,S,40,24,!0),M=b.attributes.position;for(let R=0;R<M.count;R++){let E=Math.atan2(M.getZ(R),M.getX(R)),P=.5-M.getY(R)/S,N=1+yn(E*9+w)*.16*P;M.setX(R,M.getX(R)*.42*N),M.setZ(R,M.getZ(R)*(1.35-.15*P)*N)}b.computeVertexNormals(),u.add(It(Tt(b,w%3?Zn(x,{roughness:.4,sheen:.6,side:Rt}):Fl(x)),-.6+w*.132,1.545-S/2,0,0,.08*yn(w*3),0)),u.add(It(Tt(new Un(.022,.003,8,20,gt*1.4),us()),-.6+w*.132,1.605,0,0,gt/2,-.3))}),It(u,2.55,0,-2.9,0,-.62),e.add(u);let p=It(Tt(ir([[0,.44],[.24,.44],[.295,.42],[.31,.36],[.3,.12],[.28,.07],[.26,.05],[0,.05]],72),Fl("#e7a9b1")),1.75,0,-1.9);e.add(p,It(Tt(ir([[0,.2],[.13,.2],[.137,.19],[.137,.145],[.13,.14],[.13,0],[0,0]],64),Zn("#fbf3ea",{roughness:.5})),1.72,.44,-1.9),It(Tt(new Un(.1375,.005,8,60).rotateX(gt/2),Zn("#b3263c")),1.72,.6,-1.9));let _=new nt;_.add(It(Tt(new ln(.008,.008,1.1,10),us(),0),0,.55,0));let g=new Ht({color:16777215,emissive:16769725,emissiveIntensity:1.5});for(let x=0;x<7;x++){let w=x/7*2*gt,S=x%2?.42:.26;_.add(It(Tt(new jt(x%2?.1:.13,32,22),g,0),yn(w)*S,-.05-x%3*.12,sr(w)*S)),_.add(Tt(new Es(new ki([yt(0,.06,0),yt(yn(w)*S*.6,.1,sr(w)*S*.6),yt(yn(w)*S,.02-x%3*.12,sr(w)*S)]),20,.006,8),us(),0))}It(_,0,3.55,-1.1),e.add(_);let m=this.key=new Cr(16773343,1.75);m.position.set(1.7,3.6,3.4),m.target.position.set(0,.9,0),m.castShadow=!0,m.shadow.mapSize.set(2048,2048),Object.assign(m.shadow.camera,{left:-1.5,right:1.5,top:1.6,bottom:-1.5,near:.5,far:9}),m.shadow.bias=-3e-4,m.shadow.normalBias=.009,m.shadow.radius=5,e.add(m,m.target);let v=new is(16767432,26,9,.7,.8);v.position.set(-2.3,3.2,-2.2),v.target.position.set(0,1.2,0),e.add(v,v.target);let y=new Bi(16771026,5,9);y.position.set(-2.2,2,2.6),e.add(y),e.add(new Fa(16774122,11564124,.55))}runway(){let e=this.rw=new Xs;e.environment=this.env,e.environmentIntensity=.1,e.background=new ge(722704),e.fog=new Go(722704,9,24);let t=Tt(new Fn(40,40),Zn(1380378,{roughness:.5}),0);It(t,0,-.3,0,-gt/2),e.add(t);let n=2.3,s=Zn(14273737,{roughness:.16,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.4});this.rwTop=s;let r=Mu(n,.3,15.4,.03);e.add(It(Tt(r,s),0,-.15,-1.4));let a=new Ht({color:16777215,emissive:16765144,emissiveIntensity:2.2});for(let b of[-1,1])e.add(It(Tt(new Pa(.012,15.2,6,10).rotateX(gt/2),a,0),b*(n/2-.03),.006,-1.4));if(this.led=a,this.hq){let b=this.mir=new jn(768,768,{type:ui,samples:2});this.mcam=new pn;let M=new bi({transparent:!0,depthWrite:!1,uniforms:{t:{value:b.texture},m:{value:new Ge}},vertexShader:"uniform mat4 m; varying vec4 q; varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; q=m*p; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`uniform sampler2D t; varying vec4 q; varying vec3 w; void main(){ vec2 u=q.xy/q.w; vec3 c=vec3(0.); float n=0.; for(int i=-2;i<=2;i++) for(int j=-2;j<=2;j++){ c+=texture2D(t,u+vec2(float(i)*.0011,float(j)*.0032)).rgb; n+=1.; } c/=n; float f=pow(1.-clamp(normalize(cameraPosition-w).y,0.,1.),2.2); gl_FragColor=vec4(c,.10+.42*f);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.mirM=It(new Ut(new Fn(n-.1,15.2),M),0,.003,-1.4,-gt/2),this.mirM.renderOrder=1,e.add(this.mirM)}let o=document.createElement("canvas");o.width=2048,o.height=768,this.scr=o.getContext("2d"),this.scrT=new Nn(o),this.scrT.colorSpace=Nt;let l=It(Tt(new Fn(11,4.12),new Yn({map:this.scrT,fog:!1,toneMapped:!1}),0),0,2.02,-9.4);e.add(l),this.screen("Dress me up","#d4213d");for(let b of[-1,1])e.add(It(Bg(3.4,5,16,.09,Fl("#3a0f20"),7+b),b*7.1,2.2,-8.9,0,b*-.35));let c=new kn;c.moveTo(-1.3,-.3),c.lineTo(-1.3,2.65),c.lineTo(1.3,2.65),c.lineTo(1.3,-.3),c.closePath();let h=new ws;h.moveTo(-1.12,-.31),h.lineTo(-1.12,1.45),h.absarc(0,1.45,1.12,gt,0,!0),h.lineTo(1.12,-.31),h.closePath(),c.holes.push(h),e.add(It(Tt(new Fi(c,{depth:.3,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:6,curveSegments:48}),Zn(16051174,{roughness:.3})),0,0,-8.75)),e.add(It(Tt(new Fn(2.4,2.9),new Yn({color:1706770}),0),0,1.15,-8.9));let u=new Es(new ki([yt(-1.12,0,0),yt(-1.12,.7,0),yt(-1.12,1.45,0),...Array.from({length:15},(b,M)=>yt(sr(gt-(M+1)*gt/16)*1.12,1.45+yn(gt-(M+1)*gt/16)*1.12,0)),yt(1.12,1.45,0),yt(1.12,.7,0),yt(1.12,0,0)]),120,.014,10);e.add(It(Tt(u,a,0),0,0,-8.4));let d=new Ht({color:3814976,metalness:.9,roughness:.4});for(let b of[-1,1])for(let M of[0,.22])e.add(It(Tt(new ln(.022,.022,17,12).rotateX(gt/2),d,0),b*2.1,4.35+M,-1.5));let f=kl(4,256,(b,M,R)=>{let E=b.createLinearGradient(0,0,0,R);E.addColorStop(0,"rgba(255,255,255,.55)"),E.addColorStop(.5,"rgba(255,255,255,.12)"),E.addColorStop(1,"rgba(255,255,255,0)"),b.fillStyle=E,b.fillRect(0,0,M,R)});f.wrapT=Qn,this.beams=[];for(let b=0;b<10;b++){let M=b%2?1:-1,R=-7+(b>>1)*2.8,E=new nt;E.add(Tt(ir([[0,.1],[.075,.1],[.085,.06],[.085,-.1],[.075,-.12]],28),d,0),It(Tt(new Ia(.07,28),new Yn({color:16773856}),0),0,-.115,0,gt/2));let P=new Ss(.62,4.6,40,1,!0);P.translate(0,-2.4,0);let N=new Yn({map:f,transparent:!0,opacity:.1,blending:Ga,depthWrite:!1,side:Rt,fog:!1}),I=new Ut(P,N);E.add(I),It(E,M*2.1,4.3,R),e.add(E),this.beams.push({g:E,m:N,q:M,z:R})}let p=this.rk=new is(16773602,72,16,.42,.7,1.7);p.position.set(1.9,4.6,7.2),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.bias=-2e-4,p.shadow.normalBias=.012,p.shadow.camera.near=1,p.shadow.camera.far=16,e.add(p,p.target);let _=this.rf=new is(16770272,34,14,.5,.8,1.7);_.position.set(-2.4,3.2,6),e.add(_,_.target);let g=this.rb=new is(16752564,90,14,.6,.8,1.7);e.add(g,g.target),e.add(new Fa(16771566,2756640,.3),...[-1,1].flatMap(b=>[-5.5,0].map(M=>{let R=new Bi(b<0?16752048:16763304,7,6.5,1.6);return R.position.set(b*1.5,1.9,M+2.4),R})));let m=kl(128,128,b=>{let M=b.createRadialGradient(64,64,0,64,64,64);M.addColorStop(0,"#fff"),M.addColorStop(.15,"rgba(255,255,255,.8)"),M.addColorStop(1,"rgba(255,255,255,0)"),b.fillStyle=M,b.fillRect(0,0,128,128)});this.fl=Array.from({length:5},()=>{let b=new Vo(new Ea({map:m,blending:Ga,transparent:!0,depthWrite:!1,opacity:0,fog:!1}));return b.scale.setScalar(1.1),e.add(b),b}),this.flL=new Bi(16777215,0,9,1.4),e.add(this.flL);let v=420,y=new Fn(.026,.04,2,3),x=y.attributes.position;for(let b=0;b<x.count;b++)x.setZ(b,yn(x.getY(b)*90)*.004);this.conf=new Di(y,Zn(16777215,{side:Rt,roughness:.3,metalness:.2}),v),this.conf.frustumCulled=!1,this.conf.visible=!1;let w=Math.random;this.cd=Array.from({length:v},(b,M)=>(this.conf.setColorAt(M,new ge(["#d4213d","#f3cf63","#ffffff","#f7a8bf","#d8a93a"][M%5])),{x:(w()-.5)*5,y:w()*6,z:(w()-.5)*5+1,v:.5+w()*.5,a:w()*7,s:w()*4+1})),e.add(this.conf);let S=this.pod=new nt;for(let[b,M]of[[0,.46],[-.95,.3],[.95,.18]]){S.add(It(Tt(ir([[0,M],[.4,M],[.425,M-.008],[.435,M-.03],[.435,.02],[.445,0]],80),Zn(16248809,{roughness:.22,clearcoat:.7})),b,0,0),It(Tt(new Un(.436,.008,10,90).rotateX(gt/2),us()),b,M-.05,0));let R=kl(256,256,P=>{P.fillStyle="#c99a3f",P.font="700 200px Bodoni",P.textAlign="center",P.textBaseline="middle",P.fillText(b===0?"1":b<0?"2":"3",128,138)}),E=new Ut(new Fn(.17,.17),new Ht({map:R,transparent:!0,metalness:.3,roughness:.4}));It(E,b,M/2-.02,.447),S.add(E)}S.position.set(0,0,1.6),S.visible=!1,e.add(S)}screen(e,t="#d4213d",n=""){let s=this.scr,r=2048,a=768,o=s.createLinearGradient(0,0,r,a),l=new ge(t),c=d=>"#"+d.getHexString();o.addColorStop(0,c(l.clone().multiplyScalar(.35))),o.addColorStop(.5,c(l)),o.addColorStop(1,c(l.clone().multiplyScalar(.3))),s.fillStyle=o,s.fillRect(0,0,r,a);let h=Si(e.length*7+3);for(let d=0;d<70;d++){let f=h()*r,p=h()*a,_=20+h()*110,g=s.createRadialGradient(f,p,0,f,p,_);g.addColorStop(0,"rgba(255,255,255,.13)"),g.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=g,s.fillRect(f-_,p-_,2*_,2*_)}s.fillStyle="#fff6f0",s.textAlign="center",s.textBaseline="middle";let u=210;for(s.font=`600 ${u}px Bodoni`;s.measureText(e).width>1880&&u>60;)s.font=`600 ${u-=6}px Bodoni`;s.fillText(e,r/2,165),n&&(s.font="500 60px Outfit",s.fillText(n,r/2,320)),this.scrT.needsUpdate=!0}async audience(){let e=new ou().setMeshoptDecoder(xg),t=await fetch("assets/publik.json").then(h=>h.json()),n=this.touch?["f1","m1","f3","m5"]:["f1","m1","f3","m5","f2","m3","f5","m6"],s=this.touch?30:48,r=[];for(let h=0;h<s;h++){let u=h%2?1:-1,d=(h>>1)%2,f=h>>2;r.push([u*(2.05+d*.85),d?0:-.3,-7.1+f*(s>40?.98:1.3)+d*.4+Math.random()*.1,-u*gt/2+(Math.random()-.5)*.3])}let a=Zn(2826281,{roughness:.4}),o=ug([Mu(.46,.05,.44,.02).toNonIndexed().rotateX(0).translate(0,.43,0),Mu(.44,.46,.035,.016).toNonIndexed().rotateX(-.14).translate(0,.72,-.24),...[[-1,1],[1,1],[-1,-1],[1,-1]].map(([h,u])=>new ln(.013,.01,.42,14).toNonIndexed().translate(h*.19,.21,u*.17))].map(h=>(h.deleteAttribute("uv"),h))),l=new Di(o,a,s),c=new Ge;r.forEach(([h,u,d,f],p)=>{c.makeRotationY(f).setPosition(h,u,d),l.setMatrixAt(p,c)}),this.rw.add(l);for(let h of[-1,1])this.rw.add(It(Tt(Mu(1.1,.3,14.5,.03),Zn(1905692)),h*2.98,-.15,-1.2));await Promise.all(n.map(async(h,u)=>{let d=(await e.loadAsync(`assets/${h}.glb`)).scene,f=t[h[0]],p=f[u%f.length],_=au(d);_.traverse(P=>{let N=p[P.name.replace(/ /g,"_")];N&&P.quaternion.set(N[0],N[1],N[2],N[3])}),_.updateMatrixWorld(!0);let g=[],m=yt();_.traverse(P=>{P.name.replace(/ /g,"_")==="Bip01_Pelvis"&&P.getWorldPosition(m)});let v=yt(),y=r.map((P,N)=>N).filter(P=>P%n.length===u),x=9;_.traverse(P=>{if(!P.isSkinnedMesh)return;let N=P.geometry,I=N.attributes.position.count,U=new Float32Array(I*3);P.skeleton.update();for(let W=0;W<I;W++)P.getVertexPosition(W,v).applyMatrix4(P.matrixWorld),U[W*3]=v.x,U[W*3+1]=v.y,U[W*3+2]=v.z,x=Math.min(x,v.y);let O=new st;O.setAttribute("position",new ct(U,3)),N.attributes.uv&&O.setAttribute("uv",N.attributes.uv),O.setIndex(N.index),O.computeVertexNormals(),g.push([O,P.material])});let w=new Kn;for(let[P]of g)P.computeBoundingBox(),w.union(P.boundingBox);let S=1,b=yt(),M=yt();_.traverse(P=>{/Bip01.L.Foot/.test(P.name)&&P.getWorldPosition(M)}),b.subVectors(M,m).setY(0).normalize();let R=-Math.atan2(b.x,b.z),E=-x;for(let[P,N]of g){N.vertexColors=!1,N.metalness=0,N.metalnessMap=null,N.roughness=.8,N.needsUpdate=!0,P.translate(-m.x,E,-m.z),P.rotateY(R),P.translate(0,0,-.06);let I=new Di(P,N,y.length);y.forEach((U,O)=>{let[W,V,Z,X]=r[U];c.makeRotationY(X).setPosition(W,V,Z),I.setMatrixAt(O,c)}),I.frustumCulled=!1,this.rw.add(I)}})).catch?.(()=>{}),this.spots=r}setMode(e){if(this.mode!==e&&(this.mode=e,this.cut=1,this.conf.visible=e==="podium",this.pod.visible=e==="podium",e!=="show")){for(let t of this.pool)t.root.removeFromParent();this.walker=null}}async walk(e,t,n,s){let r=this.wid=(this.wid??0)+1,a=()=>(n-(t-(performance.now()-o)))/1e3,o=performance.now(),l=this.pool.find(c=>c!==this.walker&&c.key===JSON.stringify(e))??this.pool.find(c=>c!==this.walker);if(this.walker&&this.walker.root.removeFromParent(),this.walker=null,l.key=JSON.stringify(e),await l.setLook(e),!(r!==this.wid||this.mode!=="show")&&(l.setPose(null),l.poseNow=null,l.poseW=0,l.smile=.35,this.walker=l,this.wt=a,this.shotSeed=Math.random(),l.root.rotation.y=0,l.root.position.set(0,0,-8.3),l.lastP.copy(l.root.position),l.lastY=0,this.rw.add(l.root),l.play((e.acc?.bag,"walk"),.2),this.posing=null,s)){let c=this.pool.find(h=>h!==l&&h!==this.walker);c&&(c.key=JSON.stringify(s),c.setLook(s).catch(()=>{}))}}pose(e){if(this.posing=e,this.walker){let t=ro[e];t&&(this.walker.setPose(t[1]),this.walker.smile=.75,this.flash())}}flash(){this.fN=7}async podium(e){this.setMode("podium");let t=[[0,.46],[-.95,.3],[.95,.18]],n=this.pid=(this.pid??0)+1;await Promise.all(e.slice(0,3).map(async(s,r)=>{let a=this.pool[r];a.key=JSON.stringify(s),await a.setLook(s),!(n!==this.pid||this.mode!=="podium")&&(a.root.position.set(t[r][0],t[r][1],1.6),a.root.rotation.y=r===1?.22:r===2?-.22:0,a.lastP.copy(a.root.position),a.play("idle",.2),a.poseW=0,a.poseNow=null,a.setPose(ro[["segra","vink","bada"][r]][1]),a.smile=r?.7:1,this.rw.add(a.root))}))}frame(e,t,n,s,r,a,o,l=28){let c=this.w,h=this.h,u=this.inset,d=Math.max(80,c-u.l-u.r),f=Math.max(80,h-u.t-u.b);return{cx:e,cy:t,cz:n,dist:s,h:r,yaw:a,pit:o,fov:l,fw:d,fh:f}}render(e){let t=Math.min(.05,(e-this.clock)/1e3);this.clock=e,this.t+=t,this.auto(t);let n=this.cam,s=this.w,r=this.h,a=this.inset,o=Math.max(60,s-a.l-a.r),l=Math.max(60,r-a.t-a.b),c,h,u=28,d,f=this.cut;if(this.cut=0,this.mode==="studio"){this.spin&&(this.yaw+=t*.35),this.yaw+=this.yawV*t*.5,this.yawV*=Math.exp(-5*t);let y=this.me,x=y.lift??0;y.root.position.set(0,this.floorY,0),y.root.rotation.y=this.yaw,y.update(t);let w=y.wear.dress&&y.wear.dress.h.arm>.14,[S,b]={full:[.92,w?2.15:2.08],face:[1.63,.36],upper:[1.36,.95],feet:[.2,.62],hair:[1.6,.62],back:[1.3,1.2]}[this.zoom]??[.92,2.05];d=Math.max(b,this.zoom==="full"?(w?1.75:.95)*l/o:b*.8*l/o),h=yt(0,S+this.floorY+x*.6,0),c=yt(0,this.zoom==="full"?.25:.03,1),u=26}else if(this.mode==="show"){let y=this.walker,x=y?this.go(y,t):-8,w=y?this.wt():0,S=y?w:this.t,b=1;if(S<2.6)d=2.6,h=yt(0,1.02,x),c=yt(.18,.1,1);else if(S<4.7){let M=this.shotSeed>.5?1:-1;d=2.35,h=yt(0,.95,x+.1),c=yt(M*.17,-.055,1)}else if(S<7.1)d=2.25,h=yt(0,.98,x),c=yt(0,.06,1);else{let M=Math.min(1,(S-7.1)/6);d=ao(2.15,1.75,Og(0,1,M)),h=yt(0,ao(.96,1.1,M),x),c=yt(yn(S*.35)*.28,.05,1)}d=Math.max(d,.95*l/o*1.15),this.walker?.wear.dress?.h.arm>.14&&(d=Math.max(d,2.1,1.75*l/o)),this.rk.position.set(1.9,4.4,x+5.2),this.rk.target.position.set(0,.9,x),this.rf.position.set(-2.6,2.6,x+4.2),this.rf.target.position.set(0,1,x),this.rb.position.set(.8,4.1,x-3),this.rb.target.position.set(0,1.1,x),u=27}else{for(let y of this.pool)y.root.parent&&y.update(t);d=Math.max(2.75,2.9*l/o),h=yt(0,1.22,1.6),c=yt(yn(this.t*.18)*.25,.03,1),u=27,this.rk.position.set(1.8,4.5,7.5),this.rk.target.position.set(0,1.1,1.6),this.rf.position.set(-2.6,3,6.6),this.rf.target.position.set(0,1,1.6),this.rb.position.set(.5,4.3,-2),this.rb.target.position.set(0,1.3,1.6),this.confetti(t)}c.normalize();let p=Math.tan(u*gt/360),_=d/2/p*r/l,g=h.clone().addScaledVector(c,_);this.mode==="studio"&&_>4.9&&(u=2*Math.atan(d/2/4.9*r/l)*180/gt,g=h.clone().addScaledVector(c,4.9));let m=f?1:1-Math.exp(-t*(this.mode==="studio"?6:9));if(this.lastShot!==void 0&&this.mode==="show"){let y=this.walker?this.wt()<2.6?0:this.wt()<4.7?1:this.wt()<7.1?2:3:-1;y!==this.lastShot&&y!==3&&(this.eye.copy(g),this.tgt.copy(h)),this.lastShot=y}else this.lastShot=-2;this.eye.lerp(g,m),this.tgt.lerp(h,m),this.fov=ao(this.fov??u,u,m),n.position.copy(this.eye),n.fov=this.fov,n.aspect=s/r,n.near=.1,n.lookAt(this.tgt),n.setViewOffset(s,r,(a.r-a.l)/2,(a.b-a.t)/2,s,r),n.updateProjectionMatrix();let v=this.mode==="studio"?this.st:this.rw;this.r.toneMappingExposure=this.mode==="studio"?.98:1.05,v===this.rw&&(this.beams.forEach((y,x)=>{y.g.rotation.z=y.q*-(.38+yn(this.t*.7+x)*.1),y.g.rotation.x=yn(this.t*.5+x*1.7)*.22,y.m.opacity=.07+.03*yn(this.t+x)}),this.flashes(t),this.mirM&&this.mirror()),this.r.render(v,n)}mirror(){let e=this.cam,t=this.mcam,n=this.r;t.copy(e,!1),t.position.set(e.position.x,-e.position.y+.006,e.position.z);let s=this.tgt;t.up.set(0,-1,0),t.lookAt(s.x,-s.y,s.z),t.up.set(0,1,0),t.scale.set(1,1,1),t.updateMatrixWorld(!0),t.matrixWorldInverse.copy(t.matrixWorld).invert(),t.projectionMatrix.copy(e.projectionMatrix);let r=new Ge().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);this.mirM.material.uniforms.m.value.copy(r).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),this.mirM.visible=!1;let a=n.clippingPlanes;n.clippingPlanes=[new ci(yt(0,1,0),-.004)];let o=n.toneMapping,l=n.shadowMap.autoUpdate;n.toneMapping=_i,n.shadowMap.autoUpdate=!1,this.conf.castShadow=!1,n.setRenderTarget(this.mir),n.clear(),n.render(this.rw,t),n.setRenderTarget(null),n.toneMapping=o,n.shadowMap.autoUpdate=l,n.clippingPlanes=a,this.mirM.visible=!0}go(e,t){let n=this.wt(),s=-8.3,r=3.4,a=7,o;n<a?o=ao(s,r,n<a-.5?n/a:1-(1-n/a)*.9):n<13.1?o=r:o=r-(n-13.1)*1.2;let l=(r-s)/a,c=l/e.walkSpeed();return n<a-.12?(/^walk/.test(e.name??"")||e.play("walk",.3),e.cur.timeScale=c,e.setPose(null),e.root.rotation.y=0):n<13.1?(/^walk/.test(e.name)&&e.play("idle",.35),!e.pose&&this.posing&&this.pose(this.posing)):(e.setPose(null),/^walk/.test(e.name)||e.play("walk",.3),e.cur.timeScale=.9,e.root.rotation.y=ao(0,gt,Og(13.1,13.9,n))),e.root.position.set(0,0,Math.max(s,o)),e.update(t),e.root.position.z}flashes(e){if(this.fN??=0,this.fT=(this.fT??0)-e,this.fT<0){if(this.fN>0||Math.random()<.35){this.fN=Math.max(0,this.fN-1);let t=this.fl[Math.random()*5|0],n=Math.random()<.5?1:-1;t.position.set(n*(2+Math.random()*1),.75+Math.random()*.5,(this.walker?.root.position.z??1)+1+Math.random()*3),t.material.opacity=1,this.flL.position.copy(t.position),this.flL.intensity=this.calm?0:3.2}this.fT=this.fN>0?.13+Math.random()*.12:.5+Math.random()*.8}for(let t of this.fl)t.material.opacity*=Math.exp(-e*16);this.flL.intensity*=Math.exp(-e*18)}confetti(e){let t=new Ge,n=new ei,s=new Ot,r=yt(1,1,1),a=yt();this.cd.forEach((o,l)=>{o.y-=o.v*e,o.a+=o.s*e,o.y<0&&(o.y=5+Math.random()),t.compose(a.set(o.x+yn(o.a*.7)*.12,o.y,o.z),s.setFromEuler(n.set(o.a,o.a*.6,o.s)),r),this.conf.setMatrixAt(l,t)}),this.conf.instanceMatrix.needsUpdate=!0}auto(e){this.slow=ao(this.slow,e,.03),this.nf=(this.nf??0)+1,this.nf>90&&this.slow>.03&&this.pr>.8&&!document.hidden&&(this.pr=Math.max(.8,this.pr*.82),this.pr<1.1&&this.mirM&&(this.mirM.removeFromParent(),this.mirM=null),this.nf=0,this.slow=.016,this.size())}async photo(){return this.render(performance.now()),new Promise(e=>this.r.domElement.toBlob(e,"image/jpeg",.92))}};var DS=["dress","top","skirt","pants","jacket","shoes","socks"],NS=["head","eyes","ears","neck","hands","bag","back","prop"],Gg=["lang_vag","lang_rak","lang_lugg","hollywood","lockar","axel","bob_lugg","hogsvans","bubbel","knut","lagknut","space","tofsar","halvt","prinsessa","silke","page","sned","flata","lagsvans","afro","kort1","kort2","kort3","kort4","ingen"],Tu={head:"tiara krona diadem parlband rosett blomkrans basker mossa keps solhatt fedora cowboy hoghatt haxhatt kattoron kaninoron horn gloria sloja horlurar fascinator",eyes:"solglas kattglas runda hjartglas aviator visir mask",ears:"ringar parlor droppar stjarnor tofs",neck:"parlor choker kedja hjarta juvel halsduk scarf fluga slips",hands:"langhandske korthandske armband klocka manschett",bag:"handvaska kuvert kedjevaska hjartvaska korg ryggsack",back:"angel fjaril alv drake",prop:"bukett trollspo solfjader mikrofon ballong mobil kaffe"};for(let i in Tu)Tu[i]=Tu[i].split(" ");var Au=["s1","s2","s3","s4","s5","s6"],Eu=["blue","ice","deepblue","bluegreen","green","grey","brownlight","brown"],kS=["cotton","denim","knit","satin","velvet","leather","latex","sequin","lace","fur","wool"],FS=["stripes","vstripes","wide","gingham","tartan","dots","hearts","stars","flower","roses","cherry","leopard","zebra","hounds","paisley","tropic","nordic","deco","brocade","mod","camo","galaxy","marble","ombre"],ut=(i,e,t,n,s="")=>({n:i,d:e,t:t.split(" "),c:n.split(" "),a:s.split(" ").filter(Boolean)}),ai=[ut("Kunglig bal","Kl\xE4 dig f\xF6r slottets st\xF6rsta dans","gala saga lyx","#1d2a66 #c9a24a #7a1f4b #ffffff","head:tiara head:krona hands:langhandske neck:juvel ears:droppar prop:solfjader"),ut("R\xF6da mattan","Fotograferna v\xE4ntar","gala lyx party","#b3112c #17161a #d1a23c #c0c6da","bag:kuvert ears:droppar neck:juvel eyes:solglas"),ut("En dag p\xE5 stranden","Sol, sand och saltst\xE4nk","strand sommar","#ff9466 #26a7a5 #ffe36b #ffffff","head:solhatt eyes:solglas bag:korg neck:scarf"),ut("Vintersaga","Sn\xF6n faller och kinderna \xE4r r\xF6da","vinter saga","#eaf3fb #a81d2b #9cc4ec #ffffff","head:mossa neck:halsduk hands:korthandske prop:kaffe"),ut("Gotisk natt","M\xF6rkt, dramatiskt och vackert","gotisk rock","#17161a #5a1026 #231a35","neck:choker head:horn back:drake hands:langhandske prop:solfjader"),ut("Y2K","Som om det vore \xE5r 2000","y2k party","#ff5fa2 #b46bff #c3c8d3 #9cc4ec","eyes:hjartglas ears:ringar prop:mobil bag:hjartvaska head:horlurar"),ut("Femtiotalets dansbana","Swingkjol och l\xE4ppstift","retro s\xF6t","#c4172f #7cc2b8 #ffffff #17171b","eyes:kattglas neck:scarf head:diadem ears:parlor hands:korthandske"),ut("Discofeber","Glitter under spegelkulan","party retro futur","#d8b04a #c3c8d3 #e05a2a #b52a7c","ears:ringar eyes:solglas hands:manschett prop:mikrofon"),ut("Sagoprinsessa","Det var en g\xE5ng","saga gala romantisk","#d98c9c #9cc4ec #b7a2dc #fbfaf7","head:tiara prop:trollspo back:fjaril neck:hjarta"),ut("Rockkonsert","Skruva upp volymen","rock gotisk y2k","#131215 #c0142b #c0c6d6","prop:mikrofon neck:choker eyes:solglas hands:manschett"),ut("Chefen f\xF6r dagen","Du best\xE4mmer nu","kontor lyx","#27324a #ffffff #17161a #e8dcc8","bag:handvaska hands:klocka eyes:runda prop:kaffe neck:slips"),ut("F\xF6rsta dejten","Fj\xE4rilar i magen","romantisk s\xF6t","#ffc3d6 #c4122f #ffffff #e8a8bb","prop:bukett neck:hjarta ears:parlor bag:hjartvaska"),ut("Dr\xF6mbr\xF6llopet","Sagt ja","brud gala romantisk","#fcfaf5 #ffffff #eaf3fb","head:sloja prop:bukett ears:parlor neck:parlor"),ut("H\xE4xkonster","Kitteln bubblar","gotisk saga","#231a35 #17161a #3d5a2a #6b2140","head:haxhatt prop:trollspo neck:choker"),ut("Resa till rymden","N\xE4sta stopp: m\xE5nen","futur party","#dfe6f2 #54d6ff #b46bff #17161a","eyes:visir hands:manschett ears:stjarnor"),ut("Tr\xE4dg\xE5rdsfest","Lemonad under \xE4ppeltr\xE4den","sommar romantisk retro","#fdf6e9 #d9576b #9fd8c0 #ffe36b","head:solhatt head:blomkrans bag:korg prop:bukett"),ut("Superhj\xE4lte","Staden beh\xF6ver dig","futur saga sport","#d11f2f #1746a2 #f6c81e","eyes:mask hands:manschett hands:langhandske"),ut("Sportdagen","Snabbast vinner","sport vardag","#1746a2 #ff5d8f #ffffff #28c7b7","head:keps head:horlurar bag:ryggsack hands:klocka"),ut("Halloween","Bus eller godis","gotisk saga party","#17161a #f27a2a #5a1026","head:haxhatt head:horn head:kattoron eyes:mask back:drake"),ut("Julafton","Det doftar gran och pepparkaka","vinter s\xF6t","#a81f2b #0f5a43 #ffffff #d8a93a","neck:halsduk head:mossa head:rosett prop:kaffe"),ut("Balettens stj\xE4rna","Upp p\xE5 t\xE5","s\xF6t saga romantisk","#ffd2de #ffffff #17161b","head:tiara head:rosett ears:parlor"),ut("Musikfestival","Lera, glitter och favoritbandet","boho y2k rock sommar","#c9693a #ffffff #d8b04a #7d7a56","head:blomkrans eyes:runda bag:ryggsack ears:tofs"),ut("Modeveckan i Paris","Alla tittar p\xE5 dig","lyx kontor party","#17161a #cdb58c #ffffff #c1122b","head:basker eyes:solglas bag:kedjevaska neck:scarf"),ut("Alla hj\xE4rtans dag","Rosa, r\xF6tt och massor av hj\xE4rtan","romantisk s\xF6t party","#c4122f #ff5fa2 #ffc3d6 #ffffff","eyes:hjartglas bag:hjartvaska prop:ballong neck:hjarta"),ut("Regnig dag","P\xF6larna \xE4r till f\xF6r att hoppa i","vardag s\xF6t","#f6c81e #2d6fb0 #17306b","head:keps neck:halsduk prop:kaffe bag:ryggsack"),ut("Under havet","Bland koraller och p\xE4rlor","saga strand gala","#1c8a8c #31a59b #7fb7cf #b7a2dc","neck:parlor head:parlband ears:parlor"),ut("Guld och glitter","Mer \xE4r mer","lyx party gala","#d8a93a #d1a23c #d9b98c","neck:kedja ears:ringar head:krona hands:armband bag:kuvert"),ut("Svartvitt","Bara tv\xE5 f\xE4rger","lyx kontor retro gotisk","#17161a #ffffff","head:hoghatt neck:fluga eyes:solglas bag:kedjevaska"),ut("Dr\xF6mmar i rosa","Fr\xE5n topp till t\xE5","s\xF6t party romantisk","#ff5fa2 #ffc3d6 #f07ba8 #d6157d","head:rosett bag:hjartvaska eyes:hjartglas"),ut("\xC4lvornas skog","Mossa, dagg och m\xE5nljus","saga boho","#9ed08a #6f8f5a #c4f2d2 #fdf6e9","back:alv head:blomkrans prop:trollspo"),ut("Vampyrbalen","Klockan sl\xE5r tolv","gotisk gala lyx","#5a1026 #17161a #a30f2d","neck:choker back:drake hands:langhandske prop:solfjader"),ut("Vilda v\xE4stern","Dammiga st\xF6vlar","boho rock vardag","#a8673a #5f84b5 #d9c7a5","head:cowboy neck:scarf"),ut("Maskerad","Ingen vet vem du \xE4r","saga gala party","#7a1f4b #d8a93a #23205a","eyes:mask prop:solfjader head:fascinator hands:langhandske"),ut("Midsommar","Blommor i h\xE5ret och dans runt st\xE5ngen","sommar romantisk boho","#ffffff #fdf6e9 #9cc4ec #ffe36b","head:blomkrans prop:bukett bag:korg"),ut("Ny\xE5rsafton","Tio, nio, \xE5tta","party gala lyx","#c0c6da #17161a #d8b04a","ears:droppar bag:kuvert head:fascinator ears:stjarnor"),ut("Kattens dag","Mjau","s\xF6t gotisk party","#17161a #ffffff #d1a05e","head:kattoron neck:choker"),ut("Sjuttiotalet","Utsv\xE4ngt och fritt","retro boho","#c9693a #e9a13b #7a2f12 #6b2140","eyes:runda head:blomkrans ears:tofs neck:scarf"),ut("F\xF6rsta skoldagen","Ny v\xE4ska, nya kompisar","vardag s\xF6t retro","#23345c #a32834 #ffffff","bag:ryggsack eyes:runda head:diadem"),ut("\xC4nglar och demoner","V\xE4lj din sida","saga gotisk gala","#ffffff #17161a #c0142b #f3cf63","back:angel head:gloria back:drake head:horn"),ut("Lyxkryssning","Champagne p\xE5 d\xE4ck","lyx sommar strand","#ffffff #1f3566 #d8a93a","head:solhatt eyes:solglas neck:parlor hands:klocka")],Hr=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i),Wr=(i,e,t,n)=>Number.isFinite(+i)?Math.min(t,Math.max(e,+i)):n,wu=(i,e,t)=>e.includes(i)?i:t;function oo(i,e){(!i||typeof i!="object")&&(i={});let t={g:i.g==="m"?"m":"f",skin:wu(i.skin,Au,"s2"),face:wu(i.face,["","a","b","c","d"],""),eye:wu(i.eye,Eu,"green"),brow:Wr(i.brow,0,5,0)|0,lash:Wr(i.lash,0,3,1)|0,hair:wu(i.hair,Gg,"silke"),hairc:Hr(i.hairc)?i.hairc:"#5a3420",lips:Hr(i.lips)?i.lips:"#b5484f",lipA:Wr(i.lipA,0,1,.5),lid:Hr(i.lid)?i.lid:null,liner:Wr(i.liner,0,1,0),blush:Hr(i.blush)?i.blush:"#e2726a",blushA:Wr(i.blushA,0,1,.3),freckles:Wr(i.freckles,0,1,0),smoky:Wr(i.smoky,0,1,0),nail:Hr(i.nail)?i.nail:"#e9b8b0",w:{},acc:{}};for(let n of DS){let s=i.w?.[n];if(!s||!Number.isInteger(s.i)||e[s.i]?.cat!==n||t.g==="m"&&!e[s.i].m)continue;let r=t.w[n]={i:s.i};for(let a of["col","trim","pc"])Hr(s[a])&&(r[a]=s[a]);kS.includes(s.fab)&&(r.fab=s.fab),(s.pat===null||FS.includes(s.pat))&&(r.pat=s.pat),typeof s.tuck=="boolean"&&(r.tuck=s.tuck)}for(let n of NS){let s=i.acc?.[n];s&&Tu[n].includes(s.id)&&(t.acc[n]={id:s.id},Hr(s.col)&&(t.acc[n].col=s.col))}return t}var Rn=Math.random,Ti=i=>i[Rn()*i.length|0],zg=i=>{let e=parseInt(i.slice(1),16),t=h=>(h/=255)>.04045?((h+.055)/1.055)**2.4:h/12.92,n=t(e>>16),s=t(e>>8&255),r=t(e&255),a=h=>h>.008856?Math.cbrt(h):7.787*h+16/116,o=a((.4124*n+.3576*s+.1805*r)/.9505),l=a(.2126*n+.7152*s+.0722*r),c=a((.0193*n+.1192*s+.9505*r)/1.089);return[116*l-16,500*(o-l),200*(l-c)]},US=(i,e)=>(i=zg(i),e=zg(e),Math.hypot((i[0]-e[0])*.7,i[1]-e[1],i[2]-e[2]));function gp(i,e,t=.75,n=Rn()<.22?"m":"f",s=new Set){let r=p=>p.tags.reduce((_,g)=>_+(i.t.includes(g)?3-i.t.indexOf(g)*.5:0),0)+Math.max(0,1.6-Math.min(...i.c.map(_=>US(_,p.col)))/22),a=p=>{let _=e.map((g,m)=>[g,m]).filter(([g])=>g.cat===p&&!g.rank&&!s.has(p+g.name)&&(n==="f"||g.m));if(_.length)return _.sort((g,m)=>r(m[0])+Rn()*(4.5-3.6*t)-r(g[0])-Rn()*(4.5-3.6*t)),_[Rn()*Math.min(_.length,4)|0]},o={},l=p=>{let _=a(p);_&&(s.add(p+_[0].name),o[p]={i:_[1]},Rn()<.3&&!_[0].pat&&(o[p].col=Ti(i.c)))},c=i.t.some(p=>["sport","vardag","rock","kontor","y2k"].includes(p));n==="f"&&Rn()<(c?.35:.88)?l("dress"):(l("top"),l(n==="f"&&Rn()<.6?"skirt":"pants")),l("shoes"),(Rn()<(i.t.includes("vinter")||c?.55:.15)||n==="m")&&l("jacket"),Rn()<.2&&n==="f"&&l("socks");let h={};for(let p of i.a){let[_,g]=p.split(":");!h[_]&&Rn()<.35+.4*t&&!(n==="m"&&["sloja","tiara"].includes(g))&&(h[_]={id:g})}let u=["#1a1210","#2e1c12","#5a3420","#8a5a34","#c98b4a","#e0b56a","#8c2f1a"],d=i.t.some(p=>["futur","y2k","saga"].includes(p))&&Rn()<.3,f=i.t.includes("gala")||i.t.includes("party");return oo({g:n,skin:Ti(Au),face:Ti(["","a","b","c","d"]),eye:Ti(Eu),brow:n==="m"?2:Ti([0,1,3,4]),lash:n==="m"?0:1+(Rn()*3|0),hair:Ti(n==="m"?["kort1","kort2","kort3","kort4"]:f?["hollywood","knut","lagknut","halvt","prinsessa","lang_vag","silke"]:Gg.slice(0,20)),hairc:Ti(d?["#f3a6c8","#9cc4ec","#b7a2dc","#d8dce6"]:u),lips:Ti(["#b0122a","#c94f63","#d98c7c","#8a1f3a","#e0508a"]),lipA:n==="m"?0:.4+Rn()*.55,lid:n==="f"&&Rn()<.6?Ti(i.c):null,liner:n==="f"&&Rn()<.6?.9:0,blushA:n==="m"?.05:.15+Rn()*.3,smoky:i.t.includes("gotisk")?.8:0,nail:Ti(i.c),w:o,acc:h},e)}var ds=[["Nyb\xF6rjare",0],["Stilmedveten",12],["Trendspanare",30],["Modebloggare",60],["Toppmodell",110],["Designer",180],["Modeikon",280],["Legend",420]],Vg=i=>{let e=0;return ds.forEach((t,n)=>{i>=t[1]&&(e=n)}),e};var an,Ol=!0,Ul,bp,xp=0;try{Ol=localStorage.getItem("dmu.ljud")!=="0"}catch{}var Cu=()=>Ol;function Hg(i){Ol=i;try{localStorage.setItem("dmu.ljud",i?1:0)}catch{}i||lo(!1)}var Wg=()=>{if(!an)try{an=new(window.AudioContext||window.webkitAudioContext),Ul=an.createGain(),Ul.gain.value=.5;let i=an.createDynamicsCompressor();Ul.connect(i),i.connect(an.destination)}catch{}return an?.state==="suspended"&&an.resume(),an};function fs(i,e,t,n=.1,s="sine",r){let a=an.createOscillator(),o=an.createGain(),l=an.currentTime+e;a.type=s,a.frequency.setValueAtTime(i,l),r&&a.frequency.exponentialRampToValueAtTime(r,l+t),o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(n,l+.006),o.gain.exponentialRampToValueAtTime(1e-4,l+t),a.connect(o),o.connect(Ul),a.start(l),a.stop(l+t+.02)}var Ru;function qr(i,e,t,n,s=16e3){if(!Ru){Ru=an.createBuffer(1,an.sampleRate,an.sampleRate);let h=Ru.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=Math.random()*2-1}let r=an.createBufferSource(),a=an.createGain(),o=an.createBiquadFilter(),l=an.createBiquadFilter(),c=an.currentTime+i;r.buffer=Ru,o.type="highpass",o.frequency.value=n,l.type="lowpass",l.frequency.value=s,a.gain.setValueAtTime(t,c),a.gain.exponentialRampToValueAtTime(1e-4,c+e),r.connect(o),o.connect(l),l.connect(a),a.connect(Ul),r.start(c,Math.random()*.5),r.stop(c+e+.02)}function hn(i){!Ol||!Wg()||{tap:()=>fs(620,0,.06,.05,"triangle"),wear:()=>{qr(0,.18,.1,900,5e3),qr(.05,.14,.06,2500)},star:()=>{fs(880,0,.3,.08),fs(1320,.07,.35,.07)},theme:()=>[523,659,784,1047].forEach((e,t)=>fs(e,t*.09,.4,.08,"triangle")),tick:()=>fs(1200,0,.05,.06,"square"),win:()=>{[523,659,784,1047,1319].forEach((e,t)=>fs(e,t*.12,.6,.09,"triangle"));for(let e=0;e<40;e++)qr(.3+Math.random()*2.4,.06,.05,900,3500)},clap:()=>{for(let e=0;e<46;e++)qr(Math.random()*1.8,.05,.035,900,3200)},flash:()=>qr(0,.08,.05,3e3),msg:()=>fs(760,0,.12,.06)}[i]?.()}function lo(i){if(clearInterval(bp),bp=null,!i||!Ol||!Wg())return;let e=60/122/4,t=[45,0,0,45,0,0,45,0,41,0,0,41,0,43,0,43],n=[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],s=a=>440*2**((a-69)/12),r=an.currentTime+.1;bp=setInterval(()=>{for(;r<an.currentTime+.25;){let a=r-an.currentTime,o=xp%16;if(o%4===0&&fs(120,a,.22,.3,"sine",42),o%8===4&&qr(a,.14,.12,1200,8e3),(o%2===1||o%4===2)&&qr(a,.035,o%4===2?.07:.03,7e3),t[o]&&fs(s(t[o]-12),a,.16,.13,"sawtooth"),o===0||o===6||o===11)for(let l of n[(xp>>4)%4])fs(s(l+12),a,.22,.028,"triangle");xp++,r+=e}},60)}var Vn=i=>document.querySelector(i),Kr=Vn("#ui"),Xr=Vn("#dlg");function B(i,e,...t){let[n,s]=i.split("#"),[r,...a]=n.split("."),o=document.createElement(r||"div");s&&(o.id=s),a.length&&(o.className=a.join(" "));for(let l in e??{})l.startsWith("on")?o.addEventListener(l.slice(2),e[l]):l==="html"?o.innerHTML=e[l]:l==="style"?o.style.cssText=e[l]:e[l]===!0?o.setAttribute(l,""):e[l]!==!1&&e[l]!=null&&o.setAttribute(l,e[l]);return o.append(...t.flat(3).filter(l=>l!=null&&l!==!1)),o}var go=(i,e)=>{try{return localStorage.getItem("dmu."+i)??e}catch{return e}},Zr=(i,e)=>{try{localStorage.setItem("dmu."+i,e)}catch{}},ob=(i,e)=>{try{return JSON.parse(go(i,"null"))??e}catch{return e}},Te=null,fi=null,uo;var Sp=0,on="dress",Xi=null,po=+go("stjarnor",0),qe=null;var wp=0,lb=1,mo=new URLSearchParams(location.search).get("visning")?.toUpperCase().slice(0,5)||null,Wi="home",dt,Xg=-1,fo=0,Yr=[],ar=!1,Jr={name:go("namn","")},Bl={size:+go("antal",5),time:+go("tid",150)},BS={back:"M15 5l-7 7 7 7",undo:"M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3",dice:"M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z",on:"M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11",off:"M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4",cam:"M4 8h4l2-3h4l2 3h4v11H4zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7",x:"M6 6l12 12M18 6L6 18",face:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9 10h.01M15 10h.01M8.500 14.500c2 2 5 2 7 0",body:"M12 7a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5M7 11l5-2 5 2M12 9v7M12 16l-3 6M12 16l3 6",lock:"M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",share:"M12 15V4M8 8l4-4 4 4M5 13v7h14v-7",chat:"M4 5h16v11H9l-5 4z",out:"M10 4H5v16h5M14 8l4 4-4 4M18 12H9",chk:"M5 12.500l5 5 9-11",del:"M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"},Vl=i=>{let e=B("i.ic");return e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${BS[i]}"/></svg>`,e},Rp=(i=1)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6.100 6.700.8-4.900 4.600 1.300 6.600L12 17.300 6 20.600l1.300-6.600L2.400 9.400l6.700-.8z" ${i?"":'class="o"'}/></svg>`;function Hn(i,e=2600){let t=Vn("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(Hn.t),Hn.t=setTimeout(()=>t.classList.remove("on"),e)}var zS={...Ug,w:{},acc:{}},cb=()=>Zr("modell",JSON.stringify({...qe,w:{},acc:{}})),Nu=i=>JSON.parse(JSON.stringify(i));function Kt(i,e=!0){e&&(Yr.push(Nu(qe)),Yr.length>40&&Yr.shift()),i(qe),cb(),Cp(),Hl(),ql()}var jg=0;async function Cp(){let i=++jg;dt&&(document.body.classList.add("wait"),await dt.me.setLook(Nu(qe)),i===jg&&document.body.classList.remove("wait"))}function Hl(i){clearTimeout(Hl.t),Hl.t=setTimeout(()=>Te&&$n({t:"look",look:qe}),i?0:350)}var Gl=()=>Vg(po),hb=i=>(i.rank??0)>Gl();function GS(){return new Promise((i,e)=>{if(uo?.readyState===1)return i();uo=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/ws");let t=uo;t.onopen=()=>{Sp=0,i()},t.onmessage=n=>{try{HS(JSON.parse(n.data))}catch(s){console.error(s)}},t.onerror=()=>e(new Error("n\xE4t")),t.onclose=n=>{if(t===uo){if(n.code===4001)return Te=null,fi=null,Gn(),Hn("Du spelar redan i en annan flik.",5e3);fi&&VS()}}})}var $n=i=>uo?.readyState===1&&uo.send(JSON.stringify(i));setInterval(()=>$n({t:"ping"}),3e4);function VS(){if(++Sp>40)return fi=null,Te=null,Gn(),Hn("Tappade kontakten med servern.");Hn("Ansluter igen \u2026",4e3),setTimeout(()=>{fi&&Wl({t:"join",code:fi.code,token:fi.token},!0).catch(()=>{})},Math.min(6e3,600*Sp))}async function Wl(i,e){try{e||Hn("\xD6ppnar d\xF6rrarna \u2026",6e4),await GS(),$n({...i,name:Jr.name,look:qe})}catch(t){throw e||Hn("F\xE5r ingen kontakt med servern. F\xF6rs\xF6k igen om en liten stund.",5e3),t}}var ku=()=>ob("platser",{});function HS(i){if(i.t==="you"){fi=i;let e=ku();e[i.code]=i.token,Zr("platser",JSON.stringify(Object.fromEntries(Object.entries(e).slice(-12))));try{sessionStorage.setItem("dmu.rum",i.code)}catch{}Vn("#toast").classList.remove("on")}else if(i.t==="error")i.code==="noroom"&&Pp(),Te=null,Gn(),Hn(i.msg,5500);else if(i.t==="say")nw(i);else if(i.t==="voted")fo=i.n,hn("star"),Uu();else if(i.t==="pose")Te?.phase==="show"&&Te.seats[Te.order[Te.at]]?.pid===i.pid&&(dt.pose(i.pose),hn("flash"),Fu=i.pose,Uu());else if(i.t==="state"){let e=Te;Te=i,wp=i.left!=null?performance.now()+i.left:0,lb=i.total||1,i.seq!==Xg&&(Xg=i.seq,WS(i,e)),!e||e.phase!==i.phase||e.me!==i.me?Gn():Du()}}var Fu=null;function Pp(){try{sessionStorage.removeItem("dmu.rum")}catch{}fi=null,mo=null,history.replaceState(null,"","/")}function WS(i,e){let t=i.ev,n=!e||e.phase!==i.phase;if(t?.k==="join"&&t.name!==Jr.name&&Hn(`${t.name} kom in`),t?.k==="leave"&&Hn(`${t.name} gick`),i.phase!=="show"&&lo(!1),i.phase==="theme"&&n&&(hn("theme"),dt.setMode("studio"),dt.zoom="full",qe.w={},qe.acc={},Yr=[],ar=!1,Cp()),i.phase==="dress"&&n&&(hn("theme"),ar=!!i.seats[i.me]?.ready,on="dress",Xi=null,dt.spin=!1,dt.yaw=0,dt.setMode("studio"),Yr.length||Hl(!0)),i.phase==="show"){if(n){dt.setMode("show");let s=ai[i.theme];dt.screen(s.n,s.c.find(r=>!["#ffffff","#17161a","#fcfaf5","#fdf6e9","#eaf3fb"].includes(r))??"#d4213d",s.d),lo(!0)}if(t?.k==="walk"||n){fo=0,Fu=null;let s=i.seats[i.order[i.at]],r=i.seats[i.order[i.at+1]];dt.walk(oo(s.look,Pt.plagg),i.left,i.total,r&&oo(r.look,Pt.plagg)).catch(console.error),i.at&&hn("clap")}}if(i.phase==="podium"&&n){let s=i.seats.filter(a=>a.place).sort((a,o)=>a.place-o.place);dt.screen("Prisutdelning","#d4213d",ai[i.theme].n),dt.podium(s.map(a=>oo(a.look,Pt.plagg))),hn("win");let r=i.seats[i.me];if(r?.got&&go("sista")!==i.code+i.rounds){Zr("sista",i.code+i.rounds);let a=Gl();po+=r.got,Zr("stjarnor",po),Gl()>a&&setTimeout(()=>qS(Gl()),1600)}}}function qS(i){let e=Pt.plagg.filter(t=>t.rank===i);hn("win"),Xr.replaceChildren(B("div.card.lvl",null,B("p",null,"Ny titel"),B("h2",null,ds[i][0]),e.length?[B("p",null,"Du har l\xE5st upp:"),B("div.unl",null,e.map(t=>B("div",null,Iu("p",t.i),t.name)))]:B("p",null,"Forts\xE4tt samla stj\xE4rnor!"),B("button.btn",{onclick:()=>Xr.close()},"H\xE4rligt"))),Xr.showModal()}var Iu=(i,e)=>{let t=B("span.th"),n=i==="p"?16:10,s=Math.ceil(i==="p"?Pt.plagg.length/16:Tp.length/10);return t.style.backgroundImage=`url(assets/${i==="p"?"tumme":"tumme2"}.webp)`,t.style.backgroundSize=`${n*100}% ${s*100}%`,t.style.backgroundPosition=`${e%n/(n-1)*100}% ${s>1?Math.floor(e/n)/(s-1)*100:0}%`,t},Tp=[...Object.keys(zr).flatMap(i=>Object.keys(zr[i][1]).map(e=>i+":"+e)),...Object.keys(up).map(i=>"hair:"+i)],zl=["#ffffff","#f3ece0","#d9c7a5","#b98a5c","#7a4a2c","#3a2418","#c9ced8","#8c8f98","#17161a","#ffc3d6","#ff5fa2","#d6157d","#e8485a","#c1122b","#7a1528","#ff9466","#f27a2a","#f6c81e","#ffe36b","#d8a93a","#c4f2d2","#9ed08a","#3f8f5a","#0f5a43","#9fd8e8","#26a7a5","#6f9fe0","#1746a2","#1d2a66","#dccff2","#b46bff","#5b2a83"],XS=["#120d0c","#2e1c12","#5a3420","#8a5a34","#b5804a","#d9ab63","#ecd9a8","#f2eee6","#a8522a","#c8481e","#8c1a22","#9aa0a8","#f3a6c8","#e0488f","#b7a2dc","#6a3fb0","#8fc4ec","#2e6fd0","#5cc4b0","#4c8f4a"],Bs=(i,e,t)=>B("div.sw",null,i.map(n=>B("button",{style:`--c:${n}`,"aria-label":"F\xE4rg "+n,"aria-pressed":String(n===e),onclick:()=>{hn("tap"),t(n)}})),B("label.own",{title:"Egen f\xE4rg"},B("input",{type:"color",value:/^#[0-9a-f]{6}$/i.test(e??"")?e:"#d4213d","aria-label":"Egen f\xE4rg",onchange:n=>t(n.target.value)}))),qi=(i,e,t)=>B("div.chips",null,Object.entries(i).map(([n,s])=>B("button",{"aria-pressed":String(n===String(e)),onclick:()=>{hn("tap"),t(n)}},s))),nn=(i,...e)=>B("div.rw",null,B("h4",null,i),...e),jS={dress:"Kl\xE4nningar",top:"Toppar",skirt:"Kjolar",pants:"Byxor",jacket:"Jackor",shoes:"Skor",socks:"Strumpor",acc:"Accessoarer",hair:"H\xE5r",make:"Smink",body:"Modell"},KS={dress:"full",top:"full",skirt:"full",pants:"full",jacket:"full",shoes:"feet",socks:"full",acc:"full",hair:"hair",make:"face",body:"full"},YS={head:"hair",eyes:"face",ears:"face",neck:"upper",hands:"full",bag:"full",back:"back",prop:"full"},JS={"":"Original",cotton:"Bomull",satin:"Satin",sequin:"Paljetter",velvet:"Sammet",denim:"Denim",leather:"L\xE4der",latex:"Metallic",knit:"Stickat",lace:"Spets",fur:"Fluffigt",wool:"Ull"},ZS={},$S=i=>ZS[i]??=(()=>{let e=tp(i,"#fff4ee","#c8354f",256),t=document.createElement("canvas");return t.width=t.height=72,t.getContext("2d").drawImage(e,0,0,170,170,0,0,72,72),t.toDataURL()})(),wn=null,rr=!1;function ql(){if(!wn||!wn.isConnected)return;let i=wn.querySelector(".scroll"),e=i?.scrollTop,t=wn.dataset.k,n=wn.querySelector(".style")?.scrollLeft;wn.dataset.k=on+Xi+rr,wn.replaceChildren(...ew());let s=wn.querySelector(".scroll");s&&t===wn.dataset.k&&(s.scrollTop=e);let r=wn.querySelector(".tabs [aria-selected=true]");if(r){let a=r.parentElement;a.scrollLeft=r.offsetLeft-a.clientWidth/2+r.clientWidth/2}Xl()}function Kg(i,e=null){on=i,Xi=e,rr=!1,dt.zoom=i==="acc"?YS[e??"head"]:KS[i],i==="acc"&&e==="back"?dt.yaw=Math.PI*.86:Math.abs(dt.yaw)>1.6&&(dt.yaw=0),hn("tap"),ql()}var _p=(i,e,t,n,s)=>B("button.cell",{"aria-pressed":String(!!t),title:e,onclick:n},i,B("span.nm",null,e),s&&B("span.lk",null,Vl("lock"),s));function QS(i){if(hb(i)){Hn(`${i.name} l\xE5ses upp n\xE4r du \xE4r ${ds[i.rank][0].toLowerCase()} (${ds[i.rank][1]} stj\xE4rnor)`,3600);return}hn("wear");let e=i.cat,t=qe.w[e]?.i===i.i;Kt(n=>{t?delete n.w[e]:(n.w[e]={i:i.i},e==="dress"&&(delete n.w.top,delete n.w.skirt,delete n.w.pants),e==="top"&&delete n.w.dress,e==="skirt"&&(delete n.w.dress,delete n.w.pants),e==="pants"&&(delete n.w.dress,delete n.w.skirt))})}function ew(){let i=[B("div.tabs",{role:"tablist"},Object.entries(jS).filter(([e])=>qe.g==="f"||!["dress","skirt"].includes(e)).map(([e,t])=>B("button",{role:"tab","aria-selected":String(e===on),onclick:()=>Kg(e,e==="acc"?"head":null)},t,!!(qe.w[e]||e==="acc"&&Object.keys(qe.acc).length)&&B("i.dot"))))];if(qe.g==="m"&&["dress","skirt"].includes(on)&&(on="top"),yu.includes(on)){let e=Pt.plagg.filter(s=>s.cat===on&&(qe.g==="f"||s.m)),t=qe.w[on],n=t&&Pt.plagg[t.i];if(i.push(B("div.scroll",null,B("div.grid",null,e.map(s=>_p(Iu("p",s.i),s.name,t?.i===s.i,()=>QS(s),hb(s)&&ds[s.rank][0]))))),n){let s=o=>Kt(l=>Object.assign(l.w[on],o)),r=t.pat===void 0?n.pat:t.pat,a=t.fab??"";i.push(B("div.style"+(rr?".open":""),null,B("button.sh",{onclick:()=>{rr=!rr,ql()},"aria-expanded":String(rr)},B("b",null,"Sy om "+n.name),B("span",null,rr?"Klar":"F\xE4rg, m\xF6nster och tyg")),rr&&B("div.sb",null,nn("F\xE4rg",Bs(zl,t.col??n.col,o=>s({col:o}))),n.trim!==n.col||["shoes","jacket"].includes(on)?nn(on==="shoes"?"Sula":"Detaljer",Bs(zl,t.trim??n.trim,o=>s({trim:o}))):null,on!=="shoes"&&nn("M\xF6nster",B("div.pats",null,B("button",{"aria-pressed":String(!r),title:"Enf\xE4rgat","aria-label":"Enf\xE4rgat",onclick:()=>s({pat:null})}),Object.entries(ep).map(([o,[l]])=>B("button",{"aria-pressed":String(o===r),title:l,"aria-label":l,style:`background-image:url(${$S(o)})`,onclick:()=>{hn("tap"),s({pat:o,pc:t.pc??(n.pat?n.pc:tw(t.col??n.col))})}})))),r&&on!=="shoes"&&nn("M\xF6nstrets f\xE4rg",Bs(zl,t.pc??n.pc,o=>s({pc:o}))),nn("Tyg",qi(on==="shoes"?{"":"Original",leather:"L\xE4der",satin:"Satin",sequin:"Glitter",velvet:"Mocka",latex:"Metallic",denim:"Denim"}:JS,a,o=>Kt(l=>{o?l.w[on].fab=o:delete l.w[on].fab}))),on==="top"&&(qe.w.skirt||qe.w.pants)&&nn("Hur sitter den?",qi({true:"Instoppad",false:"Utanp\xE5"},t.tuck??(qe.w.skirt?!0:"x"),o=>s({tuck:o==="true"}))))))}}else if(on==="acc"){Xi??="head";let[,e]=zr[Xi],t=qe.acc[Xi];i.push(B("div.subs",null,Object.entries(zr).map(([n,[s]])=>B("button",{"aria-pressed":String(n===Xi),onclick:()=>Kg("acc",n)},s,qe.acc[n]&&B("i.dot")))),B("div.scroll",null,B("div.grid",null,Object.entries(e).map(([n,[s]])=>_p(Iu("a",Tp.indexOf(Xi+":"+n)),s,t?.id===n,()=>{hn("wear"),Kt(r=>{t?.id===n?delete r.acc[Xi]:r.acc[Xi]={id:n}})}))))),t&&i.push(B("div.style.open",null,B("div.sb",null,nn("F\xE4rg p\xE5 "+e[t.id][0].toLowerCase(),Bs(zl,t.col??e[t.id][1],n=>Kt(s=>s.acc[Xi].col=n))))))}else if(on==="hair")i.push(B("div.fix",null,nn("H\xE5rf\xE4rg",Bs(XS,qe.hairc,e=>Kt(t=>t.hairc=e)))),B("div.scroll",null,B("div.grid",null,Object.entries(up).map(([e,t])=>_p(Iu("a",Tp.indexOf("hair:"+e)),t,qe.hair===e,()=>{hn("wear"),Kt(n=>n.hair=e)})))));else if(on==="make"){let e=["#b0122a","#d4213d","#e0508a","#f07ba8","#c94f63","#b5656a","#d98c7c","#8a1f3a","#5a1026","#5b2a63","#17161a","#f27a2a"],t=(n,s)=>B("button.none",{"aria-pressed":String(n),onclick:s},"Inget");i.push(B("div.scroll.pad",null,nn("L\xE4ppstift",t(!qe.lipA,()=>Kt(n=>n.lipA=0)),Bs(e,qe.lipA?qe.lips:null,n=>Kt(s=>{s.lips=n,s.lipA=Math.max(.7,s.lipA)}))),nn("\xD6gonskugga",t(!qe.lid,()=>Kt(n=>n.lid=null)),Bs(["#8a4b9c","#b7a2dc","#e0508a","#d9a28c","#b5602f","#d8a93a","#f2e3b8","#3f8f5a","#26a7a5","#2e6fd0","#8c8f98","#17161a"],qe.lid,n=>Kt(s=>s.lid=n))),nn("Eyeliner",qi({0:"Ingen",.5:"Mjuk",.95:"Skarp"},qe.liner,n=>Kt(s=>s.liner=+n))),nn("Sotad blick",qi({0:"Nej",.45:"Lite",.9:"Mycket"},qe.smoky,n=>Kt(s=>s.smoky=+n))),nn("Rouge",t(!qe.blushA,()=>Kt(n=>n.blushA=0)),Bs(["#e2726a","#e0508a","#f27a5a","#b8505a","#c98b5a","#a04070"],qe.blushA?qe.blush:null,n=>Kt(s=>{s.blush=n,s.blushA=Math.max(.42,s.blushA)}))),nn("\xD6gonfransar",qi({0:"Naturliga",1:"L\xE4tta",2:"Fylliga",3:"Dramatiska"},qe.lash,n=>Kt(s=>s.lash=+n))),nn("\xD6gonbryn",qi({0:"Fylliga",1:"Smala",2:"Raka",3:"V\xE4lvda",4:"L\xE4tta",5:"Buskiga"},qe.brow,n=>Kt(s=>s.brow=+n))),nn("Fr\xE4knar",qi({0:"Inga",.5:"N\xE5gra",1:"M\xE5nga"},qe.freckles,n=>Kt(s=>s.freckles=+n))),nn("Nagellack",Bs(zl,qe.nail,n=>Kt(s=>s.nail=n)))))}else i.push(B("div.scroll.pad",null,nn("Modell",qi({f:"Tjej",m:"Kille"},qe.g,e=>Kt(t=>{t.g!==e&&(t.g=e,t.w={},t.acc={},e==="m"?Object.assign(t,{hair:"kort2",brow:2,lash:0,lipA:0,lid:null,liner:0,blushA:0}):Object.assign(t,{hair:"silke",brow:0,lash:1,lipA:.55,blushA:.3}))}))),nn("Ansikte",qi({"":"Ett",a:"Tv\xE5",b:"Tre",c:"Fyra",d:"Fem"},qe.face,e=>Kt(t=>t.face=e))),nn("Hudton",B("div.sw.big",null,Au.map((e,t)=>B("button",{style:`--c:${["#f3d6c6","#e6bfa5","#d6a47e","#b07c55","#875637","#5b3825"][t]}`,"aria-label":"Hudton "+(t+1),"aria-pressed":String(qe.skin===e),onclick:()=>Kt(n=>n.skin=e)})))),nn("\xD6gonf\xE4rg",B("div.eyes",null,Eu.map(e=>B("button",{style:`background-image:url(assets/oga_${e}.webp)`,"aria-label":"\xD6gonf\xE4rg","aria-pressed":String(qe.eye===e),onclick:()=>Kt(t=>t.eye=e)}))))));return i}var tw=i=>{let e=parseInt(i.slice(1),16);return(e>>16)*.3+(e>>8&255)*.59+(e&255)*.11>130?"#c1122b":"#ffffff"},ji=(i,e,t,n="")=>B("button.tool"+n,{"aria-label":e,title:e,onclick:t},Vl(i)),co=()=>ji(Cu()?"on":"off","Ljud",()=>{Hg(!Cu()),Cu()&&Te?.phase==="show"&&lo(!0),Gn()}),Yg=()=>B("div.tools",null,ji("undo","\xC5ngra",()=>{Yr.length&&(qe=Yr.pop(),cb(),Cp(),Hl(),ql())}),ji("dice","\xD6verraska mig",()=>{hn("wear");let i=Te?.theme!=null?ai[Te.theme]:ai[Math.random()*ai.length|0];Kt(e=>{let t=gp(i,Pt.plagg,.85,e.g);e.w=t.w,e.acc=t.acc})}),ji("del","Ta av allt",()=>Kt(i=>{i.w={},i.acc={}})),B("span.sep"),ji("body","Helfigur",()=>{dt.zoom="full"}),ji("face","Ansikte",()=>{dt.zoom="face",dt.yaw=0})),Jg=()=>B("div.timer",null,B("span#sec"),B("i",null,B("b#tick")));async function Zg(){let i=location.origin+"/?visning="+Te.code;try{navigator.share&&matchMedia("(pointer:coarse)").matches?await navigator.share({title:"Dress me up",text:"Kom och t\xE4vla i mode med mig!",url:i}):(await navigator.clipboard.writeText(i),Hn("L\xE4nken \xE4r kopierad. Skicka den till kompisarna!",3500))}catch{Hn(i,8e3)}}async function vp(){hn("flash");let i=await dt.photo(),e=B("a",{download:"dress-me-up.jpg",href:URL.createObjectURL(i)});e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)}function Lu(){$n({t:"leave"}),Pp(),Te=null,Wi="home",lo(!1),dt.setMode("studio"),Gn()}var $g=()=>{Xr.replaceChildren(B("div.card",null,B("h2",null,"L\xE4mna visningen?"),B("p",null,"Du missar resten av rundan."),B("div.bt",null,B("button.btn.sec",{onclick:()=>Xr.close()},"Stanna kvar"),B("button.btn",{onclick:()=>{Xr.close(),Lu()}},"L\xE4mna")))),Xr.showModal()},Qg={90:"1,5 min",150:"2,5 min",240:"4 min",360:"6 min"},Pu=i=>()=>{let e=Kr.querySelector("input[name=namn]");if(e&&(Jr.name=e.value.trim().slice(0,16)),!Jr.name){Hn("Skriv ditt namn f\xF6rst"),e?.focus();return}Zr("namn",Jr.name),i()},eb=(i,e,t,n)=>B("div.step",null,B("button",{"aria-label":"F\xE4rre",onclick:()=>i>e&&n(i-1)},"\u2212"),B("b",null,i+" modeller"),B("button",{"aria-label":"Fler",onclick:()=>i<t&&n(i+1)},"+")),tb=(i="home")=>B("button.link",{onclick:()=>{Wi=i,Gn()}},"Tillbaka"),nb=()=>{let i=Gl(),e=ds[i+1];return B("div.rank",null,B("div",null,B("b",null,ds[i][0]),B("span",{html:Rp()+po})),B("i",null,B("b",{style:`width:${e?Math.round((po-ds[i][1])/(e[1]-ds[i][1])*100):100}%`})),B("small",null,e?`${e[1]-po} stj\xE4rnor kvar till ${e[0].toLowerCase()}`:"Du har n\xE5tt toppen"))};function Gn(){let i=Te?.phase;document.body.dataset.v=i??Wi,ub.hidden=!Te||Te.solo,Te||(jr.replaceChildren(),db(!1)),wn=null;let e;if(!Te)dt.setMode("studio"),dt.zoom="full",dt.spin=Wi!=="closet",Wi==="closet"?(wn=B("div.panel"),e=[B("div.top",null,B("div.ti",null,B("h2",null,"Provrummet"),B("p",null,"Prova allt i lugn och ro")),B("div.r",null,co(),ji("cam","Spara bild",vp),B("button.btn.sm",{onclick:()=>{Wi="home",Gn()}},"Klar"))),wn,Yg()]):mo?e=[ho(B("h1",null,"Dress me up"),B("p",null,`Du \xE4r bjuden till visning ${mo}.`),ib(),B("button.btn",{onclick:Pu(()=>sb(mo))},"G\xE5 in"),B("button.link",{onclick:()=>{Pp(),Gn()}},"Till startmenyn"))]:Wi==="solo"?e=[ho(B("h2",null,"Mot datorn"),eb(Bl.size,3,8,t=>{Bl.size=t,Zr("antal",t),Gn()}),nn("Tid att kl\xE4 p\xE5 sig",qi(Qg,Bl.time,t=>{Bl.time=+t,Zr("tid",t),Gn()})),B("button.btn",{onclick:()=>Wl({t:"create",solo:!0,...Bl}).then(()=>yp=!0).catch(()=>{})},"Starta visningen"),tb())]:Wi==="code"?e=[ho(B("h2",null,"G\xE5 med"),B("label",null,"Visningens kod",B("input",{type:"text",name:"kod",maxlength:5,autocapitalize:"characters",autocomplete:"off",placeholder:"T.ex. K7M2P"})),B("button.btn",{onclick:()=>{let t=Kr.querySelector("input[name=kod]").value.trim().toUpperCase();t.length===5?sb(t):Hn("Koden \xE4r fem tecken")}},"G\xE5 med"),tb())]:e=[ho(B("h1",null,"Dress me up"),B("p.lead",null,"F\xE5 ett tema, kl\xE4 din modell och \xE4g catwalken."),ib(),B("button.btn",{onclick:Pu(()=>Wl({t:"create",size:6,time:150}).catch(()=>{}))},"Spela med kompisar"),B("button.btn.sec",{onclick:Pu(()=>{Wi="solo",Gn()})},"Spela mot datorn"),B("div.two",null,B("button.btn.gh",{onclick:Pu(()=>{Wi="code",Gn()})},"Ange kod"),B("button.btn.gh",{onclick:()=>{Wi="closet",on="body",Gn()}},"Provrummet")),nb()),B("div.corner",null,co())];else if(i==="lobby"){let t=Te.host===fi?.pid;if(dt.setMode("studio"),dt.zoom="full",dt.spin=!0,Te.solo&&t&&yp){yp=!1,$n({t:"start"});return}e=[ho(B("h2",null,"Din visning"),B("div.code",null,B("span",null,"Kod"),B("b",null,Te.code)),B("button.btn.sec",{onclick:Zg},Vl("share"),"Bjud in kompisar"),B("ul.ppl",null,Te.seats.map(n=>B("li",null,n.name,B("em",null,n.pid===Te.host?"V\xE4rd":n.on?"":"Tappat kontakten"))),Te.size>Te.seats.length&&B("li.mt",null,`${Te.size-Te.seats.length} ${Te.size-Te.seats.length===1?"plats":"platser"} fylls av datorn`)),t?[eb(Te.size,Math.max(3,Te.seats.length),8,n=>$n({t:"config",size:n})),nn("Tid att kl\xE4 p\xE5 sig",qi(Qg,Te.time,n=>$n({t:"config",time:+n}))),B("button.btn",{onclick:()=>$n({t:"start"})},"Starta visningen")]:B("p",null,"V\xE4ntar p\xE5 att v\xE4rden startar \u2026"),B("button.link",{onclick:Lu},"L\xE4mna")),B("div.corner",null,co())]}else if(Te.me<0)e=[ho(B("h2",null,"Visningen p\xE5g\xE5r"),B("p",null,"Du f\xE5r en plats i n\xE4sta runda. Titta p\xE5 s\xE5 l\xE4nge!"),B("button.link",{onclick:Lu},"L\xE4mna"))];else if(i==="theme")e=[B("div.themes",null,B("h2",null,"R\xF6sta fram temat"),B("div.tl",null,Te.opts.map((t,n)=>B("button",{style:`--a:${ai[t].c[0]};--b:${ai[t].c[1]}`,onclick:()=>{Ap=n,hn("tap"),$n({t:"theme",i:n}),Du()}},B("span.pal",null,ai[t].c.slice(0,4).map(s=>B("i",{style:"background:"+s}))),B("b",null,ai[t].n),B("small",null,ai[t].d),B("em")))),Jg())];else if(i==="dress"){wn=B("div.panel");let t=ai[Te.theme];e=[B("div.top",null,B("div.ti",null,B("h2",null,t.n),B("p",null,t.d)),B("div.r",null,Jg(),co(),!Te.solo&&ji("share","Bjud in",Zg),ji("out","L\xE4mna",$g),B("button.btn.sm#rdy",{onclick:()=>{ar=!ar,hn(ar?"theme":"tap"),$n({t:"ready",v:ar,look:qe}),Du()}}))),wn,Yg()]}else if(i==="show")e=[B("div.show",null,B("div.who#who"),B("div.act#act")),B("div.corner",null,co(),ji("cam","Spara bild",vp),ji("out","L\xE4mna",$g))];else if(i==="podium"){let t=Te.seats.filter(r=>r.place).sort((r,a)=>r.place-a.place),n=Te.host===fi?.pid,s=Te.seats[Te.me];e=[B("div.res",null,B("h2",null,s?.place===1?"Du vann!":`${t[0]?.name} vann!`),s?.got&&B("p",null,`Du fick ${s.got} stj\xE4rnor`),B("ol",null,t.map(r=>B("li"+(r.pid===fi?.pid?".me":""),null,B("span.pl",null,r.place),B("b",null,r.name),B("span.av",{html:Rp()+r.avg.toFixed(1).replace(".",",")}),B("em",null,"+"+r.got)))),n?B("button.btn",{onclick:()=>$n({t:"start"})},"Nytt tema"):B("p",null,"V\xE4rden startar n\xE4sta runda"),B("div.two",null,B("button.btn.gh",{onclick:vp},Vl("cam"),"Spara bild"),B("button.btn.gh",{onclick:Lu},"Avsluta")),nb()),B("div.corner",null,co())]}Kr.replaceChildren(...(e??[]).filter(Boolean)),wn&&ql(),Du(),Xl()}var Ap=null,yp=!1,ho=(...i)=>B("div.menu",null,...i),ib=()=>B("label",null,"Ditt namn",B("input",{type:"text",name:"namn",maxlength:16,value:Jr.name,placeholder:"Skriv ditt namn",autocomplete:"nickname",oninput:i=>Jr.name=i.target.value})),sb=i=>Wl({t:"join",code:i,token:ku()[i]}).catch(()=>{});function Du(){if(Te){if(Te.phase==="lobby")return Ep();if(Te.phase==="theme"?Kr.querySelectorAll(".tl button").forEach((i,e)=>{i.setAttribute("aria-pressed",String(Ap===e));let t=Te.tv?.[e]??0;i.querySelector("em").textContent=t?t+(t===1?" r\xF6st":" r\xF6ster"):""}):Ap=null,Te.phase==="dress"){let i=Vn("#rdy");if(i){let e=Te.seats.filter(n=>!n.bot),t=e.filter(n=>n.ready).length;i.textContent=ar?e.length>1?`V\xE4ntar (${t} av ${e.length})`:"V\xE4ntar \u2026":"Jag \xE4r klar",i.classList.toggle("sec",ar)}}Te.phase==="show"&&Uu()}}var Ep=()=>{Ep.k!==JSON.stringify([Te.seats.map(i=>[i.name,i.on]),Te.size,Te.time,Te.host])&&(Ep.k=JSON.stringify([Te.seats.map(i=>[i.name,i.on]),Te.size,Te.time,Te.host]),Gn())};function Uu(){if(Te?.phase!=="show")return;let i=Te.order[Te.at],e=Te.seats[i],t=Vn("#who"),n=Vn("#act");if(!t||!e)return;let s=i===Te.me;t.replaceChildren(B("small",null,`${Te.at+1} av ${Te.order.length}`),B("b",null,s?"Din tur!":e.name));let r=Te.at+"|"+fo+"|"+Fu;n.dataset.k!==r&&(n.dataset.k=r,n.replaceChildren(s?B("div.poses",null,B("p",null,"V\xE4lj poser l\xE4ngst fram p\xE5 catwalken"),B("div",null,Object.entries(ro).map(([a,[o]])=>B("button",{"aria-pressed":String(Fu===a),onclick:()=>$n({t:"pose",pose:a})},o)))):B("div.vote",null,B("p",null,fo?"Din r\xF6st \xE4r lagd. Du kan \xE4ndra dig.":`Hur v\xE4l passar stilen temat ${ai[Te.theme].n}?`),B("div.st",null,[1,2,3,4,5].map(a=>B("button",{"aria-label":a+" stj\xE4rnor",class:a<=fo?"on":"",html:Rp(),onclick:()=>$n({t:"vote",n:a})}))),Te.solo&&fo?B("button.link",{onclick:()=>$n({t:"skip"})},"N\xE4sta modell"):null)),Xl())}function Xl(){if(!dt)return;let i=innerWidth,e=innerHeight,t=o=>o?.getBoundingClientRect(),n={l:0,r:0,t:0,b:0},s=t(wn?.isConnected?wn:null),r=t(Kr.querySelector(".menu,.res")),a=i>860&&i>e*1.05;if(s)s.width<i*.8?n.r=i-s.left:n.b=e-s.top,n.t=(t(Kr.querySelector(".top"))?.bottom??0)*(n.r?.8:1);else if(r)r.width<i*.7?n.l=r.right:n.b=e-r.top;else if(Te?.phase==="show")n.b=Math.min(e*.3,e-(t(Vn("#act"))?.top??e))*.85;else if(Te?.phase==="theme"){let o=t(Kr.querySelector(".themes"));n.b=Math.max(0,e-o.top)*.9}dt.inset=n}var ub=Vn("#chat"),jr=B("div.log",{role:"log"}),Mp=B("input",{type:"text",maxlength:120,placeholder:"Skriv n\xE5got \u2026",autocomplete:"off","aria-label":"Meddelande"}),Ou=B("div.cp",{hidden:!0},jr,B("div.qk",null,["S\xE5 snyggt!","Vilka skor!","\xC4lskar f\xE4rgerna","Wow!","En g\xE5ng till?"].map(i=>B("button",{onclick:()=>rb(i)},i))),B("form",{onsubmit:i=>{i.preventDefault(),rb(Mp.value),Mp.value=""}},Mp,B("button.btn.sm",{type:"submit"},"Skicka"))),Ip=B("button.tool.cb",{"aria-label":"Chatt",onclick:()=>db(Ou.hidden)},Vl("chat"));ub.append(Ou,Ip);var rb=i=>{i=i.trim(),i&&$n({t:"say",text:i})};function db(i){Ou.hidden=!i,i&&(Ip.classList.remove("new"),jr.scrollTop=1e6)}function nw(i){for(jr.append(B("p",null,B("b",null,i.pid===fi?.pid?"Du":i.name)," "+i.text));jr.children.length>60;)jr.firstChild.remove();jr.scrollTop=1e6,Ou.hidden&&i.pid!==fi?.pid&&(Ip.classList.add("new"),Hn(`${i.name}: ${i.text}`,3200),hn("msg"))}var ab=-1;function fb(i){if(requestAnimationFrame(fb),document.hidden)return;dt.render(i);let e=Vn("#sec");if(e&&wp){let t=Math.max(0,wp-i),n=Math.ceil(t/1e3);n!==ab&&(ab=n,e.textContent=n>59?`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`:n,n<=10&&n>0&&Te?.phase==="dress"&&hn("tick"),e.parentElement.classList.toggle("hot",n<=15)),Vn("#tick").style.width=Math.min(100,t/lb*100)+"%"}}addEventListener("resize",()=>{dt?.size(),Xl(),Te?.phase==="show"&&Uu()});(async()=>{let i=Vn("#load .bar i"),e=r=>i.style.width=Math.round(r*100)+"%";try{dt=new Su(Vn("#c"))}catch(r){throw Vn("#load p").textContent="Webbl\xE4saren kan inte visa 3D. Prova Chrome, Edge eller Safari med grafikacceleration p\xE5slagen.",Vn("#load .bar").hidden=!0,r}location.hostname==="localhost"&&(window.__s=dt,window.__acc=zr,window.__g={get S(){return Te},get look(){return qe},set:r=>Kt(r),lib:Pt,THEMES:ai,botLook:gp}),await Promise.all([Fg(r=>e(r*.7)),document.fonts.load("600 40px Bodoni"),document.fonts.load("500 20px Outfit")]),qe={...zS,...ob("modell",{}),w:{},acc:{}},qe=oo(qe,Pt.plagg);let t=r=>({i:Pt.byName[r]}),n=Nu(qe);qe.g==="f"?(qe.w=[{dress:t("Rosenbalen"),shoes:t("Guldpumps")},{dress:t("R\xF6da mattan"),shoes:t("R\xF6da pumps")},{dress:t("Blomster\xE4ng"),shoes:t("Ballerinaskor")},{dress:t("Hovdansen"),shoes:t("Guldpumps")}][Math.random()*4|0],qe.acc={ears:{id:"droppar"}}):qe.w={top:t("Vit skjorta"),jacket:t("Kavaj"),pants:t("Kostymbyxor"),shoes:t("Loafers")},e(.8),await dt.me.setLook(Nu(qe)),e(.95),dt.screen("Dress me up"),Gn(),Xl(),dt.r.compile(dt.st,dt.cam),requestAnimationFrame(fb),setTimeout(()=>Vn("#load").classList.add("off"),250),dt.audience().catch(console.error);let s=null;try{s=sessionStorage.getItem("dmu.rum")}catch{}s&&ku()[s]&&(!mo||mo===s)&&Wl({t:"join",code:s,token:ku()[s]},!0).catch(()=>{})})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
