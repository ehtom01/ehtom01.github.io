(()=>{var Bu=0,Fc=1,Ou=2;var Zi=1,zu=2,nr=3,qn=0,hi=1,we=2,An=0,Yn=1,ro=2,Uc=3,Bc=4,ds=5;var ps=100,ku=101,Hu=102,Gu=103,Vu=104,Wu=200,oo=201,Xu=202,qu=203,ao=204,Zn=205,Yu=206,Zu=207,Ku=208,$u=209,Ju=210,ju=211,Qu=212,tf=213,ef=214,ca=0,ha=1,ua=2,Bs=3,fa=4,da=5,Os=6,pa=7,Wa=0,nf=1,sf=2,Si=0,Oc=1,zc=2,kc=3,Hc=4,Gc=5,Vc=6,Wc=7;var Xc=300,Rn=301,Kn=302,lo=303,co=304,kn=1e3,nn=1001,zs=1002,ke=1003,Xa=1004;var qc=1005;var Qe=1006,rf=1007;var Cn=1008;var wi=1009,Yc=1010,Zc=1011,sr=1012,qa=1013,Ki=1014,Li=1015,Xe=1016,Ya=1017,Za=1018,ms=1020,Kc=35902,$c=35899,Jc=1021,jc=1022,Mi=1023,rn=1026,hn=1027,Ka=1028,$a=1029,$n=1030,Ja=1031;var ja=1033,ho=33776,uo=33777,fo=33778,po=33779,Qa=35840,tl=35841,el=35842,il=35843,nl=36196,sl=37492,rl=37496,ol=37488,al=37489,mo=37490,ll=37491,cl=37808,hl=37809,ul=37810,fl=37811,dl=37812,pl=37813,ml=37814,gl=37815,vl=37816,xl=37817,_l=37818,yl=37819,Ml=37820,bl=37821,Sl=36492,wl=36494,El=36495,Tl=36283,Al=36284,go=36285,Rl=36286;var Pr=2300,ma=2301,oa=2302,Sc=2303,wc=2400,Ec=2401,Tc=2402;var of=3200;var vo=0,af=1,$i="",Oe="srgb",Ir="srgb-linear",Lr="linear",Te="srgb";var aa=7680,Qc=7681;var th=517;var lf=519,cf=512,hf=513,uf=514,eh=515,ff=516,df=517,ih=518,nh=519,pf=35044,Pn=35048;var sh="300 es",Ui=2e3,ks=2001;function Pd(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Id={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Id.Float16Array=Float16Array);function Ld(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Hs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function mf(){let r=Hs("canvas");return r.style.display="block",r}var Kh={},Gs=null;function rh(...r){let t="THREE."+r.shift();Gs?Gs("log",t,...r):console.log(t,...r)}function gf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Xt(...r){r=gf(r);let t="THREE."+r.shift();if(Gs)Gs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Zt(...r){r=gf(r);let t="THREE."+r.shift();if(Gs)Gs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function sn(...r){let t=r.join(" ");t in Kh||(Kh[t]=!0,Xt(...r))}function vf(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var xf={[ca]:ca,[ua]:Os,[fa]:fa,[Bs]:da,[ha]:ha,[Os]:ua,[pa]:pa,[da]:Bs},on=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,Tr=Math.PI/180,Vs=180/Math.PI;function gs(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[r&255]+di[r>>8&255]+di[r>>16&255]+di[r>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function le(r,t,e){return Math.max(t,Math.min(e,r))}function oh(r,t){return(r%t+t)%t}function Dd(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function Nd(r,t,e){return r!==t?(e-r)/(t-r):0}function Ar(r,t,e){return(1-e)*r+e*t}function Fd(r,t,e,i){return Ar(r,t,1-Math.exp(-e*i))}function Ud(r,t=1){return t-Math.abs(oh(r,t*2)-t)}function Bd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Od(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function zd(r,t){return r+Math.floor(Math.random()*(t-r+1))}function kd(r,t){return r+Math.random()*(t-r)}function Hd(r){return r*(.5-Math.random())}function Gd(r){r!==void 0&&($h=r);let t=$h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vd(r){return r*Tr}function Wd(r){return r*Vs}function Xd(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function qd(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function xo(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Yd(r,t,e,i,n){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),u=o((t+i)/2),f=s((t-i)/2),h=o((t-i)/2),d=s((i-t)/2),p=o((i-t)/2);switch(n){case"XYX":r.set(a*u,l*f,l*h,a*c);break;case"YZY":r.set(l*h,a*u,l*f,a*c);break;case"ZXZ":r.set(l*f,l*h,a*u,a*c);break;case"XZX":r.set(a*u,l*p,l*d,a*c);break;case"YXY":r.set(l*d,a*u,l*p,a*c);break;case"ZYZ":r.set(l*p,l*d,a*u,a*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ah(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function yf(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var vs={DEG2RAD:Tr,RAD2DEG:Vs,generateUUID:gs,clamp:le,euclideanModulo:oh,mapLinear:Dd,inverseLerp:Nd,lerp:Ar,damp:Fd,pingpong:Ud,smoothstep:Bd,smootherstep:Od,randInt:zd,randFloat:kd,randFloatSpread:Hd,seededRandom:Gd,degToRad:Vd,radToDeg:Wd,isPowerOfTwo:Xd,ceilPowerOfTwo:qd,floorPowerOfTwo:xo,setQuaternionFromProperEuler:Yd,normalize:yf,denormalize:_f},dh=class dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dh.prototype.isVector2=!0;var nt=dh,Je=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],u=i[n+2],f=i[n+3],h=s[o+0],d=s[o+1],p=s[o+2],x=s[o+3];if(f!==x||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let w=Math.acos(m),b=Math.sin(w);g=Math.sin(g*w)/b,a=Math.sin(a*w)/b,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+x*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+x*a;let w=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=w,c*=w,u*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],u=i[n+3],f=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return t[e]=a*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-a*d,t[e+2]=c*p+u*d+a*h-l*f,t[e+3]=u*p-a*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(n/2),f=a(s/2),h=l(i/2),d=l(n/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-n)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-n)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+n*c-s*l,this._y=n*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-n*a,this._w=o*u-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ph=class ph{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),u=2*(a*e-s*n),f=2*(s*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=n+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ph.prototype.isVector3=!0;var B=ph,Jl=new B,Jh=new Je,mh=class mh{constructor(t,e,i,n,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=n,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],x=n[0],m=n[3],g=n[6],w=n[1],b=n[4],M=n[7],E=n[2],_=n[5],v=n[8];return s[0]=o*x+a*w+l*E,s[3]=o*m+a*b+l*_,s[6]=o*g+a*M+l*v,s[1]=c*x+u*w+f*E,s[4]=c*m+u*b+f*_,s[7]=c*g+u*M+f*v,s[2]=h*x+d*w+p*E,s[5]=h*m+d*b+p*_,s[8]=h*g+d*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*s*u+i*a*l+n*s*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,p=e*f+i*h+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(n*c-u*i)*x,t[2]=(a*i-n*o)*x,t[3]=h*x,t[4]=(u*e-n*l)*x,t[5]=(n*s-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(t,e)),this}rotate(t){return sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-t)),this}translate(t,e){return sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mh.prototype.isMatrix3=!0;var ee=mh,jl=new ee,jh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){let r={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Te&&(n.r=yn(n.r),n.g=yn(n.g),n.b=yn(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(n.r=Us(n.r),n.g=Us(n.g),n.b=Us(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$i?Lr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Ir]:{primaries:t,whitePoint:i,transfer:Lr,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),r}var _e=Zd();function yn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Us(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ms,ga=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ms===void 0&&(Ms=Hs("canvas")),Ms.width=t.width,Ms.height=t.height;let n=Ms.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ms}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=yn(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yn(e[i]/255)*255):e[i]=yn(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kd=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(Ql(n[o].image)):s.push(Ql(n[o]))}else s=Ql(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Ql(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ga.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var $d=0,tc=new B,mi=class r extends on{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=nn,n=nn,s=Qe,o=Cn,a=Mi,l=wi,c=r.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=gs(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kn:t.x=t.x-Math.floor(t.x);break;case nn:t.x=t.x<0?0:1;break;case zs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kn:t.y=t.y-Math.floor(t.y);break;case nn:t.y=t.y<0?0:1;break;case zs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=Xc;mi.DEFAULT_ANISOTROPY=1;var gh=class gh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(d+1)/2,E=(g+1)/2,_=(u+h)/4,v=(f+x)/4,y=(p+m)/4;return b>M&&b>E?b<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(b),n=_/i,s=v/i):M>E?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=_/n,s=y/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=v/s,n=y/s),this.set(i,n,s,e),this}let w=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(f-x)/w,this.z=(h-u)/w,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gh.prototype.isVector4=!0;var Ae=gh,va=class extends on{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new mi({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends va{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Dr=class extends mi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ke,this.minFilter=ke,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends mi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ke,this.minFilter=ke,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Va=class Va{constructor(t,e,i,n,s,o,a,l,c,u,f,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,u,f,h,d,p,x,m)}set(t,e,i,n,s,o,a,l,c,u,f,h,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Va().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/bs.setFromMatrixColumn(t,0).length(),s=1/bs.setFromMatrixColumn(t,1).length(),o=1/bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let h=o*u,d=o*f,p=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h-x*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,d=o*f,p=a*u,x=a*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-h*f,e[8]=p*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-x*f}else if(t.order==="XZY"){let h=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=o*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jd,t,jd)}lookAt(t,e,i){let n=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),Un.crossVectors(i,Ai),Un.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),Un.crossVectors(i,Ai)),Un.normalize(),Ro.crossVectors(Ai,Un),n[0]=Un.x,n[4]=Ro.x,n[8]=Ai.x,n[1]=Un.y,n[5]=Ro.y,n[9]=Ai.y,n[2]=Un.z,n[6]=Ro.z,n[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],w=i[3],b=i[7],M=i[11],E=i[15],_=n[0],v=n[4],y=n[8],T=n[12],S=n[1],A=n[5],C=n[9],R=n[13],L=n[2],D=n[6],N=n[10],F=n[14],H=n[3],k=n[7],q=n[11],et=n[15];return s[0]=o*_+a*S+l*L+c*H,s[4]=o*v+a*A+l*D+c*k,s[8]=o*y+a*C+l*N+c*q,s[12]=o*T+a*R+l*F+c*et,s[1]=u*_+f*S+h*L+d*H,s[5]=u*v+f*A+h*D+d*k,s[9]=u*y+f*C+h*N+d*q,s[13]=u*T+f*R+h*F+d*et,s[2]=p*_+x*S+m*L+g*H,s[6]=p*v+x*A+m*D+g*k,s[10]=p*y+x*C+m*N+g*q,s[14]=p*T+x*R+m*F+g*et,s[3]=w*_+b*S+M*L+E*H,s[7]=w*v+b*A+M*D+E*k,s[11]=w*y+b*C+M*N+E*q,s[15]=w*T+b*R+M*F+E*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],w=l*d-c*h,b=a*d-c*f,M=a*h-l*f,E=o*d-c*u,_=o*h-l*u,v=o*f-a*u;return e*(x*w-m*b+g*M)-i*(p*w-m*E+g*_)+n*(p*b-x*E+g*v)-s*(p*M-x*_+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(s*u-a*l)+n*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],w=e*a-i*o,b=e*l-n*o,M=e*c-s*o,E=i*l-n*a,_=i*c-s*a,v=n*c-s*l,y=u*x-f*p,T=u*m-h*p,S=u*g-d*p,A=f*m-h*x,C=f*g-d*x,R=h*g-d*m,L=w*R-b*C+M*A+E*S-_*T+v*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return t[0]=(a*R-l*C+c*A)*D,t[1]=(n*C-i*R-s*A)*D,t[2]=(x*v-m*_+g*E)*D,t[3]=(h*_-f*v-d*E)*D,t[4]=(l*S-o*R-c*T)*D,t[5]=(e*R-n*S+s*T)*D,t[6]=(m*M-p*v-g*b)*D,t[7]=(u*v-h*M+d*b)*D,t[8]=(o*C-a*S+c*y)*D,t[9]=(i*S-e*C-s*y)*D,t[10]=(p*_-x*M+g*w)*D,t[11]=(f*M-u*_-d*w)*D,t[12]=(a*T-o*A-l*y)*D,t[13]=(e*A-i*T+n*y)*D,t[14]=(x*b-p*E-m*w)*D,t[15]=(u*E-f*b+h*w)*D,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,u*a+i,u*l-n*o,0,c*l-n*a,u*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,p=s*f,x=o*u,m=o*f,g=a*f,w=l*c,b=l*u,M=l*f,E=i.x,_=i.y,v=i.z;return n[0]=(1-(x+g))*E,n[1]=(d+M)*E,n[2]=(p-b)*E,n[3]=0,n[4]=(d-M)*_,n[5]=(1-(h+g))*_,n[6]=(m+w)*_,n[7]=0,n[8]=(p+b)*v,n[9]=(m-w)*v,n[10]=(1-(h+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=bs.set(n[0],n[1],n[2]).length(),a=bs.set(n[4],n[5],n[6]).length(),l=bs.set(n[8],n[9],n[10]).length();s<0&&(o=-o),Hi.copy(this);let c=1/o,u=1/a,f=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=u,Hi.elements[5]*=u,Hi.elements[6]*=u,Hi.elements[8]*=f,Hi.elements[9]*=f,Hi.elements[10]*=f,e.setFromRotationMatrix(Hi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,s,o,a=Ui,l=!1){let c=this.elements,u=2*s/(e-t),f=2*s/(i-n),h=(e+t)/(e-t),d=(i+n)/(i-n),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===Ui)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ks)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=Ui,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-n),h=-(e+t)/(e-t),d=-(i+n)/(i-n),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===Ui)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===ks)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Va.prototype.isMatrix4=!0;var Jt=Va,bs=new B,Hi=new Jt,Jd=new B(0,0,0),jd=new B(1,1,1),Un=new B,Ro=new B,Ai=new B,tu=new Jt,eu=new Je,li=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],u=n[9],f=n[2],h=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qd=0,iu=new B,Ss=new Je,pn=new Jt,Co=new B,xr=new B,tp=new B,ep=new Je,nu=new B(1,0,0),su=new B(0,1,0),ru=new B(0,0,1),ou={type:"added"},ip={type:"removed"},ws={type:"childadded",child:null},ec={type:"childremoved",child:null},ic=!0,nc=!0,gi=class r extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new B,e=new li,i=new Je,n=new B(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Jt},normalMatrix:{value:new ee}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=nc,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Co.copy(t):Co.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(xr,Co,this.up):pn.lookAt(Co,xr,this.up),this.quaternion.setFromRotationMatrix(pn),n&&(pn.extractRotation(n.matrixWorld),Ss.setFromRotationMatrix(pn),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),ws.child=t,this.dispatchEvent(ws),ws.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc=t}};gi.DEFAULT_UP=new B(0,1,0);var Ne=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},np={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(np)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},es={h:0,s:0,l:0};function sc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var $=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=_e.workingColorSpace){if(t=oh(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=sc(o,s,t+1/3),this.g=sc(o,s,t),this.b=sc(o,s,t-1/3)}return _e.colorSpaceToWorking(this,n),this}setStyle(t,e=Oe){function i(s){s!==void 0&&parseFloat(s)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=Mf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return _e.workingToColorSpace(pi.copy(this),t),Math.round(le(pi.r*255,0,255))*65536+Math.round(le(pi.g*255,0,255))*256+Math.round(le(pi.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(pi.copy(this),e);let i=pi.r,n=pi.g,s=pi.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(n-s)/f+(n<s?6:0);break;case n:l=(s-i)/f+2;break;case s:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(pi.copy(this),e),t.r=pi.r,t.g=pi.g,t.b=pi.b,t}getStyle(t=Oe){_e.workingToColorSpace(pi.copy(this),t);let e=pi.r,i=pi.g,n=pi.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(es),Gi.s===0&&(Gi.h=es.h),es.s===0&&(es.h=Gi.h);let i=Ar(Gi.h,es.h,e),n=Ar(Gi.s,es.s,e),s=Ar(Gi.l,es.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new $;$.NAMES=Mf;var Fr=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new $(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mn=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new B,mn=new B,rc=new B,gn=new B,Es=new B,Ts=new B,au=new B,oc=new B,ac=new B,lc=new B,cc=new Ae,hc=new Ae,uc=new Ae,Ur=class r{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Vi.subVectors(t,e),n.cross(Vi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Vi.subVectors(n,e),mn.subVectors(i,e),rc.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(mn),l=Vi.dot(rc),c=mn.dot(mn),u=mn.dot(rc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gn.x),l.addScaledVector(o,gn.y),l.addScaledVector(a,gn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,i),uc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(cc,s.x),o.addScaledVector(hc,s.y),o.addScaledVector(uc,s.z),o}static isFrontFacing(t,e,i,n){return Vi.subVectors(i,e),mn.subVectors(t,e),Vi.cross(mn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Vi.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;Es.subVectors(n,i),Ts.subVectors(s,i),oc.subVectors(t,i);let l=Es.dot(oc),c=Ts.dot(oc);if(l<=0&&c<=0)return e.copy(i);ac.subVectors(t,n);let u=Es.dot(ac),f=Ts.dot(ac);if(u>=0&&f<=u)return e.copy(n);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(Es,o);lc.subVectors(t,s);let d=Es.dot(lc),p=Ts.dot(lc);if(p>=0&&d<=p)return e.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Ts,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return au.subVectors(s,n),a=(f-u)/(f-u+(d-p)),e.copy(n).addScaledVector(au,a);let g=1/(m+x+h);return o=x*g,a=h*g,e.copy(i).addScaledVector(Es,o).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},an=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wi):Wi.fromBufferAttribute(s,o),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_r),Io.subVectors(this.max,_r),As.subVectors(t.a,_r),Rs.subVectors(t.b,_r),Cs.subVectors(t.c,_r),!fc(sp,As,Rs,Cs,Io)))return!1;Bn.subVectors(Rs,As),On.subVectors(Cs,Rs),is.subVectors(As,Cs);let e=[0,-Bn.z,Bn.y,0,-On.z,On.y,0,-is.z,is.y,Bn.z,0,-Bn.x,On.z,0,-On.x,is.z,0,-is.x,-Bn.y,Bn.x,0,-On.y,On.x,0,-is.y,is.x,0];return fc(e,As,Rs,Cs,Io)?(Lo.crossVectors(Bn,On),e=[Lo.x,Lo.y,Lo.z],fc(e,As,Rs,Cs,Io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vn=[new B,new B,new B,new B,new B,new B,new B,new B],Wi=new B,Po=new an,As=new B,Rs=new B,Cs=new B,Bn=new B,On=new B,is=new B,_r=new B,Io=new B,Lo=new B,ns=new B,sp=[1,0,0,0,1,0,0,0,1];function fc(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){ns.fromArray(r,s);let a=n.x*Math.abs(ns.x)+n.y*Math.abs(ns.y)+n.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),u=i.dot(ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var $e=new B,Do=new nt,rp=0,me=class extends on{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pf,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=t!==void 0?ah(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.array)}};var Br=class extends me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Or=class extends me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Lt=class extends me{constructor(t,e,i){super(new Float32Array(t),e,i)}},op=new an,yr=new B,dc=new B,ln=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):op.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(yr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(dc)),this.expandByPoint(yr.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ap=0,Fi=new Jt,pc=new gi,Ps=new B,Ri=new an,Mr=new an,tn=new B,No=new B,Fo=new B,pe=class r extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pd(t)?Or:Br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ee().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,i){return Fi.makeTranslation(t,e,i),this.applyMatrix4(Fi),this}scale(t,e,i){return Fi.makeScale(t,e,i),this.applyMatrix4(Fi),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ri.setFromBufferAttribute(s),this.morphTargetsRelative?(No.addVectors(this.boundingBox.min,Ri.min),Fo.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(No),this.boundingBox.expandByPoint(Fo)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(No.addVectors(Ri.min,Mr.min),Fo.addVectors(Ri.max,Mr.max),Ri.expandByPoint(No),Ri.expandByPoint(Fo)):(Ri.expandByPoint(Mr.min),Ri.expandByPoint(Mr.max))}Ri.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)tn.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(tn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)tn.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(t,c),tn.add(Ps)),n=Math.max(n,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new me(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new B,l[T]=new B;let u=new B,f=new B,h=new B,d=new nt,p=new nt,x=new nt,m=new B,g=new B;function w(T,S,A){c[T]=c[S]=c[A]=1,u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,S),h.fromBufferAttribute(i,A),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,S),x.fromBufferAttribute(s,A),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(C),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(C),a[T].add(m),a[S].add(m),a[A].add(m),l[T].add(g),l[S].add(g),l[A].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,S=b.length;T<S;++T){let A=b[T],C=A.start,R=A.count;for(let L=C,D=Math.min(t.count,C+R);L<D;L+=3)w(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new B,E=new B,_=new B,v=new B;function y(T){_.fromBufferAttribute(n,T),v.copy(_);let S=a[T];M.copy(S),M.sub(_.multiplyScalar(_.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),E.crossVectors(v,S);let C=E.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,C)}for(let T=0,S=i.count;T<S;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let n=new B,s=new B,o=new B,a=new B,l=new B,c=new B,u=new B,f=new B;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,s),f.subVectors(n,s),u.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)n.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),f.subVectors(n,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new me(h,u,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(n[l]=u,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new B,lp=new B,cp=new ee,Xi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=mc.subVectors(i,e).cross(lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||cp.getNormalMatrix(t),n=this.coplanarPoint(mc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hp=0,qi=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Yn,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=Zn,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xn=new B,gc=new B,Uo=new B,Bo=new B,qs=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){gc.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),Bo.copy(this.origin).sub(gc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Uo),a=Bo.dot(this.direction),l=-Bo.dot(Uo),c=Bo.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=s*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(gc).addScaledVector(Uo,h),d}intersectSphere(t,e){if(t.radius<0)return null;xn.subVectors(t.center,this.origin);let i=xn.dot(this.direction),n=xn.dot(xn)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,n=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,n=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,i,n,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,h=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,w=i.y-o.y,b=i.z-o.z,M=Math.abs(l),E=Math.abs(c),_=Math.abs(u),v,y,T,S,A,C,R,L,D,N,F,H;if(M>=E&&M>=_?(T=l,C=f,D=p,H=g,l>=0?(v=c,y=u,S=h,A=d,R=x,L=m,N=w,F=b):(v=u,y=c,S=d,A=h,R=m,L=x,N=b,F=w)):E>=_?(T=c,C=h,D=x,H=w,c>=0?(v=u,y=l,S=d,A=f,R=m,L=p,N=b,F=g):(v=l,y=u,S=f,A=d,R=p,L=m,N=g,F=b)):(T=u,C=d,D=m,H=b,u>=0?(v=l,y=c,S=f,A=h,R=p,L=x,N=g,F=w):(v=c,y=l,S=h,A=f,R=x,L=p,N=w,F=g)),T===0)return null;let k=v/T,q=y/T,et=1/T,at=S-k*C,Ft=A-q*C,Z=R-k*D,ut=L-q*D,wt=N-k*H,Pt=F-q*H,ct=wt*ut-Pt*Z,Dt=at*Pt-Ft*wt,Me=Z*Ft-ut*at;if(n){if(ct<0||Dt<0||Me<0)return null}else if((ct<0||Dt<0||Me<0)&&(ct>0||Dt>0||Me>0))return null;let Vt=ct+Dt+Me;if(Vt===0)return null;let re=et*(ct*C+Dt*D+Me*H);return(Vt>0?re<0:re>0)?null:this.at(re/Vt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lu=new Jt,ss=new qs,Oo=new ln,cu=new B,zo=new B,ko=new B,Ho=new B,hu=new B,uu=new B,fu=new B,Go=new nt,Vo=new nt,Wo=new nt,vc=new Ae,Xo=new Ae,du=new B,qo=new B,Ht=class extends gi{constructor(t=new pe,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){Xo.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(vc.fromBufferAttribute(o[c],e),a?Xo.addScaledVector(vc,f):Xo.addScaledVector(vc.sub(i),f))}i.add(Xo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(s),ss.copy(t.ray).recast(t.near),!(Oo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Oo,cu)===null||ss.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(s).invert(),ss.copy(t.ray).applyMatrix4(lu),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=w,E=b;M<E;M+=3){let _=a.getX(M),v=a.getX(M+1),y=a.getX(M+2);n=Yo(this,g,t,i,c,u,f,_,v,y),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let w=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);n=Yo(this,o,t,i,c,u,f,w,b,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=w,E=b;M<E;M+=3){let _=M,v=M+1,y=M+2;n=Yo(this,g,t,i,c,u,f,_,v,y),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let w=m,b=m+1,M=m+2;n=Yo(this,o,t,i,c,u,f,w,b,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function up(r,t,e,i,n,s,o,a){let l;if(t.side===hi?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===qn,a),l===null)return null;qo.copy(a),qo.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(qo);return c<e.near||c>e.far?null:{distance:c,point:qo.clone(),object:r}}function Yo(r,t,e,i,n,s,o,a,l,c){r.getVertexAttribute("position",a,zo),r.getVertexAttribute("position",l,ko),r.getVertexAttribute("position",c,Ho);let u=up(r,t,e,i,zo,ko,Ho,du);if(u){let f=new B;Ur.getBarycoord(du,zo,ko,Ho,f),n&&(r.getVertexAttribute("uv",a,Go),r.getVertexAttribute("uv",l,Vo),r.getVertexAttribute("uv",c,Wo),u.uv=new nt().addScaledVector(Go,f.x).addScaledVector(Vo,f.y).addScaledVector(Wo,f.z)),s&&(r.getVertexAttribute("uv1",a,Go),r.getVertexAttribute("uv1",l,Vo),r.getVertexAttribute("uv1",c,Wo),u.uv1=new nt().addScaledVector(Go,f.x).addScaledVector(Vo,f.y).addScaledVector(Wo,f.z)),o&&(r.getVertexAttribute("normal",a,hu),r.getVertexAttribute("normal",l,uu),r.getVertexAttribute("normal",c,fu),u.normal=new B().addScaledVector(hu,f.x).addScaledVector(uu,f.y).addScaledVector(fu,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new B,materialIndex:0};Ur.getNormal(zo,ko,Ho,h.normal),u.face=h,u.barycoord=f}return u}var bn=class extends mi{constructor(t=null,e=1,i=1,n,s,o,a,l,c=ke,u=ke,f,h){super(null,o,a,l,c,u,n,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class extends me{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new Jt,pu=new Jt,Zo=[],mu=new an,fp=new Jt,br=new Ht,Sr=new ln,yi=class extends Ht{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,fp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new an),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),mu.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),Sr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(i),t.ray.intersectsSphere(Sr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Is),pu.multiplyMatrices(i,Is),br.matrixWorld=pu,br.raycast(t,Zo);for(let o=0,a=Zo.length;o<a;o++){let l=Zo[o];l.instanceId=s,l.object=this,e.push(l)}Zo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(n*this.count),n,this.count,Ka,Li));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rs=new ln,dp=new nt(.5,.5),Ko=new B,Hn=class{constructor(t=new Xi,e=new Xi,i=new Xi,n=new Xi,s=new Xi,o=new Xi){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui,i=!1){let n=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],w=s[12],b=s[13],M=s[14],E=s[15];if(n[0].setComponents(c-o,d-u,g-p,E-w).normalize(),n[1].setComponents(c+o,d+u,g+p,E+w).normalize(),n[2].setComponents(c+a,d+f,g+x,E+b).normalize(),n[3].setComponents(c-a,d-f,g-x,E-b).normalize(),i)n[4].setComponents(l,h,m,M).normalize(),n[5].setComponents(c-l,d-h,g-m,E-M).normalize();else if(n[4].setComponents(c-l,d-h,g-m,E-M).normalize(),e===Ui)n[5].setComponents(c+l,d+h,g+m,E+M).normalize();else if(e===ks)n[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=dp.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ko.x=n.normal.x>0?t.max.x:t.min.x,Ko.y=n.normal.y>0?t.max.y:t.min.y,Ko.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gu=new Jt,_a=class r{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];gu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Hn),i[n].setFromProjectionMatrix(gu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Hn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Ys=class extends qi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ya=new B,Ma=new B,vu=new Jt,wr=new qs,$o=new ln,xc=new B,xu=new B,ba=class extends gi{constructor(t=new pe,e=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)ya.fromBufferAttribute(e,n-1),Ma.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=ya.distanceTo(Ma);t.setAttribute("lineDistance",new Lt(i,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(n),$o.radius+=s,t.ray.intersectsSphere($o)===!1)return;vu.copy(n).invert(),wr.copy(t.ray).applyMatrix4(vu);let a=s/n.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=u.getX(x),w=u.getX(x+1),b=Jo(this,t,wr,l,g,w,x);b&&e.push(b)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=Jo(this,t,wr,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Jo(this,t,wr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Jo(this,t,wr,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Jo(r,t,e,i,n,s,o){let a=r.geometry.attributes.position;if(ya.fromBufferAttribute(a,n),Ma.fromBufferAttribute(a,s),e.distanceSqToSegment(ya,Ma,xc,xu)>i)return;xc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(xc);if(!(c<t.near||c>t.far))return{distance:c,point:xu.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var _u=new B,yu=new B,zr=class extends ba{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)_u.fromBufferAttribute(e,n),yu.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+_u.distanceTo(yu);t.setAttribute("lineDistance",new Lt(i,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sa=class extends qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mu=new Jt,Ac=new qs,jo=new ln,Qo=new B,kr=class extends gi{constructor(t=new pe,e=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(n),jo.radius+=s,t.ray.intersectsSphere(jo)===!1)return;Mu.copy(n).invert(),Ac.copy(t.ray).applyMatrix4(Mu);let a=s/n.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,x=d;p<x;p++){let m=c.getX(p);Qo.fromBufferAttribute(f,m),bu(Qo,m,l,n,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,x=d;p<x;p++)Qo.fromBufferAttribute(f,p),bu(Qo,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function bu(r,t,e,i,n,s,o){let a=Ac.distanceSqToPoint(r);if(a<e){let l=new B;Ac.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Hr=class extends mi{constructor(t=[],e=Rn,i,n,s,o,a,l,c,u){super(t,e,i,n,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cn=class extends mi{constructor(t,e,i,n,s,o,a,l,c){super(t,e,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Sn=class extends mi{constructor(t,e,i=Ki,n,s,o,a=ke,l=ke,c,u=rn,f=1){if(u!==rn&&u!==hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,n,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends Sn{constructor(t,e=Ki,i=Rn,n,s,o=ke,a=ke,l,c=rn){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,n,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gt=class r extends pe{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(f,2));function p(x,m,g,w,b,M,E,_,v,y,T){let S=M/v,A=E/y,C=M/2,R=E/2,L=_/2,D=v+1,N=y+1,F=0,H=0,k=new B;for(let q=0;q<N;q++){let et=q*A-R;for(let at=0;at<D;at++){let Ft=at*S-C;k[x]=Ft*w,k[m]=et*b,k[g]=L,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[g]=_>0?1:-1,u.push(k.x,k.y,k.z),f.push(at/v),f.push(1-q/y),F+=1}}for(let q=0;q<y;q++)for(let et=0;et<v;et++){let at=h+et+D*q,Ft=h+et+D*(q+1),Z=h+(et+1)+D*(q+1),ut=h+(et+1)+D*q;l.push(at,Ft,ut),l.push(Ft,Z,ut),H+=6}a.addGroup(d,H,T),d+=H,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wr=class r extends pe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new B,u=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(a,3)),this.setAttribute("uv",new Lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fe=class r extends pe{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let u=[],f=[],h=[],d=[],p=0,x=[],m=i/2,g=0;w(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Lt(f,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(d,2));function w(){let M=new B,E=new B,_=0,v=(e-t)/i;for(let y=0;y<=s;y++){let T=[],S=y/s,A=S*(e-t)+t;for(let C=0;C<=n;C++){let R=C/n,L=R*l+a,D=Math.sin(L),N=Math.cos(L);E.x=A*D,E.y=-S*i+m,E.z=A*N,f.push(E.x,E.y,E.z),M.set(D,v,N).normalize(),h.push(M.x,M.y,M.z),d.push(R,1-S),T.push(p++)}x.push(T)}for(let y=0;y<n;y++)for(let T=0;T<s;T++){let S=x[T][y],A=x[T+1][y],C=x[T+1][y+1],R=x[T][y+1];(t>0||T!==0)&&(u.push(S,A,R),_+=3),(e>0||T!==s-1)&&(u.push(A,C,R),_+=3)}c.addGroup(g,_,0),g+=_}function b(M){let E=p,_=new nt,v=new B,y=0,T=M===!0?t:e,S=M===!0?1:-1;for(let C=1;C<=n;C++)f.push(0,m*S,0),h.push(0,S,0),d.push(.5,.5),p++;let A=p;for(let C=0;C<=n;C++){let L=C/n*l+a,D=Math.cos(L),N=Math.sin(L);v.x=T*N,v.y=m*S,v.z=T*D,f.push(v.x,v.y,v.z),h.push(0,S,0),_.x=D*.5+.5,_.y=N*.5*S+.5,d.push(_.x,_.y),p++}for(let C=0;C<n;C++){let R=E+C,L=A+C;M===!0?u.push(L,L+1,R):u.push(L+1,L,R),y+=3}c.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bi=class r extends Fe{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wa=class r extends pe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];a(n),c(i),u(),this.setAttribute("position",new Lt(s,3)),this.setAttribute("normal",new Lt(s.slice(),3)),this.setAttribute("uv",new Lt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let b=new B,M=new B,E=new B;for(let _=0;_<e.length;_+=3)d(e[_+0],b),d(e[_+1],M),d(e[_+2],E),l(b,M,E,w)}function l(w,b,M,E){let _=E+1,v=[];for(let y=0;y<=_;y++){v[y]=[];let T=w.clone().lerp(M,y/_),S=b.clone().lerp(M,y/_),A=_-y;for(let C=0;C<=A;C++)C===0&&y===_?v[y][C]=T:v[y][C]=T.clone().lerp(S,C/A)}for(let y=0;y<_;y++)for(let T=0;T<2*(_-y)-1;T++){let S=Math.floor(T/2);T%2===0?(h(v[y][S+1]),h(v[y+1][S]),h(v[y][S])):(h(v[y][S+1]),h(v[y+1][S+1]),h(v[y+1][S]))}}function c(w){let b=new B;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(w),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function u(){let w=new B;for(let b=0;b<s.length;b+=3){w.x=s[b+0],w.y=s[b+1],w.z=s[b+2];let M=m(w)/2/Math.PI+.5,E=g(w)/Math.PI+.5;o.push(M,1-E)}p(),f()}function f(){for(let w=0;w<o.length;w+=6){let b=o[w+0],M=o[w+2],E=o[w+4],_=Math.max(b,M,E),v=Math.min(b,M,E);_>.9&&v<.1&&(b<.2&&(o[w+0]+=1),M<.2&&(o[w+2]+=1),E<.2&&(o[w+4]+=1))}}function h(w){s.push(w.x,w.y,w.z)}function d(w,b){let M=w*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let w=new B,b=new B,M=new B,E=new B,_=new nt,v=new nt,y=new nt;for(let T=0,S=0;T<s.length;T+=9,S+=6){w.set(s[T+0],s[T+1],s[T+2]),b.set(s[T+3],s[T+4],s[T+5]),M.set(s[T+6],s[T+7],s[T+8]),_.set(o[S+0],o[S+1]),v.set(o[S+2],o[S+3]),y.set(o[S+4],o[S+5]),E.copy(w).add(b).add(M).divideScalar(3);let A=m(E);x(_,S+0,w,A),x(v,S+2,b,A),x(y,S+4,M,A)}}function x(w,b,M,E){E<0&&w.x===1&&(o[b]=w.x-1),M.x===0&&M.z===0&&(o[b]=E/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);let u=i[n],h=i[n+1]-u,d=(o-u)/h;return(n+d)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),l=e||(o.isVector2?new nt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,n=[],s=[],o=[],a=new B,l=new Jt;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new B)}s[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(n[0].x),f=Math.abs(n[0].y),h=Math.abs(n[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(le(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(n[d],s[d])}if(e===!0){let d=Math.acos(le(s[0].dot(s[t]),-1,1));d/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),o[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zs=class extends Ci{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ea=class extends Zs{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let r=0,t=0,e=0,i=0;function n(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,n(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+i*a}}}var Su=new B,wu=new B,_c=new lh,yc=new lh,Mc=new lh,Ks=class extends Ci{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new B){let i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=n[(a-1)%s]:(wu.subVectors(n[0],n[1]).add(n[0]),c=wu);let f=n[a%s],h=n[(a+1)%s];if(this.closed||a+2<s?u=n[(a+2)%s]:(Su.subVectors(n[s-1],n[s-2]).add(n[s-1]),u=Su),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),_c.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,x,m),yc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,x,m),Mc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),yc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Mc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(_c.calc(l),yc.calc(l),Mc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new B().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Eu(r,t,e,i,n){let s=(i-t)*.5,o=(n-e)*.5,a=r*r,l=r*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*r+e}function pp(r,t){let e=1-r;return e*e*t}function mp(r,t){return 2*(1-r)*r*t}function gp(r,t){return r*r*t}function Rr(r,t,e,i){return pp(r,t)+mp(r,e)+gp(r,i)}function vp(r,t){let e=1-r;return e*e*e*t}function xp(r,t){let e=1-r;return 3*e*e*r*t}function _p(r,t){return 3*(1-r)*r*r*t}function yp(r,t){return r*r*r*t}function Cr(r,t,e,i,n){return vp(r,t)+xp(r,e)+_p(r,i)+yp(r,n)}var Xr=class extends Ci{constructor(t=new nt,e=new nt,i=new nt,n=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new nt){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Cr(t,n.x,s.x,o.x,a.x),Cr(t,n.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ta=class extends Ci{constructor(t=new B,e=new B,i=new B,n=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new B){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Cr(t,n.x,s.x,o.x,a.x),Cr(t,n.y,s.y,o.y,a.y),Cr(t,n.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends Ci{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$s=class extends Ci{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends Ci{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Rr(t,n.x,s.x,o.x),Rr(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Ci{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Rr(t,n.x,s.x,o.x),Rr(t,n.y,s.y,o.y),Rr(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],u=n[o>n.length-2?n.length-1:o+1],f=n[o>n.length-3?n.length-1:o+2];return i.set(Eu(a,l.x,c.x,u.x,f.x),Eu(a,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new nt().fromArray(n))}return this}},Aa=Object.freeze({__proto__:null,ArcCurve:Ea,CatmullRomCurve3:Ks,CubicBezierCurve:Xr,CubicBezierCurve3:Ta,EllipseCurve:Zs,LineCurve:qr,LineCurve3:$s,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:Zr,SplineCurve:Kr}),Ra=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Aa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},as=class extends Ra{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new qr(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new Yr(this.currentPoint.clone(),new nt(t,e),new nt(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){let a=new Xr(this.currentPoint.clone(),new nt(t,e),new nt(i,n),new nt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Kr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,n,s,o,a,l),this}absellipse(t,e,i,n,s,o,a,l){let c=new Zs(t,e,i,n,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ls=class extends as{constructor(t){super(t),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new as().fromJSON(n))}return this}};function Mp(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=bf(r,0,n,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Tp(r,t,s,e)),r.length>80*e){a=r[0],l=r[1];let u=a,f=l;for(let h=e;h<n;h+=e){let d=r[h],p=r[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return $r(s,o,e,a,l,c,0),o}function bf(r,t,e,i,n){let s;if(n===Bp(r,t,e,i)>0)for(let o=t;o<e;o+=i)s=Tu(o/i|0,r[o],r[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Tu(o/i|0,r[o],r[o+1],s);return s&&Js(s,s.next)&&(jr(s),s=s.next),s}function cs(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(Js(e,e.next)||ze(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function $r(r,t,e,i,n,s,o){if(!r)return;!o&&s&&Ip(r,i,n,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Sp(r,i,n,s):bp(r)){t.push(l.i,r.i,c.i),jr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=wp(cs(r),t),$r(r,t,e,i,n,s,2)):o===2&&Ep(r,t,e,i,n,s):$r(cs(r),t,e,i,n,s,1);break}}}function bp(r){let t=r.prev,e=r,i=r.next;if(ze(t,e,i)>=0)return!1;let n=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(n,s,o),f=Math.min(a,l,c),h=Math.max(n,s,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Er(n,a,s,l,o,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sp(r,t,e,i){let n=r.prev,s=r,o=r.next;if(ze(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,u=n.y,f=s.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),x=Math.max(a,l,c),m=Math.max(u,f,h),g=Rc(d,p,t,e,i),w=Rc(x,m,t,e,i),b=r.prevZ,M=r.nextZ;for(;b&&b.z>=g&&M&&M.z<=w;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==n&&b!==o&&Er(a,u,l,f,c,h,b.x,b.y)&&ze(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&Er(a,u,l,f,c,h,M.x,M.y)&&ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==n&&b!==o&&Er(a,u,l,f,c,h,b.x,b.y)&&ze(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=w;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&Er(a,u,l,f,c,h,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function wp(r,t){let e=r;do{let i=e.prev,n=e.next.next;!Js(i,n)&&wf(i,e,e.next,n)&&Jr(i,n)&&Jr(n,i)&&(t.push(i.i,e.i,n.i),jr(e),jr(e.next),e=r=n),e=e.next}while(e!==r);return cs(e)}function Ep(r,t,e,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Np(o,a)){let l=Ef(o,a);o=cs(o,o.next),l=cs(l,l.next),$r(o,t,e,i,n,s,0),$r(l,t,e,i,n,s,0);return}a=a.next}o=o.next}while(o!==r)}function Tp(r,t,e,i){let n=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:r.length,c=bf(r,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Dp(c))}n.sort(Ap);for(let s=0;s<n.length;s++)e=Rp(n[s],e);return e}function Ap(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Rp(r,t){let e=Cp(r,t);if(!e)return t;let i=Ef(e,r);return cs(i,i.next),cs(e,e.next)}function Cp(r,t){let e=t,i=r.x,n=r.y,s=-1/0,o;if(Js(r,e))return e;do{if(Js(r,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let f=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Sf(n<c?i:s,n,l,c,n<c?s:i,n,e.x,e.y)){let f=Math.abs(n-e.y)/(i-e.x);Jr(e,r)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Pp(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Pp(r,t){return ze(r.prev,r,t.prev)<0&&ze(t.next,r,r.next)<0}function Ip(r,t,e,i){let n=r;do n.z===0&&(n.z=Rc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,Lp(n)}function Lp(r){let t,e=1;do{let i=r,n;r=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=o}s.nextZ=null,e*=2}while(t>1);return r}function Rc(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Dp(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Sf(r,t,e,i,n,s,o,a){return(n-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(n-o)*(i-a)}function Er(r,t,e,i,n,s,o,a){return!(r===o&&t===a)&&Sf(r,t,e,i,n,s,o,a)}function Np(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Fp(r,t)&&(Jr(r,t)&&Jr(t,r)&&Up(r,t)&&(ze(r.prev,r,t.prev)||ze(r,t.prev,t))||Js(r,t)&&ze(r.prev,r,r.next)>0&&ze(t.prev,t,t.next)>0)}function ze(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Js(r,t){return r.x===t.x&&r.y===t.y}function wf(r,t,e,i){let n=ea(ze(r,t,e)),s=ea(ze(r,t,i)),o=ea(ze(e,i,r)),a=ea(ze(e,i,t));return!!(n!==s&&o!==a||n===0&&ta(r,e,t)||s===0&&ta(r,i,t)||o===0&&ta(e,r,i)||a===0&&ta(e,t,i))}function ta(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ea(r){return r>0?1:r<0?-1:0}function Fp(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&wf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Jr(r,t){return ze(r.prev,r,r.next)<0?ze(r,t,r.next)>=0&&ze(r,r.prev,t)>=0:ze(r,t,r.prev)<0||ze(r,r.next,t)<0}function Up(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function Ef(r,t){let e=Cc(r.i,r.x,r.y),i=Cc(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Tu(r,t,e,i){let n=Cc(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function jr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Cc(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(r,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}var Pc=class{static triangulate(t,e,i=2){return Mp(t,e,i)}},os=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];Au(t),Ru(i,t);let o=t.length;e.forEach(Au);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Ru(i,e[l]);let a=Pc.triangulate(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Au(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Ru(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var js=class r extends pe{constructor(t=new ls([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Lt(n,3)),this.setAttribute("uv",new Lt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Op,b,M=!1,E,_,v,y;if(g){b=g.getSpacedPoints(u),M=!0,h=!1;let it=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,it),_=new B,v=new B,y=new B}h||(m=0,d=0,p=0,x=0);let T=a.extractPoints(c),S=T.shape,A=T.holes;!os.isClockWise(S)&&(S=S.reverse());for(let it=0,vt=A.length;it<vt;it++){let pt=A[it];os.isClockWise(pt)&&(A[it]=pt.reverse())}function R(it){let pt=10000000000000001e-36,It=it[0];for(let St=1;St<=it.length;St++){let ie=St%it.length,kt=it[ie],ue=kt.x-It.x,ve=kt.y-It.y,Se=ue*ue+ve*ve,V=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(It.x),Math.abs(It.y)),Ze=pt*V*V;if(Se<=Ze){it.splice(ie,1),St--;continue}It=kt}}R(S),A.forEach(R);let L=A.length,D=S;for(let it=0;it<L;it++){let vt=A[it];S=S.concat(vt)}function N(it,vt,pt){return vt||Zt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(vt,pt)}let F=S.length;function H(it,vt,pt){let It,St,ie,kt=it.x-vt.x,ue=it.y-vt.y,ve=pt.x-it.x,Se=pt.y-it.y,V=kt*kt+ue*ue,Ze=kt*Se-ue*ve;if(Math.abs(Ze)>Number.EPSILON){let fe=Math.sqrt(V),Re=Math.sqrt(ve*ve+Se*Se),mt=vt.x-ue/fe,Ge=vt.y+kt/fe,qt=pt.x-Se/Re,te=pt.y+ve/Re,U=((qt-mt)*Se-(te-Ge)*ve)/(kt*Se-ue*ve);It=mt+kt*U-it.x,St=Ge+ue*U-it.y;let P=It*It+St*St;if(P<=2)return new nt(It,St);ie=Math.sqrt(P/2)}else{let fe=!1;kt>Number.EPSILON?ve>Number.EPSILON&&(fe=!0):kt<-Number.EPSILON?ve<-Number.EPSILON&&(fe=!0):Math.sign(ue)===Math.sign(Se)&&(fe=!0),fe?(It=-ue,St=kt,ie=Math.sqrt(V)):(It=kt,St=ue,ie=Math.sqrt(V/2))}return new nt(It/ie,St/ie)}let k=[];for(let it=0,vt=D.length,pt=vt-1,It=it+1;it<vt;it++,pt++,It++)pt===vt&&(pt=0),It===vt&&(It=0),k[it]=H(D[it],D[pt],D[It]);let q=[],et,at=k.concat();for(let it=0,vt=L;it<vt;it++){let pt=A[it];et=[];for(let It=0,St=pt.length,ie=St-1,kt=It+1;It<St;It++,ie++,kt++)ie===St&&(ie=0),kt===St&&(kt=0),et[It]=H(pt[It],pt[ie],pt[kt]);q.push(et),at=at.concat(et)}let Ft;if(m===0)Ft=os.triangulateShape(D,A);else{let it=[],vt=[];for(let pt=0;pt<m;pt++){let It=pt/m,St=d*Math.cos(It*Math.PI/2),ie=p*Math.sin(It*Math.PI/2)+x;for(let kt=0,ue=D.length;kt<ue;kt++){let ve=N(D[kt],k[kt],ie);Dt(ve.x,ve.y,-St),It===0&&it.push(ve)}for(let kt=0,ue=L;kt<ue;kt++){let ve=A[kt];et=q[kt];let Se=[];for(let V=0,Ze=ve.length;V<Ze;V++){let fe=N(ve[V],et[V],ie);Dt(fe.x,fe.y,-St),It===0&&Se.push(fe)}It===0&&vt.push(Se)}}Ft=os.triangulateShape(it,vt)}let Z=Ft.length,ut=p+x;for(let it=0;it<F;it++){let vt=h?N(S[it],at[it],ut):S[it];M?(v.copy(E.normals[0]).multiplyScalar(vt.x),_.copy(E.binormals[0]).multiplyScalar(vt.y),y.copy(b[0]).add(v).add(_),Dt(y.x,y.y,y.z)):Dt(vt.x,vt.y,0)}for(let it=1;it<=u;it++)for(let vt=0;vt<F;vt++){let pt=h?N(S[vt],at[vt],ut):S[vt];M?(v.copy(E.normals[it]).multiplyScalar(pt.x),_.copy(E.binormals[it]).multiplyScalar(pt.y),y.copy(b[it]).add(v).add(_),Dt(y.x,y.y,y.z)):Dt(pt.x,pt.y,f/u*it)}for(let it=m-1;it>=0;it--){let vt=it/m,pt=d*Math.cos(vt*Math.PI/2),It=p*Math.sin(vt*Math.PI/2)+x;for(let St=0,ie=D.length;St<ie;St++){let kt=N(D[St],k[St],It);Dt(kt.x,kt.y,f+pt)}for(let St=0,ie=A.length;St<ie;St++){let kt=A[St];et=q[St];for(let ue=0,ve=kt.length;ue<ve;ue++){let Se=N(kt[ue],et[ue],It);M?Dt(Se.x,Se.y+b[u-1].y,b[u-1].x+pt):Dt(Se.x,Se.y,f+pt)}}}wt(),Pt();function wt(){let it=n.length/3;if(h){let vt=0,pt=F*vt;for(let It=0;It<Z;It++){let St=Ft[It];Me(St[2]+pt,St[1]+pt,St[0]+pt)}vt=u+m*2,pt=F*vt;for(let It=0;It<Z;It++){let St=Ft[It];Me(St[0]+pt,St[1]+pt,St[2]+pt)}}else{for(let vt=0;vt<Z;vt++){let pt=Ft[vt];Me(pt[2],pt[1],pt[0])}for(let vt=0;vt<Z;vt++){let pt=Ft[vt];Me(pt[0]+F*u,pt[1]+F*u,pt[2]+F*u)}}i.addGroup(it,n.length/3-it,0)}function Pt(){let it=n.length/3,vt=0;ct(D,vt),vt+=D.length;for(let pt=0,It=A.length;pt<It;pt++){let St=A[pt];ct(St,vt),vt+=St.length}i.addGroup(it,n.length/3-it,1)}function ct(it,vt){let pt=it.length;for(;--pt>=0;){let It=pt,St=pt-1;St<0&&(St=it.length-1);for(let ie=0,kt=u+m*2;ie<kt;ie++){let ue=F*ie,ve=F*(ie+1),Se=vt+It+ue,V=vt+St+ue,Ze=vt+St+ve,fe=vt+It+ve;Vt(Se,V,Ze,fe)}}}function Dt(it,vt,pt){l.push(it),l.push(vt),l.push(pt)}function Me(it,vt,pt){re(it),re(vt),re(pt);let It=n.length/3,St=w.generateTopUV(i,n,It-3,It-2,It-1);ge(St[0]),ge(St[1]),ge(St[2])}function Vt(it,vt,pt,It){re(it),re(vt),re(It),re(vt),re(pt),re(It);let St=n.length/3,ie=w.generateSideWallUV(i,n,St-6,St-3,St-2,St-1);ge(ie[0]),ge(ie[1]),ge(ie[3]),ge(ie[1]),ge(ie[2]),ge(ie[3])}function re(it){n.push(l[it*3+0]),n.push(l[it*3+1]),n.push(l[it*3+2])}function ge(it){s.push(it.x),s.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return zp(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Aa[n.type]().fromJSON(n)),new r(i,t.options)}},Op={generateTopUV:function(r,t,e,i,n){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],u=t[n*3+1];return[new nt(s,o),new nt(a,l),new nt(c,u)]},generateSideWallUV:function(r,t,e,i,n,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[n*3],d=t[n*3+1],p=t[n*3+2],x=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-f),new nt(h,1-p),new nt(x,1-g)]:[new nt(a,1-l),new nt(u,1-f),new nt(d,1-p),new nt(m,1-g)]}};function zp(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yi=class r extends wa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Ue=class r extends pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,u=l+1,f=t/a,h=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let w=g*h-o;for(let b=0;b<c;b++){let M=b*f-s;p.push(M,-w,0),x.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){let b=w+c*g,M=w+c*(g+1),E=w+1+c*(g+1),_=w+1+c*g;d.push(b,M,_),d.push(M,E,_)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Qr=class r extends pe{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],u=[],f=t,h=(e-t)/n,d=new B,p=new nt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=s+m/i*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let w=g+m,b=w,M=w+i+1,E=w+i+2,_=w+1;a.push(b,M,_),a.push(M,E,_)}}this.setIndex(a),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var wn=class r extends pe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new B,h=new B,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let w=[],b=g/i,M=o+b*a,E=t*Math.cos(M),_=Math.sqrt(t*t-E*E),v=0;g===0&&o===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){let T=y/e,S=n+T*s;f.x=-_*Math.cos(S),f.y=E,f.z=_*Math.sin(S),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(T+v,1-b),w.push(c++)}u.push(w)}for(let g=0;g<i;g++)for(let w=0;w<e;w++){let b=u[g][w+1],M=u[g][w],E=u[g+1][w],_=u[g+1][w+1];(g!==0||o>0)&&d.push(b,M,_),(g!==i-1||l<Math.PI)&&d.push(M,E,_)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gn=class r extends pe{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],u=[],f=[],h=new B,d=new B,p=new B;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=n;g++){let w=g/n*s;d.x=(t+e*Math.cos(m))*Math.cos(w),d.y=(t+e*Math.cos(m))*Math.sin(w),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),h.x=t*Math.cos(w),h.y=t*Math.sin(w),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/n),f.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,w=(n+1)*(x-1)+m-1,b=(n+1)*(x-1)+m,M=(n+1)*x+m;l.push(g,w,M),l.push(w,b,M)}this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Qs=class r extends pe{constructor(t=new Zr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new nt,u=new B,f=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Lt(f,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(d,2));function x(){for(let b=0;b<e;b++)m(b);m(s===!1?e:0),w(),g()}function m(b){u=t.getPointAt(b/e,u);let M=o.normals[b],E=o.binormals[b];for(let _=0;_<=n;_++){let v=_/n*Math.PI*2,y=Math.sin(v),T=-Math.cos(v);l.x=T*M.x+y*E.x,l.y=T*M.y+y*E.y,l.z=T*M.z+y*E.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=e;b++)for(let M=1;M<=n;M++){let E=(n+1)*(b-1)+(M-1),_=(n+1)*b+(M-1),v=(n+1)*b+M,y=(n+1)*(b-1)+M;p.push(E,_,y),p.push(_,v,y)}}function w(){for(let b=0;b<=e;b++)for(let M=0;M<=n;M++)c.x=b/e,c.y=M/n,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(Cu(n))n.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Cu(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function vi(r){let t={};for(let e=0;e<r.length;e++){let i=xs(r[e]);for(let n in i)t[n]=i[n]}return t}function Cu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function kp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function ch(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var _s={clone:xs,merge:vi},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new $().setHex(n.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new B().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ae().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ca=class extends he{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bi=class extends qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ti=class extends qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pa=class extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ls(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ia(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Vn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},La=class extends Vn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ec:s=t,a=2*e-i;break;case Tc:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:o=t,l=2*i-e;break;case Tc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,w=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,b=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let E=0;E!==a;++E)s[E]=g*o[u+E]+w*o[c+E]+b*o[l+E]+M*o[f+E];return s}},Da=class extends Vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(n-e),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},Na=class extends Vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends Vn{interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*p;return s}let h=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*h+p*2,w=f[g],b=f[g+1],M=t*h+p*2,E=u[M],_=u[M+1],v=Wp(i,e,w,E,n);s[p]=Tf(v,x,b,_,m)}return s}};function Tf(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function Vp(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function Wp(r,t,e,i,n){let s=(r-t)/(n-t);for(let o=0;o<8;o++){let a=Tf(s,t,e,i,n)-r;if(Math.abs(a)<1e-10)break;let l=Vp(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Pi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ia(t.settings)&&(i.settings={inTangents:Ls(t.settings.inTangents,Array),outTangents:Ls(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case oa:e=this.InterpolantFactoryMethodSmooth;break;case Sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return oa;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ia(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ia(this.settings)&&(Iu(this.settings.inTangents,t),Iu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Ld(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===oa,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(n)l=!0;else{let f=a*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[h+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,h=o*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ia(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Pu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function Iu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=ma;var Wn=class extends Pi{constructor(t,e,i){super(t,e,i)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Pr;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Pi{constructor(t,e,i,n){super(t,e,i,n)}};Ua.prototype.ValueTypeName="color";var Ba=class extends Pi{constructor(t,e,i,n){super(t,e,i,n)}};Ba.prototype.ValueTypeName="number";var Oa=class extends Vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let u=c+a;c!==u;c+=4)Je.slerpFlat(s,0,o,c-a,o,c,l);return s}},to=class extends Pi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Pi{constructor(t,e,i){super(t,e,i)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Pr;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Pi{constructor(t,e,i,n){super(t,e,i,n)}};za.prototype.ValueTypeName="vector";var la={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(Lu(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!Lu(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Lu(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ka=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&n.onStart!==void 0&&n.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,n.onProgress!==void 0&&n.onProgress(u,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Af=new ka,tr=class{constructor(t){this.manager=t!==void 0?t:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=new WeakMap,Ha=class extends tr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=la.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=Ds.get(o);f===void 0&&(f=[],Ds.set(o,f)),f.push({onLoad:e,onError:n})}return o}let a=Hs("img");function l(){u(),e&&e(this);let f=Ds.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Ds.delete(this),s.manager.itemEnd(t)}function c(f){u(),n&&n(f),la.remove(`image:${t}`);let h=Ds.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}Ds.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),la.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var En=class extends tr{constructor(t){super(t)}load(t,e,i,n){let s=new mi,o=new Ha(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},er=class extends gi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},hs=class extends er{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bc=new Jt,Du=new B,Nu=new B,eo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hn,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Du.setFromMatrixPosition(t.matrixWorld),e.position.copy(Du),Nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(bc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=n?n.z/s.x:1,a=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===ks||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},na=new B,sa=new Je,en=new B,io=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,sa,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,sa,en.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(na,sa,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,sa,en.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},zn=new B,Fu=new nt,Uu=new nt,ri=class extends io{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zn.x,zn.y).multiplyScalar(-t/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zn.x,zn.y).multiplyScalar(-t/zn.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Uu),e.subVectors(Uu,Fu)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ic=class extends eo{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0}},us=class extends er{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ic}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Tn=class extends io{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lc=class extends eo{constructor(){super(new Tn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new Lc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ii=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ns=-90,Fs=1,ir=class extends gi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ri(Ns,Fs,t,e);n.layers=this.layers,this.add(n);let s=new ri(Ns,Fs,t,e);s.layers=this.layers,this.add(s);let o=new ri(Ns,Fs,t,e);o.layers=this.layers,this.add(o);let a=new ri(Ns,Fs,t,e);a.layers=this.layers,this.add(a);let l=new ri(Ns,Fs,t,e);l.layers=this.layers,this.add(l);let c=new ri(Ns,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ga=class extends ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},no=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Xp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Xp(){this._document.hidden===!1&&this.reset()}var hh="\\[\\]\\.:\\/",qp=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",Yp="[^"+hh.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",uh),Kp=/(WCOD+)?/.source.replace("WCOD",Yp),$p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),Jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),jp=new RegExp("^"+Zp+Kp+$p+Jp+"$"),Qp=["material","materials","bones","map"],ra=["__proto__","constructor","prototype"],Dc=class{constructor(t,e,i){let n=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qp,"")}static parseTrackName(t){let e=jp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Qp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ra.includes(i)||ra.includes(e.objectIndex)||ra.includes(n)||ra.includes(s)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Dc;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _x=new Float32Array(1);var vh=class vh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};vh.prototype.isMatrix2=!0;var Nc=vh;var _n=tm();function tm(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:o,offsetTable:a}}function em(r){Math.abs(r)>65504&&Xt("DataUtils.toHalfFloat(): Value out of range."),r=le(r,-65504,65504),_n.floatView[0]=r;let t=_n.uint32View[0],e=t>>23&511;return _n.baseTable[e]+((t&8388607)>>_n.shiftTable[e])}function im(r){let t=r>>10;return _n.uint32View[0]=_n.mantissaTable[_n.offsetTable[t]+(r&1023)]+_n.exponentTable[t],_n.floatView[0]}var so=class{static toHalfFloat(t){return em(t)}static fromHalfFloat(t){return im(t)}};function fh(r,t,e,i){let n=nm(i);switch(e){case Jc:return r*t;case Ka:return r*t/n.components*n.byteLength;case $a:return r*t/n.components*n.byteLength;case $n:return r*t*2/n.components*n.byteLength;case Ja:return r*t*2/n.components*n.byteLength;case jc:return r*t*3/n.components*n.byteLength;case Mi:return r*t*4/n.components*n.byteLength;case ja:return r*t*4/n.components*n.byteLength;case ho:case uo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case tl:case il:return Math.max(r,16)*Math.max(t,8)/4;case Qa:case el:return Math.max(r,8)*Math.max(t,8)/2;case nl:case sl:case ol:case al:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case rl:case mo:case ll:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Sl:case wl:case El:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Tl:case Al:return Math.ceil(r/4)*Math.ceil(t/4)*8;case go:case Rl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nm(r){switch(r){case wi:case Yc:return{byteLength:1,components:1};case sr:case Zc:case Xe:return{byteLength:2,components:1};case Ya:case Za:return{byteLength:2,components:4};case Ki:case qa:case Li:return{byteLength:4,components:1};case Kc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kf(){let r=null,t=!1,e=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function rm(r){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=r.HALF_FLOAT;else if(u instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=r.SHORT;else if(u instanceof Uint32Array)p=r.UNSIGNED_INT;else if(u instanceof Int32Array)p=r.INT;else if(u instanceof Int8Array)p=r.BYTE;else if(u instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(r.bindBuffer(u,l),h.length===0)r.bufferSubData(u,0,f);else{h.sort(n);let d=0;for(let p=1;p<h.length;p++){let x=h[d],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];r.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fm=`#ifdef USE_AOMAP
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
#endif`,dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pm=`#ifdef USE_BATCHING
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
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,ym=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cm=`#define PI 3.141592653589793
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
} // validated`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$m=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jm=`#ifdef USE_ANISOTROPY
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,n0=`uniform sampler2D dfgLUT;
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
}`,s0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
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
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform float backgroundBlurriness;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,pg=`#define DISTANCE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,yg=`uniform vec3 diffuse;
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
}`,Mg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define STANDARD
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
}`,Ig=`#define TOON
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
}`,Lg=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Bg=`uniform float rotation;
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
}`,Og=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:om,alphahash_pars_fragment:am,alphamap_fragment:lm,alphamap_pars_fragment:cm,alphatest_fragment:hm,alphatest_pars_fragment:um,aomap_fragment:fm,aomap_pars_fragment:dm,batching_pars_vertex:pm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:vm,bsdfs:xm,iridescence_fragment:_m,bumpmap_pars_fragment:ym,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:wm,color_fragment:Em,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:Rm,common:Cm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Im,displacementmap_vertex:Lm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Nm,colorspace_fragment:Fm,colorspace_pars_fragment:Um,envmap_fragment:Bm,envmap_common_pars_fragment:Om,envmap_pars_fragment:zm,envmap_pars_vertex:km,envmap_physical_pars_fragment:Jm,envmap_vertex:Hm,fog_vertex:Gm,fog_pars_vertex:Vm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Ym,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:Km,lights_pars_begin:$m,lights_toon_fragment:jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:t0,lights_phong_pars_fragment:e0,lights_physical_fragment:i0,lights_physical_pars_fragment:n0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:o0,lightprobes_pars_fragment:a0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:h0,logdepthbuf_vertex:u0,map_fragment:f0,map_pars_fragment:d0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:v0,morphinstance_vertex:x0,morphcolor_vertex:_0,morphnormal_vertex:y0,morphtarget_pars_vertex:M0,morphtarget_vertex:b0,normal_fragment_begin:S0,normal_fragment_maps:w0,normal_pars_fragment:E0,normal_pars_vertex:T0,normal_vertex:A0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:L0,opaque_fragment:D0,packing:N0,premultiplied_alpha_fragment:F0,project_vertex:U0,dithering_fragment:B0,dithering_pars_fragment:O0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:G0,shadowmap_vertex:V0,shadowmask_pars_fragment:W0,skinbase_vertex:X0,skinning_pars_vertex:q0,skinning_vertex:Y0,skinnormal_vertex:Z0,specularmap_fragment:K0,specularmap_pars_fragment:$0,tonemapping_fragment:J0,tonemapping_pars_fragment:j0,transmission_fragment:Q0,transmission_pars_fragment:tg,uv_pars_fragment:eg,uv_pars_vertex:ig,uv_vertex:ng,worldpos_vertex:sg,background_vert:rg,background_frag:og,backgroundCube_vert:ag,backgroundCube_frag:lg,cube_vert:cg,cube_frag:hg,depth_vert:ug,depth_frag:fg,distance_vert:dg,distance_frag:pg,equirect_vert:mg,equirect_frag:gg,linedashed_vert:vg,linedashed_frag:xg,meshbasic_vert:_g,meshbasic_frag:yg,meshlambert_vert:Mg,meshlambert_frag:bg,meshmatcap_vert:Sg,meshmatcap_frag:wg,meshnormal_vert:Eg,meshnormal_frag:Tg,meshphong_vert:Ag,meshphong_frag:Rg,meshphysical_vert:Cg,meshphysical_frag:Pg,meshtoon_vert:Ig,meshtoon_frag:Lg,points_vert:Dg,points_frag:Ng,shadow_vert:Fg,shadow_frag:Ug,sprite_vert:Bg,sprite_frag:Og},Mo=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Hr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Gt(5,5,5),s=new he({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:An});s.uniforms.tEquirect.value=e;let o=new Ht(n,s),a=e.minFilter;return e.minFilter===Cn&&(e.minFilter=Qe),new ir(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ir(1,10,null),this._boxMesh=new Ht(new Gt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Rn||t.mapping===Kn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(r,t,e){return new Mo(r,{minFilter:Cn,generateMipmaps:t,type:Xe,colorSpace:Ir,depthBuffer:e})}function lr(r,t,e){return new he({name:r,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:hi,blending:An,depthTest:!1,depthWrite:!1})}function Rf(r){return lr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cf(r){return lr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zg=256,Pf=256,kg=512,yh=class{constructor(t){this._cubeMapGenerator=new Il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(xo(6/s),16),zg),a=Math.min(2*o,Pf),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Ll(o,!1,!1),i.texture.minFilter=Qe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Hg());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Rn||t.mapping===Kn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(xo(n),Pf),kg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Hg(){return lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new $(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new $(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},fn={basic:{uniforms:vi([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:vi([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new $(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:vi([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new $(0)},specular:{value:new $(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:vi([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new $(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:vi([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new $(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:vi([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:vi([Rt.points,Rt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:vi([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:vi([Rt.common,Rt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:vi([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:vi([Rt.sprite,Rt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:vi([Rt.common,Rt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:vi([Rt.lights,Rt.fog,{color:{value:new $(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};fn.physical={uniforms:vi([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new $(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new $(0)},specularColor:{value:new $(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Cl={r:0,b:0,g:0},Gg=new Jt,$f=new ee;$f.set(-1,0,0,0,1,0,0,0,1);function Vg(r,t,e,i,n,s){let o=new $(0),a=n===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function x(E){let _=E.isScene===!0?E.background:null;if(_&&_.isTexture){let v=_.mapping;(v===Rn||v===Kn||v===lo||v===co)&&E.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(E):_=t.get(_)}return _}function m(E){let _=E.background,v=d.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(E,v));let y=E.backgroundBlurriness;if(v.texture!==_||v.version!==_.pmremVersion||v.blurriness!==y){let T=_.image;if(!(T&&(_.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new yh(r)),v.renderTarget=p.fromTexture(_,y,v.renderTarget),v.texture!==_&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),_.addEventListener("dispose",v.onTextureDispose),v.texture=_),v.version=_.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function g(E){let _=!1,v=x(E);v===null?b(o,a):v&&v.isColor&&(b(v,1),_=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function w(E,_){let v=x(_);v&&v.isCubeTexture?(c===void 0&&(c=new Ht(new Gt(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:xs(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($f),c.material.toneMapped=_e.getTransfer(v.colorSpace)!==Te,(u!==v||f!==v.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=r.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ht(new Ue(2,2),new he({name:"BackgroundMaterial",uniforms:xs(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=_e.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=r.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,_){E.getRGB(Cl,ch(r)),e.buffers.color.setClear(Cl.r,Cl.g,Cl.b,_,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,_=1){o.set(E),a=_,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,b(o,a)},render:g,addToRenderList:w,dispose:M}}function Wg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=h(null),s=n,o=!1;function a(A,C,R,L,D){let N=!1,F=f(A,L,R,C);s!==F&&(s=F,c(s.object)),N=d(A,L,R,D),N&&p(A,L,R,D),D!==null&&t.update(D,r.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(A,C,R,L),D!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return r.createVertexArray()}function c(A){return r.bindVertexArray(A)}function u(A){return r.deleteVertexArray(A)}function f(A,C,R,L){let D=L.wireframe===!0,N=i[C.id];N===void 0&&(N={},i[C.id]=N);let F=A.isInstancedMesh===!0?A.id:0,H=N[F];H===void 0&&(H={},N[F]=H);let k=H[R.id];k===void 0&&(k={},H[R.id]=k);let q=k[D];return q===void 0&&(q=h(l()),k[D]=q),q}function h(A){let C=[],R=[],L=[];for(let D=0;D<e;D++)C[D]=0,R[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:L,object:A,attributes:{},index:null}}function d(A,C,R,L){let D=s.attributes,N=C.attributes,F=0,H=R.getAttributes();for(let k in H)if(H[k].location>=0){let et=D[k],at=N[k];if(at===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(at=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(at=A.instanceColor)),et===void 0||et.attribute!==at||at&&et.data!==at.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function p(A,C,R,L){let D={},N=C.attributes,F=0,H=R.getAttributes();for(let k in H)if(H[k].location>=0){let et=N[k];et===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(et=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(et=A.instanceColor));let at={};at.attribute=et,et&&et.data&&(at.data=et.data),D[k]=at,F++}s.attributes=D,s.attributesNum=F,s.index=L}function x(){let A=s.newAttributes;for(let C=0,R=A.length;C<R;C++)A[C]=0}function m(A){g(A,0)}function g(A,C){let R=s.newAttributes,L=s.enabledAttributes,D=s.attributeDivisors;R[A]=1,L[A]===0&&(r.enableVertexAttribArray(A),L[A]=1),D[A]!==C&&(r.vertexAttribDivisor(A,C),D[A]=C)}function w(){let A=s.newAttributes,C=s.enabledAttributes;for(let R=0,L=C.length;R<L;R++)C[R]!==A[R]&&(r.disableVertexAttribArray(R),C[R]=0)}function b(A,C,R,L,D,N,F){F===!0?r.vertexAttribIPointer(A,C,R,D,N):r.vertexAttribPointer(A,C,R,L,D,N)}function M(A,C,R,L){x();let D=L.attributes,N=R.getAttributes(),F=C.defaultAttributeValues;for(let H in N){let k=N[H];if(k.location>=0){let q=D[H];if(q===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),q!==void 0){let et=q.normalized,at=q.itemSize,Ft=t.get(q);if(Ft===void 0)continue;let Z=Ft.buffer,ut=Ft.type,wt=Ft.bytesPerElement,Pt=ut===r.INT||ut===r.UNSIGNED_INT||q.gpuType===qa;if(q.isInterleavedBufferAttribute){let ct=q.data,Dt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Me=q.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Vt=0;Vt<k.locationSize;Vt++)g(k.location+Vt,ct.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Vt=0;Vt<k.locationSize;Vt++)m(k.location+Vt);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let Vt=0;Vt<k.locationSize;Vt++)b(k.location+Vt,at/k.locationSize,ut,et,Dt*wt,(Me+at/k.locationSize*Vt)*wt,Pt)}else{if(q.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)g(k.location+ct,q.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ct=0;ct<k.locationSize;ct++)m(k.location+ct);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let ct=0;ct<k.locationSize;ct++)b(k.location+ct,at/k.locationSize,ut,et,at*wt,at/k.locationSize*ct*wt,Pt)}}else if(F!==void 0){let et=F[H];if(et!==void 0)switch(et.length){case 2:r.vertexAttrib2fv(k.location,et);break;case 3:r.vertexAttrib3fv(k.location,et);break;case 4:r.vertexAttrib4fv(k.location,et);break;default:r.vertexAttrib1fv(k.location,et)}}}}w()}function E(){T();for(let A in i){let C=i[A];for(let R in C){let L=C[R];for(let D in L){let N=L[D];for(let F in N)u(N[F].object),delete N[F];delete L[D]}}delete i[A]}}function _(A){if(i[A.id]===void 0)return;let C=i[A.id];for(let R in C){let L=C[R];for(let D in L){let N=L[D];for(let F in N)u(N[F].object),delete N[F];delete L[D]}}delete i[A.id]}function v(A){for(let C in i){let R=i[C];for(let L in R){let D=R[L];if(D[A.id]===void 0)continue;let N=D[A.id];for(let F in N)u(N[F].object),delete N[F];delete D[A.id]}}}function y(A){for(let C in i){let R=i[C],L=A.isInstancedMesh===!0?A.id:0,D=R[L];if(D!==void 0){for(let N in D){let F=D[N];for(let H in F)u(F[H].object),delete F[H];delete D[N]}delete R[L],Object.keys(R).length===0&&delete i[C]}}}function T(){S(),o=!0,s!==n&&(s=n,c(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Xg(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function qg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(v){return!(v!==Mi&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let y=v===Xe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==wi&&v!==Li&&!y&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Xt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),_=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:_}}function Yg(r){let t=this,e=null,i=0,n=!1,s=!1,o=new Xi,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||n;return n=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=r.get(f);if(!n||p===null||p.length===0||s&&!m)s?u(null):c();else{let w=s?0:i,b=w*4,M=g.clippingState||null;l.value=M,M=u(p,h,b,d);for(let E=0;E!==b;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=d;b!==x;++b,M+=4)o.copy(f[b]).applyMatrix4(w,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var If=256,Zg=3,Kg=20,Jf=256,jf=16,$g=3,Jg=new B,jg=new $,or=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:o=256,position:a=Jg}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(jg));let m=new ir(i,n,u);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(If,xo(t))}_fromTexture(t,e){t.mapping===Rn||t.mapping===Kn?this._setSize(t.image.length===0?If:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ll(t,!1,!1),i=Math.log2(t)-Zg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qg(),this._integrationMaterial=t1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/jf);for(let o=0;o<=i;o++){let a=r.lodToRoughness(o,i);if(o>i-$g)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Jf*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=e1());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function Qg(){return lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jf}u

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
	`)}function t1(){return lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function e1(){return lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kg}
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
	`)}function i1(r){let t=new WeakMap,e=new WeakMap,i=null;function n(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===lo||d===co)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Mo(p.height);return x.fromEquirectangularTexture(r,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===lo||d===co,x=d===Rn||d===Kn;if(p||x){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new or(r)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let w=h.image;return p&&w&&w.height>0||x&&w&&l(w)?(i===null&&(i=new or(r)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===lo?h.mapping=Rn:d===co&&(h.mapping=Kn),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function n1(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&sn("WebGLRenderer: "+i+" extension not supported."),n}}}function s1(r,t,e,i){let n={},s=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",a),n[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],r.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let w=x!==null?x.count:m.count-1,b=m.count>=65535?Or:Br,M=new b(Math.ceil(w/3)*6,1),E=M.array;if(x!==null){let v=x.array;g=x.version;for(let y=0,T=0;y<w;y+=3){let S=v[y+0],A=v[y+1],C=v[y+2];E[T++]=S,E[T++]=A,E[T++]=A,E[T++]=C,E[T++]=C,E[T++]=S}}else{g=m.version;for(let v=0,y=0;v<w;v+=3){let T=v+0,S=v+1,A=v+2;E[y++]=T,E[y++]=S,E[y++]=S,E[y++]=A,E[y++]=A,E[y++]=T}}M.version=g;let _=s.get(p);_&&t.remove(_),s.set(p,M)}function h(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function r1(r,t,e){let i;function n(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){r.drawElements(i,h,s,f*o),e.update(h,i,1)}function c(f,h,d){d!==0&&(r.drawElementsInstanced(i,h,s,f*o,d),e.update(h,i,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];e.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function o1(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function a1(r,t,e){let i=new WeakMap,n=new Ae;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let T=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*E*4*f),v=new Dr(_,M,E,f);v.type=Li,v.needsUpdate=!0;let y=b*4;for(let S=0;S<f;S++){let A=m[S],C=g[S],R=w[S],L=M*E*4*S;for(let D=0;D<A.count;D++){let N=D*y;d===!0&&(n.fromBufferAttribute(A,D),_[L+N+0]=n.x,_[L+N+1]=n.y,_[L+N+2]=n.z,_[L+N+3]=0),p===!0&&(n.fromBufferAttribute(C,D),_[L+N+4]=n.x,_[L+N+5]=n.y,_[L+N+6]=n.z,_[L+N+7]=0),x===!0&&(n.fromBufferAttribute(R,D),_[L+N+8]=n.x,_[L+N+9]=n.y,_[L+N+10]=n.z,_[L+N+11]=R.itemSize===4?n.w:1)}}h={count:f,texture:v,size:new nt(M,E)},i.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function l1(r,t,e,i,n){let s=new WeakMap;function o(c){let u=n.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var c1={[Oc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[kc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};function h1(r,t,e,i,n,s){let o=new We(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new pe;u.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let f=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ht(u,f),d=new Tn(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,w=null,b=[],M=!1,E=performance.now();this.setSize=function(_,v){o.setSize(_,v),a!==null&&a.setSize(_,v),l!==null&&l.setSize(_,v);for(let y=0;y<b.length;y++){let T=b[y];T.setSize&&T.setSize(_,v)}},this.setEffects=function(_){b=_,M=b.length>0&&b[0].isRenderPass===!0;let v=o.width,y=o.height;b.length>0&&a===null&&(a=new We(v,y,{type:Xe,depthBuffer:!1,stencilBuffer:!1}),l=new We(v,y,{type:Xe,depthBuffer:!1,stencilBuffer:!1}));let T=n===!0&&b.some(S=>S.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Sn(v,y),s===!0&&(c.format=hn,c.type=ms)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let S=0;S<b.length;S++){let A=b[S];A.setSize&&A.setSize(v,y),T&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(_,v){if(m||_.toneMapping===Si&&b.length===0)return!1;if(w=v,v!==null){let y=v.width,T=v.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return M===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=Si,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=g,m=!0;let v=performance.now(),y=(v-E)/1e3;E=v;let T=o,S=a;for(let A=0;A<b.length;A++){let C=b[A];C.enabled!==!1&&(C.render(_,S,T,y),C.needsSwap!==!1&&(T=S,S=S===a?l:a))}if(p!==_.outputColorSpace||x!==_.toneMapping){p=_.outputColorSpace,x=_.toneMapping,f.defines={},_e.getTransfer(p)===Te&&(f.defines.SRGB_TRANSFER="");let A=c1[x];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,_.setRenderTarget(w),_.render(h,d),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Qf=new mi,td=new Sn(1,1),ed=new Gr(1),id=new Dr,nd=new xa,sd=new Hr,Lf=[],Df=[],Nf=new Float32Array(16),Ff=new Float32Array(9),Uf=new Float32Array(4);function cr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Lf[n];if(s===void 0&&(s=new Float32Array(n),Lf[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function ei(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ii(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Dl(r,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function u1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function f1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;r.uniform2fv(this.addr,t),ii(e,t)}}function d1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ei(e,t))return;r.uniform3fv(this.addr,t),ii(e,t)}}function p1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;r.uniform4fv(this.addr,t),ii(e,t)}}function m1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;Uf.set(i),r.uniformMatrix2fv(this.addr,!1,Uf),ii(e,i)}}function g1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;Ff.set(i),r.uniformMatrix3fv(this.addr,!1,Ff),ii(e,i)}}function v1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;Nf.set(i),r.uniformMatrix4fv(this.addr,!1,Nf),ii(e,i)}}function x1(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function _1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;r.uniform2iv(this.addr,t),ii(e,t)}}function y1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;r.uniform3iv(this.addr,t),ii(e,t)}}function M1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;r.uniform4iv(this.addr,t),ii(e,t)}}function b1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function S1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;r.uniform2uiv(this.addr,t),ii(e,t)}}function w1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;r.uniform3uiv(this.addr,t),ii(e,t)}}function E1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;r.uniform4uiv(this.addr,t),ii(e,t)}}function Nl(r){return r.version===0&&(r.compareFunction=nh,r.needsUpdate=!0),r}function T1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=Nl(td):s=Qf,e.setTexture2D(t||s,n)}function A1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||nd,n)}function R1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Nl(ed):s=sd,e.setTextureCube(t||s,n)}function C1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||id,n)}function P1(r){switch(r){case 5126:return u1;case 35664:return f1;case 35665:return d1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return v1;case 5124:case 35670:return x1;case 35667:case 35671:return _1;case 35668:case 35672:return y1;case 35669:case 35673:return M1;case 5125:return b1;case 36294:return S1;case 36295:return w1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}function I1(r,t){r.uniform1fv(this.addr,t)}function L1(r,t){let e=cr(t,this.size,2);r.uniform2fv(this.addr,e)}function D1(r,t){let e=cr(t,this.size,3);r.uniform3fv(this.addr,e)}function N1(r,t){let e=cr(t,this.size,4);r.uniform4fv(this.addr,e)}function F1(r,t){let e=cr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function U1(r,t){let e=cr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function B1(r,t){let e=cr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function O1(r,t){r.uniform1iv(this.addr,t)}function z1(r,t){r.uniform2iv(this.addr,t)}function k1(r,t){r.uniform3iv(this.addr,t)}function H1(r,t){r.uniform4iv(this.addr,t)}function G1(r,t){r.uniform1uiv(this.addr,t)}function V1(r,t){r.uniform2uiv(this.addr,t)}function W1(r,t){r.uniform3uiv(this.addr,t)}function X1(r,t){r.uniform4uiv(this.addr,t)}function q1(r,t,e){let i=this.cache,n=t.length,s=Dl(e,n);ei(i,s)||(r.uniform1iv(this.addr,s),ii(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Nl(td):o=Qf;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,s[a])}function Y1(r,t,e){let i=this.cache,n=t.length,s=Dl(e,n);ei(i,s)||(r.uniform1iv(this.addr,s),ii(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||nd,s[o])}function Z1(r,t,e){let i=this.cache,n=t.length,s=Dl(e,n);ei(i,s)||(r.uniform1iv(this.addr,s),ii(i,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Nl(ed):o=sd;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,s[a])}function K1(r,t,e){let i=this.cache,n=t.length,s=Dl(e,n);ei(i,s)||(r.uniform1iv(this.addr,s),ii(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||id,s[o])}function $1(r){switch(r){case 5126:return I1;case 35664:return L1;case 35665:return D1;case 35666:return N1;case 35674:return F1;case 35675:return U1;case 35676:return B1;case 5124:case 35670:return O1;case 35667:case 35671:return z1;case 35668:case 35672:return k1;case 35669:case 35673:return H1;case 5125:return G1;case 36294:return V1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return K1}}var Mh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=P1(e.type)}},bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$1(e.type)}},Sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Bf(r,t){r.seq.push(t),r.map[t.id]=t}function J1(r,t,e){let i=r.name,n=i.length;for(xh.lastIndex=0;;){let s=xh.exec(i),o=xh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Bf(e,c===void 0?new Mh(a,r,t):new bh(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new Sh(a),Bf(e,f)),e=f}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);J1(a,l,this)}let n=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Of(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var j1=37297,Q1=0;function tv(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var zf=new ee;function ev(r){_e._getMatrix(zf,_e.workingColorSpace,r);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(r)){case Lr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function kf(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+tv(r.getShaderSource(t),a)}else return s}function iv(r,t){let e=ev(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nv={[Oc]:"Linear",[zc]:"Reinhard",[kc]:"Cineon",[Hc]:"ACESFilmic",[Vc]:"AgX",[Wc]:"Neutral",[Gc]:"Custom"};function sv(r,t){let e=nv[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new B;function rv(){_e.getLuminanceCoefficients(Pl);let r=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function av(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lv(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function yo(r){return r!==""}function Hf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(r){return r.replace(cv,hv)}function hv(r,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wh(e)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(r){return r.replace(uv,fv)}function fv(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Wf(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var dv={[Zi]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function pv(r){return dv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mv={[Kn]:"ENVMAP_MODE_REFRACTION"};function gv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vv={[Wa]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function xv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":vv[r.combine]||"ENVMAP_BLENDING_NONE"}function _v(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=pv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gv(e),f=xv(e),h=ov(e),d=av(s),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(yo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(x=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?ce.tonemapping_pars_fragment:"",e.toneMapping!==Si?sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,iv("linearToOutputTexel",e.outputColorSpace),rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),o=wh(o),o=Hf(o,e),o=Gf(o,e),a=wh(a),a=Hf(a,e),a=Gf(a,e),o=Vf(o),a=Vf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=g+x+o,b=g+m+a,M=Of(n,n.VERTEX_SHADER,w),E=Of(n,n.FRAGMENT_SHADER,b);n.attachShader(p,M),n.attachShader(p,E),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function _(S){if(r.debug.checkShaderErrors){let A=n.getProgramInfoLog(p)||"",C=n.getShaderInfoLog(M)||"",R=n.getShaderInfoLog(E)||"",L=A.trim(),D=C.trim(),N=R.trim(),F=!0,H=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,M,E);else{let k=kf(n,M,"vertex"),q=kf(n,E,"fragment");Zt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+L+`
`+k+`
`+q)}else L!==""?Xt("WebGLProgram: Program Info Log:",L):(D===""||N==="")&&(H=!1);H&&(S.diagnostics={runnable:F,programLog:L,vertexShader:{log:D,prefix:x},fragmentShader:{log:N,prefix:m}})}n.deleteShader(M),n.deleteShader(E),v=new rr(n,p),y=lv(n,p)}let v;this.getUniforms=function(){return v===void 0&&_(this),v};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(p,j1)),T},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var yv=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Th(t),e.set(t,i)),i}},Th=class{constructor(t){this.id=yv++,this.code=t,this.usedTimes=0}};function Mv(r){return r===$n||r===mo||r===go}function bv(r,t,e,i,n,s){let o=new Nr,a=new Eh,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,T,S,A,C){let R=S.fog,L=A.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?S.environment:null,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=t.get(v.envMap||D,N),H=h[v.type],k=i.precision;v.precision!==null&&(k=i.getMaxPrecision(v.precision),k!==v.precision&&Xt("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,et=q!==void 0?q.length:0,at=0;L.morphAttributes.position!==void 0&&(at=1),L.morphAttributes.normal!==void 0&&(at=2),L.morphAttributes.color!==void 0&&(at=3);let Ft,Z,ut,wt;if(H){let At=fn[H];Ft=At.vertexShader,Z=At.fragmentShader}else{Ft=v.vertexShader,Z=v.fragmentShader;let At=a.getVertexShaderStage(v),ae=a.getFragmentShaderStage(v);a.update(v,At,ae),ut=At.id,wt=ae.id}let Pt=r.getRenderTarget(),ct=r.state.buffers.depth.getReversed(),Dt=A.isInstancedMesh===!0,Me=A.isBatchedMesh===!0,Vt=!!v.map,re=!!v.matcap,ge=!!F,it=ge&&F.isPMREMTexture===!0,vt=!!v.aoMap,pt=!!v.lightMap,It=!!v.bumpMap&&v.wireframe===!1,St=!!v.normalMap,ie=!!v.displacementMap,kt=!!v.emissiveMap,ue=!!v.metalnessMap,ve=!!v.roughnessMap,Se=v.anisotropy>0,V=v.clearcoat>0,Ze=v.diffuseRoughness>0,fe=v.dispersion>0,Re=v.retroreflectivity>0,mt=v.iridescence>0,Ge=v.sheen>0,qt=v.transmission>0,te=Se&&!!v.anisotropyMap,U=V&&!!v.clearcoatMap,P=V&&!!v.clearcoatNormalMap,W=V&&!!v.clearcoatRoughnessMap,st=Ze&&!!v.diffuseRoughnessMap,tt=mt&&!!v.iridescenceMap,gt=mt&&!!v.iridescenceThicknessMap,yt=Ge&&!!v.sheenColorMap,j=Ge&&!!v.sheenRoughnessMap,Q=!!v.specularMap,xt=!!v.specularColorMap,Nt=!!v.specularIntensityMap,z=qt&&!!v.transmissionMap,J=qt&&!!v.thicknessMap,rt=!!v.gradientMap,dt=!!v.alphaMap,Et=v.alphaTest>0,Tt=!!v.alphaHash,$t=!!v.extensions,ot=Si;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ot=r.toneMapping);let oe=it?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,zt={shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:Ft,fragmentShader:Z,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:wt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:Me,batchingColor:Me&&A._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&A.instanceColor!==null,instancingMorph:Dt&&A.morphTexture!==null,outputColorSpace:Pt===null?r.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Vt,matcap:re,envMap:ge,envMapMode:ge&&F.mapping,envMapPMREM:it,envMapMaxLod:it?oe.length-1:null,envMapSize:it?oe[0].width:null,aoMap:vt,lightMap:pt,bumpMap:It,normalMap:St,displacementMap:ie,emissiveMap:kt,normalMapObjectSpace:St&&v.normalMapType===af,normalMapTangentSpace:St&&v.normalMapType===vo,packedNormalMap:St&&v.normalMapType===vo&&Mv(v.normalMap.format),metalnessMap:ue,roughnessMap:ve,anisotropy:Se,anisotropyMap:te,clearcoat:V,clearcoatMap:U,clearcoatNormalMap:P,clearcoatRoughnessMap:W,diffuseRoughness:Ze,diffuseRoughnessMap:st,dispersion:fe,retroreflection:Re,iridescence:mt,iridescenceMap:tt,iridescenceThicknessMap:gt,sheen:Ge,sheenColorMap:yt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:xt,specularIntensityMap:Nt,transmission:qt,transmissionMap:z,thicknessMap:J,gradientMap:rt,opaque:v.transparent===!1&&v.blending===Yn&&v.alphaToCoverage===!1,alphaMap:dt,alphaTest:Et,alphaHash:Tt,combine:v.combine,mapUv:Vt&&d(v.map.channel),aoMapUv:vt&&d(v.aoMap.channel),lightMapUv:pt&&d(v.lightMap.channel),bumpMapUv:It&&d(v.bumpMap.channel),normalMapUv:St&&d(v.normalMap.channel),displacementMapUv:ie&&d(v.displacementMap.channel),emissiveMapUv:kt&&d(v.emissiveMap.channel),metalnessMapUv:ue&&d(v.metalnessMap.channel),roughnessMapUv:ve&&d(v.roughnessMap.channel),anisotropyMapUv:te&&d(v.anisotropyMap.channel),clearcoatMapUv:U&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:Q&&d(v.specularMap.channel),specularColorMapUv:xt&&d(v.specularColorMap.channel),specularIntensityMapUv:Nt&&d(v.specularIntensityMap.channel),transmissionMapUv:z&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:dt&&d(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(St||Se),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(Vt||dt),fog:!!R,useFog:v.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&St===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:at,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(At=>At.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&T.length>0,shadowMapType:r.shadowMap.type,toneMapping:ot,decodeVideoTexture:Vt&&v.map.isVideoTexture===!0&&_e.getTransfer(v.map.colorSpace)===Te,decodeVideoTextureEmissive:kt&&v.emissiveMap.isVideoTexture===!0&&_e.getTransfer(v.emissiveMap.colorSpace)===Te,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===we,flipSided:v.side===hi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function x(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)y.push(T),y.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(m(y,v),g(y,v)),y.push(v.customProgramCacheKey),y.join()}function m(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function g(v,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function w(v){let y=h[v.type],T;if(y){let S=fn[y];T=_s.clone(S.uniforms)}else T=v.uniforms;return T}function b(v,y){let T=u.get(y);return T!==void 0?++T.usedTimes:(T=new _v(r,y,v,n),c.push(T),u.set(y,T)),T}function M(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function _(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:w,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:_}}function Sv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function wv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Xf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function qf(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,x,m,g){let w=r[t];return w===void 0?(w={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},r[t]=w):(w.id=h.id,w.object=h,w.geometry=d,w.material=p,w.materialVariant=o(h),w.groupOrder=x,w.renderOrder=h.renderOrder,w.z=m,w.group=g),t++,w}function l(h,d,p,x,m,g,w){w.reversedDepth===!0&&(m=-m);let b=a(h,d,p,x,m,g);p.transmission>0?i.push(b):p.transparent===!0?n.push(b):e.push(b)}function c(h,d,p,x,m,g){let w=a(h,d,p,x,m,g);p.transmission>0?i.unshift(w):p.transparent===!0?n.unshift(w):e.unshift(w)}function u(h,d){e.length>1&&e.sort(h||wv),i.length>1&&i.sort(d||Xf),n.length>1&&n.sort(d||Xf)}function f(){for(let h=t,d=r.length;h<d;h++){let p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:f,sort:u}}function Ev(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new qf,r.set(i,[o])):n>=s.length?(o=new qf,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Tv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new $};break;case"SpotLight":e={position:new B,direction:new B,color:new $,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new $,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new $,groundColor:new $};break;case"RectAreaLight":e={color:new $,position:new B,halfWidth:new B,halfHeight:new B};break}return r[t.id]=e,e}}}function Av(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Rv=0;function Cv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Pv(r){let t=new Tv,e=Av(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new B,s=new Jt,o=new Jt;function a(c){let u=0,f=0,h=0,d=0,p=0,x=0,m=0,g=0,w=0,b=0,M=0,E=0,_=0,v=0,y=0,T=0;c.sort(Cv);for(let A=0,C=c.length;A<C;A++){let R=c[A],L=R.color,D=R.intensity,N=R.distance,F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===$n?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=L.r*D,f+=L.g*D,h+=L.b*D;else if(R.isSunLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,q=e.get(R);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=F;let et=k.getViewportCount();for(let at=0;at<et;at++)i.sunShadowMatrix[x+at]=k.getMatrix(at),i.sunShadowCascade[x+at]=k._cascadeData[at];x+=et,p++}i.sun[d]=H,d++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,q=e.get(R);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=R.shadow.matrix,E++}i.directional[m]=H,m++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(L).multiplyScalar(D),H.distance=N,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[w]=H;let k=R.shadow;if(R.map&&(i.spotLightMap[y]=R.map,y++,k.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[w]=k.matrix,R.castShadow){let q=e.get(R);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,i.spotShadow[w]=q,i.spotShadowMap[w]=F,v++}w++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(L).multiplyScalar(D),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[b]=H,b++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let k=R.shadow,q=e.get(R);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,q.shadowCameraNear=k.camera.near,q.shadowCameraFar=k.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=R.shadow.matrix,_++}i.point[g]=H,g++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(D),H.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[M]=H,M++}}b>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let S=i.hash;(S.sunLength!==d||S.directionalLength!==m||S.pointLength!==g||S.spotLength!==w||S.rectAreaLength!==b||S.hemiLength!==M||S.numSunShadows!==p||S.numDirectionalShadows!==E||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=m,i.spot.length=w,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,S.sunLength=d,S.directionalLength=m,S.pointLength=g,S.spotLength=w,S.rectAreaLength=b,S.hemiLength=M,S.numSunShadows=p,S.numDirectionalShadows=E,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,i.version=Rv++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let w=0,b=c.length;w<b;w++){let M=c[w];if(M.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),h++}else if(M.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Yf(r){let t=new Pv(r),e=[],i=[],n=[];function s(f){u.camera=f,e.length=0,i.length=0,n.length=0}function o(f){f.isLightProbeGrid?n.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),n.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Iv(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new Yf(r),t.set(n,[a])):s>=o.length?(a=new Yf(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`,Nv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Fv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Zf=new Jt,_o=new B,_h=new B;function Uv(r,t,e){let i=new Hn,n=new nt,s=new nt,o=new Ae,a=new Pa,l=new Ia,c={},u=e.maxTextureSize,f={[qn]:hi,[hi]:qn,[we]:we},h=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new pe;p.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zi;let g=this.type;this.render=function(_,v,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===zu&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zi);let T=r.getRenderTarget(),S=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),C=r.state;C.setBlending(An),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=g!==this.type;R&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=_.length;L<D;L++){let N=_[L],F=N.shadow;if(F===void 0){Xt("WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);let H=F.getFrameExtents();n.multiply(H),s.copy(F.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/H.x),n.x=s.x*H.x,F.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/H.y),n.y=s.y*H.y,F.mapSize.y=s.y));let k=r.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||R===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===nr){if(N.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new We(n.x,n.y,{format:$n,type:Xe,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),F.map.texture.name=N.name+".shadowMap",F.map.depthTexture=new Sn(n.x,n.y,Li),F.map.depthTexture.name=N.name+".shadowMapDepth",F.map.depthTexture.format=rn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ke,F.map.depthTexture.magFilter=ke}else N.isPointLight?(F.map=new Mo(n.x),F.map.depthTexture=new Gr(n.x,Ki)):(F.map=new We(n.x,n.y),F.map.depthTexture=new Sn(n.x,n.y,Ki)),F.map.depthTexture.name=N.name+".shadowMap",F.map.depthTexture.format=rn,this.type===Zi?(F.map.depthTexture.compareFunction=k?ih:eh,F.map.depthTexture.minFilter=Qe,F.map.depthTexture.magFilter=Qe):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ke,F.map.depthTexture.magFilter=ke);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==n.x||F.map.height!==n.y)&&F.map.setSize(n.x,n.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();N.isPointLight!==!0&&F.updateMatrices(N,y);let et=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let at=0;at<q;at++){let Ft=F.getCamera(at);if(N.isPointLight){let Z=F.camera,ut=F.matrix,wt=N.distance||Z.far;wt!==Z.far&&(Z.far=wt,Z.updateProjectionMatrix()),_o.setFromMatrixPosition(N.matrixWorld),Z.position.copy(_o),_h.copy(Z.position),_h.add(Nv[at]),Z.up.copy(Fv[at]),Z.lookAt(_h),Z.updateMatrixWorld(),ut.makeTranslation(-_o.x,-_o.y,-_o.z),Zf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Zf,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)r.setRenderTarget(F.map,at),r.clear();else{at===0&&(r.setRenderTarget(F.map),r.clear());let Z=F.getViewport(at);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),C.viewport(o)}i=F.getFrustum(at),M(v,y,Ft,N,et,this.type)}F.isPointLightShadow!==!0&&this.type===nr&&w(F,y),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(T,S,A)};function w(_,v){let y=t.update(x);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new We(n.x,n.y,{format:$n,type:Xe}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,r.setRenderTarget(_.mapPass),r.clear(),r.renderBufferDirect(v,null,y,h,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,r.setRenderTarget(_.map),r.clear(),r.renderBufferDirect(v,null,y,d,x,null)}function b(_,v,y,T){let S=null,A=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)S=A;else if(S=y.isPointLight===!0?l:a,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=S.uuid,R=v.uuid,L=c[C];L===void 0&&(L={},c[C]=L);let D=L[R];D===void 0&&(D=S.clone(),L[R]=D,v.addEventListener("dispose",E)),S=D}if(S.visible=v.visible,S.wireframe=v.wireframe,T===nr?S.side=v.shadowSide!==null?v.shadowSide:v.side:S.side=v.shadowSide!==null?v.shadowSide:f[v.side],S.alphaMap=v.alphaMap,S.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,S.map=v.map,S.clipShadows=v.clipShadows,S.clippingPlanes=v.clippingPlanes,S.clipIntersection=v.clipIntersection,S.displacementMap=v.displacementMap,S.displacementScale=v.displacementScale,S.displacementBias=v.displacementBias,S.wireframeLinewidth=v.wireframeLinewidth,S.linewidth=v.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=r.properties.get(S);C.light=y}return S}function M(_,v,y,T,S,A){if(_.visible===!1)return;if(_.layers.test(S)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&A===nr)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let L=t.update(_),D=_.material;if(Array.isArray(D)){let N=L.groups;for(let F=0,H=N.length;F<H;F++){let k=N[F],q=D[k.materialIndex];if(q&&q.visible){let et=b(_,q,T,A);_.onBeforeShadow(r,_,v,y,L,et,k),r.renderBufferDirect(y,null,L,et,_,k),_.onAfterShadow(r,_,v,y,L,et,k)}}}else if(D.visible){let N=b(_,D,T,A);_.onBeforeShadow(r,_,v,y,L,N,null),r.renderBufferDirect(y,null,L,N,_,null),_.onAfterShadow(r,_,v,y,L,N,null)}}let R=_.children;for(let L=0,D=R.length;L<D;L++)M(R[L],v,y,T,S,A)}function E(_){_.target.removeEventListener("dispose",E);for(let y in c){let T=c[y],S=_.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function Bv(r,t){function e(){let z=!1,J=new Ae,rt=null,dt=new Ae(0,0,0,0);return{setMask:function(Et){rt!==Et&&!z&&(r.colorMask(Et,Et,Et,Et),rt=Et)},setLocked:function(Et){z=Et},setClear:function(Et,Tt,$t,ot,oe){oe===!0&&(Et*=ot,Tt*=ot,$t*=ot),J.set(Et,Tt,$t,ot),dt.equals(J)===!1&&(r.clearColor(Et,Tt,$t,ot),dt.copy(J))},reset:function(){z=!1,rt=null,dt.set(-1,0,0,0)}}}function i(){let z=!1,J=!1,rt=null,dt=null,Et=null;return{setReversed:function(Tt){if(J!==Tt){let $t=t.get("EXT_clip_control");Tt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),J=Tt;let ot=Et;Et=null,this.setClear(ot)}},getReversed:function(){return J},setTest:function(Tt){Tt?ct(r.DEPTH_TEST):Dt(r.DEPTH_TEST)},setMask:function(Tt){rt!==Tt&&!z&&(r.depthMask(Tt),rt=Tt)},setFunc:function(Tt){if(J&&(Tt=xf[Tt]),dt!==Tt){switch(Tt){case ca:r.depthFunc(r.NEVER);break;case ha:r.depthFunc(r.ALWAYS);break;case ua:r.depthFunc(r.LESS);break;case Bs:r.depthFunc(r.LEQUAL);break;case fa:r.depthFunc(r.EQUAL);break;case da:r.depthFunc(r.GEQUAL);break;case Os:r.depthFunc(r.GREATER);break;case pa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}dt=Tt}},setLocked:function(Tt){z=Tt},setClear:function(Tt){Et!==Tt&&(Et=Tt,J&&(Tt=1-Tt),r.clearDepth(Tt))},reset:function(){z=!1,rt=null,dt=null,Et=null,J=!1}}}function n(){let z=!1,J=null,rt=null,dt=null,Et=null,Tt=null,$t=null,ot=null,oe=null;return{setTest:function(zt){z||(zt?ct(r.STENCIL_TEST):Dt(r.STENCIL_TEST))},setMask:function(zt){J!==zt&&!z&&(r.stencilMask(zt),J=zt)},setFunc:function(zt,At,ae){(rt!==zt||dt!==At||Et!==ae)&&(r.stencilFunc(zt,At,ae),rt=zt,dt=At,Et=ae)},setOp:function(zt,At,ae){(Tt!==zt||$t!==At||ot!==ae)&&(r.stencilOp(zt,At,ae),Tt=zt,$t=At,ot=ae)},setLocked:function(zt){z=zt},setClear:function(zt){oe!==zt&&(r.clearStencil(zt),oe=zt)},reset:function(){z=!1,J=null,rt=null,dt=null,Et=null,Tt=null,$t=null,ot=null,oe=null}}}let s=new e,o=new i,a=new n,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,w=null,b=null,M=null,E=null,_=null,v=null,y=new $(0,0,0),T=0,S=!1,A=null,C=null,R=null,L=null,D=null,N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=H>=2);let q=null,et={},at=r.getParameter(r.SCISSOR_BOX),Ft=r.getParameter(r.VIEWPORT),Z=new Ae().fromArray(at),ut=new Ae().fromArray(Ft);function wt(z,J,rt,dt){let Et=new Uint8Array(4),Tt=r.createTexture();r.bindTexture(z,Tt),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $t=0;$t<rt;$t++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(J,0,r.RGBA,1,1,dt,0,r.RGBA,r.UNSIGNED_BYTE,Et):r.texImage2D(J+$t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Et);return Tt}let Pt={};Pt[r.TEXTURE_2D]=wt(r.TEXTURE_2D,r.TEXTURE_2D,1),Pt[r.TEXTURE_CUBE_MAP]=wt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[r.TEXTURE_2D_ARRAY]=wt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Pt[r.TEXTURE_3D]=wt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(r.DEPTH_TEST),o.setFunc(Bs),St(!1),ie(Fc),ct(r.CULL_FACE),pt(An);function ct(z){u[z]!==!0&&(r.enable(z),u[z]=!0)}function Dt(z){u[z]!==!1&&(r.disable(z),u[z]=!1)}function Me(z,J){return z===r.FRAMEBUFFER?h[r.DRAW_FRAMEBUFFER]===J&&h[r.READ_FRAMEBUFFER]===J?!1:(r.bindFramebuffer(r.FRAMEBUFFER,J),h[r.DRAW_FRAMEBUFFER]=J,h[r.READ_FRAMEBUFFER]=J,!0):h[z]===J?!1:(r.bindFramebuffer(z,J),h[z]=J,!0)}function Vt(z){return z===r.FRAMEBUFFER&&(z=r.DRAW_FRAMEBUFFER),h[z]||null}function re(z,J){let rt=p,dt=!1;if(z){rt=d.get(J),rt===void 0&&(rt=[],d.set(J,rt));let Et=z.textures;if(rt.length!==Et.length||rt[0]!==r.COLOR_ATTACHMENT0){for(let Tt=0,$t=Et.length;Tt<$t;Tt++)rt[Tt]=r.COLOR_ATTACHMENT0+Tt;rt.length=Et.length,dt=!0}}else rt[0]!==r.BACK&&(rt[0]=r.BACK,dt=!0);dt&&r.drawBuffers(rt)}function ge(z){return x!==z?(r.useProgram(z),x=z,!0):!1}let it={[ps]:r.FUNC_ADD,[ku]:r.FUNC_SUBTRACT,[Hu]:r.FUNC_REVERSE_SUBTRACT};it[Gu]=r.MIN,it[Vu]=r.MAX;let vt={[Wu]:r.ZERO,[oo]:r.ONE,[Xu]:r.SRC_COLOR,[ao]:r.SRC_ALPHA,[Ju]:r.SRC_ALPHA_SATURATE,[Ku]:r.DST_COLOR,[Yu]:r.DST_ALPHA,[qu]:r.ONE_MINUS_SRC_COLOR,[Zn]:r.ONE_MINUS_SRC_ALPHA,[$u]:r.ONE_MINUS_DST_COLOR,[Zu]:r.ONE_MINUS_DST_ALPHA,[ju]:r.CONSTANT_COLOR,[Qu]:r.ONE_MINUS_CONSTANT_COLOR,[tf]:r.CONSTANT_ALPHA,[ef]:r.ONE_MINUS_CONSTANT_ALPHA};function pt(z,J,rt,dt,Et,Tt,$t,ot,oe,zt){if(z===An){m===!0&&(Dt(r.BLEND),m=!1);return}if(m===!1&&(ct(r.BLEND),m=!0),z!==ds){if(z!==g||zt!==S){if((w!==ps||E!==ps)&&(r.blendEquation(r.FUNC_ADD),w=ps,E=ps),zt)switch(z){case Yn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ro:r.blendFunc(r.ONE,r.ONE);break;case Uc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Bc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Zt("WebGLState: Invalid blending: ",z);break}else switch(z){case Yn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ro:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Uc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",z);break}b=null,M=null,_=null,v=null,y.set(0,0,0),T=0,g=z,S=zt}return}Et=Et||J,Tt=Tt||rt,$t=$t||dt,(J!==w||Et!==E)&&(r.blendEquationSeparate(it[J],it[Et]),w=J,E=Et),(rt!==b||dt!==M||Tt!==_||$t!==v)&&(r.blendFuncSeparate(vt[rt],vt[dt],vt[Tt],vt[$t]),b=rt,M=dt,_=Tt,v=$t),(ot.equals(y)===!1||oe!==T)&&(r.blendColor(ot.r,ot.g,ot.b,oe),y.copy(ot),T=oe),g=z,S=!1}function It(z,J){z.side===we?Dt(r.CULL_FACE):ct(r.CULL_FACE);let rt=z.side===hi;J&&(rt=!rt),St(rt),z.blending===Yn&&z.transparent===!1?pt(An):pt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let dt=z.stencilWrite;a.setTest(dt),dt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ue(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):Dt(r.SAMPLE_ALPHA_TO_COVERAGE)}function St(z){A!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),A=z)}function ie(z){z!==Bu?(ct(r.CULL_FACE),z!==C&&(z===Fc?r.cullFace(r.BACK):z===Ou?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Dt(r.CULL_FACE),C=z}function kt(z){z!==R&&(F&&r.lineWidth(z),R=z)}function ue(z,J,rt){z?(ct(r.POLYGON_OFFSET_FILL),(L!==J||D!==rt)&&(L=J,D=rt,o.getReversed()&&(J=-J,rt=-rt),r.polygonOffset(J,rt))):Dt(r.POLYGON_OFFSET_FILL)}function ve(z){z?ct(r.SCISSOR_TEST):Dt(r.SCISSOR_TEST)}function Se(z){z===void 0&&(z=r.TEXTURE0+N-1),q!==z&&(r.activeTexture(z),q=z)}function V(z,J,rt){rt===void 0&&(q===null?rt=r.TEXTURE0+N-1:rt=q);let dt=et[rt];dt===void 0&&(dt={type:void 0,texture:void 0},et[rt]=dt),(dt.type!==z||dt.texture!==J)&&(q!==rt&&(r.activeTexture(rt),q=rt),r.bindTexture(z,J||Pt[z]),dt.type=z,dt.texture=J)}function Ze(){let z=et[q];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function fe(){try{r.compressedTexImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function Re(){try{r.compressedTexImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function mt(){try{r.texSubImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function Ge(){try{r.texSubImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function qt(){try{r.compressedTexSubImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function te(){try{r.compressedTexSubImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function U(){try{r.texStorage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function P(){try{r.texStorage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function W(){try{r.texImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function st(){try{r.texImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function tt(z){return f[z]!==void 0?f[z]:r.getParameter(z)}function gt(z,J){f[z]!==J&&(r.pixelStorei(z,J),f[z]=J)}function yt(z){Z.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),Z.copy(z))}function j(z){ut.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),ut.copy(z))}function Q(z,J){let rt=c.get(J);rt===void 0&&(rt=new WeakMap,c.set(J,rt));let dt=rt.get(z);dt===void 0&&(dt=r.getUniformBlockIndex(J,z.name),r.uniformBlockBinding(J,dt,dt),rt.set(z,dt))}function xt(z,J,rt){let Et=c.get(J).get(z);l[Et]!==rt&&(r.bindBufferBase(r.UNIFORM_BUFFER,Et,rt),l[Et]=rt)}function Nt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},f={},q=null,et={},h={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,w=null,b=null,M=null,E=null,_=null,v=null,y=new $(0,0,0),T=0,S=!1,A=null,C=null,R=null,L=null,D=null,Z.set(0,0,r.canvas.width,r.canvas.height),ut.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ct,disable:Dt,bindFramebuffer:Me,getBoundFramebuffer:Vt,drawBuffers:re,useProgram:ge,setBlending:pt,setMaterial:It,setFlipSided:St,setCullFace:ie,setLineWidth:kt,setPolygonOffset:ue,setScissorTest:ve,activeTexture:Se,bindTexture:V,unbindTexture:Ze,compressedTexImage2D:fe,compressedTexImage3D:Re,texImage2D:W,texImage3D:st,pixelStorei:gt,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:xt,texStorage2D:U,texStorage3D:P,texSubImage2D:mt,texSubImage3D:Ge,compressedTexSubImage2D:qt,compressedTexSubImage3D:te,scissor:yt,viewport:j,reset:Nt}}function Ov(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(U=>p.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,P){return m?new OffscreenCanvas(U,P):Hs("canvas")}function w(U,P,W){let st=1,tt=te(U);if((tt.width>W||tt.height>W)&&(st=W/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let gt=Math.floor(st*tt.width),yt=Math.floor(st*tt.height);h===void 0&&(h=g(gt,yt));let j=P?g(gt,yt):h;return j.width=gt,j.height=yt,j.getContext("2d").drawImage(U,0,0,gt,yt),Xt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+gt+"x"+yt+")."),j}else return"data"in U&&Xt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),U;return U}function b(U){return U.type===Li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function M(U){r.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?r.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(U,P,W,st,tt,gt=!1){if(U!==null){if(r[U]!==void 0)return r[U];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let yt;st&&(yt=t.get("EXT_texture_norm16"),yt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=P;if(P===r.RED&&(W===r.FLOAT&&(j=r.R32F),W===r.HALF_FLOAT&&(j=r.R16F),W===r.UNSIGNED_BYTE&&(j=r.R8),W===r.UNSIGNED_SHORT&&yt&&(j=yt.R16_EXT),W===r.SHORT&&yt&&(j=yt.R16_SNORM_EXT)),P===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.R8UI),W===r.UNSIGNED_SHORT&&(j=r.R16UI),W===r.UNSIGNED_INT&&(j=r.R32UI),W===r.BYTE&&(j=r.R8I),W===r.SHORT&&(j=r.R16I),W===r.INT&&(j=r.R32I)),P===r.RG&&(W===r.FLOAT&&(j=r.RG32F),W===r.HALF_FLOAT&&(j=r.RG16F),W===r.UNSIGNED_BYTE&&(j=r.RG8),W===r.UNSIGNED_SHORT&&yt&&(j=yt.RG16_EXT),W===r.SHORT&&yt&&(j=yt.RG16_SNORM_EXT)),P===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RG8UI),W===r.UNSIGNED_SHORT&&(j=r.RG16UI),W===r.UNSIGNED_INT&&(j=r.RG32UI),W===r.BYTE&&(j=r.RG8I),W===r.SHORT&&(j=r.RG16I),W===r.INT&&(j=r.RG32I)),P===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RGB8UI),W===r.UNSIGNED_SHORT&&(j=r.RGB16UI),W===r.UNSIGNED_INT&&(j=r.RGB32UI),W===r.BYTE&&(j=r.RGB8I),W===r.SHORT&&(j=r.RGB16I),W===r.INT&&(j=r.RGB32I)),P===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),W===r.UNSIGNED_INT&&(j=r.RGBA32UI),W===r.BYTE&&(j=r.RGBA8I),W===r.SHORT&&(j=r.RGBA16I),W===r.INT&&(j=r.RGBA32I)),P===r.RGB&&(W===r.UNSIGNED_SHORT&&yt&&(j=yt.RGB16_EXT),W===r.SHORT&&yt&&(j=yt.RGB16_SNORM_EXT),W===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(j=r.R11F_G11F_B10F)),P===r.RGBA){let Q=gt?Lr:_e.getTransfer(tt);W===r.FLOAT&&(j=r.RGBA32F),W===r.HALF_FLOAT&&(j=r.RGBA16F),W===r.UNSIGNED_BYTE&&(j=Q===Te?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT&&yt&&(j=yt.RGBA16_EXT),W===r.SHORT&&yt&&(j=yt.RGBA16_SNORM_EXT),W===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(U,P){let W;return U?P===null||P===Ki||P===ms?W=r.DEPTH24_STENCIL8:P===Li?W=r.DEPTH32F_STENCIL8:P===sr&&(W=r.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ki||P===ms?W=r.DEPTH_COMPONENT24:P===Li?W=r.DEPTH_COMPONENT32F:P===sr&&(W=r.DEPTH_COMPONENT16),W}function y(U,P){return b(U)===!0||U.isFramebufferTexture&&U.minFilter!==ke&&U.minFilter!==Qe?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function T(U){let P=new WeakRef(U);i.get(U).__ref=P,p.add(P),x.register(U,P,P)}function S(U){let P=i.get(U).__ref;P!==void 0&&(p.delete(P),x.unregister(P))}function A(U){R(U.target)}function C(U){L(U.target)}function R(U){U.removeEventListener("dispose",A),S(U),N(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&f.delete(U)}function L(U){U.removeEventListener("dispose",C),S(U),H(U)}function D(){for(let U of p){let P=U.deref();P!==void 0&&(P.isRenderTarget===!0?L(P):R(P))}p.clear(),f.clear()}function N(U){let P=i.get(U);if(P.__webglInit===void 0)return;let W=U.source,st=d.get(W);if(st){let tt=st[P.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&F(U),Object.keys(st).length===0&&d.delete(W)}i.remove(U)}function F(U){let P=i.get(U);r.deleteTexture(P.__webglTexture);let W=U.source,st=d.get(W);delete st[P.__cacheKey],o.memory.textures--}function H(U){let P=i.get(U);P.__depthDisposeCallback&&P.__depthDisposeCallback();let W=U.depthTexture;if(W&&W.renderTarget===U&&R(W),U.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(P.__webglFramebuffer[tt]))for(let gt=0;gt<P.__webglFramebuffer[tt].length;gt++)r.deleteFramebuffer(P.__webglFramebuffer[tt][gt]);else r.deleteFramebuffer(P.__webglFramebuffer[tt]);P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer[tt])}else{if(Array.isArray(P.__webglFramebuffer))for(let tt=0;tt<P.__webglFramebuffer.length;tt++)r.deleteFramebuffer(P.__webglFramebuffer[tt]);else r.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&r.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let tt=0;tt<P.__webglColorRenderbuffer.length;tt++)P.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(P.__webglColorRenderbuffer[tt]);P.__webglDepthRenderbuffer&&r.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let st=U.textures;for(let tt=0,gt=st.length;tt<gt;tt++){let yt=i.get(st[tt]);yt.__webglTexture&&(r.deleteTexture(yt.__webglTexture),o.memory.textures--),i.remove(st[tt])}i.remove(U)}let k=0;function q(){k=0}function et(){return k}function at(U){k=U}function Ft(){let U=k;return U>=n.maxTextures&&Xt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,U}function Z(U){let P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.mipmapsAutoUpdate),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function ut(U,P){let W=i.get(U);if(U.isVideoTexture&&Ge(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&W.__version!==U.version){let st=U.image;if(st===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(W,U,P);return}}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+P)}function wt(U,P){let W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){pt(W,U,P);return}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+P)}function Pt(U,P){let W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){pt(W,U,P);return}e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+P)}function ct(U,P){let W=i.get(U);if(U.version>0&&W.__version!==U.version){It(W,U,P);return}e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+P)}let Dt={[kn]:r.REPEAT,[nn]:r.CLAMP_TO_EDGE,[zs]:r.MIRRORED_REPEAT},Me={[ke]:r.NEAREST,[Xa]:r.NEAREST_MIPMAP_NEAREST,[qc]:r.NEAREST_MIPMAP_LINEAR,[Qe]:r.LINEAR,[rf]:r.LINEAR_MIPMAP_NEAREST,[Cn]:r.LINEAR_MIPMAP_LINEAR},Vt={[cf]:r.NEVER,[nh]:r.ALWAYS,[hf]:r.LESS,[eh]:r.LEQUAL,[uf]:r.EQUAL,[ih]:r.GEQUAL,[ff]:r.GREATER,[df]:r.NOTEQUAL};function re(U,P){let W=P.magFilter,st=P.minFilter;if(P.type===Li&&P.format!==rn&&P.format!==hn&&t.has("OES_texture_float_linear")===!1&&((W!==ke||st!==ke&&st!==Xa)&&sn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=ke,st=st!==ke&&st!==Qe&&P.mipmaps.length>0?Xa:ke),r.texParameteri(U,r.TEXTURE_WRAP_S,Dt[P.wrapS]),r.texParameteri(U,r.TEXTURE_WRAP_T,Dt[P.wrapT]),(U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY)&&r.texParameteri(U,r.TEXTURE_WRAP_R,Dt[P.wrapR]),r.texParameteri(U,r.TEXTURE_MAG_FILTER,Me[W]),r.texParameteri(U,r.TEXTURE_MIN_FILTER,Me[st]),P.compareFunction&&(r.texParameteri(U,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(U,r.TEXTURE_COMPARE_FUNC,Vt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ke||P.minFilter!==qc&&P.minFilter!==Cn||P.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(U,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,n.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function ge(U,P){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",A),T(P));let st=P.source,tt=d.get(st);tt===void 0&&(tt={},d.set(st,tt));let gt=Z(P);if(gt!==U.__cacheKey){tt[gt]===void 0&&(tt[gt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),tt[gt].usedTimes++;let yt=tt[U.__cacheKey];yt!==void 0&&(tt[U.__cacheKey].usedTimes--,yt.usedTimes===0&&F(P)),U.__cacheKey=gt,U.__webglTexture=tt[gt].texture}return W}function it(U,P,W){return Math.floor(Math.floor(U/W)/P)}function vt(U,P,W,st){let gt=U.updateRanges;if(gt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,P.width,P.height,W,st,P.data);else{gt.sort((Nt,z)=>Nt.start-z.start);let yt=0;for(let Nt=1;Nt<gt.length;Nt++){let z=gt[yt],J=gt[Nt],rt=z.start+z.count,dt=it(J.start,P.width,4),Et=it(z.start,P.width,4);J.start<=rt+1&&dt===Et&&it(J.start+J.count-1,P.width,4)===dt?z.count=Math.max(z.count,J.start+J.count-z.start):(++yt,gt[yt]=J)}gt.length=yt+1;let j=e.getParameter(r.UNPACK_ROW_LENGTH),Q=e.getParameter(r.UNPACK_SKIP_PIXELS),xt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,P.width);for(let Nt=0,z=gt.length;Nt<z;Nt++){let J=gt[Nt],rt=Math.floor(J.start/4),dt=Math.ceil(J.count/4),Et=rt%P.width,Tt=Math.floor(rt/P.width),$t=dt,ot=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(r.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(r.TEXTURE_2D,0,Et,Tt,$t,ot,W,st,P.data)}U.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,j),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(r.UNPACK_SKIP_ROWS,xt)}}function pt(U,P,W){let st=r.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(st=r.TEXTURE_2D_ARRAY),P.isData3DTexture&&(st=r.TEXTURE_3D);let tt=ge(U,P),gt=P.source;e.bindTexture(st,U.__webglTexture,r.TEXTURE0+W);let yt=i.get(gt);if(gt.version!==yt.__version||tt===!0){if(e.activeTexture(r.TEXTURE0+W),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let ot=_e.getPrimaries(_e.workingColorSpace),oe=P.colorSpace===$i?null:_e.getPrimaries(P.colorSpace),zt=P.colorSpace===$i||ot===oe?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(r.UNPACK_ALIGNMENT,P.unpackAlignment);let Q=w(P.image,!1,n.maxTextureSize);Q=qt(P,Q);let xt=s.convert(P.format,P.colorSpace),Nt=s.convert(P.type),z=_(P.internalFormat,xt,Nt,P.normalized,P.colorSpace,P.isVideoTexture);re(st,P);let J,rt=P.mipmaps,dt=P.isVideoTexture!==!0,Et=yt.__version===void 0||tt===!0,Tt=gt.dataReady,$t=y(P,Q);if(P.isDepthTexture)z=v(P.format===hn,P.type),Et&&(dt?e.texStorage2D(r.TEXTURE_2D,1,z,Q.width,Q.height):e.texImage2D(r.TEXTURE_2D,0,z,Q.width,Q.height,0,xt,Nt,null));else if(P.isDataTexture)if(rt.length>0){dt&&Et&&e.texStorage2D(r.TEXTURE_2D,$t,z,rt[0].width,rt[0].height);for(let ot=0,oe=rt.length;ot<oe;ot++)J=rt[ot],dt?Tt&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,J.width,J.height,xt,Nt,J.data):e.texImage2D(r.TEXTURE_2D,ot,z,J.width,J.height,0,xt,Nt,J.data);P.generateMipmaps=!1}else dt?(Et&&e.texStorage2D(r.TEXTURE_2D,$t,z,Q.width,Q.height),Tt&&vt(P,Q,xt,Nt)):e.texImage2D(r.TEXTURE_2D,0,z,Q.width,Q.height,0,xt,Nt,Q.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){dt&&Et&&e.texStorage3D(r.TEXTURE_2D_ARRAY,$t,z,rt[0].width,rt[0].height,Q.depth);for(let ot=0,oe=rt.length;ot<oe;ot++)if(J=rt[ot],P.format!==Mi)if(xt!==null)if(dt){if(Tt)if(P.layerUpdates.size>0){let zt=fh(J.width,J.height,P.format,P.type);for(let At of P.layerUpdates){let ae=J.data.subarray(At*zt/J.data.BYTES_PER_ELEMENT,(At+1)*zt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,At,J.width,J.height,1,xt,ae)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,Q.depth,xt,J.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ot,z,J.width,J.height,Q.depth,0,J.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Tt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,Q.depth,xt,Nt,J.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ot,z,J.width,J.height,Q.depth,0,xt,Nt,J.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{dt&&Et&&e.texStorage2D(r.TEXTURE_2D,$t,z,rt[0].width,rt[0].height);for(let ot=0,oe=rt.length;ot<oe;ot++)J=rt[ot],P.format!==Mi?xt!==null?dt?Tt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ot,0,0,J.width,J.height,xt,J.data):e.compressedTexImage2D(r.TEXTURE_2D,ot,z,J.width,J.height,0,J.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Tt&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,J.width,J.height,xt,Nt,J.data):e.texImage2D(r.TEXTURE_2D,ot,z,J.width,J.height,0,xt,Nt,J.data)}else if(P.isDataArrayTexture)if(dt){if(Et&&e.texStorage3D(r.TEXTURE_2D_ARRAY,$t,z,Q.width,Q.height,Q.depth),Tt)if(P.layerUpdates.size>0){let ot=fh(Q.width,Q.height,P.format,P.type);for(let oe of P.layerUpdates){let zt=Q.data.subarray(oe*ot/Q.data.BYTES_PER_ELEMENT,(oe+1)*ot/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,oe,Q.width,Q.height,1,xt,Nt,zt)}P.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,xt,Nt,Q.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,z,Q.width,Q.height,Q.depth,0,xt,Nt,Q.data);else if(P.isData3DTexture)dt?(Et&&e.texStorage3D(r.TEXTURE_3D,$t,z,Q.width,Q.height,Q.depth),Tt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,xt,Nt,Q.data)):e.texImage3D(r.TEXTURE_3D,0,z,Q.width,Q.height,Q.depth,0,xt,Nt,Q.data);else if(P.isFramebufferTexture){if(Et)if(dt)e.texStorage2D(r.TEXTURE_2D,$t,z,Q.width,Q.height);else{let ot=Q.width,oe=Q.height;for(let zt=0;zt<$t;zt++)e.texImage2D(r.TEXTURE_2D,zt,z,ot,oe,0,xt,Nt,null),ot>>=1,oe>>=1}}else if(P.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ot=r.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ot){ot.appendChild(Q),f.add(P),ot.onpaint=ae=>{let Ke=ae.changedElements;for(let zi of f)Ke.includes(zi.image)&&(zi.needsUpdate=!0)},ot.requestPaint();return}let oe;try{oe=ot.getElementImageDefaultSize(Q)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;ot.requestPaint();return}let zt=Math.ceil(oe.width),At=Math.ceil(oe.height);if(zt===0||At===0)return;(Et||U.__width!==zt||U.__height!==At)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,zt,At,0,r.RGBA,r.UNSIGNED_BYTE,null),U.__width=zt,U.__height=At),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Q,{width:zt,height:At}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(rt.length>0){if(dt&&Et){let ot=te(rt[0]);e.texStorage2D(r.TEXTURE_2D,$t,z,ot.width,ot.height)}for(let ot=0,oe=rt.length;ot<oe;ot++)J=rt[ot],dt?Tt&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,xt,Nt,J):e.texImage2D(r.TEXTURE_2D,ot,z,xt,Nt,J);P.generateMipmaps=!1}else if(dt){if(Et){let ot=te(Q);e.texStorage2D(r.TEXTURE_2D,$t,z,ot.width,ot.height)}Tt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,Nt,Q)}else e.texImage2D(r.TEXTURE_2D,0,z,xt,Nt,Q);b(P)&&P.mipmapsAutoUpdate===!0&&M(st),yt.__version=gt.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function It(U,P,W){if(P.image.length!==6)return;let st=ge(U,P),tt=P.source;e.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+W);let gt=i.get(tt);if(tt.version!==gt.__version||st===!0){e.activeTexture(r.TEXTURE0+W);let yt=_e.getPrimaries(_e.workingColorSpace),j=P.colorSpace===$i?null:_e.getPrimaries(P.colorSpace),Q=P.colorSpace===$i||yt===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let xt=P.isCompressedTexture||P.image[0].isCompressedTexture,Nt=P.image[0]&&P.image[0].isDataTexture,z=[];for(let At=0;At<6;At++)!xt&&!Nt?z[At]=w(P.image[At],!0,n.maxCubemapSize):z[At]=Nt?P.image[At].image:P.image[At],z[At]=qt(P,z[At]);let J=z[0],rt=s.convert(P.format,P.colorSpace),dt=s.convert(P.type),Et=_(P.internalFormat,rt,dt,P.normalized,P.colorSpace),Tt=P.isVideoTexture!==!0,$t=gt.__version===void 0||st===!0,ot=tt.dataReady,oe=y(P,J);re(r.TEXTURE_CUBE_MAP,P);let zt;if(P.isDepthTexture){if(Et=v(P.format===hn,P.type),$t)if(Tt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,Et,J.width,J.height);else for(let At=0;At<6;At++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Et,J.width,J.height,0,rt,dt,null)}else if(xt){Tt&&$t&&e.texStorage2D(r.TEXTURE_CUBE_MAP,oe,Et,J.width,J.height);for(let At=0;At<6;At++){zt=z[At].mipmaps;for(let ae=0;ae<zt.length;ae++){let Ke=zt[ae];P.format!==Mi?rt!==null?Tt?ot&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae,0,0,Ke.width,Ke.height,rt,Ke.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae,Et,Ke.width,Ke.height,0,Ke.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae,0,0,Ke.width,Ke.height,rt,dt,Ke.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae,Et,Ke.width,Ke.height,0,rt,dt,Ke.data)}}}else{if(zt=P.mipmaps,Tt&&$t){zt.length>0&&oe++;let At=te(z[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,oe,Et,At.width,At.height)}for(let At=0;At<6;At++)if(Nt){Tt?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,z[At].width,z[At].height,rt,dt,z[At].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Et,z[At].width,z[At].height,0,rt,dt,z[At].data);for(let ae=0;ae<zt.length;ae++){let zi=zt[ae].image[At].image;Tt?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae+1,0,0,zi.width,zi.height,rt,dt,zi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae+1,Et,zi.width,zi.height,0,rt,dt,zi.data)}}else{Tt?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,rt,dt,z[At]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Et,rt,dt,z[At]);for(let ae=0;ae<zt.length;ae++){let Ke=zt[ae];Tt?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae+1,0,0,rt,dt,Ke.image[At]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ae+1,Et,rt,dt,Ke.image[At])}}}b(P)&&P.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),gt.__version=tt.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function St(U,P,W,st,tt,gt){let yt=s.convert(W.format,W.colorSpace),j=s.convert(W.type),Q=_(W.internalFormat,yt,j,W.normalized,W.colorSpace),xt=i.get(P),Nt=i.get(W);if(Nt.__renderTarget=P,!xt.__hasExternalTextures){let z=Math.max(1,P.width>>gt),J=Math.max(1,P.height>>gt);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,gt,Q,z,J,P.depth,0,yt,j,null):e.texImage2D(tt,gt,Q,z,J,0,yt,j,null)}e.bindFramebuffer(r.FRAMEBUFFER,U),mt(P)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,tt,Nt.__webglTexture,0,Re(P)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,st,tt,Nt.__webglTexture,gt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(U,P,W){if(r.bindRenderbuffer(r.RENDERBUFFER,U),P.depthBuffer){let st=P.depthTexture,tt=st&&st.isDepthTexture?st.type:null,gt=v(P.stencilBuffer,tt),yt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;mt(P)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Re(P),gt,P.width,P.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Re(P),gt,P.width,P.height):r.renderbufferStorage(r.RENDERBUFFER,gt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,yt,r.RENDERBUFFER,U)}else{let st=P.textures;for(let tt=0;tt<st.length;tt++){let gt=st[tt],yt=s.convert(gt.format,gt.colorSpace),j=s.convert(gt.type),Q=_(gt.internalFormat,yt,j,gt.normalized,gt.colorSpace);mt(P)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Re(P),Q,P.width,P.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Re(P),Q,P.width,P.height):r.renderbufferStorage(r.RENDERBUFFER,Q,P.width,P.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function kt(U,P,W){let st=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(P.depthTexture);tt.__renderTarget=P;let gt=st?P.depthTexture.image[0]:P.depthTexture.image;(!tt.__webglTexture||gt.width!==P.width||gt.height!==P.height)&&(gt.width=P.width,gt.height=P.height,P.depthTexture.needsUpdate=!0),st?ct(P.depthTexture,0):ut(P.depthTexture,0);let yt=tt.__webglTexture,j=Re(P),Q=st?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,xt=P.depthTexture.format===hn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(P.depthTexture.format===rn)mt(P)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xt,Q,yt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,xt,Q,yt,0);else if(P.depthTexture.format===hn)mt(P)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xt,Q,yt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,xt,Q,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(U){let P=i.get(U),W=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){let st=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),st){let tt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),P.__depthDisposeCallback=tt}P.__boundDepthTexture=st}if(U.depthTexture&&!P.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)kt(P.__webglFramebuffer[st],U,st);else U.texture.mipmaps.length>0?kt(P.__webglFramebuffer[0],U,0):kt(P.__webglFramebuffer,U,0);else if(W){P.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(r.FRAMEBUFFER,P.__webglFramebuffer[st]),P.__webglDepthbuffer[st]===void 0)P.__webglDepthbuffer[st]=r.createRenderbuffer(),ie(P.__webglDepthbuffer[st],U,!1);else{let tt=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=P.__webglDepthbuffer[st];r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,gt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=r.createRenderbuffer(),ie(P.__webglDepthbuffer,U,!1);else{let tt=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=P.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,gt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ve(U,P,W){let st=i.get(U);P!==void 0&&St(st.__webglFramebuffer,U,U.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&ue(U)}function Se(U){let P=U.texture,W=i.get(U),st=i.get(P);U.addEventListener("dispose",C),T(U);let tt=U.textures,gt=U.isWebGLCubeRenderTarget===!0,yt=tt.length>1;if(yt||(st.__webglTexture===void 0&&(st.__webglTexture=r.createTexture()),st.__version=P.version,o.memory.textures++),gt){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(P.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<P.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=r.createFramebuffer()}else W.__webglFramebuffer[j]=r.createFramebuffer()}else{if(P.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<P.mipmaps.length;j++)W.__webglFramebuffer[j]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(yt)for(let j=0,Q=tt.length;j<Q;j++){let xt=i.get(tt[j]);xt.__webglTexture===void 0&&(xt.__webglTexture=r.createTexture(),o.memory.textures++)}if(U.samples>0&&mt(U)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let Q=tt[j];W.__webglColorRenderbuffer[j]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let xt=s.convert(Q.format,Q.colorSpace),Nt=s.convert(Q.type),z=_(Q.internalFormat,xt,Nt,Q.normalized,Q.colorSpace,U.isXRRenderTarget===!0),J=Re(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,z,U.width,U.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+j,r.RENDERBUFFER,W.__webglColorRenderbuffer[j])}r.bindRenderbuffer(r.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),ie(W.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(gt){e.bindTexture(r.TEXTURE_CUBE_MAP,st.__webglTexture),re(r.TEXTURE_CUBE_MAP,P);for(let j=0;j<6;j++)if(P.mipmaps.length>0)for(let Q=0;Q<P.mipmaps.length;Q++)St(W.__webglFramebuffer[j][Q],U,P,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else St(W.__webglFramebuffer[j],U,P,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(P)?M(r.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let j=0,Q=tt.length;j<Q;j++){let xt=tt[j],Nt=i.get(xt),z=r.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(z=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(z,Nt.__webglTexture),re(z,xt),St(W.__webglFramebuffer,U,xt,r.COLOR_ATTACHMENT0+j,z,0),b(xt)&&M(z)}e.unbindTexture()}else{let j=r.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(j=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),re(j,P),P.mipmaps.length>0)for(let Q=0;Q<P.mipmaps.length;Q++)St(W.__webglFramebuffer[Q],U,P,r.COLOR_ATTACHMENT0,j,Q);else St(W.__webglFramebuffer,U,P,r.COLOR_ATTACHMENT0,j,0);b(P)?M(j):P.mipmaps.length>0&&r.texParameteri(j,r.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&ue(U)}function V(U){let P=U.textures;for(let W=0,st=P.length;W<st;W++){let tt=P[W];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let gt=E(U),yt=i.get(tt).__webglTexture;e.bindTexture(gt,yt),M(gt),e.unbindTexture()}}}let Ze=[];function fe(U){if(U.samples>0){if(mt(U)===!1){let P=U.textures,W=U.width,st=U.height,tt=r.COLOR_BUFFER_BIT,gt=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=i.get(U),j=P.length>1;if(j)for(let xt=0;xt<P.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<P.length;xt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),j){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let Nt=i.get(P[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Nt,0)}r.blitFramebuffer(0,0,W,st,0,0,W,st,tt,r.NEAREST),l===!0&&(Ze.length=0,Ze.push(r.COLOR_ATTACHMENT0+xt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Ze.push(gt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),j)for(let xt=0;xt<P.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let Nt=i.get(P[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,Nt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let P=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[P])}}}function Re(U){return Math.min(n.maxSamples,U.samples)}function mt(U){let P=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ge(U){let P=o.render.frame;u.get(U)!==P&&(u.set(U,P),U.update())}function qt(U,P){let W=U.colorSpace,st=U.format,tt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==Ir&&W!==$i&&(_e.getTransfer(W)===Te?(st!==Mi||tt!==wi)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",W)),P}function te(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=q,this.getTextureUnits=et,this.setTextureUnits=at,this.setTexture2D=ut,this.setTexture2DArray=wt,this.setTexture3D=Pt,this.setTextureCube=ct,this.rebindTextures=ve,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=St,this.useMultisampledRTT=mt,this.dispose=D}function zv(r,t){function e(i,n=$i){let s,o=_e.getTransfer(n);if(i===wi)return r.UNSIGNED_BYTE;if(i===Ya)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Za)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Kc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===$c)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yc)return r.BYTE;if(i===Zc)return r.SHORT;if(i===sr)return r.UNSIGNED_SHORT;if(i===qa)return r.INT;if(i===Ki)return r.UNSIGNED_INT;if(i===Li)return r.FLOAT;if(i===Xe)return r.HALF_FLOAT;if(i===Jc)return r.ALPHA;if(i===jc)return r.RGB;if(i===Mi)return r.RGBA;if(i===rn)return r.DEPTH_COMPONENT;if(i===hn)return r.DEPTH_STENCIL;if(i===Ka)return r.RED;if(i===$a)return r.RED_INTEGER;if(i===$n)return r.RG;if(i===Ja)return r.RG_INTEGER;if(i===ja)return r.RGBA_INTEGER;if(i===ho||i===uo||i===fo||i===po)if(o===Te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ho)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ho)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===po)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===tl||i===el||i===il)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===el)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nl||i===sl||i===rl||i===ol||i===al||i===mo||i===ll)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nl||i===sl)return o===Te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ol)return s.COMPRESSED_R11_EAC;if(i===al)return s.COMPRESSED_SIGNED_R11_EAC;if(i===mo)return s.COMPRESSED_RG11_EAC;if(i===ll)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===vl||i===xl||i===_l||i===yl||i===Ml||i===bl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===cl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ml)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_l)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ml)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===wl||i===El)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Sl)return o===Te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===Al||i===go||i===Rl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Al)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===go)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ms?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new he({vertexShader:kv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Ue(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends on{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Ah,g={},w=e.getContextAttributes(),b=null,M=null,E=[],_=[],v=new nt,y=null,T=null,S=new ri;S.viewport=new Ae;let A=new ri;A.viewport=new Ae;let C=[S,A],R=new Ga,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ut=E[Z];return ut===void 0&&(ut=new Xs,E[Z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Z){let ut=E[Z];return ut===void 0&&(ut=new Xs,E[Z]=ut),ut.getGripSpace()},this.getHand=function(Z){let ut=E[Z];return ut===void 0&&(ut=new Xs,E[Z]=ut),ut.getHandSpace()};function N(Z){let ut=_.indexOf(Z.inputSource);if(ut===-1)return;let wt=E[ut];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||o),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",F),n.removeEventListener("inputsourceschange",H);for(let Z=0;Z<E.length;Z++){let ut=_[Z];ut!==null&&(_[Z]=null,E[Z].disconnect(ut))}L=null,D=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(b),d=null,h=null,f=null,n=null,M=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),T!==null){let Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",F),n.addEventListener("inputsourceschange",H),w.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Pt=null,ct=null;w.depth&&(ct=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=w.stencil?hn:rn,Pt=w.stencil?ms:Ki);let Dt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Dt),n.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new We(h.textureWidth,h.textureHeight,{format:Mi,type:wi,depthTexture:new Sn(h.textureWidth,h.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let wt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,wt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new We(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Ft.setContext(n),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Z){for(let ut=0;ut<Z.removed.length;ut++){let wt=Z.removed[ut],Pt=_.indexOf(wt);Pt>=0&&(_[Pt]=null,E[Pt].disconnect(wt))}for(let ut=0;ut<Z.added.length;ut++){let wt=Z.added[ut],Pt=_.indexOf(wt);if(Pt===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=_.length){_.push(wt),Pt=Dt;break}else if(_[Dt]===null){_[Dt]=wt,Pt=Dt;break}if(Pt===-1)break}let ct=E[Pt];ct&&ct.connect(wt)}}function k(Z,ut){ut===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ut.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let ut=Z.near,wt=Z.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),R.near=A.near=S.near=ut,R.far=A.far=S.far=wt,(L!==R.near||D!==R.far)&&(n.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,D=R.far),R.layers.mask=Z.layers.mask|6,S.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let Pt=Z.parent,ct=R.cameras;k(R,Pt);for(let Dt=0;Dt<ct.length;Dt++)k(ct[Dt],Pt);R.projectionMatrix.copy(S.projectionMatrix),R.projectionMatrixInverse.copy(S.projectionMatrixInverse),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,R,Pt)};function q(Z,ut,wt){wt===null?Z.matrix.copy(ut.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ut.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Vs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(Z){return g[Z]};let et=null;function at(Z,ut){if(u=ut.getViewerPose(c||o),p=ut,u!==null){let wt=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Pt=!1;wt.length!==R.cameras.length&&(R.cameras.length=0,Pt=!0);for(let Vt=0;Vt<wt.length;Vt++){let re=wt[Vt],ge=null;if(d!==null)ge=d.getViewport(re);else{let vt=f.getViewSubImage(h,re);ge=vt.viewport,Vt===0&&(t.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(M))}let it=C[Vt];it===void 0&&(it=new ri,it.layers.enable(Vt),it.viewport=new Ae,C[Vt]=it),it.matrix.fromArray(re.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(re.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ge.x,ge.y,ge.width,ge.height),Vt===0&&(R.matrix.copy(it.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Pt===!0&&R.cameras.push(it)}let ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Vt=f.getDepthInformation(wt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,n.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Vt=0;Vt<wt.length;Vt++){let re=wt[Vt].camera;if(re){let ge=g[re];ge||(ge=new Vr,g[re]=ge);let it=f.getCameraImage(re);ge.sourceTexture=it}}}}for(let wt=0;wt<E.length;wt++){let Pt=_[wt],ct=E[wt];Pt!==null&&ct!==void 0&&ct.update(Pt,ut,c||o)}et&&et(Z,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),p=null}let Ft=new Kf;Ft.setAnimationLoop(at),this.setAnimationLoop=function(Z){et=Z},this.dispose=function(){}}},Gv=new Jt,rd=new ee;rd.set(-1,0,0,0,1,0,0,0,1);function Vv(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,ch(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,w,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,w,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=t.get(g),b=w.envMap,M=w.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,w){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let w=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Wv(r,t,e,i){let n={},s={};function o(w,b){let M=b.program;i.uniformBlockBinding(w,M,n[w.id])}function a(w,b){let M=n[w.id];M===void 0&&(p(w),M=l(w),n[w.id]=M,w.addEventListener("dispose",m));let E=b.program;i.updateUBOMapping(w,E);let _=t.render.frame;s[w.id]!==_&&(c(w),s[w.id]=_)}function l(w){let b=r.createBuffer(),M=w.__size,E=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,M,E),r.bindBuffer(r.UNIFORM_BUFFER,null),b}function c(w){let b=n[w.id],M=w.uniforms,E=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let _=0,v=M.length;_<v;_++){let y=M[_];if(Array.isArray(y))for(let T=0,S=y.length;T<S;T++)u(y[T],_,T,E);else u(y,_,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(w,b,M,E){if(h(w,b,M,E)===!0){let _=w.__offset,v=w.value;if(Array.isArray(v)){let y=0;for(let T=0;T<v.length;T++){let S=v[T],A=x(S,!0);f(S,w.__data,y),y+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,w.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,w.__data)}}function f(w,b,M){typeof w=="number"||typeof w=="boolean"?b[M]=w:w.isMatrix3?(b[M]=w.elements[0],b[M+1]=w.elements[1],b[M+2]=w.elements[2],b[M+3]=0,b[M+4]=w.elements[3],b[M+5]=w.elements[4],b[M+6]=w.elements[5],b[M+7]=0,b[M+8]=w.elements[6],b[M+9]=w.elements[7],b[M+10]=w.elements[8],b[M+11]=0):ArrayBuffer.isView(w)?b.set(w.subarray(0,b.length-M),M):w.toArray(b,M)}function h(w,b,M,E){let _=w.value,v=b+"_"+M;if(Array.isArray(_)){E[v]===void 0&&(E[v]=[]);let y=E[v],T=!1;for(let S=0;S<_.length;S++)d(_[S],y,S)===!0&&(T=!0);return T}return d(_,E,v)}function d(w,b,M){if(b[M]===void 0)return typeof w=="number"||typeof w=="boolean"?b[M]=w:ArrayBuffer.isView(w)?b[M]=w.slice():b[M]=w.clone(),!0;{let E=b[M];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return b[M]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function p(w){let b=w.uniforms,M=0,E=16;for(let v=0,y=b.length;v<y;v++){let T=Array.isArray(b[v])?b[v]:[b[v]];for(let S=0,A=T.length;S<A;S++){let C=T[S],R=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(b[v])||Array.isArray(C.value),D=M;for(let F=0,H=R.length;F<H;F++){let k=R[F],q=x(k,L),et=M%E,at=et%q.boundary,Ft=et+at;M+=at,Ft!==0&&E-Ft<q.storage&&(M+=E-Ft),F===0&&(D=M),M+=q.storage}let N=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new N((M-D)/Float32Array.BYTES_PER_ELEMENT),C.__offset=D}}let _=M%E;return _>0&&(M+=E-_),w.__size=M,w.__cache={},this}function x(w,b){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=16,M.storage=48):w.isMatrix4?(M.boundary=16,M.storage=64):w.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(M.boundary=16,M.storage=w.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",w),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(w){let b=w.target;b.removeEventListener("dispose",m),r.deleteBuffer(n[b.id]),delete n[b.id],delete s[b.id]}function g(){for(let w in n)r.deleteBuffer(n[w]);n={},s={}}return{bind:o,update:a,dispose:g}}var Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),un=null;function qv(){return un===null&&(un=new bn(Xv,16,16,$n,Xe),un.name="DFG_LUT",un.minFilter=Qe,un.magFilter=Qe,un.wrapS=nn,un.wrapT=nn,un.generateMipmaps=!1,un.needsUpdate=!0),un}var ar=class{constructor(t={}){let{canvas:e=mf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=wi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,m=new Set([ja,Ja,$a]),g=new Set([wi,Ki,sr,ms,Ya,Za]),w=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,_=null,v=[],y=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1,C=null,R=null,L=null,D=null;this._outputColorSpace=Oe;let N=0,F=0,H=null,k=-1,q=null,et=new Ae,at=new Ae,Ft=null,Z=new $(0),ut=0,wt=e.width,Pt=e.height,ct=1,Dt=null,Me=null,Vt=new Ae(0,0,wt,Pt),re=new Ae(0,0,wt,Pt),ge=!1,it=new Hn,vt=new _a,pt=!1,It=!1,St=new Jt,ie=new B,kt=new Ae,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Se(){return H===null?ct:1}let V=i;function Ze(I,G){return e.getContext(I,G)}let fe,Re,mt,Ge,qt,te,U,P,W,st,tt,gt,yt,j,Q,xt,Nt,z,J,rt,dt,Et,Tt;try{let I={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",At,!1),V===null){let G="webgl2";if(V=Ze(G,I),V===null)throw Ze(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(I){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Zt("WebGLRenderer: "+I.message),I}function $t(){fe=new n1(V),fe.init(),dt=new zv(V,fe),Re=new qg(V,fe,t,dt),mt=new Bv(V,fe),Re.reversedDepthBuffer&&h&&mt.buffers.depth.setReversed(!0),R=V.createFramebuffer(),L=V.createFramebuffer(),D=V.createFramebuffer(),Ge=new o1(V),qt=new Sv,te=new Ov(V,fe,mt,qt,Re,dt,Ge),U=new i1(S),P=new rm(V),Et=new Wg(V,P),W=new s1(V,P,Ge,Et),st=new l1(V,W,P,Et,Ge),z=new a1(V,Re,te),Q=new Yg(qt),tt=new bv(S,U,fe,Re,Et,Q),gt=new Vv(S,qt),yt=new Ev,j=new Iv(fe),Nt=new Vg(S,U,mt,st,p,l),xt=new Uv(S,st,Re),Tt=new Wv(V,Ge,Re,mt),J=new Xg(V,fe,Ge),rt=new r1(V,fe,Ge),Ge.programs=tt.programs,S.capabilities=Re,S.extensions=fe,S.properties=qt,S.renderLists=yt,S.shadowMap=xt,S.state=mt,S.info=Ge}x!==wi&&(T=new h1(x,e.width,e.height,a,n,s));let ot=new Rh(S,V);this.xr=ot,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=fe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=fe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(I){I===void 0||I===ct||(ct=I,this.setSize(wt,Pt,!1))},this.getSize=function(I){return I.set(wt,Pt)},this.setSize=function(I,G,K=!0){if(ot.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=I,Pt=G,e.width=Math.floor(I*ct),e.height=Math.floor(G*ct),K===!0&&(e.style.width=I+"px",e.style.height=G+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(wt*ct,Pt*ct).floor()},this.setDrawingBufferSize=function(I,G,K){wt=I,Pt=G,ct=K,e.width=Math.floor(I*K),e.height=Math.floor(G*K),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,I,G)},this.setEffects=function(I){if(x===wi){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let G=0;G<I.length;G++)if(I[G].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(et)},this.getViewport=function(I){return I.copy(Vt)},this.setViewport=function(I,G,K,X){I.isVector4?Vt.set(I.x,I.y,I.z,I.w):Vt.set(I,G,K,X),mt.viewport(et.copy(Vt).multiplyScalar(Se()).round())},this.getScissor=function(I){return I.copy(re)},this.setScissor=function(I,G,K,X){I.isVector4?re.set(I.x,I.y,I.z,I.w):re.set(I,G,K,X),mt.scissor(at.copy(re).multiplyScalar(Se()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(I){mt.setScissorTest(ge=I)},this.setOpaqueSort=function(I){Dt=I},this.setTransparentSort=function(I){Me=I},this.getClearColor=function(I){return I.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,K=!0){let X=0;if(I){let Y=!1;if(H!==null){let Mt=H.texture.format;Y=m.has(Mt)}if(Y){let Mt=H.texture.type,Ut=g.has(Mt),bt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),Wt=bt.r,Qt=bt.g,xe=bt.b;Ut?(w[0]=Wt,w[1]=Qt,w[2]=xe,w[3]=Ct,V.clearBufferuiv(V.COLOR,0,w)):(b[0]=Wt,b[1]=Qt,b[2]=xe,b[3]=Ct,V.clearBufferiv(V.COLOR,0,b))}else X|=V.COLOR_BUFFER_BIT}G&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),T!==null&&T.dispose(),Nt.dispose(),yt.dispose(),j.dispose(),te.dispose(),qt.dispose(),U.dispose(),st.dispose(),W.dispose(),Et.dispose(),Tt.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",zh),ot.removeEventListener("sessionend",kh),jn.stop()};function oe(I){I.preventDefault(),rh("WebGLRenderer: Context Lost."),A=!0}function zt(){rh("WebGLRenderer: Context Restored."),A=!1;let I=Ge.autoReset,G=xt.enabled,K=xt.autoUpdate,X=xt.needsUpdate,Y=xt.type;$t(),Ge.autoReset=I,xt.enabled=G,xt.autoUpdate=K,xt.needsUpdate=X,xt.type=Y}function At(I){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ae(I){let G=I.target;G.removeEventListener("dispose",ae),Ke(G)}function Ke(I){zi(I),qt.remove(I)}function zi(I){let G=qt.get(I).programs;G!==void 0&&(G.forEach(function(K){tt.releaseProgram(K)}),(I.isShaderMaterial||I.isNodeMaterial)&&tt.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,K,X,Y,Mt){G===null&&(G=ue);let Ut=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,bt=Ad(I,G,K,X,Y);mt.setMaterial(X,Ut);let Ct=K.index,Wt=1;if(X.wireframe===!0){if(Ct=W.getWireframeAttribute(K),Ct===void 0)return;Wt=2}let Qt=K.drawRange,xe=K.attributes.position,Ot=Qt.start*Wt,de=(Qt.start+Qt.count)*Wt;Mt!==null&&(Ot=Math.max(Ot,Mt.start*Wt),de=Math.min(de,(Mt.start+Mt.count)*Wt)),Ct!==null?(Ot=Math.max(Ot,0),de=Math.min(de,Ct.count)):xe!=null&&(Ot=Math.max(Ot,0),de=Math.min(de,xe.count));let Ve=de-Ot;if(Ve<0||Ve===1/0)return;Et.setup(Y,X,bt,K,Ct);let Pe,Ce=J;if(Ct!==null&&(Pe=P.get(Ct),Ce=rt,Ce.setIndex(Pe)),Y.isMesh)X.wireframe===!0?(mt.setLineWidth(X.wireframeLinewidth*Se()),Ce.setMode(V.LINES)):Ce.setMode(V.TRIANGLES);else if(Y.isLine){let ui=X.linewidth;ui===void 0&&(ui=1),mt.setLineWidth(ui*Se()),Y.isLineSegments?Ce.setMode(V.LINES):Y.isLineLoop?Ce.setMode(V.LINE_LOOP):Ce.setMode(V.LINE_STRIP)}else Y.isPoints?Ce.setMode(V.POINTS):Y.isSprite&&Ce.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ui=Y._multiDrawStarts,Bt=Y._multiDrawCounts,_i=Y._multiDrawCount,Ee=Ct?P.get(Ct).bytesPerElement:1,Qn=qt.get(X).currentProgram.getUniforms();for(let fi=0;fi<_i;fi++)Qn.setValue(V,"_gl_DrawID",fi),Ce.render(ui[fi]/Ee,Bt[fi])}else if(Y.isInstancedMesh)Ce.renderInstances(Ot,Ve,Y.count);else if(K.isInstancedBufferGeometry){let ui=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Bt=Math.min(K.instanceCount,ui);Ce.renderInstances(Ot,Ve,Bt)}else Ce.render(Ot,Ve)};function Oh(I,G,K,X){C!==null&&I.isNodeMaterial&&C.setObject(X,I),pt===!0&&Q.setState(I,K,!1),I.transparent===!0&&I.side===we&&I.forceSinglePass===!1?(I.side=hi,I.needsUpdate=!0,vr(I,G,X),I.side=qn,I.needsUpdate=!0,vr(I,G,X),I.side=we):vr(I,G,X)}this.compile=function(I,G,K=null){K===null&&(K=I),C!==null&&C.renderStart(I,G,K),_=j.get(K),_.init(G),y.push(_),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),I!==K&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),_.setupLights(),C!==null&&C.updateLights(_.state.lightsArray),It=this.localClippingEnabled,pt=Q.init(this.clippingPlanes,It),pt===!0&&Q.setGlobalState(this.clippingPlanes,G),C!==null&&xt.render(_.state.shadowsArray,K,G);let X=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Ut=0;Ut<Mt.length;Ut++){let bt=Mt[Ut];Oh(bt,K,G,Y),X.add(bt)}else Oh(Mt,K,G,Y),X.add(Mt)}),_=y.pop(),C!==null&&C.renderEnd(),X},this.compileAsync=function(I,G,K=null){let X=this.compile(I,G,K);return new Promise(Y=>{function Mt(){if(X.forEach(function(Ut){let Ct=qt.get(Ut).currentProgram;(Ct===void 0||Ct.isReady())&&X.delete(Ut)}),X.size===0){Y(I);return}setTimeout(Mt,10)}fe.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Kl=null;function Ed(I){Kl&&Kl(I)}function zh(){jn.stop()}function kh(){jn.start()}let jn=new Kf;jn.setAnimationLoop(Ed),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(I){Kl=I,ot.setAnimationLoop(I),I===null?jn.stop():jn.start()},ot.addEventListener("sessionstart",zh),ot.addEventListener("sessionend",kh),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(I,G);let K=ot.enabled===!0&&ot.isPresenting===!0,X=T!==null&&(H===null||K)&&T.begin(S,H);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(G),G=ot.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,G,H),_=j.get(I,y.length),_.init(G),_.state.textureUnits=te.getTextureUnits(),y.push(_),St.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?vt.setFromArrayCamera(G):it.setFromProjectionMatrix(St,Ui,G.reversedDepth),It=this.localClippingEnabled,pt=Q.init(this.clippingPlanes,It),E=yt.get(I,v.length),E.init(),v.push(E),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Ut=S.xr.getDepthSensingMesh();Ut!==null&&$l(Ut,G,-1/0,S.sortObjects)}$l(I,G,0,S.sortObjects),E.finish(),C!==null&&C.updateLights(_.state.lightsArray),S.sortObjects===!0&&E.sort(Dt,Me),ve=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ve&&Nt.addToRenderList(E,I),this.info.autoReset===!0&&this.info.reset(),pt===!0&&Q.beginShadows();let Y=_.state.shadowsArray;if(xt.render(Y,I,G),pt===!0&&Q.endShadows(),(X&&T.hasRenderPass())===!1){let Ut=E.opaque,bt=E.transmissive;if(_.setupLights(),G.isArrayCamera){let Ct=G.cameras;if(bt.length>0)for(let Wt=0,Qt=Ct.length;Wt<Qt;Wt++){let xe=Ct[Wt];Gh(Ut,bt,I,xe)}ve&&Nt.render(I);for(let Wt=0,Qt=Ct.length;Wt<Qt;Wt++){let xe=Ct[Wt];Hh(E,I,xe,xe.viewport)}}else bt.length>0&&Gh(Ut,bt,I,G),ve&&Nt.render(I),Hh(E,I,G)}H!==null&&F===0&&(te.updateMultisampleRenderTarget(H),te.updateRenderTargetMipmap(H)),X&&T.end(S),I.isScene===!0&&I.onAfterRender(S,I,G),Et.resetDefaultState(),k=-1,q=null,y.pop(),y.length>0?(_=y[y.length-1],te.setTextureUnits(_.state.textureUnits),pt===!0&&Q.setGlobalState(S.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,C!==null&&C.renderEnd()};function $l(I,G,K,X){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)K=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){let Ut=G.isArrayCamera?vt:it;if(!I.frustumCulled||I.intersectsFrustum(Ut)){X&&kt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(St);let bt=st.update(I),Ct=I.material;Ct.visible&&E.push(I,bt,Ct,K,kt.z,null,G)}}else if(I.isMesh||I.isLine||I.isPoints){let Ut=G.isArrayCamera?vt:it;if(!I.frustumCulled||I.intersectsFrustum(Ut)){let bt=st.update(I),Ct=I.material;if(X&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),kt.copy(I.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),kt.copy(bt.boundingSphere.center)),kt.applyMatrix4(I.matrixWorld).applyMatrix4(St)),Array.isArray(Ct)){let Wt=bt.groups;for(let Qt=0,xe=Wt.length;Qt<xe;Qt++){let Ot=Wt[Qt],de=Ct[Ot.materialIndex];de&&de.visible&&E.push(I,bt,de,K,kt.z,Ot,G)}}else Ct.visible&&E.push(I,bt,Ct,K,kt.z,null,G)}}}let Mt=I.children;for(let Ut=0,bt=Mt.length;Ut<bt;Ut++)$l(Mt[Ut],G,K,X)}function Hh(I,G,K,X){let{opaque:Y,transmissive:Mt,transparent:Ut}=I;_.setupLightsView(K),pt===!0&&Q.setGlobalState(S.clippingPlanes,K),X&&mt.viewport(et.copy(X)),Y.length>0&&To(Y,G,K),Mt.length>0&&To(Mt,G,K),Ut.length>0&&To(Ut,G,K),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Gh(I,G,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[X.id]===void 0){let Ot=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[X.id]=new We(1,1,{generateMipmaps:!0,type:Ot?Xe:wi,minFilter:Cn,samples:Math.max(4,Re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Mt=_.state.transmissionRenderTarget[X.id],Ut=X.viewport||et;Mt.setSize(Ut.z*S.transmissionResolutionScale,Ut.w*S.transmissionResolutionScale);let bt=S.getRenderTarget(),Ct=S.getActiveCubeFace(),Wt=S.getActiveMipmapLevel();S.setRenderTarget(Mt),S.getClearColor(Z),ut=S.getClearAlpha(),ut<1&&S.setClearColor(16777215,.5),S.clear(),ve&&Nt.render(K);let Qt=S.toneMapping;S.toneMapping=Si;let xe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),_.setupLightsView(X),pt===!0&&Q.setGlobalState(S.clippingPlanes,X),To(I,K,X),te.updateMultisampleRenderTarget(Mt),te.updateRenderTargetMipmap(Mt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let de=0,Ve=G.length;de<Ve;de++){let Pe=G[de],{object:Ce,geometry:ui,material:Bt,group:_i}=Pe;if(Bt.side===we&&Ce.layers.test(X.layers)){let Ee=Bt.side;Bt.side=hi,Bt.needsUpdate=!0,Vh(Ce,K,X,ui,Bt,_i),Bt.side=Ee,Bt.needsUpdate=!0,Ot=!0}}Ot===!0&&(te.updateMultisampleRenderTarget(Mt),te.updateRenderTargetMipmap(Mt))}S.setRenderTarget(bt,Ct,Wt),S.setClearColor(Z,ut),xe!==void 0&&(X.viewport=xe),S.toneMapping=Qt}function To(I,G,K){let X=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,Mt=I.length;Y<Mt;Y++){let Ut=I[Y],{object:bt,geometry:Ct,group:Wt}=Ut,Qt=Ut.material;Qt.allowOverride===!0&&X!==null&&(Qt=X),bt.layers.test(K.layers)&&Vh(bt,G,K,Ct,Qt,Wt)}}function Vh(I,G,K,X,Y,Mt){C!==null&&Y.isNodeMaterial&&C.setObject(I,Y),I.onBeforeRender(S,G,K,X,Y,Mt),I.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(S,G,K,X,I,Mt),Y.transparent===!0&&Y.side===we&&Y.forceSinglePass===!1?(Y.side=hi,Y.needsUpdate=!0,S.renderBufferDirect(K,G,X,Y,I,Mt),Y.side=qn,Y.needsUpdate=!0,S.renderBufferDirect(K,G,X,Y,I,Mt),Y.side=we):S.renderBufferDirect(K,G,X,Y,I,Mt),I.onAfterRender(S,G,K,X,Y,Mt)}function Wh(I){let G=0;for(let K of I)K.texture!==null&&G++;return G}function vr(I,G,K){G.isScene!==!0&&(G=ue);let X=qt.get(I),Y=_.state.lights,Mt=_.state.shadowsArray,Ut=Y.state.version,bt=tt.getParameters(I,Y.state,Mt,G,K,_.state.lightProbeGridArray),Ct=tt.getProgramCacheKey(bt),Wt=X.programs;X.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?G.environment:null,X.fog=G.fog;let Qt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;X.envMap=U.get(I.envMap||X.environment,Qt),X.envMapRotation=X.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,Wt===void 0&&(I.addEventListener("dispose",ae),Wt=new Map,X.programs=Wt,X.programVariants=new Map);let xe=Wt.get(Ct);if(xe!==void 0){if(X.currentProgram===xe&&X.lightsStateVersion===Ut)return qh(I,bt),xe}else bt.uniforms=tt.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,K,bt),I.onBeforeCompile(bt,S),xe=tt.acquireProgram(bt,Ct),Wt.set(Ct,xe),X.uniforms=bt.uniforms;let Ot=X.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ot.clippingPlanes=Q.uniform),qh(I,bt),X.needsLights=Cd(I),X.lightsStateVersion=Ut,X.needsLights&&(Ot.ambientLightColor.value=Y.state.ambient,Ot.sunLights.value=Y.state.sun,Ot.sunLightShadows.value=Y.state.sunShadow,Ot.directionalLights.value=Y.state.directional,Ot.directionalLightShadows.value=Y.state.directionalShadow,Ot.spotLights.value=Y.state.spot,Ot.spotLightShadows.value=Y.state.spotShadow,Ot.rectAreaLights.value=Y.state.rectArea,Ot.ltc_1.value=Y.state.rectAreaLTC1,Ot.ltc_2.value=Y.state.rectAreaLTC2,Ot.pointLights.value=Y.state.point,Ot.pointLightShadows.value=Y.state.pointShadow,Ot.hemisphereLights.value=Y.state.hemi,Ot.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ot.sunShadowCascade.value=Y.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Y.state.spotLightMatrix,Ot.spotLightMap.value=Y.state.spotLightMap,Ot.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Wh(_.state.lightProbeGridArray),X.currentProgram=xe,X.uniformsList=null,xe}function Td(I,G,K,X,Y){let Mt=qt.get(I),Ut=Mt.currentProgram.id+","+X+","+Y,bt=Mt.programVariants.get(Ut);return bt===void 0?(bt=vr(I,G,K),Mt.programVariants.set(Ut,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=X,Mt.toneMapping=Y),bt}function Xh(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=rr.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function qh(I,G){let K=qt.get(I);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function Ad(I,G,K,X,Y){G.isScene!==!0&&(G=ue),te.resetTextureUnits();let Mt=G.fog,Ut=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?G.environment:null,bt=H===null?S.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:_e.workingColorSpace,Ct=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Wt=U.get(X.envMap||Ut,Ct),Qt=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,xe=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!K.morphAttributes.position,de=!!K.morphAttributes.normal,Ve=!!K.morphAttributes.color,Pe=Si;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Pe=S.toneMapping);let Ce=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ui=Ce!==void 0?Ce.length:0,Bt=qt.get(X),_i=_.state.lights;if(pt===!0&&(It===!0||I!==q)){let Le=I===q&&X.id===k;Q.setState(X,I,Le)}let Ee=!1,Qn=!1;X.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==_i.state.version||Y.isBatchedMesh&&Bt.batching===!1||!Y.isBatchedMesh&&Bt.batching===!0||Y.isBatchedMesh&&Bt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Bt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Bt.instancing===!1||!Y.isInstancedMesh&&Bt.instancing===!0||Y.isSkinnedMesh&&Bt.skinning===!1||!Y.isSkinnedMesh&&Bt.skinning===!0||Y.isInstancedMesh&&Bt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Bt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Bt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Bt.instancingMorph===!1&&Y.morphTexture!==null||Bt.envMap!==Wt||X.fog===!0&&Bt.fog!==Mt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Q.numPlanes||Bt.numIntersection!==Q.numIntersection)||Bt.vertexAlphas!==Qt||Bt.vertexTangents!==xe||Bt.morphTargets!==Ot||Bt.morphNormals!==de||Bt.morphColors!==Ve||Bt.morphTargetsCount!==ui||Bt.numLightProbeGrids!==Wh(_.state.lightProbeGridArray)?Ee=!0:(Bt.outputColorSpace!==bt||Bt.toneMapping!==Pe)&&(Qn=!0):(Ee=!0,Bt.__version=X.version);let fi=Bt.currentProgram;(Ee===!0||Qn===!0)&&(fi=Qn===!0?Td(X,G,Y,bt,Pe):vr(X,G,Y),C&&X.isNodeMaterial&&C.onUpdateProgram(X,fi,Bt));let Ao=!1,Fn=!1,ts=!1,be=fi.getUniforms(),si=Bt.uniforms;if(mt.useProgram(fi.program)&&(Ao=!0,Fn=!0,ts=!0),X.id!==k&&(k=X.id,Fn=!0),Ao||q!==I){mt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),be.setValue(V,"projectionMatrix",I.projectionMatrix),be.setValue(V,"viewMatrix",I.matrixWorldInverse);let je=be.map.cameraPosition;je!==void 0&&je.setValue(V,ie.setFromMatrixPosition(I.matrixWorld)),Re.logarithmicDepthBuffer&&be.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&be.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),q!==I&&(q=I,Fn=!0,ts=!0)}if(Bt.needsLights&&(_i.state.sunShadowMap.length>0&&be.setValue(V,"sunShadowMap",_i.state.sunShadowMap,te),_i.state.directionalShadowMap.length>0&&be.setValue(V,"directionalShadowMap",_i.state.directionalShadowMap,te),_i.state.spotShadowMap.length>0&&be.setValue(V,"spotShadowMap",_i.state.spotShadowMap,te),_i.state.pointShadowMap.length>0&&be.setValue(V,"pointShadowMap",_i.state.pointShadowMap,te)),Y.isSkinnedMesh){be.setOptional(V,Y,"bindMatrix"),be.setOptional(V,Y,"bindMatrixInverse");let Le=Y.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),be.setValue(V,"boneTexture",Le.boneTexture,te))}Y.isBatchedMesh&&(be.setOptional(V,Y,"batchingTexture"),be.setValue(V,"batchingTexture",Y._matricesTexture,te),be.setOptional(V,Y,"batchingIdTexture"),be.setValue(V,"batchingIdTexture",Y._indirectTexture,te),be.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&be.setValue(V,"batchingColorTexture",Y._colorsTexture,te));let ki=K.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&z.update(Y,K,fi),(Fn||Bt.receiveShadow!==Y.receiveShadow)&&(Bt.receiveShadow=Y.receiveShadow,be.setValue(V,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&G.environment!==null&&(si.envMapIntensity.value=G.environmentIntensity),si.dfgLUT!==void 0&&(si.dfgLUT.value=qv()),Fn){if(be.setValue(V,"toneMappingExposure",S.toneMappingExposure),Bt.needsLights&&Rd(si,ts),Mt&&X.fog===!0&&gt.refreshFogUniforms(si,Mt),gt.refreshMaterialUniforms(si,X,ct,Pt,_.state.transmissionRenderTarget[I.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Le=M,je=0;for(let Qi of _.state.lightProbeGridArray)Qi.texture!==null&&(Le.textures[je]=Qi.texture,Le.min[je]=Qi.boundingBox.min,Le.max[je]=Qi.boundingBox.max,Le.resolution[je]=Qi.resolution,Le.intensity[je]=Qi.intensity,je++);for(let Qi in Le)Le[Qi].length=je;si.probesSH.value=Le.textures,si.probesMin.value=Le.min,si.probesMax.value=Le.max,si.probesResolution.value=Le.resolution,si.probesIntensity.value=Le.intensity}rr.upload(V,Xh(Bt),si,te)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(rr.upload(V,Xh(Bt),si,te),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&be.setValue(V,"center",Y.center),be.setValue(V,"modelViewMatrix",Y.modelViewMatrix),be.setValue(V,"normalMatrix",Y.normalMatrix),be.setValue(V,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Le=X.uniformsGroups;for(let je=0,Qi=Le.length;je<Qi;je++){let Zh=Le[je];Tt.update(Zh,fi),Tt.bind(Zh,fi)}}return fi}function Rd(I,G){I.ambientLightColor.needsUpdate=G,I.sunLights.needsUpdate=G,I.sunLightShadows.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function Cd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(I,G,K){let X=qt.get(I);X.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),qt.get(I.texture).__webglTexture=G,qt.get(I.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let K=qt.get(I);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(I,G=0,K=0){H=I,N=G,F=K;let X=null,Y=!1,Mt=!1;if(I){let bt=qt.get(I);if(bt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(V.FRAMEBUFFER,bt.__webglFramebuffer),et.copy(I.viewport),at.copy(I.scissor),Ft=I.scissorTest,mt.viewport(et),mt.scissor(at),mt.setScissorTest(Ft),k=-1;return}else if(bt.__webglFramebuffer===void 0)te.setupRenderTarget(I);else if(bt.__hasExternalTextures)te.rebindTextures(I,qt.get(I.texture).__webglTexture,qt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Qt=I.depthTexture;if(bt.__boundDepthTexture!==Qt){if(Qt!==null&&qt.has(Qt)&&(I.width!==Qt.image.width||I.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(I)}}let Ct=I.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Mt=!0);let Wt=qt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Wt[G])?X=Wt[G][K]:X=Wt[G],Y=!0):I.samples>0&&te.useMultisampledRTT(I)===!1?X=qt.get(I).__webglMultisampledFramebuffer:Array.isArray(Wt)?X=Wt[K]:X=Wt,et.copy(I.viewport),at.copy(I.scissor),Ft=I.scissorTest}else et.copy(Vt).multiplyScalar(ct).round(),at.copy(re).multiplyScalar(ct).round(),Ft=ge;if(K!==0&&(X=R),mt.bindFramebuffer(V.FRAMEBUFFER,X)&&mt.drawBuffers(I,X),mt.viewport(et),mt.scissor(at),mt.setScissorTest(Ft),Y){let bt=qt.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,bt.__webglTexture,K)}else if(Mt){let bt=G;for(let Ct=0;Ct<I.textures.length;Ct++){let Wt=qt.get(I.textures[Ct]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ct,Wt.__webglTexture,K,bt)}}else if(I!==null&&K!==0){let bt=qt.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,bt.__webglTexture,K)}k=-1};function Yh(I){let G=qt.get(I);return(G.__readFormat!==I.format||G.__readType!==I.type)&&(G.__readFormat=I.format,G.__readType=I.type,G.__formatReadable=Re.textureFormatReadable(I.format),G.__typeReadable=Re.textureTypeReadable(I.type)),G}this.readRenderTargetPixels=function(I,G,K,X,Y,Mt,Ut,bt=0){if(!(I&&I.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=qt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Wt=mt.getBoundFramebuffer(V.READ_FRAMEBUFFER);mt.bindFramebuffer(V.READ_FRAMEBUFFER,Ct);try{let Qt=I.textures[bt],xe=Qt.format,Ot=Qt.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+bt);let de=Yh(Qt);if(de.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-X&&K>=0&&K<=I.height-Y&&V.readPixels(G,K,X,Y,dt.convert(xe),dt.convert(Ot),Mt)}finally{mt.bindFramebuffer(V.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(I,G,K,X,Y,Mt,Ut,bt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=qt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(G>=0&&G<=I.width-X&&K>=0&&K<=I.height-Y){let Wt=mt.getBoundFramebuffer(V.READ_FRAMEBUFFER);mt.bindFramebuffer(V.READ_FRAMEBUFFER,Ct);let Qt=I.textures[bt],xe=Qt.format,Ot=Qt.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+bt);let de=Yh(Qt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ve),V.bufferData(V.PIXEL_PACK_BUFFER,Mt.byteLength,V.STREAM_READ),V.readPixels(G,K,X,Y,dt.convert(xe),dt.convert(Ot),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(V.READ_FRAMEBUFFER,Wt);let Pe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await vf(V,Pe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ve),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Mt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ve),V.deleteSync(Pe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,K=0){let X=Math.pow(2,-K),Y=Math.floor(I.image.width*X),Mt=Math.floor(I.image.height*X),Ut=G!==null?G.x:0,bt=G!==null?G.y:0;te.setTexture2D(I,0),mt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,Ut,bt,Y,Mt),mt.unbindTexture()},this.copyTextureToTexture=function(I,G,K=null,X=null,Y=0,Mt=0){let Ut,bt,Ct,Wt,Qt,xe,Ot,de,Ve,Pe=I.isCompressedTexture?I.mipmaps[Mt]:I.image;if(K!==null)Ut=K.max.x-K.min.x,bt=K.max.y-K.min.y,Ct=K.isBox3?K.max.z-K.min.z:1,Wt=K.min.x,Qt=K.min.y,xe=K.isBox3?K.min.z:0;else{let be=Math.pow(2,-Y);Ut=Math.floor(I.width*be),bt=Math.floor(I.height*be),I.isDataArrayTexture?Ct=Pe.depth:I.isData3DTexture?Ct=Math.floor(Pe.depth*be):Ct=1,Wt=0,Qt=0,xe=0}X!==null?(Ot=X.x,de=X.y,Ve=X.z):(Ot=0,de=0,Ve=0);let Ce=dt.convert(G.format),ui=dt.convert(G.type),Bt;G.isData3DTexture?(te.setTexture3D(G,0),Bt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(te.setTexture2DArray(G,0),Bt=V.TEXTURE_2D_ARRAY):(te.setTexture2D(G,0),Bt=V.TEXTURE_2D),mt.activeTexture(V.TEXTURE0),mt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),mt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),mt.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let _i=mt.getParameter(V.UNPACK_ROW_LENGTH),Ee=mt.getParameter(V.UNPACK_IMAGE_HEIGHT),Qn=mt.getParameter(V.UNPACK_SKIP_PIXELS),fi=mt.getParameter(V.UNPACK_SKIP_ROWS),Ao=mt.getParameter(V.UNPACK_SKIP_IMAGES);mt.pixelStorei(V.UNPACK_ROW_LENGTH,Pe.width),mt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Pe.height),mt.pixelStorei(V.UNPACK_SKIP_PIXELS,Wt),mt.pixelStorei(V.UNPACK_SKIP_ROWS,Qt),mt.pixelStorei(V.UNPACK_SKIP_IMAGES,xe);let Fn=I.isDataArrayTexture||I.isData3DTexture,ts=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let be=qt.get(I),si=qt.get(G),ki=qt.get(be.__renderTarget),Le=qt.get(si.__renderTarget);mt.bindFramebuffer(V.READ_FRAMEBUFFER,ki.__webglFramebuffer),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let je=0;je<Ct;je++)Fn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(I).__webglTexture,Y,xe+je),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(G).__webglTexture,Mt,Ve+je)),V.blitFramebuffer(Wt,Qt,Wt+Ut,Qt+bt,Ot,de,Ot+Ut,de+bt,V.DEPTH_BUFFER_BIT,V.NEAREST);mt.bindFramebuffer(V.READ_FRAMEBUFFER,null),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||I.isRenderTargetTexture||qt.has(I)){let be=qt.get(I),si=qt.get(G);mt.bindFramebuffer(V.READ_FRAMEBUFFER,L),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,D);for(let ki=0;ki<Ct;ki++)Fn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,be.__webglTexture,Y,xe+ki):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,be.__webglTexture,Y),ts?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,si.__webglTexture,Mt,Ve+ki):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,si.__webglTexture,Mt),Y!==0?V.blitFramebuffer(Wt,Qt,Wt+Ut,Qt+bt,Ot,de,Ot+Ut,de+bt,V.COLOR_BUFFER_BIT,V.NEAREST):ts?V.copyTexSubImage3D(Bt,Mt,Ot,de,Ve+ki,Wt,Qt,Ut,bt):V.copyTexSubImage2D(Bt,Mt,Ot,de,Wt,Qt,Ut,bt);mt.bindFramebuffer(V.READ_FRAMEBUFFER,null),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ts?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Bt,Mt,Ot,de,Ve,Ut,bt,Ct,Ce,ui,Pe.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Bt,Mt,Ot,de,Ve,Pe.width,Pe.height,Ct,Ce,Pe.data):V.texSubImage3D(Bt,Mt,Ot,de,Ve,Ut,bt,Ct,Ce,ui,Pe):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Mt,Ot,de,Ut,bt,Ce,ui,Pe.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Mt,Ot,de,Pe.width,Pe.height,Ce,Pe.data):V.texSubImage2D(V.TEXTURE_2D,Mt,Ot,de,Ut,bt,Ce,ui,Pe);mt.pixelStorei(V.UNPACK_ROW_LENGTH,_i),mt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ee),mt.pixelStorei(V.UNPACK_SKIP_PIXELS,Qn),mt.pixelStorei(V.UNPACK_SKIP_ROWS,fi),mt.pixelStorei(V.UNPACK_SKIP_IMAGES,Ao),Mt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Bt),mt.unbindTexture()},this.initRenderTarget=function(I){qt.get(I).__webglFramebuffer===void 0&&te.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?te.setTextureCube(I,0):I.isData3DTexture?te.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?te.setTexture2DArray(I,0):te.setTexture2D(I,0),mt.unbindTexture()},this.resetState=function(){N=0,F=0,H=null,mt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Ch={pine:[{w:4.004,h:4.805,ax:1.05,ay:.26},{w:3.995,h:4.793,ax:1.719,ay:.291},{w:4.607,h:5.528,ax:2.685,ay:.201}],pineS:[{w:4.004,h:4.805,ax:1.05,ay:.26},{w:3.995,h:4.793,ax:1.719,ay:.291},{w:4.607,h:5.528,ax:2.685,ay:.201}],green:[{w:5.318,h:6.381,ax:1.479,ay:1.445},{w:7.177,h:8.613,ax:3.001,ay:1.964},{w:6.467,h:7.76,ax:3.035,ay:1.597}],spring:[{w:5.354,h:6.425,ax:1.865,ay:2.157},{w:5.644,h:6.773,ax:1.993,ay:1.156},{w:6.467,h:7.76,ax:3.035,ay:1.597}],autumn:[{w:5.318,h:6.381,ax:1.479,ay:1.445},{w:7.177,h:8.613,ax:3.001,ay:1.964},{w:6.467,h:7.76,ax:3.035,ay:1.597}],winter:[{w:5.056,h:6.068,ax:1.323,ay:1.312},{w:6.918,h:8.302,ax:2.851,ay:1.862},{w:6.138,h:7.365,ax:2.869,ay:1.433}],grass:[{w:1.032,h:.688,ax:.58,ay:.185},{w:1.184,h:.789,ax:.648,ay:.302},{w:1.183,h:.789,ax:.634,ay:.131},{w:1.565,h:1.044,ax:.759,ay:.135}]};var Zv=["pine","pineS","green","spring","autumn","winter"],Ph={};function Di(r,t=!0,e=!1){if(Ph[r])return Ph[r];let i=new En().load(r,()=>{i.ready=!0,(i.cbs||[]).forEach(n=>n())});return i.colorSpace=t?Oe:$i,i.anisotropy=8,e&&(i.wrapS=i.wrapT=kn),Ph[r]=i}var Kv=(r,t)=>{let e=Zv.indexOf(r),i=Ch[r][t];return[t/3,1-(e+1)/6,1/3,1/6,i.w,i.h,i.ax,i.ay]},$v=r=>{let t=Ch.grass[r];return[r/4,0,1/4,1,t.w,t.h,t.ax,t.ay]},od=r=>`
attribute vec3 iPos; attribute vec4 iUv; attribute vec4 iBox; attribute vec4 iS; // iS: \uD06C\uAE30, \uB4A4\uC9D1\uAE30, \uBC1D\uAE30, \uD754\uB4E4\uB9BC
uniform vec3 uRt; uniform vec2 uEl; uniform float uTime; uniform vec2 uPos[10]; varying vec2 vUv; varying float vT; varying float vF; varying float vFd; varying float vH;
void main(){ float row=position.y; float y01=row<.5?0.:row<1.5?iBox.w/iBox.y:1.; vUv=iUv.xy+vec2(position.x,y01)*iUv.zw; float qx=(position.x*iBox.x-iBox.z)*iS.y*iS.x, qy=(y01*iBox.y-iBox.w)*iS.x; vH=y01;
 float sw=sin(uTime*1.5+iPos.x*1.3+iPos.z*.9)*.6+sin(uTime*2.9+iPos.x*2.7)*.4; qx+=sw*iS.w*max(qy,0.); 
 vec3 w=iPos+uRt*qx; if(qy>=0.) w.y+=qy/uEl.x; else { w.y+=.012; w.z-=qy/uEl.y; }
 vT=iS.z; vFd=0.; ${r?"":"for(int i=0;i<10;i++){ vec2 d=iPos.xz-uPos[i]; if(abs(d.x)<.8&&d.y>-.12&&d.y<1.35) vFd=1.; }"}
 vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Jv=`
uniform sampler2D map; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; varying vec2 vUv; varying float vT; varying float vF; varying float vFd; varying float vH;
void main(){ vec4 c=texture2D(map,vUv,-.8); float a=clamp((c.a-.38)/max(fwidth(c.a),.02)+.5,0.,1.); if(a<.05) discard; if(vFd>.5) discard;
 float f=smoothstep(uFr.x,uFr.y,vF); gl_FragColor=vec4(mix(c.rgb*uTint*vT,uFog,f),a);
 #include <colorspace_fragment>
}`,jv=`#include <packing>
uniform sampler2D map; varying vec2 vUv; void main(){ if(texture2D(map,vUv).a<.42) discard; gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }`;function dn(r,t){let e=r.length,i=new Ii;i.setAttribute("position",new Lt([0,0,0,1,0,0,0,1,0,1,1,0,0,2,0,1,2,0],3)),i.setIndex([0,1,3,0,3,2,2,3,5,2,5,4]);let n=new Float32Array(e*3),s=new Float32Array(e*4),o=new Float32Array(e*4),a=new Float32Array(e*4);r=r.slice().sort((d,p)=>p[2]-d[2]),r.forEach(([d,p,x,m,g,w,b,M],E)=>{let _=m==="grass"?$v(g):Kv(m,g);n.set([d,p,x],E*3),s.set(_.slice(0,4),E*4),o.set(_.slice(4),E*4),a.set([w,M?-1:1,b,t.sway||0],E*4)});let l=(d,p,x)=>i.setAttribute(d,new oi(p,x));l("iPos",n,3),l("iUv",s,4),l("iBox",o,4),l("iS",a,4),i.instanceCount=e;let c={value:t.map},u={map:c,uRt:t.uRt,uEl:{value:new nt(Math.cos(t.el),Math.sin(t.el))},uTime:t.uTime,uPos:t.uPos||{value:Array.from({length:10},()=>new nt(999,999))},uTint:t.uTint||{value:new B(1,1,1)},uFog:t.uFog||{value:new $("#000")},uFr:t.uFr||{value:new nt(1e5,1e6)}},f=new he({vertexShader:od(!1),fragmentShader:Jv,uniforms:u,side:we,alphaToCoverage:!0}),h=new Ht(i,f);if(h.frustumCulled=!1,t.sun){h.castShadow=!0;let d=new B(0,1,0).cross(t.sun).normalize();h.customDepthMaterial=new he({vertexShader:od(!0),fragmentShader:jv,uniforms:{...u,uRt:{value:d}},side:we})}return h}function Ul(r,t){let e=Di("art/n_grass.webp",!0,!0),i=Di("art/n_dirt.webp",!0,!0),n=new ti({vertexColors:!0,map:i});return n.onBeforeCompile=s=>{s.uniforms.tG={value:e},s.uniforms.tD={value:i},s.uniforms.uRep={value:r},s.uniforms.uK={value:t??1},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tD; uniform float uRep; uniform float uK;`).replace("#include <map_fragment>",`
  { vec2 q=vMapUv*uRep; mat2 r=mat2(.8,.6,-.6,.8); vec3 g=texture2D(tG,q).rgb/vec3(0.2915,0.3208,0.1263), g2=texture2D(tG,r*q*.37).rgb/vec3(0.2915,0.3208,0.1263); vec3 d=texture2D(tD,q*.9).rgb/vec3(0.8659,0.8659,0.8659), d2=texture2D(tD,r*q*.31).rgb/vec3(0.8659,0.8659,0.8659);
   g=mix(vec3(dot(g,vec3(.333))),g,.45)*mix(vec3(1.),g2,.45); d=mix(vec3(1.),d,1.25)*mix(vec3(1.),d2,.6); vec3 vc=vColor.rgb; float gr=smoothstep(-.10,.035,vc.g-vc.r)*smoothstep(.0,.03,vc.g-vc.b); vec3 k=mix(d,g,gr); diffuseColor.rgb*=mix(vec3(1.),clamp(k,.15,2.4),uK); }`)},n}var Oi=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float wv(vec2 p){ return n(p)*.55+n(p*2.13+7.)*.3+n(p*4.7+3.)*.15; }
vec2 gr(vec2 p){ float e=.12; float a=wv(p); return vec2(wv(p+vec2(e,0.))-a,wv(p+vec2(0.,e))-a)/e; }
vec2 flow(vec2 p,vec2 v,float t){ float a=fract(t),b=fract(t+.5); vec2 g=gr(p-v*(a-.5)), k=gr(p+17.3-v*(b-.5)); return mix(g,k,abs(a*2.-1.)); }`;function ad(r,t){let e=new Ii;e.setAttribute("position",new Lt([0,0,0,1,0,0,1,1,0,0,1,0],3)),e.setIndex([0,1,2,0,2,3]);let i=(f,h)=>{let d=new oi(new Float32Array(r*h),h);return d.setUsage(Pn),e.setAttribute(f,d),d},n=i("iP",4),s=i("iD",4),o=i("iK",4);e.instanceCount=0;let a=new En().load("art/hq/flames.webp");a.colorSpace=Oe,a.anisotropy=4;let l=new he({transparent:!0,depthWrite:!1,side:we,blending:ds,blendSrc:oo,blendDst:Zn,uniforms:{map:{value:a},uTime:t,uInv:{value:0},uDim:{value:1}},vertexShader:"attribute vec4 iP; attribute vec4 iD; attribute vec4 iK; varying vec2 vU; varying vec4 vK; void main(){ vU=position.xy; vK=iK; vec3 v=normalize(cameraPosition-iP.xyz), d=normalize(iD.xyz), s=normalize(cross(iK.w>.5?d:vec3(0.,1.,0.),v)); vec3 w=iK.w>.5?iP.xyz+d*(position.x-.93)*iD.w+s*(position.y-.5)*iP.w:iP.xyz+d*(position.y-.04)*iD.w+s*(position.x-.5)*iP.w; vec4 mv=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mv; vec4 q=projectionMatrix*vec4(mv.xy,mv.z+.7,1.); gl_Position.z=q.z/q.w*gl_Position.w; }",fragmentShader:`uniform sampler2D map; uniform float uTime; uniform float uInv; uniform float uDim; varying vec2 vU; varying vec4 vK; ${Oi}
   vec3 cel(float c,vec2 u){ c=mod(c,vK.w>.5?2.:4.); u=clamp(u,.012,.988); return texture2D(map,vec2((c+u.x)*.25,1.-(vK.x+1.-u.y)*.25)).rgb; }
   void main(){ float sd=floor(vK.y*64.+.5)/64., t=uTime*(vK.w>.5?3.2:1.)+sd*7.; vec2 u=vU; float y=vK.w>.5?1.-u.x:u.y; float a1=n(vec2(u.x*3.+sd*9.,y*2.6-t*2.1)), a2=n(vec2(u.x*7.-sd*5.,y*5.5-t*3.6)); vec2 wv2=vec2((a1-.5)*.20+(a2-.5)*.075,(a2-.5)*.10)*smoothstep(.02,.65,y); if(vK.w>.5) u+=wv2.yx*vec2(.4,.9); else { u+=wv2; u.y/=(.90+.16*n(vec2(t*1.3,sd*3.))); }
    float f=t*1.9+sd*4., c=floor(f), k=smoothstep(.25,.75,fract(f)); vec3 A=mix(cel(c+floor(sd*4.),u),cel(c+1.+floor(sd*4.),u),k); if(vK.w<.5) A*=.84+.30*n(vec2(t*4.,sd*11.)); A*=vK.z; if(u.y<0.||u.y>1.||u.x<0.||u.x>1.) A*=0.; float l=max(A.r,A.g); float al=smoothstep(.015,.42,l); if(al<.01) discard; vec3 o=min(A*uDim,.94); if(uInv>.5){ vec3 a=2.51-2.43*o,b=.03-.59*o,e=.14*o; o=(-b+sqrt(max(b*b+4.*a*e,0.)))/(2.*a); } gl_FragColor=vec4(o,al*.62);
   #include <colorspace_fragment>
   }`}),c=new Ht(e,l);c.frustumCulled=!1,c.renderOrder=6;let u=0;return{mesh:c,m:l,begin(){u=0},add(f,h,d,p,x,m,g,w,b,M,E,_){u>=r||(n.array.set([f,h,d,p],u*4),s.array.set([x,m,g,w],u*4),o.array.set([b,M,E,_?1:0],u*4),u++)},end(){n.needsUpdate=s.needsUpdate=o.needsUpdate=!0,e.instanceCount=u}}}function Bl(r,t,e,i=1){let n=l=>{let c=new Ii;c.setAttribute("position",new Lt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),c.setIndex([0,1,2,0,2,3]);let u=new oi(new Float32Array(r*4),4),f=new oi(new Float32Array(r),1);u.setUsage(Pn),c.setAttribute("iP",u),c.setAttribute("iT",f),c.instanceCount=0;let h=new he({transparent:!0,depthWrite:!1,side:we,blending:l?Yn:ds,blendSrc:oo,blendDst:Zn,uniforms:{uRt:t,uTime:e,uK:{value:i}},vertexShader:`attribute vec4 iP; attribute float iT; uniform vec3 uRt; uniform float uTime; varying vec2 vU; varying float vS; varying float vA; void main(){ vU=vec2(position.x+.5,position.y); vS=iP.x*7.3+iP.z*3.1; vA=clamp((uTime-iT)*1.4,0.,1.); float s=iP.w*vA; ${l?"vec3 w=iP.xyz+uRt*(position.x*s*(1.5+position.y*2.2)+position.y*position.y*s*.9)+vec3(0.,s*(.45+position.y*3.4),0.);":"vec3 w=iP.xyz+uRt*position.x*s*1.75+vec3(0.,position.y*s*1.95-.05*s,0.);"} vec4 mv=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mv; vec4 q=projectionMatrix*vec4(mv.xy,mv.z+.9,1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,fragmentShader:`uniform float uTime; uniform float uK; varying vec2 vU; varying float vS; varying float vA; ${Oi}
   void main(){ float t=uTime+vS; vec2 u=vU; ${l?"float n1=wv(vec2(u.x*2.6+vS,u.y*3.4-t*.55)); float n2=wv(vec2(u.x*5.+vS,u.y*6.-t*.9)); float d=abs(u.x-.5)*2.; float a=smoothstep(.26,.66,n1*.7+n2*.35)*(1.-smoothstep(.35,1.,d))*smoothstep(0.,.12,u.y)*(1.-smoothstep(.45,1.,u.y)); vec3 c=mix(vec3(.10,.085,.075),vec3(.30,.28,.26),u.y+n2*.3); gl_FragColor=vec4(c,a*.88*vA*uK);":`float sd=floor(vS*32.+.5)/32.; float y=u.y*1.18-.10; float x=(u.x-.5)*1.9; float w1=wv(vec2(x*2.2+vS,y*2.4-t*1.5)); x+=(w1-.5)*.55*smoothstep(0.,.7,y); y+=(wv(vec2(x*3.+vS*2.,y*3.-t*1.2))-.5)*.10;
    float H=0.; for(int i=0;i<38;i++){ float k=float(i); float h1=h(vec2(k,sd)), h2=h(vec2(k+31.,sd)), h3=h(vec2(k+67.,sd)); float cy=t*(.62+.50*h1)+h2; float ph=fract(cy); float h4=h(vec2(k,floor(cy)+sd)); float px=(h4-.5)*1.15*(1.-.62*ph)+sin(cy*5.+k)*.05*ph; float py=ph*(.30+.80*h3*h3+.18*h3)*(1.15-abs(h4-.5)*.9); float r=mix(.115,.020,ph)*(.70+.6*h1); vec2 d=vec2(x-px,(y-py)*.52); H+=(1.-ph)*(1.-ph*.35)*smoothstep(0.,.10,ph)*exp(-dot(d,d)/(r*r)); }
    float e1=wv(vec2(x*5.+vS,y*3.6-t*3.0)), e2=wv(vec2(x*12.-vS,y*8.-t*5.0)); float f=H*(.52+.62*e1+.26*e2)-.10-.16*(1.-e2)*smoothstep(.1,.6,y);
    float a=smoothstep(.03,.75,f)*(1.-.35*smoothstep(.45,1.,y)); vec3 c=mix(vec3(.42,.11,.02),vec3(.86,.27,.03),smoothstep(.05,.5,f)); c=mix(c,vec3(1.,.42,.05),smoothstep(.32,.95,f)); c=mix(c,vec3(1.,.70,.22),smoothstep(.85,1.7,f)); c=mix(c,vec3(1.,.90,.60),smoothstep(1.9,3.2,f)); a*=vA; gl_FragColor=vec4(c*a*1.15,a*.72);`}
   #include <colorspace_fragment>
   }`}),d=new Ht(c,h);return d.frustumCulled=!1,d.renderOrder=l?7:6,d},s=n(!1),o=n(!0),a=0;return{fire:s,smoke:o,get n(){return a},clear(){a=0,s.geometry.instanceCount=o.geometry.instanceCount=0},add(l,c,u,f,h,d=1){if(!(a>=r)){s.geometry.attributes.iP.array.set([l,c,u,f],a*4),o.geometry.attributes.iP.array.set([l,c,u,f*d],a*4),s.geometry.attributes.iT.array[a]=o.geometry.attributes.iT.array[a]=h,a++;for(let p of[s,o])p.geometry.attributes.iP.needsUpdate=!0,p.geometry.attributes.iT.needsUpdate=!0,p.geometry.instanceCount=a}}}}var Ol=12,ld=8,cd=.866,ye=(r,t)=>[r+.5*(t&1),t*cd],ni=5.75,qe=3.5*cd,se=(r,t,e)=>r<t?t:r>e?e:r,_t=(r,t,e)=>r+(t-r)*e,lt=(r,t,e)=>{let i=se((e-r)/(t-r),0,1);return i*i*(3-2*i)};function He(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function zl(r,t){let e=Math.imul(r|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Ye(r,t){let e=Math.floor(r),i=Math.floor(t),n=r-e,s=t-i,o=n*n*(3-2*n),a=s*s*(3-2*s);return _t(_t(zl(e,i),zl(e+1,i),o),_t(zl(e,i+1),zl(e+1,i+1),o),a)}function ai(r,t,e=4){let i=0,n=.5,s=1;for(let o=0;o<e;o++)i+=n*Ye(r*s,t*s),n*=.5,s*=2.03;return i}var Ih={plain:{sky:"#B8A987",fog:"#CBB994",sun:"#F4C98A",sunI:2.5,amb:1.25,dirt:"#CDB78B",grass:"#8E966A",rock:"#827C6C",gAmt:.5,fogN:15,fogF:34,drift:"dust",tint:[1.03,.98,.9]},forest:{sky:"#A3A48F",fog:"#B3B39B",sun:"#EFD3A0",sunI:2,amb:1.35,dirt:"#A6946C",grass:"#76825A",rock:"#77756A",gAmt:.75,fogN:12,fogF:28,drift:"leaf",tint:[.95,.99,.92]},hill:{sky:"#A5A79F",fog:"#B9B6A6",sun:"#EBCB98",sunI:2.3,amb:1.25,dirt:"#B9A478",grass:"#8A8E69",rock:"#7D776A",gAmt:.35,fogN:13,fogF:30,drift:"dust",tint:[.98,.98,.96]},marsh:{sky:"#A9A47F",fog:"#B5B08E",sun:"#E8CC94",sunI:1.7,amb:1.45,dirt:"#94885F",grass:"#737F55",rock:"#6C6C5E",gAmt:.8,fogN:9,fogF:25,drift:"mist",tint:[.94,.97,.88]},snow:{sky:"#B9C0C6",fog:"#CDD3D6",sun:"#F2E3CC",sunI:1.9,amb:1.6,dirt:"#DADDDB",grass:"#C3C6BB",rock:"#8B8C8A",gAmt:.3,fogN:11,fogF:27,drift:"snow",tint:[.95,.99,1.06]},waste:{sky:"#C79F6E",fog:"#D2AC7C",sun:"#FFC27A",sunI:2.7,amb:1.15,dirt:"#CFA873",grass:"#A79A64",rock:"#8A7458",gAmt:.15,fogN:13,fogF:30,drift:"dust",tint:[1.08,.97,.84]}};function ys(r,t,e,i){let n=document.createElement("canvas");n.width=r,n.height=t,e(n.getContext("2d"),r,t);let s=new cn(n);return s.colorSpace=Oe,i&&(s.wrapS=s.wrapT=kn,s.repeat.set(i,i)),s.anisotropy=4,s}function Qv(r,t,e,i){let n=document.createElement("canvas");n.width=r,n.height=t;let s=n.getContext("2d");e(s,r,t);let o=s.getImageData(0,0,r,t).data,a=new Uint8Array(r*t*4);for(let c=0;c<t;c++)for(let u=0;u<r;u++){let f=(c*r+u)*4,h=((t-1-c)*r+u)*4,d=o[f+3]>40?o[f]/200:.95;a[h]=Math.min(255,i[0]*d),a[h+1]=Math.min(255,i[1]*d),a[h+2]=Math.min(255,i[2]*d),a[h+3]=o[f+3]}let l=new bn(a,r,t,Mi);return l.colorSpace=Oe,l.magFilter=Qe,l.minFilter=Cn,l.generateMipmaps=!0,l.needsUpdate=!0,l}var hr={};function tx(r,t,e){let i=r+t;if(hr[i])return hr[i];let n=document.createElement("canvas");n.width=2048,n.height=256;let s=n.getContext("2d"),o=new cn(n);o.colorSpace=Oe,o.generateMipmaps=!0,o.anisotropy=4,o.premultiplyAlpha=!1;for(let a=0;a<8;a++){let l=new Image;l.onload=()=>{s.clearRect(a*256,0,256,256),s.save(),s.beginPath(),s.rect(a*256+3,3,250,250),s.clip(),s.drawImage(l,a*256,0,256,256),s.restore(),o.needsUpdate=!0},l.src=e(r,t,a)}return hr[i]=o}var ex=`
attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; // iA: frame, flip, size, tint / iB: rot, alpha, lean, 0
uniform vec3 uR; uniform vec3 uU; uniform vec3 uSh; uniform float uShadow;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
void main(){ float a=iB.x; vec2 p=vec2(position.x*iA.y,position.y); p.x+=p.y*iB.z; vec2 q=vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a))*iA.z; vec3 w;
 if(uShadow>.5) w=iPos+vec3(uR.x,0.,uR.z)*q.x*.9+uSh*q.y+vec3(0.,.018,0.); else w=iPos+uR*q.x+uU*q.y;
 vUv=vec2((uv.x+iA.x)/8.,uv.y); vT=iA.w; vAl=iB.y; vH=uv.y; vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,ix=`
uniform sampler2D map; uniform vec3 uTeam; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uShadow; uniform vec3 uShC; uniform vec3 uLine;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec4 c=texture2D(map,vUv); float f=smoothstep(uFr.x,uFr.y,vF)*.3; if(uShadow<.5&&vAl<.99&&dz(gl_FragCoord.xy)>vAl) discard;
 if(uShadow>.5){ if(c.a<.2) discard; gl_FragColor=vec4(uShC,.42*c.a*vAl*(1.-f)*(1.-vH*.45)); }
 else { if(c.a<.42){ vec2 e=vec2(clamp(fwidth(vUv.x)*1.05,.0006,.0022),clamp(fwidth(vUv.y)*1.05,.005,.018)); float cx=floor(vUv.x*8.); float m=0.; for(int i=0;i<8;i++){ float g=float(i)*.7854; vec2 q=vUv+vec2(cos(g),sin(g))*e; if(floor(q.x*8.)==cx&&q.y>0.&&q.y<1.) m=max(m,texture2D(map,q).a); } if(m<.42) discard; gl_FragColor=vec4(mix(uLine,uFog,f),1.); 
 #include <colorspace_fragment>
 return; } vec3 g=vec3(dot(c.rgb,vec3(.3,.59,.11))); vec3 k=mix(g,c.rgb,1.28); k=max(k,0.); k=k*mix(vec3(1.),uTint,.5)*vT*(.86+.34*vH)*1.08; k=k*k*.62+k*.56; gl_FragColor=vec4(mix(k,uFog,f),1.); }
 #include <colorspace_fragment>
}`,Lh=class{constructor(t,e,i){let n=o=>{let a=new Ii;a.setAttribute("position",new me(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),a.setAttribute("uv",new me(new Float32Array([0,0,1,0,1,1,0,1]),2)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iPos",this.P),a.setAttribute("iA",this.A),a.setAttribute("iB",this.Bb);let l=new he({vertexShader:ex,fragmentShader:ix,uniforms:{map:{value:t},uR:i.uR,uU:i.uU,uSh:i.uSh,uTint:i.uTint,uFog:i.uFog,uFr:i.uFr,uShC:i.uShC,uTeam:{value:i.team},uLine:{value:i.line},uShadow:{value:o?1:0}},transparent:o,depthWrite:!o,side:we});o&&(l.polygonOffset=!0,l.polygonOffsetFactor=-2,l.polygonOffsetUnits=-2);let c=new Ht(a,l);return c.frustumCulled=!1,c.renderOrder=o?3:4,c},s=o=>{let a=new oi(new Float32Array(e*o),o);return a.setUsage(Pn),a};this.P=s(3),this.A=s(4),this.Bb=s(4),this.cap=e,this.body=n(!1),this.sh=n(!0),this.n=0}begin(){this.n=0}add(t,e,i,n,s,o,a,l,c,u){let f=this.n;f>=this.cap||(this.P.array.set([t,e,i],f*3),this.A.array.set([n,s,o,a],f*4),this.Bb.array.set([l,c,u||0,0],f*4),this.n++)}end(){this.P.needsUpdate=this.A.needsUpdate=this.Bb.needsUpdate=!0,this.body.geometry.instanceCount=this.sh.geometry.instanceCount=this.n}};function In(r){let t=0,e=[],i=[],n=[],s=[];for(let{g:a,c:l,m:c}of r){let u=(a.index?a.toNonIndexed():a).clone();c&&u.applyMatrix4(c),e.push(...u.attributes.position.array),i.push(...u.attributes.normal.array),u.attributes.uv?s.push(...u.attributes.uv.array):s.push(...new Array(u.attributes.position.count*2).fill(0));let f=new $(l);for(let h=0;h<u.attributes.position.count;h++)n.push(f.r,f.g,f.b)}let o=new pe;return o.setAttribute("position",new Lt(e,3)),o.setAttribute("normal",new Lt(i,3)),o.setAttribute("color",new Lt(n,3)),o.setAttribute("uv",new Lt(s,2)),o}var O=(r,t,e,i=0,n=0,s=0,o=1,a=1,l=1)=>new Jt().compose(new B(r,t,e),new Je().setFromEuler(new li(i,n,s)),new B(o,a,l)),nx=r=>r.mob,Ln=class{constructor(t,e){this.o=e,this.host=t;let i=this.mob=e.mobile,n=e.season||"\uC5EC\uB984",s=e.wx||{k:"clear",dir:1};this.wx=s;let o={...Ih[e.mood]||Ih.plain},a=(p,x,m)=>"#"+new $(p).lerp(new $(x),m).getHexString();if(n==="\uACA8\uC6B8"&&e.mood!=="waste"){let p=Ih.snow;Object.assign(o,p,{fogN:Math.min(p.fogN,o.fogN),fogF:Math.min(p.fogF,o.fogF),drift:s.k==="snow"?"snow":"dust"}),e.mood="snow"}else n==="\uAC00\uC744"?(o.grass=a(o.grass,"#b08a45",.55),o.sun=a(o.sun,"#ffb36b",.35),o.tint=[o.tint[0]*1.03,o.tint[1]*.98,o.tint[2]*.93],o.drift="leaf"):n==="\uBD04"?(o.grass=a(o.grass,"#9db070",.5),o.gAmt=Math.min(1,o.gAmt+.15),o.drift="petal"):(o.grass=a(o.grass,"#6d8048",.45),o.gAmt=Math.min(1,o.gAmt+.22));s.k==="rain"&&(o.sunI*=.45,o.amb*=.88,o.sky=a(o.sky,"#6f7a7c",.65),o.fog=a(o.fog,"#7e8886",.6),o.fogN-=2,o.fogF-=5,o.dirt=a(o.dirt,"#6b5a3e",.35),o.tint=o.tint.map((p,x)=>p*[.84,.89,.94][x])),s.k==="fog"&&(o.sunI*=.6,o.fog=a(o.fog,"#d9d8cc",.5),o.fogN=12.5,o.fogF=28,o.drift="mist"),s.k==="snow"&&(o.sunI*=.75,o.fogF-=3,o.drift="snow"),this.sea=n,this.M=o,this.rnd=He(e.seed||7);let l=this.R=new ar({antialias:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(window.devicePixelRatio||1,i?1.75:2)),l.shadowMap.enabled=!0,l.shadowMap.type=Zi,l.toneMapping=Si,t.append(l.domElement),l.domElement.className="bt-canvas";let c=this.S=new Mn,u=this.M;c.background=new $(u.sky),c.fog=new Fr(u.fog,u.fogN,u.fogF),this.cam=new ri(35,1,.5,80),this.az=e.siege?-.1:.09,this.az0=this.az,this.el=vs.degToRad(i?52:47),this.zoom=1,this.tgt=new B(ni,0,qe+.15),this.goal=null,this.shk=0,this.shT=0,c.add(new hs(new $("#e9e6da").lerp(new $(u.sky),.3),"#8a7a5a",u.amb*1.75));let f=this.sun=new fs(new $(u.sun).lerp(new $("#ffffff"),.35),u.sunI*1.25),h=new B(-.75,.62,-.52).normalize();this.sd=h,f.position.set(ni+h.x*18,h.y*18,qe+h.z*18),f.target.position.set(ni,0,qe),f.castShadow=!0;let d=f.shadow;d.mapSize.set(i?1024:2048,i?1024:2048),Object.assign(d.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:40}),d.bias=-8e-4,d.normalBias=.03,d.radius=3,c.add(f,f.target),this.env={uR:{value:new B(1,0,0)},uU:{value:new B(0,1,0)},uSh:{value:new B(-h.x/h.y*.62,0,-h.z/h.y*.62)},uTint:{value:new B(...u.tint)},uFog:{value:new $(u.fog)},uFr:{value:new nt(u.fogN,u.fogF)},uShC:{value:new $("#2c2318")},uTime:{value:0}},this.uPos={value:Array.from({length:10},()=>new nt(99,99))},this.hills=[],this.pools=[];for(let p in e.cells){let[x,m]=p.split(",").map(Number),[g,w]=ye(x,m);e.cells[p]==="h"&&this.hills.push([g,w,p===e.hill?.56:.36]),e.cells[p]==="w"&&this.pools.push([g,w])}this.ground(),this.water(),this.flora(),this.props(),e.siege?this.castle():e.hill&&this.banner(e.hill),this.hexes(),this.fxInit(),this.fire=Bl(48,this.env.uR,this.env.uTime),this.S.add(this.fire.smoke),this.fl=ad(420,this.env.uTime),this.S.add(this.fl.mesh),this.tf=[],this.fireN=0,e.siege&&(this.fireSpots=[[10.6,.45,-1.4,.62],[12.9,.5,4.6,.7],[8,1,.35,.45],[13.5,.55,1.7,.8],[7.75,.72,5.3,.42],[12.8,.45,-.7,.7],[8.1,1.5,3.035-.75,.55],[8.1,1.5,3.035+.75,.55],[15.4,.75,3,1.1],[8.3,1.35,ye(8,1)[1]-.5,.6],[8.3,1.35,ye(8,6)[1]+.7,.6],[10.4,.45,7.8,.7],[12.6,.5,7.5,.8],[15.2,.5,-1.5,.8],[9.6,.02,1,.42],[9.9,.02,5.2,.42],[7.8,.75,1.3,.4],[15.6,.6,6.3,.9],[11.7,.5,-3,.8],[7.8,.75,6.6,.4],[8,1.75,3.035,.75],[11.2,.02,2.2,.4]],this.burn(1));for(let[p,x]of this.camp||[])this.fire.add(p,this.h(p,x)+.02,x,.2,0,.55);i&&(this.tgt.x=e.siege?3.2:3),this.units={},this.flocks={},this.dead=[],this.tweens=[],this.last=performance.now(),this.controls(),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.loop=this.loop.bind(this),this.raf=requestAnimationFrame(this.loop)}h(t,e){let i=this.o,n=Math.max(-.6-t,0,t-12.1),s=Math.max(-.6-e,0,e-6.7),o=Math.hypot(n,s),a=(ai(t*.55+9,e*.55+3,3)-.44)*.2;if(i.siege&&t>7.2&&o<1&&(a*=.25),o>0){let f=e<-.6?1:0;a+=lt(.3,5,o)*(ai(t*.28+2,e*.28+7)*1.5-.35)*(f?1.25:.55),a+=lt(4,14,o)*(e<0?3.4:.7)*ai(t*.13+5,e*.13+1),i.siege&&t>12.1&&(a*=.4)}let c=0;for(let[f,h,d]of this.hills){let p=Math.hypot(t-f,e-h)+(Ye(t*3,e*3)-.5)*.12,x=d*(1-lt(.3,1.12,p));c=Math.max(c,x)+Math.min(c,x)*.35}let u=0;for(let[f,h]of this.pools){let d=Math.hypot(t-f,e-h)+(Ye(t*2.6+4,e*2.6)-.5)*.3;u=Math.max(u,1-lt(.34,.66,d))}return _t(a+c,-.13,u)}ground(){let t=this.mob,e=44,i=34,n=t?200:310,s=t?150:240,o=new Ue(e,i,n,s);o.rotateX(-Math.PI/2),o.translate(ni,0,qe-5);let a=o.attributes.position,l=new Float32Array(a.count*3),c=this.M,u=new $(c.dirt),f=new $(c.grass),h=new $(c.rock),d=new $,p=new $("#5f583d"),x=new $("#4d4a33"),m=new $("#B9A478").lerp(u,.35),g=this.o.mood==="snow",w=Object.keys(this.o.cells).filter(M=>this.o.cells[M]==="f").map(M=>ye(...M.split(",").map(Number)));for(let M=0;M<a.count;M++){let E=a.getX(M),_=a.getZ(M),v=this.h(E,_);a.setY(M,v);let y=.12,T=Math.hypot(this.h(E+y,_)-v,this.h(E,_+y)-v)/y,S=ai(E*.8+20,_*.8,4),A=ai(E*3.1,_*3.1+8,3);d.copy(u).lerp(f,lt(.62-c.gAmt*.42,.78-c.gAmt*.3,S*.75+A*.3)*.92),d.lerp(m,se(v*1.6,0,.5)*(g?0:1)),d.lerp(h,lt(.62,1.25,T+(A-.5)*.35)*.8);for(let[L,D]of w){let N=Math.hypot(E-L,_-D);N<.8&&d.lerp(x,(1-lt(.25,.8,N))*.42)}for(let[L,D]of this.pools){let N=Math.hypot(E-L,_-D);N<.95&&d.lerp(p,(1-lt(.42,.9,N))*.5)}let C=Math.abs(_-(qe+Math.sin(E*.5)*.5+(A-.5)*.35));C<.6&&!g&&d.lerp(new $("#b59b6c"),(1-lt(.15,.6,C))*.45),this.o.siege&&E>8.6&&E<13.5&&_>-1&&_<7&&d.lerp(new $("#a99a79"),.6);let R=.86+A*.3;l[M*3]=d.r*R,l[M*3+1]=d.g*R,l[M*3+2]=d.b*R}o.setAttribute("color",new me(l,3)),o.computeVertexNormals();let b=new Ht(o,Ul(22,this.o.mood==="snow"?.38:.85));b.receiveShadow=!0,this.S.add(b)}water(){if(!this.pools.length)return;let t=new Ue(1.9,1.9,1,1);t.rotateX(-Math.PI/2);let e=this.o.mood==="snow",i={uTime:this.env.uTime,uFog:this.env.uFog,uFr:this.env.uFr,uSky:{value:new $(this.M.sky).lerp(new $("#cfe0ea"),.55)},uL:{value:this.sd},uCam:{value:this.cam.position},uIce:{value:e?1:0},uRain:{value:this.wx.k==="rain"?1:0}},n=new he({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 vW; varying float vF; varying vec2 vC; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vW=w.xyz; vC=position.xz; vec4 mv=viewMatrix*modelMatrix*w; vF=-mv.z; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform float uTime; uniform vec3 uFog; uniform vec2 uFr; uniform vec3 uSky; uniform vec3 uL; uniform vec3 uCam; uniform float uIce; uniform float uRain; varying vec3 vW; varying float vF; varying vec2 vC; ${Oi}
   void main(){ vec2 p=vW.xz; float e=length(vC)+(n(p*2.6+vec2(4.,0.))-.5)*.22+(n(p*9.)-.5)*.05; float dep=1.-smoothstep(.12,.60,e); float a=smoothstep(.62,.55,e); if(a<.01) discard;
    vec2 g=gr(p*4.+vec2(uTime*.22,uTime*.1))*.6+gr(p*9.-vec2(uTime*.2,-uTime*.26))*.4; if(uRain>.5) g+=gr(p*22.+uTime*6.)*.5; g*=(1.-uIce)*.22; vec3 N=normalize(vec3(-g.x,1.,-g.y)), V=normalize(uCam-vW); vec3 R=reflect(-V,N); float fr=.06+.7*pow(1.-max(dot(N,V),0.),3.); vec3 sky=mix(uSky*.95,uSky*.5,clamp(R.y,0.,1.)); vec3 c=mix(vec3(.17,.17,.085),vec3(.028,.062,.05),dep); c=mix(c,sky,clamp(fr+.12,0.,.8)); float sp=pow(max(dot(normalize(uL*vec3(1.,1.,-1.)*vec3(1.,1.,1.)+V),N),0.),260.); c+=vec3(1.,.9,.7)*sp*.8;
    float ck=smoothstep(.035,.0,abs(n(p*6.)-.5)); c=mix(c,mix(vec3(.42,.56,.64)+.08*n(p*3.),vec3(.86,.93,.97),ck*.6),uIce*.9); c=mix(c,vec3(.62,.66,.6),smoothstep(.50,.57,e)*.22); float f=smoothstep(uFr.x,uFr.y,vF); gl_FragColor=vec4(mix(c,uFog,f),a*mix(.62,.96,dep));
   #include <colorspace_fragment>
   }`}),s=new yi(t,n,this.pools.length);this.pools.forEach(([o,a],l)=>s.setMatrixAt(l,O(o,-.05,a))),s.renderOrder=1,s.frustumCulled=!1,this.S.add(s)}sway(t,e){let i=this.env.uTime;return t.onBeforeCompile=n=>{n.uniforms.uTime=i,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip=vec3(instanceMatrix[3]); float sw=sin(uTime*1.7+ip.x*1.3+ip.z*.9)*.6+sin(uTime*3.1+ip.x*2.7)*.4; transformed.x+=sw*${e}*position.y*position.y; transformed.z+=sw*${e}*.4*position.y;
#endif`)},t}leafTex(t){let e=He(t+4);return Qv(128,128,(i,n,s)=>{let o=t?120:150;for(let a=0;a<o;a++){let l=e()*6.28,c=Math.sqrt(e())*(t?50:46),u=64+Math.cos(l)*c,f=64+Math.sin(l)*c*(t?.9:.72),h=120+e()*135|0;if(i.strokeStyle=i.fillStyle=`rgb(${h},0,0)`,t)i.beginPath(),i.ellipse(u,f,4+e()*5,2.4+e()*2.6,e()*3,0,7),i.fill();else{let d=6+e()*8;i.lineWidth=1.5+e()*1.6;for(let p=-2;p<=2;p++)i.beginPath(),i.moveTo(u,f),i.lineTo(u+Math.sin(p*.42)*d,f-Math.cos(p*.42)*d),i.stroke()}}},[255,255,255])}crown(t,e,i){let n=[],s=[],o=[],a=[],l=new Je,c=new li,u=new B,f=new B,h=new $;for(let[p,x,m,g,w,b,M,E]of t)for(let _=0;_<M;_++){let v=i()*6.28,y=i()*1.7-.7,T=Math.sqrt(Math.max(0,1-y*y)),S=Math.cos(v)*T,A=y,C=Math.sin(v)*T,R=.72+i()*.3;c.set(-.75+(i()-.5)*1,(i()-.5)*1.2,(i()-.5)*1.2),l.setFromEuler(c),h.set(e[i()*e.length|0]).multiplyScalar(.72+.42*(A*.5+.5)+i()*.12),this.o.mood==="snow"&&A>-.15&&h.lerp(new $("#f4f7f8"),se(.3+A*.6,0,.78));let L=E*(.8+i()*.45),D=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[N,F]of D)u.set(N*L,F*L,0).applyQuaternion(l),n.push(p+S*g*R+u.x,x+A*w*R+u.y,m+C*b*R+u.z),f.set(S,A*.9+.75,C).normalize(),s.push(f.x,f.y,f.z),o.push(h.r,h.g,h.b),a.push(N*.5+.5,F*.5+.5)}let d=new pe;return d.setAttribute("position",new Lt(n,3)),d.setAttribute("normal",new Lt(s,3)),d.setAttribute("color",new Lt(o,3)),d.setAttribute("uv",new Lt(a,2)),d}pine(t){let e=He(t),i=.24,n=[[0,0,0],[i*(e()-.5),.3,.03],[i*1.5*(e()-.5),.58,i*(e()-.5)],[i*1.2*(e()-.5),.92,0]].map(c=>new B(...c)),s=new Ks(n),o=[{g:new Qs(s,9,.028,6),c:"#6b553d"}],a=[],l=6;for(let c=0;c<l;c++){let u=.4+c/(l-1)*.6,f=s.getPoint(Math.min(1,u)),h=c*2.3+e(),d=(1-u*.8)*.34,p=f.x+Math.cos(h)*d,x=f.z+Math.sin(h)*d,m=f.y+.02,g=1.2-u*.6;if(a.push([p,m,x,.2*g,.05*g,.17*g,this.mob?9:15,.105*g]),d>.08){let w=new $s(new B(f.x,f.y-.07,f.z),new B(p,m-.02,x));o.push({g:new Qs(w,1,.012,4),c:"#6b553d"})}}return[In(o),this.crown(a,["#6d7a57","#596448","#7c8660"],e),0]}broad(t){let e=He(t),i=[{g:new Fe(.02,.042,.46,6),c:"#735A3E",m:O(0,.22,0,0,0,.06)}],n=[];for(let s=0;s<6;s++){let o=s*2.4,a=s?.15:0;n.push([Math.cos(o)*a,.56+(e()-.4)*.17,Math.sin(o)*a,.15,.12,.15,this.mob?9:15,.085])}return[In(i),this.crown(n,this.sea==="\uAC00\uC744"?["#c0702f","#d19a3a","#a84f2a","#c98a35"]:this.sea==="\uBD04"?["#ecc3c8","#f3dcdb","#dfa7b0","#b7bd84"]:["#8d9760","#7b8752","#9a9f63"],e),1]}flora(){let t=this.rnd,e=this.o,i=this.S,n=e.mood,s=n==="snow",o=()=>{let S=this.sway(new ti({vertexColors:!0}),.018);return s&&(S.color=new $("#dfe6ea")),S},a=[[],[],[],[]],l=(S,A,C,R)=>a[R].push([S,A,C]);this.cellTrees={};for(let S in e.cells)if(e.cells[S]==="f"){let[A,C]=ye(...S.split(",").map(Number)),R=3+(t()<.35?1:0);for(let L=0;L<R;L++){let D=Math.PI*(1+(L+.5)/R)+(t()-.5)*.3+(L===R-1?1.9:0),N=.3+t()*.16,F=t()<.68;l(A+Math.cos(D)*N,C+Math.sin(D)*N*.9,F?.72+t()*.28:.78+t()*.3,F?t()<.5?0:1:t()<.5?2:3)}}let c=this.mob?130:300,u=n==="waste"?.35:n==="forest"?1.5:1;for(let S=0,A=0;S<c*u&&A<4e3;A++){let C=ni+(t()-.5)*36,R=qe+(t()-.62)*26,L=Math.max(-.9-C,0,C-12.5),D=Math.max(-1-R,0,R-7);if(Math.hypot(L,D)<=.15||R>7&&R<9.5&&Math.abs(C-ni)<5&&t()<.85||e.siege&&C>8&&R>-2.6&&R<9||ai(C*.35+3,R*.35)<.46&&t()<.8)continue;let F=t()<.72;l(C,R,(F?.85:.9)+t()*.55,F?t()<.5?0:1:t()<.5?2:3),S++}let f=this.sea,h=[],d=s?"pineS":"pine",p=s?"winter":f==="\uBD04"?"spring":f==="\uAC00\uC744"?"autumn":"green",x=this.wx.k==="rain"?.82:this.wx.k==="fog"?.92:1.06;a.forEach((S,A)=>S.forEach(([C,R,L])=>h.push([C,this.h(C,R)-.015,R,A<2?d:p,t()*3|0,L*(A<2?.158:.15),x*(s?.86:1)*(.86+t()*.26),t()<.5])));let m={el:this.el,uRt:this.env.uR,uTime:this.env.uTime,uTint:this.env.uTint,uFog:this.env.uFog,uFr:this.env.uFr,uPos:this.uPos};i.add(dn(h,{...m,map:Di("art/n_trees.webp"),sun:this.sd,sway:.012*(this.wx.k==="wind"?3:1)}));let g=[],w=(this.mob?520:1250)*(.35+this.M.gAmt)|0;for(let S=0;S<w*8&&g.length<w;S++){let A=ni+(t()-.5)*24,C=qe+(t()-.55)*17;if(ai(A*.9+20,C*.9,3)<.4+t()*.18||e.siege&&A>7.5&&A<13&&C>-1&&C<7)continue;let R=this.h(A,C);R<-.04||g.push([A,R-.01,C,"grass",t()<.8?t()<.5?0:1:2,.19+t()*.13,.52+t()*.28,t()<.5])}for(let[S,A]of this.pools)for(let C=0;C<13;C++){let R=t()*6.28,L=.52+t()*.16,D=S+Math.cos(R)*L,N=A+Math.sin(R)*L;g.push([D,Math.max(-.06,this.h(D,N))-.01,N,"grass",3,.24+t()*.14,.58+t()*.24,t()<.5])}let b=new $(this.M.grass).lerp(new $(s?"#a8935e":"#c9b98a"),s?.75:.3),M=1/Math.max(b.r,b.g,b.b);i.add(dn(g,{...m,map:Di("art/n_grassclump.webp"),uTint:{value:new B(b.r*M,b.g*M,b.b*M).multiplyScalar(s?.95:x)},sway:.1}));let E=new Yi(1,1),_=E.attributes.position;for(let S=0;S<_.count;S++){let A=.7+.55*Ye(_.getX(S)*1.8+4,_.getZ(S)*1.8+_.getY(S)*2);_.setXYZ(S,_.getX(S)*A,_.getY(S)*A*.7,_.getZ(S)*A)}E.computeVertexNormals();let v=this.mob?70:150,y=new yi(E,new ti({color:this.M.rock,flatShading:!0}),v);for(let S=0;S<v;S++){let A,C,R;do A=ni+(t()-.5)*26,C=qe+(t()-.58)*18;while(e.siege&&A>7.4&&A<13&&C>-1&&C<7);R=A>-.5&&A<12&&C>-.5&&C<6.6?.025+t()*.055:t()*t()*.34+.05,y.setMatrixAt(S,O(A,this.h(A,C)-R*.08,C,t(),t()*6,t(),R,R,R))}y.castShadow=y.receiveShadow=!0,y.frustumCulled=!1,i.add(y);function T(S){return S}}props(){let t=this.rnd,e="#5d4a34",i=[],n=(b,M)=>this.h(b,M),s=(b,M)=>{let E=n(b,M);i.push({g:new Gn(.13,.018,5,14),c:e,m:O(b,E+.05,M,1.25,t()*3,0)});for(let _=0;_<4;_++)i.push({g:new Gt(.25,.014,.014),c:e,m:new Jt().multiplyMatrices(O(b,E+.05,M,1.25,.5,0),O(0,0,0,0,0,_*.785))})},o=(b,M)=>{let E=n(b,M),_=.35+t()*.25;i.push({g:new Fe(.007,.009,_,4),c:"#6a5238",m:O(b,E+_*.38,M,(t()-.5)*.9,0,(t()-.5)*.9)})},a=(b,M)=>i.push({g:new Fe(.09,.09,.018,10),c:t()<.5?"#6b3a30":"#4b4a3f",m:O(b,n(b,M)+.03,M,.25,0,.2)}),l=(b,M)=>{let E=n(b,M);i.push({g:new Gt(.5,.04,.28),c:e,m:O(b,E+.13,M,.05,.6,.28)},{g:new Gt(.5,.12,.02),c:"#4f3f2c",m:O(b+.07,E+.19,M+.1,.05,.6,.28)}),s(b+.3,M-.1)},c=()=>{let b,M;do b=-.8+t()*13.4,M=-.9+t()*8;while(this.o.siege&&b>7.3);return[b,M]};for(let b=0;b<14;b++)o(...c());for(let b=0;b<5;b++)a(...c());s(...c()),l(-.95,.2),this.o.siege||l(12.9,5.4),l(3.2,7.25);let u=this.o.color(this.o.aO??1),f=(b,M,E)=>i.push({g:b,c:M,m:E});this.camp=[];let h=(b,M,E,_)=>{let v=n(b,M),y=new bi(.42*E,.52*E,4,1);y.rotateY(Math.PI/4),f(y,"#dccfae",O(b,v+.42*E,M,0,.15,0,1.2,.9,1)),f(new Gt(.6*E,.24*E,.5*E),"#c4b591",O(b,v+.11*E,M,0,.15,0)),f(new Gt(.61*E,.045*E,.51*E),_,O(b,v+.055*E,M,0,.15,0)),f(new Gt(.16*E,.18*E,.02),"#3a2d22",O(b+.02,v+.08*E,M+.255*E,0,.15,0)),f(new Fe(.008,.01,.3*E,4),"#4a3a26",O(b,v+.74*E,M))},d=(b,M,E)=>{let _=n(b,M);f(new Fe(.012,.018,.42,5),"#6b5236",O(b,_+.13,M,E*.7,0,.75)),f(new Fe(.012,.018,.42,5),"#5d462d",O(b,_+.13,M,-E*.7,0,-.75))},p=(b,M,E,_)=>{let v=Math.ceil(Math.hypot(E-b,_-M)/.24);for(let T=0;T<=v;T++)d(_t(b,E,T/v),_t(M,_,T/v),(T%2?1:-1)*.4);let y=n((b+E)/2,(M+_)/2);f(new Fe(.014,.014,Math.hypot(E-b,_-M)+.2,5),"#6b5236",new Jt().multiplyMatrices(O((b+E)/2,y+.13,(M+_)/2,0,Math.atan2(-(_-M),E-b),0),O(0,0,0,0,0,Math.PI/2)))};for(let[b,M,E]of[[-1.6,1.5,1],[-2.3,2.7,1.15],[-1.7,4,1],[-2.7,.6,.9],[-2.9,4.6,.95],[-2,5.6,.9],[-3.3,1.9,1],[-3.4,3.4,1]])h(b,M,E,u);this.camp.push([-1.25,2.75],[-2,4.85],[-1.35,.75]),p(-1,-.5,-1,.9),p(-1.05,5,-.9,6.4);for(let b=0;b<4;b++)d(-1.2+b*.05,1.9+b*.5,.4);let x=(b,M,E,_,v)=>{let y=n(b,M);f(new Gt(.52*E,.3*E,.4*E),"#a8926a",O(b,y+.13*E,M,0,_)),f(this.roof(.8*E,.66*E,.26*E,v).g,v,O(b,y+.28*E,M,0,_)),f(new Gt(.11*E,.2*E,.02),"#4a3626",new Jt().multiplyMatrices(O(b,y+.1*E,M,0,_),O(0,0,.205*E)))},m=(b,M,E)=>f(new bi(.13*E,.26*E,8),"#c9a555",O(b,n(b,M)+.11*E,M)),g=(b,M,E,_,v)=>{let y=this.sea==="\uACA8\uC6B8"?["#8d8470","#c9c6bb"]:this.sea==="\uAC00\uC744"?["#7d6238","#d3a63f"]:this.sea==="\uBD04"?["#6f5a3a","#8fae55"]:["#5f5233","#6f8f3e"],T=O(b,0,M,0,E),S=Math.round(v/.13);for(let A=0;A<S;A++){let C=(A+.5)/S*v-v/2,R=Math.max(2,Math.round(_/.5));for(let L=0;L<R;L++){let D=(L+.5)/R*_-_/2,N=new B(D,0,C).applyMatrix4(T),F=n(N.x,N.z);f(new Gt(_/R+.02,.05,.115),y[0],O(N.x,F,N.z,0,E)),f(new Gt(_/R-.03,.075,.05),y[1],O(N.x,F+.035,N.z,0,E))}}};if(this.o.siege){x(1.6,-1.8,1,.2,"#6b5b48"),x(2.6,-2.2,1.1,-.15,"#75634c"),x(3.5,-1.75,.9,.35,"#655646"),g(5.2,-2,.05,2,1.1),m(4.05,-1.5,1.2),m(1,-1.5,1);for(let[b,M]of[[-.65,1.2],[-.7,4.9]]){let E=n(b,M);f(new Gt(.34,.05,.9),"#5d4a34",O(b,E+.12,M,0,1.4,0)),f(new Gt(.03,.03,1.5),"#6b5236",O(b,E+.28,M,-.35,1.4,0))}}else{x(3.1,-1.9,1.1,.3,"#6b5b48"),x(4.2,-2.3,1,-.2,"#75634c"),x(5.1,-1.8,.9,.1,"#655646"),x(9.7,-2.1,1,.4,"#6b5b48"),g(6.9,-2.2,.1,2.2,1.1);for(let[b,M,E]of[[13.6,1.5,1],[14.3,2.7,1.1],[13.7,4,1],[14.9,1.1,.9],[15,4.3,.95]])h(b,M,E,this.o.color(this.o.dO));this.camp.push([13.2,2.7]),p(12.8,-.3,12.8,1),p(12.8,5,12.8,6.4)}g(1.8,7.7,.04,2.4,1),g(5.3,7.9,-.05,2.6,1.1),m(3.5,7.6,1.3),m(3.8,7.9,1),this.o.siege||(g(9.2,7.7,.05,2.3,1),x(11.4,7.6,1,.2,"#75634c"));let w=new Ht(In(i),new ti({vertexColors:!0,side:we}));w.castShadow=w.receiveShadow=!0,this.S.add(w)}roof(t,e,i,n){let s=new pe,o=t/2,a=e/2,l=.07,c=[],u=6,f=d=>{let p=1-Math.pow(d,.62)*.92,x=i*d+(d===0?l*.4:0),m=1-(1-p)*.5;return[[-o*p,x,-a*m],[o*p,x,-a*m],[o*p,x,a*m],[-o*p,x,a*m]]};for(let d=0;d<u;d++){let p=f(d/u),x=f((d+1)/u);for(let m=0;m<4;m++){let g=(m+1)%4;c.push(...p[m],...x[m],...p[g],...p[g],...x[m],...x[g])}}let h=f(1);return c.push(...h[0],...h[3],...h[1],...h[1],...h[3],...h[2]),s.setAttribute("position",new Lt(c,3)),s.computeVertexNormals(),{g:s,c:n}}flagMesh(t,e,i){let n=ys(128,96,(h,d,p)=>{h.fillStyle=t,h.fillRect(0,0,d,p),h.strokeStyle="rgba(247,241,228,.75)",h.lineWidth=5,h.strokeRect(5,5,d-10,p-10),e&&(h.fillStyle="#f7f1e4",h.font="bold 62px 'Noto Serif KR',serif",h.textAlign="center",h.textBaseline="middle",h.fillText(e,d/2,p/2+4))}),s=new Ue(.42*i,.3*i,10,1);s.translate(.21*i,0,0);let o=new ti({map:n,side:we}),a=this.env.uTime,l=Math.random()*6;o.onBeforeCompile=h=>{h.uniforms.uTime=a,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.z+=sin(position.x*11.-uTime*6.+${l.toFixed(2)})*.05*position.x/${(.42*i).toFixed(2)}; transformed.y+=sin(position.x*7.-uTime*4.)*.015;`)},o.customProgramCacheKey=()=>"flag"+l.toFixed(2)+i;let c=new Ne,u=new Ht(s,o);u.position.y=.82*i,u.castShadow=!0;let f=new Ht(new Fe(.009*i,.012*i,1*i,5),new ti({color:"#4a3a26"}));return f.position.y=.5*i,f.castShadow=!0,c.add(f,u),c.cloth=u,c}banner(t){let[e,i]=ye(...t.split(",").map(Number)),n=this.hillFlag=this.flagMesh("#8f8468","\u4E18",1.25);n.position.set(e+.36,this.h(e+.36,i-.22)-.03,i-.22),this.S.add(n)}setHill(t){if(!this.hillFlag||this._hc===t)return;this._hc=t;let e=this.hillFlag.position.clone();this.S.remove(this.hillFlag),this.hillFlag=this.flagMesh(t||"#8f8468","\u4E18",1.25),this.hillFlag.position.copy(e),this.S.add(this.hillFlag)}castle(){let t=this.S,e=He(5),i=ys(256,256,(y,T,S)=>{y.fillStyle="#7b705c",y.fillRect(0,0,T,S);for(let A=0;A<8;A++)for(let C=-1;C<5;C++){let R=.86+e()*.28;y.fillStyle=`rgb(${156*R|0},${143*R|0},${118*R|0})`,y.fillRect(C*64+A%2*32+2,A*32+2,60,28),y.fillStyle="rgba(247,235,205,.18)",y.fillRect(C*64+A%2*32+2,A*32+2,60,4)}for(let A=0;A<60;A++)y.fillStyle=`rgba(70,72,50,${e()*.22})`,y.beginPath(),y.ellipse(e()*T,e()*S,4+e()*16,3+e()*22,0,0,7),y.fill()},1),n=new ti({map:i}),s=8.25,o=this.WH=.62,a=.72,l=(y,T,S,A,C,R)=>{let L=new Gt(y,T,S),D=L.attributes.uv,N=L.attributes.normal;for(let H=0;H<D.count;H++){let k=Math.abs(N.getX(H))>.5?S:y,q=Math.abs(N.getY(H))>.5?S:T;D.setXY(H,D.getX(H)*k*1.1,D.getY(H)*q*1.1)}let F=new Ht(L,n);return F.position.set(A,C,R),F.castShadow=F.receiveShadow=!0,t.add(F),F},c=-5.5,u=11.5,f=2.15,h=3.92;l(a,o+.3,f-c,s,o/2-.15,(c+f)/2),l(a,o+.3,u-h,s,o/2-.15,(h+u)/2);for(let y=c;y<u;y+=.26)y>f-.1&&y<h-.1||l(.1,.15,.15,s-a/2+.05,o+.07,y);l(a+.22,.98,.3,s,.42,f-.02),l(a+.22,.98,.3,s,.42,h+.02),l(a+.22,.24,h-f+.3,s,.94,(f+h)/2);for(let y=f;y<=h;y+=.24)l(.09,.13,.14,s-a/2-.06,1.12,y);let d=[],p="#5a5148",x="#6e3a2c",m=(y,T,S)=>d.push({g:y,c:T,m:S}),g=(f+h)/2;m(new Gt(.5,.36,1.25),"#8a7a5c",O(s,1.24,g));for(let y of[-.6,-.2,.2,.6])m(new Fe(.03,.03,.38,6),x,O(s-.3,1.24,g+y));let w=this.roof(1.05,1.85,.34,p);m(w.g,p,O(s,1.42,g)),m(new Gt(.05,.05,1.05),"#4d3d2e",O(s,1.77,g));for(let y of[ye(8,1)[1]-.55,ye(8,6)[1]+.62])l(a+.3,1,.85,s,.4,y),m(new Gt(.55,.3,.55),"#8a7a5c",O(s,1.05,y)),m(this.roof(1,1,.32,p).g,p,O(s,1.2,y));let b=[[10.6,-1.6,.9],[12.9,-.9,1.1],[13.6,1.6,1.2],[13.4,4.4,1],[12.6,7.6,1.1],[10.4,8,.9],[15.4,2.9,1.7],[15.2,-1.6,1.1],[15.6,6.4,1.2],[11.7,-3.1,1],[11.6,.2,.7],[11.9,6.1,.75],[14.4,-3.2,1.1],[17.2,.6,1.2],[17.4,4.9,1.3],[13.9,9.2,1.1],[9.7,-2.7,.7],[9.6,9,.75],[16.8,8.4,1.1]];for(let[y,T,S]of b){let A=this.h(y,T);m(new Gt(.7*S,.42*S,1*S),"#a08e6c",O(y,A+.2*S,T)),m(new Gt(.72*S,.05*S,1.02*S),x,O(y,A+.4*S,T)),m(this.roof(1.08*S,1.42*S,.34*S,p).g,(y*7|0)%2?"#5d554b":"#66594a",O(y,A+.42*S,T))}let M=new ti({vertexColors:!0,side:we});M.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <color_fragment>",`#include <color_fragment>
 if(diffuseColor.r<.16&&diffuseColor.g>.06){ float w=.5+.5*sin((abs(vNormal.x)>abs(vNormal.z)?vWp.z:vWp.x)*95.); float hh=.5+.5*sin(vWp.y*120.); diffuseColor.rgb*=.62+.6*w*(.75+.25*hh); }`)};let E=new Ht(In(d),M);E.castShadow=E.receiveShadow=!0,t.add(E);let _=ys(128,128,(y,T,S)=>{y.fillStyle="#5a3a28",y.fillRect(0,0,T,S);for(let A=0;A<6;A++)y.fillStyle="rgba(0,0,0,.28)",y.fillRect(A*22,0,2,S);y.fillStyle="#3b3a34";for(let A of[18,60,102])y.fillRect(0,A,T,9);y.fillStyle="#c6a559";for(let A=10;A<T;A+=22)for(let C of[22,64,106])y.beginPath(),y.arc(A,C,3,0,7),y.fill()});this.doors=[-1,1].map(y=>{let T=new Ne,S=(h-f-.28)/2,A=new Ht(new Gt(.09,.8,S),new ti({map:_}));return A.position.set(0,.4,-y*S/2),A.castShadow=A.receiveShadow=!0,T.add(A),T.position.set(s-.12,0,g+y*S),T.s=y,t.add(T),T});let v=y=>{let T=this.flagMesh(this.o.color(this.o.dO),"",1.1);T.position.set(s,1.72,g+y),t.add(T)};v(-.45),v(.45)}burn(t){if(!this.o.siege||!this.fire)return;let e=this.fireSpots,i=this.env.uTime.value;for(let n=0;n<t&&this.fireN<e.length;n++){let[s,o,a,l]=e[this.fireN++];this.fire.add(s,o,a,l,i+n*.16+Math.random()*.2)}this.glow||(this.glow=new us("#ff8a3a",0,9,1.4),this.glow.position.set(8.6,1.7,3),this.S.add(this.glow)),this.glowK=Math.min(1,this.fireN/12)}gateHit(){if(this.burn(2),!this.doors)return;let t=this.now;this.tweens.push(e=>{let i=(e-t)/420,n=i<1?Math.sin(i*28)*(1-i)*.05:0;return this.doors.forEach(s=>s.rotation.y=n*s.s),i<1})}gateBreak(){if(this.burn(8),!this.doors)return;let t=this.now;this.tweens.push(e=>{let i=se((e-t)/650,0,1),n=i*i;return this.doors.forEach(s=>{s.rotation.y=-s.s*n*1,s.rotation.z=-n*1.42,s.position.y=.05*n}),i<1})}hexes(){let t=[],e=[],i=[];this.cellV=[];let n=l=>Math.PI/6+l*Math.PI/3,s=1/Math.sqrt(3),o=0;for(let l=0;l<ld;l++)for(let c=0;c<Ol;c++){let[u,f]=ye(c,l),h=this.o.siege&&this.o.cells[c+","+l]==="W",d=o,p=(b,M)=>(h?this.WHv():this.hxY?this.hxY(b,M):this.h(b,M))+.022,x=(b,M)=>(e.push(b,p(b,M),M),o++),m=x(u,f),g=[.45,.86,.86,.95].map(b=>{let M=[];for(let E=0;E<6;E++)for(let _=0;_<3;_++){let v=n(E),y=n(E+1),T=_/3;M.push(x(u+s*b*_t(Math.cos(v),Math.cos(y),T),f+s*b*_t(Math.sin(v),Math.sin(y),T)))}return M}),w=18;for(let b=0;b<w;b++){let M=(b+1)%w;i.push(m,g[0][M],g[0][b]);for(let[E,_]of[[0,1],[2,3]])i.push(g[E][b],g[E][M],g[_][b],g[E][M],g[_][M],g[_][b])}this.cellV.push({s:d,fill:37,all:o-d})}let a=new pe;a.setAttribute("position",new Lt(e,3)),this.hc=new me(new Float32Array(o*4),4),this.hc.setUsage(Pn),a.setAttribute("color",this.hc),a.setIndex(i),this.hm=new Ht(a,new ci({vertexColors:!0,transparent:!0,depthWrite:!1,side:we,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.hm.renderOrder=2,this.hm.frustumCulled=!1,this.S.add(this.hm)}WHv(){return .62}paint(t){let e=this.constructor.HL;this.cellV.forEach((i,n)=>{let s=n%Ol+","+Math.floor(n/Ol),o=this.hlS&&this.HLS[t[s]]||e[t[s]]||e._;for(let a=0;a<i.all;a++){let c=a<i.fill?o[0]:o[1];this.hc.array.set(c,(i.s+a)*4)}}),this.hc.needsUpdate=!0}addUnit(t){let e=this.mob,i=t.type==="cav",n=i?e?4:6:e?8:12,s=i?e?2:3:4,o=Math.ceil(n/s),a=He(t.id.charCodeAt(0)*31+t.id.charCodeAt(1)*7+3),l=[];for(let d=0;d<n;d++){let p=d%s,x=Math.floor(d/s),m=Math.min(s,n-x*s);l.push({a:(p-(m-1)/2)*(i?.34:.215)+(a()-.5)*.06,b:(x-(o-1)/2)*(i?.38:.26)*-1+(a()-.5)*.06,ph:a()*10,k:.95+a()*.1,d:a(),alive:!0})}let c=t.oid+t.type;if(!this.flocks[c]){let d=this.flocks[c]=new Lh(tx(t.oid,t.type,this.o.imgUrl),170,{...this.env,team:new $(this.o.color(t.oid)).lerp(new $("#777777"),.3),line:new $(this.o.color(t.oid)).lerp(new $("#0d0a08"),.8)});this.S.add(d.sh,d.body)}let[u,f]=ye(t.x,t.y),h=this.units[t.id]={s:t,key:c,men:l,x:u,z:f,face:t.face,fa:t.face*Math.PI/3,mode:"idle",t0:0,off:[0,0],flag:null,cav:i,size:i?1.3:t.type==="bow"?.95:1.19,foot:i?.094:.05};h.flag=this.flagMesh(this.o.color(t.oid),t.hero?"\u5C07":"",t.hero?1.12:.8),this.S.add(h.flag);{let d=new Wr(.5,32);d.rotateX(-Math.PI/2);let p=h.base=new Ht(d,new ci({color:this.o.color(t.oid),transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30}));p.renderOrder=2,this.S.add(p);let x=new Qr(.455,.52,40);x.rotateX(-Math.PI/2);let m=new Ht(x,new ci({color:new $(this.o.color(t.oid)).multiplyScalar(1.25),transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-34}));m.renderOrder=2,m.position.y=.004,p.add(m)}return h}ground0(t,e,i){return this.o.siege&&t>7.86&&t<8.64?Math.abs(e-3.035)>.9?this.WHv():.02:this.h(t,e)}sync(t,e,i){for(let n of t){let s=this.units[n.id];if(!s){if(n.n<=0)continue;s=this.addUnit(n)}if(!s.walking&&n.n>0){let[c,u]=ye(n.x,n.y);Math.hypot(c-s.x,u-s.z)>.01&&(s.rout0!==n.routed&&n.routed?this.glide(s,c,u,520):this.o.phase&&this.o.phase()==="deploy"?this.glide(s,c,u,260):this.glide(s,c,u,420))}s.rout0=n.routed,s.face=n.face;let o=n.n<=0?0:Math.max(1,Math.ceil(s.men.length*n.n/n.n0)),a=s.men.filter(c=>c.alive).length,l=s.men.filter(c=>c.alive).sort((c,u)=>u.b-c.b+(c.d-u.d)*.25);for(;a>o;){let c=l.shift();c.alive=!1,a--,this.fall(s,c)}n.n<=0&&!s.gone&&(s.gone=!0,this.S.remove(s.flag),this.S.remove(s.base)),s.cur=e===n,s.sel=i===n}}glide(t,e,i,n){let s=t.x,o=t.z,a=this.now;t.walking=!0,t.mode="walk",this.tweens.push(l=>{let c=se((l-a)/n,0,1);return t.x=_t(s,e,c),t.z=_t(o,i,c),c>=1&&(t.walking=!1,t.mode==="walk"&&(t.mode="idle")),c<1})}walk(t,e,i,n){let s=this.units[t.id];if(!s)return n();let o=[[s.x,s.z],...e.map(u=>ye(...u.split(",").map(Number)))],a=this.now,l=i*e.length;s.walking=!0,s.mode="walk";let c=-1;this.tweens.push(u=>{let f=se((u-a)/l,0,1)*(o.length-1),h=Math.min(o.length-2,Math.floor(f)),d=f-h;return s.x=_t(o[h][0],o[h+1][0],d),s.z=_t(o[h][1],o[h+1][1],d),s.face=(Math.round(Math.atan2(-(o[h+1][1]-o[h][1]),o[h+1][0]-o[h][0])/(Math.PI/3))%6+6)%6,Math.random()<(s.cav?.7:.3)&&this.puff(s.x+(Math.random()-.5)*.6,s.z+(Math.random()-.5)*.4,s.cav?2:1,this.M.dirt,.9),c!==h&&(c=h),f>=o.length-1?(s.walking=!1,s.mode="idle",n(),!1):!0})}fall(t,e){let i=this.manPos(t,e);this.dead.length>(this.mob?60:140)&&this.dead.shift(),this.dead.push({key:t.key,x:i[0]+(Math.random()-.5)*.3,y:i[1],z:i[2]+(Math.random()-.5)*.24,t0:this.now+e.d*260,dir:(t.lastHit||1)*(e.d<.8?1:-1),flip:i[3],size:t.size*e.k,foot:t.foot,fr:7})}clash(t,e,i,n,s){let o=this.units[t.id],a=this.units[e.id];if(!o||!a)return s();let l=Math.hypot(a.x-o.x,a.z-o.z)||1,c=[(a.x-o.x)/l,(a.z-o.z)/l],u=this.now;o.mode="fight",a.mode=a.s.routed?"flee":"fight",o.dir=c,a.dir=[-c[0],-c[1]],a.lastHit=c[0]>=0?-1:1,o.fT=a.fT=u,o.lead=!0,a.lead=!1;let f=o.cav?.62:.42,h=!1;this.tweens.push(d=>{let p=(d-u)/i,x;p<.12?x=-.06*(p/.12):p<.36?x=_t(-.06,f,lt(.12,.36,p)):p<.74?x=f+Math.sin(p*40)*.015:x=f*(1-lt(.74,1,p)),o.off=[c[0]*x,c[1]*x];let m=p>.36?(n?.26:.14)*(1-lt(.62,1,p))*lt(.36,.44,p):0;if(a.off=[c[0]*m,c[1]*m],p>.34&&!h){h=!0;let g=_t(o.x,a.x,.62),w=_t(o.z,a.z,.62);this.puff(g,w,n?16:9,this.M.dirt,1.3),this.ink(g,w,c,n?16:9),this.shake(n?.09:.045,n?220:140),s()}if(h&&p<.74&&Math.random()<.25){let g=_t(o.x,a.x,.6)+(Math.random()-.5)*.5,w=_t(o.z,a.z,.6)+(Math.random()-.5)*.5;Math.random()<.5?this.spark(g,w):this.puff(g,w,1,this.M.dirt,.8)}return p>=1?(o.off=[0,0],a.off=[0,0],o.mode=a.mode="idle",!1):!0})}ram(t,e){let i=this.units[t.id];if(!i)return e();let n=this.now,s=!1;i.mode="fight",i.fT=n,i.dir=[1,0],i.lead=!0,this.tweens.push(o=>{let a=(o-n)/680;return i.off=[a<.25?-.12*a/.25:a<.45?_t(-.12,.3,lt(.25,.45,a)):.3*(1-lt(.55,1,a)),0],a>.45&&!s&&(s=!0,e()),a>=1?(i.off=[0,0],i.mode="idle",!1):!0})}arrows(t,e,i,n){let s=this.units[t.id],o=this.units[e.id];if(!s||!o)return n();s.mode="shoot",s.fT=this.now;let a=s.men.filter(u=>u.alive),l=this.mob?14:this.C?60:28,c=this.now+(this.C?230:150);for(let u=0;u<l;u++){let f=a[u%a.length],h=this.manPos(s,f),d=o.x+(Math.random()-.5)*.85,p=o.z+(Math.random()-.5)*.7;this.arr.push({hot:this.o.siege&&s.s.side!=="R"&&u%3===0,x0:h[0],y0:h[1]+.42,z0:h[2],x1:d,z1:p,y1:this.ground0(d,p)+.02,h:.7+Math.random()*.5+Math.hypot(d-h[0],p-h[2])*.14,t0:c+Math.random()*(this.C?280:150),T:i,stuck:0})}this.arr.length>420&&this.arr.splice(0,this.arr.length-420),setTimeout(()=>{this.dis||(o.lastHit=o.x>=s.x?-1:1,o.off=[0,0],this.puff(o.x,o.z,5,this.M.dirt,.8),this.o.siege&&s.s.side!=="R"&&this.fireN<7&&this.burn(1),n())},(this.C?390:150)+i+110),setTimeout(()=>{s.mode==="shoot"&&(s.mode="idle")},(this.C?390:150)+i+200)}manPos(t,e){let i=t.fa,n=Math.cos(i),s=-Math.sin(i),o=e.b*n-e.a*s,a=e.b*s+e.a*n,l=t.x+o+t.off[0],c=t.z+a*.92+t.off[1],u=this.ground0(l,c);return this.o.siege&&t.s&&this.o.cells[t.s.x+","+t.s.y]==="W"&&!t.walking&&(u=this.WHv()),[l,u,c,Math.cos(t.fa)<-.08?-1:1]}fxInit(){let t=this.fxN=this.mob?260:900,e=ys(64,64,c=>{let u=c.createRadialGradient(32,32,2,32,32,31);u.addColorStop(0,"rgba(255,255,255,1)"),u.addColorStop(.5,"rgba(255,255,255,.5)"),u.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=u,c.fillRect(0,0,64,64)}),i=new pe;this.pp=new Float32Array(t*3),this.pc=new Float32Array(t*4),this.ps=new Float32Array(t),i.setAttribute("position",new me(this.pp,3)),i.setAttribute("aC",new me(this.pc,4)),i.setAttribute("aS",new me(this.ps,1)),this.pg=i,this.uPx={value:800};let n=new he({transparent:!0,depthWrite:!1,uniforms:{map:{value:e},uPx:this.uPx},vertexShader:"attribute vec4 aC; attribute float aS; varying vec4 vC; varying vec2 vS; uniform float uPx; void main(){ vC=aC; vS=vec2(aS,fract(sin(aC.r*91.7+aC.a*0.+float(gl_VertexID)*7.13)*4373.1)); vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=aS*uPx/-mv.z; gl_Position=projectionMatrix*mv; if(aS>.3){ vec4 q=projectionMatrix*vec4(mv.xy,mv.z+min(1.1,aS*1.2),1.); gl_Position.z=q.z/q.w*gl_Position.w; } }",fragmentShader:`uniform sampler2D map; varying vec4 vC; varying vec2 vS; float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y); } float fb(vec2 p){ return n2(p)*.52+n2(p*2.1+3.)*.28+n2(p*4.3+7.)*.20; } void main(){ float a=texture2D(map,gl_PointCoord).r*texture2D(map,gl_PointCoord).a; vec3 k=vC.rgb; float big=smoothstep(.12,.26,vS.x); if(big>0.){ vec2 q=gl_PointCoord*3.2+vS.y*57.; float d=fb(q), e=fb(q+vec2(-.35,-.35)); float r=length(gl_PointCoord-.5)*2.; float s=smoothstep(1.,.25,r+(d-.5)*1.5)*smoothstep(.22,.62,d+.25*(1.-r)); a=mix(a,s*.85*smoothstep(1.,.62,r),big); k*=mix(1.,clamp(.92+(d-e)*2.4+(.5-gl_PointCoord.y)*.35,.55,1.45),big); } gl_FragColor=vec4(k,vC.a*a);
#include <colorspace_fragment>
}`}),s=new kr(i,n);if(s.frustumCulled=!1,s.renderOrder=6,this.S.add(s),this.pt=[],this.pi=0,this.wx.k==="rain"){let c=nx(this)?350:800,u=new Float32Array(c*6),f=.12;for(let p=0;p<c;p++){let x=Math.random()*19-3.5,m=Math.random()*6,g=Math.random()*12-3;u.set([x,m,g,x+f*.35,m+.34,g],p*6)}let h=new pe;h.setAttribute("position",new me(u,3));let d=new Ys({color:"#dfe6e6",transparent:!0,opacity:.34,depthWrite:!1,fog:!1});this.rain=[0,3,6].map(p=>{let x=new zr(h,d);return x.position.y=p,x.frustumCulled=!1,this.S.add(x),x}).slice(0,2)}for(let c=0;c<t;c++)this.pt.push(null);let o=In([{g:new Gt(.2,.009,.009),c:"#3a2f22"},{g:new Gt(.045,.035,.004),c:"#d8cdb4",m:O(-.08,0,0)},{g:new Gt(.045,.004,.035),c:"#d8cdb4",m:O(-.08,0,0)},{g:new bi(.011,.04,4),c:"#55504a",m:O(.11,0,0,0,0,-Math.PI/2)}]);this.arrM=new yi(o,new ti({vertexColors:!0}),440),this.arrM.count=0,this.arrM.frustumCulled=!1,this.S.add(this.arrM),this.arr=[];let a=this.mob?26:60;this.amb=[];let l={dust:["#d9c49a",.05],leaf:["#7a5f35",.07],mist:["#d3d0b4",1.5],snow:["#ffffff",.06],petal:["#f1c9cf",.06]}[this.M.drift];for(let c=0;c<(this.M.drift==="mist"?a*.5:this.M.drift==="snow"?a*3:a);c++)this.amb.push({x:Math.random()*18-3,y:Math.random()*2.6,z:Math.random()*11-2,c:new $(l[0]),s:l[1]*(.6+Math.random()*.8),v:(.25+Math.random()*.5)*(this.wx.k==="wind"?4.5*this.wx.dir:1),p:Math.random()*6})}emit(t){this.pt[this.pi]=t,this.pi=(this.pi+1)%(this.fxN-this.amb.length-2)}puff(t,e,i,n,s){let o=this.ground0(t,e),a=new $(n);for(let l=0;l<i;l++)this.emit({x:t+(Math.random()-.5)*.5,y:o+.05,z:e+(Math.random()-.5)*.35,vx:(Math.random()-.5)*.5,vy:.15+Math.random()*.35,vz:(Math.random()-.5)*.3,g:0,c:a,s:.18*s,gs:.55*s,a:.42,t0:this.now,T:650+Math.random()*450})}ink(t,e,i,n){let s=this.ground0(t,e)+.28;for(let o=0;o<n;o++){let a=new $(o%3?"#4a1f18":"#8c2f24");this.emit({x:t,y:s+(Math.random()-.5)*.25,z:e,vx:i[0]*(.4+Math.random()*1.4)+(Math.random()-.5)*.7,vy:.4+Math.random()*1.1,vz:i[1]*(.4+Math.random())+(Math.random()-.5)*.7,g:4.2,c:a,s:.05+Math.random()*.05,gs:0,a:.9,t0:this.now,T:480})}}spark(t,e){let i=this.ground0(t,e)+.4;for(let n=0;n<3;n++)this.emit({x:t,y:i,z:e,vx:(Math.random()-.5)*2,vy:Math.random()*1.4,vz:(Math.random()-.5)*2,g:5,c:new $("#ffe2a0"),s:.045,gs:0,a:1,t0:this.now,T:230})}shake(t,e){matchMedia("(prefers-reduced-motion:reduce)").matches||(this.shk=t,this.shT=this.now+e,this.shD=e)}resize(){let t=this.host.clientWidth||10,e=this.host.clientHeight||10;this.w=t,this.hh=e,this.R.setSize(t,e,!1),this.cam.aspect=t/e;let i=Math.tan(vs.degToRad(17.5)),n=this.mob&&t<e*1.2?7.4:13.7,s=6.6*Math.sin(this.el)+1.7;this.d0=Math.max(n/(2*i*this.cam.aspect),s/(2*i))+.9,this.cam.updateProjectionMatrix(),this.uPx.value=e*this.R.getPixelRatio()/(2*i),this.fxN&&this.flocks&&this.cam.matrixWorld&&this.draw()}focus(t,e){if(!this.mob&&!e&&this.zoom<1.15)return;let[i,n]=ye(t.x,t.y),s=[se(i+(this.mob?t.side==="R"?-1.1:t.side==="L"?1.1:0:0),2.6,9.2),se(n*.45+qe*.55,2,4.2)];this._f=s,this.zg||(this.goal=s)}view(t,e,i,n){this.goal=[e,i],this.zg=n,clearTimeout(this._vz),this._vz=setTimeout(()=>{this.zg=null,this.mob?this._f&&(this.goal=this._f):this.goal=this.zoom<1.15?[ni,qe+.15]:null},t)}controls(){let t=this.R.domElement;t.style.touchAction="none";let e=new Map,i=0,n=0,s=!1,o=l=>{let c=t.getBoundingClientRect();return[l.clientX-c.left,l.clientY-c.top]};t.addEventListener("pointerdown",l=>{e.set(l.pointerId,o(l)),e.size===1&&(i=0),s=l.button===2;try{t.setPointerCapture(l.pointerId)}catch{}if(e.size===2){let[c,u]=[...e.values()];n=Math.hypot(c[0]-u[0],c[1]-u[1]),i=99}}),t.addEventListener("pointermove",l=>{let c=o(l),u=e.get(l.pointerId);if(!u){if(l.pointerType==="mouse"){let p=this.pick(...c);p!==this.hk&&(this.hk=p,this.o.onHover(p))}return}let f=c[0]-u[0],h=c[1]-u[1];if(i+=Math.abs(f)+Math.abs(h),e.set(l.pointerId,c),i<8)return;if(e.size===2){let[p,x]=[...e.values()],m=Math.hypot(p[0]-x[0],p[1]-x[1]);n&&(this.zoom=se(this.zoom*m/n,.54,2.2)),n=m;return}if(this.goal=null,s){this.az=se(this.az+f*.003,this.az0-.18,this.az0+.18);return}let d=this.d0/this.zoom*Math.tan(vs.degToRad(17.5))*2/this.hh;this.tgt.x=se(this.tgt.x-f*d,1,10.5),this.tgt.z=se(this.tgt.z-h*d/Math.sin(this.el),.4,6)});let a=l=>{let c=e.get(l.pointerId);if(e.delete(l.pointerId),n=0,c&&i<8&&l.type==="pointerup"&&l.button!==2){let u=this.pick(...c);u&&this.o.onPick(...u.split(",").map(Number))}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("pointerleave",l=>{l.pointerType==="mouse"&&!e.size&&(this.hk=null,this.o.onHover(null))}),t.addEventListener("contextmenu",l=>l.preventDefault()),t.addEventListener("wheel",l=>{l.preventDefault(),this.zoom=se(this.zoom*Math.exp(-l.deltaY*.0011),this.pl?1:.85,this.pl?2.4:1.9)},{passive:!1})}reset(){if(this.az=this.az0,this.mob&&this.w<this.hh*1.2){let t=this.zoom>.7;this.zoom=t?.56:1,this.goal=t?[ni,qe+.15]:null,t||(this.tgt.x=this.o.siege?3.2:3)}else this.zoom=1,this.goal=[ni,qe+.15]}pick(t,e){let i=new B(t/this.w*2-1,-(e/this.hh)*2+1,.5).unproject(this.cam).sub(this.cam.position).normalize(),n=this.cam.position,s=0,o,a;for(let d=0;d<6;d++){let p=(s-n.y)/i.y;o=n.x+i.x*p,a=n.z+i.z*p,s=this.ground0(o,a)}let l=null,c=.62;for(let d=0;d<ld;d++)for(let p=0;p<Ol;p++){let[x,m]=ye(p,d),g=Math.hypot(x-o,m-a);g<c&&(c=g,l=p+","+d)}if(l&&(d=>Object.values(this.units).some(p=>p.s.n>0&&p.s.x+","+p.s.y===d))(l))return l;let f=null,h=1e9;for(let d of Object.values(this.units)){if(d.s.n<=0)continue;let p=this.project(d.x,d.z,0),x=this.project(d.x,d.z,d.cav?.78:.6),m=this.pxHex*.36;t>p[0]-m&&t<p[0]+m&&e<p[1]&&e>x[1]&&-p[1]<h&&(h=-p[1],f=d)}return f&&!(l&&this.o.isOpen(l))?f.s.x+","+f.s.y:l}project(t,e,i){let n=new B(t,this.ground0(t,e)+(i||0),e).project(this.cam);return[(n.x+1)/2*this.w,(1-n.y)/2*this.hh]}cell(t,e,i){return this.project(...ye(t,e),i)}loop(t){this.dis||(this.raf=requestAnimationFrame(this.loop),this.step(t))}step(t){let e=t-this.last;!this.low&&!document.hidden&&(this.lag=(this.lag||16)*.93+Math.min(e,300)*.07,this.lagN=(this.lagN||0)+1,this.lagN>45&&this.lag>48&&(this.low=!0,this.R.setPixelRatio(1),this.resize(),this.sun.shadow.autoUpdate=!1));let i=Math.min(60,e)/1e3;this.last=t,this.now=t,this.env.uTime.value=t/1e3;let n=this.tweens;this.tweens=[];for(let _ of n)_(t)&&this.tweens.push(_);this.goal&&(this.tgt.x+=(this.goal[0]-this.tgt.x)*Math.min(1,i*4),this.tgt.z+=(this.goal[1]-this.tgt.z)*Math.min(1,i*4)),this.zg?this.zv=(this.zv||1)+(this.zg-(this.zv||1))*Math.min(1,i*7):this.zv=(this.zv||1)+(1-(this.zv||1))*Math.min(1,i*4);let s=this.pl?this.d0:this.d0/(this.zoom*this.zv),o=0,a=0;if(t<this.shT){let _=(this.shT-t)/this.shD;o=Math.sin(t*.09)*this.shk*_,a=Math.cos(t*.12)*this.shk*_*.7}let l=Math.cos(this.el),c=Math.sin(this.el),u=this.pl?this.pl.x:this.tgt.x+o,f=this.pl?this.pl.z:this.tgt.z;this.pl&&(a=0),this.cam.position.set(u+Math.sin(this.az)*l*s,c*s+a,f+Math.cos(this.az)*l*s),this.cam.lookAt(u,.1+a*.5,f),this.cam.updateMatrixWorld(),this.pl&&this.lens(o);let h=this.cam.matrixWorld.elements;this.env.uR.value.set(h[0],0,h[2]).normalize();let d=new B(h[4],h[5],h[6]);this.env.uU.value.set(0,1,0).lerp(d,.62).normalize(),this.S.fog.near=s+(this.M.fogN-13)*.6+1.5,this.S.fog.far=s+(this.M.fogF-20)*.75+2,this.env.uFr.value.set(this.S.fog.near,this.S.fog.far),this.pxHex=this.uPx.value/this.R.getPixelRatio()/s,this.duelOn&&this.duels(t);for(let _ in this.flocks)this.flocks[_].begin();this.duelOn&&this.drawCorp(t);for(let _ in this.units){let v=this.units[_];if(v.gone)continue;let y=v.face*Math.PI/3-v.fa;for(;y>Math.PI;)y-=2*Math.PI;for(;y<-Math.PI;)y+=2*Math.PI;v.fa+=y*Math.min(1,i*9);let T=this.flocks[v.key],S=v.s,A=v.cav;for(let R of v.men){if(!R.alive)continue;let L=R.gen&&this.flocks["g"+S.oid]||T;if(L.K&&this.duelOn&&!R.ov){this.dress(v,R,t,L,v.s.acted&&!v.cur?.9:1,v.al??1);continue}let[D,N,F,H]=this.manPos(v,R),k=N,q=D,et=F,at=4,Ft=0,Z=v.s.acted&&!v.cur?.9:1,ut=t*.001+R.ph,wt=v.size*R.k,Pt=0;if(S.stun&&S.stun>=this.o.round()&&(Z=.7),v.mode==="walk")at=Math.floor(ut*(A?11:8.5))%4,N+=Math.abs(Math.sin(ut*(A?17:13)))*(A?.045:.02),Pt=A?.08:.03,S.routed&&(H=S.side==="L"?-1:1);else if(v.mode==="fight"){let ct=t-v.fT,Dt=R.d*160;v.dir&&(H=v.dir[0]>=-.05?1:-1);let Me=Math.sin((t+R.ph*300)*.018);at=v.lead&&ct<260+Dt?A?Math.floor(ut*11)%4:Math.floor(ut*9)%4:Me>-.1?5:A?6:4,D+=(v.dir?v.dir[0]:0)*Me*.05,F+=Math.sin(ut*14)*.02}else if(v.mode==="shoot"){let ct=t-v.fT-R.d*70;at=ct<140?5:ct<330?6:4}else Ft=Math.sin(ut*1.5)*.012,S.defending&&(at=A||S.type==="spear"?4:5),S.mo<30&&(D+=Math.sin(ut*9)*.012,Z*=.93),S.routed&&(at=Math.floor(ut*3)%4,Z*=.85),A&&Math.sin(ut*.7)>.985&&(at=6),v.cur&&S.mo>=80&&!A&&Math.sin(ut*3)>.6&&(N+=.02);if(R.ov){let ct=R.ov;(ct.v&&this.flocks["v"+S.oid]||L).add(D,N+(ct.v?.02:-wt*.0746),F,ct.fr,ct.fl,ct.v?.602:wt,.98,(ct.rot||0)*ct.fl,1,ct.ln||0);continue}L.K&&(N=k+.03,F=et,at=this.kfr(v,R,t,q,et,L.K),Ft+=(R.d-.5)*.1,at<116&&(Pt=Math.min(Pt,.03))),L.add(D,N-v.foot,F,at,H,wt,Z*(.93+R.k*.07),Ft*H,v.al??1,Pt)}if(v.men.some(R=>R.alive)){let R=v.men.find(H=>H.alive),L=Math.cos(v.fa)<-.08?1:-1,D=v.x+L*.3+v.off[0],N=v.z-.2+v.off[1],F=this.o.cells[S.x+","+S.y]==="W"&&!v.walking&&this.o.siege?this.WHv():this.ground0(D,N);{let H=v.x+v.off[0],k=v.z+v.off[1],et=this.o.cells[S.x+","+S.y]==="W"&&!v.walking&&this.o.siege?this.WHv():Math.max(this.ground0(H,k),this.ground0(H-.3,k),this.ground0(H+.3,k),this.ground0(H,k-.3));v.base.position.set(H,et+.03,k),v.base.visible&&(v.base.material.opacity=v.cur?.55:this.duelOn?.1:.3)}v.flag.position.set(D,F-(S.routed?.25:0),N),v.flag.rotation.z=S.routed?.45:Math.sin(t*.0016+v.x)*.02,v.flag.cloth.rotation.y=this.wx.k==="wind"&&this.wx.dir<0?Math.PI+.25:-.25}}{let _=0;for(let v in this.units){let y=this.units[v];_<10&&this.uPos.value[_++].set(y.gone?99:y.x,y.gone?99:y.z)}for(;_<10;)this.uPos.value[_++].set(99,99)}this.dead=this.dead.filter(_=>t-_.t0<1700);for(let _ of this.dead){let v=se((t-_.t0)/380,0,1);if(t<_.t0){this.flocks[_.key].add(_.x,_.y-_.foot,_.z,_.fr,_.flip,_.size,.95,0,1,0);continue}let y=t-_.t0,T=v*v,S=1-lt(800,1650,y);this.flocks[_.key].add(_.x+_.dir*T*.06,_.y-_.foot*(1-T)+.02,_.z,_.fr,_.flip,_.size*(1-.12*T),_t(.95,.8,Math.min(1,y/1500)),-_.dir*T*1.5,S,0)}for(let _ in this.flocks)this.flocks[_].end();let p=new Jt,x=new B,m=new Je,g=new B(1,0,0),w=this.o.crew?(this.arrM.material.emissive.set("#4a3c26"),new B(1,.6,.6)):new B(1.25,1.25,1.25),b=new B,M=this.fl;M.begin();{let _=this.env.uTime.value,v=this.fire.fire.geometry.attributes.iP.array,y=this.fire.fire.geometry.attributes.iT.array;for(let T=0;T<this.fire.n;T++){let S=v[T*4],A=v[T*4+1],C=v[T*4+2],R=v[T*4+3],L=lt(0,2.6,_-y[T]);L<=0||(R<.25?M.add(S,A,C,R*1.35,0,1,0,R*1.5,2,T*1.7,1):(M.add(S,A-.02,C,R*1.75*(.45+.55*L),.1,1,0,R*1.55*L,0,T*1.7,1),M.add(S+.05,A-.06,C+.06,R*2*(.35+.65*L),.06,1,0,R*.62*L,1,T*2.3+4,1)))}this.tf=this.tf.filter(T=>t<T.t0+T.T);for(let T of this.tf){let S=t-T.t0;if(S<0)continue;let A=lt(0,T.in||260,S)*(1-lt(T.T-900,T.T,S));M.add(T.x,T.y,T.z,T.w*(.4+.6*lt(0,T.in||260,S)),.05,1,0,T.h*(.25+.75*A),T.row,T.sd,Math.min(1,A*1.6))}}let E=0;this.arr=this.arr.filter(_=>!(_.stuck&&t-_.stuck>(this.o.crew?(_.rk=_.rk??Math.random())<.4?4500:300:9e3)));for(let _ of this.arr){let v=se((t-_.t0)/_.T,0,1);if(t<_.t0)continue;let y=C=>[_t(_.x0,_.x1,C),_t(_.y0,_.y1,C)+_.h*4*C*(1-C),_t(_.z0,_.z1,C)],T=y(v),S=y(Math.max(0,Math.min(v,.985)-.015)),A=y(Math.min(v,.985));b.set(A[0]-S[0],A[1]-S[1],A[2]-S[2]).normalize(),m.setFromUnitVectors(g,b),v>=1&&!_.stuck&&(_.stuck=t),x.set(T[0]-b.x*.06*(v>=1?1:0),T[1]-b.y*.06*(v>=1?1:0),T[2]),p.compose(x,m,w),E<440&&this.arrM.setMatrixAt(E++,p),_.hot&&(_.sd=_.sd||Math.random()*9,_.stuck?t-_.stuck<2600&&T[1]>(this.o.crew?.45:0)&&M.add(T[0],T[1]+.02,T[2],.15,0,1,0,.19,2,_.sd,lt(0,250,t-_.stuck)*(1-lt(1700,2600,t-_.stuck))):(M.add(T[0]+b.x*.12,T[1]+b.y*.12,T[2]+b.z*.12,.125,b.x,b.y,b.z,.42,3,_.sd,1,!0),Math.random()<.1&&this.emit({x:T[0],y:T[1],z:T[2],vx:b.x*.2,vy:.12,vz:b.z*.2,g:.4,c:new $("#ff9a3c"),s:.024,gs:-.01,a:1,t0:this.now,T:420})))}M.end(),this.arrM.count=E,this.arrM.instanceMatrix.needsUpdate=!0;for(let _=0;_<this.fxN;_++){this.ps[_]=0;let v=this.pt[_];if(!v)continue;let y=(t-v.t0)/v.T;if(y>=1){this.pt[_]=null;continue}let T=(t-v.t0)/1e3;this.pp[_*3]=v.x+v.vx*T,this.pp[_*3+1]=Math.max(-.1,v.y+v.vy*T-.5*v.g*T*T),this.pp[_*3+2]=v.z+v.vz*T,this.pc.set([v.c.r,v.c.g,v.c.b,v.a*(1-y)],_*4),this.ps[_]=v.s+v.gs*y}if(this.amb.forEach((_,v)=>{let y=this.fxN-1-v;if(y<0)return;let T=t/1e3,S=this.M.drift==="mist",A=this.M.drift==="snow",C=((_.x+T*_.v*(S?.25:A?.6:1)+3)%18+18)%18-3,R=A?((_.y-T*.5)%2.6+2.6)%2.6:S?.18+_.y*.08:.2+_.y*.55+Math.sin(T*1.3+_.p)*.2;this.pp[y*3]=C,this.pp[y*3+1]=R,this.pp[y*3+2]=_.z+Math.sin(T*.7+_.p)*.3,this.pc.set([_.c.r,_.c.g,_.c.b,S?.13:A?.85:.55],y*4),this.ps[y]=_.s}),this.pg.attributes.position.needsUpdate=this.pg.attributes.aC.needsUpdate=this.pg.attributes.aS.needsUpdate=!0,this.glow&&(this.glow.intensity=this.glowK*(9+Math.sin(t*.013)*1.6+Math.sin(t*.031)*1.2)),this.fireN&&Math.random()<.5){let _=this.fireSpots[Math.random()*this.fireN|0];this.emit({x:_[0]+(Math.random()-.5)*_[3]*.6,y:_[1]+_[3]*.5,z:_[2],vx:.15+Math.random()*.3,vy:.7+Math.random()*.7,vz:(Math.random()-.5)*.2,g:0,c:new $("#ffae4a"),s:.018+Math.random()*.02,gs:0,a:1,t0:this.now,T:900+Math.random()*700})}this.rain&&this.rain.forEach((_,v)=>{_.position.y=((v*6-t*.011)%12+12)%12-6}),this.o.onFrame&&this.o.onFrame(this),this.draw()}draw(){this.R.render(this.S,this.cam)}dusk(){let t=this.now,e=this.sun.intensity,i=new $("#b0663c"),n=this.sun.color.clone(),s=this.S.fog.color.clone(),o=new $("#8a5a48");this.tweens.push(a=>{let l=se((a-t)/1400,0,1);return this.sun.color.copy(n).lerp(i,l),this.sun.intensity=e*(1-.45*l),this.S.fog.color.copy(s).lerp(o,l*.7),this.env.uFog.value.copy(this.S.fog.color),this.env.uTint.value.set(...this.M.tint).multiply(new B(1-.1*l,1-.32*l,1-.38*l)),l<1})}dispose(){this.dis=!0,cancelAnimationFrame(this.raf),this.ro.disconnect(),this.S.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material;e.map&&!Object.values(hr).includes(e.map)&&e.map.dispose(),e.dispose()}});for(let t in hr)hr[t].dispose();this.R.dispose(),this.R.forceContextLoss(),this.R.domElement.remove()}},jt=(r,t)=>{let e=new $(r);return[e.r,e.g,e.b,t]};Ln.HL={_:[jt("#494330",0),jt("#494330",.1)],move:[jt("#6f9a56",.2),jt("#e6edc4",.17)],path:[jt("#d0af4f",.4),jt("#ffe9a8",.95)],attack:[jt("#b0392c",.3),jt("#e0503c",.95)],current:[jt("#e2bd5e",.28),jt("#ffd873",1)],flank:[jt("#d9a83a",.42),jt("#ffd873",1)],rear:[jt("#b0392c",.5),jt("#ff7a5e",1)],facing:[jt("#e2bd5e",.36),jt("#ffe9a8",1)],threat:[jt("#a8382c",.22),jt("#b8483a",.2)],hill:[jt("#c6a559",0),jt("#c6a559",.55)],deploy:[jt("#6f9a56",.17),jt("#e6edc4",.38)]};window.Board3D=Ln;var hd=.9,Yt=Math.sin(hd),kl=Math.cos(hd),Hl={".":[.05,.05,"#b3ab6c"],s:[.05,.07,"#98a65f"],d:[.07,.12,"#d6b47a"],f:[.07,.08,"#6f7d47"],j:[.06,.07,"#55703f"],h:[.17,.26,"#a39a62"],m:[.62,.75,"#8b806a"],S:[.8,.85,"#a5a49e"],w:[-.005,.05,"#7d8355"],p:[.03,.01,"#a9b35c"],g:[.24,.36,"#94866a"],x:[.12,.1,"#a89670"],",":[.05,.05,"#aeaa6a"],C:[.04,0,"#b8a878"],b:[.03,.02,"#b0a468"],r:[.04,.04,"#97a35f"],R:[.03,.04,"#98a262"],"~":[-.42,.05,"#a89a6c"]},Dh=class{constructor(t,e){this.o=e,this.mob=e.mobile,this.U=e.SZ*Math.sqrt(3),this.sea=e.season,this.wx={k:"clear",dir:1};let i=this.R=new ar({antialias:!0,alpha:!1});i.setPixelRatio(Math.min(devicePixelRatio||1,this.mob?1.5:1.75)),i.shadowMap.enabled=!0,i.shadowMap.type=Zi,i.toneMapping=Si,t.prepend(i.domElement),i.domElement.id="map3",this.host=t,this.S=new Mn,this.S.background=new $("#7f9a98"),this.cam=new Tn(-5,5,5,-5,-60,120),this.env={uTime:{value:0}},this.uIce={value:0},this.hemi=new hs("#f1eee2","#8a7a5a",2.1);let n=this.sd=new B(-.62,.66,-.42).normalize(),s=this.sun=new fs("#ffe9c4",2.9);s.castShadow=!0,s.shadow.mapSize.set(this.mob?1024:2048,this.mob?1024:2048),s.shadow.bias=-.0012,s.shadow.normalBias=.03,this.S.add(this.hemi,s,s.target);let o=this.T=e.tiles.map((a,l)=>({i:l,t:a.castle?"C":a.t,x:a.x/this.U,z:a.y/this.U,c:l%e.W,r:Math.floor(l/e.W)}));this.dy=e.SZ*1.5/this.U,this.z0=o[0].z,this.x0=o[0].x,this.links(),this.build(),this.view=[0,0,0,0],this.dirty=!0,this.last=0,this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}at(t,e){let{W:i,H:n}=this.o;return t<0||e<0||t>=i||e>=n?null:this.T[e*i+t]}nb(t){return(t.r&1?[[1,0],[1,-1],[0,-1],[-1,0],[0,1],[1,1]]:[[1,0],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1]]).map(([i,n])=>this.at(t.c+i,t.r+n)).filter(Boolean)}links(){this.seg={};let t=o=>"rRb".includes(o.t),e=o=>o.t==="~",i=new Map,n=this.T.filter(o=>t(o)&&this.nb(o).some(e));for(n.forEach(o=>i.set(o.i,1));n.length;){let o=[];for(let a of n)for(let l of this.nb(a))t(l)&&!i.has(l.i)&&(i.set(l.i,i.get(a.i)+1),o.push(l));n=o}let s=(o,a)=>e(a)||(i.get(a.i)??99)<(i.get(o.i)??99)?1:-1;for(let o of this.T){if(!t(o))continue;let a=this.nb(o),l=a.filter(t),c=l.slice();if(l.length<2){let d=a.filter(e);d.length&&c.push(d[0])}let u=o.t==="R"||o.t==="b"&&a.some(d=>d.t==="R"),f=u?.2:.11,h=[];for(let d of c){let p=d.t==="R"||d.t==="~"||d.t==="b"&&u;h.push([o.x,o.z,(o.x+d.x)/2,(o.z+d.z)/2,f,p?.2:.11,s(o,d)]),e(d)&&h.push([(o.x+d.x)/2,(o.z+d.z)/2,d.x,d.z,.2,.3,1])}c.length||h.push([o.x-.2,o.z,o.x+.2,o.z,f,f,1]),this.seg[o.i]=h}}near(t,e){let i=Math.round((e-this.z0)/this.dy),n=[];for(let s=i-1;s<=i+1;s++){let o=Math.round(t-this.x0-.5*((s%2+2)%2));for(let a=o-1;a<=o+1;a++){let l=this.at(se(a,0,this.o.W-1),se(s,0,this.o.H-1));if(!l)continue;let c=this.x0+a+.5*((s%2+2)%2),u=this.z0+s*this.dy,f=(t-c)**2+(e-u)**2;f<1.4&&n.push([l,f])}}return n}sample(t,e){let i=t+(Ye(t*1.4+3,e*1.4)-.5)*.5+(Ye(t*4.1,e*4.1+2)-.5)*.16,n=e+(Ye(t*1.4,e*1.4+9)-.5)*.46+(Ye(t*4.1+7,e*4.1)-.5)*.16,s=this.near(i,n),o=0,a=0,l=0,c=null,u=0,f={};for(let[E,_]of s){let v=Math.exp(-_*7.5);l+=v;let y=Hl[E.t]||Hl["."];o+=y[0]*v,a+=y[1]*v,f[E.t]=(f[E.t]||0)+v,v>u&&(u=v,c=E)}if(!l)return{h:-.42,mix:{"~":1},best:null,river:9};o/=l,a/=l;for(let E in f)f[E]/=l;let h=ai(t*2.3+5,e*2.3+1,4),d=1-Math.abs(ai(t*1.5+11,e*1.5+4,4)*2-1),p=o+(a>.3?(d*d-.42)*a*1.25+(h-.5)*a*.5:(h-.47)*a*1.3),x=1-(f["~"]||0);x<.98&&(p=_t(-.42,Math.max(p,.02),lt(.34,.62,x+(h-.5)*.16)));let m=9,g=0,w=0,b=new Set;for(let[E]of s){if(b.has(E.i))continue;b.add(E.i);let _=this.seg[E.i];if(_)for(let[v,y,T,S,A,C,R]of _){let L=T-v,D=S-y,N=se(((i-v)*L+(n-y)*D)/(L*L+D*D||1),0,1),F=Math.hypot(i-v-L*N,n-y-D*N)-_t(A,C,N)*(.85+h*.35);F<m&&(m=F);let H=Math.hypot(L,D)||1,k=Math.exp(-Math.max(0,F+.2)*9)*(R||1)/H;g+=L*k,w+=D*k}}m<.16&&(p=_t(-.13,p,lt(-.05,.16,m)));for(let[E,_]of s)if(E.t==="C"&&_<.3){let v=(t-E.x)**2+(e-E.z)**2;p=_t(.05,p,lt(.1,.3,v))}let M=Math.hypot(g,w)||1;return{h:p,mix:f,best:c,river:m,n:h,rd:d,fx:g/Math.max(M,.25),fz:w/Math.max(M,.25)}}build(){let{W:t,H:e}=this.o,i=2.2,n=this.x0-1.2-i,s=this.x0+t+.7+i,o=this.z0-1.2-i,a=this.z0+(e-1)*this.dy+1.2+i,l=this.mob?5.6:9.5,c=Math.round((s-n)*l),u=Math.round((a-o)*l);this.nx=c,this.nz=u,this.gb=[n,s,o,a];let f=new Float32Array((c+1)*(u+1)*3),h=[];this.info=[];let d=0;for(let g=0;g<=u;g++)for(let w=0;w<=c;w++){let b=_t(n,s,w/c),M=_t(o,a,g/u),E=this.sample(b,M);this.info.push(E),f[d++]=b,f[d++]=E.h,f[d++]=M/Yt}for(let g=0;g<u;g++)for(let w=0;w<c;w++){let b=g*(c+1)+w,M=b+1,E=b+c+1,_=E+1;h.push(b,E,M,M,E,_)}let p=this.g=new pe;p.setAttribute("position",new me(f,3)),p.setIndex(h),p.computeVertexNormals(),p.setAttribute("color",new me(new Float32Array(f.length),3));let x=new Float32Array(f.length/3*2);for(let g=0;g<x.length/2;g++)x[g*2]=f[g*3]*.55,x[g*2+1]=f[g*3+2]*.55;p.setAttribute("uv",new me(x,2));let m=new Ht(p,Ul(2.1,.5));m.receiveShadow=m.castShadow=!0,m.frustumCulled=!1,this.S.add(m),this.water(n,s,o,a,c,u),this.castles(),this.paint(),this.trees(),this.life()}water(t,e,i,n,s,o){let a=s+1,l=o+1,c=new Uint16Array(a*l*4),u=so.toHalfFloat;this.info.forEach((x,m)=>{c[m*4]=u(-.045-x.h),c[m*4+1]=u(Math.min(x.river,3)),c[m*4+2]=u(x.fx||0),c[m*4+3]=u(x.fz||0)});let f=new bn(c,a,l,Mi,Xe);f.magFilter=f.minFilter=Qe,f.needsUpdate=!0;let h=new Ue(e-t+30,(n-i)/Yt+30,1,1);h.rotateX(-Math.PI/2),h.translate((t+e)/2,-.045,(i+n)/2/Yt);let d=new he({transparent:!0,uniforms:{uTime:this.env.uTime,uIce:this.uIce,uT:{value:f},uB:{value:new Ae(t,i,e-t,n-i)},uSun:{value:this.sd}},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uTime; uniform float uIce; uniform sampler2D uT; uniform vec4 uB; uniform vec3 uSun; varying vec2 vP; ${Oi}
   void main(){ vec2 uv=vec2((vP.x-uB.x)/uB.z,(vP.y*${Yt.toFixed(5)}-uB.y)/uB.w); vec4 q=texture2D(uT,clamp(uv,0.,1.)); float dep=max(q.r,0.); float rv=1.-smoothstep(.02,.30,q.g); if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))){ dep=.37; rv=0.; } if(q.r<-.004&&dep<=0.) discard; vec2 f=q.ba; f*=min(1.,1./max(length(f),.001));
    float t=uTime; vec2 g1=flow(vP*7.,f*1.9,t*.42)*.75+flow(vP*15.,f*3.2,t*.6)*.45; vec2 g2=gr(vP*vec2(1.7,2.6)+vec2(t*.10,t*.16))*.8+gr(vP*vec2(4.6,6.)-vec2(t*.16,-t*.12))*.5+gr(vP*13.+vec2(-t*.3,t*.2))*.25; vec2 g=mix(g2,g1,rv)*(1.-uIce*rv); vec3 N=normalize(vec3(-g.x*.34,1.,-g.y*.34)); vec3 V=vec3(0.,${Yt.toFixed(4)},${kl.toFixed(4)});
    float d1=1.-exp(-dep*30.), d2=smoothstep(.04,.37,dep); vec3 c=mix(vec3(.19,.27,.19),vec3(.045,.145,.135),d1); c=mix(c,vec3(.022,.095,.135),d2); c+=.028*(wv(vP*.55)-.5)*vec3(.6,1.,1.1);
    vec3 R=reflect(-V,N); float fr=.10+.9*pow(1.-max(dot(N,V),0.),2.6); vec3 sky=mix(vec3(.62,.70,.72),vec3(.20,.36,.47),smoothstep(.35,1.,R.y)); c=mix(c,sky,clamp(fr*.85,0.,.62)); float sp=pow(max(dot(normalize(vec3(-.35,.9,.25)*1.+V),N),0.),180.); c+=vec3(1.,.93,.78)*sp*.30;
    float edge=1.-smoothstep(.0,.03,dep); float nz=wv(vP*9.-f*t*1.4+vec2(0.,t*.12)); float foam=edge*smoothstep(.50,.66,nz+.10*sin(dep*260.-t*1.6))*mix(.75,.42,rv); foam+=rv*smoothstep(.66,.80,wv((vP-f*t*.22)*vec2(13.)))*.22*d1; c=mix(c,vec3(.80,.86,.84),clamp(foam,0.,.8));
    float ic=uIce*rv; float ck=smoothstep(.03,.0,abs(n(vP*5.)-.5))+.5*smoothstep(.02,.0,abs(n(vP*11.)-.5)); c=mix(c,mix(vec3(.38,.52,.60)+.10*wv(vP*2.2),vec3(.88,.95,.98),clamp(ck,0.,1.)*.7),ic); gl_FragColor=vec4(c,mix(clamp(d1*1.05+.30+foam,0.,1.),1.,max(d2,ic)));
   #include <colorspace_fragment>
   }`}),p=new Ht(h,d);p.frustumCulled=!1,p.renderOrder=1,this.S.add(p)}paint(){let t=this.g.attributes.color.array,e=this.g.attributes.position.array,i=this.g.attributes.normal.array,n=this.sea,s={};for(let p in Hl)s[p]=new $(Hl[p][2]);let o=(p,x,m)=>s[p].lerp(new $(x),m),a=[".",",","s","h","f","j","r","R","b","p","w"];if(n==="\uBD04")for(let p of a)o(p,"#8fa75c",.38);if(n==="\uC5EC\uB984")for(let p of a)o(p,"#6f8a42",.4);if(n==="\uAC00\uC744"){for(let p of[".","s","h","r","R","b"])o(p,"#c29a4a",.5);o("p","#d9b03f",.75),o("f","#a8743a",.45)}if(n==="\uACA8\uC6B8")for(let p of a)o(p,"#a59c80",.5);let l=new $("#eef1f2"),c=new $("#6f6658"),u=new $("#d8c593"),f=new $("#7c7350"),h=new $,d=new $;for(let p=0;p<this.info.length;p++){let x=this.info[p];h.setRGB(0,0,0);for(let T in x.mix)d.copy(s[T]||s["."]),h.r+=d.r*x.mix[T],h.g+=d.g*x.mix[T],h.b+=d.b*x.mix[T];let m=e[p*3],g=x.h,w=e[p*3+2]*Yt,b=i[p*3+1],M=x.n??.5,E=1-b,_=(x.mix.m||0)+(x.mix.S||0)+(x.mix.g||0);if(h.lerp(c,se(lt(.1,.42,E)*(.35+_),0,.85)),x.mix["~"]>.02&&h.lerp(u,(1-lt(.012,.05,g))*.85),x.river<.24&&h.lerp(f,(1-lt(.04,.24,x.river))*.62),g<.022&&g>-.2&&h.multiplyScalar(_t(.62,1,lt(-.05,.022,g))),x.mix.p>.4){let T=Math.min(Math.abs((m*5.2%1+1)%1-.5),Math.abs((w*6.4%1+1)%1-.5));h.multiplyScalar(T<.07?.66:1.04)}x.mix.w>.4&&h.lerp(d.set("#4f6350"),lt(.52,.62,M)*.6);let v=(x.mix.S||0)*lt(.45,.95,g+(M-.5)*.5)*1.1+(x.mix.m||0)*lt(.85,1.15,g)*.6;if(n==="\uACA8\uC6B8"&&g>-.01){let T=(x.mix.j||0)+(x.mix.d||0)*.6;v=Math.max(v,(.84-T*.62)*lt(.18,.5,M+.12)*se(1.25-E*1.6,0,1))}n==="\uBD04"&&(v*=.85),n==="\uC5EC\uB984"&&(v*=.7),h.lerp(l,se(v,0,.95));let y=.74+M*.34;t[p*3]=h.r*y,t[p*3+1]=h.g*y,t[p*3+2]=h.b*y}this.g.attributes.color.needsUpdate=!0,this.uIce.value=n==="\uACA8\uC6B8"?1:0}trees(){this.tm&&this.tm.forEach(x=>{this.S.remove(x),x.dispose&&x.dispose()}),this.tm=[];let t=He(21),e=[[],[],[]],i={f:this.mob?7:11,j:this.mob?8:13,h:2.6,s:1.1,".":1.5,m:2.4,x:3,r:1.8,R:1.8,b:1.5,",":.5,p:.35,w:1.6,g:1.2};for(let x of this.T){let m=this.imp&&this.imp[x.i],g=(i[x.t]||0)*(m&&(m.imp||m.b)?m.imp==="farm"||m.b?0:.3:1);g=Math.floor(g)+(t()<g%1?1:0);for(let w=0,b=0;w<g&&b<40;b++){let M=t()*6.28,E=Math.sqrt(t())*(x.t==="f"||x.t==="j"?.52:.5),_=x.x+Math.cos(M)*E,v=x.z+Math.sin(M)*E*.9,y=this.sample(_,v);if(y.h<0||y.river<.05||y.h>.62||y.mix.C>.25){w+=.34;continue}let T=x.t==="j"?2:x.t==="m"||x.t==="x"||t()<(x.t==="f"?.62:.4)?0:1;e[T].push([_,y.h,v/Yt,(T===0?.36:.33)*(.75+t()*.5)]),w++}}let n=this.sea,s=n==="\uACA8\uC6B8",o=[],a=s?"winter":n==="\uBD04"?"spring":n==="\uAC00\uC744"?"autumn":"green";e.forEach((x,m)=>x.forEach(([g,w,b,M])=>o.push([g,w-.006,b,m===0?s&&t()<.6?"pineS":"pine":m===2||n==="\uBD04"&&t()<.45?"green":a,t()*3|0,M*(m===0?.205:.2),(m===2?.82:s?.78:1.04)*(.84+t()*.3),t()<.5]))),this.uRt||(this.uRt={value:new B(1,0,0)});let l=Di("art/n_trees.webp");(l.cbs=l.cbs||[]).push(()=>this.dirty=!0);let c=dn(o,{map:l,el:Math.PI/2-Math.atan2(kl,Yt)*1,uRt:this.uRt,uTime:this.env.uTime,sun:this.sd,sway:.01});c.dispose=()=>{c.geometry.dispose(),c.material.dispose()},this.S.add(c),this.tm.push(c);let u=[],f={r:5,R:5,b:3,w:9,".":2.2,s:3.2,h:2,f:2,j:3,p:.6,",":1.4},h=this.mob?.5:1;for(let x of this.T){let m=(f[x.t]||0)*h;for(let g=0;g<m;g++){let w=t()*6.28,b=Math.sqrt(t())*.52,M=x.x+Math.cos(w)*b,E=x.z+Math.sin(w)*b*.9,_=this.sample(M,E);if(_.h<-.02||_.river<0||_.h>.5||_.mix.C>.3)continue;let v=_.river<.12||x.t==="w";u.push([M,_.h-.004,E/Yt,"grass",v?3:t()<.5?0:1,v?.13+t()*.06:.12+t()*.05,.55+t()*.28,t()<.5])}}let d={\uBD04:[.8,1,.52],\uC5EC\uB984:[.66,.86,.4],\uAC00\uC744:[1.05,.82,.42],\uACA8\uC6B8:[1.1,1.06,.95]}[n]||[1,1,1],p=dn(u,{map:Di("art/n_grassclump.webp"),el:Math.PI/2-Math.atan2(kl,Yt)*1,uRt:this.uRt,uTime:this.env.uTime,uTint:{value:new B(...d)},sway:.1});this.S.add(p),this.tm.push(p)}castles(){let t=Object.create(Ln.prototype),e=[],i=(o,a,l)=>e.push({g:o,c:a,m:l}),n={n:["#b3a68d","#4d4640"],c:["#cfc4a8","#4f5a50"],w:["#a39b8b","#41474e"],s:["#c0a884","#5f4334"],cap:["#cdbb95","#7d5f2a"]};for(let o of this.o.castles){let a=o.x/this.U,l=o.y/this.U/Yt-.04,c=.05,[u,f]=n[o.cap?"cap":o.style]||n.c,h=o.cap?1.22:1,d=.42*h,p=.1*h;i(new Gt(2*d,.02,2*d),"#b5a27a",O(a,c,l));for(let[m,g,w,b]of[[0,-d,2*d,.06],[0,d,2*d,.06],[-d,0,.06,2*d],[d,0,.06,2*d]])i(new Gt(w,p,b),u,O(a+m,c+p/2,l+g));for(let m of[-1,1])for(let g of[-1,1])i(new Gt(.1*h,p*1.45,.1*h),u,O(a+m*d,c+p*.75,l+g*d)),i(t.roof(.17*h,.17*h,.08*h,f).g,f,O(a+m*d,c+p*1.45,l+g*d));i(new Gt(.24*h,p*1.7,.12*h),u,O(a,c+p*.85,l+d)),i(new Gt(.09*h,p*.9,.13*h),"#3a2a20",O(a,c+p*.45,l+d+.002)),i(t.roof(.36*h,.24*h,.12*h,f).g,f,O(a,c+p*1.7,l+d));let x=c;for(let[m,g]of[[.3,.13],[.21,.1],...o.cap?[[.14,.1]]:[]])i(new Gt(m*h,g*h,m*.8*h),"#9b4a35",O(a,x+g*h/2,l-.06*h)),x+=g*h,i(t.roof((m+.13)*h,(m*.8+.13)*h,.085*h,f).g,f,O(a,x,l-.06*h)),x+=.045*h;for(let[m,g]of[[-.27,.2],[.27,.2],[-.28,-.02],[.28,-.02],[-.27,-.26],[.27,-.26],[-.13,.25],[.13,.25]])i(new Gt(.09*h,.06*h,.08*h),"#b59f7a",O(a+m*h,c+.04*h,l+g*h)),i(t.roof(.135*h,.125*h,.055*h,f).g,f,O(a+m*h,c+.065*h,l+g*h))}for(let o of this.T)if(o.t==="b"){let a=0,l=0;for(let[y,T,S,A]of this.seg[o.i]||[]){let C=Math.atan2(A-T,S-y)*2;a+=Math.cos(C),l+=Math.sin(C)}let c=Math.atan2(l,a)/2,u=c+Math.PI/2,f=Math.cos(u),h=Math.sin(u),d=o.x,p=o.z,x=y=>{let T=.14;for(;T<.95;){let S=this.sample(d+f*y*T,p+h*y*T);if(S.h>.028&&S.river>.05)break;T+=.03}return Math.min(.95,T)+.1},m=x(1),g=x(-1),w=g+m,b=12,M=Math.atan2(-h/Yt,f),E=Math.hypot(f,h/Yt),_=y=>{let T=_t(-g,m,y);return[d+f*T,.045+.13*Math.sin(Math.PI*y),(p+h*T)/Yt]},v=[-(h/Yt)/E,f/E];for(let y=0;y<b;y++){let T=_(y/b),S=_((y+1)/b),A=Math.hypot(S[0]-T[0],S[2]-T[2]),C=Math.atan2(S[1]-T[1],A),R=new Jt().multiplyMatrices(O((T[0]+S[0])/2,(T[1]+S[1])/2,(T[2]+S[2])/2,0,M,0),O(0,0,0,0,0,C));i(new Gt(A*1.06,.03,.26),y%2?"#b98d58":"#a87c49",R);for(let L of[-1,1])i(new Gt(A*1.06,.02,.02),"#8e2f24",new Jt().multiplyMatrices(R,O(0,.085,L*.13))),i(new Gt(.022,.1,.022),"#7a271e",new Jt().multiplyMatrices(R,O(0,.045,L*.13)))}for(let y of[.3,.7]){let T=_(y);for(let S of[-1,1])i(new Fe(.02,.024,.34,6),"#5d4128",O(T[0]+v[0]*S*.1,T[1]-.17,T[2]+v[1]*S*.1))}for(let y of[0,1]){let T=_(y);i(new Gt(.11,.1,.32),"#bdb29a",O(T[0],T[1]-.03,T[2],0,M,0));for(let S of[-1,1])i(new Gt(.05,.2,.05),"#cfc5ac",O(T[0]+v[0]*S*.155,T[1]+.05,T[2]+v[1]*S*.155))}}let s=new Ht(In(e),new ti({vertexColors:!0,side:we}));s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,this.S.add(s)}life(){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,31);i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64);let n=new cn(t);this.smoke=[];let s=this.mob?3:5;for(let m of this.o.castles)for(let g=0;g<s;g++)this.smoke.push([m.x/this.U+(g%2?.12:-.1),m.y/this.U/Yt-.1,g/s+Math.random()*.1]);let o=new Ue(1,1),a=new ci({map:n,transparent:!0,depthWrite:!1,color:"#e9e4d8",opacity:.42});this.sm=new yi(o,a,this.smoke.length),this.sm.frustumCulled=!1,this.sm.renderOrder=5,this.S.add(this.sm);let l=In([{g:new Gt(.2,.035,.07),c:"#5b3f28"},{g:new Gt(.05,.05,.075),c:"#5b3f28",m:O(.1,.02,0,0,0,.4)},{g:new Ue(.13,.17),c:"#efe6cf",m:O(-.005,.13,0,0,.25,0)}]);this.bm=new yi(l,new ti({vertexColors:!0,side:we}),14),this.bm.frustumCulled=!1,this.bm.castShadow=!0,this.S.add(this.bm),this.boats=[];let c=this.T.filter(m=>m.t==="R"),u=m=>this.nb(m).filter(g=>g.t==="R");c.forEach((m,g)=>{g%4===0&&this.boats.length<6&&u(m).length&&u(u(m)[0]).length>1&&this.boats.push({a:m,b:u(m)[0],q:0,p:null,v:.09+Math.random()*.05})}),this.way=u;let f=this.T.filter(m=>m.t==="~"&&this.nb(m).length===6&&this.nb(m).every(g=>g.t==="~"));for(let m=0;m<8&&f.length;m++){let g=f[(m*17+5)%f.length];this.boats.push({s:[g.x,g.z],ph:Math.random()*6,R:.8+Math.random()*.6})}let h=new he({transparent:!0,depthWrite:!1,uniforms:{uTime:this.env.uTime},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uTime; varying vec2 vP; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ vec2 p=vP*.16+vec2(uTime*.02,uTime*.008); float a=n(p)*.6+n(p*2.3)*.3+n(p*5.)*.1; gl_FragColor=vec4(.05,.06,.07,smoothstep(.55,.75,a)*.17); }"}),d=new Ue(120,110);d.rotateX(-Math.PI/2),d.translate(24,1.6,22);let p=new Ht(d,h);p.renderOrder=6,p.material.depthTest=!1,this.S.add(p);let x=new pe;x.setAttribute("position",new Lt([0,0,0,-.09,.03,-.05,-.03,0,.02,0,0,0,.03,0,.02,.09,.03,-.05],3)),this.bd=new yi(x,new ci({color:"#2b2a26",side:we}),22),this.bd.frustumCulled=!1,this.S.add(this.bd)}alive(t){let e=t/1e3,i=this.sea==="\uACA8\uC6B8",n=new Je,s=new li,o=new B,a=new B,l=new Jt;n.copy(this.cam.quaternion),this.smoke.forEach(([h,d,p],x)=>{let m=(e*.16+p)%1,g=(.07+m*.26)*(m>.8?(1-m)*5:1);l.compose(o.set(h+m*.32+Math.sin(e+p*9)*.02,.3+m*.75,d),n,a.set(g,g,g)),this.sm.setMatrixAt(x,l)}),this.sm.instanceMatrix.needsUpdate=!0;let c=Math.min(.2,e-(this.lt||e));this.lt=e;let u=0;for(let h of this.boats){let d,p,x;if(h.s){let m=e*.05+h.ph;d=h.s[0]+Math.cos(m)*h.R,p=(h.s[1]+Math.sin(m)*h.R*.6)/Yt,x=-m-Math.PI/2}else{if(i)continue;if(h.q+=c*h.v,h.q>=1){let m=this.way(h.b).filter(w=>w!==h.a),g=h.a;h.a=h.b,h.b=m.length?m[Math.floor(Math.random()*m.length)]:g,h.q=0}d=_t(h.a.x,h.b.x,h.q),p=_t(h.a.z,h.b.z,h.q)/Yt,x=Math.atan2(-(h.b.z-h.a.z)/Yt,h.b.x-h.a.x)}h.r=h.r==null?x:h.r+Math.atan2(Math.sin(x-h.r),Math.cos(x-h.r))*Math.min(1,c*2),this.bm.setMatrixAt(u++,O(d,-.025+Math.sin(e*2+d*5)*.006,p,Math.sin(e*1.4+d)*.06,h.r,0,1.25,1.25,1.25))}this.bm.count=u,this.bm.instanceMatrix.needsUpdate=!0;let f=0;for(let h=0;h<2;h++){let d=(e*.55+h*31)%62-5,p=(h?25:9)+Math.sin(e*.1+h)*2.5;for(let x=0;x<11;x++){let m=x===0?0:(x%2?1:-1)*Math.ceil(x/2);l.compose(o.set(d-Math.abs(m)*.2,1.9,p+m*.17),n.setFromEuler(s.set(0,-Math.PI/2,0)),a.set(1.2,1.2*Math.sin(e*9+x),1.2)),this.bd.setMatrixAt(f++,l)}}this.bd.instanceMatrix.needsUpdate=!0}gy(t,e){let[i,n,s,o]=this.gb,a=this.g.attributes.position.array,l=this.nx+1,c=se((t-i)/(n-i)*this.nx,0,this.nx-1.001),u=se((e-s)/(o-s)*this.nz,0,this.nz-1.001),f=c|0,h=u|0,d=c-f,p=u-h,x=(m,g)=>a[(g*l+m)*3+1];return _t(_t(x(f,h),x(f+1,h),d),_t(x(f,h+1),x(f+1,h+1),d),p)}works(t,e){let i=t.map(y=>(y.imp?y.imp[0]+(y.lv||1):"")+(y.b?"!":"")).join(",")+this.sea,n=e.map(y=>y.join()).join("|");if(this.bk!==n){this.bk=n,this.fire||(this.fire=Bl(60,this.uRt,this.env.uTime,.8),this.S.add(this.fire.smoke,this.fire.fire)),this.fire.clear();for(let[y,T]of e){let S=this.T[y];for(let[A,C,R]of[[-.2,-.1,.3],[.22,.06,.24],[.02,.24,.2],[.05,-.3,.26]].slice(0,T))this.fire.add(S.x+A,.14,S.z/Yt+C,R,0,1.1)}this.dirty=!0}if(this.wk===i)return;let s=!this.wk;this.wk=i,this.imp=t,this.wm&&(this.S.remove(this.wm),this.wm.geometry.dispose());let o=[],a=(y,T,S)=>o.push({g:y,c:T,m:S}),l=Object.create(Ln.prototype),c=this.sea==="\uACA8\uC6B8",u=this.sea==="\uAC00\uC744",f=this.sea==="\uBD04",h=(y,T)=>this.gy(y,T),d=(y,T,S,A,C,R,L,D=0)=>a(new Gt(A,C,R),L,O(y,T,S/Yt,0,D)),p=["#6b5b48","#5f4f3f","#75634c"],x=(y,T,S,A,C)=>{let R=h(y,T);d(y,R+.045*S,T,.17*S,.12*S,.13*S,"#c0a97e",A),a(l.roof(.27*S,.23*S,.1*S,p[C%3]).g,c?"#dfe2e0":p[C%3],O(y,R+.1*S,T/Yt,0,A)),d(y+Math.sin(A)*.066*S,R+.04*S,T+Math.cos(A)*.066*S*Yt,.04*S,.08*S,.01,"#4a3626",A)},m=(y,T,S)=>a(new bi(.05*S,.11*S,7),c?"#d9d6cc":"#d2ab55",O(y,h(y,T)+.045*S,T/Yt)),g=[],w=(y,T,S,A)=>g.push([y,T,S,A]),b=y=>!y._&&t[y.i].imp==="road";for(let y of this.T)if(b(y)){let T=this.nb(y).filter(C=>b(C)||C.t==="C"||C.t==="b"),S=T.length?T:[{x:y.x+.4,z:y.z,_:1},{x:y.x-.4,z:y.z,_:1}];for(let C of S){let R=b(C)?.5:C.t==="C"?.62:C._?.9:.72,L=[],D=C.x-y.x,N=C.z-y.z,F=Math.hypot(D,N)||1;for(let H=0;H<=9;H++){let k=H/9*R,q=Math.sin(k*Math.PI*2)*.014*(b(C)?y.i<C.i?1:-1:1);L.push([y.x+D*k-N/F*q,y.z+N*k+D/F*q])}w(L,.115,c?"#8b8069":"#7d6140",.01),w(L,.078,c?"#c9c2b0":"#e3c78f",.02);for(let H of[-1,1])w(L.map(([k,q])=>[k-N/F*.022*H,q+D/F*.022*H]),.008,c?"#a59a84":"#b8986a",.028)}let A=h(y.x,y.z);a(new Fe(.085,.085,.004,14),c?"#c9c2b0":"#e3c78f",O(y.x,A+.026,y.z/Yt))}let M=c?"#8f8672":"#6b4f30",E=c?["#cfcabb",.012]:f?["#9bd14f",.022]:u?["#e8b52e",.055]:["#5fa83c",.042],_=[[-.17,-.14,.3,.24],[.19,-.17,.3,.22],[-.19,.17,.3,.24],[.17,.14,.32,.24],[0,.42,.36,.15],[-.02,-.42,.34,.14],[.44,0,.14,.26]];for(let y of this.T){let T=t[y.i];if(T.imp==="farm"){let S=T.lv||1,A=[0,4,6,7][S];for(let C=0;C<A;C++){let[R,L,D,N]=_[C],F=y.x+R,H=y.z+L,k=Math.max(h(F,H),h(F-D/2,H-N/2),h(F+D/2,H+N/2),h(F+D/2,H-N/2),h(F-D/2,H+N/2));d(F,k,H,D+.03,.05,(N+.03)/Yt,c?"#a79d86":"#a8895a"),d(F,k+.012,H,D,.05,N/Yt,M);let q=Math.max(3,Math.round(N/.045));for(let et=0;et<q;et++)d(F,k+.036+E[1]/2,H-N/2+(et+.5)/q*N,D-.03,E[1],.029,E[0])}c||(m(y.x+.36,y.z+.33,1.1),u&&(m(y.x+.42,y.z+.26,1.2),m(y.x+.3,y.z+.38,1))),S>1&&x(y.x-.42,y.z-.04,.95,.3,1),S>2&&(a(new Fe(.06,.065,.13,10),"#c79b56",O(y.x-.4,h(y.x-.4,y.z+.36)+.06,(y.z+.36)/Yt)),a(new bi(.085,.07,10),"#e0bf74",O(y.x-.4,h(y.x-.4,y.z+.36)+.16,(y.z+.36)/Yt)))}if(T.imp==="tower"){let S=y.x+.02,A=y.z-.02,C=h(S,A);for(let R of[-1,1])for(let L of[-1,1])a(new Fe(.013,.017,.44,5),"#6b4a2c",O(S+R*.075,C+.2,A/Yt+L*.075,L*-.08,0,R*.08));d(S,C+.4,A,.23,.022,.23,"#8a6239");for(let R of[-1,1])d(S+R*.11,C+.45,A,.014,.07,.23,"#7a271e"),a(new Gt(.23,.07,.014),"#7a271e",O(S,C+.45,A/Yt+R*.11));for(let R of[-1,1])for(let L of[-1,1])a(new Fe(.009,.009,.16,4),"#6b4a2c",O(S+R*.09,C+.49,A/Yt+L*.09));a(l.roof(.32,.32,.13,"#4d4640").g,c?"#dfe2e0":"#4d4640",O(S,C+.56,A/Yt)),a(new Fe(.006,.006,.2,4),"#3a2d1f",O(S,C+.76,A/Yt)),d(S+.06,C+.8,A,.11,.07,.006,"#c02f24")}if(T.imp==="mine"){let S=y.x+.05,A=y.z+.1,C=h(S,A);d(S-.09,C+.08,A,.03,.18,.04,"#6b4a2c"),d(S+.09,C+.08,A,.03,.18,.04,"#6b4a2c"),d(S,C+.18,A,.25,.035,.05,"#7d5936"),d(S,C+.07,A-.012,.155,.16,.02,"#15110d");for(let R of[-.03,.03])a(new Gt(.012,.01,.34),"#77716a",O(S+R,h(S,A+.15)+.02,(A+.15)/Yt));d(S,h(S,A+.2)+.06,A+.2,.1,.06,.12,"#5b4a36"),a(new Yi(.045,0),"#d8b14a",O(S,h(S,A+.2)+.1,(A+.2)/Yt)),a(new Yi(.05,0),"#a59b8b",O(S+.2,h(S+.2,A+.16)+.02,(A+.16)/Yt)),a(new Yi(.035,0),"#d8b14a",O(S+.25,h(S+.25,A+.22)+.02,(A+.22)/Yt))}if(T.b){let S=y.x,A=y.z,C=h(S,A);for(let R of[-1,1])for(let L of[-1,1])a(new Fe(.01,.012,.34,5),"#8a6239",O(S+R*.16,C+.15,A/Yt+L*.13));for(let R of[.12,.27])for(let L of[-1,1])a(new Gt(.38,.014,.014),"#a87c49",O(S,C+R,A/Yt+L*.13)),a(new Gt(.014,.014,.3),"#a87c49",O(S+L*.16,C+R,A/Yt));d(S+.32,h(S+.32,A+.1)+.03,A+.1,.2,.05,.09,"#c79b63",.4),d(S-.3,h(S-.3,A+.16)+.02,A+.16,.14,.05,.1,"#9a8f7c",-.3)}if(!T.imp&&!T.b&&y.t!=="C"){let S=(Math.imul(y.i+11,2654435761)>>>0)%1e3/1e3,A=y.t==="."||y.t==="s"||y.t===","||y.t==="p",C=this.nb(y).some(D=>D.t==="C"),R=this.nb(y).some(D=>"rRb~".includes(D.t)),L=He(y.i*7+3);if(A&&!C&&S<(R?.1:.15)){let D=3+(L()*3|0);for(let k=0;k<D;k++){let q=k/D*6.28+L()*.8,et=.17+L()*.16,at=y.x+Math.cos(q)*et,Ft=y.z+Math.sin(q)*et*.8,Z=this.sample(at,Ft);Z.h>0&&Z.river>.12&&x(at,Ft,.85+L()*.35,(L()-.5)*1.2,k)}let N=y.x+(L()<.5?-1:1)*.36,F=y.z+.18,H=this.sample(N,F);if(H.h>.01&&H.river>.12){let k=h(N,F);d(N,k+.004,F,.22,.03,.17,M);for(let q=0;q<4;q++)d(N,k+.026,F-.055+q*.036,.19,.02,.014,E[0])}m(y.x+.02,y.z+.3,.9)}else if((y.t==="h"||y.t==="f")&&S<.045){let D=y.x,N=y.z,F=h(D,N);d(D,F+.02,N,.26,.07,.24,"#b9ae98");for(let[H,k]of[[.15,.1],[.12,.08],[.09,.07]])d(D,F+.05+k/2,N,H,k,H,"#9b4a35"),F+=k,a(l.roof(H+.1,H+.1,.05,"#4d4640").g,c?"#dfe2e0":"#4d4640",O(D,F+.05,N/Yt)),F+=.03}else if(y.t==="d"&&S<.09)for(let D=0;D<3;D++){let N=y.x-.2+D*.2,F=y.z+D%2*.12,H=new bi(.085,.12,4,1);H.rotateY(.78),a(H,["#d8c9a4","#b5533c","#d8c9a4"][D],O(N,h(N,F)+.055,F/Yt))}}}o.length||a(new Gt(.001,.001,.001),"#000",O(0,-5,0));let v=In(o);{let y=[],T=[],S=[],A=[];for(let[R,L,D,N]of g){let F=new $(D),H=R.map(([k,q],et)=>{let at=R[Math.max(0,et-1)],Ft=R[Math.min(R.length-1,et+1)],Z=Ft[0]-at[0],ut=(Ft[1]-at[1])/Yt,wt=Math.hypot(Z,ut)||1,Pt=-ut/wt*L,ct=Z/wt*L,Dt=.12/L,Me=Math.max(h(k,q),h(k+Pt*Dt,q+ct*Dt*Yt),h(k-Pt*Dt,q-ct*Dt*Yt)),Vt=(re,ge)=>[re,Me+N,ge];return[Vt(k+Pt,q/Yt+ct),Vt(k-Pt,q/Yt-ct)]});for(let k=0;k<H.length-1;k++){let[q,et]=H[k],[at,Ft]=H[k+1];for(let Z of[q,at,et,et,at,Ft])y.push(...Z),T.push(F.r,F.g,F.b),S.push(0,1,0),A.push(0,0)}}let C=(R,L,D)=>{let N=v.attributes[R].array,F=new Float32Array(N.length+L.length);F.set(N),F.set(L,N.length),v.setAttribute(R,new me(F,D))};C("position",y,3),C("color",T,3),C("normal",S,3),C("uv",A,2)}this.wm=new Ht(v,this.wmat||(this.wmat=new ti({vertexColors:!0,side:we}))),this.wm.castShadow=this.wm.receiveShadow=!0,this.wm.frustumCulled=!1,this.S.add(this.wm),this.trees(),this.dirty=!0}season(t){this.sea!==t&&(this.sea=t,this.paint(),this.trees(),this.dirty=!0)}slow(){this.low=!0,this.R.setPixelRatio(1),this.sw=0,this.sun.shadow.mapSize.set(512,512),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.dirty=!0}loop(t){if(this.dis)return;requestAnimationFrame(this.loop);let e=t-(this.pt||t);if(this.pt=t,!this.low&&this.drew&&!document.hidden&&(this.lag=(this.lag||0)*.8+Math.min(e,400)*.2,this.lc=(this.lc||0)+1,this.lc>8&&this.lag>70&&this.slow()),this.drew=!1,document.hidden||this.pause&&this.pause())return;let i=this.o.svg.viewBox.baseVal,n=this.host.clientWidth,s=this.host.clientHeight;if(!n||!s||!i||!i.width)return;let o=[i.x,i.y,i.width,i.height,n,s];o.some((a,l)=>a!==this.view[l])&&(this.view=o,this.dirty=!0,this.o.svg&&this.onView&&this.onView()),!(!this.dirty&&(this.low||t-this.last<(this.mob?90:40)))&&(this.drew=!0,this.last=t,this.dirty=!1,this.draw(t))}draw(t){let[e,i,n,s,o,a]=this.view;(this.sw!==o||this.sh!==a)&&(this.R.setSize(o,a,!1),this.sw=o,this.sh=a),this.env.uTime.value=t/1e3,this.alive(t);let l=Math.min(o/n,a/s),c=this.U,u=(e+n/2)/c,f=(i+s/2)/c/Yt,h=o/l/c/2,d=a/l/c/2,p=this.cam;p.left=-h,p.right=h,p.top=d,p.bottom=-d,p.position.set(u,40*Yt,f+40*kl),p.up.set(0,1,0),p.lookAt(u,0,f),p.updateProjectionMatrix();let x=this.sun,m=this.sd,g=this.zq=Math.max(h,d/Yt)*1.12+1.2;x.target.position.set(u,0,f),x.position.set(u+m.x*30,m.y*30,f+m.z*30);let w=x.shadow.camera;w.left=-g,w.right=g,w.top=g,w.bottom=-g,w.near=5,w.far=60,w.updateProjectionMatrix(),this.R.render(this.S,p)}};window.Map3D=Dh;var bo={s:{n:103,i:{walk:[0,12],idle:[12,6],ready:[18,6],run:[24,10],atkA:[34,11],atkB:[45,11],block:[56,5],hit:[61,5],death:[66,8],heave:[74,9],build:[83,10],carry:[93,10]}},g:{n:83,i:{walk:[0,12],idle:[12,6],ready:[18,6],run:[24,10],atkA:[34,12],atkB:[46,10],block:[56,5],hit:[61,5],death:[66,8],heave:[74,9]}},a:{n:72,i:{walk:[0,12],idle:[12,6],ready:[18,6],run:[24,10],shoot:[34,14],atkA:[48,11],hit:[59,5],death:[64,8]}},c:{n:85,i:{walk:[0,12],idle:[12,8],ready:[20,8],run:[28,12],charge:[40,12],atkA:[52,12],hit:[64,11],death:[75,10]}}},ud={s:.4,g:.46,a:.27,c:.46},fd={s:.096,g:.104,a:.088,c:.2},sx={atkA:.86,atkB:.8,block:.44,hit:.56},Nh={r:12,l:-168,d:-64,e:-112,u:86,v:122},rx={r:0,l:0,d:1,u:2,e:1,v:2},ox=57.29578,dd=(r,t)=>{let e=(r-t)%360;return e>180&&(e-=360),e<-180&&(e+=360),e},pd=(r,t,e)=>r<t?t:r>e?e:r,md={dSide(r,t,e){let i=this.env.uR.value,n=Math.atan2(t*i.z-e*i.x,t*i.x+e*i.z)*ox,s=r.sd||"r",o=Math.abs(dd(n,Nh[s]))-9;for(let a in Nh){let l=Math.abs(dd(n,Nh[a]));l<o&&(o=l,s=a)}return r.sd=s},dKind(r,t){return t.gen?"g":r.cav?"c":r.s.type==="bow"?"a":"s"},dFr(r,t,e,i){let n=bo[r],s=n.i[t]||n.i.ready,o=s[1],a=pd(Math.floor(e),0,o-1);return[100+n.n*rx[i]+s[0]+a,i==="e"||i==="v"||i==="l"?2:1]},shock(r,t,e,i){if(!r||!r.men)return;let n=r.x,s=r.z;for(let o of r.men){if(!o.alive||o.px==null)continue;let a=(o.px-n)*t[0]+(o.pz-s)*t[1];if(a>.16||Math.random()>(e>.25?.8:.45))continue;let l=(e>.25?1.5:.8)*(.5+Math.random()*.7)*(a<-.05?1:.6);o.vx+=t[0]*l+(Math.random()-.5)*.5,o.vz+=t[1]*l+(Math.random()-.5)*.5,o.st=(r.cav,"hit"),o.s0=this.now,o.sT=r.cav?900:620}},slay(r,t,e,i){if(!t.alive)return;t.alive=!1;let n=this.dKind(r,t),s=e||[Math.cos(t.h||0),Math.sin(t.h||0)],o=i||.4,a=t.px??r.x,l=t.pz??r.z,c=this.dSide(t,-s[0],-s[1]);if((this.corp=this.corp||[]).push({k:n,o:r.s.oid,x:a,z:l,y:t.py??0,vx:s[0]*o*(.6+Math.random()*.8),vz:s[1]*o*(.6+Math.random()*.8),t0:this.now,sd:c,sz:r.size*t.k*(t.gen,1),fly:o>1?.16+Math.random()*.2:0,T:n==="c"?1500:820+Math.random()*180,rot:(Math.random()-.5)*.16,wall:!!(r.r&&r.r.wall)}),this.corp.length>170){let u=this.corp.find(f=>!f.out);u&&(u.out=this.now)}},blastMen(r,t,e){this.bz=[r,t,e,this.now];for(let i in this.units){let n=this.units[i];if(!n.gone)for(let s of n.men){if(!s.alive||s.px==null)continue;let o=s.px-r,a=s.pz-t,l=Math.hypot(o,a);if(l<e+.25){let c=1.6*(1-l/(e+.3));s.vx+=o/(l||1)*c,s.vz+=a/(l||1)*c,s.st="hit",s.s0=this.now,s.sT=700}}}},quota(r,t){let e=0;for(let l of r.men)l.alive&&e++;if(r.kq=e-t,r.kq<=0){r.kq=0,r.kT=this.now;return}let i=r.eng&&t>0,n=i?950:120;if(this.now-(r.kT||0)<n)return;r.kT=this.now;let s=r.men.filter(l=>l.alive).sort((l,c)=>(l.gen?9:0)-(c.gen?9:0)),o,a=this.bz&&this.now-this.bz[3]<500?this.bz:null;for(a&&(o=s.map(l=>[l,Math.hypot((l.px??r.x)-a[0],(l.pz??r.z)-a[1])+(l.gen?9:0)]).sort((l,c)=>l[1]-c[1]));r.kq>0&&s.length;){if(a){let l=o.shift()[0];s.splice(s.indexOf(l),1);let c=l.px-a[0],u=l.pz-a[1],f=Math.hypot(c,u)||1;this.slay(r,l,[c/f,u/f],1.7)}else{let l=0;if(i){let f=9;s.forEach((h,d)=>{let p=h.op?Math.hypot(h.op.m.px-h.px,h.op.m.pz-h.pz)+(h.gen?9:0):5+(h.gen?9:0);p<f&&(f=p,l=d)})}else l=Math.floor(Math.random()*Math.max(1,s.length-(s[s.length-1].gen?1:0)));let c=s.splice(l,1)[0],u=r.hd||[Math.cos(r.fa+3.1416),-Math.sin(r.fa+3.1416)];this.slay(r,c,u,.35)}if(r.kq--,i)break}},duels(r){let t=this._dt??r;this._dt=r;let e=pd(r-t,0,160)/1e3,i=Math.max(1,Math.ceil(e/.034)),n=[];for(let s in this.units){let o=this.units[s];if(o.gone)continue;let a=o.r||{};{let f=o.face*Math.PI/3-o.fa;if(f=Math.atan2(Math.sin(f),Math.cos(f)),Math.abs(f)>1.9){o.fa+=Math.PI;for(let h of o.men)h.a=-h.a,h.b=-h.b}}o.fr=!(o.lift>.02||a.climb||a.wall||o.tt>0||o.rm);let l=o.men,c=a.act==="work"&&a.ord&&a.ord.w==="pont",u=0;for(let f of l){if(!f.alive)continue;let h=this.manPos(o,f);f.jb=0,c&&this.pontJob(o,f,u++,h,r),f.bx=h[0],f.by=h[1],f.bz=h[2],f.bf=h[3],(f.px==null||!o.fr||f.ov||Math.hypot(f.px-h[0],f.pz-h[2])>1.3)&&(f.vx=f.vz=0,f.px=h[0],f.pz=h[2],f.h==null&&(f.h=-o.fa))}o.us=(o.us||0)*.8+.2*(o.lx==null||!e?0:Math.min(2,Math.hypot(o.x-o.lx,o.z-o.lz)/e)),o.lx=o.x,o.lz=o.z,n.push(o)}for(let s of n){let o=s.r||{};if(s.foes=[],s.eng=!1,!(!s.fr||o.rout||o.hid)){for(let a of n){let l=a.r||{};if(a.s.side===s.s.side||!a.fr||l.hid)continue;Math.hypot(a.x-s.x,a.z-s.z)<(s.cav||a.cav?1.35:1.15)&&(o.act==="fight"&&o.tgt===a.s.id||l.act==="fight"&&l.tgt===s.s.id)&&s.foes.push(a)}if(s.eng=s.foes.length>0,s.eng){let a=null,l=9;for(let h of s.foes){let d=Math.hypot(h.x-s.x,h.z-s.z);d<l&&(l=d,a=h)}let c=(a.x-s.x)/(l||1),u=(a.z-s.z)/(l||1),f=Math.max(0,(s.cav||a.cav?1.36:1.22)-l)*.5;s.wd=Math.min(1,(s.wd||0)+e*1.2);for(let h of s.men)if(h.alive){let d=h.bx-s.x,p=h.bz-s.z,x=-d*u+p*c;h.bx+=-c*f-u*x*.38*s.wd,h.bz+=-u*f+c*x*.38*s.wd}}else s.wd=Math.max(0,(s.wd||0)-e*.8)}}if(e>0)for(let s=0;s<i;s++)this.dStep(n,e/i,r-(i-1-s)*e/i*1e3)},dStep(r,t,e){let i=[];for(let o of r)if(o.fr)for(let a of o.men)a.alive&&!a.ov&&(a.at=0,a.K=this.dKind(o,a),i.push(a),a.U=o);for(let o of i)o.op&&(!o.op.m.alive||!o.U.eng||!o.U.foes.includes(o.op.u)?o.op=null:o.op.m.at++);for(let o of i){let a=o.U,l=o.K,c=ud[l];if(o.cd>0&&(o.cd-=t),a.eng&&(!o.op||e>(o.rt||0))){o.rt=e+350+Math.random()*350;let v=null,y=l==="c"?1.25:1;for(let T of a.foes)for(let S of T.men){if(!S.alive||S.px==null)continue;let A=o.op&&o.op.m===S;if(!A&&S.at>=(T.cav?3:2))continue;let C=Math.hypot(S.px-o.px,S.pz-o.pz)+.13*Math.max(0,S.at-(A?1:0))-(A?.07:0);C<y&&(y=C,v={m:S,u:T})}o.op&&o.op.m.at--,o.op=v,v&&v.m.at++}let u=o.bx,f=o.bz,h=0,d=0,p=Math.max(.62,a.us*1.6+.15),x=a.chg>e;x&&(p=1.7);let m=o.op,g=9;if(m){h=m.m.px-o.px,d=m.m.pz-o.pz,g=Math.hypot(h,d)||.01,h/=g,d/=g;let v=m.m.at>3&&!o.st,y=(c+(m.u.cav?.09:0))*(v?1.55:.93),T=.055*Math.sin(e*.0011+o.ph*3);u=m.m.px-h*y-d*T,f=m.m.pz-d*y+h*T;let S=u-o.bx,A=f-o.bz,C=Math.hypot(S,A),R=a.cav?.6:.44;C>R&&(u=o.bx+S/C*R,f=o.bz+A/C*R),p=x?1.7:l==="c"?.75:.52}let w=(u-o.px)*4.2,b=(f-o.pz)*4.2,M=Math.hypot(w,b);M>p&&(w*=p/M,b*=p/M),M<.1&&!m&&(w=b=0);let E=8;if(o.st){let v=(e-o.s0)/o.sT;if(o.st==="hit")w=b=0,E=4.5;else if(o.st!=="block"){let y=v>.22&&v<.5?.55:0;w=(o.ax||0)*y,b=(o.az||0)*y,E=12}else w*=.1,b*=.1;(o.st==="atkA"||o.st==="atkB")&&!o.dn&&v>.47&&(o.dn=1,this.dHit(o,e)),v>=1&&((o.st==="atkA"||o.st==="atkB")&&(o.cd=.25+Math.random()*(l==="c"?.9:1.15)),o.st=null)}else m&&o.cd<=0&&g<c*1.22+(m.u.cav?.09:0)?(o.st=l==="a"||l==="c"||Math.random()<.55?"atkA":"atkB",o.s0=e,o.sT=sx[o.st]*1e3*(l==="c"?1.15:1)*(.92+Math.random()*.2),o.dn=0,o.ax=h,o.az=d):o.cd==null&&(o.cd=Math.random()*.7);let _=Math.min(1,t*E);o.vx+=(w-o.vx)*_,o.vz+=(b-o.vz)*_}let n=new Map,s=.28;for(let o of i){let a=Math.floor(o.px/s)*997+Math.floor(o.pz/s),l=n.get(a);l?l.push(o):n.set(a,[o])}for(let o of i){let a=Math.floor(o.px/s),l=Math.floor(o.pz/s);for(let c=-1;c<2;c++)for(let u=-1;u<2;u++){let f=n.get((a+c)*997+l+u);if(f)for(let h of f){if(h===o||h.uid<=o.uid)continue;let d=h.U.s.side!==o.U.s.side;if(!d&&h.U===o.U&&!o.U.eng&&!o.st)continue;let p=(fd[o.K]+fd[h.K])*(d?1.5:1),x=h.px-o.px,m=h.pz-o.pz,g=Math.hypot(x,m);if(g>=p)continue;let w=(p-g)/(g||.01)*.5*Math.min(1,t*22),b=o.K==="c"&&h.K!=="c"?.3:h.K==="c"&&o.K!=="c"?1.7:1;x*=w,m*=w,o.px-=x*b,o.pz-=m*b,h.px+=x*(2-b),h.pz+=m*(2-b)}}}for(let o of i){let a=o.px+o.vx*t,l=o.pz+o.vz*t;this.openAt&&!this.openAt(a,l)&&(o.U.x<5.7||o.U.x>9.1)?(o.px+=(o.bx-o.px)*Math.min(1,t*6),o.pz+=(o.bz-o.pz)*Math.min(1,t*6),o.vx*=.5,o.vz*=.5):(o.px=a,o.pz=l);let c=o.U,u=Math.hypot(o.vx,o.vz);o.sp=(o.sp||0)*.8+.2*u,o.di=(o.di||0)+u*t;let f=-c.fa,h=o.op;if(o.st&&o.ax!=null&&o.st!=="hit"&&h||h?f=Math.atan2(h.m.pz-o.pz,h.m.px-o.px):c.mode==="shoot"&&c.aim?f=Math.atan2(c.aim[1]-o.pz,c.aim[0]-o.px):o.sp>.1&&(f=Math.atan2(o.vz,o.vx)),o.st!=="hit"){let d=f-o.h;d=Math.atan2(Math.sin(d),Math.cos(d)),o.h+=d*Math.min(1,t*8)}}},dHit(r,t){let e=r.op;if(!e||!e.m.alive)return;let i=e.m,n=e.u,s=i.px-r.px,o=i.pz-r.pz,a=Math.hypot(s,o)||.01;if(a>ud[r.K]*1.6+.1)return;s/=a,o/=a;let l=i.px-s*.05,c=i.pz-o*.05;if(n.kq>0&&!(i.gen&&n.men.some(f=>f.alive&&!f.gen))){n.kq--,n.kT=t,this.slay(n,i,[s,o],r.K==="c"?.9:.45),this.onDuel&&this.onDuel("kill",l,c,r.K);return}let u=Math.random();(i.st==="atkA"||i.st==="atkB")&&u<.6||((i.K==="s"||i.K==="g")&&u<.62?(i.st="block",i.s0=t,i.sT=440,i.ax=-s,i.az=-o,i.vx+=s*.12,i.vz+=o*.12,this.onDuel&&this.onDuel("block",l,c,r.K)):(i.K!=="c"||u<.5)&&(i.st="hit",i.s0=t,i.sT=i.K==="c"?900:560,i.vx+=s*(r.K==="c"?.8:.38),i.vz+=o*(r.K==="c"?.8:.38),i.cd=Math.max(i.cd||0,.3),this.onDuel&&this.onDuel("hit",l,c,r.K)))},pontJob(r,t,e,i,n){let s=this.pontZ||.866,o=this.pontP||0,a=5.55+Math.max(0,Math.floor(o*10.2)*.2-.12);if(e<6){t.jb=1;let l=e%3,c=e/3|0;i[0]=Math.min(a,7.4)-c*.24,i[2]=s+(l-1)*.17}else if(e<18){t.jb=2;let l=(n*11e-5+(e-6)/12)%1,c=l<.5,u=c?l*2:2-l*2,f=4.35,h=Math.max(5,a-.45);t.cy=c,i[0]=f+(h-f)*u,i[2]=s+(c?-.11:.13)+(i[0]<5.4?c?-.12:.22:0)}i[1]=this.ground0(i[0],i[2]),i[0]>5.7&&o>0&&(i[1]=Math.max(i[1],.06))},dress(r,t,e,i,n,s){let o=this.dKind(r,t),a=r.r||{},l=r.fr&&!t.ov,c=l?t.px:t.bx,u=l?t.pz:t.bz,f=l?this.ground0(c,u):t.by;t.jb&&c>5.62&&(f=Math.max(f,.075)),t.py=f;let h="idle",d,p=e*.001+t.ph,x=E=>bo[o].i[E][1];if(!l){let E=t._x==null?0:Math.hypot(c-t._x,u-t._z),_=Math.max(8,e-(t._t||e-16));E<.3&&(t.di=(t.di||0)+E),t.sp=(t.sp||0)*.85+.15*Math.min(2,E/_*1e3);let v=r.mode==="shoot"&&r.aim?Math.atan2(r.aim[1]-u,r.aim[0]-c):t.sp>.12&&E>1e-4?Math.atan2(u-t._z,c-t._x):-r.fa;r.rm&&(v=0);let y=v-(t.h??v);y=Math.atan2(Math.sin(y),Math.cos(y)),t.h=(t.h??v)+y*Math.min(1,_*.008)}t._x=c,t._z=u,t._t=e;let m=t.sp||0,g=r.chg>e||a.chT>0||a.ord&&(a.ord.k==="charge"||a.ord.k==="flank");if(l&&t.st)h=t.st,d=(e-t.s0)/t.sT*x(h);else if(m>(o==="c"?.13:.11))o==="c"?(h=g&&m>.5?"charge":m>.52?"run":"walk",d=(t.di/(h==="walk"?.4:.78)+t.ph)*x(h)%x(h)):(h=m>.66||a.rout?"run":"walk",d=(t.di/(h==="run"?.52:.31)+t.ph)*x(h)%x(h));else if(r.mode==="shoot"&&o==="a"){h="shoot";let E=e-r.fT-t.d*200;d=E<230?8+Math.max(0,(E+120)/118):E<480?11+(E-230)/84:E<820?13:Math.min(7.5,(E-820)/105)}else r.rm&&(o==="s"||o==="g")?(h="heave",d=((r.rm.ph||0)*x(h)+t.d*.6)%x(h)):a.act==="work"&&o==="s"&&a.ord&&/pont|open/.test(a.ord.w)&&t.jb===1?(h="build",d=p*.95%1*x(h)):a.act==="work"&&o==="s"&&!r.rm&&a.ord&&a.ord.w==="chain"?(h="atkA",d=(p*.9+t.d)%1*x(h)):(h=r.eng||a.ord&&a.ord.k==="hold"||r.rm||e-(r.lE||-9e9)<2500?"ready":"idle",d=p*(h==="ready"?6.5:4.5)%x(h));r.eng&&(r.lE=e),t.jb===2&&t.cy&&h==="walk"&&(h="carry",d=d/x("walk")*x("carry"));let w=this.dSide(t,Math.cos(t.h),Math.sin(t.h)),[b,M]=this.dFr(o,h,d,w);i.add(c,f+(o==="c"?.05:.025),u,b,M,r.size*t.k,n*(.93+t.k*.07),(t.d-.5)*.05,s,0)},drawCorp(r){this.corp&&(this.corp=this.corp.filter(t=>{let e=r-t.t0;if(!t.out&&e>t.T+(t.k==="c"?1700:1200)&&(t.out=r),t.out&&r-t.out>900)return!1;if(e<0)return!0;let i=Math.min(1,e/420),n=.42*(1-(1-i)*(1-i))*.5,s=t.x+t.vx*n*1.6,o=t.z+t.vz*n*1.6,a=(t.wall?t.y:Math.max(this.ground0(s,o),t.y>1?t.y:-9))+(t.fly?t.fly*4*i*(1-i):0),l=this.flocks[t.k==="g"?"g"+t.o:t.o+{s:"spear",a:"bow",c:"cav"}[t.k]];if(!l)return!0;let c=bo[t.k].i.death[1],[u,f]=this.dFr(t.k,"death",Math.min(c-1,e/t.T*c),t.sd);return!t.pf&&e>t.T*.8&&(t.pf=1,this.puff&&this.puff(s,o,t.k==="c"?5:2,this.M.dirt,.8)),l.add(s,a+.02,o,u,f,t.sz,ax(.95,.72,Math.min(1,e/6e3)),t.rot*Math.min(1,e/t.T),t.out?1-(r-t.out)/900:1,0),!0}))}},ax=(r,t,e)=>r+(t-r)*e;var ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ji=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lx=new Tn(-1,1,1,-1,0,1),Fh=class extends pe{constructor(){super(),this.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Lt([0,2,0,0,2,0],2))}},cx=new Fh,fr=class{constructor(t){this._mesh=new Ht(cx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var dr=class extends Ji{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof he?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_s.clone(t.uniforms),this.material=new he({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new fr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var So=class extends Ji{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},Gl=class extends Ji{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Vl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new nt);this._width=i.width,this._height=i.height,e=new We(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dr(ur),this.copyPass.material.blending=An,this.timer=new no}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}So!==void 0&&(o instanceof So?i=!0:o instanceof Gl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Wl=class extends Ji{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var gd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var pr=class r extends Ji{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new $(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new We(s,o,{type:Xe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new We(s,o,{type:Xe,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new We(s,o,{type:Xe,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}let a=gd;this.highPassUniforms=_s.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new he({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new nt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_s.clone(ur.uniforms),this.blendMaterial=new he({uniforms:this.copyUniforms,vertexShader:ur.vertexShader,fragmentShader:ur.fragmentShader,premultipliedAlpha:!0,blending:ro,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $,this._oldClearAlpha=1,this._basic=new ci,this._fsQuad=new fr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new nt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],s=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),s.push(c)}return new he({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new he({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};pr.BlurDirectionX=new nt(1,0);pr.BlurDirectionY=new nt(0,1);var hx=0,Ei=(r,t=!0,e=!0)=>{let i=Di("art/hq/"+r+".webp",e,t);return i.anisotropy=8,i},Ie=8.36,Be=1,xi=1.75,Xl=2.06,ne=3.031,Dn=.7,ql=.72,vd={plain:{sun:"#F6DDB4",sky:"#c9d3d6",gnd:"#5c5340",fog:"#B2BAB2",dirt:[1,1,1],grass:[1,1,.96],g:.92},forest:{sun:"#F0D6A4",sky:"#bccac4",gnd:"#4d4c38",fog:"#A9B4A6",dirt:[.92,.94,.9],grass:[.9,1,.92],g:1},hill:{sun:"#F4D8AC",sky:"#c6d0d4",gnd:"#5a5548",fog:"#B6BAB4",dirt:[1,.99,.98],grass:[1,1,1.02],g:.7},marsh:{sun:"#E8D8A8",sky:"#b7c4b4",gnd:"#454a36",fog:"#A9B29C",dirt:[.8,.84,.78],grass:[.92,.98,.86],g:.9},snow:{sun:"#F6E4CC",sky:"#cfdae6",gnd:"#8e96a0",fog:"#C9D2DA",dirt:[1.5,1.75,2.3],grass:[2,2.05,4.2],g:.34},waste:{sun:"#FFD08E",sky:"#d9ccb4",gnd:"#8a6a44",fog:"#D8C09A",dirt:[1.38,1.26,1.08],grass:[1.5,1.2,1.3],g:.12}},Eo={},Zl=(r,t)=>{let e=({spear:"f",bow:"b",cav:"c"}[t]||t)+r;if(Eo[e])return Eo[e];let i=Ei(e,!1);return i.generateMipmaps=!0,Eo[e]=i},ux=`
attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; uniform vec3 uR; uniform vec3 uU; uniform vec3 uSh; uniform float uShadow; uniform float uFoot; uniform float uAs; uniform vec3 uG;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
void main(){ float a=iB.x; vec2 p=vec2(position.x*uAs,position.y-uFoot); p.x+=p.y*iB.z; vec2 q=vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a))*iA.z; vec3 w;
 if(uShadow>.5) w=iPos+vec3(uR.x,0.,uR.z)*q.x*.8+uSh*max(q.y,-.02)+vec3(0.,.022,0.); else w=iPos+uR*q.x+uU*q.y;
 float ix=floor(iA.x+.5)+(iA.y<0.?uG.z:0.), cy=floor((ix+.5)/uG.x); vUv=vec2(((iA.y>1.5?1.-uv.x:uv.x)+ix-cy*uG.x)/uG.x,1.-(cy+1.-uv.y)/uG.y); vT=iA.w; vAl=iB.y; vH=uv.y; vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,fx=`
uniform sampler2D map; uniform float uKr; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uShadow; varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec4 c=texture2D(map,vUv,-.6); float f=smoothstep(uFr.x,uFr.y,vF)*.75; if(uShadow<.5&&uKr<.5&&vAl<.99&&dz(gl_FragCoord.xy)>vAl) discard;
 if(uShadow>.5){ if(c.a<.1) discard; gl_FragColor=vec4(.022,.022,.018,.62*c.a*vAl*(1.-f)*(1.-vH*.45)); }
 else { float a=clamp((c.a-.45)/max(fwidth(c.a),.05)+.5,0.,1.)*mix(1.,vAl,uKr); if(a<.04) discard; vec3 k=c.rgb; { float rd=clamp((k.r-max(k.g,k.b))*2.2,0.,1.); k=mix(k,k*mix(vec3(.34,.42,.46),vec3(.47,.48,.50),uKr),min(1.,rd*1.8)); k*=1.+.28*uKr; } k=k*uTint*vT*(.40+.95*vH); k=mix(vec3(dot(k,vec3(.33))),k,1.12); gl_FragColor=vec4(mix(k,uFog,f),a); }
 #include <colorspace_fragment>
}`,Uh=.251,xd=[-.285,-.095,.095,.285],Yl=.602,ji=0,Ni=(r,t)=>window.HIT15&&window.HIT15(r,t),dx={v:{cell:2.4,foot:.0917,g:[16,7,56]},w:{cell:1.8375,foot:.1197,g:[16,10,80]},s:{cell:2.3625,as:1.7081,foot:.1905,g:[14,23,103]},g:{cell:3.0319,as:1.3824,foot:.1484,g:[17,15,83]},a:{cell:2.575,as:1.4,foot:.1748,g:[16,14,72]},c:{cell:3.4667,as:1.5025,foot:.1298,g:[13,20,85]}},wd=0,_d={s:.71,g:.71,a:.56,c:.8,v:2.4,w:2.4},px={s:.247,g:.298,a:.247,c:.238,v:1,w:1},yd={0:".20,.145,.07",1:".34,.05,.035",2:".36,.22,.04",3:".05,.16,.28"},Bh=(r,t,e,i)=>{let n=dx[t],s=new mr(Zl(r,(t==="v"||t==="w"?"k":"m")+t),e,i,n.foot,n.g);s.K=t,s.uKr.value=1,s.uAs.value=n.as||1;{let o=s.gh.material=s.gh.material.clone();o.uniforms=s.body.material.uniforms;let a=o.fragmentShader,l=a.lastIndexOf(" if(mod(");o.fragmentShader=a.slice(0,l)+(" gl_FragColor=vec4("+(yd[r]||yd[0])+",.22*min(1.,vAl)*step(.5,a0)); }"),o.fragmentShader=o.fragmentShader.replace("float a=clamp(","float a=0.; a0=c.a; a=clamp(").replace("void main(){","float a0; void main(){"),o.transparent=!1,o.blending=ds,o.blendSrc=ao,o.blendDst=Zn,o.alphaToCoverage=!1,o.stencilWrite=!0,o.stencilRef=1,o.stencilFunc=th,o.stencilZPass=Qc,o.needsUpdate=!0}return s.ks=px[t]*n.cell/_d[t],s.con.material.uniforms.uFoot={value:t==="c"?.13:.07},s.con.material.uniforms.uCs={value:(t==="c"?1:t==="v"||t==="w"?.6:.84)/(s.ks*_d[t])},s},Md={spear:"s",bow:"a",cav:"c",w:"w",v:"v"},mx=(r,t,e)=>{if(r==="v"||r==="w")return t;if(t>=100)return t-100;let i=bo[r].i;return t<4?i.walk[0]+Math.floor(t/4*i.walk[1]):t===7?i.hit[0]+2:i.idle[0]+Math.floor(wd*3.2+e*2.7)%i.idle[1]},mr=class{constructor(t,e,i,n,s){let o=l=>{let c=new oi(new Float32Array(e*l),l);return c.setUsage(Pn),c};this.ft=n,this.P=o(3),this.A=o(4),this.Bb=o(4),this.cap=e,this.n=0;let a=l=>{let c=new Ii;c.setAttribute("position",new me(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),c.setAttribute("uv",new me(new Float32Array([0,0,1,0,1,1,0,1]),2)),c.setIndex([0,1,2,0,2,3]),c.setAttribute("iPos",this.P),c.setAttribute("iA",this.A),c.setAttribute("iB",this.Bb);let u=new he({vertexShader:ux,fragmentShader:fx,uniforms:{map:{value:t},uKr:this.uKr=this.uKr||{value:0},uAs:this.uAs=this.uAs||{value:1},uR:i.uR,uU:i.uU,uSh:i.uSh,uTint:i.uTint,uFog:i.uFog,uFr:i.uFr,uFoot:{value:n},uG:{value:new B(...s||[8,2,8])},uShadow:{value:l?1:0}},transparent:l,depthWrite:!l,side:we,alphaToCoverage:!l});l&&(u.polygonOffset=!0,u.polygonOffsetFactor=-3,u.polygonOffsetUnits=-3);let f=new Ht(c,u);return f.frustumCulled=!1,f.renderOrder=l?3:4,f};this.body=a(!1),this.sh=a(!0);{let l=this.body.material.clone();l.uniforms=this.body.material.uniforms,l.alphaToCoverage=!1,l.depthWrite=!1,l.depthFunc=Os;let c=l.fragmentShader,u=c.lastIndexOf("}");l.fragmentShader=c.slice(0,u)+" if(mod(floor(gl_FragCoord.x*.5)+floor(gl_FragCoord.y*.5),2.)>.5) discard; gl_FragColor.rgb=gl_FragColor.rgb*.55+vec3(.42,.33,.20)*.55; }";let f=this.gh=new Ht(this.body.geometry,l);f.frustumCulled=!1,f.renderOrder=3.5,f.visible=!1,this.body.add(f)}{let l=new Ii;l.setAttribute("position",new me(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),l.setIndex([0,2,1,0,3,2]),l.setAttribute("iPos",this.P),l.setAttribute("iA",this.A),l.setAttribute("iB",this.Bb);let c=new he({uniforms:{uFoot:{value:n},uCs:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; uniform float uFoot; uniform float uCs; varying vec2 q; varying float a; void main(){ q=position.xz; a=iB.y; vec3 w=iPos+vec3(q.x*(uFoot>.12?.20:.115),uFoot*.0+.016,q.y*.075)*iA.z*1.15*uCs; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying vec2 q; varying float a; void main(){ float d=dot(q,q); if(d>1.) discard; gl_FragColor=vec4(.02,.02,.015,.46*(1.-d)*a); }",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),u=new Ht(l,c);u.frustumCulled=!1,u.renderOrder=3,this.con=u,this.sh.add(u)}}begin(){this.n=0,ji=0}add(t,e,i,n,s,o,a,l,c,u){let f=this.n;f>=this.cap||(this.K&&(n=mx(this.K,n,f),s<0&&this.K!=="v"&&this.K!=="w"&&(s=2),o*=this.ks),this.P.array.set([t,e,i],f*3),this.A.array.set([n,s,o,a],f*4),this.Bb.array.set([l,c,(u||0)*s+ji*s,0],f*4),ji=0,this.n++)}end(){this.P.needsUpdate=this.A.needsUpdate=this.Bb.needsUpdate=!0,this.body.geometry.instanceCount=this.sh.geometry.instanceCount=this.con.geometry.instanceCount=this.n}},Ti=class{constructor(){this.b={}}add(t,e,i,n){let s=e.index?e.toNonIndexed():e.clone();return i&&s.applyMatrix4(i),(this.b[t]=this.b[t]||[]).push([s,n?new $(n):null]),this}build(t,e){for(let i in this.b){let n=0;for(let[h]of this.b[i])n+=h.attributes.position.count;let s=new Float32Array(n*3),o=new Float32Array(n*3),a=new Float32Array(n*2),l=new Float32Array(n*3).fill(1),c=0;for(let[h,d]of this.b[i]){let p=h.attributes.position.count;s.set(h.attributes.position.array,c*3),o.set(h.attributes.normal.array,c*3),h.attributes.uv&&a.set(h.attributes.uv.array,c*2);let x=h.attributes.color;for(let m=0;m<p;m++){let g=x?x.getX(m):1;l[(c+m)*3]=(d?d.r:1)*g,l[(c+m)*3+1]=(d?d.g:1)*g,l[(c+m)*3+2]=(d?d.b:1)*g}c+=p,h.dispose()}let u=new pe;u.setAttribute("position",new me(s,3)),u.setAttribute("normal",new me(o,3)),u.setAttribute("uv",new me(a,2)),u.setAttribute("color",new me(l,3));let f=new Ht(u,t[i]);f.castShadow=f.receiveShadow=!0,e.add(f)}this.b={}}},ft=(r,t,e,i=1,n=1)=>{let s=new Gt(r,t,e),o=s.attributes.uv,a=s.attributes.normal;for(let l=0;l<o.count;l++){let c=Math.abs(a.getX(l))>.5?e:r,u=Math.abs(a.getY(l))>.5?e:t;o.setXY(l,o.getX(l)*c*i,o.getY(l)*u*n)}return s},Kt=(r,t,e,i=8)=>new Fe(r,t,e,i),ht=(r,t)=>new Jt().multiplyMatrices(r,t);function gx(r,t,e,i={}){let n=r/2,s=t/2,o=i.ridge??Math.max(.02,s-n*.75),a=i.p||.062,l=i.lift??.1*Math.min(1.6,r),c=[],u=[],f=[],h=i.rows||7,d=new B,p=new B,x=new B,m=[[-.5,0],[-.3,0],[-.22,.62],[0,1],[.22,.62],[.3,0]];for(let M=0;M<4;M++){let E=M<2?s:n,_=M%2?-1:1,v=Math.max(4,Math.round(2*E/a)),y=2*E/v,T=[];for(let A=0;A<v;A++)for(let[C,R]of m)T.push([(A+.5+C)*y-E,R*y*.3]);T.push([E,0]);let S=(A,C,R)=>{let[L,D]=T[A],N=M<2?s+(o-s)*C:n*(1-C);L=se(L,-N,N);let F=Math.abs(T[A][0])/E,H=M<2?n*(1-C):s+(o-s)*C,k=e*(C*.66+.34*C*C)+l*Math.pow(Math.min(1,Math.abs(L)/E),4)*(1-C)*(1-C)+D+R;return M<2?[_*H,k,L*_*-1]:[L*_,k,_*H]};for(let A=0;A<h;A++){let C=A/h,R=(A+1)/h;for(let L=0;L<T.length-1;L++){let D=S(L,C,.014),N=S(L+1,C,.014),F=S(L+1,R,0),H=S(L,R,0);if(Math.abs(D[0]-N[0])+Math.abs(D[2]-N[2])<1e-5&&Math.abs(F[0]-H[0])+Math.abs(F[2]-H[2])<1e-5)continue;let k=.62+.38*T[L][1]/(y*.3)*1,q=.62+.38*T[L+1][1]/(y*.3);for(let et of[[D,k],[N,q],[F,q*1.12],[D,k],[F,q*1.12],[H,k*1.12]]){c.push(...et[0]);let at=et[1]*(.92+.16*((A*7+L*3)%5)/5);f.push(at,at,at)}}}}let g=new pe;g.setAttribute("position",new Lt(c,3)),g.setAttribute("color",new Lt(f,3)),g.computeVertexNormals();let w=g.attributes.normal,b=g.attributes.position;for(let M=0;M<b.count;M+=3)if(w.getY(M)<0)for(let E=0;E<3;E++)w.setXYZ(M+E,-w.getX(M+E),-w.getY(M+E),-w.getZ(M+E));return{g,rl:o,lift:l}}function Nn(r,t,e,i,n,s={}){let o=gx(e,i,n,s);r.add("tile",o.g,t);let a=(l,c,u,f="tile")=>{let h=new B(...l),d=new B(...c),p=h.distanceTo(d),x=ft(u*1.5,u*2,p),m=new Jt().lookAt(h,d,new B(0,1,0));m.setPosition(h.clone().add(d).multiplyScalar(.5)),r.add(f,x,ht(t,m),"#d8dad6")};a([0,n+.02,-o.rl-.03],[0,n+.02,o.rl+.03],.036);for(let l of[-1,1]){r.add("tile",ft(.05,.1,.05),ht(t,O(0,n+.07,l*(o.rl+.03))),"#d8dad6");for(let c of[-1,1]){let f=null;for(let h=0;h<=5;h++){let d=h/5,p=[c*(e/2)*(1-d),n*(d*.66+.34*d*d)+o.lift*(1-d)**2+.03,l*(i/2+(o.rl-i/2)*d)];f&&a(f,p,.024),f=p}}}return r.add("wood",ft(e-.1,.035,i-.1),ht(t,O(0,-.012,0)),"#8a6a54"),o}function bd(r,t,e,i,n,s){let o=new ls;o.moveTo(-.13,0),o.lineTo(.09,0),o.quadraticCurveTo(.25,.2,.1,.4),o.quadraticCurveTo(-.02,.5,-.14,.41),o.quadraticCurveTo(-.15,.33,-.07,.33),o.quadraticCurveTo(.02,.3,-.01,.18),o.quadraticCurveTo(-.03,.08,-.13,.07),o.closePath();let a=new js(o,{depth:.11,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:8});a.translate(0,0,-.055),r.add("clay",a,ht(t,O(0,i,e,0,-Math.PI/2*n,0,s,s,s)),"#8d8a80")}function vx(r,t,e){let i=[],n=[],s=[],l=(u,f)=>{let h=u/12,d=f/28*Math.PI*2,p=2.6,x=Math.cos(d),m=Math.sin(d),g=1/Math.pow(Math.pow(Math.abs(x),p)+Math.pow(Math.abs(m),p),1/p),w=Math.pow(1-h,.62),b=t*.5-r*.4,M=x*g*r/2*w,E=m*g*(b*Math.min(1,.55+w*.6)*0+t/2*(.36+.64*w)*1)*(h>=1?.36/.36:1);return[M,e*(1-Math.pow(1-h,1.35))+0,E]};for(let u=0;u<12;u++)for(let f=0;f<28;f++){let h=l(u,f),d=l(u,f+1),p=l(u+1,f+1),x=l(u+1,f),m=f/28*(r+t)*1.6,g=(f+1)/28*(r+t)*1.6,w=u/12*.9,b=(u+1)/12*.9;for(let[M,E,_]of[[h,m,w],[p,g,b],[d,g,w],[h,m,w],[x,m,b],[p,g,b]]){i.push(...M),n.push(E,_);let v=.62+.5*_;s.push(v,v,v)}}for(let u=0;u<28;u++){let f=l(0,u),h=l(0,u+1),d=-.055;[[f,0],[h,0],[h,d],[f,0],[h,d],[f,d]].forEach(([x,m],g)=>{i.push(x[0]*(m?.95:1),x[1]+m,x[2]*(m?.95:1)),n.push(g%2*.3+u*.3,m?0:.1),s.push(.55,.55,.55)})}let c=new pe;return c.setAttribute("position",new Lt(i,3)),c.setAttribute("uv",new Lt(n,2)),c.setAttribute("color",new Lt(s,3)),c.computeVertexNormals(),c}function Jn(r,t,e,i,n,s,o){for(let[a,l,c]of[[s,e,O(0,i/2,n/2)],[s,e,O(0,i/2,-n/2,0,Math.PI)],[o,n,O(e/2,i/2,0,0,Math.PI/2)],[o,n,O(-e/2,i/2,0,0,-Math.PI/2)]])r.add(a,new Ue(l,i),ht(t,c))}function wo(r,t,e,i,n,s,o,a){let l=ht(O(t,e,i,0,n),O(0,0,0,0,0,0,s,s,s)),c=.92,u=.62,f=.44;r.add("stone",ft(c+.1,.1,u+.1,1.1,1.1),ht(l,O(0,0,0))),Jn(r,ht(l,O(0,.03,0)),c,f,u,"hf","hs");let h=ht(l,O(0,f+.05,0,0,Math.PI/2));if(o==="flat"){r.add("stone",ft(c+.06,.07,u+.06,1.2,1.2),ht(l,O(0,f+.05,0)),"#e8cfa4");for(let d of[-1,1])r.add("stone",ft(.05,.09,u+.06,1.2,1.2),ht(l,O(d*(c/2+.01),f+.12,0)),"#e8cfa4");for(let d of[-1,1])r.add("stone",ft(c+.06,.09,.05,1.2,1.2),ht(l,O(0,f+.12,d*(u/2+.01))),"#e8cfa4")}else o==="thatch"?r.add("thatch",vx(u+.4,c+.36,.36),h):Nn(r,h,u+.36,c+.34,.31,{ridge:(c+.34)/2*.74});if(r.add("wood",ft(.3,.03,.12),ht(l,O(0,.03,u/2+.1)),"#a08a74"),a()<.7)for(let d=0;d<3;d++)r.add("wood",ft(.1,.09,.1),ht(l,O(c/2+.1+d%2*.11,.05+(d>1?.09:0),-.1+d*.05,0,a())),"#c9a37a");if(a()<.6)for(let d=0;d<2;d++)r.add("clay",new wn(.05,10,8),ht(l,O(-c/2-.09,.05,.12+d*.11,0,0,0,1,1.15,1)))}var Sd={moat:{az:-.42,el:38,gate:2,B:[-17,-12.6,-8.4,-4.6,-1.25,7.2,11.2]},river:{az:-.18,el:40,gate:1,B:[-15,-10,-5.4,-1.4,7.4,12]},mount:{az:-.6,el:36,gate:0,B:[-14,-9.6,-6.2,-3.4,-1,7,9.4,12]},snow:{az:-.52,el:39,gate:1,B:[-13,-8,-3.2,7.6,11.6]},harbor:{az:-.3,el:42,gate:2,B:[-16,-11,-6.6,-1.8,7.6,11.6]},desert:{az:-.05,el:39,gate:3,B:[-15,-10.5,-6.2,-1.9,7.1,10.8]},plain:{az:-.7,el:37,gate:4,B:[-18,-12,-6.8,-1.6,7.6,12.6]}},gr=class extends Ln{get arch(){return Sd[this.o.mood==="snow"&&this.terr==="mount"?"snow":this.terr]||Sd.plain}constructor(t,e){if(e.pmood&&(e={...e,mood:e.pmood,season:e.pseason,seed:7}),super(t,e),this.R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.siege){let i=this.arch;this.elH=i.el,this.fire.clear(),this.fireN=0,this.glowK=0,this.fireSpots=this.fs14;for(let[n,s]of this.camp)this.fire.add(n,this.h(n,s)+.02,s,.16,0,.55);this.az=this.az0=this.arch.az,this.tgt.x=ni-.05}else this.elH=31,this.az=this.az0=-.36,this.tgt.x=ni,this.tgt.z=qe+.05;this.el=vs.degToRad(this.elH||38),this.resize(),e.plate&&this.setPlate(e.plate)}get terr(){return this.o.terr||"plain"}WHv(){return xi}riverX(t){return this.terr==="moat"?6.83:5.45+Math.sin(t*.55+.6)*.1}fordK(t){let e=0;for(let i of this.fords||[])e=Math.max(e,1-lt(.45,.95,Math.abs(t-i)));return e}wetAt(t,e){let i=0,n=this.terr;if(n==="moat"){let s=5.92+(Ye(t*1.3+3,e*1.3)-.5)*.34+Math.sin(e*.7)*.05;i=lt(0,.34,t-s)*(1-lt(7.95,8.05,t))}if(n==="river"){let s=Math.abs(t-this.riverX(e))+(Ye(t*2.2+3,e*2.2)-.5)*.22;i=1-lt(.62,1.02,s),i=Math.min(i,1-this.fordK(e)*.62)}if(n==="harbor"){let s=e-(4.86+Math.sin(t*.8)*.12+(t<4.4?(4.4-t)*.55:0))+(Ye(t*2,e*2)-.5)*.2;i=Math.max(i,lt(0,.7,s)*(t>7.9?1-lt(7.9,8,t):1))}return i}h(t,e){return this.h16(t,e)+(this.pit?this.crH(t,e):0)}h16(t,e){let i=super.h(t,e),n=this.terr;if(!this.o.siege&&this.H15){let s=0;for(let[a,l,c]of this.H15){let u=Math.hypot(t-a,(e-l)*1.08)+(Ye(t*1.1+a,e*1.1)-.5)*.42,f=(c>.5?.74:.44)*(1-lt(.32,c>.5?2.05:1.45,u));s=Math.max(s,f)+Math.min(s,f)*.25}i+=s;let o=Math.max(-2.2-t,t-13.8,-1.4-e,0);o>0&&(i+=lt(0,7,o)*(1.1*ai(t*.16+3,e*.16+5)+.25*ai(t*.6,e*.6)))}if(this.o.siege&&(i=_t(i,ql+i*.35,lt(8.75,9.55,t))),n==="river"||n==="harbor"||n==="moat"){let s=this.wetAt(t,e);i=_t(i*(1-lt(0,.5,s)*.8),-.4,s)}if(n==="mount"){i-=.5*(1-lt(2.6,7.3,t));for(let o of[ye(6,1),ye(6,6)]){let a=Math.hypot(t-o[0],(e-o[1])*1.05)+(Ye(t*2.6,e*2.6)-.5)*.18;i=Math.max(i,_t(i,.62+o[1]*0,1-lt(.55,1.12,a)))}let s=e<-.35?-.35-e:e>6.6?e-6.6:0;s>0&&(i+=lt(2.4,4.6,t)*(1-lt(7.3,7.9,t))*lt(0,1.1,s)*(1.1+Ye(t*1.2,e*1.2)*1.5)),t>13&&(i+=lt(13,19,t)*2.6*ai(t*.3,e*.3))}if(n==="desert"&&(t<-1||e<-1.2||e>7.4)){let s=Math.max(-1-t,-1.2-e,e-7.4);i+=lt(0,4,s)*(.55+.55*Math.sin(t*.7+e*.45+Math.sin(e*.4)*1.4))}return t>8.9||n!=="moat"||(i*=.6),i}deck(t,e){if(this.terr==="moat"){if(this.brK>.98&&Math.abs(e-ne)<.92&&t>5.62&&t<7.95)return .075;if(this.pont&&Math.abs(e-this.pont[1])<.4&&t>5.7&&t<8)return .05;if(this.rub&&Math.abs(e-this.rub[1])<.52&&t>5.7&&t<9.2)return this.rubY(t)}return this.terr==="harbor"&&Math.abs(e-ye(5,6)[1])<.44&&t>4.4&&t<7.85?.09:null}rubY(t){return .06+.62*lt(6.6,8.1,t)+.05*Math.sin(t*9)}ground0(t,e){let i=this.deck(t,e);return i??(this.o.siege&&t>Ie-Be/2-.02&&t<Ie+Be/2+.02?Math.abs(e-ne)<Dn+.12||this.terr==="harbor"&&Math.abs(e-ye(8,6)[1])<.4?Math.max(.03,this.h(t,e)):xi:this.h(t,e))}ground(){this.o.siege||(this.H15=this.hills.map(_=>[..._]),this.hills.length=0);let t=this.o,e=this.sea,i=this.wx.k,n=t.mood,s={...vd[n]||vd.plain};this.P=s;let o=n==="waste";this.wet=i==="rain"?1:i==="fog"?.5:i==="snow"||n==="snow"?.25:o?0:.34,this.terr==="river"&&(this.fords=[ye(6,1)[1],ne,ye(6,6)[1]]),this.brK=0,e==="\uAC00\uC744"&&n!=="snow"&&(s.grass=[1.45,1.02,.75],s.sun="#F8CC90"),e==="\uBD04"&&n!=="snow"&&(s.grass=[1.06,1.1,1.02]),e==="\uACA8\uC6B8"&&n!=="snow"&&!o&&(s.grass=[1.3,1.12,1.5],s.g*=.7);let a=new $(s.sun),l=i==="rain"||i==="fog"||i==="snow",c=this.S,u=this.sun,f=this.sd=new B(-.8,l?.62:.5,-.4).normalize();u.position.set(ni+f.x*20,f.y*20,qe+f.z*20),u.color.copy(a).lerp(new $("#dfe6ea"),l?.65:0),u.intensity=l?1.75:4.3;let h=u.shadow;h.mapSize.set(4096,4096),Object.assign(h.camera,{left:-14,right:14,top:11.5,bottom:-10.5,near:2,far:46}),h.bias=-4e-4,h.normalBias=.02,h.radius=2.2,this.R.shadowMap.type=Zi,c.children.filter(_=>_.isHemisphereLight).forEach(_=>{_.color.set(s.sky),_.groundColor.set(s.gnd),_.intensity=l?2.2:1.35});let d=new $(s.fog).lerp(new $("#8f9a9c"),l?.45:0);c.fog.color.copy(d),c.background=d.clone(),this.env.uFog.value.copy(d),this.env.uSh.value.set(-f.x/f.y*.74,0,-f.z/f.y*.74);let p=l?[.46,.5,.54]:[.56,.52,.46];this.env.uTint.value.set(...p);{let _=new Mn,v=new wn(10,32,16),y=new he({side:hi,uniforms:{a:{value:new $(s.sky)},b:{value:d},c:{value:new $(s.gnd)},s:{value:a},d:{value:f}},vertexShader:"varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 a,b,c,s,d; varying vec3 v; void main(){ vec3 n=normalize(v); vec3 k=n.y>0.?mix(b*1.15,a*.85,pow(n.y,.5)):mix(b*.8,c*.5,pow(-n.y,.4)); k+=s*pow(max(dot(n,d),0.),60.)*${l?"1.":"7."}+s*pow(max(dot(n,d),0.),6.)*${l?".12":".5"}; gl_FragColor=vec4(k,1.); }`});_.add(new Ht(v,y));let T=new or(this.R);this.envT=T.fromScene(_,.02).texture,c.environment=this.envT,c.environmentIntensity=l?.55:.42,T.dispose(),v.dispose(),y.dispose()}let x=_=>new Bi({vertexColors:!0,roughness:.9,metalness:0,..._}),m=this.wet,g=n==="snow",w=(_,v)=>(g&&(_.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vNw=normalize(mat3(modelMatrix)*objectNormal);`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.92),smoothstep(.35,.8,vNw.y)*${v});`)}),_),b=_=>{let v=_.onBeforeCompile;return _.onBeforeCompile=y=>{v&&v(y),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.)).xyz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; `+Oi.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")).replace("#include <map_fragment>",`#include <map_fragment>
 { float l=dot(diffuseColor.rgb,vec3(.33,.45,.22)); diffuseColor.rgb=mix(vec3(l)*vec3(1.05,1.02,.94),diffuseColor.rgb,.30)*1.05; vec2 q=vec2(vQ.z+vQ.x*.7,vQ.y); float st=nN(vec2(q.x*2.3,q.y*.5))*.6+nN(q*vec2(7.,1.6))*.4; diffuseColor.rgb*=.72+.46*st; float mo=smoothstep(.50,.78,nN(q*vec2(1.6,1.1)+4.)*.6+nN(q*6.)*.4+(.55-vQ.y)*.20); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.075,.022)*(.7+nN(q*30.)*.8),mo*${o||g?".1":".62"}); diffuseColor.rgb*=smoothstep(-.5,.5,vQ.y)*.35+.65; }`)},_.customProgramCacheKey=()=>"moss"+g+o,_},M=Ei("stone");this.K=new Ti;let E=o;this.mats={stone:w(x({map:M,bumpMap:M,bumpScale:3,roughness:.92-.3*m,color:E?"#e9c79a":"#cfd2cc"}),.85),tile:w(x({color:"#4b504e",roughness:.62-.22*m,metalness:.05,side:we}),.9),wood:w(x({map:ys(128,128,(_,v,y)=>{let T=He(3);_.fillStyle="#74614c",_.fillRect(0,0,v,y);for(let S=0;S<220;S++){let A=50+T()*90|0;_.fillStyle=`rgba(${A+18},${A+2},${A*.78|0},.30)`,_.fillRect(0,T()*y,v,1+T()*2)}},1),roughness:.86-.25*m}),.5),hf:x({map:Ei("house_f",!1),roughness:.95}),hs:x({map:Ei("house_s",!1),roughness:.95}),pav:x({map:Ei("pavil",!1),roughness:.75}),gate:x({map:Ei("gate",!1),roughness:.7}),thatch:w(x({map:Ei("thatch"),bumpMap:Ei("thatch"),bumpScale:2,roughness:1,color:"#e6dcc6"}),.9),cloth:x({roughness:1,side:we}),clay:x({color:"#6b4634",roughness:.5}),rock:w(x({map:Ei("dirt"),bumpMap:Ei("dirt"),bumpScale:3,color:E?"#c9a274":"#8f8d84",roughness:.95-.3*m}),.9)},this.mats.stone=b(this.mats.stone),this.terrain()}terrain(){let s=new Ue(52,40,400,300);s.rotateX(-Math.PI/2),s.translate(ni+1,0,qe-6);let o=s.attributes.position,a=new Float32Array(o.count*4),l=this.o,c=this.terr,u=this.P,f=Object.keys(l.cells).filter(x=>l.cells[x]==="f").map(x=>ye(...x.split(",").map(Number)));for(let x=0;x<o.count;x++){let m=o.getX(x),g=o.getZ(x),w=this.h(m,g);o.setY(x,w);let b=.14,M=Math.hypot(this.h(m+b,g)-w,this.h(m,g+b)-w)/b,E=ai(m*.55+20,g*.55,4),_=ai(m*1.9,g*1.9+8,3),v=lt(.66-u.g*.46,.8-u.g*.3,E*.8+_*.32),y=Math.abs(g-(qe+Math.sin(m*.42)*.55+(_-.5)*.5)),T=(1-lt(.1,.62,y))*.8;if(l.siege&&m>9.4){let L=1-lt(.3,.95,Math.abs(m-11.55-Math.sin(g*.5)*.5+(_-.5)*.7));T=Math.max(T,L)}for(let[L,D]of f){let N=Math.hypot(m-L,g-D);N<1&&(v=Math.max(v,(1-lt(.4,1,N))*.8))}v*=1-T*.85;let S=this.wetAt(m,g),A=lt(0,.25,S);v*=1-A;let C=lt(.75,1.5,M+(_-.5)*.5);c==="mount"&&(C=Math.max(C,lt(.25,.5,w-.1)*.9*(m<8?1:0)));let R=m<-.4?1-lt(.5,2.4,Math.abs(m+1.8)):0;v*=1-R*.55,l.siege&&m>8.6&&m<17&&(v*=.62);for(let[L,D]of this.pools){let N=Math.hypot(m-L,g-D);S=Math.max(S,(1-lt(.36,.82,N))*.9)}a.set([v,S,T,C],x*4)}s.setAttribute("aS",new me(a,4)),s.computeVertexNormals();let h=this.wet,d=new Bi({map:Ei("dirt"),roughness:1,metalness:0});d.onBeforeCompile=x=>{Object.assign(x.uniforms,{tG:{value:Ei("grass")},tR:{value:Ei("stone")},cD:{value:new B(...u.dirt)},cG:{value:new B(...u.grass)},uWet:{value:h}}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS; varying vec4 vS; varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=aS; vP=position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tR; uniform vec3 cD; uniform vec3 cG; uniform float uWet; varying vec4 vS; varying vec3 vP; float gWet; ${Oi.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")}`).replace("#include <map_fragment>",`vec2 q=vP.xz*.36; mat2 r=mat2(.8,.6,-.6,.8); vec3 d=texture2D(map,q).rgb, d2=texture2D(map,r*q*.31).rgb; d=d*(d2/vec3(.245,.153,.071)*.55+.45); d=mix(vec3(dot(d,vec3(.35,.5,.15))),d,.66)*cD*.92; vec3 gg=texture2D(tG,q*1.05).rgb, g2=texture2D(tG,r*q*.29).rgb; gg=gg*(g2/vec3(.109,.107,.026)*.5+.5)*cG; gg=mix(vec3(dot(gg,vec3(.33))),gg,.74)*vec3(1.02,.98,1.0);
    float lum=dot(gg,vec3(.33)); float nz=wvN(vP.xz*1.7)*.6+wvN(vP.xz*5.3)*.4; float ga=smoothstep(.36,.64,vS.x+(nz-.5)*.75+(lum-.09)*1.6); vec3 k=mix(d,gg,ga); k*=mix(1.,1.16,vS.z*(1.-ga)); vec3 rk=mix(vec3(dot(d,vec3(.4))),d,.35)*1.15; k=mix(k,rk,vS.w*smoothstep(.3,.6,nz+vS.w*.4));
    float pud=smoothstep(.62,.70,wvN(vP.xz*.83+11.)*.75+wvN(vP.xz*2.9)*.25+(uWet-.6)*.11+vS.z*.045-vS.w)*(1.-ga)*step(.2,uWet); float damp=clamp(uWet*.55*(1.-ga*.5)+smoothstep(.02,.35,vS.y)*.9,0.,1.); gWet=max(damp*.62,pud*.97); k*=mix(1.,.52,max(damp*.8,pud)); diffuseColor.rgb=k;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.97,.06,smoothstep(.55,.97,gWet)); roughnessFactor=min(roughnessFactor,1.-gWet*.45);").replace("#include <normal_fragment_maps>","{ float e=.02; float a=nN(vP.xz*26.)+nN(vP.xz*61.)*.5; float bx=nN((vP.xz+vec2(e,0.))*26.)+nN((vP.xz+vec2(e,0.))*61.)*.5-a, bz=nN((vP.xz+vec2(0.,e))*26.)+nN((vP.xz+vec2(0.,e))*61.)*.5-a; vec3 nw=vec3(-bx,0.,-bz)*.55*(1.-smoothstep(.6,.95,gWet)); normal=normalize(normal+(viewMatrix*vec4(nw,0.)).xyz); }")};let p=this.terM=new Ht(s,d);p.receiveShadow=!0,this.S.add(p)}water(){let t=this.terr,e=[];if(t==="river"||t==="moat"){let l=new Ue(t==="moat"?2.5:3,44,1,1);l.rotateX(-Math.PI/2),l.translate(t==="moat"?6.85:5.45,0,-5),e.push([l,-.13])}if(t==="harbor"){let l=new Ue(46,16,1,1);l.rotateX(-Math.PI/2),l.translate(6,0,12),e.push([l,-.1])}for(let[l,c]of this.pools){let u=new Ue(1.7,1.7);u.rotateX(-Math.PI/2),u.translate(l,0,c),e.push([u,-.045])}if(!e.length)return;let i=this.sea==="\uACA8\uC6B8"||this.o.mood==="snow",n=t==="river"||t==="moat"?1:0,s=new Bi({color:i?"#b9cdd6":t==="marsh"?"#39412c":"#2f4642",roughness:i?.28:.09,metalness:0,transparent:!0,opacity:i?.94:.84}),o=this.env.uTime,a=this.wx.k==="rain"?1:0;s.onBeforeCompile=l=>{l.uniforms.uTime=o,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vP; ${Oi.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")}`).replace("#include <normal_fragment_maps>",`{ vec2 q=vP.xz; vec2 f=vec2(${t==="moat"?"uTime*.03,-uTime*.10":n?"uTime*.05,-uTime*.55":"uTime*.12,uTime*.10"}); float e=.03; vec2 a=q*vec2(3.4,${n?"1.7":"3.4"})+f*2., b=q*8.5+f*4.; float h0=nN(a)+nN(b)*.4${a?"+nN(q*24.+uTime*7.)*.35":""}; float h1=nN(a+vec2(e*3.4,0.))+nN(b+vec2(e*8.5,0.))*.4${a?"+nN((q+vec2(e,0.))*24.+uTime*7.)*.35":""}; float h2=nN(a+vec2(0.,e*3.))+nN(b+vec2(0.,e*8.5))*.4${a?"+nN((q+vec2(0.,e))*24.+uTime*7.)*.35":""}; vec3 n=vec3(h0-h1,0.,h0-h2)*${i?".25":"1.35"}; normal=normalize(normal+(viewMatrix*vec4(n,0.)).xyz); }`).replace("#include <color_fragment>",`#include <color_fragment>
 { vec2 q=vP.xz; float fo=nN(q*vec2(5.,${n?"1.6":"5."})+vec2(0.,-uTime*${n?"1.5":".2"})); diffuseColor.rgb+=vec3(.22,.25,.24)*smoothstep(.86,.99,fo)*${i?"0.":t==="river"?".8":".12"}; ${i?"float ck=smoothstep(.03,.0,abs(nN(q*4.)-.5)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.93,.97),ck*.5);":""} }`)};for(let[l,c]of e){let u=new Ht(l,s);u.position.y=c,u.renderOrder=1,u.receiveShadow=!0,this.S.add(u)}}flora(){let t=this.rnd,e=this.o,i=e.mood,n=i==="snow",s=this.terr,o=this.sea,a=i==="waste",l=n?"pineS":"pine",c=n?"winter":o==="\uBD04"?"spring":o==="\uAC00\uC744"?"autumn":o==="\uACA8\uC6B8"?"winter":"green",u=[],f=this.wx.k==="rain"?.8:.98;this.cellTrees={};let h=(T,S,A,C)=>!e.siege&&T>-3.6&&T<16&&S>-2.6&&S<10||u.push([T,this.h(T,S)-.02,S,C?l:c,t()*3|0,A*(C?.185:.172),f*(.86+t()*.24),t()<.5]);for(let T in e.cells)if(e.cells[T]==="f"){let[S,A]=ye(...T.split(",").map(Number));if(e.siege)for(let C=0;C<3;C++){let R=C*2.1+t();h(S+Math.cos(R)*.27,A+Math.sin(R)*.25,.52+t()*.18,t()<.35)}else for(let C=0;C<5;C++){let R=Math.PI*(1.02+C*.24)+(t()-.5)*.12;h(S+Math.cos(R)*.46,A+Math.sin(R)*.44,.62+t()*.24,t()<.4)}}let d=a?60:i==="forest"?620:i==="hill"||s==="mount"?430:360;for(let T=0,S=0;T<d&&S<6e3;S++){let A=ni+(t()-.5)*42,C=qe+(t()-.66)*32;Math.hypot(Math.max(-3.4-A,0,A-12.4),Math.max(-1-C,0,C-7.3))<.1||C>8.6&&t()<.75||e.siege&&A>7.4&&A<9.8||e.siege&&A>9.8&&A<21&&t()<.72||A>-5.4&&A<5.4&&C>-7.4&&C<0&&t()<.88||A<-.8&&A>-4.8&&C>-.8&&C<7.4||this.wetAt(A,C)>.1||ai(A*.33+3,C*.33)<.45&&t()<.86||(h(A,C,.62+t()*.38,t()<(i==="hill"||s==="mount"?.75:.3)),T++)}let p={el:this.el,uRt:this.env.uR,uTime:this.env.uTime,uFog:this.env.uFog,uFr:this.env.uFr,uPos:this.uPos},x=this.wx.k!=="clear"&&this.wx.k!=="wind",m=n?[.98,1.02,1.08]:x?[.8,.86,.86]:[1.04,.98,.84];this.S.add(dn(u,{...p,uTint:{value:new B(...m)},map:Di("art/n_trees.webp"),sun:this.sd,sway:.012*(this.wx.k==="wind"?3:1)}));let g=[],w=[],b=a?160:n?700:3e3;for(let T=0;T<b*7&&w.length<b;T++){let S=ni+(t()-.45)*27,A=qe+(t()-.55)*19;ai(S*.55+20,A*.55,4)<.52-this.P.g*.22+t()*.16||Math.abs(A-qe-Math.sin(S*.42)*.55)<.5&&t()<.8||e.siege&&S>7.6&&S<8.95||this.deck(S,A)!=null||this.wetAt(S,A)>.12||w.push([S,this.h(S,A)-.012,A,"grass",t()<.85?t()<.5?0:1:2,.06+t()*.08,.42+t()*.3,t()<.5])}if(s==="river"||s==="marsh"||s==="harbor"||s==="moat")for(let T=0;T<900;T++){let S,A;if(s==="moat"){if(A=-16+t()*27,S=5.98+t()*.3-t()*t()*.5,Math.abs(A-ne)<1)continue}else if(s==="river"){if(A=-9+t()*20,S=this.riverX(A)+(t()<.5?-1:1)*(.84+t()*.2),this.fordK(A)>.3)continue}else{let R=this.pools[t()*this.pools.length|0];if(!R||T>420)break;let L=t()*6.3;S=R[0]+Math.cos(L)*(.5+t()*.14),A=R[1]+Math.sin(L)*(.5+t()*.14)}let C=t()<.45;w.push([S,Math.max(-.12,this.h(S,A))-.02,A,"grass",C?3:t()<.5?0:1,(C?.15:.1)+t()*.12,.42+t()*.34,t()<.5])}if(s==="moat"||s==="river")for(let T=0;T<46;T++){let S=-15+t()*26;if(Math.abs(S-ne)<1.3||this.fordK(S)>.1)continue;let A=(s==="moat"?5.62:this.riverX(S)-1.15)-t()*.35;S>-.4&&S<6.6&&t()<.7||g.push([A,this.h(A,S)-.03,S,"green",t()*3|0,(.24+t()*.22)*.1152,f*(.8+t()*.2),t()<.5])}if(e.siege&&!a)for(let T=0;T<260;T++){let S=-6+t()*17;Math.abs(S-ne)<Dn+.3||w.push([Ie-Be/2-.06-t()*.08,s==="moat"?-.14:0,S,"grass",t()*3|0,.12+t()*.16,.44+t()*.25,t()<.5])}let M=n?[1.5,1.35,1.9]:o==="\uAC00\uC744"?[1.5,1.06,.75]:o==="\uACA8\uC6B8"?[1.45,1.2,1.05]:a?[1.5,1.2,.8]:[.74,.74,.5];this.S.add(dn(w,{...p,map:Di("art/n_grassclump.webp"),uTint:{value:new B(...M).multiplyScalar(f*.92)},sway:.09})),g.length&&this.S.add(dn(g,{...p,uTint:{value:new B(...m)},map:Di("art/n_trees.webp"),sun:this.sd,sway:.02}));let E=T=>{let S=new Yi(1,2),A=S.attributes.position;for(let R=0;R<A.count;R++){let L=A.getX(R),D=A.getY(R),N=A.getZ(R),F=.72+.5*Ye(L*1.5+T,N*1.5+D*1.7)+.12*Ye(L*5+T,N*5+D*4);A.setXYZ(R,L*F,D*F*.72,N*F)}S.computeVertexNormals();let C=S.attributes.uv;for(let R=0;R<C.count;R++)C.setXY(R,A.getX(R)*.5+A.getZ(R)*.3,A.getY(R)*.6+A.getZ(R)*.3);return S},_=[E(3),E(9),E(17)];this.rocks=_;let v=this.K,y=(T,S,A,C)=>v.add("rock",_[t()*3|0],O(T,this.h(T,S)+A*.12,S,0,t()*6,0,A,A*(C||1),A*(.8+t()*.4)));for(let T=0;T<110;T++){let S=ni+(t()-.5)*26,A=qe+(t()-.6)*18,C=S>-.6&&S<12&&A>-.6&&A<6.6;this.deck(S,A)!=null||this.wetAt(S,A)>.1||e.siege&&S>5.5&&S<9.4&&s==="moat"||e.siege&&S>7.4&&S<9||y(S,A,C?.02+t()*.03:.03+t()*t()*.24)}if(s==="river")for(let T of this.fords)for(let S=0;S<13;S++)y(4.7+S*.125+(t()-.5)*.12,T+(t()-.5)*.6,.05+t()*.05,.7);if(s==="mount")for(let T=0;T<120;T++){let S=4.6+t()*3,A=-1.6+t()*9.6,C=Math.min(...[ye(6,1),ye(6,6)].map(R=>Math.hypot(S-R[0],A-R[1])));C<.68||A>1.75&&A<4.4||C>1.25&&A>-.3&&A<6.5||y(S,A,.09+t()*.16,1.1+t()*.8)}}props(){let t=this.K,e=this.rnd,i=this.o,n=(g,w)=>this.h(g,w),o="#"+new $(i.color(i.aO??1)).clone().lerp(new $("#5a4636"),.25).getHexString(),a="#"+new $(i.color(i.dO)).lerp(new $("#5a4636"),.3).getHexString();this.camp=[],this.cf=[];let l=(g,w,b,M)=>{let E=n(g,w),_=O(g,E,w,0,e()*.8-.4,0,b,b,b),v=16,y=(T,S,A,C,R)=>{let L=[],D=[],N=[];for(let H=0;H<v*2;H++){let k=H/(v*2)*6.2832,q=(H+1)/(v*2)*6.2832,et=Z=>1+(Z%2?.035:-.015),at=(Z,ut,wt)=>[Math.cos(Z)*_t(T,S,wt)*et(ut),C+A*(wt-(R?Math.sin(wt*Math.PI)*.1:0)),Math.sin(Z)*_t(T,S,wt)*et(ut)],Ft=4;for(let Z=0;Z<Ft;Z++){let ut=at(k,H,Z/Ft),wt=at(q,H+1,Z/Ft),Pt=at(q,H+1,(Z+1)/Ft),ct=at(k,H,(Z+1)/Ft);for(let Me of[ut,Pt,wt,ut,ct,Pt])L.push(...Me);let Dt=H%2?.95:.8;for(let Me=0;Me<6;Me++)N.push(Dt,Dt,Dt)}}let F=new pe;return F.setAttribute("position",new Lt(L,3)),F.setAttribute("color",new Lt(N,3)),F.computeVertexNormals(),F};t.add("cloth",y(.4,.4,.22,0),_,"#c8b893"),t.add("cloth",y(.47,.03,.4,.2,1),_,"#dccfae"),t.add("cloth",y(.475,.455,.045,.185),_,M),t.add("cloth",y(.415,.405,.05,0),_,M),t.add("wood",Kt(.012,.015,.8),ht(_,O(0,.4,0))),t.add("cloth",new Ue(.18,.21),ht(_,O(0,.105,.412)),"#2a211a");for(let T=0;T<8;T++){let S=T*.785+.3;t.add("wood",Kt(.003,.003,.42,4),ht(_,O(Math.cos(S)*.53,.12,Math.sin(S)*.53,Math.sin(S)*-.9,0,Math.cos(S)*.9)),"#d8cbb0")}},c=(g,w,b)=>{let M=O(g,n(g,w),w,0,b,0,.72,.72,.72);t.add("wood",ft(.5,.02,.02),ht(M,O(0,.22,0)));for(let E of[-1,1])t.add("wood",Kt(.013,.016,.3),ht(M,O(E*.23,.13,0)));for(let E=0;E<6;E++)t.add("wood",Kt(.006,.007,.62,5),ht(M,O(-.2+E*.08,.3,.03,-.14,0,(e()-.5)*.08)),"#a5825c"),t.add("clay",new bi(.013,.06,5),ht(M,O(-.2+E*.08,.62,-.015,-.14)),"#b9bdbb")},u=(g,w,b)=>t.add("wood",ft(.13*b,.12*b,.13*b),O(g,n(g,w)+.055*b,w,0,e()*2),"#b8906a"),f=(g,w)=>t.add("wood",Kt(.05,.045,.13,12),O(g,n(g,w)+.06,w),"#8a674a"),h=(g,w,b,M)=>{let E=Math.ceil(Math.hypot(b-g,M-w)/.16),_=-Math.atan2(M-w,b-g);for(let v=0;v<=E;v++){let y=_t(g,b,v/E),T=_t(w,M,v/E);t.add("wood",Kt(.013,.017,.3+e()*.05,6),O(y,n(y,T)+.12,T,(e()-.5)*.1,0,(e()-.5)*.1),"#9a785a")}for(let v of[.1,.21])t.add("wood",ft(Math.hypot(b-g,M-w),.018,.018),O((g+b)/2,n((g+b)/2,(w+M)/2)+v,(w+M)/2,0,_),"#8d6c50")},d=(g,w,b)=>{let M=O(g,n(g,w)+.13,w,0,b);t.add("wood",Kt(.02,.02,.8,7),ht(M,O(0,0,0,0,0,Math.PI/2)),"#8a6a4e");for(let E=0;E<7;E++)for(let _ of[-1,1])t.add("wood",Kt(.004,.011,.42,6),ht(M,O(-.33+E*.11,0,0,_*.8)),"#a07c5a")},p=(g,w,b)=>{let M=O(g,n(g,w),w,0,b);for(let E of[-1,1]){t.add("wood",ft(.72,.04,.04),ht(M,O(0,.08,E*.115))),t.add("wood",ft(.04,.46,.04),ht(M,O(.12,.28,E*.115,0,0,.42))),t.add("wood",ft(.04,.46,.04),ht(M,O(-.06,.28,E*.115,0,0,-.42)));for(let _ of[-.28,.28])t.add("wood",Kt(.09,.09,.03,14),ht(M,O(_,.08,E*.21,Math.PI/2)))}t.add("wood",Kt(.018,.018,.42,8),ht(M,O(.03,.47,0,Math.PI/2))),t.add("wood",ft(.95,.03,.03),ht(M,O(-.16,.4,0,0,0,.42)),"#a5815f"),t.add("rock",this.rocks[1],ht(M,O(.27,.5,0,0,0,0,.09,.09,.09)))},x=i.siege;if([[-3.6,.2,.72],[-4.5,1.2,.75],[-3.7,3,.72],[-4.6,3.9,.78],[-3.5,5.7,.75],[-4.4,6.4,.72],[-5.3,2.4,.7],[-5.6,.2,.7],[-5.5,5.1,.72],[-6.4,3.6,.72],[-5.2,-2,.7],[-6.2,-3.2,.7],[-5,-4.4,.68],[-6.6,-.9,.7]].forEach(([g,w,b])=>{x&&this.wetAt(g,w)<.1&&l(g,w,b,o)}),x&&(this.cf.push([-2.9,2],[-3,4.6]),c(-2.5,2.7,1.3),c(-2.6,5.4,1.4)),x)for(let g=0;g<22;g++)(e()<.6?u:f)(-2.6-e()*2.6,-1+e()*7,.55+e()*.4);x&&this.engines(t),this.flags=[[-2.7,1.2],[-2.8,4]],!x&&this.terr==="plain"&&(((w,b,M,E)=>{for(let _=0;_<E/.11;_++)for(let v=0;v<M/.5;v++){let y=w+(v+.5)*.5-M/2,T=b+_*.11-E/2;t.add("cloth",ft(.48,.05,.05),O(y,n(y,T)+.02,T),this.sea==="\uAC00\uC744"?"#b8923c":this.sea==="\uACA8\uC6B8"?"#8d846c":"#5f7038")}})(3.6,-2.9,2.6,1.1),wo(t,1.2,n(1.2,-3.3),-3.3,.3,.95,"thatch",e),wo(t,5.7,n(5.7,-3.5),-3.5,-.25,.7,"thatch",e));for(let[g,w]of this.cf){let b=n(g,w);for(let M=0;M<5;M++)t.add("wood",Kt(.014,.018,.2,6),O(g+Math.cos(M*1.25)*.05,b+.05,w+Math.sin(M*1.25)*.05,Math.sin(M*1.25)*.9,0,-Math.cos(M*1.25)*.9),"#4a3626");for(let M=0;M<8;M++)t.add("rock",this.rocks[0],O(g+Math.cos(M*.785)*.13,b+.02,w+Math.sin(M*.785)*.13,0,M,0,.035,.03,.035));this.camp.push([g,w])}this.terr==="harbor"&&this.dock(),x&&this.spots(t,u,f,d),x||(this.K.build(this.mats,this.S),this.flagsUp(),this.crowdField())}spots(t,e,i,n){let s=this.terr,o=(a,l)=>this.h(a,l);if(s==="river"){wo(t,7.15,o(7.15,-.35),-.35,.1,.62,"thatch",()=>.9),wo(t,7.2,o(7.2,-1.25),-1.25,-.1,.62,"tile",()=>.9);for(let a=0;a<9;a++)(a%2?e:i)(6.75+a%3*.115,.18+(a/3|0)*.13,.8)}if(s==="desert")for(let[a,l]of[[5,1],[6,6]]){let[c,u]=ye(a,l),f=u-.44,h=o(c,f),d=14;for(let p=0;p<3;p++)for(let x=0;x<d;x++){let m=(x+p*.5)/d*6.283;t.add("stone",ft(.105,.07,.08,.9,.9),O(c+Math.cos(m)*.23,h+.03+p*.07,f+Math.sin(m)*.23,0,-m+Math.PI/2))}t.add("clay",Kt(.19,.19,.02,16),O(c,h+.12,f),"#1c2c30");for(let p of[-1,1])t.add("wood",Kt(.018,.02,.52,6),O(c+p*.24,h+.26,f));t.add("wood",Kt(.02,.02,.56,8),O(c,h+.46,f,0,0,Math.PI/2)),t.add("wood",Kt(.045,.036,.08,10),O(c+.06,h+.3,f))}if(s==="plain")for(let[a,l]of[[7,1],[7,4],[7,6]]){let[c,u]=ye(a,l);n(c-.52,u-.34,1.2),n(c-.52,u+.34,1.9)}}engines(t){let e=(s,o)=>this.h(s,o),i="wood",n=(s,o,a,l)=>{let c=O(s,e(s,o),o,0,a,0,l,l,l),u=2.3;for(let f of[-1,1])for(let h of[-1,1])t.add(i,Kt(.035,.045,u,6),ht(c,O(f*.34,u/2+.12,h*.34,h*.055*-1,0,f*.055)),"#a07a58");for(let f=0;f<4;f++){let h=.24+f*.56,d=.8-f*.075;t.add(i,ft(d+.06,.05,d+.06),ht(c,O(0,h,0)),"#9a7554");for(let p of[-1,1])t.add(i,ft(.04,.4,d-.04),ht(c,O(p*(d/2-.02),h+.24,0)),"#7e5d42"),t.add(i,ft(d-.04,.4,.04),ht(c,O(0,h+.24,p*(d/2-.02))),"#74553c"),t.add(i,ft(d*1.12,.035,.02),ht(c,O(0,h+.26,p*(d/2+.02),0,0,.5*p)),"#b08a66"),t.add(i,ft(.02,.035,d*1.12),ht(c,O(p*(d/2+.02),h+.26,0,.5*p)),"#b08a66")}t.add("cloth",ft(.92,.03,.92),ht(c,O(0,u+.42,0)),"#6d5a40"),t.add(i,ft(.74,.05,.74),ht(c,O(0,u+.14,0)),"#9a7554");for(let f of[-1,1])for(let h of[-1,1])t.add(i,Kt(.02,.02,.3,5),ht(c,O(f*.32,u+.28,h*.32)),"#80604a");for(let f of[-.3,0,.3])for(let h of[-1,1])t.add(i,Kt(.13,.13,.06,16),ht(c,O(f,.12,h*.42,Math.PI/2)),"#6d4f38");t.add(i,ft(.5,.03,.5),ht(c,O(.52,u-.16,0,0,0,-.9)),"#8d6b4e")};n(-1.55,-1.7,.12,.8),n(1.1,-3.3,.18,.8),this.arms=[],this.treb(-.35,1.15,.05,.86),this.treb(-.45,4.65,-.05,.86),this.terr==="moat"&&(this.foeT=this.treb(12.9,2.7,Math.PI-.08,.74,1))}treb(t,e,i,n,s){let o="wood",a=this.h(t,e),l=new Ne,c=new Ti;for(let g of[-1,1])c.add(o,ft(1.5,.06,.07),O(0,.1,g*.26),"#d8bd9a"),c.add(o,ft(.06,1.02,.06),O(.21,.56,g*.24,0,0,.4),"#e0c7a4"),c.add(o,ft(.06,1.02,.06),O(-.21,.56,g*.24,0,0,-.4),"#e0c7a4"),c.add(o,ft(.6,.045,.04),O(0,.45,g*.26),"#c0a484");for(let g of[-.62,0,.62])c.add(o,ft(.06,.06,.62),O(g,.1,0),"#c0a484");c.add(o,Kt(.03,.03,.62,8),O(0,1,0,Math.PI/2),"#8a6a4e");for(let g=0;g<8;g++)c.add("rock",this.rocks[g%3],O(-.98+g%3*.16,.07+(g>5?.11:0),.46+(g>>1)%3*.12,0,g,0,.085,.08,.085));c.build(this.mats,l);let u=new Ne;{let g=new Ti;g.add(o,Kt(.07,.07,.42,14),O(0,0,0,Math.PI/2),"#a5815f"),g.add(o,Kt(.026,.026,.8,10),O(0,0,0,Math.PI/2),"#8a6a4e");for(let w of[-1,1])for(let b=0;b<4;b++)g.add(o,Kt(.011,.011,.34,6),O(0,0,w*.36,0,0,b*Math.PI/4),"#8a6a4e");g.build(this.mats,u),u.position.set(-.55,.22,0),l.add(u)}let f=new Ne,h=new Ti;h.add(o,Kt(.028,.05,1.75,8),O(-.42,0,0,0,0,Math.PI/2),"#e8d0ae"),h.add(o,ft(.3,.34,.34),O(.46,-.26,0),"#a5866a"),h.add("clay",ft(.31,.04,.35),O(.46,-.2,0),"#565858"),h.add("clay",ft(.31,.04,.35),O(.46,-.34,0),"#565858"),h.add("cloth",ft(.18,.03,.14),O(-1.28,-.05,0),"#4a3a28"),h.build(this.mats,f);let d=this.o.crew?this.boulder():new Ht(this.rocks[0],this.mats.rock.clone());this.o.crew||(d.material.vertexColors=!1),d.position.set(-1.28,.07,0),d.visible=!1,d.castShadow=!0,f.add(d),f.position.set(0,1,0),f.rotation.z=-1.15,l.add(f),l.position.set(t,a,e),l.rotation.y=i,l.scale.setScalar(n),this.S.add(l);let p=new Ht(new Fe(.011,.011,1,5),new Bi({color:"#8a6f48",roughness:1}));p.visible=!1,l.add(p);let x=new Ht(d.geometry,d.material);x.visible=!1,x.castShadow=!0,l.add(x);let m={G:l,g:f,b:d,dr:u,rp:p,cs:x,x:t,y:a,z:e,a:i,s:n,foe:s,l:0,t:null};return s||this.arms.push(m),(this.trebs=this.trebs||[]).push(m),m}setLoad(t,e){for(let i of this.trebs||[])if(!!i.foe==!!e&&i.l!==t){let n=i.g.rotation.z,s=[-1.15,-.18,.6,.66][t],o=this.now,a=t>i.l?2200:400;i.l=t;let l=i.t={};t<2&&(i.b.visible=!1),this.tweens.push(c=>{if(i.t!==l)return!1;let u=se((c-o)/a,0,1),f=Math.floor(u*6)/6,h=_t(f,u,.35);return i.g.rotation.z=_t(n,s,h),u<1&&Math.random()<.1&&this.puff(i.x-.4*Math.cos(i.a),i.z,1,"#a5977c",.5),u>=1&&t>=2&&(i.b.visible=!0,i.b.scale.setScalar(t>=3?.185:.125),this.puff(i.x-1*Math.cos(i.a)*i.s,i.z,4,"#a5977c",.6)),u<1}),i.pull=[o,o+a]}}loader(t,e,i,n){for(let s of this.arms||[]){let o=e*.58;if(!n){s.cy=null,s.lo=null,s.rp.visible=!1,s.cs.visible=!1;continue}s.t={},s.l=2;let a=se(t/o,0,1),l=_t(a,lt(0,1,a),.45),c=_t(-1.15,.62,l);s.g.rotation.z=c+(a>=1?.012*Math.exp(-(t-o)*5)*Math.sin((t-o)*26):0);let u=4;s.dr.rotation.z=l*u*Math.PI+Math.PI/8;let f=Math.floor(l*u*4);s.ck!==f&&(s.ck=f,a<1&&f&&s===this.arms[0]&&Ni("chain",.07)),s.lo=a<1?{c:l*u}:null;let h=-1.02*Math.cos(c),d=1-1.02*Math.sin(c),p=h+.55,x=d-.24,m=Math.hypot(p,x);s.rp.visible=!0,s.rp.scale.set(1,m,1),s.rp.position.set(-.55+p/2,.24+x/2,0),s.rp.rotation.z=Math.atan2(-p,x);let g=(t-o)/(e-o),w=(t-e)/(i-e),b=g>=1,M=b?w:g;if(s.b.visible=g>=.86,s.b.scale.setScalar(_t(.125,.185,lt(.84,.92,w))),M>0&&M<1){let E=-1.28*Math.cos(c)-.07*Math.sin(c),_=1-1.28*Math.sin(c)+.07*Math.cos(c),v=[-.86,.1,.6],y=[-.9,.28,.6],T=[E+.02,.28,.1],S=[E,_+.02,0],A=(R,L,D)=>R.map((N,F)=>_t(N,L[F],D)),C=M<.24?A(v,y,lt(.1,.24,M)):M<.7?A(y,T,lt(-.04,1.04,(M-.24)/.46)):A(T,S,lt(.7,.82,M));M>=.7&&M<.84&&(C[1]+=.05*Math.sin((M-.7)/.14*Math.PI)),s.cs.visible=M<.9,s.cs.position.set(...C),s.cs.scale.setScalar(b?.15:.125),s.cy={u:M,S:C,C:T,dt:b?i-e:e-o}}else s.cy=null,s.cs.visible=!1}}crewMan(t,e){let i=t.R,n=t.i,s=t[0],o=t[4],a=e*.001+t[6],l,c,u=76,f=1,h=i.cy,d=(b,M)=>(Math.floor(b*M)%M+M)%M,p=1.24*Uh/i.s;if(n<4){let b=n%2?1:-1,M=n<2?-1:1;l=-.55+b*.1152,c=M*.36,f=-b;let E=i.lo?i.lo.c+(M>0?.5:0):i.hc||0;i.lo&&(i.hc=0);let _=i.lo?d(E,24):0;u=i.lo?b<0?_:23-_:76+(Math.sin(a*1.1)>0?1:0),i.lo||(l+=b*.05)}else if(n<6){let b=n===4?-1:1,M=n===4?-1.24:-.58,E=n===4?.7:.86;if(h){let{u:_,S:v}=h,y=v[0]+b*.18,T=v[2]+(b>0?.07:.03),S=-.86+b*.18,A=.6+(b>0?.07:.03),C=h.C[0]+b*.18,R=h.C[2]+(b>0?.07:.03);f=-b;let L=(D,N,F,H)=>Math.hypot(F-D,H-N);if(_<.08){let D=lt(0,.08,_);l=_t(M,S,D),c=_t(E,A,D),u=60+d(D*L(M,E,S,A)/p+.1,16)}else if(_<.24){l=y,c=T;let D=lt(.1,.24,_);u=_<.1?40+Math.round(11*(1-lt(.08,.1,_))):40+Math.min(11,Math.round(D*11))}else if(_<.7){l=y,c=T;let D=L(S,A,y,T)/p*1.15;u=24+d(b>0?D:1-D,16)}else if(_<.84)l=C,c=R,u=52+Math.min(7,Math.floor((_-.7)/.14*8));else{let D=lt(.84,1,_),N=L(C,R,M,E)/p;l=_t(C,M,D),c=_t(R,E,D),f=M>C?1:-1,D>.97&&(f=-b),u=D>=.99?76:60+d(D*N+.1,16)}}else l=M,c=E,f=-b,u=76+(Math.sin(a*1.2)>0?1:0)}else l=n===6?-1.12:-.28,c=n===6?1.02:-.74,u=76+(Math.sin(a*1)>0?1:0);i.foe&&(f=-f);let x=Math.cos(i.a),m=Math.sin(i.a),g=i.x+(l*x+c*m)*i.s,w=i.z+(-l*m+c*x)*i.s;s.add(g,this.ground0(g,w)+.028,w,u,f,o,.97,0,1,0)}ladPos(t,e,i){let n=t.tt,s=t.tf,o=this.ladZ,a=this.now;e.li==null&&(t.men.filter(R=>R.alive).sort((R,L)=>L.b-R.b||R.a-L.a).forEach((R,L)=>R.li=L),e.li==null&&(e.li=0));let l=e.li%4,c=Math.floor(e.li/4),u=s?4:2.9,f=(s?1.7+c*.92:.35+c*.6)+e.d*.16,h=o+xd[l];ji=0,e.ov=null;let d=(R,L)=>(Math.floor(R*L)%L+L)%L,p=7.335,x=1.24*Uh;if(n<f){let R=i(Math.min(7,this.ladX||7),o),L=lt(f-.75,f-.05,n),D=R[0],N=R[2],F=Math.min(.3,Math.max(0,n-1.2)*.05);return R[0]=_t(Math.min(7.12,D+(s?F:F*2)),p,L),R[2]=_t(N,h,L),R[1]=this.ground0(R[0],R[2]),R[3]=1,e.ov={v:0,fr:L>0&&L<1?Math.floor(a*.0085+e.ph*4)%4:4,fl:1},R}let m=(n-f)/u,g=1.7;if(m<1){let R=g/(.956*Uh),L=m*R+e.ph%1,D=.012*Math.sin(L*12.566),N=.05+g*m;return e.ov={v:1,fr:d(L,24),fl:1},[p+.245*(N-.05)+.006*D,N+D*.35,h+.006*Math.sin(L*6.283),1]}let w=Math.floor(e.li/3),b=7.98+.21*(e.li%3),M=s?this.wFr(n):o-1.32,E=Math.min(o+.22,M+.12+.125*w)+.04*(e.li%3),_=n-f-u,v=.55,y=s?Math.max(11.2+c*.22,f+u+v+.55):f+u+v+.35,T=n-y;if(_<v){let R=_/v;return e.ov={v:1,fr:24+Math.min(7,Math.floor(R*8)),fl:1},[_t(p+.245*g,7.93,lt(0,1,R)),.05+g+(xi-.05-g)*R+.13*Math.sin(R*Math.PI),h,1]}if(T<0){let R=_-v,L=Math.hypot(b-7.93,E-h),D=lt(0,Math.max(.25,L/.62),R),N=s&&this.wf&&this.wf.n>0,F=w<3,H=a*95e-5+e.ph*1.7,k=H-Math.floor(H),q=N&&F?lt(.36,.52,k)*(1-lt(.66,.95,k)):0;return e.ov=D<1?{v:0,fr:Math.floor(a*.0085+e.ph*4)%4,fl:s&&N&&E<h?-1:1}:{v:1,fr:N&&F?32+d(k,16):48,fl:s&&N?-1:1,ln:N&&!F?.03*Math.sin(a*.003+e.ph):0},[_t(7.93,b,D),xi,_t(h,E,D)-.075*q,1]}if(T<.5)return e.ov={v:0,fr:Math.floor(a*.0085+e.ph*4)%4,fl:1},[_t(b,8.84,lt(0,.5,T)),xi,E,1];if(T<1.02){let R=(T-.5)/.52,L=this.ground0(9.28,E);return e.ov={v:1,fr:49,fl:1},[_t(8.84,9.28,R),_t(xi,L,R*R)+.14*Math.sin(R*Math.PI),E,1]}let S=i(),A=lt(1.02,1.02+Math.max(.5,Math.hypot(S[0]-9.28,S[2]-E)/.75),T);if(A>=1&&n>16.5)return S;let C=[_t(9.28,S[0],A),0,_t(E,S[2],A),S[3]];return C[1]=this.ground0(C[0],C[2]),e.ov={v:0,fr:A<1?Math.floor(a*.0085+e.ph*4)%4:4,fl:1},C}wFr(t){return this.ladZ-.1-1.22*lt(4.2,10.6,t)}wallFight(t){let e=this.wf||(this.wf={n:0,L:this.wm.filter(s=>s[3]>this.ladZ-1.75&&s[3]<this.ladZ+.45&&!s[9]).sort((s,o)=>o[3]-s[3])});e.T=t;let i=Math.max(1,e.L.length);e.L.forEach((s,o)=>{s.w=4.9+o/i*5.6});let n=0;for(let s of e.L)s[9]||(s.rk=n++);if(e.n=n,t>4&&n&&Math.random()<.14){let s=this.wFr(t)-.02;for(let o=0;o<4;o++)this.emit({x:8+Math.random()*.5,y:xi+.42,z:s,vx:(Math.random()-.5)*1.2,vy:.5+Math.random()*.8,vz:(Math.random()-.5)*1.2,g:3.2,c:new $("#ffd89a"),s:.02,gs:-.01,a:1,t0:this.now,T:300})}}wallMan(t,e){let i=this.wf.T,n=this.crV,s=lt(2.4,4.2,i),o=8+.24*(t.rk%2)+.06,a=Math.max(this.ladZ-1.9,this.wFr(i)-.13-.13*Math.floor(t.rk/2));t.lz=t.lz==null?t[3]:t.lz+(a-t.lz)*.1;let l=_t(t[1],o,s),c=_t(t[3],t.lz,s);if(i>=t.w){t[9]=1,this.dead.push({key:"v"+this.o.dO,x:l,y:xi,z:c,t0:this.now,dir:1,flip:1,size:Yl,foot:Yl*.0917,fr:50});return}let u=e*9e-4+t[6]*1.7,f=u-Math.floor(u),h=s>.8&&t.rk<4,d=h?lt(.36,.52,f)*(1-lt(.66,.95,f)):0;n.add(l,xi+.02,c+.065*d,h?32+Math.floor(f*16)%16:48,1,Yl,.95,0,1,h?0:.03*Math.sin(e*.003+t[6]))}sling(t,e,i,n,s,o,a){let l=o?[this.foeT].filter(Boolean):this.arms||[],c=this.now;l.forEach((u,f)=>{let h=f*150,d=u.t={},p=u.g.rotation.z,x=h+330,m=1050,g=u.b.clone();g.material=u.b.material,g.visible=!1;let w=(a?.185:.125)*u.s;g.scale.setScalar(w);let b=!1,M=!1,E=new B;u.l=0,this.tweens.push(_=>{let v=_-c-h,y=se(v/430,0,1);u.t===d&&(u.g.rotation.z=v<430?_t(p,-1.62,y*y*y*(y*(6*y-15)+10)):-1.15-.47*Math.exp(-(v-430)/500)*Math.cos((v-430)/170));let T=se((_-c-x)/m,0,1);if(_-c>x&&!b&&(b=!0,u.b.visible=!1,u.g.updateWorldMatrix(!0,!1),E.set(-1.28,.1,0).applyMatrix4(u.g.matrixWorld),this.S.add(g),g.visible=!0,this.puff(u.x-.9*Math.cos(u.a)*u.s,u.z,5,this.o.crew?"#6f5a3e":"#a5977c",this.o.crew?.6:1.1)),b&&!M){let S=f?Math.random()*0+.1:0;if(g.position.set(_t(E.x,e+S,T),_t(E.y,i,T)+7.2*T*(1-T),_t(E.z,n+(f?.22:0),T)),g.rotation.set(v*.008,v*.006,0),Math.random()<.6&&this.emit({x:g.position.x,y:g.position.y,z:g.position.z,vx:0,vy:0,vz:0,g:0,c:new $("#8d8674"),s:.1,gs:.22,a:.32,t0:this.now,T:460}),T>=1){M=!0;let A=e+S,C=n+(f?.22:0);this.land(g,A,i,C,a)||this.S.remove(g),f===0&&s&&s()}}return v<2600})}),l.length||s&&s()}crH(t,e){let i=0;for(let n of this.pit){let s=Math.hypot(t-n.x,e-n.z);s<n.r*1.9&&(i+=this.crK(n,t,e,s))}return i}crK(t,e,i,n){let s=Math.atan2(i-t.z,e-t.x),o=n/(t.r*(1+.1*Math.sin(s*3+t.s)+.07*Math.sin(s*5+t.s*2.3)+.04*Math.sin(s*11+t.s))),a=-t.d*(1-lt(.12,.98,o)),l=t.d*.42*Math.exp(-Math.pow((o-1.1)/.2,2))*(1+.35*Math.sin(s*7+t.s*1.7));return a+l}land(t,e,i,n,s){let o=this.h16(e,n),a=this.deck(e,n);if(i>o+.45||this.o.siege&&e>Ie-Be/2-.15&&e<Ie+Be/2+.15)return this.boom(e,i,n,s?44:24),this.cloud(Math.min(e,Ie-Be/2),i,n,s?40:30,{k:s?1.25:1,w:.3,h:.6,d:.6,sp:1.35,T:1400,up:.45}),this.cloud(Ie-.25,xi+.05,n,s?26:18,{k:s?1.2:.95,w:.5,h:.25,d:.6,sp:.35,T:2300,up:.8,t:160}),!1;if(a!=null)return this.boom(e,i,n,s?44:24),this.splinter(e,a+.05,n,24),!1;if(this.wetAt(e,n)>.3){this.stop(70),this.shake(6*.016,300),Ni("splash");for(let h=0;h<110;h++){let d=Math.random()*6.283,p=Math.random(),x=h%3,m=new $(["#c2d0cd","#93a9a6","#dbe5e2"][x]);this.emit({x:e+Math.cos(d)*.12,y:-.05,z:n+Math.sin(d)*.12,vx:Math.cos(d)*(.2+p*.9),vy:1.6+Math.random()*(x?2.2:3.2),vz:Math.sin(d)*(.2+p*.9),g:5.4,c:m,s:x?.12+Math.random()*.12:.03,gs:x?.32:.01,a:x?.36:.8,t0:this.now+Math.random()*50,T:750+Math.random()*450})}return!1}if((this.pit||[]).some(h=>Math.hypot(h.x-e,h.z-n)<h.r*.8))return this.boom(e,o+.05,n,s?52:30),this.burst(e,n,10,this.M.dirt,.9),t.position.set(e+.05,this.h(e,n)+t.scale.y*.4,n+.04),t.rotation.set(.4,1.9,.8),!0;let l={x:e,z:n,r:s?.4:.29,d:s?.17:.12,s:Math.random()*6.28};(this.pit=this.pit||[]).push(l),this.crDig(l),this.boom(e,o+.05,n,s?52:30);let c=new $(this.M.dirt).multiplyScalar(.62),u=new $(this.M.dirt).multiplyScalar(.9);for(let h=0;h<(s?90:55);h++){let d=Math.random()*6.283,p=.25+Math.random()*1.25;this.emit({x:e+Math.cos(d)*l.r*.5,y:o+.05,z:n+Math.sin(d)*l.r*.5,vx:Math.cos(d)*p,vy:1.5+Math.random()*(s?3.4:2.4),vz:Math.sin(d)*p,g:6.4,c:h%3?c:u,s:.035+Math.random()*.065,gs:0,a:1,t0:this.now,T:800+Math.random()*600})}this.burst(e,n,s?26:16,"#"+u.getHexString(),s?1.25:.95),t.position.set(e+.03,o-l.d*.72+t.scale.y*.42,n-.02),t.rotation.set(1.1,l.s,.6),t.castShadow=!0;let f=t.material;for(let h=0;h<(s?15:9);h++){let d=new Ht(t.geometry,f),p=Math.random()*6.283,x=l.r*(1+Math.random()*1.5),m=e+Math.cos(p)*x,g=n+Math.sin(p)*x;if(this.wetAt(m,g)>.2)continue;let w=t.scale.y*(.12+Math.random()*.24);d.scale.set(w,w*.8,w*1.1),d.position.set(m,this.h(m,g)+w*.3,g),d.rotation.set(p,p*2,p*3),d.castShadow=!0,this.S.add(d)}return this.rehex(),!0}crDig(t){let e=this.terM,i=t.r*2.6;if(e&&this.pl){let p=e.geometry.attributes.position;for(let x=0;x<p.count;x++){let m=Math.hypot(p.getX(x)-t.x,p.getZ(x)-t.z);m<t.r*1.75&&p.setY(x,p.getY(x)-(t.d*1.35+.05)*(1-lt(t.r*1.15,t.r*1.75,m)))}p.needsUpdate=!0}let n=56,s=new Float32Array((n+1)*(n+1)*3),o=[];for(let p=0;p<=n;p++)for(let x=0;x<=n;x++){let m=t.x+(x/n*2-1)*i,g=t.z+(p/n*2-1)*i,w=(p*(n+1)+x)*3;if(s[w]=m,s[w+1]=this.h(m,g)+.012,s[w+2]=g,x<n&&p<n){let b=p*(n+1)+x;o.push(b,b+n+1,b+1,b+1,b+n+1,b+n+2)}}let a=new pe;a.setAttribute("position",new me(s,3)),a.setIndex(o),a.computeVertexNormals();let l=this.env.uSh.value,c=new B(-l.x,.95,-l.z).normalize(),u=this.gp?this.gp.uniforms.uW.value:new B(1,1,1),f=this.pm0&&this.pm0.uniforms,h=new he({transparent:!0,depthWrite:!0,uniforms:{C:{value:new Ae(t.x,t.z,t.r,t.s)},L:{value:c},W:{value:u},D:{value:new $(this.M.dirt)},map:{value:this.plT||null},VP:{value:f?f.VP.value:new Jt},wet:{value:this.wx.k==="rain"?.78:1},sn:{value:this.hlS?1:0}},vertexShader:"varying vec3 p; varying vec3 nn; void main(){ p=position; nn=normal; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:`uniform vec4 C; uniform vec3 L; uniform vec3 W; uniform vec3 D; uniform sampler2D map; uniform mat4 VP; uniform float wet; uniform float sn; varying vec3 p; varying vec3 nn; ${Oi}
   void main(){ vec2 e=p.xz-C.xy; float r=length(e)/C.z, a=atan(e.y,e.x); float w=1.+.10*sin(a*3.+C.w)+.07*sin(a*5.+C.w*2.3)+.04*sin(a*11.+C.w); float q=r/w;
    float f1=n(p.xz*22.), f2=n(p.xz*58.+4.), f3=n(p.xz*9.+7.); vec3 N=normalize(nn+vec3(n(p.xz*30.+1.)-.5,0.,n(p.xz*30.+9.)-.5)*.75+vec3(n(p.xz*80.+3.)-.5,0.,n(p.xz*80.+5.)-.5)*.5);
    float li=max(dot(N,L),0.); vec4 v=VP*vec4(p,1.); vec3 base=texture2D(map,clamp(v.xy/v.w*.5+.5,vec2(.002),vec2(.998))).rgb; vec3 soil=mix(D*vec3(.62,.54,.46),D*vec3(.92,.84,.74),f1*.6+f2*.4)*wet; float in_=1.-smoothstep(.55,1.02,q); soil*=mix(1.,.62,in_); vec3 y=soil*(.34+1.25*li); y*=mix(1.,.72,1.-smoothstep(0.,.55,q));
    float ray=smoothstep(.42,.80,n(vec2(a*4.2+C.w*3.,r*.7))+.30*(f1-.5)); float al=1.-smoothstep(1.18,1.42,q+(f3-.5)*.5+(f1-.5)*.35); float ej=ray*(1.-smoothstep(1.2,2.45,r))*.72+smoothstep(.70,.80,f2+f1*.12)*(1.-smoothstep(1.3,2.4,r))*.75; al=max(al,clamp(ej,0.,.85)); if(al<.03) discard;
    float out_=smoothstep(1.0,1.5,q); y=mix(y,mix(y,base*.8,.25),out_); y=min(y,.94); vec3 A=2.51-2.43*y,B=.03-.59*y,E=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*E,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),al); }`}),d=new Ht(a,h);d.frustumCulled=!1,d.renderOrder=.6,this.S.add(d),(this.pitM=this.pitM||[]).push(d)}boom(t,e,i,n=26){this.stop(n>30?110:80),this.shake((n>30?9:6)*.016,350),Ni("stone",n>30?1:.7),this.dustRing(t,i,null,14);for(let s in this.units){let o=this.units[s],a=Math.hypot(o.x-t,o.z-i);if(!o.gone&&a<.7){let l=[(o.x-t)/(a||1)||1,(o.z-i)/(a||1)||0];this.hitAt(o,l,.25,420),o.hd=[l[0],l[1],.35],setTimeout(()=>{o.hd=null},900)}}for(let s=0;s<n;s++)this.emit({x:t+(Math.random()-.5)*.4,y:e+Math.random()*.2,z:i+(Math.random()-.5)*.4,vx:(Math.random()-.6)*2.6,vy:.8+Math.random()*2.6,vz:(Math.random()-.5)*2.4,g:6,c:new $(Math.random()<.5?"#6f695c":"#4d4840"),s:.04+Math.random()*.07,gs:0,a:1,t0:this.now,T:700+Math.random()*600});this.puff(t,i,14,"#877c66",1.7)}bridge(){let t=this.br=new Ne,e=new Ti,i=He(8),n=2.02,s=1.72;t.position.set(7.6,.02,ne);for(let a=0;a<19;a++)e.add("wood",ft(n/19-.008,.07,s+(i()-.5)*.03),O(-n*(a+.5)/19,0,(i()-.5)*.02),["#e0c7a4","#cdb18e","#b89d7e","#d6bc98"][a*7%4]);for(let a of[-.72,-.25,.25,.72])e.add("wood",ft(n,.09,.09),O(-n/2,-.07,a),"#6b4e38");for(let a of[.12,.7,1.32,1.92])e.add("clay",ft(.07,.085,s+.05),O(-a,.004,0),"#5a5c5c");for(let a of[-1,1]){e.add("wood",ft(n,.1,.07),O(-n/2,.07,a*(s/2-.02)),"#b0957a");for(let l=0;l<9;l++)e.add("wood",Kt(.022,.024,.17,6),O(-.12-l*.225,.1,a*(s/2-.02)),"#5f4632");e.add("clay",new Gn(.07,.018,6,14),O(-1.55,.13,a*(s/2-.02)),"#4c4f50")}e.build(this.mats,t),this.S.add(t);let o=new Gn(.036,.0125,5,8);o.scale(1.45,1,1),this.ch=new yi(o,new Bi({color:"#5d6162",roughness:.45,metalness:.6}),88),this.ch.castShadow=!0,this.ch.frustumCulled=!1,this.S.add(this.ch),this.setBr(0)}setBr(t){this.brK=t;let e=(1-t)*1.5;this.br.rotation.z=-e;let i=new Jt,n=new B(1,0,0),s=new Je,o=new Je,a=new B,l=new B(1,1,1),c=0;for(let u of[-1,1]){let f=ne+u*.84,h=new B(7.64,1.88,f),d=new B(7.6-Math.cos(e)*1.55+Math.sin(e)*-.13,.02+Math.sin(e)*1.55+Math.cos(e)*.13,f),p=this.cut?1:0,x=44,m=h.distanceTo(d),g=Math.min(x,Math.max(4,Math.round(m/.078)));for(let w=0;w<g;w++){let b=E=>{let _=h.clone().lerp(d,E);return _.y-=Math.sin(E*Math.PI)*(.05+.1*t),_},M=b((w+.5)/g);a.copy(b((w+1)/g)).sub(b(w/g)).normalize(),s.setFromUnitVectors(n,a),o.setFromAxisAngle(n,w%2?0:Math.PI/2),s.multiply(o),i.compose(M,s,l),this.ch.setMatrixAt(c++,i)}}this.ch.count=c,this.ch.instanceMatrix.needsUpdate=!0}dropBr(t){if(!this.br||this.brK>.98)return t&&t();let e=this.now,i=!1,n=!1;this.punch(6.5,ne,1.13,450,1250,700),this.tweens.push(s=>{let o=s-e;if(!n){n=!0,Ni("chain"),this.shake(2.4*.016,160);for(let l of[ne-.84,ne+.84])for(let c=0;c<4;c++)this.emit({x:7.55,y:1.75+Math.random()*.2,z:l,vx:-1.2*Math.random(),vy:Math.random()*1.4,vz:(Math.random()-.5)*1.6,g:6,c:new $("#ffd890"),s:.05,gs:0,a:1,t0:this.now,T:320})}let a;if(o<350)a=.05*lt(0,350,o)+Math.sin(o*.07)*.006;else if(o<1100){let l=(o-350)/750;a=.05+.95*Math.pow(l,2.7)}else{let l=o-1100;if(a=1-.026*Math.exp(-l/130)*Math.abs(Math.sin(l*.0135)),!i){i=!0,a=1,this.stop(90),this.shake(9.5*.016,500),Ni("bridge"),this.dustRing(5.65,ne,[-1,0],26);for(let c=0;c<12;c++)this.puff(5.5+Math.random()*.2,ne+(Math.random()-.5)*1.8,1,"#8a7a5a",1.5);for(let c=0;c<150;c++){let u=Math.random()<.5?-1:1,f=c%3,h=new $(["#c2d0cd","#93a9a6","#dbe5e2"][c%3]);f?this.emit({x:5.95+Math.random()*1.7,y:-.05,z:ne+u*(.86+Math.random()*.14),vx:(Math.random()-.5)*.4,vy:1.1+Math.random()*1.9,vz:u*(.25+Math.random()*.9),g:5.2,c:h,s:.09+Math.random()*.1,gs:.3,a:.34,t0:this.now+Math.random()*60,T:620+Math.random()*380}):this.emit({x:5.95+Math.random()*1.7,y:-.02,z:ne+u*(.84+Math.random()*.1),vx:(Math.random()-.5)*.8,vy:1.6+Math.random()*2.2,vz:u*(.5+Math.random()*1.3),g:6,c:h,s:.022+Math.random()*.03,gs:.01,a:.8,t0:this.now,T:700+Math.random()*350})}this.burst(5.55,ne,24,this.M.dirt,1.15);for(let c in this.units){let u=this.units[c];!u.gone&&Math.hypot(u.x-5.4,u.z-ne)<1.6&&this.hitAt(u,[-1,0],.1,200)}this.rehex()}if(l>620)return this.setBr(1),t&&t(),!1}return this.setBr(Math.min(1,a)),!0})}raiseBr(t){if(!this.br||this.brK<.02)return t&&t();let e=this.now;this.tweens.push(i=>{let n=se((i-e)/1500,0,1);return this.setBr(1-lt(0,1,n)),n>=1&&(this.rehex(),t&&t()),n<1})}rehex(){let t=this.hm;t&&(this.S.remove(t),t.geometry.dispose(),t.material.dispose(),this.hexes(),this._pm&&this.paint(this._pm))}paint(t){this._pm=t,super.paint(t)}hxY(t,e){return this.deck(t,e)??this.h(t,e)}chunks(){if(this.ck)return this.ck;let t=this.wb.z,e=He(33),i=[],n=3,s=8,o=6;for(let f=0;f<n;f++)for(let h=0;h<s;h++)for(let d=0;d<o;d++){let p=Be/n,x=(xi+.26)/s,m=.88/o,g=h%2*.5*m;i.push({p:[Ie-Be/2+(f+.5)*p,(h+.5)*x,t-.44+(d+.5)*m+(g-m*.25)*.6],s:[p*(.94+e()*.05),x*.95,m*(.93+e()*.05)],v:[0,0,0],r:[0,0,0],w:[0,0,0],i:f,j:h,k:d,on:!1,rest:!1,dl:0})}let a=ft(1,1,1,1,1);{let f=a.attributes.uv;for(let h=0;h<f.count;h++)f.setXY(h,f.getX(h)*.28,f.getY(h)*.2)}let l=this.mats.stone.clone();l.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 { float l=dot(diffuseColor.rgb,vec3(.33,.45,.22)); diffuseColor.rgb=mix(vec3(l)*vec3(1.16,1.0,.78),diffuseColor.rgb,.30)*.62; }`)},l.customProgramCacheKey=()=>"chunk",l.vertexColors=!1,l.bumpScale=1.2,l.color.set("#ffffff");let c=this.pl?this.ckPl(i):new yi(a,l,i.length);c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c.visible=!1,this.S.add(c);let u=new $;return i.forEach((f,h)=>c.setColorAt(h,u.setScalar(.62+e()*.5))),this.ck={L:i,M:c},this.ckDraw(),this.ck}ckPl(t){let e=new Gt(1,1,1,3,3,3),i=t.length,n=new Float32Array(i*3),s=new Float32Array(i*3);t.forEach((c,u)=>{n.set(c.p,u*3),s.set(c.s,u*3)}),e.setAttribute("iP",new oi(n,3)),e.setAttribute("iS",new oi(s,3));let o=this.pm0.uniforms,a=this.env.uSh.value,l=new he({uniforms:{map:o.map,VP:o.VP,W:o.W,st:{value:this.krT||this.mats.stone.map},L:{value:new B(-a.x,.95,-a.z).normalize()}},vertexShader:`attribute vec3 iP; attribute vec3 iS; uniform mat4 VP; varying vec4 q; varying vec3 vP; varying vec3 vO; varying float mv;
   float h3(vec3 p){ return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55); }
   void main(){ vec3 r=iP+position*iS; q=VP*vec4(r,1.); vec3 c=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; mv=smoothstep(.02,.22,length(c-iP)); vec3 p=position; float e=step(.49,abs(p.x))+step(.49,abs(p.y))+step(.49,abs(p.z)); p*=mix(1.,(e>2.5?${this.krT?".58":".66"}:e>1.5?${this.krT?".80":".84"}:1.02)+.30*(h3(floor(p*3.1+.5)+iP*7.)-.5),mv); vO=p*iS+iP; vec4 w=instanceMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D map; uniform sampler2D st; uniform vec3 W; uniform vec3 L; varying vec4 q; varying vec3 vP; varying vec3 vO; varying float mv; void main(){ vec3 y=texture2D(map,clamp(q.xy/q.w*.5+.5,vec2(.002),vec2(.998))).rgb; if(mv>.001){ vec3 N=normalize(cross(dFdx(vP),dFdy(vP))); float li=max(dot(N,L),0.); vec2 t=vO.xy*.9+vO.zz*vec2(.8,.3); vec3 s=texture2D(st,t).rgb; float l=dot(s,vec3(.33,.45,.22)); vec3 b0=texture2D(map,clamp(q.xy/q.w*.5+.5,vec2(.002),vec2(.998)),4.5).rgb; vec3 k=mix(vec3(.20,.145,.085),b0,.55)*(.40+1.5*l)*(.42+1.1*li); ${this.krT?"k=texture2D(st,vO.xy*.55+vO.zz*vec2(.5,.3)).rgb*(.55+.75*li);":""} y=mix(y,k,mv); } y=min(y,.95); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),1.); }`});return new yi(e,l,i)}ckDraw(){let{L:t,M:e}=this.ck,i=new Jt,n=new Je,s=new li,o=new B,a=new B;t.forEach((l,c)=>{s.set(...l.r),n.setFromEuler(s),o.set(...l.p),a.set(...l.s),l.hide&&a.setScalar(0),i.compose(o,n,a),e.setMatrixAt(c,i)}),e.instanceMatrix.needsUpdate=!0}ckRun(t,e){let{L:i}=this.ck,n=this.now,s=n,o=this.ckT={};this.tweens.push(a=>{let l=Math.min(.04,(a-s)/1e3);s=a;let c=a-n;for(let u of i){if(!u.on||u.rest||c<u.dl)continue;u.go||(u.go=1),u.v[1]-=9.5*l;for(let d=0;d<3;d++)u.p[d]+=u.v[d]*l,u.r[d]+=u.w[d]*l;let f=u.p[0],h=this.wallDown?f>5.7&&f<9.2?Math.max(this.rubY(f)-.1,-.1):this.h(f,u.p[2]):-.13;if(u.p[1]<h+u.s[1]*.4){if(!this.wallDown||f<6){if(!u.sp){u.sp=1;for(let d=0;d<5;d++)this.emit({x:f,y:-.05,z:u.p[2],vx:(Math.random()-.5)*.8,vy:.8+Math.random()*1.4,vz:(Math.random()-.5)*.8,g:5,c:new $("#c9d6d4"),s:.05+Math.random()*.05,gs:0,a:.8,t0:this.now,T:560})}u.p[1]<-.55&&(u.rest=!0,u.hide=!0);continue}u.p[1]=h+u.s[1]*.4,Math.abs(u.v[1])<.7?u.rest=!0:(u.v[1]*=-.22,u.v[0]*=.5,u.v[2]*=.5,u.w=u.w.map(d=>d*.4),Math.random()<.4&&this.puff(f,u.p[2],1,"#a59b86",.9))}}return this.ckDraw(),c>=t?(e&&e(),!1):!0})}crack(){if(!this.wb)return;let t=this.chunks(),e=this.wb.z;if(this.wallDown=!1,t.M.visible=!0,!this.crk){let o=ys(256,384,(l,c,u)=>{let f=He(12);l.clearRect(0,0,c,u);let h=(d,p,x,m,g)=>{let w=d,b=p;for(let M=0;M<m;M++){let E=w+Math.cos(x)*13,_=b+Math.sin(x)*13;l.strokeStyle=`rgba(24,18,12,${.72-.45*M/m})`,l.lineWidth=g*(1-M/m*.7),l.lineCap="round",l.beginPath(),l.moveTo(w,b),l.lineTo(E,_),l.stroke(),w=E,b=_,x+=(f()-.5)*1.1,f()<.2&&g>3&&h(w,b,x+(f()<.5?-1:1)*.9,m*.45|0,g*.6)}};for(let d=0;d<11;d++)h(c*.5+(f()-.5)*70,u*.42+(f()-.5)*130,d*.698+f()*.7,11+f()*13|0,1.6+f()*3)}),a=new Ht(new Ue(1,1.62),new ci({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));a.rotation.y=-Math.PI/2,a.position.set(Ie-Be/2-.02,.98,e),a.renderOrder=2,this.S.add(a),this.crk=a}let i=0;for(let o of t.L)o.hide=!0,o.i===0&&o.j>=4&&o.j<=7&&Math.abs(o.k-2.5)<2&&i<9&&(o.j*5+o.k*3)%3===0&&(i++,o.hide=!1,o.on=!0,o.p[0]-=.18,o.v=[-1.2-Math.random()*1.4,.6+Math.random()*1.3,(Math.random()-.5)*1.4],o.w=[Math.random()*8-4,Math.random()*8-4,Math.random()*8-4],o.s=o.s.map(a=>a*.72));this.puff(Ie-.7,e,16,"#877c66",1.4);let n=this.now,s=this.wb.g;this.tweens.push(o=>{let a=(o-n)/600;return s.position.z=a<1?Math.sin(a*46)*.02*(1-a):0,a<1}),this.ckRun(1700)}cloud(t,e,i,n,s={}){let o=s.k||1,a=s.sp||1;for(let l=0;l<n;l++){let c=Math.random()*6.283,u=Math.random(),f=.4+Math.random()*.34,h=new $((s.col||["#6e604a"])[0]).lerp(new $((s.col||[0,"#a3937a"])[1]),f);this.emit({x:t+(Math.random()-.5)*(s.w||.4)-.12,y:e+(Math.random()-.5)*(s.h||.4),z:i+(Math.random()-.5)*(s.d||.5),vx:(-.35-u*.75)*a+Math.cos(c)*.25,vy:(.12+Math.random()*.55)*a+(s.up||0)*(.55+Math.random()*.75),vz:Math.sin(c)*.62*a,g:-.05,c:h,s:(.34+Math.random()*.3)*o,gs:(.55+Math.random()*.55)*o,a:s.a||.86,t0:this.now+(s.t?Math.random()*s.t:0),T:(s.T||1500)*(.7+Math.random()*.6)})}}breach(t){if(!this.wb)return t&&t();let e=this.wb.z,i=Ie-Be/2,n=this.now;Ni("wall"),this.shake(10.5*.016,1100),this.punch(7.6,e,1.07,200,1700,700),this.cloud(i,.95,e,46,{k:1.05,w:.35,h:1.5,d:.9,sp:.8,T:1500,up:.35}),this.cloud(Ie-.1,xi+.1,e,44,{k:1.45,w:.8,h:.3,d:.95,sp:.35,T:3e3,up:.95,t:420});let s=!1;this.tweens.push(o=>{let a=o-n;return!s&&a>300&&(s=!0,this.breach2(t)),a<1250&&Math.random()<.75&&this.cloud(i+.1+Math.random()*.5,.3+Math.random()*1.2,e,2,{k:1.15,w:.6,h:.8,d:.95,sp:.55,T:1900,up:.5}),a<1500&&Math.random()<.6&&this.cloud(Ie-.1,1.5,e,2,{k:1.5,w:.9,h:.6,d:1,sp:.3,T:2900,up:.85}),a<1500})}breach2(t){let e=this.wb.z;this.ck&&this.S.remove(this.ck.M),this.ck=null;let i=this.chunks();this.wb.g.visible=!1,this.uBk&&(this.uBk.value=1),this.crk&&(this.crk.visible=!1),this.wallDown=!0,i.M.visible=!0;for(let s of i.L){s.on=!0;let o=s.j/8;s.dl=60+Math.abs(s.j-4)*70+s.i*90+Math.random()*120,s.v=[-(1+Math.random()*1.5)*(.35+o)-(s.i===0?.7:0),(s.j<5?.1:.5)*Math.random(),(Math.random()-.5)*.9],s.w=[Math.random()*6-3,Math.random()*4-2,Math.random()*7-1]}this.wbR.visible=!0,this.wbR.position.y=-.95;let n=this.now;this.tweens.push(s=>{let o=se((s-n-350)/1100,0,1);return this.wbR.position.y=-.95*(1-lt(0,1,o)),s-n<1500&&Math.random()<.55&&this.puff(Ie-.9+Math.random()*1.2-o*.8,e+(Math.random()-.5)*1.1,2,Math.random()<.5?"#8f836b":"#6f6653",2.3),o<1});for(let[s,o]of[[0,.9],[260,1.4],[620,.5]])setTimeout(()=>!this.dis&&this.dustRing(Ie-.6,e,[-1,0],10),s);this.ckRun(2100,()=>{this.rub=[Ie,e],this.rehex(),t&&t()})}pontoon(t,e){let i=new Ne,n=new Ti,s=He(4);for(let a=0;a<5;a++){let l=new wn(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2);n.add("wood",l,O(6.05+a*.4,.05,t,0,0,0,.15,.15,.52),"#6b4e38")}for(let a=0;a<21;a++)n.add("wood",ft(.098,.035,.62+(s()-.5)*.05),O(5.78+a*.103,.045,t+(s()-.5)*.02),["#b48c68","#9a7656"][a%2]);n.build(this.mats,i),this.S.add(i);let o=this.o.crew?this.now-900:this.now;this.pontOff&&this.pontOff(),this.tweens.push(a=>{let l=se((a-o)/800,0,1);return i.position.x=-1.9*(1-lt(0,1,l)),l>=1&&(this.pont=[6.8,t],this.rehex(),e&&e()),l<1})}ladders(t){if(this.lad)return;this.lad=1,this.ladZ=t;let e=new Ti,i=new Ne;for(let s of xd){for(let l of[-.052,.052])e.add("wood",Kt(.012,.014,2.08,6),O(7.6,.98,t+s+l,0,0,-.24),"#b48c68");for(let l=0;l<17;l++){let c=(l+.5)/17-.5;e.add("wood",Kt(.008,.008,.11,5),O(7.6+Math.sin(.24)*c*2.08,.98+Math.cos(.24)*c*2.08,t+s,Math.PI/2),"#8d6b4e")}}e.build(this.mats,i);let n=new Ne;n.position.x=7.36,i.position.x=-7.36,n.add(i),this.ladG=n,this.S.add(n)}dock(){let t=this.K,e=ye(5,6)[1],i=this.rnd;for(let s=0;s<32;s++)t.add("wood",ft(.1,.035,.88),O(4.42+s*.108,.07,e,0,(i()-.5)*.03),s%3?"#a88663":"#8d6e54");for(let s=0;s<8;s++)for(let o of[-.42,.42])t.add("wood",Kt(.03,.035,.62,8),O(4.5+s*.46,-.1,e+o),"#6b5240");let n=(s,o,a,l)=>{let c=O(s,-.08,o,0,a,0,l,l,l),u=[],f=10,h=(p,x)=>{let m=p/f*2-1,g=.24*(1-Math.pow(Math.abs(m),2.6)*.85),w=.2+.2*m*m*(m>0?1.1:.8),b=[[0,-.1],[.62,-.02],[1,w]][x];return[m*.95,b[1],g*b[0]]};for(let p of[1,-1])for(let x=0;x<f;x++)for(let m=0;m<2;m++){let g=_=>[_[0],_[1],_[2]*p],w=g(h(x,m)),b=g(h(x+1,m)),M=g(h(x+1,m+1)),E=g(h(x,m+1));for(let _ of[w,b,M,w,M,E])u.push(..._)}let d=new pe;d.setAttribute("position",new Lt(u,3)),d.computeVertexNormals(),t.add("cloth",d,c,"#5e4330"),t.add("wood",ft(1.5,.02,.36),ht(c,O(0,.12,0)),"#a98560"),t.add("wood",Kt(.018,.024,1.15,8),ht(c,O(.05,.66,0)),"#7c5f45"),t.add("cloth",ft(.018,.72,.7),ht(c,O(.09,.72,0)),"#cdbb94");for(let p=0;p<5;p++)t.add("wood",Kt(.008,.008,.74,5),ht(c,O(.105,.42+p*.15,0,Math.PI/2)),"#6b5240");t.add("wood",ft(.34,.16,.26),ht(c,O(-.55,.2,0)),"#8a5a42"),t.add("thatch",ft(.42,.05,.34),ht(c,O(-.55,.3,0)))};n(3.4,6.9,.25,1.2),n(6.6,6.85,-.12,1.1),n(1.2,8.6,.5,1.3)}castle(){let t=this.K,e=He(5),i=this.terr,n=this.o,s=this.S,o=Ie,a=xi,l=.92,c="stone",u=this.KR=!!n.kr||/_kr/.test(n.plate||"");this.men0=[];let f=i==="harbor"?ye(8,6)[1]:null,h=i==="moat"?ye(8,6)[1]:null,d=this.arch,p=(_,v,y,T)=>{let S=y-v,A=(v+y)/2;if(_.add(c,ft(Be,a+.75,S,l,l),O(o,a/2-.375,A)),_.add(c,ft(Be+.14,.3,S,l,l),O(o,-.05,A)),_.add(c,ft(.09,.14,S,l,l),O(o-Be/2+.045,a+.07,A)),_.add(c,ft(.07,.08,S,l,l),O(o+Be/2-.035,a+.04,A)),u){let C=Math.max(1,Math.round(S/.4));for(let R=0;R<C;R++){let L=v+S*(R+.5)/C;_.add(c,ft(.18,.17,.25,l,l),O(o-Be/2+.09,a+.22,L)),_.add(c,ft(.13,.1,.25,l,l),O(o+Be/2-.065,a+.1,L))}}else{let C=Math.max(1,Math.round(S/.21));for(let R=0;R<C;R++)_.add(c,ft(.1,.11,.125,l,l),O(o-Be/2+.05,a+.195,v+S*(R+.5)/C))}if(!T)for(let C=v+.2;C<y-.1;C+=.17)this.men0.push([o-.22+(e()-.5)*.06,a,C+(e()-.5)*.05])},x=_=>{let v=a+.24,y=Be+.42,T=1;if(u){let A=o-.14;t.add(c,Kt(.7,.86,v+.6,40),O(A,v/2-.3,_)),t.add(c,Kt(.75,.75,.1,40),O(A,v-.03,_));let C=O(A+.06,v+.02,_);for(let N of[-1,1])for(let F of[-1,1])t.add("wood",Kt(.04,.052,.42,12),ht(C,O(N*.35,.21,F*.37)),"#a23f31");Jn(t,C,.52,.4,.56,"hs","hs");for(let N of[-1,1])t.add("wood",ft(.8,.06,.05),ht(C,O(0,.41,N*.37)),"#3f6b54"),t.add("wood",ft(.05,.06,.8),ht(C,O(N*.35,.41,0)),"#3f6b54");let R=.46,L=.36,D=.34;Nn(t,ht(C,O(0,R,0)),1.14,1.24,L,{ridge:D,lift:.1,p:.075,rows:5});for(let N of[-1,1])bd(t,C,N*D,R+L+.02,N,.42);return}t.add(c,ft(y,v+.75,T,l,l),O(o-.06,v/2-.375,_)),t.add(c,ft(y+.14,.34,T+.14,l,l),O(o-.06,-.04,_));let S=O(o,v,_);if(d.gate===3){t.add(c,ft(.86,.62,.8,l,l),ht(S,O(0,.31,0)));for(let A=0;A<4;A++)for(let C of[-1,1])t.add(c,ft(.12,.12,.12,l,l),ht(S,O(-.36+A*.24,.68,C*.34))),t.add(c,ft(.12,.12,.12,l,l),ht(S,O(C*.37,.68,-.34+A*.227)));return}if(d.gate===4){for(let A=0;A<5;A++)for(let C of[-1,1])t.add(c,ft(.12,.12,.13,l,l),ht(S,O(-.56+A*.28,.06,C*.43)));t.add("wood",Kt(.03,.035,.9,8),ht(S,O(.2,.45,0)),"#7a5a40"),t.add("clay",Kt(.1,.07,.12,10),ht(S,O(.2,.92,0)),"#4c4f50");return}for(let A of[-1,1])for(let C of[-1,1])t.add("wood",Kt(.026,.028,.4,8),ht(S,O(A*.36,.2,C*.36)),"#8d3f34");Jn(t,S,.54,.4,.54,"hs","hs");for(let A of[-1,1])t.add("wood",ft(.76,.03,.025),ht(S,O(0,.13,A*.36)),"#7a3a30"),t.add("wood",ft(.025,.03,.76),ht(S,O(A*.36,.13,0)),"#7a3a30");Nn(t,ht(S,O(0,.44,0)),1.02,1.02,.34,{ridge:.12,lift:.1,p:.075,rows:5})},m=d.B,g=ne-1.05,w=ne+1.05,b=[[-22,-22]];for(let _ of m)b.push([_-.5,_+.5]);b.push([g,w],[15,15]),b.sort((_,v)=>_[0]-v[0]);for(let _ of m)x(_);for(let _=0;_<b.length-1;_++){let v=b[_][1],y=b[_+1][0],T=h??f;if(T!=null&&v<T&&y>T)if(p(t,v,T-.44),y-(T+.44)>.05&&p(t,T+.44,y),h!=null){let A=new Ne,C=new Ti;p(C,T-.44,T+.44,1),C.build(this.mats,A),s.add(A),this.wb={g:A,z:T};let R=new Ne,L=new Ti,D=He(21);if(u){let N=this.krT=new En().load("art/plate/moat_kr_stone.webp");N.wrapS=N.wrapT=zs,N.colorSpace=Oe,N.anisotropy=4,this.mats.krk=new Bi({map:N,vertexColors:!0,roughness:.96,metalness:0});let F=["#ffffff","#e9e2d4","#d8d2c4","#f4ecdc","#cfcab8"];for(let H=0;H<330;H++){let k=5.75+D()*3.3,q=T+(D()+D()-1)*.64,et=D()<.22,at=et?.15+D()*.09:.06+D()*.09;L.add("krk",this.rocks[H%3],O(k,this.rubY(k)-.12-Math.abs(q-T)*.25+D()*.05,q,D()*3,D()*3,D()*3,at*1.1,at*.95,at),F[H%5])}}for(let N=0;N<(u?0:210);N++){let F=5.75+D()*3.3,H=T+(D()+D()-1)*.62,k=.07+D()*.13;L.add(D()<.55?"rock":c,D()<.55?this.rocks[N%3]:ft(1.5,1,1.3,.3,.3),O(F,this.rubY(F)-.1-Math.abs(H-T)*.25+D()*.05,H,D()*3,D()*3,D()*3,k,k*.85,k))}for(let N=0;N<(u?0:60);N++){let F=5.8+D()*3.1;L.add(c,ft(1.6,1,1.3,.3,.3),O(F,this.rubY(F)-.055,T+(D()-.5)*.8,D()*.3,D()*3,D()*.3,.17,.1,.15))}L.build(this.mats,R),R.visible=!1,s.add(R),this.wbR=R}else t.add(c,ft(Be,a-.7,.88,l,l),O(o,(a+.7)/2,T)),t.add("gate",new Ue(.8,.74),O(o-.12,.35,T,0,-Math.PI/2)),t.add(c,ft(.09,.14,.88,l,l),O(o-Be/2+.045,a+.07,T));else p(t,v,y)}{let _=new ls,v=1.05;_.moveTo(-v,-.6),_.lineTo(v,-.6),_.lineTo(v,Xl),_.lineTo(-v,Xl),_.closePath();let y=new as;y.moveTo(-Dn,-.5),y.lineTo(-Dn,.52),y.absarc(0,.52,Dn,Math.PI,0,!0),y.lineTo(Dn,-.5),y.closePath(),_.holes.push(y);let T=Be+.36,S=new js(_,{depth:T,bevelEnabled:!1,curveSegments:18}),A=S.attributes.uv;for(let N=0;N<A.count;N++)A.setXY(N,A.getX(N)*l,A.getY(N)*l);t.add(c,S,O(o-T/2,0,ne,0,Math.PI/2));let C=o-T/2;for(let N=0;N<13;N++){let F=Math.PI*(N+.5)/13;t.add(c,ft(.07,.15,.155,1.1,1.1),new Jt().multiplyMatrices(O(C-.015,.52+Math.sin(F)*(Dn+.06),ne+Math.cos(F)*(Dn+.06)),O(0,0,0,Math.PI/2-F)),"#e6e2d8")}t.add(c,ft(.1,.1,2.1,l,l),O(C,Xl-.12,ne));for(let N of[-1,1])t.add("clay",ft(.12,.12,.1),O(C-.03,1.88,ne+N*.84),"#3f4243");let R=Xl,L=O(o,R,ne),D=d.gate;if(u){t.add(c,ft(T+.06,.08,2.16,l,l),ht(L,O(0,0,0))),Jn(t,ht(L,O(.06,.04,0)),.66,.56,1.62,"hs","pav");for(let k of[-1,1])for(let q=0;q<4;q++){let et=-.92+q*.6133;t.add("wood",Kt(.055,.072,.6,14),ht(L,O(k*.54,.34,et)),"#a23f31"),t.add(c,Kt(.095,.1,.05,14),ht(L,O(k*.54,.065,et)))}for(let k of[-1,1])t.add("wood",ft(.07,.1,2.02),ht(L,O(k*.54,.62,0)),"#3f6b54"),t.add("wood",ft(.05,.04,2.04),ht(L,O(k*.54,.54,0)),"#a23f31");for(let k of[-1,1])t.add("wood",ft(1.12,.1,.07),ht(L,O(0,.62,k*.92)),"#3f6b54");let N=.7,F=.66,H=.8;Nn(t,ht(L,O(0,N,0)),1.72,2.66,F,{ridge:H,lift:.17,rows:9}),t.add("tile",ft(.12,.12,H*2+.1),ht(L,O(0,N+F+.04,0)),"#d8dad6");for(let k of[-1,1])bd(t,L,k*(H+.02),N+F+.03,k,.92)}else if(D===3){for(let N of[-1,1]){t.add(c,ft(1.2,1,.62,l,l),ht(L,O(0,.5,N*.74)));for(let F=0;F<4;F++)for(let H of[-1,1])t.add(c,ft(.14,.14,.12,l,l),ht(L,O(-.48+F*.32,1.06,N*.74+H*.25)))}t.add(c,ft(1.1,.34,.9,l,l),ht(L,O(0,.17,0)));for(let N=0;N<4;N++)t.add(c,ft(.12,.13,.13,l,l),ht(L,O(-.48,.4,-.33+N*.22)))}else if(D===0){for(let N=0;N<9;N++)t.add(c,ft(.12,.15,.15,l,l),ht(L,O(-.6,.075,-.94+N*.235)));t.add("wood",ft(.9,.05,1.5),ht(L,O(.05,.03,0)),"#8a6a54");for(let N of[-1,1])for(let F=0;F<4;F++)t.add("wood",Kt(.035,.04,.62,8),ht(L,O(.05+N*.38,.31,-.66+F*.44)),"#7c5b42");for(let N of[-1,1])t.add("wood",ft(.05,.24,1.4),ht(L,O(.05+N*.4,.16,0)),"#9a7656");Nn(t,ht(L,O(.05,.62,0)),1.16,1.86,.42,{ridge:.62,lift:.09})}else if(D===1){t.add("wood",ft(T-.04,.05,2.06),ht(L,O(0,.02,0)),"#8a6a54"),Jn(t,ht(L,O(.05,.04,0)),.7,.5,1.56,"hs","pav");for(let N of[-1,1])for(let F=0;F<6;F++)t.add("wood",Kt(.028,.03,.54,9),ht(L,O(N*.56,.3,-.93+F*.372)),"#a8453a");Nn(t,ht(L,O(0,.58,0)),1.52,2.34,.52,{ridge:.78,lift:.16,rows:8})}else if(D===4){t.add("wood",ft(T-.04,.05,2.06),ht(L,O(0,.02,0)),"#8a6a54");for(let[N,F,H,k]of[[.74,1.62,.04,.36],[.58,1.26,.6,.28],[.42,.9,1.08,.26]]){Jn(t,ht(L,O(.02,H,0)),N,k,F,"hs","pav");for(let q of[-1,1])for(let et=0;et<5;et++)t.add("wood",Kt(.02,.022,k,8),ht(L,O(.02+q*(N/2+.06),H+k/2,-F/2+et*F/4)),"#a8453a");Nn(t,ht(L,O(.02,H+k+.02,0)),N+.52,F+.52,H>1?.36:.18,{ridge:(F+.52)*.3,rows:H>1?7:4,lift:.12})}}else{t.add("wood",ft(T-.04,.05,2.06),ht(L,O(0,.02,0)),"#8a6a54"),Jn(t,ht(L,O(.12,.04,0)),.62,.44,1.5,"hs","pav");for(let N of[-1,1])for(let F=0;F<6;F++)t.add("wood",Kt(.026,.028,.46,9),ht(L,O(N*.56,.26,-.93+F*.372)),"#a8453a");for(let N of[-1,1])t.add("wood",ft(.025,.1,1.9),ht(L,O(N*.57,.12,0)),"#8d3f34");t.add("wood",Kt(.11,.11,.72,14),ht(L,O(-.4,.19,0,Math.PI/2)),"#a5815f");for(let N of[-.25,-.1,.1,.25])t.add("clay",Kt(.125,.125,.05,14),ht(L,O(-.4,.19,N,Math.PI/2)),"#4c4f50");Nn(t,ht(L,O(0,.49,0)),1.52,2.34,.2,{ridge:.8,rows:4,lift:.13}),Jn(t,ht(L,O(0,.58,0)),.56,.34,1.28,"hs","pav");for(let N of[-1,1])for(let F=0;F<5;F++)t.add("wood",Kt(.02,.022,.34,8),ht(L,O(N*.36,.75,-.68+F*.34)),"#a8453a");Nn(t,ht(L,O(0,.93,0)),1.14,1.86,.4,{ridge:.56,lift:.14})}}for(let _=0;_<9;_++)t.add(c,ft(.13,(a-ql)*(1-_/9),.4,l,l),O(o+Be/2+.06+_*.125,ql+(a-ql)*(1-_/9)/2-.02,-.35));let M=0,E=this.houses=[];for(let _=0;_<900&&M<64;_++){let v=10+e()*13,y=-17+e()*26,T=.6+e()*.26;v<12.3&&y>-.6&&y<6.7||i==="harbor"&&y>5||E.some(A=>Math.hypot(A[0]-v,A[1]-y)<.8*(T+A[2]))||(E.push([v,y,T]),wo(t,v,this.h(v,y),y,(e()-.5)*.4+(e()<.3?1.57:0),T,i==="desert"?"flat":e()<(i==="plain"?.55:.3)?"thatch":"tile",e),M++)}for(let _=0;_<14;_++){let v=12.4+e()*8,y=-6+e()*14;for(let T=0;T<5;T++)t.add("wood",Kt(.008,.01,.17,5),O(v+T*.09,this.h(v,y)+.07,y,(e()-.5)*.12),"#8d6c50");t.add("wood",ft(.42,.012,.012),O(v+.18,this.h(v,y)+.11,y),"#8d6c50")}i==="moat"&&this.bridge(),t.build(this.mats,s),this.doors=[-1,1].map(_=>{let v=new Ne,y=Dn,T=this.mats.gate.clone();T.vertexColors=!1;let S=new Gt(.07,1.2,y);{let C=S.attributes.uv;for(let R=0;R<C.count;R++)C.setX(R,C.getX(R)*.5+(_<0?0:.5))}let A=new Ht(S,T);return A.position.set(0,.6,-_*y/2),A.castShadow=A.receiveShadow=!0,v.add(A),v.position.set(o-.18,0,ne+_*y),v.s=_,s.add(v),v});for(let _ of[-10.4,-6.4,-2.9,.55,5.75,9.2])this.flags.push([o+.3,_,a,1]);this.flagsUp(),this.crowd(),this.fs14=E.filter(_=>_[0]>10.4&&_[0]<18&&_[1]>-5.5&&_[1]<8).sort((_,v)=>Math.hypot(_[0]-13,_[1]-1.5)-Math.hypot(v[0]-13,v[1]-1.5)).slice(0,12).filter((_,v)=>v%2===0||v>5).flatMap((_,v)=>{let y=this.h(_[0],_[1])+.52*_[2];return v%3===2?[[_[0]+.06,y,_[1]+.12,.8*_[2]]]:[[_[0]-.1,y+.02,_[1]+.1,.92*_[2]],[_[0]+.2,y-.1,_[1]+.24,.6*_[2]]]})}crowd(){let t=this.o.aO??1,e=this.o.dO,i=He(77),n=(u,f,h,d)=>{let p=this.o.crew?Bh(u,Md[f],h,this.env):new mr(Zl(u,f),h,this.env,d,{w:[16,10,80],v:[16,7,56]}[f]);return this.S.add(p.sh,p.body),p};this.cr=[];let s=[n(t,"spear",1300,.0746),n(t,"bow",700,.0957),n(t,"cav",200,.1486)],o=n(e,"bow",420,.0957),a=n(e,"spear",300,.0746),l=(u,f,h,d,p)=>{if(this.wetAt(u+.4,f)>.05||Math.abs(this.h(u+.4,f)-this.h(u-.4,f))+Math.abs(this.h(u,f+.4)-this.h(u,f-.4))>.3)return;let x=this.o.crew;x&&(d=h===2?4:6,p=h===2?3:4);for(let g=0;g<d;g++)for(let w=0;w<p;w++){let b=h===2,M=u+(w-(p-1)/2)*(x?b?.42:.19:b?.27:.135)+(i()-.5)*.04,E=f+(g-(d-1)/2)*(x?b?.19:.145:b?.17:.1)+(i()-.5)*.02;this.cr.push([s[h],M,this.h(M,E),E,b?.92:h===1?.6:.76,1,i()*10,i()])}let m=this.flagMesh(this.o.color(t),"",.62);m.position.set(u-.1,this.h(u,f),f-d/2*(h===2?.17:.1)-.05),this.S.add(m)},c=this.o.crew?[n(t,"w",40,.0917),n(e,"w",20,.0917)]:null;if(this.o.crew){this.crV=n(e,"v",80,.0917),this.vF={};for(let u of[t,e])this.vF["v"+u]=n(u,"v",160,.0917);for(let u of[t,e]){let f=this.vF["g"+u]=Bh(u,"g",8,this.env);this.S.add(f.sh,f.body)}}for(let u of this.trebs||[])for(let f=0;f<8;f++){let h=f%2?-1:1,d=-.72-(f>>1)*.13,p=h*(.4+f%3*.05),x=Math.cos(u.a),m=Math.sin(u.a),g=u.x+(d*x+p*m)*u.s,w=u.z+(-d*m+p*x)*u.s,b=[u.foe?a:s[0],g,this.h(g,w),w,.76,u.foe?-1:1,i()*10,i()];b.R=u,b.i=f,this.o.crew&&(b[0]=u.foe?c[1]:c[0],b[4]=Yl),this.cr.push(b)}this.terr,[-1.15,-2.15,-3.2,-4.3,-5.5,-6.8].forEach((f,h)=>{for(let d=0;d<5;d++){let p=-.6+d*1.28+h%2*.5;p>(this.o.crew?3.55:5)||h<4&&Math.abs(p+1.55)<.9&&Math.abs(f+1.7)<.8||Math.abs(p-1.1)<.9&&Math.abs(f+3.3)<.8||l(p,f,(d+h)%4===3?2:(d+h)%3===1?1:0,(d+h)%4===3?4:8,(d+h)%4===3?4:6)}});for(let[f,h,d]of[[-1.9,2.3,0],[-1.95,3.4,1],[-1.9,6,0]])l(f,h,d,d===2?4:8,d===2?4:6);this.wm=[];for(let[u,f,h]of this.men0){let d=[i()<.62?o:a,u,f,h,0,-1,i()*10,i()];d[4]=d[0]===o?.6:.76,this.cr.push(d),this.wm.push(d)}this.crF=[...s,o,a,...c||[],...this.crV?[this.crV]:[]]}crowdField(){let t=this.o.aO??1,e=this.o.dO,i=He(77),n=(c,u,f,h)=>{let d=new mr(Zl(c,u),f,this.env,h);return this.S.add(d.sh,d.body),d};this.cr=[];let s=c=>[n(c,"spear",900,.0746),n(c,"bow",600,.0957),n(c,"cav",160,.1486)],o=s(t),a=s(e),l=(c,u,f,h,d,p)=>{let x=p===2,m=x?4:8,g=x?4:6;for(let b=0;b<m;b++)for(let M=0;M<g;M++){let E=h+(M-(g-1)/2)*(x?.27:.135)+(i()-.5)*.03,_=d+(b-(m-1)/2)*(x?.17:.1)+(i()-.5)*.02;this.cr.push([c[p],E,this.h(E,_),_,x?.92:p===1?.6:.76,f===1?1:-1,i()*10,i(),0,0,1])}let w=this.flagMesh(this.o.color(u),"",.62);w.position.set(h,this.h(h,d),d-m/2*(x?.17:.1)-.05),this.S.add(w)};for(let c=0;c<7;c++)for(let u=0;u<2;u++){let f=-1.6+c*1.22,h=(u+c)%4===3?2:(u+c)%3===1?1:0;l(o,t,1,-1.15-u*1.35-c%2*.3,f,h),l(a,e,-1,12.75+u*1.35+c%2*.3,f,h)}this.crF=[...o,...a]}hitAt(t,e,i,n){if(this.o.crew){this.shock(t,e,i);return}(t.kb=(t.kb||[]).filter(s=>this.now-s.t0<1500)).push({t0:this.now,dir:e,a:i,h:n||360})}after15(){if(this._inv&&this.fl&&(this.fl.m.uniforms.uInv.value=1,this._inv=0),this.fire&&this.fire.n&&Math.random()<.3){let t=this.fire.fire.geometry.attributes.iP.array,e=(Math.random()*this.fire.n|0)*4,i=t[e+3];for(let n=0;n<2;n++)this.emit({x:t[e]+(Math.random()-.5)*i*.7,y:t[e+1]+i*(.3+Math.random()*.9),z:t[e+2]+(Math.random()-.5)*i*.3,vx:.1+Math.random()*.25,vy:.45+Math.random()*.7,vz:(Math.random()-.5)*.2,g:-.1,c:new $(["#ffb04a","#ff7a22","#ffd98a"][Math.random()*3|0]),s:.016+Math.random()*.016,gs:-.006,a:1,t0:this.now,T:900+Math.random()*900})}if(this.ramO&&this.ramO.fade){let t=se((this.now-this.ramO.fade)/500,0,1);this.ramO.G.position.y=-t*.9,t>=1&&(this.ramO.G.visible=!1,this.ramO.fade=0)}}fall(t,e){let i=this.dead.length,n=this.manPos(t,e);ji=0,super.fall(t,e);let s=this.dead[this.dead.length-1];if(!s||!t.hd)return;let[o,a,l]=t.hd,c=e.d<(l>.2?.16:.05);e.gen&&(s.key="g"+t.s.oid),s.t0=this.now+e.d*(l>.2?240:620),s.f={x:n[0],y:n[1],z:n[2],dx:o*(c?.45+e.k*.35:.1+l*.5)+(e.d-.5)*.18,dz:a*(c?.45+e.k*.35:.1+l*.5)+(e.ph%1-.5)*.18,h:c?.26+l*.4:.02,T:c?520:300}}clash(t,e,i,n,s){let o=this.units[t.id],a=this.units[e.id];if(!o||!a)return s();let l=Math.hypot(a.x-o.x,a.z-o.z)||1,c=[(a.x-o.x)/l,(a.z-o.z)/l],u=o.cav,f=u?400:220,h=u?300:200,d=f+h,p=u?.35:n?.24:.12,x=this.now;o.mode="fight",o.lead=!0,o.fT=x+d-300,o.dir=c,a.dir=[-c[0],-c[1]],o.off=[0,0],a.off=[0,0],a.lastHit=c[0]>=0?-1:1,o.cl={t0:x,W:f,R:h,T:i,dir:c,reach:(u?.72:.5)*Math.min(1.15,l)};let m=_t(o.x,a.x,.6),g=_t(o.z,a.z,.6);this.punch(m,g,u||n?1.17:1.09,d,i-d-200,420),u&&Ni("gallop");let w=!1,b=0,M=[d+300,d+560];this.tweens.push(E=>{let _=E-x;if(u&&_<d&&Math.random()<.6&&this.puff(o.x+c[0]*.4*_/d-c[0]*.3,o.z+(Math.random()-.5)*.5,1,this.M.dirt,.9),_>=d&&!w){w=!0,a.mode=a.s.routed?"flee":"fight",a.fT=E,a.lead=!1,this.stop(u||n?100:65),this.shake((u||n?5:2.4)*.016,u||n?280:150),Ni(u?"cav":n?"heavy":"melee"),this.hitAt(a,c,p,u?520:380),a.hd=[c[0],c[1],p],this.dustRing(m,g,c,u?20:n?14:8);for(let v=0;v<(u||n?5:3);v++)this.spark(m+(Math.random()-.5)*.3,g+(Math.random()-.5)*.5);this.ink(m,g,c,u||n?14:7),s()}return w&&b<2&&_>M[b]&&i-M[b]>380&&(b++,this.hitAt(a,c,p*.45,220),this.hitAt(o,[-c[0],-c[1]],.05,160),this.shake(1.6*.016,120),Ni("melee",.5),this.spark(m+(Math.random()-.5)*.4,g+(Math.random()-.5)*.5),this.puff(m,g,3,this.M.dirt,.9)),_>=i?(o.cl=null,o.mode=a.mode="idle",a.hd=null,!1):!0})}dustRing(t,e,i,n){let s=new $(this.M.dirt).lerp(new $("#8a6f52"),.5),o=this.ground0(t,e);for(let a=0;a<n;a++){let l=Math.random()*6.283,c=.5+Math.random()*.9;this.emit({x:t+(Math.random()-.5)*.35,y:o+.04+Math.random()*.1,z:e+(Math.random()-.5)*.35,vx:Math.cos(l)*c*.8+(i?i[0]*.5:0),vy:.1+Math.random()*.3,vz:Math.sin(l)*c*.55+(i?i[1]*.4:0),g:0,c:s,s:.16+Math.random()*.12,gs:.55+Math.random()*.35,a:.3,t0:this.now,T:700+Math.random()*600})}}boulder(){if(!this.bdG){let t=new wn(1,30,22),e=t.attributes.position,i=new Float32Array(e.count*3);for(let n=0;n<e.count;n++){let s=e.getX(n),o=e.getY(n),a=e.getZ(n),l=Ye(s*1.4+3,a*1.4+o*1.6),c=Ye(s*3.7+9,a*3.7+o*3.1),u=Ye(s*9+1,a*9+o*8),f=.8+.26*l+.13*c+.045*u;s*.62+o*.6+a*.5>.74&&(f*=.9),-s*.7+a*.66>.78&&(f*=.92),e.setXYZ(n,s*f,o*f*.84,a*f);let d=.42+.34*c+.3*u-.14*(o<-.3?1:0),p=l*.1;i.set([d*(1+p)*.115,d*(.95+p*.4)*.115,d*.84*.115],n*3)}t.setAttribute("color",new me(i,3)),t.computeVertexNormals();{let n=t.attributes.normal;for(let s=0;s<=22;s++){let o=s*31,a=o+30,l=n.getX(o)+n.getX(a),c=n.getY(o)+n.getY(a),u=n.getZ(o)+n.getZ(a),f=Math.hypot(l,c,u)||1;n.setXYZ(o,l/f,c/f,u/f),n.setXYZ(a,l/f,c/f,u/f)}}this.bdG=t}return new Ht(this.bdG,new Bi({vertexColors:!0,roughness:.95,envMapIntensity:.35}))}pontK(t,e){if(!this.pB){let n=new Ne,s=He(4),o=[];for(let a=0;a<10;a++){let l=new Ti,c=new Ne;a%2===0&&l.add("wood",new wn(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),O(6.05+a*.2,.05,t,0,0,0,.15,.15,.52),"#6b4e38");for(let u=0;u<2+(a===9?1:0);u++){let f=a*2+u;l.add("wood",ft(.098,.035,.62+(s()-.5)*.05),O(5.78+f*.103,.045,t+(s()-.5)*.02),["#b48c68","#9a7656"][f%2])}l.build(this.mats,c),c.visible=!1,c.t0=0,n.add(c),o.push(c)}this.pB={g:n,L:o},this.S.add(n)}let i=e>=1?10:Math.floor(e*10.2);return this.pB.L.forEach((n,s)=>{let o=s<i;if(o&&!n.visible?(n.visible=!0,n.t0=this.now,this.burst&&this.puff(5.9+s*.2,t+.3,1,"#a8bdb9",.5)):o||(n.visible=!1),o){let a=se((this.now-n.t0)/420,0,1);n.position.y=.16*(1-a)*(1-a)-(a<1,0),n.position.x=-.18*(1-a)}}),i}pontOff(){this.pB&&(this.S.remove(this.pB.g),this.pB=null)}mkRam(){if(this.ramO)return this.ramO;let t=new Ne,e=new Ne,i=new Ti,n=i,s="wood";{let o=this.o.crew?new Ti:n;o.add(s,Kt(.085,.095,1.05,12),O(-.05,.3,0,0,0,Math.PI/2),"#d8b890");for(let a of[-.4,-.05,.28])o.add("clay",Kt(.1,.1,.05,12),O(a,.3,0,0,0,Math.PI/2),"#55595a");if(o.add("clay",new bi(.115,.2,10),O(.56,.3,0,0,0,-Math.PI/2),"#4a4e50"),o.add("clay",Kt(.115,.115,.08,12),O(.44,.3,0,0,0,Math.PI/2),"#5d6162"),this.o.crew){for(let a of[-.36,.18])for(let l of[-.09,.09])o.add(s,Kt(.008,.008,.34,5),O(a,.48,l*.6),"#c9b48c");o.build(this.mats,e),t.add(e)}}for(let o of[-.42,.22])for(let a of[-1,1])i.add(s,ft(.045,.66,.045),O(o,.36,a*.13,a*-.18),"#a5815f"),i.add(s,Kt(.1,.1,.04,14),O(o,.1,a*.19,Math.PI/2),"#8a6a4e");i.add(s,ft(.86,.05,.05),O(-.1,.68,0),"#a5815f");for(let o of[-1,1])i.add("cloth",ft(.92,.025,.24),O(-.1,.62,o*.105,o*.62),"#7a6548");i.build(this.mats,t);{let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d"),l=He(9);a.fillStyle="#5b4432",a.fillRect(0,0,256,256);for(let f=0;f<70;f++)a.fillStyle=["rgba(38,26,18,.35)","rgba(122,94,66,.28)","rgba(84,60,42,.4)"][f%3],a.beginPath(),a.ellipse(l()*256,l()*256,14+l()*40,10+l()*26,l()*3,0,7),a.fill();a.strokeStyle="rgba(20,12,8,.75)",a.lineWidth=3;for(let f of[64,128,192]){a.beginPath(),a.moveTo(f+l()*8,0);for(let h=0;h<=256;h+=32)a.lineTo(f+(l()-.5)*14,h);a.stroke()}a.fillStyle="#1d1510";for(let f=0;f<9;f++)for(let h of[12,244])a.beginPath(),a.arc(14+f*28,h,4,0,7),a.fill();let c=new cn(o);c.colorSpace=Oe;let u=new Bi({map:c,roughness:.62,envMapIntensity:.5});for(let f of[-1,1]){let h=new Ht(new Gt(.96,.035,.27),u);h.position.set(-.1,.635,f*.108),h.rotation.x=f*.62,h.castShadow=!0,t.add(h)}}return t.visible=!1,this.S.add(t),this.ramO={G:t,L:e,x:6.8}}ram(t,e){let i=this.units[t.id];if(!i)return e();if(Math.abs(i.x-7.25)>.9)return super.ram(t,e);let n=this.mkRam(),s=this.now,o=7.56;n.fade=0,n.G.position.set(0,0,0),n.G.visible=!0;let a=c=>{n.x=c,n.G.position.set(c,Math.max(0,this.ground0(c,ne)),ne)};a(6.75),i.rm={k:0,ln:0},i.mode="walk",this.punch(7.2,ne,1.2,560,1150,520);let l=!1;Ni("creak"),this.tweens.push(c=>{let u=c-s;if(u<380)i.rm.k=lt(0,380,u),a(6.75),n.G.position.y-=.5*(1-i.rm.k);else if(u<1030){let f=lt(0,1,(u-380)/650);i.rm.k=1,i.rm.ln=-.16*f,a(_t(6.75,6.42,f))}else if(u<1190){let f=(u-1030)/160;i.rm.ln=.3,a(_t(6.42,o,f*f))}else{if(!l){l=!0,i.mode="fight",i.dir=[1,0],i.fT=c-9999,this.stop(130),this.shake(9*.016,380),Ni("ram"),this.splinter(8.02,.42,ne,26),this.burst(7.55,ne,16,"#8a6f52",1);for(let h=0;h<16;h++)this.emit({x:7.72-Math.random()*.1,y:1.1+Math.random()*.9,z:ne+(Math.random()-.5)*1.7,vx:-.1-Math.random()*.2,vy:-.1,vz:0,g:3.2,c:new $("#9b907a"),s:.03+Math.random()*.03,gs:.03,a:.8,t0:this.now+Math.random()*180,T:800});e()}let f=u-1190;if(a(o-.15*(1-Math.exp(-f/70))*(1-.4*lt(200,600,f))-.5*lt(620,900,f)),i.rm.ln=-.2*Math.exp(-f/140),i.rm.k=1-lt(560,900,f),f>900)return i.rm=null,i.mode="idle",n.fade=c,!1}return!0})}burst(t,e,i,n,s){let o=Math.max(this.ground0(t,e),0),a=new $(n);for(let l=0;l<i;l++){let c=Math.random()*6.283,u=.3+Math.random()*1.1;this.emit({x:t+(Math.random()-.5)*.3,y:o+.05+Math.random()*.4,z:e+(Math.random()-.5)*.9,vx:Math.cos(c)*u-.45,vy:.35+Math.random()*.85,vz:Math.sin(c)*u,g:.5,c:a,s:(.22+Math.random()*.2)*s,gs:(.8+Math.random()*.6)*s,a:.5,t0:this.now+Math.random()*50,T:900+Math.random()*700})}}splinter(t,e,i,n){t=Math.min(t,7.66);for(let s=0;s<n*1.5;s++)this.emit({x:t+(Math.random()-.5)*.1,y:e+(Math.random()-.5)*.6,z:i+(Math.random()-.5)*1,vx:-.9-Math.random()*2.6,vy:.7+Math.random()*2.3,vz:(Math.random()-.5)*2.8,g:6.5,c:new $(["#8a6442","#5a3f2a","#b08a5e"][s%3]),s:.045+Math.random()*.075,gs:0,a:1,t0:this.now,T:600+Math.random()*500})}gateHit(){if(this.burn(1),!this.doors)return;let t=this.now;this.splinter(8,.6,ne,14),this.tweens.push(e=>{let i=e-t,n=i/620,s=n<1?Math.exp(-i/110)*.115*Math.cos(i*.045):0;return this.doors.forEach(o=>{o.rotation.y=-s*o.s,o.position.x=(o.x0??(o.x0=o.position.x))+(n<1?.05*Math.exp(-i/90):0)}),n<1})}arrowRain(){}kfr(t,e,i,n,s,o){let a=e._x==null?0:Math.hypot(n-e._x,s-e._z),l=Math.max(1,i-(e._t||i-16));a<.35&&(e._d=(e._d||0)+a),e._v=(e._v||0)*.86+.14*Math.min(2,a/l*1e3),e._x=n,e._z=s,e._t=i;let c=i*.001+e.ph,u=t.r||{},f=o==="c",h=u.act;if(t.mode==="walk"&&e._v>.05||e._v>.3)return 100+Math.floor((e._d/(f?.66:.31)+e.ph)*16)%16;if(t.rm&&h==="work")return 138+Math.floor(c*1.6)%2;if(t.kb&&e.d<.4&&o!=="c"&&t.kb.some(d=>i-d.t0>0&&i-d.t0<260))return 140+Math.min(3,Math.floor((i-t.kb[t.kb.length-1].t0)/75));if(t.mode==="shoot"&&o==="a"){let d=i-t.fT-e.d*220,p=d<230?10+Math.max(0,Math.min(2,(d+80)/110)):d<470?13+(d-230)/80:d<800?15:Math.min(10,(d-800)/90);return 124+Math.max(0,Math.min(15,Math.floor(p)))}if(t.mode==="fight"){if(o==="a")return 124+Math.floor(c*.55%1*16);let d=e.b>-.02||f,p=(d?1.05:2.1)+e.d*.6,x=(c+e.d*7)/p%1,m=d?.88:.45;return x<m?124+Math.min(13,Math.floor(x/m*14)):f?124:138}return t.s.defending&&(o==="s"||o==="g")?138+Math.floor(c*.8)%2:116+Math.floor(c*3.2)%8}get duelOn(){return!!this.o.crew}drawCrowd(t){if(wd=t*.001,!this.cr)return;for(let n of this.crF)n.begin();let e=t*.001,i=[];for(let n in this.units){let s=this.units[n];!s.gone&&this.o.cells[s.s.x+","+s.s.y]==="W"&&i.push(s.z)}for(let n of this.cr){let[s,o,a,l,c,u,f,h]=n;if(n[9])continue;if(n.R&&this.o.crew){this.crewMan(n,t);continue}if(n.w&&this.wf&&this.wf.T>2){this.wallMan(n,t);continue}if(n.R){let p=n.R.pull,x=p&&t<p[1],m=e*3+f;s.add(o-(x?(.03+Math.sin(t*.008+h)*.03)*u:0),a-c*s.ft,l,x?Math.floor(t*.005+h*4)%4:4,x?-u:u,c,.95,x?.1*u:Math.sin(m*.4)*.01,1,0);continue}if(u<0&&!n[10]&&(i.some(p=>Math.abs(p-l)<.52)||this.rub&&Math.abs(this.rub[1]-l)<.5))continue;let d=e+f;s.add(o+Math.sin(d*.8)*.006,a-c*s.ft,l,4,u,c*(.95+h*.1),.92+h*.12,Math.sin(d*1.3)*.012*u,1,0)}for(let n of this.crF)n.end()}flagsUp(){for(let[t,e,i,n]of this.flags||[]){let s=this.flagMesh(n?"#"+new $(this.o.color(this.o.dO)).getHexString():this.o.color(this.o.aO??1),"",n?.9:.95);s.position.set(t,i??this.h(t,e),e),this.S.add(s)}this.lights14()}lights14(){for(let[t,e]of this.camp){let i=new us("#ff9a4a",1.6,3.2,1.6);i.position.set(t,this.h(t,e)+.28,e),this.S.add(i),(this.fl14=this.fl14||[]).push(i)}this.comp()}comp(){let t=this.R,e=new We(4,4,{type:Xe,samples:4,stencilBuffer:!!this.o.crew}),i=this.C=new Vl(t,e);this.fl?this.fl.m.uniforms.uInv.value=1:this._inv=1,i.addPass(new Wl(this.S,this.cam)),this.bl=new pr(new nt(256,256),.16,.6,.92),i.addPass(this.bl);let n=this.wx.k==="clear"||this.wx.k==="wind";this.gp=new dr({uniforms:{tDiffuse:{value:null},uR:{value:new nt(1,1)},uPl:{value:0},uW:{value:new B(...n?[1.03,1,.955]:[.97,1,1.02])}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uR; uniform vec3 uW; uniform float uPl; varying vec2 v; vec3 tm(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
   void main(){ vec3 c=texture2D(tDiffuse,v).rgb; vec2 e=1./uR; vec3 b=(texture2D(tDiffuse,v+vec2(e.x,0.)).rgb+texture2D(tDiffuse,v-vec2(e.x,0.)).rgb+texture2D(tDiffuse,v+vec2(0.,e.y)).rgb+texture2D(tDiffuse,v-vec2(0.,e.y)).rgb)*.25; c=max(c+clamp((c-b)*.55*(1.-uPl),-.12,.12),0.); c=tm(c*.92*uW); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,mix(1.10,1.,uPl)); vec2 q=v-.5; c*=1.-dot(q,q)*mix(.55,.15,uPl); gl_FragColor=vec4(c,1.); 
   #include <colorspace_fragment>
   }`}),i.addPass(this.gp)}resize(){if(super.resize(),this.d0*=this.o.siege?1.16:1.05,this.pl){let t=this.w/this.hh,e=Math.tan(17.5*Math.PI/180);this.cam.fov=2*Math.atan(t>this.pl.A?e*this.pl.A/t:e)*180/Math.PI,this.d0=this.pl.d,this.cam.updateProjectionMatrix()}if(this.C){let t=this.R.getPixelRatio();this.C.setPixelRatio(t),this.C.setSize(this.w,this.hh),this.bl.resolution.set(this.w/2,this.hh/2),this.gp.uniforms.uR.value.set(this.w*t,this.hh*t)}}draw(){this.haze(),this.drawCrowd(this.now||0),this.C&&!this.plain?this.C.render():this.R.render(this.S,this.cam)}addUnit(t){let e=t.oid+t.type,i=t.type==="cav";if(!this.flocks[e]){let h=this.flocks[e]=this.o.crew?Bh(t.oid,Md[t.type],620,this.env):new mr(Zl(t.oid,t.type),620,this.env,i?.1486:t.type==="bow"?.0957:.0746);this.S.add(h.sh,h.body)}this.vF&&Object.assign(this.flocks,this.vF);let n=super.addUnit(t),s=He(t.id.charCodeAt(0)*31+t.id.charCodeAt(1)*7+3),o=this.o.crew,a=o?i?10:24:i?16:42,l=o?i?5:6:i?5:7,c=o?i?.185:.143:i?.125:.088,u=o?i?-.4:-.192:i?-.165:-.102,f=Math.ceil(a/l);n.men.length=0;for(let h=0;h<a;h++){let d=h%l,p=Math.floor(h/l),x=Math.min(l,a-p*l);n.men.push({a:(d-(x-1)/2)*c+(o?(p%2-.5)*c*.2:0)+(s()-.5)*(o?.022:.012),b:(p-(f-1)/2)*u+(o?(d%2-.5)*u*.5:0)+(s()-.5)*(o?.03:.02),ph:s()*10,k:.96+s()*.08,d:s(),alive:!0,uid:hx++})}return o&&t.hero&&!i&&n.men[2]&&(n.men[2].gen=!0),n.size=i?.8:t.type==="bow"?.56:.71,n.foot=0,n.flag.visible=!1,n.base.material.opacity=0,n.base.visible=!1,n}manPos(t,e){if(t.s&&this.o.siege&&this.o.cells[t.s.x+","+t.s.y]==="W"&&!t.walking){let[s,o]=ye(t.s.x,t.s.y),a=Math.round(e.b*9.5),l=o<ne?-1:1;return[Ie-.26+-e.b*.55+.04,xi,o+l*.1+e.a*.8,-1]}let i=super.manPos(t,e);i[2]+=.11;let n=this.now;if(ji=0,t.cl){let s=t.cl,o=n-s.t0-e.d*70,a=se(e.b/.3,-1,1),l;if(o<s.W){let c=lt(0,s.W,o);l=-(t.cav?.17:.11)*c,ji=-.13*c}else if(o<s.W+s.R){let c=(o-s.W)/s.R;l=_t(t.cav?-.17:-.11,s.reach+a*.07+(e.d-.5)*.2,c*c),ji=.1+.24*c}else{let c=1-lt(s.T-420,s.T-40,o);l=(s.reach+a*.07+(e.d-.5)*.2+Math.sin(n*.015+e.ph*5)*.035)*c,ji=(.1+Math.sin(n*.015+e.ph*5)*.12)*c}i[0]+=s.dir[0]*l,i[2]+=s.dir[1]*l}if(t.kb)for(let s of t.kb){let o=se(.5-e.b/.6,0,1),a=n-s.t0-o*130;if(a<0)continue;let l=s.a*(1-Math.exp(-a/65))*(1-lt(s.h,s.h+520,a))*(1.15-o*.45+(e.d-.5)*.5);i[0]+=s.dir[0]*l+s.dir[1]*l*(e.d-.5)*.5,i[2]+=s.dir[1]*l-s.dir[0]*l*(e.d-.5)*.5,ji-=.42*Math.exp(-a/170)*(s.a>.2?1:.6)}if(t.rm){let s=this.ramO,o=t.men.indexOf(e),a=o%2?-1:1,l=(o>>1)%2,c=t.rm.k,u=s.x-.62+(o>>2)%10*.115,f=ne+a*(.15+l*.105);i[0]=_t(i[0],u,c),i[2]=_t(i[2],f,c),i[1]=this.ground0(i[0],i[2]),i[3]=1,ji=t.rm.ln*c}return t.lift&&(i[1]=Math.max(i[1],0)+(i[0]<Ie-Be/2?t.lift:0)),i}trees15(){let t=this.o.mood,e={plain:[0,1,0,2,1],forest:[4,5,2,4,4],hill:[2,6,2,1],marsh:[3,7,3,1],snow:[2,2,7,2],waste:[7]}[t]||[0,1],i=He(41),n=[],s=[.484,.486,.499,.5,.499,.461,.426,.402],o=.352,a=-.936,l=.936,c=.352,u=(g,w,b,M)=>n.push([g,this.h(g,w)-.03,w,b,M,i()<.45?-1:1,.88+i()*.2]),f=()=>e[i()*e.length|0];for(let g in this.o.cells)if(this.o.cells[g]==="f"){let[w,b]=ye(...g.split(",").map(Number)),M=f();for(let E=0;E<3;E++){let _=(E-1)*.4+(i()-.5)*.1,v=.34+(E===1?.12:0)+i()*.08;u(w+l*_+o*v,b+c*_+a*v,(E===1?1.22:.92)+i()*.34,E===1?M:f())}}if(t!=="waste")for(let g=0,w=0;g<900&&w<(t==="forest"?34:t==="snow"||t==="hill"?14:15);g++){let b=-4+i()*20,M=-2.7+i()*13;b>-3.4&&b<15.4&&M>-1&&M<7.6||M>7.4&&b>1.2&&b<12&&i()<.9||n.some(E=>Math.hypot(E[0]-b,E[2]-M)<.55)||M<0&&this.wetAt(b,M)>.1||(u(b,M,(M>7?1.5:1.15)+i()*.6,f()),w++)}let h=n.length,d=new Float32Array(h*4),p=new Float32Array(h*4);n.sort((g,w)=>g[0]*o+g[2]*a-(w[0]*o+w[2]*a)),n.forEach((g,w)=>{d.set([g[0],g[1],g[2],g[3]],w*4),p.set([g[4],g[5],g[6],s[g[4]]],w*4)});let x=Ei("trees",!1),m=g=>{let w=new Ii;w.setAttribute("position",new me(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),w.setIndex([0,1,2,0,2,3]),w.setAttribute("iP",new oi(d,4)),w.setAttribute("iQ",new oi(p,4)),w.instanceCount=h;let b=new he({uniforms:{map:{value:x},uR:this.env.uR,uU:this.env.uU,uSh:this.env.uSh,uTime:this.env.uTime,uPos:this.uPos,W:{value:this.gp?this.gp.uniforms.uW.value:new B(1,1,1)},uSn:{value:t==="snow"?1:0},uD:{value:this.wx.k==="rain"||this.wx.k==="fog"?.78:1}},transparent:g,depthWrite:!g,side:we,alphaToCoverage:!g,vertexShader:`attribute vec4 iP; attribute vec4 iQ; uniform vec3 uR,uU,uSh; uniform float uTime; uniform vec2 uPos[10]; varying vec2 u; varying float d; varying float fa; varying float yy; void main(){ float X=(position.x-iQ.w)*iQ.y*iP.w, Y=position.y*iP.w; X+=sin(uTime*1.1+iP.x*2.)*.012*Y; vec3 w=${g?"iP.xyz+vec3(uR.x,0.,uR.z)*X*.85+uSh*Y*.92+vec3(0.,.03,0.)":"iP.xyz+uR*X+normalize(mix(vec3(0.,1.,0.),uU,.35))*Y"}; fa=1.; ${g?"":"for(int i=0;i<10;i++){ vec2 e=uPos[i]-iP.xz; float s=dot(e,vec2(.352,-.936)), q=abs(dot(e,vec2(.936,.352))); if(s>.05&&s<1.5&&q<.80) fa=min(fa,.36); }"} u=vec2((position.x+mod(iQ.x,4.))/4.,(position.y+1.-floor(iQ.x/4.))/2.); d=iQ.z; yy=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform sampler2D map; uniform vec3 W; uniform float uSn; uniform float uD; varying vec2 u; varying float d; varying float fa; varying float yy; float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); } void main(){ vec4 c=texture2D(map,u,-.4); ${g?"if(c.a<.08) discard; gl_FragColor=vec4(.018,.02,.014,.50*c.a*(1.-yy*.35));":"float a=clamp((c.a-.45)/max(fwidth(c.a),.06)+.5,0.,1.); if(a<.05) discard; a*=fa; vec3 y=c.rgb/max(c.a,.6); float l=dot(y,vec3(.3,.6,.1)); y=mix(y,vec3(.42,.48,.56)*(.5+l*3.),uSn*smoothstep(.03,.16,l)*.75); { float w=smoothstep(1.2,1.7,y.r/max(y.g,.02)); y*=mix(vec3(1.),vec3(.80,.84,.62),w); } y=min(y*d*uD*(.66+.34*yy),.94); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),a);"} }`});g&&(b.polygonOffset=!0,b.polygonOffsetFactor=-2,b.polygonOffsetUnits=-2);let M=new Ht(w,b);return M.frustumCulled=!1,M.renderOrder=g?1.5:2.5,this.S.add(M),M};this.tr15=[m(!0),m(!1)]}setPlate(t){let e=1.7768331562167907,i=Math.tan(17.5*Math.PI/180),n=Math.max(13.7/(2*i*e),(6.6*Math.sin(this.el)+1.7)/(2*i))+.9;this.pl={x:this.tgt.x,z:this.tgt.z,A:e,d:n*(this.o.siege?1.16:1.05)};let s=Math.cos(this.el),o=Math.sin(this.el),a=new ri(35,e,.5,80);a.position.set(this.pl.x+Math.sin(this.az0)*s*this.pl.d,o*this.pl.d,this.pl.z+Math.cos(this.az0)*s*this.pl.d),a.lookAt(this.pl.x,.1,this.pl.z),a.updateMatrixWorld(),a.updateProjectionMatrix();let l=new Jt().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);/snow/.test(t)&&(this.hlS=1),this.M=Object.assign({},this.M,{dirt:/snow/.test(t)?"#aab4c0":/desert|waste/.test(t)?"#94765a":"#6d5740"});let c=new En().load(t);c.colorSpace=Oe,c.anisotropy=8,this.plT=c;let u=this.gp.uniforms.uW.value;if(this.krT&&this.wbR){let x=this.env.uSh.value,m=new he({vertexColors:!0,uniforms:{t:{value:this.krT},W:{value:u},L:{value:new B(-x.x,.95,-x.z).normalize()}},vertexShader:"varying vec2 u; varying vec3 n,c; varying float y; void main(){ u=uv; n=normalize(mat3(modelMatrix)*normal); c=color; vec4 p=modelMatrix*vec4(position,1.); y=p.y; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"uniform sampler2D t; uniform vec3 W,L; varying vec2 u; varying vec3 n,c; varying float y; void main(){ float li=max(dot(normalize(n),L),0.); vec3 k=texture2D(t,u*.8).rgb*mix(vec3(.72),c,.8)*(.50+.72*li)*mix(vec3(.55,.60,.55),vec3(1.),smoothstep(-.06,.16,y)); k=min(k,.95); vec3 A=2.51-2.43*k,B=.03-.59*k,C=.14*k; gl_FragColor=vec4((-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A)/(.92*W),1.); }"});this.wbR.traverse(g=>{g.material===this.mats.krk&&(g.material=m)})}let f=x=>new he({uniforms:{map:{value:c},VP:{value:l},W:{value:u},uTime:this.env.uTime,uBk:this.uBk=this.uBk||{value:0},uC:{value:a.position.clone()}},side:we,vertexShader:"uniform mat4 VP; varying vec4 q; varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; q=VP*p; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`uniform sampler2D map; uniform vec3 W; uniform float uTime; uniform float uBk; uniform vec3 uC; uniform mat4 VP; varying vec4 q; varying vec3 vP; ${Oi}
   vec2 pj(vec3 p){ vec4 a=VP*vec4(p,1.); return a.xy/a.w*.5+.5; }
   void main(){ vec2 u=q.xy/q.w*.5+.5; float sh=1.; if(uBk>.5){ vec3 lo=vec3(${(Ie-Be/2-.1).toFixed(2)},-.6,${(this.wb?this.wb.z-.35:0).toFixed(3)}), hi=vec3(${(Ie+Be/2+.05).toFixed(2)},${(xi+.34).toFixed(2)},${(this.wb?this.wb.z+.43:0).toFixed(3)}); vec3 d=vP-uC, a=(lo-uC)/d, b=(hi-uC)/d; vec3 mn=min(a,b), mx=max(a,b); float t0=max(max(mn.x,mn.y),mn.z), t1=min(min(mx.x,mx.y),mx.z); if(t0<t1&&t0<.995){ if(vP.x<hi.x+.02&&vP.y>.05){ u=pj(vec3(lo.x+.1,vP.y,${(this.wb?this.wb.z+.95:0).toFixed(3)}+(vP.x-${Ie.toFixed(2)})*.7)); sh=.62; } else { u=pj(vec3(10.9+(vP.x-8.8)*.45,.72,5.3+(vP.z-5.2)*.5)); sh=.9; } } } ${x?"{ float a=n(vP.xz*vec2(5.,3.)+vec2(0.,uTime*.5))-.5, b=n(vP.xz*vec2(9.,6.)-vec2(uTime*.4,uTime*.3))-.5; u+=vec2(a*.5+b*.5,a+b*.6)*vec2(.0022,.0058); }":""} vec3 y=min(texture2D(map,clamp(u,vec2(.002,.006),vec2(.998,.996))).rgb,.96); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W)*sh,1.); }`}),h=this.pm0=f(!1),d=f(!0),p=new Set([...this.tr15||[],this.br,this.ch,this.hm,this.arrM,this.fl&&this.fl.mesh,this.fire.smoke,this.wbR,...(this.trebs||[]).map(x=>x.G),...this.doors||[]].filter(Boolean));this.S.children.forEach(x=>{if(!(p.has(x)||x.cloth||x.isPoints||x.isLight||x.isLineSegments)&&!(x.material&&x.material.uniforms&&x.material.uniforms.uShadow)){if(x.isMesh&&x.material&&x.material.isShaderMaterial||!this.o.siege&&x!==this.terM&&x.renderOrder!==1){x.visible=!1;return}x.traverse(m=>{m.isMesh&&(m._m=m.material,m.material=m.renderOrder===1&&m.material.transparent?d:h,m.castShadow=!1,m.matrixAutoUpdate=!1,m.updateMatrix())})}});{let x=this.sun.shadow;x.mapSize.set(2048,2048),x.map&&x.map.dispose(),x.map=null}(this.doors||[]).forEach(x=>x.traverse(m=>{m.isMesh&&(m._m=m.material,m.material=h)})),this.gp.uniforms.uPl.value=1,this.o.siege||this.fire.clear();{let x=this.fire.smoke.material;x.fragmentShader=x.fragmentShader.replace("vec4(c,","vec4(c*c*1.3,"),x.needsUpdate=!0,this.arrM.material.color.set("#6b6152"),this.wbR&&this.wbR.traverse(m=>{m.isMesh&&m.material.color&&(m.material=m.material.clone(),m.material.color.set("#787164"),m.material.envMapIntensity=.4)})}this.env.uTint.value.set(.52,.42,.31),this.o.siege?this.env.uSh.value.set(1.05,0,.16):this.env.uSh.value.set(1.04,0,.68),this.o.siege||this.trees15(),this.sun.intensity=5.2,this.sun.color.set("#ffd9a0"),this.S.environmentIntensity=.95,this.S.children.forEach(x=>{x.isHemisphereLight&&(x.intensity=2.3)}),this.az=this.az0,this.resize()}stop(t){this.stopU=Math.max(this.stopU||0,(this.rl||performance.now())+t)}shake(t,e){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;let i=Math.min(11,t/.016),n=this.rl||performance.now(),s=this.sk,o=s&&n<s.t0+s.ms?s.px*(1-(n-s.t0)/s.ms):0;i<o||(this.sk={px:i,ms:Math.max(120,e),t0:n})}punch(t,e,i,n,s,o){this.pn={x:t,z:e,k:i-1,t0:this.rl||performance.now(),a:n,b:s,c:o}}lens(t){let e=this.rl||0,i=0,n=0,s=0;if(this.pn){let x=this.pn,m=e-x.t0;i=m<x.a?lt(0,x.a,m):m<x.a+x.b?1:1-lt(0,x.c,m-x.a-x.b),m>x.a+x.b+x.c&&(this.pn=null)}if(this.sk){let x=this.sk,m=e-x.t0;if(m>x.ms)this.sk=null;else{let g=Math.pow(1-m/x.ms,1.6)*x.px*this.hh/1080*1.25;n=(Math.sin(m*.115)*.7+Math.sin(m*.071+2)*.5)*g*.6,s=Math.cos(m*.098)*g}}t=0;let o=this.cam,a=Math.max(1,this.zoom*(this.zv||1)*(this.pn?1+this.pn.k*i:1));o.clearViewOffset();let l=new B(this.pn?_t(this.tgt.x,this.pn.x,i*.8):this.tgt.x,0,this.pn?_t(this.tgt.z,this.pn.z,i*.8):this.tgt.z).project(o),c=1-1/a,u=this.freeX&&this.pl&&this.w/this.hh<this.pl.A?this.pl.A/(this.w/this.hh)-1/a:c,f=se(l.x,-u,u)+t*.02,h=se(l.y,-c,c)+t*.02,d=this.w,p=this.hh;o.setViewOffset(d*a,p*a,(d*a-d)/2+f*d*a/2,(p*a-p)/2-h*p*a/2,d,p),(n||s)&&(o.view.offsetX+=n,o.view.offsetY+=s,o.updateProjectionMatrix()),this.uPx.value=p*this.R.getPixelRatio()/(2*Math.tan(o.fov*Math.PI/360))*a}at15(t,e){let[i,n]=ye(t,e);return[i,this.ground0(i,n)+.12,n]}oil(t,e={}){let i=e.x||7.15,n=new $(e.c||"#1b120a");for(let a=0;a<150;a++){let l=ne+(a%3-1)*.42+(Math.random()-.5)*.16;this.emit({x:7.74-Math.random()*.08,y:1.92+Math.random()*.06,z:l,vx:-.42-Math.random()*.55,vy:-.25-Math.random()*.4,vz:(Math.random()-.5)*.14,g:5.2,c:a%7===0?new $("#6a4a22"):n,s:.045+Math.random()*.055,gs:-.01,a:1.9,t0:this.now+Math.random()*620,T:760})}this.cloud(7.62,1.75,ne,10,{k:.55,w:.2,h:.2,d:1.1,sp:.4,T:1300,up:.7,a:.4,col:["#d9d6cc","#f1eee6"]});let s=this.now,o=!1;this.tweens.push(a=>{let l=a-s;if(!o&&l>820){o=!0,Ni("splash",.6),this.shake(.05,260),[[0,-.42,1,.62],[-.3,.05,1.3,.8],[.1,.48,.95,.58],[-.62,-.34,.85,.48],[-.55,.5,.8,.46],[-.12,-.12,.9,.7]].forEach(([c,u,f,h],d)=>this.tf.push({x:i+c,y:this.ground0(i+c,ne+u)+.02,z:ne+u,w:f,h,row:1,sd:d*3.1+Math.random(),t0:a+d*70,T:4200-d*260,in:240}));for(let c=0;c<34;c++)this.emit({x:i+(Math.random()-.5)*1.1,y:.12,z:ne+(Math.random()-.5)*1.1,vx:(Math.random()-.5)*1.2,vy:.7+Math.random()*1.6,vz:(Math.random()-.5)*1,g:3.4,c:new $(["#ffb347","#ff7a1f"][c%2]),s:.03,gs:-.01,a:1,t0:a,T:700})}return o&&l<4600&&Math.random()<.5&&this.cloud(i+(Math.random()-.5)*.8,.45,ne+(Math.random()-.5)*.7,1,{k:.85,w:.2,h:.2,d:.2,sp:.25,T:2200,up:.95,a:.62,col:["#15110e","#2c2621"]}),l<4600})}arrowsTo(t,e,i,n){let s=this.units[t.id];if(!s)return n();s.mode="shoot",s.fT=this.now;let o=s.men.filter(l=>l.alive),a=this.now+150;for(let l=0;l<34;l++){let c=this.manPos(s,o[l%o.length]),u=e[l%e.length];this.arr.push({hot:l%4===0,x0:c[0],y0:c[1]+.3,z0:c[2],x1:u[0]+(Math.random()-.5)*.25,y1:u[1]+(Math.random()-.5)*.5,z1:u[2]+(Math.random()-.5)*.25,h:.9+Math.random()*.5,t0:a+Math.random()*180,T:i+120,stuck:0})}setTimeout(()=>{this.dis||n()},150+i+260),setTimeout(()=>{s.mode==="shoot"&&(s.mode="idle")},500+i)}climb(t,e,i){let n=this.units[t.id];if(!n)return i();let[s,o]=ye(...e),a=n.x,l=n.z,c=this.now;n.walking=!0,n.mode="walk";let u=this.manPos.bind(this);n.lift=0,this.tweens.push(f=>{let h=se((f-c)/1900,0,1);return h<.55?(n.x=_t(a,Ie-.35,h/.55),n.lift=lt(.05,.5,h)*xi):(n.x=_t(Ie-.35,s,(h-.55)/.45),n.z=_t(l,o,(h-.55)/.45),n.lift=0),h>=1&&(n.lift=0,n.walking=!1,n.mode="idle",i()),h<1})}objFlags(){this.o.objs&&(this.of=this.o.objs.map(([t,e,i])=>{let[n,s]=ye(...t.split(",").map(Number));return{k:t,mk:a=>{let l=this.flagMesh(a,i,1.35);return l.position.set(n+.3,this.ground0(n+.3,s-.3),s-.3),this.S.add(l),l},f:null,h:-1}}))}setObjs(t){this.of||this.objFlags(),(this.of||[]).forEach((e,i)=>{e.h!==t[i]&&(e.h=t[i],e.f&&this.S.remove(e.f),e.f=e.mk(t[i]==="L"?this.o.color(this.o.aO??1):t[i]==="R"?this.o.color(this.o.dO):"#8f8468"),this.now&&t[i]==="L"&&this.puff(e.f.position.x,e.f.position.z,10,"#d9c79a",1.2))})}haze(){if(this.pl){this.S.fog.near=60,this.S.fog.far=120,this.env.uFr.value.set(22,46);return}let t=this.d0/(this.zoom*(this.zv||1));this.S.fog.near=t+1.5,this.S.fog.far=t+19,this.env.uFr.value.set(this.S.fog.near,this.S.fog.far+3)}step(t){let e=this.rl?t-this.rl:0;this.rl&&this.stopU>this.rl&&(this.lost=(this.lost||0)+Math.min(e,this.stopU-this.rl)),this.rl=t;let i=t-(this.lost||0);for(let n of this.dead)if(n.f){let s=se((i-n.t0)/n.f.T,0,1);if(i>n.t0){let o=1-(1-s)*(1-s);n.x=n.f.x+n.f.dx*o,n.z=n.f.z+n.f.dz*o,n.y=Math.max(n.f.y+n.f.h*4*s*(1-s),s>=1?this.ground0(n.x,n.z):-9)}}super.step(i),this.after15(i),this.fl14&&this.fl14.forEach((n,s)=>n.intensity=1.5+Math.sin(t*.011+s*2)*.35+Math.sin(t*.027+s)*.25)}openNow(t){this.setBr(1),this.rehex(),t&&this.doors&&(this.doors.forEach(e=>{e.rotation.y=-e.s,e.rotation.z=-1.42,e.position.y=.05,e.traverse(i=>{i._m&&(i.material=i._m)})}),this.pl&&!this.dk&&(this.dk=new Ht(new Ue(1.36,1.2),new ci({color:"#0b0a08"})),this.dk.rotation.y=-Math.PI/2,this.dk.position.set(Ie+.1,.6,ne),this.S.add(this.dk)))}gateBreak(){if(super.gateBreak(),!!this.doors){this.stop(150),this.shake(10*.016,520),Ni("gate"),this.splinter(8,.6,ne,70),this.burst(7.55,ne,34,"#84694d",1.35),this.doors.forEach(t=>t.traverse(e=>{e._m&&(e.material=e._m)})),this.pl&&!this.dk&&(this.dk=new Ht(new Ue(1.36,1.2),new ci({color:"#0b0a08"})),this.dk.rotation.y=-Math.PI/2,this.dk.position.set(Ie+.1,.6,ne),this.S.add(this.dk));for(let t=0;t<26;t++)this.emit({x:7.75,y:.2+Math.random()*.6,z:3+(Math.random()-.5)*1.2,vx:-.4-Math.random()*1.8,vy:.8+Math.random()*1.8,vz:(Math.random()-.5)*1.6,g:5,c:new $(Math.random()<.5?"#6b4a34":"#3a2a20"),s:.05+Math.random()*.06,gs:0,a:1,t0:this.now,T:700+Math.random()*500})}}dispose(){super.dispose(),this.C&&this.C.dispose&&this.C.dispose(),this.envT&&this.envT.dispose();for(let t in Eo)Eo[t].dispose()}},xx={move:[jt("#5a6f86",.05),jt("#3d5166",.34)],deploy:[jt("#5a6f86",.1),jt("#3d5166",.42)]};gr.HL={_:[jt("#000",0),jt("#efe6c8",0)],move:[jt("#e6e2b4",.012),jt("#f6f0d0",.085)],path:[jt("#e2c266",.34),jt("#ffe9a8",.95)],attack:[jt("#b0392c",.26),jt("#ff6a50",.95)],current:[jt("#ffd873",.18),jt("#ffe08a",.95)],flank:[jt("#d9a83a",.4),jt("#ffd873",1)],rear:[jt("#b0392c",.48),jt("#ff7a5e",1)],facing:[jt("#e2bd5e",.34),jt("#ffe9a8",1)],threat:[jt("#a8382c",.2),jt("#b8483a",.22)],hill:[jt("#c6a559",.06),jt("#ffe19a",.55)],deploy:[jt("#e6e2b4",.07),jt("#f6f0d0",.16)]};gr.prototype.HLS=xx;window.BoardHQ=gr;Object.assign(gr.prototype,md);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
