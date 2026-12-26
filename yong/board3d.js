(()=>{var of=0,$c=1,af=2;var en=1,lf=2,pr=3,ss=0,fi=1,Ee=2,kn=0,rs=1,xo=2,jc=3,th=4,Mn=5;var On=100,cf=101,hf=102,uf=103,ff=104,df=200,os=201,pf=202,Af=203,Mo=204,yn=205,mf=206,gf=207,nl=208,vf=209,xf=210,Mf=211,yf=212,_f=213,wf=214,_a=0,wa=1,Ea=2,Js=3,ba=4,Sa=5,Ys=6,Ta=7,sl=0,Ef=1,bf=2,Ci=0,eh=1,ih=2,nh=3,sh=4,rh=5,oh=6,ah=7;var lh=300,zn=301,as=302,yo=303,_o=304,dn=1e3,un=1001,Ks=1002,Ge=1003,rl=1004;var ch=1005;var We=1006,Sf=1007;var Qi=1008;var Ii=1009,hh=1010,uh=1011,Ar=1012,ol=1013,nn=1014,Ei=1015,qe=1016,al=1017,ll=1018,bs=1020,fh=35902,dh=35899,ph=1021,Ah=1022,ni=1023,pn=1026,_n=1027,cl=1028,hl=1029,ls=1030,ul=1031;var fl=1033,wo=33776,Eo=33777,bo=33778,So=33779,dl=35840,pl=35841,Al=35842,ml=35843,gl=36196,vl=37492,xl=37496,Ml=37488,yl=37489,To=37490,_l=37491,wl=37808,El=37809,bl=37810,Sl=37811,Tl=37812,Cl=37813,Il=37814,Rl=37815,Bl=37816,Pl=37817,Fl=37818,Ll=37819,Hl=37820,Dl=37821,Ul=36492,Nl=36494,kl=36495,Ol=36283,zl=36284,Co=36285,Gl=36286;var Vr=2300,Ca=2301,xa=2302,Oc=2303,zc=2400,Gc=2401,Vc=2402;var Tf=3200;var Io=0,Cf=1,Ni="",Oe="srgb",Qr="srgb-linear",Wr="linear",Ce="srgb";var Ma=7680,mh=7681;var gh=517;var If=519,Rf=512,Bf=513,Pf=514,vh=515,Ff=516,Lf=517,xh=518,Mh=519,Hf=35044,sn=35048;var yh="300 es",Gi=2e3,Zs=2001;function np(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var sp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sp.Float16Array=Float16Array);function rp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function $s(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Df(){let r=$s("canvas");return r.style.display="block",r}var gu={},js=null;function _h(...r){let t="THREE."+r.shift();js?js("log",t,...r):console.log(t,...r)}function Uf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Xt(...r){r=Uf(r);let t="THREE."+r.shift();if(js)js("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Yt(...r){r=Uf(r);let t="THREE."+r.shift();if(js)js("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function fn(...r){let t=r.join(" ");t in gu||(gu[t]=!0,Xt(...r))}function Nf(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var kf={[_a]:_a,[Ea]:Ys,[ba]:ba,[Js]:Sa,[wa]:wa,[Ys]:Ea,[Ta]:Ta,[Sa]:Js},An=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},Ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vu=1234567,kr=Math.PI/180,tr=180/Math.PI;function Ss(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ai[r&255]+Ai[r>>8&255]+Ai[r>>16&255]+Ai[r>>24&255]+"-"+Ai[t&255]+Ai[t>>8&255]+"-"+Ai[t>>16&15|64]+Ai[t>>24&255]+"-"+Ai[e&63|128]+Ai[e>>8&255]+"-"+Ai[e>>16&255]+Ai[e>>24&255]+Ai[i&255]+Ai[i>>8&255]+Ai[i>>16&255]+Ai[i>>24&255]).toLowerCase()}function ue(r,t,e){return Math.max(t,Math.min(e,r))}function wh(r,t){return(r%t+t)%t}function op(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function ap(r,t,e){return r!==t?(e-r)/(t-r):0}function Or(r,t,e){return(1-e)*r+e*t}function lp(r,t,e,i){return Or(r,t,1-Math.exp(-e*i))}function cp(r,t=1){return t-Math.abs(wh(r,t*2)-t)}function hp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function up(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function fp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function dp(r,t){return r+Math.random()*(t-r)}function pp(r){return r*(.5-Math.random())}function Ap(r){r!==void 0&&(vu=r);let t=vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mp(r){return r*kr}function gp(r){return r*tr}function vp(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function xp(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Ro(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Mp(r,t,e,i,n){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),f=s((t-i)/2),u=o((t-i)/2),d=s((i-t)/2),p=o((i-t)/2);switch(n){case"XYX":r.set(a*h,l*f,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*f,a*c);break;case"ZXZ":r.set(l*f,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*p,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*p,a*c);break;case"ZYZ":r.set(l*p,l*d,a*h,a*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Eh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Of(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function zf(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Ts={DEG2RAD:kr,RAD2DEG:tr,generateUUID:Ss,clamp:ue,euclideanModulo:wh,mapLinear:op,inverseLerp:ap,lerp:Or,damp:lp,pingpong:cp,smoothstep:hp,smootherstep:up,randInt:fp,randFloat:dp,randFloatSpread:pp,seededRandom:Ap,degToRad:mp,radToDeg:gp,isPowerOfTwo:vp,ceilPowerOfTwo:xp,floorPowerOfTwo:Ro,setQuaternionFromProperEuler:Mp,normalize:zf,denormalize:Of},Rh=class Rh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rh.prototype.isVector2=!0;var rt=Rh,je=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=s[o+0],d=s[o+1],p=s[o+2],g=s[o+3];if(f!==g||l!==u||c!==d||h!==p){let A=l*u+c*d+h*p+f*g;A<0&&(u=-u,d=-d,p=-p,g=-g,A=-A);let m=1-a;if(A<.9995){let E=Math.acos(A),_=Math.sin(E);m=Math.sin(m*E)/_,a=Math.sin(a*E)/_,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+g*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+g*a;let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=s[o],u=s[o+1],d=s[o+2],p=s[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),f=a(s/2),u=l(i/2),d=l(n/2),p=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-n)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-n)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bh=class Bh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-s*n),f=2*(s*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=n+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pc.copy(this).projectOnVector(t),this.sub(pc)}reflect(t){return this.sub(pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bh.prototype.isVector3=!0;var N=Bh,pc=new N,xu=new je,Ph=class Ph{constructor(t,e,i,n,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],g=n[0],A=n[3],m=n[6],E=n[1],_=n[4],y=n[7],S=n[2],x=n[5],v=n[8];return s[0]=o*g+a*E+l*S,s[3]=o*A+a*_+l*x,s[6]=o*m+a*y+l*v,s[1]=c*g+h*E+f*S,s[4]=c*A+h*_+f*x,s[7]=c*m+h*y+f*v,s[2]=u*g+d*E+p*S,s[5]=u*A+d*_+p*x,s[8]=u*m+d*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*s,d=c*s-o*l,p=e*f+i*u+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=f*g,t[1]=(n*c-h*i)*g,t[2]=(a*i-n*o)*g,t[3]=u*g,t[4]=(h*e-n*l)*g,t[5]=(n*s-a*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var ne=Ph,Ac=new ne,Mu=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){let r={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ce&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(n.r=qs(n.r),n.g=qs(n.g),n.b=qs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ni?Wr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Qr]:{primaries:t,whitePoint:i,transfer:Wr,toXYZ:Mu,fromXYZ:yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:Mu,fromXYZ:yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),r}var ye=yp();function Ln(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ps,Ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ps===void 0&&(Ps=$s("canvas")),Ps.width=t.width,Ps.height=t.height;let n=Ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ps}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Ln(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ln(e[i]/255)*255):e[i]=Ln(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_p=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(mc(n[o].image)):s.push(mc(n[o]))}else s=mc(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function mc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ia.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var wp=0,gc=new N,gi=class r extends An{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=un,n=un,s=We,o=Qi,a=ni,l=Ii,c=r.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Ss(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dn:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case Ks:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dn:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case Ks:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=lh;gi.DEFAULT_ANISOTROPY=1;var Fh=class Fh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],g=l[2],A=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-A)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+A)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,S=(m+1)/2,x=(h+u)/4,v=(f+g)/4,M=(p+A)/4;return _>y&&_>S?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=x/i,s=v/i):y>S?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=x/n,s=M/n):S<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(S),i=v/s,n=M/s),this.set(i,n,s,e),this}let E=Math.sqrt((A-p)*(A-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(A-p)/E,this.y=(f-g)/E,this.z=(u-h)/E,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fh.prototype.isVector4=!0;var me=Fh,Ra=class extends An{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new gi({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new er(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Ra{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xr=class extends gi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends gi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var il=class il{constructor(t,e,i,n,s,o,a,l,c,h,f,u,d,p,g,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,h,f,u,d,p,g,A)}set(t,e,i,n,s,o,a,l,c,h,f,u,d,p,g,A){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=g,m[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new il().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Fs.setFromMatrixColumn(t,0).length(),s=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u+g*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u-g*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,g=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-g*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,bp)}lookAt(t,e,i){let n=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Yn.crossVectors(i,Pi),Yn.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Yn.crossVectors(i,Pi)),Yn.normalize(),zo.crossVectors(Pi,Yn),n[0]=Yn.x,n[4]=zo.x,n[8]=Pi.x,n[1]=Yn.y,n[5]=zo.y,n[9]=Pi.y,n[2]=Yn.z,n[6]=zo.z,n[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],g=i[6],A=i[10],m=i[14],E=i[3],_=i[7],y=i[11],S=i[15],x=n[0],v=n[4],M=n[8],b=n[12],w=n[1],T=n[5],I=n[9],C=n[13],R=n[2],F=n[6],L=n[10],H=n[14],z=n[3],O=n[7],Q=n[11],et=n[15];return s[0]=o*x+a*w+l*R+c*z,s[4]=o*v+a*T+l*F+c*O,s[8]=o*M+a*I+l*L+c*Q,s[12]=o*b+a*C+l*H+c*et,s[1]=h*x+f*w+u*R+d*z,s[5]=h*v+f*T+u*F+d*O,s[9]=h*M+f*I+u*L+d*Q,s[13]=h*b+f*C+u*H+d*et,s[2]=p*x+g*w+A*R+m*z,s[6]=p*v+g*T+A*F+m*O,s[10]=p*M+g*I+A*L+m*Q,s[14]=p*b+g*C+A*H+m*et,s[3]=E*x+_*w+y*R+S*z,s[7]=E*v+_*T+y*F+S*O,s[11]=E*M+_*I+y*L+S*Q,s[15]=E*b+_*C+y*H+S*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],g=t[7],A=t[11],m=t[15],E=l*d-c*u,_=a*d-c*f,y=a*u-l*f,S=o*d-c*h,x=o*u-l*h,v=o*f-a*h;return e*(g*E-A*_+m*y)-i*(p*E-A*S+m*x)+n*(p*_-g*S+m*v)-s*(p*y-g*x+A*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(s*h-a*l)+n*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],g=t[13],A=t[14],m=t[15],E=e*a-i*o,_=e*l-n*o,y=e*c-s*o,S=i*l-n*a,x=i*c-s*a,v=n*c-s*l,M=h*g-f*p,b=h*A-u*p,w=h*m-d*p,T=f*A-u*g,I=f*m-d*g,C=u*m-d*A,R=E*C-_*I+y*T+S*w-x*b+v*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return t[0]=(a*C-l*I+c*T)*F,t[1]=(n*I-i*C-s*T)*F,t[2]=(g*v-A*x+m*S)*F,t[3]=(u*x-f*v-d*S)*F,t[4]=(l*w-o*C-c*b)*F,t[5]=(e*C-n*w+s*b)*F,t[6]=(A*y-p*v-m*_)*F,t[7]=(h*v-u*y+d*_)*F,t[8]=(o*I-a*w+c*M)*F,t[9]=(i*w-e*I-s*M)*F,t[10]=(p*x-g*y+m*E)*F,t[11]=(f*y-h*x-d*E)*F,t[12]=(a*b-o*T-l*M)*F,t[13]=(e*T-i*b+n*M)*F,t[14]=(g*_-p*S-A*E)*F,t[15]=(h*S-f*_+u*E)*F,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,f=a+a,u=s*c,d=s*h,p=s*f,g=o*h,A=o*f,m=a*f,E=l*c,_=l*h,y=l*f,S=i.x,x=i.y,v=i.z;return n[0]=(1-(g+m))*S,n[1]=(d+y)*S,n[2]=(p-_)*S,n[3]=0,n[4]=(d-y)*x,n[5]=(1-(u+m))*x,n[6]=(A+E)*x,n[7]=0,n[8]=(p+_)*v,n[9]=(A-E)*v,n[10]=(1-(u+g))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=Fs.set(n[0],n[1],n[2]).length(),a=Fs.set(n[4],n[5],n[6]).length(),l=Fs.set(n[8],n[9],n[10]).length();s<0&&(o=-o),Ji.copy(this);let c=1/o,h=1/a,f=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=f,Ji.elements[9]*=f,Ji.elements[10]*=f,e.setFromRotationMatrix(Ji),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,s,o,a=Gi,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===Gi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Zs)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=Gi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===Gi)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===Zs)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};il.prototype.isMatrix4=!0;var $t=il,Fs=new N,Ji=new $t,Ep=new N(0,0,0),bp=new N(1,1,1),Yn=new N,zo=new N,Pi=new N,_u=new $t,wu=new je,hi=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wu.setFromEuler(this),this.setFromQuaternion(wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sp=0,Eu=new N,Ls=new je,Cn=new $t,Go=new N,Br=new N,Tp=new N,Cp=new je,bu=new N(1,0,0),Su=new N(0,1,0),Tu=new N(0,0,1),Cu={type:"added"},Ip={type:"removed"},Hs={type:"childadded",child:null},vc={type:"childremoved",child:null},xc=!0,Mc=!0,vi=class r extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new N,e=new hi,i=new je,n=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new $t},normalMatrix:{value:new ne}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=xc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(Su,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(Su,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Go.copy(t):Go.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Br,Go,this.up):Cn.lookAt(Go,Br,this.up),this.quaternion.setFromRotationMatrix(Cn),n&&(Cn.extractRotation(n.matrixWorld),Ls.setFromRotationMatrix(Cn),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),vc.child=t,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=t}};vi.DEFAULT_UP=new N(0,1,0);var Re=class extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let A=e.getJointPose(g,i),m=this._getHandJoint(c,g);A!==null&&(m.matrix.fromArray(A.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=A.radius),m.visible=A!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ps={h:0,s:0,l:0};function yc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var K=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ye.workingColorSpace){if(t=wh(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=yc(o,s,t+1/3),this.g=yc(o,s,t),this.b=yc(o,s,t-1/3)}return ye.colorSpaceToWorking(this,n),this}setStyle(t,e=Oe){function i(s){s!==void 0&&parseFloat(s)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=Gf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ye.workingToColorSpace(mi.copy(this),t),Math.round(ue(mi.r*255,0,255))*65536+Math.round(ue(mi.g*255,0,255))*256+Math.round(ue(mi.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(mi.copy(this),e);let i=mi.r,n=mi.g,s=mi.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(n-s)/f+(n<s?6:0);break;case n:l=(s-i)/f+2;break;case s:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(mi.copy(this),e),t.r=mi.r,t.g=mi.g,t.b=mi.b,t}getStyle(t=Oe){ye.workingToColorSpace(mi.copy(this),t);let e=mi.r,i=mi.g,n=mi.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(ps),Yi.s===0&&(Yi.h=ps.h),ps.s===0&&(ps.h=Yi.h);let i=Or(Yi.h,ps.h,e),n=Or(Yi.s,ps.s,e),s=Or(Yi.l,ps.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new K;K.NAMES=Gf;var Jr=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new K(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hn=class extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ki=new N,In=new N,_c=new N,Rn=new N,Ds=new N,Us=new N,Iu=new N,wc=new N,Ec=new N,bc=new N,Sc=new me,Tc=new me,Cc=new me,Yr=class r{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ki.subVectors(t,e),n.cross(Ki);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ki.subVectors(n,e),In.subVectors(i,e),_c.subVectors(t,e);let o=Ki.dot(Ki),a=Ki.dot(In),l=Ki.dot(_c),c=In.dot(In),h=In.dot(_c),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Rn.x),l.addScaledVector(o,Rn.y),l.addScaledVector(a,Rn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return Sc.setScalar(0),Tc.setScalar(0),Cc.setScalar(0),Sc.fromBufferAttribute(t,e),Tc.fromBufferAttribute(t,i),Cc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Sc,s.x),o.addScaledVector(Tc,s.y),o.addScaledVector(Cc,s.z),o}static isFrontFacing(t,e,i,n){return Ki.subVectors(i,e),In.subVectors(t,e),Ki.cross(In).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Ki.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;Ds.subVectors(n,i),Us.subVectors(s,i),wc.subVectors(t,i);let l=Ds.dot(wc),c=Us.dot(wc);if(l<=0&&c<=0)return e.copy(i);Ec.subVectors(t,n);let h=Ds.dot(Ec),f=Us.dot(Ec);if(h>=0&&f<=h)return e.copy(n);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ds,o);bc.subVectors(t,s);let d=Ds.dot(bc),p=Us.dot(bc);if(p>=0&&d<=p)return e.copy(s);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Us,a);let A=h*p-d*f;if(A<=0&&f-h>=0&&d-p>=0)return Iu.subVectors(s,n),a=(f-h)/(f-h+(d-p)),e.copy(n).addScaledVector(Iu,a);let m=1/(A+g+u);return o=g*m,a=u*m,e.copy(i).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zi):Zi.fromBufferAttribute(s,o),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vo.copy(i.boundingBox)),Vo.applyMatrix4(t.matrixWorld),this.union(Vo)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pr),Qo.subVectors(this.max,Pr),Ns.subVectors(t.a,Pr),ks.subVectors(t.b,Pr),Os.subVectors(t.c,Pr),!Ic(Bp,Ns,ks,Os,Qo)))return!1;Kn.subVectors(ks,Ns),Zn.subVectors(Os,ks),As.subVectors(Ns,Os);let e=[0,-Kn.z,Kn.y,0,-Zn.z,Zn.y,0,-As.z,As.y,Kn.z,0,-Kn.x,Zn.z,0,-Zn.x,As.z,0,-As.x,-Kn.y,Kn.x,0,-Zn.y,Zn.x,0,-As.y,As.x,0];return Ic(e,Ns,ks,Os,Qo)?(Wo.crossVectors(Kn,Zn),e=[Wo.x,Wo.y,Wo.z],Ic(e,Ns,ks,Os,Qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bn=[new N,new N,new N,new N,new N,new N,new N,new N],Zi=new N,Vo=new mn,Ns=new N,ks=new N,Os=new N,Kn=new N,Zn=new N,As=new N,Pr=new N,Qo=new N,Wo=new N,ms=new N,Bp=[1,0,0,0,1,0,0,0,1];function Ic(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){ms.fromArray(r,s);let a=n.x*Math.abs(ms.x)+n.y*Math.abs(ms.y)+n.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=i.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $e=new N,Xo=new rt,Pp=0,ge=class extends An{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hf,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=t!==void 0?Eh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Of(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zf(t,this.array)}};var Kr=class extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zr=class extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Fp=new mn,Fr=new N,Rc=new N,gn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Fp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Fr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Rc)),this.expandByPoint(Fr.copy(t.center).sub(Rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lp=0,zi=new $t,Bc=new vi,zs=new N,Fi=new mn,Lr=new mn,cn=new N,qo=new N,Jo=new N,ce=class r extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(np(t)?Zr:Kr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ne().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,i){return zi.makeTranslation(t,e,i),this.applyMatrix4(zi),this}scale(t,e,i){return zi.makeScale(t,e,i),this.applyMatrix4(zi),this}lookAt(t){return Bc.lookAt(t),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Fi.setFromBufferAttribute(s),this.morphTargetsRelative?(qo.addVectors(this.boundingBox.min,Fi.min),Jo.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(qo),this.boundingBox.expandByPoint(Jo)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(qo.addVectors(Fi.min,Lr.min),Jo.addVectors(Fi.max,Lr.max),Fi.expandByPoint(qo),Fi.expandByPoint(Jo)):(Fi.expandByPoint(Lr.min),Fi.expandByPoint(Lr.max))}Fi.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)cn.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(cn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(t,c),cn.add(zs)),n=Math.max(n,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let b=0;b<i.count;b++)a[b]=new N,l[b]=new N;let h=new N,f=new N,u=new N,d=new rt,p=new rt,g=new rt,A=new N,m=new N;function E(b,w,T){c[b]=c[w]=c[T]=1,h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,w),u.fromBufferAttribute(i,T),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,T),f.sub(h),u.sub(h),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(A.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(I),a[b].add(A),a[w].add(A),a[T].add(A),l[b].add(m),l[w].add(m),l[T].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let b=0,w=_.length;b<w;++b){let T=_[b],I=T.start,C=T.count;for(let R=I,F=Math.min(t.count,I+C);R<F;R+=3)E(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new N,S=new N,x=new N,v=new N;function M(b){x.fromBufferAttribute(n,b),v.copy(x);let w=a[b];y.copy(w),y.sub(x.multiplyScalar(x.dot(w))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),S.crossVectors(v,w);let I=S.dot(l[b])<0?-1:1;o.setXYZW(b,y.x,y.y,y.z,I)}for(let b=0,w=i.count;b<w;++b)c[b]&&M(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let n=new N,s=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),g=t.getX(u+1),A=t.getX(u+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,A),h.subVectors(o,s),f.subVectors(n,s),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,A),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(A,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),f.subVectors(n,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let g=0,A=l.length;g<A;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new ge(u,h,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pc=new N,Hp=new N,Dp=new ne,$i=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Pc.subVectors(i,e).cross(Hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Pc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dp.getNormalMatrix(t),n=this.coplanarPoint(Pc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Up=0,ji=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=rs,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=yn,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new K().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new $i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pn=new N,Fc=new N,Yo=new N,Ko=new N,nr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Fc.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),Ko.copy(this.origin).sub(Fc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Yo),a=Ko.dot(this.direction),l=-Ko.dot(Yo),c=Ko.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=s*h,f>=0)if(u>=-p)if(u<=p){let g=1/h;f*=g,u*=g,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Fc).addScaledVector(Yo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Pn.subVectors(t.center,this.origin);let i=Pn.dot(this.direction),n=Pn.dot(Pn)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,i,n,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,g=e.y-o.y,A=e.z-o.z,m=i.x-o.x,E=i.y-o.y,_=i.z-o.z,y=Math.abs(l),S=Math.abs(c),x=Math.abs(h),v,M,b,w,T,I,C,R,F,L,H,z;if(y>=S&&y>=x?(b=l,I=f,F=p,z=m,l>=0?(v=c,M=h,w=u,T=d,C=g,R=A,L=E,H=_):(v=h,M=c,w=d,T=u,C=A,R=g,L=_,H=E)):S>=x?(b=c,I=u,F=g,z=E,c>=0?(v=h,M=l,w=d,T=f,C=A,R=p,L=_,H=m):(v=l,M=h,w=f,T=d,C=p,R=A,L=m,H=_)):(b=h,I=d,F=A,z=_,h>=0?(v=l,M=c,w=f,T=u,C=p,R=g,L=m,H=E):(v=c,M=l,w=u,T=f,C=g,R=p,L=E,H=m)),b===0)return null;let O=v/b,Q=M/b,et=1/b,ot=w-O*I,Dt=T-Q*I,J=C-O*F,dt=R-Q*F,bt=L-O*z,Pt=H-Q*z,ht=bt*dt-Pt*J,Lt=ot*Pt-Dt*bt,we=J*Dt-dt*ot;if(n){if(ht<0||Lt<0||we<0)return null}else if((ht<0||Lt<0||we<0)&&(ht>0||Lt>0||we>0))return null;let Qt=ht+Lt+we;if(Qt===0)return null;let ae=et*(ht*I+Lt*F+we*z);return(Qt>0?ae<0:ae>0)?null:this.at(ae/Qt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ui=class extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ru=new $t,gs=new nr,Zo=new gn,Bu=new N,$o=new N,jo=new N,ta=new N,Pu=new N,Fu=new N,Lu=new N,ea=new rt,ia=new rt,na=new rt,Lc=new me,sa=new me,Hu=new N,ra=new N,kt=class extends vi{constructor(t=new ce,e=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){sa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Lc.fromBufferAttribute(o[c],e),a?sa.addScaledVector(Lc,f):sa.addScaledVector(Lc.sub(i),f))}i.add(sa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(s),gs.copy(t.ray).recast(t.near),!(Zo.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Zo,Bu)===null||gs.origin.distanceToSquared(Bu)>(t.far-t.near)**2))&&(Ru.copy(s).invert(),gs.copy(t.ray).applyMatrix4(Ru),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let A=u[p],m=o[A.materialIndex],E=Math.max(A.start,d.start),_=Math.min(a.count,Math.min(A.start+A.count,d.start+d.count));for(let y=E,S=_;y<S;y+=3){let x=a.getX(y),v=a.getX(y+1),M=a.getX(y+2);n=oa(this,m,t,i,c,h,f,x,v,M),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=A.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let A=p,m=g;A<m;A+=3){let E=a.getX(A),_=a.getX(A+1),y=a.getX(A+2);n=oa(this,o,t,i,c,h,f,E,_,y),n&&(n.faceIndex=Math.floor(A/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let A=u[p],m=o[A.materialIndex],E=Math.max(A.start,d.start),_=Math.min(l.count,Math.min(A.start+A.count,d.start+d.count));for(let y=E,S=_;y<S;y+=3){let x=y,v=y+1,M=y+2;n=oa(this,m,t,i,c,h,f,x,v,M),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=A.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let A=p,m=g;A<m;A+=3){let E=A,_=A+1,y=A+2;n=oa(this,o,t,i,c,h,f,E,_,y),n&&(n.faceIndex=Math.floor(A/3),e.push(n))}}}};function Np(r,t,e,i,n,s,o,a){let l;if(t.side===fi?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===ss,a),l===null)return null;ra.copy(a),ra.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:r}}function oa(r,t,e,i,n,s,o,a,l,c){r.getVertexAttribute("position",a,$o),r.getVertexAttribute("position",l,jo),r.getVertexAttribute("position",c,ta);let h=Np(r,t,e,i,$o,jo,ta,Hu);if(h){let f=new N;Yr.getBarycoord(Hu,$o,jo,ta,f),n&&(r.getVertexAttribute("uv",a,ea),r.getVertexAttribute("uv",l,ia),r.getVertexAttribute("uv",c,na),h.uv=new rt().addScaledVector(ea,f.x).addScaledVector(ia,f.y).addScaledVector(na,f.z)),s&&(r.getVertexAttribute("uv1",a,ea),r.getVertexAttribute("uv1",l,ia),r.getVertexAttribute("uv1",c,na),h.uv1=new rt().addScaledVector(ea,f.x).addScaledVector(ia,f.y).addScaledVector(na,f.z)),o&&(r.getVertexAttribute("normal",a,Pu),r.getVertexAttribute("normal",l,Fu),r.getVertexAttribute("normal",c,Lu),h.normal=new N().addScaledVector(Pu,f.x).addScaledVector(Fu,f.y).addScaledVector(Lu,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};Yr.getNormal($o,jo,ta,u.normal),h.face=u,h.barycoord=f}return h}var Li=class extends gi{constructor(t=null,e=1,i=1,n,s,o,a,l,c=Ge,h=Ge,f,u){super(null,o,a,l,c,h,n,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class extends ge{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new $t,Du=new $t,aa=[],Uu=new mn,kp=new $t,Hr=new kt,Dr=new gn,_i=class extends kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,kp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gs),Uu.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gs),Dr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(i),t.ray.intersectsSphere(Dr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Gs),Du.multiplyMatrices(i,Gs),Hr.matrixWorld=Du,Hr.raycast(t,aa);for(let o=0,a=aa.length;o<a;o++){let l=aa[o];l.instanceId=s,l.object=this,e.push(l)}aa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(n*this.count),n,this.count,cl,Ei));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vs=new gn,Op=new rt(.5,.5),la=new N,jn=class{constructor(t=new $i,e=new $i,i=new $i,n=new $i,s=new $i,o=new $i){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let n=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],p=s[8],g=s[9],A=s[10],m=s[11],E=s[12],_=s[13],y=s[14],S=s[15];if(n[0].setComponents(c-o,d-h,m-p,S-E).normalize(),n[1].setComponents(c+o,d+h,m+p,S+E).normalize(),n[2].setComponents(c+a,d+f,m+g,S+_).normalize(),n[3].setComponents(c-a,d-f,m-g,S-_).normalize(),i)n[4].setComponents(l,u,A,y).normalize(),n[5].setComponents(c-l,d-u,m-A,S-y).normalize();else if(n[4].setComponents(c-l,d-u,m-A,S-y).normalize(),e===Gi)n[5].setComponents(c+l,d+u,m+A,S+y).normalize();else if(e===Zs)n[5].setComponents(l,u,A,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=Op.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(la.x=n.normal.x>0?t.max.x:t.min.x,la.y=n.normal.y>0?t.max.y:t.min.y,la.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nu=new $t,Pa=class r{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];Nu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new jn),i[n].setFromProjectionMatrix(Nu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new jn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var sr=class extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new K(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fa=new N,La=new N,ku=new $t,Ur=new nr,ca=new gn,Hc=new N,Ou=new N,Ha=class extends vi{constructor(t=new ce,e=new sr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Fa.fromBufferAttribute(e,n-1),La.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Fa.distanceTo(La);t.setAttribute("lineDistance",new Bt(i,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(n),ca.radius+=s,t.ray.intersectsSphere(ca)===!1)return;ku.copy(n).invert(),Ur.copy(t.ray).applyMatrix4(ku);let a=s/n.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,A=p-1;g<A;g+=c){let m=h.getX(g),E=h.getX(g+1),_=ha(this,t,Ur,l,m,E,g);_&&e.push(_)}if(this.isLineLoop){let g=h.getX(p-1),A=h.getX(d),m=ha(this,t,Ur,l,g,A,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,A=p-1;g<A;g+=c){let m=ha(this,t,Ur,l,g,g+1,g);m&&e.push(m)}if(this.isLineLoop){let g=ha(this,t,Ur,l,p-1,d,p-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ha(r,t,e,i,n,s,o){let a=r.geometry.attributes.position;if(Fa.fromBufferAttribute(a,n),La.fromBufferAttribute(a,s),e.distanceSqToSegment(Fa,La,Hc,Ou)>i)return;Hc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Hc);if(!(c<t.near||c>t.far))return{distance:c,point:Ou.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var zu=new N,Gu=new N,$r=class extends Ha{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)zu.fromBufferAttribute(e,n),Gu.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+zu.distanceTo(Gu);t.setAttribute("lineDistance",new Bt(i,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Da=class extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new K(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vu=new $t,Qc=new nr,ua=new gn,fa=new N,jr=class extends vi{constructor(t=new ce,e=new Da){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(n),ua.radius+=s,t.ray.intersectsSphere(ua)===!1)return;Vu.copy(n).invert(),Qc.copy(t.ray).applyMatrix4(Vu);let a=s/n.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,g=d;p<g;p++){let A=c.getX(p);fa.fromBufferAttribute(f,A),Qu(fa,A,l,n,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,g=d;p<g;p++)fa.fromBufferAttribute(f,p),Qu(fa,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Qu(r,t,e,i,n,s,o){let a=Qc.distanceSqToPoint(r);if(a<e){let l=new N;Qc.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var to=class extends gi{constructor(t=[],e=zn,i,n,s,o,a,l,c,h){super(t,e,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vn=class extends gi{constructor(t,e,i,n,s,o,a,l,c){super(t,e,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends gi{constructor(t,e,i=nn,n,s,o,a=Ge,l=Ge,c,h=pn,f=1){if(h!==pn&&h!==_n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},eo=class extends Dn{constructor(t,e=nn,i=zn,n,s,o=Ge,a=Ge,l,c=pn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},io=class extends gi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gt=class r extends ce{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2));function p(g,A,m,E,_,y,S,x,v,M,b){let w=y/v,T=S/M,I=y/2,C=S/2,R=x/2,F=v+1,L=M+1,H=0,z=0,O=new N;for(let Q=0;Q<L;Q++){let et=Q*T-C;for(let ot=0;ot<F;ot++){let Dt=ot*w-I;O[g]=Dt*E,O[A]=et*_,O[m]=R,c.push(O.x,O.y,O.z),O[g]=0,O[A]=0,O[m]=x>0?1:-1,h.push(O.x,O.y,O.z),f.push(ot/v),f.push(1-Q/M),H+=1}}for(let Q=0;Q<M;Q++)for(let et=0;et<v;et++){let ot=u+et+F*Q,Dt=u+et+F*(Q+1),J=u+(et+1)+F*(Q+1),dt=u+(et+1)+F*Q;l.push(ot,Dt,dt),l.push(Dt,J,dt),z+=6}a.addGroup(d,z,b),d+=z,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var no=class r extends ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new N,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Le=class r extends ce{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],f=[],u=[],d=[],p=0,g=[],A=i/2,m=0;E(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2));function E(){let y=new N,S=new N,x=0,v=(e-t)/i;for(let M=0;M<=s;M++){let b=[],w=M/s,T=w*(e-t)+t;for(let I=0;I<=n;I++){let C=I/n,R=C*l+a,F=Math.sin(R),L=Math.cos(R);S.x=T*F,S.y=-w*i+A,S.z=T*L,f.push(S.x,S.y,S.z),y.set(F,v,L).normalize(),u.push(y.x,y.y,y.z),d.push(C,1-w),b.push(p++)}g.push(b)}for(let M=0;M<n;M++)for(let b=0;b<s;b++){let w=g[b][M],T=g[b+1][M],I=g[b+1][M+1],C=g[b][M+1];(t>0||b!==0)&&(h.push(w,T,C),x+=3),(e>0||b!==s-1)&&(h.push(T,I,C),x+=3)}c.addGroup(m,x,0),m+=x}function _(y){let S=p,x=new rt,v=new N,M=0,b=y===!0?t:e,w=y===!0?1:-1;for(let I=1;I<=n;I++)f.push(0,A*w,0),u.push(0,w,0),d.push(.5,.5),p++;let T=p;for(let I=0;I<=n;I++){let R=I/n*l+a,F=Math.cos(R),L=Math.sin(R);v.x=b*L,v.y=A*w,v.z=b*F,f.push(v.x,v.y,v.z),u.push(0,w,0),x.x=F*.5+.5,x.y=L*.5*w+.5,d.push(x.x,x.y),p++}for(let I=0;I<n;I++){let C=S+I,R=T+I;y===!0?h.push(R,R+1,C):h.push(R+1,R,C),M+=3}c.addGroup(m,M,y===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ti=class r extends Le{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ua=class r extends ce{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(s.slice(),3)),this.setAttribute("uv",new Bt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let _=new N,y=new N,S=new N;for(let x=0;x<e.length;x+=3)d(e[x+0],_),d(e[x+1],y),d(e[x+2],S),l(_,y,S,E)}function l(E,_,y,S){let x=S+1,v=[];for(let M=0;M<=x;M++){v[M]=[];let b=E.clone().lerp(y,M/x),w=_.clone().lerp(y,M/x),T=x-M;for(let I=0;I<=T;I++)I===0&&M===x?v[M][I]=b:v[M][I]=b.clone().lerp(w,I/T)}for(let M=0;M<x;M++)for(let b=0;b<2*(x-M)-1;b++){let w=Math.floor(b/2);b%2===0?(u(v[M][w+1]),u(v[M+1][w]),u(v[M][w])):(u(v[M][w+1]),u(v[M+1][w+1]),u(v[M+1][w]))}}function c(E){let _=new N;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(E),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function h(){let E=new N;for(let _=0;_<s.length;_+=3){E.x=s[_+0],E.y=s[_+1],E.z=s[_+2];let y=A(E)/2/Math.PI+.5,S=m(E)/Math.PI+.5;o.push(y,1-S)}p(),f()}function f(){for(let E=0;E<o.length;E+=6){let _=o[E+0],y=o[E+2],S=o[E+4],x=Math.max(_,y,S),v=Math.min(_,y,S);x>.9&&v<.1&&(_<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),S<.2&&(o[E+4]+=1))}}function u(E){s.push(E.x,E.y,E.z)}function d(E,_){let y=E*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){let E=new N,_=new N,y=new N,S=new N,x=new rt,v=new rt,M=new rt;for(let b=0,w=0;b<s.length;b+=9,w+=6){E.set(s[b+0],s[b+1],s[b+2]),_.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),x.set(o[w+0],o[w+1]),v.set(o[w+2],o[w+3]),M.set(o[w+4],o[w+5]),S.copy(E).add(_).add(y).divideScalar(3);let T=A(S);g(x,w+0,E,T),g(v,w+2,_,T),g(M,w+4,y,T)}}function g(E,_,y,S){S<0&&E.x===1&&(o[_]=E.x-1),y.x===0&&y.z===0&&(o[_]=S/2/Math.PI+.5)}function A(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);let h=i[n],u=i[n+1]-h,d=(o-h)/u;return(n+d)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),l=e||(o.isVector2?new rt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,n=[],s=[],o=[],a=new N,l=new $t;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),f=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ue(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(n[d],s[d])}if(e===!0){let d=Math.acos(ue(s[0].dot(s[t]),-1,1));d/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),o[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},rr=class extends Hi{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Na=class extends rr{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let r=0,t=0,e=0,i=0;function n(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,n(o,a,u,d)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+i*a}}}var Wu=new N,Xu=new N,Dc=new bh,Uc=new bh,Nc=new bh,or=class extends Hi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new N){let i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%s]:(Xu.subVectors(n[0],n[1]).add(n[0]),c=Xu);let f=n[a%s],u=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(Wu.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Wu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),A=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),A<1e-4&&(A=g),Dc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,g,A),Uc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,g,A),Nc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,g,A)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Uc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Nc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Dc.calc(l),Uc.calc(l),Nc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new N().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qu(r,t,e,i,n){let s=(i-t)*.5,o=(n-e)*.5,a=r*r,l=r*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*r+e}function zp(r,t){let e=1-r;return e*e*t}function Gp(r,t){return 2*(1-r)*r*t}function Vp(r,t){return r*r*t}function zr(r,t,e,i){return zp(r,t)+Gp(r,e)+Vp(r,i)}function Qp(r,t){let e=1-r;return e*e*e*t}function Wp(r,t){let e=1-r;return 3*e*e*r*t}function Xp(r,t){return 3*(1-r)*r*r*t}function qp(r,t){return r*r*r*t}function Gr(r,t,e,i,n){return Qp(r,t)+Wp(r,e)+Xp(r,i)+qp(r,n)}var so=class extends Hi{constructor(t=new rt,e=new rt,i=new rt,n=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new rt){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Gr(t,n.x,s.x,o.x,a.x),Gr(t,n.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends Hi{constructor(t=new N,e=new N,i=new N,n=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new N){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Gr(t,n.x,s.x,o.x,a.x),Gr(t,n.y,s.y,o.y,a.y),Gr(t,n.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ro=class extends Hi{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ar=class extends Hi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends Hi{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(zr(t,n.x,s.x,o.x),zr(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends Hi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(zr(t,n.x,s.x,o.x),zr(t,n.y,s.y,o.y),zr(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],f=n[o>n.length-3?n.length-1:o+2];return i.set(qu(a,l.x,c.x,h.x,f.x),qu(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new rt().fromArray(n))}return this}},Oa=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:or,CubicBezierCurve:so,CubicBezierCurve3:ka,EllipseCurve:rr,LineCurve:ro,LineCurve3:ar,QuadraticBezierCurve:oo,QuadraticBezierCurve3:ao,SplineCurve:lo}),za=class extends Hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Oa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ms=class extends za{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ro(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new oo(this.currentPoint.clone(),new rt(t,e),new rt(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){let a=new so(this.currentPoint.clone(),new rt(t,e),new rt(i,n),new rt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new lo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,o,a,l),this}absellipse(t,e,i,n,s,o,a,l){let c=new rr(t,e,i,n,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ys=class extends Ms{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Ms().fromJSON(n))}return this}};function Jp(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=Vf(r,0,n,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=jp(r,t,s,e)),r.length>80*e){a=r[0],l=r[1];let h=a,f=l;for(let u=e;u<n;u+=e){let d=r[u],p=r[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return co(s,o,e,a,l,c,0),o}function Vf(r,t,e,i,n){let s;if(n===hA(r,t,e,i)>0)for(let o=t;o<e;o+=i)s=Ju(o/i|0,r[o],r[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Ju(o/i|0,r[o],r[o+1],s);return s&&lr(s,s.next)&&(uo(s),s=s.next),s}function _s(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(lr(e,e.next)||ze(e.prev,e,e.next)===0)){if(uo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function co(r,t,e,i,n,s,o){if(!r)return;!o&&s&&sA(r,i,n,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Kp(r,i,n,s):Yp(r)){t.push(l.i,r.i,c.i),uo(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Zp(_s(r),t),co(r,t,e,i,n,s,2)):o===2&&$p(r,t,e,i,n,s):co(_s(r),t,e,i,n,s,1);break}}}function Yp(r){let t=r.prev,e=r,i=r.next;if(ze(t,e,i)>=0)return!1;let n=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,s,o),f=Math.min(a,l,c),u=Math.max(n,s,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Nr(n,a,s,l,o,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Kp(r,t,e,i){let n=r.prev,s=r,o=r.next;if(ze(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,h=n.y,f=s.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),g=Math.max(a,l,c),A=Math.max(h,f,u),m=Wc(d,p,t,e,i),E=Wc(g,A,t,e,i),_=r.prevZ,y=r.nextZ;for(;_&&_.z>=m&&y&&y.z<=E;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=A&&_!==n&&_!==o&&Nr(a,h,l,f,c,u,_.x,_.y)&&ze(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=g&&y.y>=p&&y.y<=A&&y!==n&&y!==o&&Nr(a,h,l,f,c,u,y.x,y.y)&&ze(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=A&&_!==n&&_!==o&&Nr(a,h,l,f,c,u,_.x,_.y)&&ze(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=E;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=A&&y!==n&&y!==o&&Nr(a,h,l,f,c,u,y.x,y.y)&&ze(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Zp(r,t){let e=r;do{let i=e.prev,n=e.next.next;!lr(i,n)&&Wf(i,e,e.next,n)&&ho(i,n)&&ho(n,i)&&(t.push(i.i,e.i,n.i),uo(e),uo(e.next),e=r=n),e=e.next}while(e!==r);return _s(e)}function $p(r,t,e,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&aA(o,a)){let l=Xf(o,a);o=_s(o,o.next),l=_s(l,l.next),co(o,t,e,i,n,s,0),co(l,t,e,i,n,s,0);return}a=a.next}o=o.next}while(o!==r)}function jp(r,t,e,i){let n=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:r.length,c=Vf(r,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(oA(c))}n.sort(tA);for(let s=0;s<n.length;s++)e=eA(n[s],e);return e}function tA(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function eA(r,t){let e=iA(r,t);if(!e)return t;let i=Xf(e,r);return _s(i,i.next),_s(e,e.next)}function iA(r,t){let e=t,i=r.x,n=r.y,s=-1/0,o;if(lr(r,e))return e;do{if(lr(r,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let f=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Qf(n<c?i:s,n,l,c,n<c?s:i,n,e.x,e.y)){let f=Math.abs(n-e.y)/(i-e.x);ho(e,r)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&nA(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function nA(r,t){return ze(r.prev,r,t.prev)<0&&ze(t.next,r,r.next)<0}function sA(r,t,e,i){let n=r;do n.z===0&&(n.z=Wc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,rA(n)}function rA(r){let t,e=1;do{let i=r,n;r=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=o}s.nextZ=null,e*=2}while(t>1);return r}function Wc(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function oA(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Qf(r,t,e,i,n,s,o,a){return(n-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(n-o)*(i-a)}function Nr(r,t,e,i,n,s,o,a){return!(r===o&&t===a)&&Qf(r,t,e,i,n,s,o,a)}function aA(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!lA(r,t)&&(ho(r,t)&&ho(t,r)&&cA(r,t)&&(ze(r.prev,r,t.prev)||ze(r,t.prev,t))||lr(r,t)&&ze(r.prev,r,r.next)>0&&ze(t.prev,t,t.next)>0)}function ze(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function lr(r,t){return r.x===t.x&&r.y===t.y}function Wf(r,t,e,i){let n=pa(ze(r,t,e)),s=pa(ze(r,t,i)),o=pa(ze(e,i,r)),a=pa(ze(e,i,t));return!!(n!==s&&o!==a||n===0&&da(r,e,t)||s===0&&da(r,i,t)||o===0&&da(e,r,i)||a===0&&da(e,t,i))}function da(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function pa(r){return r>0?1:r<0?-1:0}function lA(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Wf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ho(r,t){return ze(r.prev,r,r.next)<0?ze(r,t,r.next)>=0&&ze(r,r.prev,t)>=0:ze(r,t,r.prev)<0||ze(r,r.next,t)<0}function cA(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function Xf(r,t){let e=Xc(r.i,r.x,r.y),i=Xc(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Ju(r,t,e,i){let n=Xc(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function uo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Xc(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hA(r,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}var qc=class{static triangulate(t,e,i=2){return Jp(t,e,i)}},xs=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];Yu(t),Ku(i,t);let o=t.length;e.forEach(Yu);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Ku(i,e[l]);let a=qc.triangulate(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Yu(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Ku(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var cr=class r extends ce{constructor(t=new ys([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Bt(n,3)),this.setAttribute("uv",new Bt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,A=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:uA,_,y=!1,S,x,v,M;if(m){_=m.getSpacedPoints(h),y=!0,u=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,nt),x=new N,v=new N,M=new N}u||(A=0,d=0,p=0,g=0);let b=a.extractPoints(c),w=b.shape,T=b.holes;!xs.isClockWise(w)&&(w=w.reverse());for(let nt=0,xt=T.length;nt<xt;nt++){let mt=T[nt];xs.isClockWise(mt)&&(T[nt]=mt.reverse())}function C(nt){let mt=10000000000000001e-36,Ft=nt[0];for(let Et=1;Et<=nt.length;Et++){let re=Et%nt.length,Vt=nt[re],de=Vt.x-Ft.x,xe=Vt.y-Ft.y,Se=de*de+xe*xe,V=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(Ft.x),Math.abs(Ft.y)),Ke=mt*V*V;if(Se<=Ke){nt.splice(re,1),Et--;continue}Ft=Vt}}C(w),T.forEach(C);let R=T.length,F=w;for(let nt=0;nt<R;nt++){let xt=T[nt];w=w.concat(xt)}function L(nt,xt,mt){return xt||Yt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(xt,mt)}let H=w.length;function z(nt,xt,mt){let Ft,Et,re,Vt=nt.x-xt.x,de=nt.y-xt.y,xe=mt.x-nt.x,Se=mt.y-nt.y,V=Vt*Vt+de*de,Ke=Vt*Se-de*xe;if(Math.abs(Ke)>Number.EPSILON){let pe=Math.sqrt(V),Pe=Math.sqrt(xe*xe+Se*Se),gt=xt.x-de/pe,Ve=xt.y+Vt/pe,qt=mt.x-Se/Pe,ie=mt.y+xe/Pe,D=((qt-gt)*Se-(ie-Ve)*xe)/(Vt*Se-de*xe);Ft=gt+Vt*D-nt.x,Et=Ve+de*D-nt.y;let B=Ft*Ft+Et*Et;if(B<=2)return new rt(Ft,Et);re=Math.sqrt(B/2)}else{let pe=!1;Vt>Number.EPSILON?xe>Number.EPSILON&&(pe=!0):Vt<-Number.EPSILON?xe<-Number.EPSILON&&(pe=!0):Math.sign(de)===Math.sign(Se)&&(pe=!0),pe?(Ft=-de,Et=Vt,re=Math.sqrt(V)):(Ft=Vt,Et=de,re=Math.sqrt(V/2))}return new rt(Ft/re,Et/re)}let O=[];for(let nt=0,xt=F.length,mt=xt-1,Ft=nt+1;nt<xt;nt++,mt++,Ft++)mt===xt&&(mt=0),Ft===xt&&(Ft=0),O[nt]=z(F[nt],F[mt],F[Ft]);let Q=[],et,ot=O.concat();for(let nt=0,xt=R;nt<xt;nt++){let mt=T[nt];et=[];for(let Ft=0,Et=mt.length,re=Et-1,Vt=Ft+1;Ft<Et;Ft++,re++,Vt++)re===Et&&(re=0),Vt===Et&&(Vt=0),et[Ft]=z(mt[Ft],mt[re],mt[Vt]);Q.push(et),ot=ot.concat(et)}let Dt;if(A===0)Dt=xs.triangulateShape(F,T);else{let nt=[],xt=[];for(let mt=0;mt<A;mt++){let Ft=mt/A,Et=d*Math.cos(Ft*Math.PI/2),re=p*Math.sin(Ft*Math.PI/2)+g;for(let Vt=0,de=F.length;Vt<de;Vt++){let xe=L(F[Vt],O[Vt],re);Lt(xe.x,xe.y,-Et),Ft===0&&nt.push(xe)}for(let Vt=0,de=R;Vt<de;Vt++){let xe=T[Vt];et=Q[Vt];let Se=[];for(let V=0,Ke=xe.length;V<Ke;V++){let pe=L(xe[V],et[V],re);Lt(pe.x,pe.y,-Et),Ft===0&&Se.push(pe)}Ft===0&&xt.push(Se)}}Dt=xs.triangulateShape(nt,xt)}let J=Dt.length,dt=p+g;for(let nt=0;nt<H;nt++){let xt=u?L(w[nt],ot[nt],dt):w[nt];y?(v.copy(S.normals[0]).multiplyScalar(xt.x),x.copy(S.binormals[0]).multiplyScalar(xt.y),M.copy(_[0]).add(v).add(x),Lt(M.x,M.y,M.z)):Lt(xt.x,xt.y,0)}for(let nt=1;nt<=h;nt++)for(let xt=0;xt<H;xt++){let mt=u?L(w[xt],ot[xt],dt):w[xt];y?(v.copy(S.normals[nt]).multiplyScalar(mt.x),x.copy(S.binormals[nt]).multiplyScalar(mt.y),M.copy(_[nt]).add(v).add(x),Lt(M.x,M.y,M.z)):Lt(mt.x,mt.y,f/h*nt)}for(let nt=A-1;nt>=0;nt--){let xt=nt/A,mt=d*Math.cos(xt*Math.PI/2),Ft=p*Math.sin(xt*Math.PI/2)+g;for(let Et=0,re=F.length;Et<re;Et++){let Vt=L(F[Et],O[Et],Ft);Lt(Vt.x,Vt.y,f+mt)}for(let Et=0,re=T.length;Et<re;Et++){let Vt=T[Et];et=Q[Et];for(let de=0,xe=Vt.length;de<xe;de++){let Se=L(Vt[de],et[de],Ft);y?Lt(Se.x,Se.y+_[h-1].y,_[h-1].x+mt):Lt(Se.x,Se.y,f+mt)}}}bt(),Pt();function bt(){let nt=n.length/3;if(u){let xt=0,mt=H*xt;for(let Ft=0;Ft<J;Ft++){let Et=Dt[Ft];we(Et[2]+mt,Et[1]+mt,Et[0]+mt)}xt=h+A*2,mt=H*xt;for(let Ft=0;Ft<J;Ft++){let Et=Dt[Ft];we(Et[0]+mt,Et[1]+mt,Et[2]+mt)}}else{for(let xt=0;xt<J;xt++){let mt=Dt[xt];we(mt[2],mt[1],mt[0])}for(let xt=0;xt<J;xt++){let mt=Dt[xt];we(mt[0]+H*h,mt[1]+H*h,mt[2]+H*h)}}i.addGroup(nt,n.length/3-nt,0)}function Pt(){let nt=n.length/3,xt=0;ht(F,xt),xt+=F.length;for(let mt=0,Ft=T.length;mt<Ft;mt++){let Et=T[mt];ht(Et,xt),xt+=Et.length}i.addGroup(nt,n.length/3-nt,1)}function ht(nt,xt){let mt=nt.length;for(;--mt>=0;){let Ft=mt,Et=mt-1;Et<0&&(Et=nt.length-1);for(let re=0,Vt=h+A*2;re<Vt;re++){let de=H*re,xe=H*(re+1),Se=xt+Ft+de,V=xt+Et+de,Ke=xt+Et+xe,pe=xt+Ft+xe;Qt(Se,V,Ke,pe)}}}function Lt(nt,xt,mt){l.push(nt),l.push(xt),l.push(mt)}function we(nt,xt,mt){ae(nt),ae(xt),ae(mt);let Ft=n.length/3,Et=E.generateTopUV(i,n,Ft-3,Ft-2,Ft-1);ve(Et[0]),ve(Et[1]),ve(Et[2])}function Qt(nt,xt,mt,Ft){ae(nt),ae(xt),ae(Ft),ae(xt),ae(mt),ae(Ft);let Et=n.length/3,re=E.generateSideWallUV(i,n,Et-6,Et-3,Et-2,Et-1);ve(re[0]),ve(re[1]),ve(re[3]),ve(re[1]),ve(re[2]),ve(re[3])}function ae(nt){n.push(l[nt*3+0]),n.push(l[nt*3+1]),n.push(l[nt*3+2])}function ve(nt){s.push(nt.x),s.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return fA(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Oa[n.type]().fromJSON(n)),new r(i,t.options)}},uA={generateTopUV:function(r,t,e,i,n){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new rt(s,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(r,t,e,i,n,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[n*3],d=t[n*3+1],p=t[n*3+2],g=t[s*3],A=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-f),new rt(u,1-p),new rt(g,1-m)]:[new rt(a,1-l),new rt(h,1-f),new rt(d,1-p),new rt(A,1-m)]}};function fA(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Di=class r extends Ua{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Ie=class r extends ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],g=[],A=[];for(let m=0;m<h;m++){let E=m*u-o;for(let _=0;_<c;_++){let y=_*f-s;p.push(y,-E,0),g.push(0,0,1),A.push(_/a),A.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let _=E+c*m,y=E+c*(m+1),S=E+1+c*(m+1),x=E+1+c*m;d.push(_,y,x),d.push(y,S,x)}this.setIndex(d),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},fo=class r extends ce{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/n,d=new N,p=new rt;for(let g=0;g<=n;g++){for(let A=0;A<=i;A++){let m=s+A/i*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let g=0;g<n;g++){let A=g*(i+1);for(let m=0;m<i;m++){let E=m+A,_=E,y=E+i+1,S=E+i+2,x=E+1;a.push(_,y,x),a.push(y,S,x)}}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Un=class r extends ce{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new N,u=new N,d=[],p=[],g=[],A=[];for(let m=0;m<=i;m++){let E=[],_=m/i,y=o+_*a,S=t*Math.cos(y),x=Math.sqrt(t*t-S*S),v=0;m===0&&o===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let b=M/e,w=n+b*s;f.x=-x*Math.cos(w),f.y=S,f.z=x*Math.sin(w),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),A.push(b+v,1-_),E.push(c++)}h.push(E)}for(let m=0;m<i;m++)for(let E=0;E<e;E++){let _=h[m][E+1],y=h[m][E],S=h[m+1][E],x=h[m+1][E+1];(m!==0||o>0)&&d.push(_,y,x),(m!==i-1||l<Math.PI)&&d.push(y,S,x)}this.setIndex(d),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ts=class r extends ce{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],f=[],u=new N,d=new N,p=new N;for(let g=0;g<=i;g++){let A=o+g/i*a;for(let m=0;m<=n;m++){let E=m/n*s;d.x=(t+e*Math.cos(A))*Math.cos(E),d.y=(t+e*Math.cos(A))*Math.sin(E),d.z=e*Math.sin(A),c.push(d.x,d.y,d.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/n),f.push(g/i)}}for(let g=1;g<=i;g++)for(let A=1;A<=n;A++){let m=(n+1)*g+A-1,E=(n+1)*(g-1)+A-1,_=(n+1)*(g-1)+A,y=(n+1)*g+A;l.push(m,E,y),l.push(E,_,y)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var hr=class r extends ce{constructor(t=new ao(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new rt,h=new N,f=[],u=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2));function g(){for(let _=0;_<e;_++)A(_);A(s===!1?e:0),E(),m()}function A(_){h=t.getPointAt(_/e,h);let y=o.normals[_],S=o.binormals[_];for(let x=0;x<=n;x++){let v=x/n*Math.PI*2,M=Math.sin(v),b=-Math.cos(v);l.x=b*y.x+M*S.x,l.y=b*y.y+M*S.y,l.z=b*y.z+M*S.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let y=1;y<=n;y++){let S=(n+1)*(_-1)+(y-1),x=(n+1)*_+(y-1),v=(n+1)*_+y,M=(n+1)*(_-1)+y;p.push(S,x,M),p.push(x,v,M)}}function E(){for(let _=0;_<=e;_++)for(let y=0;y<=n;y++)c.x=_/e,c.y=y/n,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Oa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(Zu(n))n.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Zu(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function xi(r){let t={};for(let e=0;e<r.length;e++){let i=Cs(r[e]);for(let n in i)t[n]=i[n]}return t}function Zu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function dA(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Sh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Is={clone:Cs,merge:xi},pA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,se=class extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pA,this.fragmentShader=AA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=dA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new K().setHex(n.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new me().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(n.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ga=class extends se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vi=class extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new K(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ii=class extends ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Va=class extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vs(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Aa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var es=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends es{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gc:s=t,a=2*e-i;break;case Vc:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:o=t,l=2*i-e;break;case Vc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),g=p*p,A=g*p,m=-u*A+2*u*g-u*p,E=(1+u)*A+(-1.5-2*u)*g+(-.5+u)*p+1,_=(-1-d)*A+(1.5+d)*g+.5*p,y=d*A-d*g;for(let S=0;S!==a;++S)s[S]=m*o[h+S]+E*o[c+S]+_*o[l+S]+y*o[f+S];return s}},Xa=class extends es{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*h;return s}},qa=class extends es{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ja=class extends es{interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(n-e),g=1-p;for(let A=0;A!==a;++A)s[A]=o[c+A]*g+o[l+A]*p;return s}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let g=o[c+p],A=o[l+p],m=d*u+p*2,E=f[m],_=f[m+1],y=t*u+p*2,S=h[y],x=h[y+1],v=gA(i,e,E,S,n);s[p]=qf(v,g,_,x,A)}return s}};function qf(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function mA(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function gA(r,t,e,i,n){let s=(r-t)/(n-t);for(let o=0;o<8;o++){let a=qf(s,t,e,i,n)-r;if(Math.abs(a)<1e-10)break;let l=mA(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Ui=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Aa(t.settings)&&(i.settings={inTangents:Vs(t.settings.inTangents,Array),outTangents:Vs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break;case Oc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Aa(this.settings)&&($u(this.settings.inTangents,t),$u(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Aa(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&rp(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===xa,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let g=e[f+p];if(g!==e[u+p]||g!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Aa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function $u(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function ju(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Ca;var is=class extends Ui{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Vr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};Ya.prototype.ValueTypeName="color";var Ka=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};Ka.prototype.ValueTypeName="number";var Za=class extends es{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)je.slerpFlat(s,0,o,c-a,o,c,l);return s}},po=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Ui{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Vr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};$a.prototype.ValueTypeName="vector";var ya={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(tf(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!tf(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function tf(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ja=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new ja,ur=class{constructor(t){this.manager=t!==void 0?t:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=new WeakMap,tl=class extends ur{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=ya.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=Qs.get(o);f===void 0&&(f=[],Qs.set(o,f)),f.push({onLoad:e,onError:n})}return o}let a=$s("img");function l(){h(),e&&e(this);let f=Qs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Qs.delete(this),s.manager.itemEnd(t)}function c(f){h(),n&&n(f),ya.remove(`image:${t}`);let u=Qs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Qs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ya.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var tn=class extends ur{constructor(t){super(t)}load(t,e,i,n){let s=new gi,o=new tl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},fr=class extends vi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new K(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ws=class extends fr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},kc=new $t,ef=new N,nf=new N,Ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jn,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(ef),nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(kc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=n?n.z/s.x:1,a=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===Zs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new N,ga=new je,hn=new N,mo=class extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ma,ga,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,hn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},$n=new N,sf=new rt,rf=new rt,li=class extends mo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,sf,rf),e.subVectors(rf,sf)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jc=class extends Ao{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0}},xn=class extends fr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Nn=class extends mo{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yc=class extends Ao{constructor(){super(new Nn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var wi=class extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ws=-90,Xs=1,dr=class extends vi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new li(Ws,Xs,t,e);n.layers=this.layers,this.add(n);let s=new li(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let o=new li(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let a=new li(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let l=new li(Ws,Xs,t,e);l.layers=this.layers,this.add(l);let c=new li(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let A=!1;t.isWebGLRenderer===!0?A=t.state.buffers.depth.getReversed():A=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},el=class extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},go=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=vA.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function vA(){this._document.hidden===!1&&this.reset()}var Th="\\[\\]\\.:\\/",xA=new RegExp("["+Th+"]","g"),Ch="[^"+Th+"]",MA="[^"+Th.replace("\\.","")+"]",yA=/((?:WC+[\/:])*)/.source.replace("WC",Ch),_A=/(WCOD+)?/.source.replace("WCOD",MA),wA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),EA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),bA=new RegExp("^"+yA+_A+wA+EA+"$"),SA=["material","materials","bones","map"],va=["__proto__","constructor","prototype"],Kc=class{constructor(t,e,i){let n=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xA,"")}static parseTrackName(t){let e=bA.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);SA.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(va.includes(i)||va.includes(e.objectIndex)||va.includes(n)||va.includes(s)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Kc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ax=new Float32Array(1);var Lh=class Lh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};Lh.prototype.isMatrix2=!0;var Zc=Lh;var Fn=TA();function TA(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:o,offsetTable:a}}function CA(r){Math.abs(r)>65504&&Xt("DataUtils.toHalfFloat(): Value out of range."),r=ue(r,-65504,65504),Fn.floatView[0]=r;let t=Fn.uint32View[0],e=t>>23&511;return Fn.baseTable[e]+((t&8388607)>>Fn.shiftTable[e])}function IA(r){let t=r>>10;return Fn.uint32View[0]=Fn.mantissaTable[Fn.offsetTable[t]+(r&1023)]+Fn.exponentTable[t],Fn.floatView[0]}var vo=class{static toHalfFloat(t){return CA(t)}static fromHalfFloat(t){return IA(t)}};function Ih(r,t,e,i){let n=RA(i);switch(e){case ph:return r*t;case cl:return r*t/n.components*n.byteLength;case hl:return r*t/n.components*n.byteLength;case ls:return r*t*2/n.components*n.byteLength;case ul:return r*t*2/n.components*n.byteLength;case Ah:return r*t*3/n.components*n.byteLength;case ni:return r*t*4/n.components*n.byteLength;case fl:return r*t*4/n.components*n.byteLength;case wo:case Eo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case bo:case So:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case pl:case ml:return Math.max(r,16)*Math.max(t,8)/4;case dl:case Al:return Math.max(r,8)*Math.max(t,8)/2;case gl:case vl:case Ml:case yl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case xl:case To:case _l:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ul:case Nl:case kl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ol:case zl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Co:case Gl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function RA(r){switch(r){case Ii:case hh:return{byteLength:1,components:1};case Ar:case uh:case qe:return{byteLength:2,components:1};case al:case ll:return{byteLength:2,components:4};case nn:case ol:case Ei:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function md(){let r=null,t=!1,e=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function PA(r){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,f);else{u.sort(n);let d=0;for(let p=1;p<u.length;p++){let g=u[d],A=u[p];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++d,u[d]=A)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let A=u[p];r.bufferSubData(h,A.start*f.BYTES_PER_ELEMENT,f,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}var FA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,LA=`#ifdef USE_ALPHAHASH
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
#endif`,HA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,DA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,UA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,NA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kA=`#ifdef USE_AOMAP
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
#endif`,OA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zA=`#ifdef USE_BATCHING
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
#endif`,GA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,VA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,QA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,WA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,XA=`#ifdef USE_IRIDESCENCE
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
#endif`,qA=`#ifdef USE_BUMPMAP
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
#endif`,JA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,YA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,KA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ZA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$A=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Em=`#ifdef USE_ANISOTROPY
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
#endif`,bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Rm=`uniform sampler2D dfgLUT;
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
}`,Bm=`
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,i0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform float backgroundBlurriness;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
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
}`,k0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,J0=`#define LAMBERT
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
}`,Y0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,tg=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,ig=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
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
}`,og=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 color;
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
}`,hg=`uniform float rotation;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:FA,alphahash_pars_fragment:LA,alphamap_fragment:HA,alphamap_pars_fragment:DA,alphatest_fragment:UA,alphatest_pars_fragment:NA,aomap_fragment:kA,aomap_pars_fragment:OA,batching_pars_vertex:zA,batching_vertex:GA,begin_vertex:VA,beginnormal_vertex:QA,bsdfs:WA,iridescence_fragment:XA,bumpmap_pars_fragment:qA,clipping_planes_fragment:JA,clipping_planes_pars_fragment:YA,clipping_planes_pars_vertex:KA,clipping_planes_vertex:ZA,color_fragment:$A,color_pars_fragment:jA,color_pars_vertex:tm,color_vertex:em,common:im,defaultnormal_vertex:nm,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:om,emissivemap_pars_fragment:am,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:fm,envmap_pars_vertex:dm,envmap_physical_pars_fragment:Em,envmap_vertex:pm,fog_vertex:Am,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:vm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:Mm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:_m,lights_pars_begin:wm,lights_toon_fragment:bm,lights_toon_pars_fragment:Sm,lights_phong_fragment:Tm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Im,lights_physical_pars_fragment:Rm,lights_fragment_begin:Bm,lights_fragment_maps:Pm,lights_fragment_end:Fm,lightprobes_pars_fragment:Lm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:Nm,map_fragment:km,map_pars_fragment:Om,map_particle_fragment:zm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Qm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Jm,morphtarget_vertex:Ym,normal_fragment_begin:Km,normal_fragment_maps:Zm,normal_pars_fragment:$m,normal_pars_vertex:jm,normal_vertex:t0,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:o0,packing:a0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:h0,dithering_pars_fragment:u0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:A0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:v0,skinning_pars_vertex:x0,skinning_vertex:M0,skinnormal_vertex:y0,specularmap_fragment:_0,specularmap_pars_fragment:w0,tonemapping_fragment:E0,tonemapping_pars_fragment:b0,transmission_fragment:S0,transmission_pars_fragment:T0,uv_pars_fragment:C0,uv_pars_vertex:I0,uv_vertex:R0,worldpos_vertex:B0,background_vert:P0,background_frag:F0,backgroundCube_vert:L0,backgroundCube_frag:H0,cube_vert:D0,cube_frag:U0,depth_vert:N0,depth_frag:k0,distance_vert:O0,distance_frag:z0,equirect_vert:G0,equirect_frag:V0,linedashed_vert:Q0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:J0,meshlambert_frag:Y0,meshmatcap_vert:K0,meshmatcap_frag:Z0,meshnormal_vert:$0,meshnormal_frag:j0,meshphong_vert:tg,meshphong_frag:eg,meshphysical_vert:ig,meshphysical_frag:ng,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:og,points_frag:ag,shadow_vert:lg,shadow_frag:cg,sprite_vert:hg,sprite_frag:ug},Fo=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new to(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Gt(5,5,5),s=new se({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fi,blending:kn});s.uniforms.tEquirect.value=e;let o=new kt(n,s),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=We),new dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Wl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new kt(new Gt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===zn||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xl(r,t,e){return new Fo(r,{minFilter:Qi,generateMipmaps:t,type:qe,colorSpace:Qr,depthBuffer:e})}function xr(r,t,e){return new se({name:r,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:fi,blending:kn,depthTest:!1,depthWrite:!1})}function Yf(r){return xr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kf(r){return xr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fg=256,Zf=256,dg=512,Uh=class{constructor(t){this._cubeMapGenerator=new Wl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(Ro(6/s),16),fg),a=Math.min(2*o,Zf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Xl(o,!1,!1),i.texture.minFilter=We);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=pg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===zn||t.mapping===as?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Ro(n),Zf),dg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xl(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function pg(){return xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},En={basic:{uniforms:xi([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:xi([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:xi([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:xi([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:xi([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new K(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:xi([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:xi([It.points,It.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:xi([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:xi([It.common,It.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:xi([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:xi([It.sprite,It.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:xi([It.common,It.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:xi([It.lights,It.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};En.physical={uniforms:xi([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Vl={r:0,b:0,g:0},Ag=new $t,gd=new ne;gd.set(-1,0,0,0,1,0,0,0,1);function mg(r,t,e,i,n,s){let o=new K(0),a=n===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function g(S){let x=S.isScene===!0?S.background:null;if(x&&x.isTexture){let v=x.mapping;(v===zn||v===as||v===yo||v===_o)&&S.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=A(S):x=t.get(x)}return x}function A(S){let x=S.background,v=d.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(S,v));let M=S.backgroundBlurriness;if(v.texture!==x||v.version!==x.pmremVersion||v.blurriness!==M){let b=x.image;if(!(b&&(x.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;p===null&&(p=new Uh(r)),v.renderTarget=p.fromTexture(x,M,v.renderTarget),v.texture!==x&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),x.addEventListener("dispose",v.onTextureDispose),v.texture=x),v.version=x.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function m(S){let x=!1,v=g(S);v===null?_(o,a):v&&v.isColor&&(_(v,1),x=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function E(S,x){let v=g(x);v&&v.isCubeTexture?(c===void 0&&(c=new kt(new Gt(1,1,1),new se({name:"BackgroundCubeMaterial",uniforms:Cs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(x.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gd),c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ce,(h!==v||f!==v.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new kt(new Ie(2,2),new se({name:"BackgroundMaterial",uniforms:Cs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,x){S.getRGB(Vl,Sh(r)),e.buffers.color.setClear(Vl.r,Vl.g,Vl.b,x,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),a=x,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,_(o,a)},render:m,addToRenderList:E,dispose:y}}function gg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,o=!1;function a(T,I,C,R,F){let L=!1,H=f(T,R,C,I);s!==H&&(s=H,c(s.object)),L=d(T,R,C,F),L&&p(T,R,C,F),F!==null&&t.update(F,r.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(T,I,C,R),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return r.createVertexArray()}function c(T){return r.bindVertexArray(T)}function h(T){return r.deleteVertexArray(T)}function f(T,I,C,R){let F=R.wireframe===!0,L=i[I.id];L===void 0&&(L={},i[I.id]=L);let H=T.isInstancedMesh===!0?T.id:0,z=L[H];z===void 0&&(z={},L[H]=z);let O=z[C.id];O===void 0&&(O={},z[C.id]=O);let Q=O[F];return Q===void 0&&(Q=u(l()),O[F]=Q),Q}function u(T){let I=[],C=[],R=[];for(let F=0;F<e;F++)I[F]=0,C[F]=0,R[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:R,object:T,attributes:{},index:null}}function d(T,I,C,R){let F=s.attributes,L=I.attributes,H=0,z=C.getAttributes();for(let O in z)if(z[O].location>=0){let et=F[O],ot=L[O];if(ot===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(ot=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(ot=T.instanceColor)),et===void 0||et.attribute!==ot||ot&&et.data!==ot.data)return!0;H++}return s.attributesNum!==H||s.index!==R}function p(T,I,C,R){let F={},L=I.attributes,H=0,z=C.getAttributes();for(let O in z)if(z[O].location>=0){let et=L[O];et===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(et=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(et=T.instanceColor));let ot={};ot.attribute=et,et&&et.data&&(ot.data=et.data),F[O]=ot,H++}s.attributes=F,s.attributesNum=H,s.index=R}function g(){let T=s.newAttributes;for(let I=0,C=T.length;I<C;I++)T[I]=0}function A(T){m(T,0)}function m(T,I){let C=s.newAttributes,R=s.enabledAttributes,F=s.attributeDivisors;C[T]=1,R[T]===0&&(r.enableVertexAttribArray(T),R[T]=1),F[T]!==I&&(r.vertexAttribDivisor(T,I),F[T]=I)}function E(){let T=s.newAttributes,I=s.enabledAttributes;for(let C=0,R=I.length;C<R;C++)I[C]!==T[C]&&(r.disableVertexAttribArray(C),I[C]=0)}function _(T,I,C,R,F,L,H){H===!0?r.vertexAttribIPointer(T,I,C,F,L):r.vertexAttribPointer(T,I,C,R,F,L)}function y(T,I,C,R){g();let F=R.attributes,L=C.getAttributes(),H=I.defaultAttributeValues;for(let z in L){let O=L[z];if(O.location>=0){let Q=F[z];if(Q===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),Q!==void 0){let et=Q.normalized,ot=Q.itemSize,Dt=t.get(Q);if(Dt===void 0)continue;let J=Dt.buffer,dt=Dt.type,bt=Dt.bytesPerElement,Pt=dt===r.INT||dt===r.UNSIGNED_INT||Q.gpuType===ol;if(Q.isInterleavedBufferAttribute){let ht=Q.data,Lt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,we=Q.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Qt=0;Qt<O.locationSize;Qt++)m(O.location+Qt,ht.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Qt=0;Qt<O.locationSize;Qt++)A(O.location+Qt);r.bindBuffer(r.ARRAY_BUFFER,J);for(let Qt=0;Qt<O.locationSize;Qt++)_(O.location+Qt,ot/O.locationSize,dt,et,Lt*bt,(we+ot/O.locationSize*Qt)*bt,Pt)}else{if(Q.isInstancedBufferAttribute){for(let ht=0;ht<O.locationSize;ht++)m(O.location+ht,Q.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ht=0;ht<O.locationSize;ht++)A(O.location+ht);r.bindBuffer(r.ARRAY_BUFFER,J);for(let ht=0;ht<O.locationSize;ht++)_(O.location+ht,ot/O.locationSize,dt,et,ot*bt,ot/O.locationSize*ht*bt,Pt)}}else if(H!==void 0){let et=H[z];if(et!==void 0)switch(et.length){case 2:r.vertexAttrib2fv(O.location,et);break;case 3:r.vertexAttrib3fv(O.location,et);break;case 4:r.vertexAttrib4fv(O.location,et);break;default:r.vertexAttrib1fv(O.location,et)}}}}E()}function S(){b();for(let T in i){let I=i[T];for(let C in I){let R=I[C];for(let F in R){let L=R[F];for(let H in L)h(L[H].object),delete L[H];delete R[F]}}delete i[T]}}function x(T){if(i[T.id]===void 0)return;let I=i[T.id];for(let C in I){let R=I[C];for(let F in R){let L=R[F];for(let H in L)h(L[H].object),delete L[H];delete R[F]}}delete i[T.id]}function v(T){for(let I in i){let C=i[I];for(let R in C){let F=C[R];if(F[T.id]===void 0)continue;let L=F[T.id];for(let H in L)h(L[H].object),delete L[H];delete F[T.id]}}}function M(T){for(let I in i){let C=i[I],R=T.isInstancedMesh===!0?T.id:0,F=C[R];if(F!==void 0){for(let L in F){let H=F[L];for(let z in H)h(H[z].object),delete H[z];delete F[L]}delete C[R],Object.keys(C).length===0&&delete i[I]}}}function b(){w(),o=!0,s!==n&&(s=n,c(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:b,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:x,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:A,disableUnusedAttributes:E}}function vg(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function xg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(v){return!(v!==ni&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ii&&v!==Ei&&!M&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),A=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),E=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),x=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:A,maxAttributes:m,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:y,maxSamples:S,samples:x}}function Mg(r){let t=this,e=null,i=0,n=!1,s=!1,o=new $i,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,A=f.clipShadows,m=r.get(f);if(!n||p===null||p.length===0||s&&!A)s?h(null):c();else{let E=s?0:i,_=E*4,y=m.clippingState||null;l.value=y,y=h(p,u,_,d);for(let S=0;S!==_;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let g=f!==null?f.length:0,A=null;if(g!==0){if(A=l.value,p!==!0||A===null){let m=d+g*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(A===null||A.length<m)&&(A=new Float32Array(m));for(let _=0,y=d;_!==g;++_,y+=4)o.copy(f[_]).applyMatrix4(E,a),o.normal.toArray(A,y),A[y+3]=o.constant}l.value=A,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,A}}var $f=256,yg=3,_g=20,vd=256,xd=16,wg=3,Eg=new N,bg=new K,gr=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:o=256,position:a=Eg}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(bg));let A=new dr(i,n,h);return A.position.copy(a),A.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($f,Ro(t))}_fromTexture(t,e){t.mapping===zn||t.mapping===as?this._setSize(t.image.length===0?$f:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Xl(t,!1,!1),i=Math.log2(t)-yg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sg(),this._integrationMaterial=Tg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/xd);for(let o=0;o<=i;o++){let a=r.lodToRoughness(o,i);if(o>i-wg)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(vd*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cg());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function Sg(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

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
	`)}function Tg(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xd}},`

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
	`)}function Cg(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_g}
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
	`)}function Ig(r){let t=new WeakMap,e=new WeakMap,i=null;function n(u,d=!1){return u==null?null:d?o(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===yo||d===_o)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let g=new Fo(p.height);return g.fromEquirectangularTexture(r,u),t.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===yo||d===_o,g=d===zn||d===as;if(p||g){let A=e.get(u),m=A!==void 0?A.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new gr(r)),A=p?i.fromEquirectangular(u,A):i.fromCubemap(u,A),A.texture.pmremVersion=u.pmremVersion,e.set(u,A),A.texture;if(A!==void 0)return A.texture;{let E=u.image;return p&&E&&E.height>0||g&&E&&l(E)?(i===null&&(i=new gr(r)),A=p?i.fromEquirectangular(u):i.fromCubemap(u),A.texture.pmremVersion=u.pmremVersion,e.set(u,A),u.addEventListener("dispose",h),A.texture):null}}}return u}function a(u,d){return d===yo?u.mapping=zn:d===_o&&(u.mapping=as),u}function l(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function Rg(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&fn("WebGLRenderer: "+i+" extension not supported."),n}}}function Bg(r,t,e,i){let n={},s=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let A in p.attributes)t.remove(p.attributes[A]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let g=s.get(p);g&&(t.remove(g),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return n[g.id]!==void 0||(g.addEventListener("dispose",a),n[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let A in g)t.update(g[A],r.ARRAY_BUFFER)}function f(p){let g=p.index,A=p.attributes.position,m=0;if(A===void 0)return;let E=g!==null?g.count:A.count-1,_=A.count>=65535?Zr:Kr,y=new _(Math.ceil(E/3)*6,1),S=y.array;if(g!==null){let v=g.array;m=g.version;for(let M=0,b=0;M<E;M+=3){let w=v[M+0],T=v[M+1],I=v[M+2];S[b++]=w,S[b++]=T,S[b++]=T,S[b++]=I,S[b++]=I,S[b++]=w}}else{m=A.version;for(let v=0,M=0;v<E;v+=3){let b=v+0,w=v+1,T=v+2;S[M++]=b,S[M++]=w,S[M++]=w,S[M++]=T,S[M++]=T,S[M++]=b}}y.version=m;let x=s.get(p);x&&t.remove(x),s.set(p,y)}function u(p){let g=s.get(p);if(g){let A=p.index;A!==null&&g.version<A.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in n){let g=n[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Pg(r,t,e){let i;function n(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,u){r.drawElements(i,u,s,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(r.drawElementsInstanced(i,u,s,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,d);let g=0;for(let A=0;A<d;A++)g+=u[A];e.update(g,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Lg(r,t,e){let i=new WeakMap,n=new me;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let b=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,A=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),g===!0&&(_=3);let y=a.attributes.position.count*_,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let x=new Float32Array(y*S*4*f),v=new Xr(x,y,S,f);v.type=Ei,v.needsUpdate=!0;let M=_*4;for(let w=0;w<f;w++){let T=A[w],I=m[w],C=E[w],R=y*S*4*w;for(let F=0;F<T.count;F++){let L=F*M;d===!0&&(n.fromBufferAttribute(T,F),x[R+L+0]=n.x,x[R+L+1]=n.y,x[R+L+2]=n.z,x[R+L+3]=0),p===!0&&(n.fromBufferAttribute(I,F),x[R+L+4]=n.x,x[R+L+5]=n.y,x[R+L+6]=n.z,x[R+L+7]=0),g===!0&&(n.fromBufferAttribute(C,F),x[R+L+8]=n.x,x[R+L+9]=n.y,x[R+L+10]=n.z,x[R+L+11]=C.itemSize===4?n.w:1)}}u={count:f,texture:v,size:new rt(y,S)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Hg(r,t,e,i,n){let s=new WeakMap;function o(c){let h=n.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Dg={[eh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function Ug(r,t,e,i,n,s){let o=new Xe(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ce;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let f=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new kt(h,f),d=new Nn(-1,1,1,-1,0,1),p=null,g=null,A=!1,m,E=null,_=[],y=!1,S=performance.now();this.setSize=function(x,v){o.setSize(x,v),a!==null&&a.setSize(x,v),l!==null&&l.setSize(x,v);for(let M=0;M<_.length;M++){let b=_[M];b.setSize&&b.setSize(x,v)}},this.setEffects=function(x){_=x,y=_.length>0&&_[0].isRenderPass===!0;let v=o.width,M=o.height;_.length>0&&a===null&&(a=new Xe(v,M,{type:qe,depthBuffer:!1,stencilBuffer:!1}),l=new Xe(v,M,{type:qe,depthBuffer:!1,stencilBuffer:!1}));let b=n===!0&&_.some(w=>w.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Dn(v,M),s===!0&&(c.format=_n,c.type=bs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let w=0;w<_.length;w++){let T=_[w];T.setSize&&T.setSize(v,M),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(x,v){if(A||x.toneMapping===Ci&&_.length===0)return!1;if(E=v,v!==null){let M=v.width,b=v.height;(o.width!==M||o.height!==b)&&this.setSize(M,b)}return y===!1&&x.setRenderTarget(o),m=x.toneMapping,x.toneMapping=Ci,!0},this.hasRenderPass=function(){return y},this.end=function(x){x.toneMapping=m,A=!0;let v=performance.now(),M=(v-S)/1e3;S=v;let b=o,w=a;for(let T=0;T<_.length;T++){let I=_[T];I.enabled!==!1&&(I.render(x,w,b,M),I.needsSwap!==!1&&(b=w,w=w===a?l:a))}if(p!==x.outputColorSpace||g!==x.toneMapping){p=x.outputColorSpace,g=x.toneMapping,f.defines={},ye.getTransfer(p)===Ce&&(f.defines.SRGB_TRANSFER="");let T=Dg[g];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=b.texture,x.setRenderTarget(E),x.render(u,d),E=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Md=new gi,yd=new Dn(1,1),_d=new eo(1),wd=new Xr,Ed=new Ba,bd=new to,jf=[],td=[],ed=new Float32Array(16),id=new Float32Array(9),nd=new Float32Array(4);function Mr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=jf[n];if(s===void 0&&(s=new Float32Array(n),jf[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function si(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ri(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function ql(r,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Ng(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function kg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;r.uniform2fv(this.addr,t),ri(e,t)}}function Og(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(si(e,t))return;r.uniform3fv(this.addr,t),ri(e,t)}}function zg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;r.uniform4fv(this.addr,t),ri(e,t)}}function Gg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;nd.set(i),r.uniformMatrix2fv(this.addr,!1,nd),ri(e,i)}}function Vg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;id.set(i),r.uniformMatrix3fv(this.addr,!1,id),ri(e,i)}}function Qg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;ed.set(i),r.uniformMatrix4fv(this.addr,!1,ed),ri(e,i)}}function Wg(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Xg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;r.uniform2iv(this.addr,t),ri(e,t)}}function qg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;r.uniform3iv(this.addr,t),ri(e,t)}}function Jg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;r.uniform4iv(this.addr,t),ri(e,t)}}function Yg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Kg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;r.uniform2uiv(this.addr,t),ri(e,t)}}function Zg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;r.uniform3uiv(this.addr,t),ri(e,t)}}function $g(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;r.uniform4uiv(this.addr,t),ri(e,t)}}function Jl(r){return r.version===0&&(r.compareFunction=Mh,r.needsUpdate=!0),r}function jg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=Jl(yd):s=Md,e.setTexture2D(t||s,n)}function t1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ed,n)}function e1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Jl(_d):s=bd,e.setTextureCube(t||s,n)}function i1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||wd,n)}function n1(r){switch(r){case 5126:return Ng;case 35664:return kg;case 35665:return Og;case 35666:return zg;case 35674:return Gg;case 35675:return Vg;case 35676:return Qg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Jg;case 5125:return Yg;case 36294:return Kg;case 36295:return Zg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return i1}}function s1(r,t){r.uniform1fv(this.addr,t)}function r1(r,t){let e=Mr(t,this.size,2);r.uniform2fv(this.addr,e)}function o1(r,t){let e=Mr(t,this.size,3);r.uniform3fv(this.addr,e)}function a1(r,t){let e=Mr(t,this.size,4);r.uniform4fv(this.addr,e)}function l1(r,t){let e=Mr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function c1(r,t){let e=Mr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function h1(r,t){let e=Mr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function u1(r,t){r.uniform1iv(this.addr,t)}function f1(r,t){r.uniform2iv(this.addr,t)}function d1(r,t){r.uniform3iv(this.addr,t)}function p1(r,t){r.uniform4iv(this.addr,t)}function A1(r,t){r.uniform1uiv(this.addr,t)}function m1(r,t){r.uniform2uiv(this.addr,t)}function g1(r,t){r.uniform3uiv(this.addr,t)}function v1(r,t){r.uniform4uiv(this.addr,t)}function x1(r,t,e){let i=this.cache,n=t.length,s=ql(e,n);si(i,s)||(r.uniform1iv(this.addr,s),ri(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Jl(yd):o=Md;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,s[a])}function M1(r,t,e){let i=this.cache,n=t.length,s=ql(e,n);si(i,s)||(r.uniform1iv(this.addr,s),ri(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Ed,s[o])}function y1(r,t,e){let i=this.cache,n=t.length,s=ql(e,n);si(i,s)||(r.uniform1iv(this.addr,s),ri(i,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Jl(_d):o=bd;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,s[a])}function _1(r,t,e){let i=this.cache,n=t.length,s=ql(e,n);si(i,s)||(r.uniform1iv(this.addr,s),ri(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||wd,s[o])}function w1(r){switch(r){case 5126:return s1;case 35664:return r1;case 35665:return o1;case 35666:return a1;case 35674:return l1;case 35675:return c1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return p1;case 5125:return A1;case 36294:return m1;case 36295:return g1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return _1}}var Nh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=n1(e.type)}},kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w1(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function sd(r,t){r.seq.push(t),r.map[t.id]=t}function E1(r,t,e){let i=r.name,n=i.length;for(Hh.lastIndex=0;;){let s=Hh.exec(i),o=Hh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){sd(e,c===void 0?new Nh(a,r,t):new kh(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new Oh(a),sd(e,f)),e=f}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);E1(a,l,this)}let n=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function rd(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var b1=37297,S1=0;function T1(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var od=new ne;function C1(r){ye._getMatrix(od,ye.workingColorSpace,r);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(r)){case Wr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ad(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+T1(r.getShaderSource(t),a)}else return s}function I1(r,t){let e=C1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var R1={[eh]:"Linear",[ih]:"Reinhard",[nh]:"Cineon",[sh]:"ACESFilmic",[oh]:"AgX",[ah]:"Neutral",[rh]:"Custom"};function B1(r,t){let e=R1[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new N;function P1(){ye.getLuminanceCoefficients(Ql);let r=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function L1(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function H1(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Po(r){return r!==""}function ld(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(r){return r.replace(D1,U1)}function U1(r,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(e)}var N1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(r){return r.replace(N1,k1)}function k1(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function ud(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var O1={[en]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function z1(r){return O1[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G1={[as]:"ENVMAP_MODE_REFRACTION"};function V1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":G1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q1={[sl]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[bf]:"ENVMAP_BLENDING_ADD"};function W1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Q1[r.combine]||"ENVMAP_BLENDING_NONE"}function X1(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=z1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V1(e),f=W1(e),u=F1(e),d=L1(s),p=n.createProgram(),g,A,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Po).join(`
`),g.length>0&&(g+=`
`),A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Po).join(`
`),A.length>0&&(A+=`
`)):(g=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),A=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?fe.tonemapping_pars_fragment:"",e.toneMapping!==Ci?B1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,I1("linearToOutputTexel",e.outputColorSpace),P1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),o=zh(o),o=ld(o,e),o=cd(o,e),a=zh(a),a=ld(a,e),a=cd(a,e),o=hd(o),a=hd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,A=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let E=m+g+o,_=m+A+a,y=rd(n,n.VERTEX_SHADER,E),S=rd(n,n.FRAGMENT_SHADER,_);n.attachShader(p,y),n.attachShader(p,S),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function x(w){if(r.debug.checkShaderErrors){let T=n.getProgramInfoLog(p)||"",I=n.getShaderInfoLog(y)||"",C=n.getShaderInfoLog(S)||"",R=T.trim(),F=I.trim(),L=C.trim(),H=!0,z=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,y,S);else{let O=ad(n,y,"vertex"),Q=ad(n,S,"fragment");Yt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+R+`
`+O+`
`+Q)}else R!==""?Xt("WebGLProgram: Program Info Log:",R):(F===""||L==="")&&(z=!1);z&&(w.diagnostics={runnable:H,programLog:R,vertexShader:{log:F,prefix:g},fragmentShader:{log:L,prefix:A}})}n.deleteShader(y),n.deleteShader(S),v=new mr(n,p),M=H1(n,p)}let v;this.getUniforms=function(){return v===void 0&&x(this),v};let M;this.getAttributes=function(){return M===void 0&&x(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(p,b1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var q1=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vh(t),e.set(t,i)),i}},Vh=class{constructor(t){this.id=q1++,this.code=t,this.usedTimes=0}};function J1(r){return r===ls||r===To||r===Co}function Y1(r,t,e,i,n,s){let o=new qr,a=new Gh,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,b,w,T,I){let C=w.fog,R=T.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||F,L),z=u[v.type],O=i.precision;v.precision!==null&&(O=i.getMaxPrecision(v.precision),O!==v.precision&&Xt("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));let Q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,et=Q!==void 0?Q.length:0,ot=0;R.morphAttributes.position!==void 0&&(ot=1),R.morphAttributes.normal!==void 0&&(ot=2),R.morphAttributes.color!==void 0&&(ot=3);let Dt,J,dt,bt;if(z){let Ct=En[z];Dt=Ct.vertexShader,J=Ct.fragmentShader}else{Dt=v.vertexShader,J=v.fragmentShader;let Ct=a.getVertexShaderStage(v),he=a.getFragmentShaderStage(v);a.update(v,Ct,he),dt=Ct.id,bt=he.id}let Pt=r.getRenderTarget(),ht=r.state.buffers.depth.getReversed(),Lt=T.isInstancedMesh===!0,we=T.isBatchedMesh===!0,Qt=!!v.map,ae=!!v.matcap,ve=!!H,nt=ve&&H.isPMREMTexture===!0,xt=!!v.aoMap,mt=!!v.lightMap,Ft=!!v.bumpMap&&v.wireframe===!1,Et=!!v.normalMap,re=!!v.displacementMap,Vt=!!v.emissiveMap,de=!!v.metalnessMap,xe=!!v.roughnessMap,Se=v.anisotropy>0,V=v.clearcoat>0,Ke=v.diffuseRoughness>0,pe=v.dispersion>0,Pe=v.retroreflectivity>0,gt=v.iridescence>0,Ve=v.sheen>0,qt=v.transmission>0,ie=Se&&!!v.anisotropyMap,D=V&&!!v.clearcoatMap,B=V&&!!v.clearcoatNormalMap,W=V&&!!v.clearcoatRoughnessMap,at=Ke&&!!v.diffuseRoughnessMap,it=gt&&!!v.iridescenceMap,vt=gt&&!!v.iridescenceThicknessMap,yt=Ve&&!!v.sheenColorMap,j=Ve&&!!v.sheenRoughnessMap,tt=!!v.specularMap,Mt=!!v.specularColorMap,Ht=!!v.specularIntensityMap,k=qt&&!!v.transmissionMap,$=qt&&!!v.thicknessMap,lt=!!v.gradientMap,At=!!v.alphaMap,St=v.alphaTest>0,Tt=!!v.alphaHash,Zt=!!v.extensions,ct=Ci;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ct=r.toneMapping);let le=nt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,zt={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:Dt,fragmentShader:J,defines:v.defines,customVertexShaderID:dt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:we,batchingColor:we&&T._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&T.instanceColor!==null,instancingMorph:Lt&&T.morphTexture!==null,outputColorSpace:Pt===null?r.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Qt,matcap:ae,envMap:ve,envMapMode:ve&&H.mapping,envMapPMREM:nt,envMapMaxLod:nt?le.length-1:null,envMapSize:nt?le[0].width:null,aoMap:xt,lightMap:mt,bumpMap:Ft,normalMap:Et,displacementMap:re,emissiveMap:Vt,normalMapObjectSpace:Et&&v.normalMapType===Cf,normalMapTangentSpace:Et&&v.normalMapType===Io,packedNormalMap:Et&&v.normalMapType===Io&&J1(v.normalMap.format),metalnessMap:de,roughnessMap:xe,anisotropy:Se,anisotropyMap:ie,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:B,clearcoatRoughnessMap:W,diffuseRoughness:Ke,diffuseRoughnessMap:at,dispersion:pe,retroreflection:Pe,iridescence:gt,iridescenceMap:it,iridescenceThicknessMap:vt,sheen:Ve,sheenColorMap:yt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:Mt,specularIntensityMap:Ht,transmission:qt,transmissionMap:k,thicknessMap:$,gradientMap:lt,opaque:v.transparent===!1&&v.blending===rs&&v.alphaToCoverage===!1,alphaMap:At,alphaTest:St,alphaHash:Tt,combine:v.combine,mapUv:Qt&&d(v.map.channel),aoMapUv:xt&&d(v.aoMap.channel),lightMapUv:mt&&d(v.lightMap.channel),bumpMapUv:Ft&&d(v.bumpMap.channel),normalMapUv:Et&&d(v.normalMap.channel),displacementMapUv:re&&d(v.displacementMap.channel),emissiveMapUv:Vt&&d(v.emissiveMap.channel),metalnessMapUv:de&&d(v.metalnessMap.channel),roughnessMapUv:xe&&d(v.roughnessMap.channel),anisotropyMapUv:ie&&d(v.anisotropyMap.channel),clearcoatMapUv:D&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:B&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:tt&&d(v.specularMap.channel),specularColorMapUv:Mt&&d(v.specularColorMap.channel),specularIntensityMapUv:Ht&&d(v.specularIntensityMap.channel),transmissionMapUv:k&&d(v.transmissionMap.channel),thicknessMapUv:$&&d(v.thicknessMap.channel),alphaMapUv:At&&d(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Et||Se),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!R.attributes.uv&&(Qt||At),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&Et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ot,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&b.length>0,shadowMapType:r.shadowMap.type,toneMapping:ct,decodeVideoTexture:Qt&&v.map.isVideoTexture===!0&&ye.getTransfer(v.map.colorSpace)===Ce,decodeVideoTextureEmissive:Vt&&v.emissiveMap.isVideoTexture===!0&&ye.getTransfer(v.emissiveMap.colorSpace)===Ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ee,flipSided:v.side===fi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function g(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let b in v.defines)M.push(b),M.push(v.defines[b]);return v.isRawShaderMaterial===!1&&(A(M,v),m(M,v)),M.push(v.customProgramCacheKey),M.join()}function A(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function E(v){let M=u[v.type],b;if(M){let w=En[M];b=Is.clone(w.uniforms)}else b=v.uniforms;return b}function _(v,M){let b=h.get(M);return b!==void 0?++b.usedTimes:(b=new X1(r,M,v,n),c.push(b),h.set(M,b)),b}function y(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function x(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:E,acquireProgram:_,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:x}}function K1(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Z1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function fd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function dd(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,g,A,m){let E=r[t];return E===void 0?(E={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:A,group:m},r[t]=E):(E.id=u.id,E.object=u,E.geometry=d,E.material=p,E.materialVariant=o(u),E.groupOrder=g,E.renderOrder=u.renderOrder,E.z=A,E.group=m),t++,E}function l(u,d,p,g,A,m,E){E.reversedDepth===!0&&(A=-A);let _=a(u,d,p,g,A,m);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):e.push(_)}function c(u,d,p,g,A,m){let E=a(u,d,p,g,A,m);p.transmission>0?i.unshift(E):p.transparent===!0?n.unshift(E):e.unshift(E)}function h(u,d){e.length>1&&e.sort(u||Z1),i.length>1&&i.sort(d||fd),n.length>1&&n.sort(d||fd)}function f(){for(let u=t,d=r.length;u<d;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:f,sort:h}}function $1(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new dd,r.set(i,[o])):n>=s.length?(o=new dd,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function j1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new K};break;case"SpotLight":e={position:new N,direction:new N,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new K,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new K,groundColor:new K};break;case"RectAreaLight":e={color:new K,position:new N,halfWidth:new N,halfHeight:new N};break}return r[t.id]=e,e}}}function tv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var ev=0;function iv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function nv(r){let t=new j1,e=tv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new N,s=new $t,o=new $t;function a(c){let h=0,f=0,u=0,d=0,p=0,g=0,A=0,m=0,E=0,_=0,y=0,S=0,x=0,v=0,M=0,b=0;c.sort(iv);for(let T=0,I=c.length;T<I;T++){let C=c[T],R=C.color,F=C.intensity,L=C.distance,H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ls?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=R.r*F,f+=R.g*F,u+=R.b*F;else if(C.isSunLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,Q=e.get(C);Q.shadowIntensity=O.intensity,Q.shadowBias=O.bias,Q.shadowNormalBias=O.normalBias,Q.shadowRadius=O.radius,Q.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=H;let et=O.getViewportCount();for(let ot=0;ot<et;ot++)i.sunShadowMatrix[g+ot]=O.getMatrix(ot),i.sunShadowCascade[g+ot]=O._cascadeData[ot];g+=et,p++}i.sun[d]=z,d++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,Q=e.get(C);Q.shadowIntensity=O.intensity,Q.shadowBias=O.bias,Q.shadowNormalBias=O.normalBias,Q.shadowRadius=O.radius,Q.shadowMapSize=O.mapSize,i.directionalShadow[A]=Q,i.directionalShadowMap[A]=H,i.directionalShadowMatrix[A]=C.shadow.matrix,S++}i.directional[A]=z,A++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(R).multiplyScalar(F),z.distance=L,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[E]=z;let O=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,O.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[E]=O.matrix,C.castShadow){let Q=e.get(C);Q.shadowIntensity=O.intensity,Q.shadowBias=O.bias,Q.shadowNormalBias=O.normalBias,Q.shadowRadius=O.radius,Q.shadowMapSize=O.mapSize,i.spotShadow[E]=Q,i.spotShadowMap[E]=H,v++}E++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(R).multiplyScalar(F),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=z,_++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let O=C.shadow,Q=e.get(C);Q.shadowIntensity=O.intensity,Q.shadowBias=O.bias,Q.shadowNormalBias=O.normalBias,Q.shadowRadius=O.radius,Q.shadowMapSize=O.mapSize,Q.shadowCameraNear=O.camera.near,Q.shadowCameraFar=O.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=C.shadow.matrix,x++}i.point[m]=z,m++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(F),z.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[y]=z,y++}}_>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let w=i.hash;(w.sunLength!==d||w.directionalLength!==A||w.pointLength!==m||w.spotLength!==E||w.rectAreaLength!==_||w.hemiLength!==y||w.numSunShadows!==p||w.numDirectionalShadows!==S||w.numPointShadows!==x||w.numSpotShadows!==v||w.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=A,i.spot.length=E,i.rectArea.length=_,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,w.sunLength=d,w.directionalLength=A,w.pointLength=m,w.spotLength=E,w.rectAreaLength=_,w.hemiLength=y,w.numSunShadows=p,w.numDirectionalShadows=S,w.numPointShadows=x,w.numSpotShadows=v,w.numSpotMaps=M,i.version=ev++)}function l(c,h){let f=0,u=0,d=0,p=0,g=0,A=0,m=h.matrixWorldInverse;for(let E=0,_=c.length;E<_;E++){let y=c[E];if(y.isSunLight){let S=i.sun[f];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),u++}else if(y.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let S=i.hemi[A];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),A++}}}return{setup:a,setupView:l,state:i}}function pd(r){let t=new nv(r),e=[],i=[],n=[];function s(f){h.camera=f,e.length=0,i.length=0,n.length=0}function o(f){f.isLightProbeGrid?n.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sv(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new pd(r),t.set(n,[a])):s>=o.length?(a=new pd(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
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
}`,av=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],lv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Ad=new $t,Bo=new N,Dh=new N;function cv(r,t,e){let i=new jn,n=new rt,s=new rt,o=new me,a=new Va,l=new Qa,c={},h=e.maxTextureSize,f={[ss]:fi,[fi]:ss,[Ee]:Ee},u=new se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:rv,fragmentShader:ov}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ce;p.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new kt(p,u),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=en;let m=this.type;this.render=function(x,v,M){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||x.length===0)return;this.type===lf&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=en);let b=r.getRenderTarget(),w=r.getActiveCubeFace(),T=r.getActiveMipmapLevel(),I=r.state;I.setBlending(kn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=m!==this.type;C&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(F=>F.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,F=x.length;R<F;R++){let L=x[R],H=L.shadow;if(H===void 0){Xt("WebGLShadowMap:",L,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let z=H.getFrameExtents();n.multiply(z),s.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/z.x),n.x=s.x*z.x,H.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/z.y),n.y=s.y*z.y,H.mapSize.y=s.y));let O=r.state.buffers.depth.getReversed();if(H.camera._reversedDepth=O,H.map===null||C===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===pr){if(L.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Xe(n.x,n.y,{format:ls,type:qe,minFilter:We,magFilter:We,generateMipmaps:!1}),H.map.texture.name=L.name+".shadowMap",H.map.depthTexture=new Dn(n.x,n.y,Ei),H.map.depthTexture.name=L.name+".shadowMapDepth",H.map.depthTexture.format=pn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ge,H.map.depthTexture.magFilter=Ge}else L.isPointLight?(H.map=new Fo(n.x),H.map.depthTexture=new eo(n.x,nn)):(H.map=new Xe(n.x,n.y),H.map.depthTexture=new Dn(n.x,n.y,nn)),H.map.depthTexture.name=L.name+".shadowMap",H.map.depthTexture.format=pn,this.type===en?(H.map.depthTexture.compareFunction=O?xh:vh,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ge,H.map.depthTexture.magFilter=Ge);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();L.isPointLight!==!0&&H.updateMatrices(L,M);let et=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let ot=0;ot<Q;ot++){let Dt=H.getCamera(ot);if(L.isPointLight){let J=H.camera,dt=H.matrix,bt=L.distance||J.far;bt!==J.far&&(J.far=bt,J.updateProjectionMatrix()),Bo.setFromMatrixPosition(L.matrixWorld),J.position.copy(Bo),Dh.copy(J.position),Dh.add(av[ot]),J.up.copy(lv[ot]),J.lookAt(Dh),J.updateMatrixWorld(),dt.makeTranslation(-Bo.x,-Bo.y,-Bo.z),Ad.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ad,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)r.setRenderTarget(H.map,ot),r.clear();else{ot===0&&(r.setRenderTarget(H.map),r.clear());let J=H.getViewport(ot);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),I.viewport(o)}i=H.getFrustum(ot),y(v,M,Dt,L,et,this.type)}H.isPointLightShadow!==!0&&this.type===pr&&E(H,M),H.needsUpdate=!1}m=this.type,A.needsUpdate=!1,r.setRenderTarget(b,w,T)};function E(x,v){let M=t.update(g);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null?x.mapPass=new Xe(n.x,n.y,{format:ls,type:qe}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,r.setRenderTarget(x.mapPass),r.clear(),r.renderBufferDirect(v,null,M,u,g,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,r.setRenderTarget(x.map),r.clear(),r.renderBufferDirect(v,null,M,d,g,null)}function _(x,v,M,b){let w=null,T=M.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(T!==void 0)w=T;else if(w=M.isPointLight===!0?l:a,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=w.uuid,C=v.uuid,R=c[I];R===void 0&&(R={},c[I]=R);let F=R[C];F===void 0&&(F=w.clone(),R[C]=F,v.addEventListener("dispose",S)),w=F}if(w.visible=v.visible,w.wireframe=v.wireframe,b===pr?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:f[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=r.properties.get(w);I.light=M}return w}function y(x,v,M,b,w,T){if(x.visible===!1)return;if(x.layers.test(w)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&T===pr)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,x.matrixWorld);let R=t.update(x),F=x.material;if(Array.isArray(F)){let L=R.groups;for(let H=0,z=L.length;H<z;H++){let O=L[H],Q=F[O.materialIndex];if(Q&&Q.visible){let et=_(x,Q,b,T);x.onBeforeShadow(r,x,v,M,R,et,O),r.renderBufferDirect(M,null,R,et,x,O),x.onAfterShadow(r,x,v,M,R,et,O)}}}else if(F.visible){let L=_(x,F,b,T);x.onBeforeShadow(r,x,v,M,R,L,null),r.renderBufferDirect(M,null,R,L,x,null),x.onAfterShadow(r,x,v,M,R,L,null)}}let C=x.children;for(let R=0,F=C.length;R<F;R++)y(C[R],v,M,b,w,T)}function S(x){x.target.removeEventListener("dispose",S);for(let M in c){let b=c[M],w=x.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function hv(r,t){function e(){let k=!1,$=new me,lt=null,At=new me(0,0,0,0);return{setMask:function(St){lt!==St&&!k&&(r.colorMask(St,St,St,St),lt=St)},setLocked:function(St){k=St},setClear:function(St,Tt,Zt,ct,le){le===!0&&(St*=ct,Tt*=ct,Zt*=ct),$.set(St,Tt,Zt,ct),At.equals($)===!1&&(r.clearColor(St,Tt,Zt,ct),At.copy($))},reset:function(){k=!1,lt=null,At.set(-1,0,0,0)}}}function i(){let k=!1,$=!1,lt=null,At=null,St=null;return{setReversed:function(Tt){if($!==Tt){let Zt=t.get("EXT_clip_control");Tt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),$=Tt;let ct=St;St=null,this.setClear(ct)}},getReversed:function(){return $},setTest:function(Tt){Tt?ht(r.DEPTH_TEST):Lt(r.DEPTH_TEST)},setMask:function(Tt){lt!==Tt&&!k&&(r.depthMask(Tt),lt=Tt)},setFunc:function(Tt){if($&&(Tt=kf[Tt]),At!==Tt){switch(Tt){case _a:r.depthFunc(r.NEVER);break;case wa:r.depthFunc(r.ALWAYS);break;case Ea:r.depthFunc(r.LESS);break;case Js:r.depthFunc(r.LEQUAL);break;case ba:r.depthFunc(r.EQUAL);break;case Sa:r.depthFunc(r.GEQUAL);break;case Ys:r.depthFunc(r.GREATER);break;case Ta:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}At=Tt}},setLocked:function(Tt){k=Tt},setClear:function(Tt){St!==Tt&&(St=Tt,$&&(Tt=1-Tt),r.clearDepth(Tt))},reset:function(){k=!1,lt=null,At=null,St=null,$=!1}}}function n(){let k=!1,$=null,lt=null,At=null,St=null,Tt=null,Zt=null,ct=null,le=null;return{setTest:function(zt){k||(zt?ht(r.STENCIL_TEST):Lt(r.STENCIL_TEST))},setMask:function(zt){$!==zt&&!k&&(r.stencilMask(zt),$=zt)},setFunc:function(zt,Ct,he){(lt!==zt||At!==Ct||St!==he)&&(r.stencilFunc(zt,Ct,he),lt=zt,At=Ct,St=he)},setOp:function(zt,Ct,he){(Tt!==zt||Zt!==Ct||ct!==he)&&(r.stencilOp(zt,Ct,he),Tt=zt,Zt=Ct,ct=he)},setLocked:function(zt){k=zt},setClear:function(zt){le!==zt&&(r.clearStencil(zt),le=zt)},reset:function(){k=!1,$=null,lt=null,At=null,St=null,Tt=null,Zt=null,ct=null,le=null}}}let s=new e,o=new i,a=new n,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],g=null,A=!1,m=null,E=null,_=null,y=null,S=null,x=null,v=null,M=new K(0,0,0),b=0,w=!1,T=null,I=null,C=null,R=null,F=null,L=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,z=0,O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=z>=2);let Q=null,et={},ot=r.getParameter(r.SCISSOR_BOX),Dt=r.getParameter(r.VIEWPORT),J=new me().fromArray(ot),dt=new me().fromArray(Dt);function bt(k,$,lt,At){let St=new Uint8Array(4),Tt=r.createTexture();r.bindTexture(k,Tt),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Zt=0;Zt<lt;Zt++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D($,0,r.RGBA,1,1,At,0,r.RGBA,r.UNSIGNED_BYTE,St):r.texImage2D($+Zt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,St);return Tt}let Pt={};Pt[r.TEXTURE_2D]=bt(r.TEXTURE_2D,r.TEXTURE_2D,1),Pt[r.TEXTURE_CUBE_MAP]=bt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[r.TEXTURE_2D_ARRAY]=bt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Pt[r.TEXTURE_3D]=bt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(r.DEPTH_TEST),o.setFunc(Js),Et(!1),re($c),ht(r.CULL_FACE),mt(kn);function ht(k){h[k]!==!0&&(r.enable(k),h[k]=!0)}function Lt(k){h[k]!==!1&&(r.disable(k),h[k]=!1)}function we(k,$){return k===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===$&&u[r.READ_FRAMEBUFFER]===$?!1:(r.bindFramebuffer(r.FRAMEBUFFER,$),u[r.DRAW_FRAMEBUFFER]=$,u[r.READ_FRAMEBUFFER]=$,!0):u[k]===$?!1:(r.bindFramebuffer(k,$),u[k]=$,!0)}function Qt(k){return k===r.FRAMEBUFFER&&(k=r.DRAW_FRAMEBUFFER),u[k]||null}function ae(k,$){let lt=p,At=!1;if(k){lt=d.get($),lt===void 0&&(lt=[],d.set($,lt));let St=k.textures;if(lt.length!==St.length||lt[0]!==r.COLOR_ATTACHMENT0){for(let Tt=0,Zt=St.length;Tt<Zt;Tt++)lt[Tt]=r.COLOR_ATTACHMENT0+Tt;lt.length=St.length,At=!0}}else lt[0]!==r.BACK&&(lt[0]=r.BACK,At=!0);At&&r.drawBuffers(lt)}function ve(k){return g!==k?(r.useProgram(k),g=k,!0):!1}let nt={[On]:r.FUNC_ADD,[cf]:r.FUNC_SUBTRACT,[hf]:r.FUNC_REVERSE_SUBTRACT};nt[uf]=r.MIN,nt[ff]=r.MAX;let xt={[df]:r.ZERO,[os]:r.ONE,[pf]:r.SRC_COLOR,[Mo]:r.SRC_ALPHA,[xf]:r.SRC_ALPHA_SATURATE,[nl]:r.DST_COLOR,[mf]:r.DST_ALPHA,[Af]:r.ONE_MINUS_SRC_COLOR,[yn]:r.ONE_MINUS_SRC_ALPHA,[vf]:r.ONE_MINUS_DST_COLOR,[gf]:r.ONE_MINUS_DST_ALPHA,[Mf]:r.CONSTANT_COLOR,[yf]:r.ONE_MINUS_CONSTANT_COLOR,[_f]:r.CONSTANT_ALPHA,[wf]:r.ONE_MINUS_CONSTANT_ALPHA};function mt(k,$,lt,At,St,Tt,Zt,ct,le,zt){if(k===kn){A===!0&&(Lt(r.BLEND),A=!1);return}if(A===!1&&(ht(r.BLEND),A=!0),k!==Mn){if(k!==m||zt!==w){if((E!==On||S!==On)&&(r.blendEquation(r.FUNC_ADD),E=On,S=On),zt)switch(k){case rs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xo:r.blendFunc(r.ONE,r.ONE);break;case jc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case th:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Yt("WebGLState: Invalid blending: ",k);break}else switch(k){case rs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case jc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",k);break}_=null,y=null,x=null,v=null,M.set(0,0,0),b=0,m=k,w=zt}return}St=St||$,Tt=Tt||lt,Zt=Zt||At,($!==E||St!==S)&&(r.blendEquationSeparate(nt[$],nt[St]),E=$,S=St),(lt!==_||At!==y||Tt!==x||Zt!==v)&&(r.blendFuncSeparate(xt[lt],xt[At],xt[Tt],xt[Zt]),_=lt,y=At,x=Tt,v=Zt),(ct.equals(M)===!1||le!==b)&&(r.blendColor(ct.r,ct.g,ct.b,le),M.copy(ct),b=le),m=k,w=!1}function Ft(k,$){k.side===Ee?Lt(r.CULL_FACE):ht(r.CULL_FACE);let lt=k.side===fi;$&&(lt=!lt),Et(lt),k.blending===rs&&k.transparent===!1?mt(kn):mt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let At=k.stencilWrite;a.setTest(At),At&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),de(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ht(r.SAMPLE_ALPHA_TO_COVERAGE):Lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Et(k){T!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),T=k)}function re(k){k!==of?(ht(r.CULL_FACE),k!==I&&(k===$c?r.cullFace(r.BACK):k===af?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Lt(r.CULL_FACE),I=k}function Vt(k){k!==C&&(H&&r.lineWidth(k),C=k)}function de(k,$,lt){k?(ht(r.POLYGON_OFFSET_FILL),(R!==$||F!==lt)&&(R=$,F=lt,o.getReversed()&&($=-$,lt=-lt),r.polygonOffset($,lt))):Lt(r.POLYGON_OFFSET_FILL)}function xe(k){k?ht(r.SCISSOR_TEST):Lt(r.SCISSOR_TEST)}function Se(k){k===void 0&&(k=r.TEXTURE0+L-1),Q!==k&&(r.activeTexture(k),Q=k)}function V(k,$,lt){lt===void 0&&(Q===null?lt=r.TEXTURE0+L-1:lt=Q);let At=et[lt];At===void 0&&(At={type:void 0,texture:void 0},et[lt]=At),(At.type!==k||At.texture!==$)&&(Q!==lt&&(r.activeTexture(lt),Q=lt),r.bindTexture(k,$||Pt[k]),At.type=k,At.texture=$)}function Ke(){let k=et[Q];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function pe(){try{r.compressedTexImage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function Pe(){try{r.compressedTexImage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function gt(){try{r.texSubImage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function Ve(){try{r.texSubImage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function qt(){try{r.compressedTexSubImage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function ie(){try{r.compressedTexSubImage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function D(){try{r.texStorage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function B(){try{r.texStorage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function W(){try{r.texImage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function at(){try{r.texImage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function it(k){return f[k]!==void 0?f[k]:r.getParameter(k)}function vt(k,$){f[k]!==$&&(r.pixelStorei(k,$),f[k]=$)}function yt(k){J.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),J.copy(k))}function j(k){dt.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),dt.copy(k))}function tt(k,$){let lt=c.get($);lt===void 0&&(lt=new WeakMap,c.set($,lt));let At=lt.get(k);At===void 0&&(At=r.getUniformBlockIndex($,k.name),r.uniformBlockBinding($,At,At),lt.set(k,At))}function Mt(k,$,lt){let St=c.get($).get(k);l[St]!==lt&&(r.bindBufferBase(r.UNIFORM_BUFFER,St,lt),l[St]=lt)}function Ht(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,et={},u={},l={},d=new WeakMap,p=[],g=null,A=!1,m=null,E=null,_=null,y=null,S=null,x=null,v=null,M=new K(0,0,0),b=0,w=!1,T=null,I=null,C=null,R=null,F=null,J.set(0,0,r.canvas.width,r.canvas.height),dt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ht,disable:Lt,bindFramebuffer:we,getBoundFramebuffer:Qt,drawBuffers:ae,useProgram:ve,setBlending:mt,setMaterial:Ft,setFlipSided:Et,setCullFace:re,setLineWidth:Vt,setPolygonOffset:de,setScissorTest:xe,activeTexture:Se,bindTexture:V,unbindTexture:Ke,compressedTexImage2D:pe,compressedTexImage3D:Pe,texImage2D:W,texImage3D:at,pixelStorei:vt,getParameter:it,updateUBOMapping:tt,uniformBlockBinding:Mt,texStorage2D:D,texStorage3D:B,texSubImage2D:gt,texSubImage3D:Ve,compressedTexSubImage2D:qt,compressedTexSubImage3D:ie,scissor:yt,viewport:j,reset:Ht}}function uv(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,g=new FinalizationRegistry(D=>p.delete(D)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,B){return A?new OffscreenCanvas(D,B):$s("canvas")}function E(D,B,W){let at=1,it=ie(D);if((it.width>W||it.height>W)&&(at=W/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let vt=Math.floor(at*it.width),yt=Math.floor(at*it.height);u===void 0&&(u=m(vt,yt));let j=B?m(vt,yt):u;return j.width=vt,j.height=yt,j.getContext("2d").drawImage(D,0,0,vt,yt),Xt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+vt+"x"+yt+")."),j}else return"data"in D&&Xt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function _(D){return D.type===Ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function y(D){r.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(D,B,W,at,it,vt=!1){if(D!==null){if(r[D]!==void 0)return r[D];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let yt;at&&(yt=t.get("EXT_texture_norm16"),yt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=B;if(B===r.RED&&(W===r.FLOAT&&(j=r.R32F),W===r.HALF_FLOAT&&(j=r.R16F),W===r.UNSIGNED_BYTE&&(j=r.R8),W===r.UNSIGNED_SHORT&&yt&&(j=yt.R16_EXT),W===r.SHORT&&yt&&(j=yt.R16_SNORM_EXT)),B===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.R8UI),W===r.UNSIGNED_SHORT&&(j=r.R16UI),W===r.UNSIGNED_INT&&(j=r.R32UI),W===r.BYTE&&(j=r.R8I),W===r.SHORT&&(j=r.R16I),W===r.INT&&(j=r.R32I)),B===r.RG&&(W===r.FLOAT&&(j=r.RG32F),W===r.HALF_FLOAT&&(j=r.RG16F),W===r.UNSIGNED_BYTE&&(j=r.RG8),W===r.UNSIGNED_SHORT&&yt&&(j=yt.RG16_EXT),W===r.SHORT&&yt&&(j=yt.RG16_SNORM_EXT)),B===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RG8UI),W===r.UNSIGNED_SHORT&&(j=r.RG16UI),W===r.UNSIGNED_INT&&(j=r.RG32UI),W===r.BYTE&&(j=r.RG8I),W===r.SHORT&&(j=r.RG16I),W===r.INT&&(j=r.RG32I)),B===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RGB8UI),W===r.UNSIGNED_SHORT&&(j=r.RGB16UI),W===r.UNSIGNED_INT&&(j=r.RGB32UI),W===r.BYTE&&(j=r.RGB8I),W===r.SHORT&&(j=r.RGB16I),W===r.INT&&(j=r.RGB32I)),B===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),W===r.UNSIGNED_INT&&(j=r.RGBA32UI),W===r.BYTE&&(j=r.RGBA8I),W===r.SHORT&&(j=r.RGBA16I),W===r.INT&&(j=r.RGBA32I)),B===r.RGB&&(W===r.UNSIGNED_SHORT&&yt&&(j=yt.RGB16_EXT),W===r.SHORT&&yt&&(j=yt.RGB16_SNORM_EXT),W===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(j=r.R11F_G11F_B10F)),B===r.RGBA){let tt=vt?Wr:ye.getTransfer(it);W===r.FLOAT&&(j=r.RGBA32F),W===r.HALF_FLOAT&&(j=r.RGBA16F),W===r.UNSIGNED_BYTE&&(j=tt===Ce?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT&&yt&&(j=yt.RGBA16_EXT),W===r.SHORT&&yt&&(j=yt.RGBA16_SNORM_EXT),W===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(D,B){let W;return D?B===null||B===nn||B===bs?W=r.DEPTH24_STENCIL8:B===Ei?W=r.DEPTH32F_STENCIL8:B===Ar&&(W=r.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===nn||B===bs?W=r.DEPTH_COMPONENT24:B===Ei?W=r.DEPTH_COMPONENT32F:B===Ar&&(W=r.DEPTH_COMPONENT16),W}function M(D,B){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ge&&D.minFilter!==We?Math.log2(Math.max(B.width,B.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?B.mipmaps.length:1}function b(D){let B=new WeakRef(D);i.get(D).__ref=B,p.add(B),g.register(D,B,B)}function w(D){let B=i.get(D).__ref;B!==void 0&&(p.delete(B),g.unregister(B))}function T(D){C(D.target)}function I(D){R(D.target)}function C(D){D.removeEventListener("dispose",T),w(D),L(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function R(D){D.removeEventListener("dispose",I),w(D),z(D)}function F(){for(let D of p){let B=D.deref();B!==void 0&&(B.isRenderTarget===!0?R(B):C(B))}p.clear(),f.clear()}function L(D){let B=i.get(D);if(B.__webglInit===void 0)return;let W=D.source,at=d.get(W);if(at){let it=at[B.__cacheKey];it.usedTimes--,it.usedTimes===0&&H(D),Object.keys(at).length===0&&d.delete(W)}i.remove(D)}function H(D){let B=i.get(D);r.deleteTexture(B.__webglTexture);let W=D.source,at=d.get(W);delete at[B.__cacheKey],o.memory.textures--}function z(D){let B=i.get(D);B.__depthDisposeCallback&&B.__depthDisposeCallback();let W=D.depthTexture;if(W&&W.renderTarget===D&&C(W),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(B.__webglFramebuffer[it]))for(let vt=0;vt<B.__webglFramebuffer[it].length;vt++)r.deleteFramebuffer(B.__webglFramebuffer[it][vt]);else r.deleteFramebuffer(B.__webglFramebuffer[it]);B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer[it])}else{if(Array.isArray(B.__webglFramebuffer))for(let it=0;it<B.__webglFramebuffer.length;it++)r.deleteFramebuffer(B.__webglFramebuffer[it]);else r.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&r.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let it=0;it<B.__webglColorRenderbuffer.length;it++)B.__webglColorRenderbuffer[it]&&r.deleteRenderbuffer(B.__webglColorRenderbuffer[it]);B.__webglDepthRenderbuffer&&r.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let at=D.textures;for(let it=0,vt=at.length;it<vt;it++){let yt=i.get(at[it]);yt.__webglTexture&&(r.deleteTexture(yt.__webglTexture),o.memory.textures--),i.remove(at[it])}i.remove(D)}let O=0;function Q(){O=0}function et(){return O}function ot(D){O=D}function Dt(){let D=O;return D>=n.maxTextures&&Xt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+n.maxTextures),O+=1,D}function J(D){let B=[];return B.push(D.wrapS),B.push(D.wrapT),B.push(D.wrapR||0),B.push(D.magFilter),B.push(D.minFilter),B.push(D.anisotropy),B.push(D.internalFormat),B.push(D.format),B.push(D.type),B.push(D.generateMipmaps),B.push(D.mipmapsAutoUpdate),B.push(D.premultiplyAlpha),B.push(D.flipY),B.push(D.unpackAlignment),B.push(D.colorSpace),B.join()}function dt(D,B){let W=i.get(D);if(D.isVideoTexture&&Ve(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let at=D.image;if(at===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(W,D,B);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+B)}function bt(D,B){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){mt(W,D,B);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+B)}function Pt(D,B){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){mt(W,D,B);return}e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+B)}function ht(D,B){let W=i.get(D);if(D.version>0&&W.__version!==D.version){Ft(W,D,B);return}e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+B)}let Lt={[dn]:r.REPEAT,[un]:r.CLAMP_TO_EDGE,[Ks]:r.MIRRORED_REPEAT},we={[Ge]:r.NEAREST,[rl]:r.NEAREST_MIPMAP_NEAREST,[ch]:r.NEAREST_MIPMAP_LINEAR,[We]:r.LINEAR,[Sf]:r.LINEAR_MIPMAP_NEAREST,[Qi]:r.LINEAR_MIPMAP_LINEAR},Qt={[Rf]:r.NEVER,[Mh]:r.ALWAYS,[Bf]:r.LESS,[vh]:r.LEQUAL,[Pf]:r.EQUAL,[xh]:r.GEQUAL,[Ff]:r.GREATER,[Lf]:r.NOTEQUAL};function ae(D,B){let W=B.magFilter,at=B.minFilter;if(B.type===Ei&&B.format!==pn&&B.format!==_n&&t.has("OES_texture_float_linear")===!1&&((W!==Ge||at!==Ge&&at!==rl)&&fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ge,at=at!==Ge&&at!==We&&B.mipmaps.length>0?rl:Ge),r.texParameteri(D,r.TEXTURE_WRAP_S,Lt[B.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,Lt[B.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,Lt[B.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,we[W]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,we[at]),B.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,Qt[B.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===Ge||B.minFilter!==ch&&B.minFilter!==Qi||B.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||i.get(B).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");r.texParameterf(D,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,n.getMaxAnisotropy())),i.get(B).__currentAnisotropy=B.anisotropy}}}function ve(D,B){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,B.addEventListener("dispose",T),b(B));let at=B.source,it=d.get(at);it===void 0&&(it={},d.set(at,it));let vt=J(B);if(vt!==D.__cacheKey){it[vt]===void 0&&(it[vt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[vt].usedTimes++;let yt=it[D.__cacheKey];yt!==void 0&&(it[D.__cacheKey].usedTimes--,yt.usedTimes===0&&H(B)),D.__cacheKey=vt,D.__webglTexture=it[vt].texture}return W}function nt(D,B,W){return Math.floor(Math.floor(D/W)/B)}function xt(D,B,W,at){let vt=D.updateRanges;if(vt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,B.width,B.height,W,at,B.data);else{vt.sort((Ht,k)=>Ht.start-k.start);let yt=0;for(let Ht=1;Ht<vt.length;Ht++){let k=vt[yt],$=vt[Ht],lt=k.start+k.count,At=nt($.start,B.width,4),St=nt(k.start,B.width,4);$.start<=lt+1&&At===St&&nt($.start+$.count-1,B.width,4)===At?k.count=Math.max(k.count,$.start+$.count-k.start):(++yt,vt[yt]=$)}vt.length=yt+1;let j=e.getParameter(r.UNPACK_ROW_LENGTH),tt=e.getParameter(r.UNPACK_SKIP_PIXELS),Mt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,B.width);for(let Ht=0,k=vt.length;Ht<k;Ht++){let $=vt[Ht],lt=Math.floor($.start/4),At=Math.ceil($.count/4),St=lt%B.width,Tt=Math.floor(lt/B.width),Zt=At,ct=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,St),e.pixelStorei(r.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(r.TEXTURE_2D,0,St,Tt,Zt,ct,W,at,B.data)}D.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,j),e.pixelStorei(r.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(r.UNPACK_SKIP_ROWS,Mt)}}function mt(D,B,W){let at=r.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(at=r.TEXTURE_2D_ARRAY),B.isData3DTexture&&(at=r.TEXTURE_3D);let it=ve(D,B),vt=B.source;e.bindTexture(at,D.__webglTexture,r.TEXTURE0+W);let yt=i.get(vt);if(vt.version!==yt.__version||it===!0){if(e.activeTexture(r.TEXTURE0+W),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){let ct=ye.getPrimaries(ye.workingColorSpace),le=B.colorSpace===Ni?null:ye.getPrimaries(B.colorSpace),zt=B.colorSpace===Ni||ct===le?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,B.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(r.UNPACK_ALIGNMENT,B.unpackAlignment);let tt=E(B.image,!1,n.maxTextureSize);tt=qt(B,tt);let Mt=s.convert(B.format,B.colorSpace),Ht=s.convert(B.type),k=x(B.internalFormat,Mt,Ht,B.normalized,B.colorSpace,B.isVideoTexture);ae(at,B);let $,lt=B.mipmaps,At=B.isVideoTexture!==!0,St=yt.__version===void 0||it===!0,Tt=vt.dataReady,Zt=M(B,tt);if(B.isDepthTexture)k=v(B.format===_n,B.type),St&&(At?e.texStorage2D(r.TEXTURE_2D,1,k,tt.width,tt.height):e.texImage2D(r.TEXTURE_2D,0,k,tt.width,tt.height,0,Mt,Ht,null));else if(B.isDataTexture)if(lt.length>0){At&&St&&e.texStorage2D(r.TEXTURE_2D,Zt,k,lt[0].width,lt[0].height);for(let ct=0,le=lt.length;ct<le;ct++)$=lt[ct],At?Tt&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,$.width,$.height,Mt,Ht,$.data):e.texImage2D(r.TEXTURE_2D,ct,k,$.width,$.height,0,Mt,Ht,$.data);B.generateMipmaps=!1}else At?(St&&e.texStorage2D(r.TEXTURE_2D,Zt,k,tt.width,tt.height),Tt&&xt(B,tt,Mt,Ht)):e.texImage2D(r.TEXTURE_2D,0,k,tt.width,tt.height,0,Mt,Ht,tt.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){At&&St&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Zt,k,lt[0].width,lt[0].height,tt.depth);for(let ct=0,le=lt.length;ct<le;ct++)if($=lt[ct],B.format!==ni)if(Mt!==null)if(At){if(Tt)if(B.layerUpdates.size>0){let zt=Ih($.width,$.height,B.format,B.type);for(let Ct of B.layerUpdates){let he=$.data.subarray(Ct*zt/$.data.BYTES_PER_ELEMENT,(Ct+1)*zt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,Ct,$.width,$.height,1,Mt,he)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,tt.depth,Mt,$.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ct,k,$.width,$.height,tt.depth,0,$.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Tt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,tt.depth,Mt,Ht,$.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ct,k,$.width,$.height,tt.depth,0,Mt,Ht,$.data);B.layerUpdates.size>0&&B.clearLayerUpdates()}else{At&&St&&e.texStorage2D(r.TEXTURE_2D,Zt,k,lt[0].width,lt[0].height);for(let ct=0,le=lt.length;ct<le;ct++)$=lt[ct],B.format!==ni?Mt!==null?At?Tt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ct,0,0,$.width,$.height,Mt,$.data):e.compressedTexImage2D(r.TEXTURE_2D,ct,k,$.width,$.height,0,$.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Tt&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,$.width,$.height,Mt,Ht,$.data):e.texImage2D(r.TEXTURE_2D,ct,k,$.width,$.height,0,Mt,Ht,$.data)}else if(B.isDataArrayTexture)if(At){if(St&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Zt,k,tt.width,tt.height,tt.depth),Tt)if(B.layerUpdates.size>0){let ct=Ih(tt.width,tt.height,B.format,B.type);for(let le of B.layerUpdates){let zt=tt.data.subarray(le*ct/tt.data.BYTES_PER_ELEMENT,(le+1)*ct/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,le,tt.width,tt.height,1,Mt,Ht,zt)}B.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,Mt,Ht,tt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,k,tt.width,tt.height,tt.depth,0,Mt,Ht,tt.data);else if(B.isData3DTexture)At?(St&&e.texStorage3D(r.TEXTURE_3D,Zt,k,tt.width,tt.height,tt.depth),Tt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,Mt,Ht,tt.data)):e.texImage3D(r.TEXTURE_3D,0,k,tt.width,tt.height,tt.depth,0,Mt,Ht,tt.data);else if(B.isFramebufferTexture){if(St)if(At)e.texStorage2D(r.TEXTURE_2D,Zt,k,tt.width,tt.height);else{let ct=tt.width,le=tt.height;for(let zt=0;zt<Zt;zt++)e.texImage2D(r.TEXTURE_2D,zt,k,ct,le,0,Mt,Ht,null),ct>>=1,le>>=1}}else if(B.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ct=r.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ct){ct.appendChild(tt),f.add(B),ct.onpaint=he=>{let Ze=he.changedElements;for(let Xi of f)Ze.includes(Xi.image)&&(Xi.needsUpdate=!0)},ct.requestPaint();return}let le;try{le=ct.getElementImageDefaultSize(tt)}catch(he){if(he.name!=="InvalidStateError")throw he;ct.requestPaint();return}let zt=Math.ceil(le.width),Ct=Math.ceil(le.height);if(zt===0||Ct===0)return;(St||D.__width!==zt||D.__height!==Ct)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,zt,Ct,0,r.RGBA,r.UNSIGNED_BYTE,null),D.__width=zt,D.__height=Ct),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,tt,{width:zt,height:Ct}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(lt.length>0){if(At&&St){let ct=ie(lt[0]);e.texStorage2D(r.TEXTURE_2D,Zt,k,ct.width,ct.height)}for(let ct=0,le=lt.length;ct<le;ct++)$=lt[ct],At?Tt&&e.texSubImage2D(r.TEXTURE_2D,ct,0,0,Mt,Ht,$):e.texImage2D(r.TEXTURE_2D,ct,k,Mt,Ht,$);B.generateMipmaps=!1}else if(At){if(St){let ct=ie(tt);e.texStorage2D(r.TEXTURE_2D,Zt,k,ct.width,ct.height)}Tt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Ht,tt)}else e.texImage2D(r.TEXTURE_2D,0,k,Mt,Ht,tt);_(B)&&B.mipmapsAutoUpdate===!0&&y(at),yt.__version=vt.version,B.onUpdate&&B.onUpdate(B)}D.__version=B.version}function Ft(D,B,W){if(B.image.length!==6)return;let at=ve(D,B),it=B.source;e.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+W);let vt=i.get(it);if(it.version!==vt.__version||at===!0){e.activeTexture(r.TEXTURE0+W);let yt=ye.getPrimaries(ye.workingColorSpace),j=B.colorSpace===Ni?null:ye.getPrimaries(B.colorSpace),tt=B.colorSpace===Ni||yt===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,B.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,B.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Mt=B.isCompressedTexture||B.image[0].isCompressedTexture,Ht=B.image[0]&&B.image[0].isDataTexture,k=[];for(let Ct=0;Ct<6;Ct++)!Mt&&!Ht?k[Ct]=E(B.image[Ct],!0,n.maxCubemapSize):k[Ct]=Ht?B.image[Ct].image:B.image[Ct],k[Ct]=qt(B,k[Ct]);let $=k[0],lt=s.convert(B.format,B.colorSpace),At=s.convert(B.type),St=x(B.internalFormat,lt,At,B.normalized,B.colorSpace),Tt=B.isVideoTexture!==!0,Zt=vt.__version===void 0||at===!0,ct=it.dataReady,le=M(B,$);ae(r.TEXTURE_CUBE_MAP,B);let zt;if(B.isDepthTexture){if(St=v(B.format===_n,B.type),Zt)if(Tt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,St,$.width,$.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,$.width,$.height,0,lt,At,null)}else if(Mt){Tt&&Zt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,le,St,$.width,$.height);for(let Ct=0;Ct<6;Ct++){zt=k[Ct].mipmaps;for(let he=0;he<zt.length;he++){let Ze=zt[he];B.format!==ni?lt!==null?Tt?ct&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,0,0,Ze.width,Ze.height,lt,Ze.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,St,Ze.width,Ze.height,0,Ze.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,0,0,Ze.width,Ze.height,lt,At,Ze.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,St,Ze.width,Ze.height,0,lt,At,Ze.data)}}}else{if(zt=B.mipmaps,Tt&&Zt){zt.length>0&&le++;let Ct=ie(k[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,le,St,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ht){Tt?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,k[Ct].width,k[Ct].height,lt,At,k[Ct].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,k[Ct].width,k[Ct].height,0,lt,At,k[Ct].data);for(let he=0;he<zt.length;he++){let Xi=zt[he].image[Ct].image;Tt?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,0,0,Xi.width,Xi.height,lt,At,Xi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,St,Xi.width,Xi.height,0,lt,At,Xi.data)}}else{Tt?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,lt,At,k[Ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,lt,At,k[Ct]);for(let he=0;he<zt.length;he++){let Ze=zt[he];Tt?ct&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,0,0,lt,At,Ze.image[Ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,St,lt,At,Ze.image[Ct])}}}_(B)&&B.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),vt.__version=it.version,B.onUpdate&&B.onUpdate(B)}D.__version=B.version}function Et(D,B,W,at,it,vt){let yt=s.convert(W.format,W.colorSpace),j=s.convert(W.type),tt=x(W.internalFormat,yt,j,W.normalized,W.colorSpace),Mt=i.get(B),Ht=i.get(W);if(Ht.__renderTarget=B,!Mt.__hasExternalTextures){let k=Math.max(1,B.width>>vt),$=Math.max(1,B.height>>vt);it===r.TEXTURE_3D||it===r.TEXTURE_2D_ARRAY?e.texImage3D(it,vt,tt,k,$,B.depth,0,yt,j,null):e.texImage2D(it,vt,tt,k,$,0,yt,j,null)}e.bindFramebuffer(r.FRAMEBUFFER,D),gt(B)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,it,Ht.__webglTexture,0,Pe(B)):(it===r.TEXTURE_2D||it>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,at,it,Ht.__webglTexture,vt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function re(D,B,W){if(r.bindRenderbuffer(r.RENDERBUFFER,D),B.depthBuffer){let at=B.depthTexture,it=at&&at.isDepthTexture?at.type:null,vt=v(B.stencilBuffer,it),yt=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;gt(B)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe(B),vt,B.width,B.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe(B),vt,B.width,B.height):r.renderbufferStorage(r.RENDERBUFFER,vt,B.width,B.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,yt,r.RENDERBUFFER,D)}else{let at=B.textures;for(let it=0;it<at.length;it++){let vt=at[it],yt=s.convert(vt.format,vt.colorSpace),j=s.convert(vt.type),tt=x(vt.internalFormat,yt,j,vt.normalized,vt.colorSpace);gt(B)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe(B),tt,B.width,B.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe(B),tt,B.width,B.height):r.renderbufferStorage(r.RENDERBUFFER,tt,B.width,B.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Vt(D,B,W){let at=B.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,D),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(B.depthTexture);it.__renderTarget=B;let vt=at?B.depthTexture.image[0]:B.depthTexture.image;(!it.__webglTexture||vt.width!==B.width||vt.height!==B.height)&&(vt.width=B.width,vt.height=B.height,B.depthTexture.needsUpdate=!0),at?ht(B.depthTexture,0):dt(B.depthTexture,0);let yt=it.__webglTexture,j=Pe(B),tt=at?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,Mt=B.depthTexture.format===_n?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(B.depthTexture.format===pn)gt(B)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,tt,yt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,Mt,tt,yt,0);else if(B.depthTexture.format===_n)gt(B)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,tt,yt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,Mt,tt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(D){let B=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==D.depthTexture){let at=D.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),at){let it=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),B.__depthDisposeCallback=it}B.__boundDepthTexture=at}if(D.depthTexture&&!B.__autoAllocateDepthBuffer)if(W)for(let at=0;at<6;at++)Vt(B.__webglFramebuffer[at],D,at);else D.texture.mipmaps.length>0?Vt(B.__webglFramebuffer[0],D,0):Vt(B.__webglFramebuffer,D,0);else if(W){B.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(r.FRAMEBUFFER,B.__webglFramebuffer[at]),B.__webglDepthbuffer[at]===void 0)B.__webglDepthbuffer[at]=r.createRenderbuffer(),re(B.__webglDepthbuffer[at],D,!1);else{let it=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=B.__webglDepthbuffer[at];r.bindRenderbuffer(r.RENDERBUFFER,vt),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,vt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,B.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=r.createRenderbuffer(),re(B.__webglDepthbuffer,D,!1);else{let it=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=B.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,vt),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,vt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function xe(D,B,W){let at=i.get(D);B!==void 0&&Et(at.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&de(D)}function Se(D){let B=D.texture,W=i.get(D),at=i.get(B);D.addEventListener("dispose",I),b(D);let it=D.textures,vt=D.isWebGLCubeRenderTarget===!0,yt=it.length>1;if(yt||(at.__webglTexture===void 0&&(at.__webglTexture=r.createTexture()),at.__version=B.version,o.memory.textures++),vt){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(B.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let tt=0;tt<B.mipmaps.length;tt++)W.__webglFramebuffer[j][tt]=r.createFramebuffer()}else W.__webglFramebuffer[j]=r.createFramebuffer()}else{if(B.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<B.mipmaps.length;j++)W.__webglFramebuffer[j]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(yt)for(let j=0,tt=it.length;j<tt;j++){let Mt=i.get(it[j]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=r.createTexture(),o.memory.textures++)}if(D.samples>0&&gt(D)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){let tt=it[j];W.__webglColorRenderbuffer[j]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let Mt=s.convert(tt.format,tt.colorSpace),Ht=s.convert(tt.type),k=x(tt.internalFormat,Mt,Ht,tt.normalized,tt.colorSpace,D.isXRRenderTarget===!0),$=Pe(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,$,k,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+j,r.RENDERBUFFER,W.__webglColorRenderbuffer[j])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),re(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(vt){e.bindTexture(r.TEXTURE_CUBE_MAP,at.__webglTexture),ae(r.TEXTURE_CUBE_MAP,B);for(let j=0;j<6;j++)if(B.mipmaps.length>0)for(let tt=0;tt<B.mipmaps.length;tt++)Et(W.__webglFramebuffer[j][tt],D,B,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else Et(W.__webglFramebuffer[j],D,B,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);_(B)?y(r.TEXTURE_CUBE_MAP):B.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let j=0,tt=it.length;j<tt;j++){let Mt=it[j],Ht=i.get(Mt),k=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(k=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(k,Ht.__webglTexture),ae(k,Mt),Et(W.__webglFramebuffer,D,Mt,r.COLOR_ATTACHMENT0+j,k,0),_(Mt)&&y(k)}e.unbindTexture()}else{let j=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(j,at.__webglTexture),ae(j,B),B.mipmaps.length>0)for(let tt=0;tt<B.mipmaps.length;tt++)Et(W.__webglFramebuffer[tt],D,B,r.COLOR_ATTACHMENT0,j,tt);else Et(W.__webglFramebuffer,D,B,r.COLOR_ATTACHMENT0,j,0);_(B)?y(j):B.mipmaps.length>0&&r.texParameteri(j,r.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&de(D)}function V(D){let B=D.textures;for(let W=0,at=B.length;W<at;W++){let it=B[W];if(_(it)&&it.mipmapsAutoUpdate===!0){let vt=S(D),yt=i.get(it).__webglTexture;e.bindTexture(vt,yt),y(vt),e.unbindTexture()}}}let Ke=[];function pe(D){if(D.samples>0){if(gt(D)===!1){let B=D.textures,W=D.width,at=D.height,it=r.COLOR_BUFFER_BIT,vt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=i.get(D),j=B.length>1;if(j)for(let Mt=0;Mt<B.length;Mt++)e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Mt=0;Mt<B.length;Mt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=r.STENCIL_BUFFER_BIT)),j){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[Mt]);let Ht=i.get(B[Mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ht,0)}r.blitFramebuffer(0,0,W,at,0,0,W,at,it,r.NEAREST),l===!0&&(Ke.length=0,Ke.push(r.COLOR_ATTACHMENT0+Mt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ke.push(vt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),j)for(let Mt=0;Mt<B.length;Mt++){e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,yt.__webglColorRenderbuffer[Mt]);let Ht=i.get(B[Mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,Ht,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let B=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[B])}}}function Pe(D){return Math.min(n.maxSamples,D.samples)}function gt(D){let B=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function Ve(D){let B=o.render.frame;h.get(D)!==B&&(h.set(D,B),D.update())}function qt(D,B){let W=D.colorSpace,at=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Qr&&W!==Ni&&(ye.getTransfer(W)===Ce?(at!==ni||it!==Ii)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",W)),B}function ie(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=Q,this.getTextureUnits=et,this.setTextureUnits=ot,this.setTexture2D=dt,this.setTexture2DArray=bt,this.setTexture3D=Pt,this.setTextureCube=ht,this.rebindTextures=xe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=gt,this.dispose=F}function fv(r,t){function e(i,n=Ni){let s,o=ye.getTransfer(n);if(i===Ii)return r.UNSIGNED_BYTE;if(i===al)return r.UNSIGNED_SHORT_4_4_4_4;if(i===ll)return r.UNSIGNED_SHORT_5_5_5_1;if(i===fh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===dh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===hh)return r.BYTE;if(i===uh)return r.SHORT;if(i===Ar)return r.UNSIGNED_SHORT;if(i===ol)return r.INT;if(i===nn)return r.UNSIGNED_INT;if(i===Ei)return r.FLOAT;if(i===qe)return r.HALF_FLOAT;if(i===ph)return r.ALPHA;if(i===Ah)return r.RGB;if(i===ni)return r.RGBA;if(i===pn)return r.DEPTH_COMPONENT;if(i===_n)return r.DEPTH_STENCIL;if(i===cl)return r.RED;if(i===hl)return r.RED_INTEGER;if(i===ls)return r.RG;if(i===ul)return r.RG_INTEGER;if(i===fl)return r.RGBA_INTEGER;if(i===wo||i===Eo||i===bo||i===So)if(o===Ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===So)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dl||i===pl||i===Al||i===ml)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===dl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Al)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ml)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gl||i===vl||i===xl||i===Ml||i===yl||i===To||i===_l)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===gl||i===vl)return o===Ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ml)return s.COMPRESSED_R11_EAC;if(i===yl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===To)return s.COMPRESSED_RG11_EAC;if(i===_l)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wl||i===El||i===bl||i===Sl||i===Tl||i===Cl||i===Il||i===Rl||i===Bl||i===Pl||i===Fl||i===Ll||i===Hl||i===Dl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ll)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ul||i===Nl||i===kl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ul)return o===Ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ol||i===zl||i===Co||i===Gl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ol)return s.COMPRESSED_RED_RGTC1_EXT;if(i===zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new se({vertexShader:dv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Ie(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends An{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,g=typeof XRWebGLBinding<"u",A=new Qh,m={},E=e.getContextAttributes(),_=null,y=null,S=[],x=[],v=new rt,M=null,b=null,w=new li;w.viewport=new me;let T=new li;T.viewport=new me;let I=[w,T],C=new el,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let dt=S[J];return dt===void 0&&(dt=new ir,S[J]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(J){let dt=S[J];return dt===void 0&&(dt=new ir,S[J]=dt),dt.getGripSpace()},this.getHand=function(J){let dt=S[J];return dt===void 0&&(dt=new ir,S[J]=dt),dt.getHandSpace()};function L(J){let dt=x.indexOf(J.inputSource);if(dt===-1)return;let bt=S[dt];bt!==void 0&&(bt.update(J.inputSource,J.frame,c||o),bt.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",z);for(let J=0;J<S.length;J++){let dt=x[J];dt!==null&&(x[J]=null,S[J].disconnect(dt))}R=null,F=null,A.reset();for(let J in m)delete m[J];if(t.setRenderTarget(_),d=null,u=null,f=null,n=null,y=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),b!==null){let J=b.camera;J.fov=b.fov,J.zoom=b.zoom,J.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",H),n.addEventListener("inputsourceschange",z),E.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Pt=null,ht=null;E.depth&&(ht=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=E.stencil?_n:pn,Pt=E.stencil?bs:nn);let Lt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Lt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Xe(u.textureWidth,u.textureHeight,{format:ni,type:Ii,depthTexture:new Dn(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,bt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xe(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Dt.setContext(n),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function z(J){for(let dt=0;dt<J.removed.length;dt++){let bt=J.removed[dt],Pt=x.indexOf(bt);Pt>=0&&(x[Pt]=null,S[Pt].disconnect(bt))}for(let dt=0;dt<J.added.length;dt++){let bt=J.added[dt],Pt=x.indexOf(bt);if(Pt===-1){for(let Lt=0;Lt<S.length;Lt++)if(Lt>=x.length){x.push(bt),Pt=Lt;break}else if(x[Lt]===null){x[Lt]=bt,Pt=Lt;break}if(Pt===-1)break}let ht=S[Pt];ht&&ht.connect(bt)}}function O(J,dt){dt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(dt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let dt=J.near,bt=J.far;A.texture!==null&&(A.depthNear>0&&(dt=A.depthNear),A.depthFar>0&&(bt=A.depthFar)),C.near=T.near=w.near=dt,C.far=T.far=w.far=bt,(R!==C.near||F!==C.far)&&(n.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,F=C.far),C.layers.mask=J.layers.mask|6,w.layers.mask=C.layers.mask&-5,T.layers.mask=C.layers.mask&-3;let Pt=J.parent,ht=C.cameras;O(C,Pt);for(let Lt=0;Lt<ht.length;Lt++)O(ht[Lt],Pt);C.projectionMatrix.copy(w.projectionMatrix),C.projectionMatrixInverse.copy(w.projectionMatrixInverse),b===null&&J.isPerspectiveCamera&&(b={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,C,Pt)};function Q(J,dt,bt){bt===null?J.matrix.copy(dt.matrixWorld):(J.matrix.copy(bt.matrixWorld),J.matrix.invert(),J.matrix.multiply(dt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(dt.projectionMatrix),J.projectionMatrixInverse.copy(dt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=tr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(C)},this.getCameraTexture=function(J){return m[J]};let et=null;function ot(J,dt){if(h=dt.getViewerPose(c||o),p=dt,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Pt=!1;bt.length!==C.cameras.length&&(C.cameras.length=0,Pt=!0);for(let Qt=0;Qt<bt.length;Qt++){let ae=bt[Qt],ve=null;if(d!==null)ve=d.getViewport(ae);else{let xt=f.getViewSubImage(u,ae);ve=xt.viewport,Qt===0&&(t.setRenderTargetTextures(y,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(y))}let nt=I[Qt];nt===void 0&&(nt=new li,nt.layers.enable(Qt),nt.viewport=new me,I[Qt]=nt),nt.matrix.fromArray(ae.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ae.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ve.x,ve.y,ve.width,ve.height),Qt===0&&(C.matrix.copy(nt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Pt===!0&&C.cameras.push(nt)}let ht=n.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let Qt=f.getDepthInformation(bt[0]);Qt&&Qt.isValid&&Qt.texture&&A.init(Qt,n.renderState)}if(ht&&ht.includes("camera-access")&&g){t.state.unbindTexture(),f=i.getBinding();for(let Qt=0;Qt<bt.length;Qt++){let ae=bt[Qt].camera;if(ae){let ve=m[ae];ve||(ve=new io,m[ae]=ve);let nt=f.getCameraImage(ae);ve.sourceTexture=nt}}}}for(let bt=0;bt<S.length;bt++){let Pt=x[bt],ht=S[bt];Pt!==null&&ht!==void 0&&ht.update(Pt,dt,c||o)}et&&et(J,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),p=null}let Dt=new md;Dt.setAnimationLoop(ot),this.setAnimationLoop=function(J){et=J},this.dispose=function(){}}},Av=new $t,Sd=new ne;Sd.set(-1,0,0,0,1,0,0,0,1);function mv(r,t){function e(A,m){A.matrixAutoUpdate===!0&&A.updateMatrix(),m.value.copy(A.matrix)}function i(A,m){m.color.getRGB(A.fogColor.value,Sh(r)),m.isFog?(A.fogNear.value=m.near,A.fogFar.value=m.far):m.isFogExp2&&(A.fogDensity.value=m.density)}function n(A,m,E,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(A,m):m.isMeshLambertMaterial?(s(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(A,m),f(A,m)):m.isMeshPhongMaterial?(s(A,m),h(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(A,m),u(A,m),m.isMeshPhysicalMaterial&&d(A,m,y)):m.isMeshMatcapMaterial?(s(A,m),p(A,m)):m.isMeshDepthMaterial?s(A,m):m.isMeshDistanceMaterial?(s(A,m),g(A,m)):m.isMeshNormalMaterial?s(A,m):m.isLineBasicMaterial?(o(A,m),m.isLineDashedMaterial&&a(A,m)):m.isPointsMaterial?l(A,m,E,_):m.isSpriteMaterial?c(A,m):m.isShadowMaterial?(A.color.value.copy(m.color),A.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(A,m){A.opacity.value=m.opacity,m.color&&A.diffuse.value.copy(m.color),m.emissive&&A.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(A.map.value=m.map,e(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.bumpMap&&(A.bumpMap.value=m.bumpMap,e(m.bumpMap,A.bumpMapTransform),A.bumpScale.value=m.bumpScale,m.side===fi&&(A.bumpScale.value*=-1)),m.normalMap&&(A.normalMap.value=m.normalMap,e(m.normalMap,A.normalMapTransform),A.normalScale.value.copy(m.normalScale),m.side===fi&&A.normalScale.value.negate()),m.displacementMap&&(A.displacementMap.value=m.displacementMap,e(m.displacementMap,A.displacementMapTransform),A.displacementScale.value=m.displacementScale,A.displacementBias.value=m.displacementBias),m.emissiveMap&&(A.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,A.emissiveMapTransform)),m.specularMap&&(A.specularMap.value=m.specularMap,e(m.specularMap,A.specularMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest);let E=t.get(m),_=E.envMap,y=E.envMapRotation;_&&(A.envMap.value=_,A.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(Sd),A.reflectivity.value=m.reflectivity,A.ior.value=m.ior,A.refractionRatio.value=m.refractionRatio),m.lightMap&&(A.lightMap.value=m.lightMap,A.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,A.lightMapTransform)),m.aoMap&&(A.aoMap.value=m.aoMap,A.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,A.aoMapTransform))}function o(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,m.map&&(A.map.value=m.map,e(m.map,A.mapTransform))}function a(A,m){A.dashSize.value=m.dashSize,A.totalSize.value=m.dashSize+m.gapSize,A.scale.value=m.scale}function l(A,m,E,_){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.size.value=m.size*E,A.scale.value=_*.5,m.map&&(A.map.value=m.map,e(m.map,A.uvTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function c(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.rotation.value=m.rotation,m.map&&(A.map.value=m.map,e(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function h(A,m){A.specular.value.copy(m.specular),A.shininess.value=Math.max(m.shininess,1e-4)}function f(A,m){m.gradientMap&&(A.gradientMap.value=m.gradientMap)}function u(A,m){A.metalness.value=m.metalness,m.metalnessMap&&(A.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,A.metalnessMapTransform)),A.roughness.value=m.roughness,m.roughnessMap&&(A.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,A.roughnessMapTransform)),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)}function d(A,m,E){A.ior.value=m.ior,m.diffuseRoughness>0&&(A.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),m.sheen>0&&(A.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),A.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(A.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,A.sheenColorMapTransform)),m.sheenRoughnessMap&&(A.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,A.sheenRoughnessMapTransform))),m.clearcoat>0&&(A.clearcoat.value=m.clearcoat,A.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(A.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,A.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(A.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fi&&A.clearcoatNormalScale.value.negate())),m.dispersion>0&&(A.dispersion.value=m.dispersion),m.retroreflectivity>0&&(A.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(A.iridescence.value=m.iridescence,A.iridescenceIOR.value=m.iridescenceIOR,A.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(A.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,A.iridescenceMapTransform)),m.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),m.transmission>0&&(A.transmission.value=m.transmission,A.transmissionSamplerMap.value=E.texture,A.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(A.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,A.transmissionMapTransform)),A.thickness.value=m.thickness,m.thicknessMap&&(A.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=m.attenuationDistance,A.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(A.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(A.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=m.specularIntensity,A.specularColor.value.copy(m.specularColor),m.specularColorMap&&(A.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,A.specularColorMapTransform)),m.specularIntensityMap&&(A.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,A.specularIntensityMapTransform))}function p(A,m){m.matcap&&(A.matcap.value=m.matcap)}function g(A,m){let E=t.get(m).light;A.referencePosition.value.setFromMatrixPosition(E.matrixWorld),A.nearDistance.value=E.shadow.camera.near,A.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function gv(r,t,e,i){let n={},s={};function o(E,_){let y=_.program;i.uniformBlockBinding(E,y,n[E.id])}function a(E,_){let y=n[E.id];y===void 0&&(p(E),y=l(E),n[E.id]=y,E.addEventListener("dispose",A));let S=_.program;i.updateUBOMapping(E,S);let x=t.render.frame;s[E.id]!==x&&(c(E),s[E.id]=x)}function l(E){let _=r.createBuffer(),y=E.__size,S=E.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,y,S),r.bindBuffer(r.UNIFORM_BUFFER,null),_}function c(E){let _=n[E.id],y=E.uniforms,S=E.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let x=0,v=y.length;x<v;x++){let M=y[x];if(Array.isArray(M))for(let b=0,w=M.length;b<w;b++)h(M[b],x,b,S);else h(M,x,0,S)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(E,_,y,S){if(u(E,_,y,S)===!0){let x=E.__offset,v=E.value;if(Array.isArray(v)){let M=0;for(let b=0;b<v.length;b++){let w=v[b],T=g(w,!0);f(w,E.__data,M),M+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,E.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,x,E.__data)}}function f(E,_,y){typeof E=="number"||typeof E=="boolean"?_[y]=E:E.isMatrix3?(_[y]=E.elements[0],_[y+1]=E.elements[1],_[y+2]=E.elements[2],_[y+3]=0,_[y+4]=E.elements[3],_[y+5]=E.elements[4],_[y+6]=E.elements[5],_[y+7]=0,_[y+8]=E.elements[6],_[y+9]=E.elements[7],_[y+10]=E.elements[8],_[y+11]=0):ArrayBuffer.isView(E)?_.set(E.subarray(0,_.length-y),y):E.toArray(_,y)}function u(E,_,y,S){let x=E.value,v=_+"_"+y;if(Array.isArray(x)){S[v]===void 0&&(S[v]=[]);let M=S[v],b=!1;for(let w=0;w<x.length;w++)d(x[w],M,w)===!0&&(b=!0);return b}return d(x,S,v)}function d(E,_,y){if(_[y]===void 0)return typeof E=="number"||typeof E=="boolean"?_[y]=E:ArrayBuffer.isView(E)?_[y]=E.slice():_[y]=E.clone(),!0;{let S=_[y];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return _[y]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(S.equals(E)===!1)return S.copy(E),!0}}return!1}function p(E){let _=E.uniforms,y=0,S=16;for(let v=0,M=_.length;v<M;v++){let b=Array.isArray(_[v])?_[v]:[_[v]];for(let w=0,T=b.length;w<T;w++){let I=b[w],C=Array.isArray(I.value)?I.value:[I.value],R=Array.isArray(_[v])||Array.isArray(I.value),F=y;for(let H=0,z=C.length;H<z;H++){let O=C[H],Q=g(O,R),et=y%S,ot=et%Q.boundary,Dt=et+ot;y+=ot,Dt!==0&&S-Dt<Q.storage&&(y+=S-Dt),H===0&&(F=y),y+=Q.storage}let L=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new L((y-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let x=y%S;return x>0&&(y+=S-x),E.__size=y,E.__cache={},this}function g(E,_){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=16,y.storage=48):E.isMatrix4?(y.boundary=16,y.storage=64):E.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(y.boundary=16,y.storage=E.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",E),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function A(E){let _=E.target;_.removeEventListener("dispose",A),r.deleteBuffer(n[_.id]),delete n[_.id],delete s[_.id]}function m(){for(let E in n)r.deleteBuffer(n[E]);n={},s={}}return{bind:o,update:a,dispose:m}}var vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wn=null;function xv(){return wn===null&&(wn=new Li(vv,16,16,ls,qe),wn.name="DFG_LUT",wn.minFilter=We,wn.magFilter=We,wn.wrapS=un,wn.wrapT=un,wn.generateMipmaps=!1,wn.needsUpdate=!0),wn}var vr=class{constructor(t={}){let{canvas:e=Df(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ii}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=d,A=new Set([fl,ul,hl]),m=new Set([Ii,nn,Ar,bs,al,ll]),E=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,x=null,v=[],M=[],b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,T=!1,I=null,C=null,R=null,F=null;this._outputColorSpace=Oe;let L=0,H=0,z=null,O=-1,Q=null,et=new me,ot=new me,Dt=null,J=new K(0),dt=0,bt=e.width,Pt=e.height,ht=1,Lt=null,we=null,Qt=new me(0,0,bt,Pt),ae=new me(0,0,bt,Pt),ve=!1,nt=new jn,xt=new Pa,mt=!1,Ft=!1,Et=new $t,re=new N,Vt=new me,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return z===null?ht:1}let V=i;function Ke(P,G){return e.getContext(P,G)}let pe,Pe,gt,Ve,qt,ie,D,B,W,at,it,vt,yt,j,tt,Mt,Ht,k,$,lt,At,St,Tt;try{let P={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),V===null){let G="webgl2";if(V=Ke(G,P),V===null)throw Ke(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(P){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Yt("WebGLRenderer: "+P.message),P}function Zt(){pe=new Rg(V),pe.init(),At=new fv(V,pe),Pe=new xg(V,pe,t,At),gt=new hv(V,pe),Pe.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),C=V.createFramebuffer(),R=V.createFramebuffer(),F=V.createFramebuffer(),Ve=new Fg(V),qt=new K1,ie=new uv(V,pe,gt,qt,Pe,At,Ve),D=new Ig(w),B=new PA(V),St=new gg(V,B),W=new Bg(V,B,Ve,St),at=new Hg(V,W,B,St,Ve),k=new Lg(V,Pe,ie),tt=new Mg(qt),it=new Y1(w,D,pe,Pe,St,tt),vt=new mv(w,qt),yt=new $1,j=new sv(pe),Ht=new mg(w,D,gt,at,p,l),Mt=new cv(w,at,Pe),Tt=new gv(V,Ve,Pe,gt),$=new vg(V,pe,Ve),lt=new Pg(V,pe,Ve),Ve.programs=it.programs,w.capabilities=Pe,w.extensions=pe,w.properties=qt,w.renderLists=yt,w.shadowMap=Mt,w.state=gt,w.info=Ve}g!==Ii&&(b=new Ug(g,e.width,e.height,a,n,s));let ct=new Wh(w,V);this.xr=ct,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=pe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=pe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(P){P===void 0||P===ht||(ht=P,this.setSize(bt,Pt,!1))},this.getSize=function(P){return P.set(bt,Pt)},this.setSize=function(P,G,Z=!0){if(ct.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=P,Pt=G,e.width=Math.floor(P*ht),e.height=Math.floor(G*ht),Z===!0&&(e.style.width=P+"px",e.style.height=G+"px"),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(bt*ht,Pt*ht).floor()},this.setDrawingBufferSize=function(P,G,Z){bt=P,Pt=G,ht=Z,e.width=Math.floor(P*Z),e.height=Math.floor(G*Z),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,P,G)},this.setEffects=function(P){if(g===Ii){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let G=0;G<P.length;G++)if(P[G].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(et)},this.getViewport=function(P){return P.copy(Qt)},this.setViewport=function(P,G,Z,X){P.isVector4?Qt.set(P.x,P.y,P.z,P.w):Qt.set(P,G,Z,X),gt.viewport(et.copy(Qt).multiplyScalar(Se()).round())},this.getScissor=function(P){return P.copy(ae)},this.setScissor=function(P,G,Z,X){P.isVector4?ae.set(P.x,P.y,P.z,P.w):ae.set(P,G,Z,X),gt.scissor(ot.copy(ae).multiplyScalar(Se()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(P){gt.setScissorTest(ve=P)},this.setOpaqueSort=function(P){Lt=P},this.setTransparentSort=function(P){we=P},this.getClearColor=function(P){return P.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,Z=!0){let X=0;if(P){let q=!1;if(z!==null){let _t=z.texture.format;q=A.has(_t)}if(q){let _t=z.texture.type,Ut=m.has(_t),wt=Ht.getClearColor(),Rt=Ht.getClearAlpha(),Wt=wt.r,te=wt.g,Me=wt.b;Ut?(E[0]=Wt,E[1]=te,E[2]=Me,E[3]=Rt,V.clearBufferuiv(V.COLOR,0,E)):(_[0]=Wt,_[1]=te,_[2]=Me,_[3]=Rt,V.clearBufferiv(V.COLOR,0,_))}else X|=V.COLOR_BUFFER_BIT}G&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),b!==null&&b.dispose(),Ht.dispose(),yt.dispose(),j.dispose(),ie.dispose(),qt.dispose(),D.dispose(),at.dispose(),W.dispose(),St.dispose(),Tt.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",au),ct.removeEventListener("sessionend",lu),us.stop()};function le(P){P.preventDefault(),_h("WebGLRenderer: Context Lost."),T=!0}function zt(){_h("WebGLRenderer: Context Restored."),T=!1;let P=Ve.autoReset,G=Mt.enabled,Z=Mt.autoUpdate,X=Mt.needsUpdate,q=Mt.type;Zt(),Ve.autoReset=P,Mt.enabled=G,Mt.autoUpdate=Z,Mt.needsUpdate=X,Mt.type=q}function Ct(P){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function he(P){let G=P.target;G.removeEventListener("dispose",he),Ze(G)}function Ze(P){Xi(P),qt.remove(P)}function Xi(P){let G=qt.get(P).programs;G!==void 0&&(G.forEach(function(Z){it.releaseProgram(Z)}),(P.isShaderMaterial||P.isNodeMaterial)&&it.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,Z,X,q,_t){G===null&&(G=de);let Ut=q.isMesh&&q.matrixWorld.determinantAffine()<0,wt=tp(P,G,Z,X,q);gt.setMaterial(X,Ut);let Rt=Z.index,Wt=1;if(X.wireframe===!0){if(Rt=W.getWireframeAttribute(Z),Rt===void 0)return;Wt=2}let te=Z.drawRange,Me=Z.attributes.position,Ot=te.start*Wt,Ae=(te.start+te.count)*Wt;_t!==null&&(Ot=Math.max(Ot,_t.start*Wt),Ae=Math.min(Ae,(_t.start+_t.count)*Wt)),Rt!==null?(Ot=Math.max(Ot,0),Ae=Math.min(Ae,Rt.count)):Me!=null&&(Ot=Math.max(Ot,0),Ae=Math.min(Ae,Me.count));let Qe=Ae-Ot;if(Qe<0||Qe===1/0)return;St.setup(q,X,wt,Z,Rt);let Ue,Fe=$;if(Rt!==null&&(Ue=B.get(Rt),Fe=lt,Fe.setIndex(Ue)),q.isMesh)X.wireframe===!0?(gt.setLineWidth(X.wireframeLinewidth*Se()),Fe.setMode(V.LINES)):Fe.setMode(V.TRIANGLES);else if(q.isLine){let di=X.linewidth;di===void 0&&(di=1),gt.setLineWidth(di*Se()),q.isLineSegments?Fe.setMode(V.LINES):q.isLineLoop?Fe.setMode(V.LINE_LOOP):Fe.setMode(V.LINE_STRIP)}else q.isPoints?Fe.setMode(V.POINTS):q.isSprite&&Fe.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Fe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let di=q._multiDrawStarts,Nt=q._multiDrawCounts,yi=q._multiDrawCount,Te=Rt?B.get(Rt).bytesPerElement:1,fs=qt.get(X).currentProgram.getUniforms();for(let pi=0;pi<yi;pi++)fs.setValue(V,"_gl_DrawID",pi),Fe.render(di[pi]/Te,Nt[pi])}else if(q.isInstancedMesh)Fe.renderInstances(Ot,Qe,q.count);else if(Z.isInstancedBufferGeometry){let di=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Nt=Math.min(Z.instanceCount,di);Fe.renderInstances(Ot,Qe,Nt)}else Fe.render(Ot,Qe)};function ou(P,G,Z,X){I!==null&&P.isNodeMaterial&&I.setObject(X,P),mt===!0&&tt.setState(P,Z,!1),P.transparent===!0&&P.side===Ee&&P.forceSinglePass===!1?(P.side=fi,P.needsUpdate=!0,Rr(P,G,X),P.side=ss,P.needsUpdate=!0,Rr(P,G,X),P.side=Ee):Rr(P,G,X)}this.compile=function(P,G,Z=null){Z===null&&(Z=P),I!==null&&I.renderStart(P,G,Z),x=j.get(Z),x.init(G),M.push(x),Z.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(x.pushLight(q),q.castShadow&&x.pushShadow(q))}),P!==Z&&P.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(x.pushLight(q),q.castShadow&&x.pushShadow(q))}),x.setupLights(),I!==null&&I.updateLights(x.state.lightsArray),Ft=this.localClippingEnabled,mt=tt.init(this.clippingPlanes,Ft),mt===!0&&tt.setGlobalState(this.clippingPlanes,G),I!==null&&Mt.render(x.state.shadowsArray,Z,G);let X=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _t=q.material;if(_t)if(Array.isArray(_t))for(let Ut=0;Ut<_t.length;Ut++){let wt=_t[Ut];ou(wt,Z,G,q),X.add(wt)}else ou(_t,Z,G,q),X.add(_t)}),x=M.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(P,G,Z=null){let X=this.compile(P,G,Z);return new Promise(q=>{function _t(){if(X.forEach(function(Ut){let Rt=qt.get(Ut).currentProgram;(Rt===void 0||Rt.isReady())&&X.delete(Ut)}),X.size===0){q(P);return}setTimeout(_t,10)}pe.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let fc=null;function $d(P){fc&&fc(P)}function au(){us.stop()}function lu(){us.start()}let us=new md;us.setAnimationLoop($d),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(P){fc=P,ct.setAnimationLoop(P),P===null?us.stop():us.start()},ct.addEventListener("sessionstart",au),ct.addEventListener("sessionend",lu),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;I!==null&&I.renderStart(P,G);let Z=ct.enabled===!0&&ct.isPresenting===!0,X=b!==null&&(z===null||Z)&&b.begin(w,z);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(G),G=ct.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,G,z),x=j.get(P,M.length),x.init(G),x.state.textureUnits=ie.getTextureUnits(),M.push(x),Et.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?xt.setFromArrayCamera(G):nt.setFromProjectionMatrix(Et,Gi,G.reversedDepth),Ft=this.localClippingEnabled,mt=tt.init(this.clippingPlanes,Ft),S=yt.get(P,v.length),S.init(),v.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ut=w.xr.getDepthSensingMesh();Ut!==null&&dc(Ut,G,-1/0,w.sortObjects)}dc(P,G,0,w.sortObjects),S.finish(),I!==null&&I.updateLights(x.state.lightsArray),w.sortObjects===!0&&S.sort(Lt,we),xe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,xe&&Ht.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),mt===!0&&tt.beginShadows();let q=x.state.shadowsArray;if(Mt.render(q,P,G),mt===!0&&tt.endShadows(),(X&&b.hasRenderPass())===!1){let Ut=S.opaque,wt=S.transmissive;if(x.setupLights(),G.isArrayCamera){let Rt=G.cameras;if(wt.length>0)for(let Wt=0,te=Rt.length;Wt<te;Wt++){let Me=Rt[Wt];hu(Ut,wt,P,Me)}xe&&Ht.render(P);for(let Wt=0,te=Rt.length;Wt<te;Wt++){let Me=Rt[Wt];cu(S,P,Me,Me.viewport)}}else wt.length>0&&hu(Ut,wt,P,G),xe&&Ht.render(P),cu(S,P,G)}z!==null&&H===0&&(ie.updateMultisampleRenderTarget(z),ie.updateRenderTargetMipmap(z)),X&&b.end(w),P.isScene===!0&&P.onAfterRender(w,P,G),St.resetDefaultState(),O=-1,Q=null,M.pop(),M.length>0?(x=M[M.length-1],ie.setTextureUnits(x.state.textureUnits),mt===!0&&tt.setGlobalState(w.clippingPlanes,x.state.camera)):x=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,I!==null&&I.renderEnd()};function dc(P,G,Z,X){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)x.pushLight(P),P.castShadow&&x.pushShadow(P);else if(P.isSprite){let Ut=G.isArrayCamera?xt:nt;if(!P.frustumCulled||P.intersectsFrustum(Ut)){X&&Vt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Et);let wt=at.update(P),Rt=P.material;Rt.visible&&S.push(P,wt,Rt,Z,Vt.z,null,G)}}else if(P.isMesh||P.isLine||P.isPoints){let Ut=G.isArrayCamera?xt:nt;if(!P.frustumCulled||P.intersectsFrustum(Ut)){let wt=at.update(P),Rt=P.material;if(X&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Vt.copy(P.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Vt.copy(wt.boundingSphere.center)),Vt.applyMatrix4(P.matrixWorld).applyMatrix4(Et)),Array.isArray(Rt)){let Wt=wt.groups;for(let te=0,Me=Wt.length;te<Me;te++){let Ot=Wt[te],Ae=Rt[Ot.materialIndex];Ae&&Ae.visible&&S.push(P,wt,Ae,Z,Vt.z,Ot,G)}}else Rt.visible&&S.push(P,wt,Rt,Z,Vt.z,null,G)}}}let _t=P.children;for(let Ut=0,wt=_t.length;Ut<wt;Ut++)dc(_t[Ut],G,Z,X)}function cu(P,G,Z,X){let{opaque:q,transmissive:_t,transparent:Ut}=P;x.setupLightsView(Z),mt===!0&&tt.setGlobalState(w.clippingPlanes,Z),X&&gt.viewport(et.copy(X)),q.length>0&&ko(q,G,Z),_t.length>0&&ko(_t,G,Z),Ut.length>0&&ko(Ut,G,Z),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function hu(P,G,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[X.id]===void 0){let Ot=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[X.id]=new Xe(1,1,{generateMipmaps:!0,type:Ot?qe:Ii,minFilter:Qi,samples:Math.max(4,Pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let _t=x.state.transmissionRenderTarget[X.id],Ut=X.viewport||et;_t.setSize(Ut.z*w.transmissionResolutionScale,Ut.w*w.transmissionResolutionScale);let wt=w.getRenderTarget(),Rt=w.getActiveCubeFace(),Wt=w.getActiveMipmapLevel();w.setRenderTarget(_t),w.getClearColor(J),dt=w.getClearAlpha(),dt<1&&w.setClearColor(16777215,.5),w.clear(),xe&&Ht.render(Z);let te=w.toneMapping;w.toneMapping=Ci;let Me=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),x.setupLightsView(X),mt===!0&&tt.setGlobalState(w.clippingPlanes,X),ko(P,Z,X),ie.updateMultisampleRenderTarget(_t),ie.updateRenderTargetMipmap(_t),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Ae=0,Qe=G.length;Ae<Qe;Ae++){let Ue=G[Ae],{object:Fe,geometry:di,material:Nt,group:yi}=Ue;if(Nt.side===Ee&&Fe.layers.test(X.layers)){let Te=Nt.side;Nt.side=fi,Nt.needsUpdate=!0,uu(Fe,Z,X,di,Nt,yi),Nt.side=Te,Nt.needsUpdate=!0,Ot=!0}}Ot===!0&&(ie.updateMultisampleRenderTarget(_t),ie.updateRenderTargetMipmap(_t))}w.setRenderTarget(wt,Rt,Wt),w.setClearColor(J,dt),Me!==void 0&&(X.viewport=Me),w.toneMapping=te}function ko(P,G,Z){let X=G.isScene===!0?G.overrideMaterial:null;for(let q=0,_t=P.length;q<_t;q++){let Ut=P[q],{object:wt,geometry:Rt,group:Wt}=Ut,te=Ut.material;te.allowOverride===!0&&X!==null&&(te=X),wt.layers.test(Z.layers)&&uu(wt,G,Z,Rt,te,Wt)}}function uu(P,G,Z,X,q,_t){I!==null&&q.isNodeMaterial&&I.setObject(P,q),P.onBeforeRender(w,G,Z,X,q,_t),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(w,G,Z,X,P,_t),q.transparent===!0&&q.side===Ee&&q.forceSinglePass===!1?(q.side=fi,q.needsUpdate=!0,w.renderBufferDirect(Z,G,X,q,P,_t),q.side=ss,q.needsUpdate=!0,w.renderBufferDirect(Z,G,X,q,P,_t),q.side=Ee):w.renderBufferDirect(Z,G,X,q,P,_t),P.onAfterRender(w,G,Z,X,q,_t)}function fu(P){let G=0;for(let Z of P)Z.texture!==null&&G++;return G}function Rr(P,G,Z){G.isScene!==!0&&(G=de);let X=qt.get(P),q=x.state.lights,_t=x.state.shadowsArray,Ut=q.state.version,wt=it.getParameters(P,q.state,_t,G,Z,x.state.lightProbeGridArray),Rt=it.getProgramCacheKey(wt),Wt=X.programs;X.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?G.environment:null,X.fog=G.fog;let te=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;X.envMap=D.get(P.envMap||X.environment,te),X.envMapRotation=X.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",he),Wt=new Map,X.programs=Wt,X.programVariants=new Map);let Me=Wt.get(Rt);if(Me!==void 0){if(X.currentProgram===Me&&X.lightsStateVersion===Ut)return pu(P,wt),Me}else wt.uniforms=it.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,Z,wt),P.onBeforeCompile(wt,w),Me=it.acquireProgram(wt,Rt),Wt.set(Rt,Me),X.uniforms=wt.uniforms;let Ot=X.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ot.clippingPlanes=tt.uniform),pu(P,wt),X.needsLights=ip(P),X.lightsStateVersion=Ut,X.needsLights&&(Ot.ambientLightColor.value=q.state.ambient,Ot.sunLights.value=q.state.sun,Ot.sunLightShadows.value=q.state.sunShadow,Ot.directionalLights.value=q.state.directional,Ot.directionalLightShadows.value=q.state.directionalShadow,Ot.spotLights.value=q.state.spot,Ot.spotLightShadows.value=q.state.spotShadow,Ot.rectAreaLights.value=q.state.rectArea,Ot.ltc_1.value=q.state.rectAreaLTC1,Ot.ltc_2.value=q.state.rectAreaLTC2,Ot.pointLights.value=q.state.point,Ot.pointLightShadows.value=q.state.pointShadow,Ot.hemisphereLights.value=q.state.hemi,Ot.sunShadowMatrix.value=q.state.sunShadowMatrix,Ot.sunShadowCascade.value=q.state.sunShadowCascade,Ot.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ot.spotLightMatrix.value=q.state.spotLightMatrix,Ot.spotLightMap.value=q.state.spotLightMap,Ot.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=fu(x.state.lightProbeGridArray),X.currentProgram=Me,X.uniformsList=null,Me}function jd(P,G,Z,X,q){let _t=qt.get(P),Ut=_t.currentProgram.id+","+X+","+q,wt=_t.programVariants.get(Ut);return wt===void 0?(wt=Rr(P,G,Z),_t.programVariants.set(Ut,wt)):(_t.currentProgram=wt,_t.uniformsList=null,_t.outputColorSpace=X,_t.toneMapping=q),wt}function du(P){if(P.uniformsList===null){let G=P.currentProgram.getUniforms();P.uniformsList=mr.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function pu(P,G){let Z=qt.get(P);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function tp(P,G,Z,X,q){G.isScene!==!0&&(G=de),ie.resetTextureUnits();let _t=G.fog,Ut=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?G.environment:null,wt=z===null?w.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ye.workingColorSpace,Rt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Wt=D.get(X.envMap||Ut,Rt),te=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Me=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!Z.morphAttributes.position,Ae=!!Z.morphAttributes.normal,Qe=!!Z.morphAttributes.color,Ue=Ci;X.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ue=w.toneMapping);let Fe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,di=Fe!==void 0?Fe.length:0,Nt=qt.get(X),yi=x.state.lights;if(mt===!0&&(Ft===!0||P!==Q)){let Ne=P===Q&&X.id===O;tt.setState(X,P,Ne)}let Te=!1,fs=!1;X.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==yi.state.version||q.isBatchedMesh&&Nt.batching===!1||!q.isBatchedMesh&&Nt.batching===!0||q.isBatchedMesh&&Nt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Nt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Nt.instancing===!1||!q.isInstancedMesh&&Nt.instancing===!0||q.isSkinnedMesh&&Nt.skinning===!1||!q.isSkinnedMesh&&Nt.skinning===!0||q.isInstancedMesh&&Nt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Nt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Nt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Nt.instancingMorph===!1&&q.morphTexture!==null||Nt.envMap!==Wt||X.fog===!0&&Nt.fog!==_t||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==tt.numPlanes||Nt.numIntersection!==tt.numIntersection)||Nt.vertexAlphas!==te||Nt.vertexTangents!==Me||Nt.morphTargets!==Ot||Nt.morphNormals!==Ae||Nt.morphColors!==Qe||Nt.morphTargetsCount!==di||Nt.numLightProbeGrids!==fu(x.state.lightProbeGridArray)?Te=!0:(Nt.outputColorSpace!==wt||Nt.toneMapping!==Ue)&&(fs=!0):(Te=!0,Nt.__version=X.version);let pi=Nt.currentProgram;(Te===!0||fs===!0)&&(pi=fs===!0?jd(X,G,q,wt,Ue):Rr(X,G,q),I&&X.isNodeMaterial&&I.onUpdateProgram(X,pi,Nt));let Oo=!1,Jn=!1,ds=!1,be=pi.getUniforms(),ai=Nt.uniforms;if(gt.useProgram(pi.program)&&(Oo=!0,Jn=!0,ds=!0),X.id!==O&&(O=X.id,Jn=!0),Oo||Q!==P){gt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),be.setValue(V,"projectionMatrix",P.projectionMatrix),be.setValue(V,"viewMatrix",P.matrixWorldInverse);let ei=be.map.cameraPosition;ei!==void 0&&ei.setValue(V,re.setFromMatrixPosition(P.matrixWorld)),Pe.logarithmicDepthBuffer&&be.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&be.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),Q!==P&&(Q=P,Jn=!0,ds=!0)}if(Nt.needsLights&&(yi.state.sunShadowMap.length>0&&be.setValue(V,"sunShadowMap",yi.state.sunShadowMap,ie),yi.state.directionalShadowMap.length>0&&be.setValue(V,"directionalShadowMap",yi.state.directionalShadowMap,ie),yi.state.spotShadowMap.length>0&&be.setValue(V,"spotShadowMap",yi.state.spotShadowMap,ie),yi.state.pointShadowMap.length>0&&be.setValue(V,"pointShadowMap",yi.state.pointShadowMap,ie)),q.isSkinnedMesh){be.setOptional(V,q,"bindMatrix"),be.setOptional(V,q,"bindMatrixInverse");let Ne=q.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),be.setValue(V,"boneTexture",Ne.boneTexture,ie))}q.isBatchedMesh&&(be.setOptional(V,q,"batchingTexture"),be.setValue(V,"batchingTexture",q._matricesTexture,ie),be.setOptional(V,q,"batchingIdTexture"),be.setValue(V,"batchingIdTexture",q._indirectTexture,ie),be.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&be.setValue(V,"batchingColorTexture",q._colorsTexture,ie));let qi=Z.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&k.update(q,Z,pi),(Jn||Nt.receiveShadow!==q.receiveShadow)&&(Nt.receiveShadow=q.receiveShadow,be.setValue(V,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&G.environment!==null&&(ai.envMapIntensity.value=G.environmentIntensity),ai.dfgLUT!==void 0&&(ai.dfgLUT.value=xv()),Jn){if(be.setValue(V,"toneMappingExposure",w.toneMappingExposure),Nt.needsLights&&ep(ai,ds),_t&&X.fog===!0&&vt.refreshFogUniforms(ai,_t),vt.refreshMaterialUniforms(ai,X,ht,Pt,x.state.transmissionRenderTarget[P.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Ne=y,ei=0;for(let ln of x.state.lightProbeGridArray)ln.texture!==null&&(Ne.textures[ei]=ln.texture,Ne.min[ei]=ln.boundingBox.min,Ne.max[ei]=ln.boundingBox.max,Ne.resolution[ei]=ln.resolution,Ne.intensity[ei]=ln.intensity,ei++);for(let ln in Ne)Ne[ln].length=ei;ai.probesSH.value=Ne.textures,ai.probesMin.value=Ne.min,ai.probesMax.value=Ne.max,ai.probesResolution.value=Ne.resolution,ai.probesIntensity.value=Ne.intensity}mr.upload(V,du(Nt),ai,ie)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(mr.upload(V,du(Nt),ai,ie),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&be.setValue(V,"center",q.center),be.setValue(V,"modelViewMatrix",q.modelViewMatrix),be.setValue(V,"normalMatrix",q.normalMatrix),be.setValue(V,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Ne=X.uniformsGroups;for(let ei=0,ln=Ne.length;ei<ln;ei++){let mu=Ne[ei];Tt.update(mu,pi),Tt.bind(mu,pi)}}return pi}function ep(P,G){P.ambientLightColor.needsUpdate=G,P.sunLights.needsUpdate=G,P.sunLightShadows.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function ip(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(P,G,Z){let X=qt.get(P);X.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),qt.get(P.texture).__webglTexture=G,qt.get(P.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){let Z=qt.get(P);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,Z=0){z=P,L=G,H=Z;let X=null,q=!1,_t=!1;if(P){let wt=qt.get(P);if(wt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(V.FRAMEBUFFER,wt.__webglFramebuffer),et.copy(P.viewport),ot.copy(P.scissor),Dt=P.scissorTest,gt.viewport(et),gt.scissor(ot),gt.setScissorTest(Dt),O=-1;return}else if(wt.__webglFramebuffer===void 0)ie.setupRenderTarget(P);else if(wt.__hasExternalTextures)ie.rebindTextures(P,qt.get(P.texture).__webglTexture,qt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let te=P.depthTexture;if(wt.__boundDepthTexture!==te){if(te!==null&&qt.has(te)&&(P.width!==te.image.width||P.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(P)}}let Rt=P.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(_t=!0);let Wt=qt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Wt[G])?X=Wt[G][Z]:X=Wt[G],q=!0):P.samples>0&&ie.useMultisampledRTT(P)===!1?X=qt.get(P).__webglMultisampledFramebuffer:Array.isArray(Wt)?X=Wt[Z]:X=Wt,et.copy(P.viewport),ot.copy(P.scissor),Dt=P.scissorTest}else et.copy(Qt).multiplyScalar(ht).round(),ot.copy(ae).multiplyScalar(ht).round(),Dt=ve;if(Z!==0&&(X=C),gt.bindFramebuffer(V.FRAMEBUFFER,X)&&gt.drawBuffers(P,X),gt.viewport(et),gt.scissor(ot),gt.setScissorTest(Dt),q){let wt=qt.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,wt.__webglTexture,Z)}else if(_t){let wt=G;for(let Rt=0;Rt<P.textures.length;Rt++){let Wt=qt.get(P.textures[Rt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Rt,Wt.__webglTexture,Z,wt)}}else if(P!==null&&Z!==0){let wt=qt.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,wt.__webglTexture,Z)}O=-1};function Au(P){let G=qt.get(P);return(G.__readFormat!==P.format||G.__readType!==P.type)&&(G.__readFormat=P.format,G.__readType=P.type,G.__formatReadable=Pe.textureFormatReadable(P.format),G.__typeReadable=Pe.textureTypeReadable(P.type)),G}this.readRenderTargetPixels=function(P,G,Z,X,q,_t,Ut,wt=0){if(!(P&&P.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=qt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(Rt=Rt[Ut]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Wt=gt.getBoundFramebuffer(V.READ_FRAMEBUFFER);gt.bindFramebuffer(V.READ_FRAMEBUFFER,Rt);try{let te=P.textures[wt],Me=te.format,Ot=te.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+wt);let Ae=Au(te);if(Ae.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-X&&Z>=0&&Z<=P.height-q&&V.readPixels(G,Z,X,q,At.convert(Me),At.convert(Ot),_t)}finally{gt.bindFramebuffer(V.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,G,Z,X,q,_t,Ut,wt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=qt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(Rt=Rt[Ut]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(G>=0&&G<=P.width-X&&Z>=0&&Z<=P.height-q){let Wt=gt.getBoundFramebuffer(V.READ_FRAMEBUFFER);gt.bindFramebuffer(V.READ_FRAMEBUFFER,Rt);let te=P.textures[wt],Me=te.format,Ot=te.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+wt);let Ae=Au(te);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Qe),V.bufferData(V.PIXEL_PACK_BUFFER,_t.byteLength,V.STREAM_READ),V.readPixels(G,Z,X,q,At.convert(Me),At.convert(Ot),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(V.READ_FRAMEBUFFER,Wt);let Ue=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Nf(V,Ue,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Qe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,_t),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Qe),V.deleteSync(Ue),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,Z=0){let X=Math.pow(2,-Z),q=Math.floor(P.image.width*X),_t=Math.floor(P.image.height*X),Ut=G!==null?G.x:0,wt=G!==null?G.y:0;ie.setTexture2D(P,0),gt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Z,0,0,Ut,wt,q,_t),gt.unbindTexture()},this.copyTextureToTexture=function(P,G,Z=null,X=null,q=0,_t=0){let Ut,wt,Rt,Wt,te,Me,Ot,Ae,Qe,Ue=P.isCompressedTexture?P.mipmaps[_t]:P.image;if(Z!==null)Ut=Z.max.x-Z.min.x,wt=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Wt=Z.min.x,te=Z.min.y,Me=Z.isBox3?Z.min.z:0;else{let be=Math.pow(2,-q);Ut=Math.floor(P.width*be),wt=Math.floor(P.height*be),P.isDataArrayTexture?Rt=Ue.depth:P.isData3DTexture?Rt=Math.floor(Ue.depth*be):Rt=1,Wt=0,te=0,Me=0}X!==null?(Ot=X.x,Ae=X.y,Qe=X.z):(Ot=0,Ae=0,Qe=0);let Fe=At.convert(G.format),di=At.convert(G.type),Nt;G.isData3DTexture?(ie.setTexture3D(G,0),Nt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ie.setTexture2DArray(G,0),Nt=V.TEXTURE_2D_ARRAY):(ie.setTexture2D(G,0),Nt=V.TEXTURE_2D),gt.activeTexture(V.TEXTURE0),gt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),gt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),gt.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let yi=gt.getParameter(V.UNPACK_ROW_LENGTH),Te=gt.getParameter(V.UNPACK_IMAGE_HEIGHT),fs=gt.getParameter(V.UNPACK_SKIP_PIXELS),pi=gt.getParameter(V.UNPACK_SKIP_ROWS),Oo=gt.getParameter(V.UNPACK_SKIP_IMAGES);gt.pixelStorei(V.UNPACK_ROW_LENGTH,Ue.width),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ue.height),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,Wt),gt.pixelStorei(V.UNPACK_SKIP_ROWS,te),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,Me);let Jn=P.isDataArrayTexture||P.isData3DTexture,ds=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){let be=qt.get(P),ai=qt.get(G),qi=qt.get(be.__renderTarget),Ne=qt.get(ai.__renderTarget);gt.bindFramebuffer(V.READ_FRAMEBUFFER,qi.__webglFramebuffer),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let ei=0;ei<Rt;ei++)Jn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(P).__webglTexture,q,Me+ei),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(G).__webglTexture,_t,Qe+ei)),V.blitFramebuffer(Wt,te,Wt+Ut,te+wt,Ot,Ae,Ot+Ut,Ae+wt,V.DEPTH_BUFFER_BIT,V.NEAREST);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(q!==0||P.isRenderTargetTexture||qt.has(P)){let be=qt.get(P),ai=qt.get(G);gt.bindFramebuffer(V.READ_FRAMEBUFFER,R),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let qi=0;qi<Rt;qi++)Jn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,be.__webglTexture,q,Me+qi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,be.__webglTexture,q),ds?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ai.__webglTexture,_t,Qe+qi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ai.__webglTexture,_t),q!==0?V.blitFramebuffer(Wt,te,Wt+Ut,te+wt,Ot,Ae,Ot+Ut,Ae+wt,V.COLOR_BUFFER_BIT,V.NEAREST):ds?V.copyTexSubImage3D(Nt,_t,Ot,Ae,Qe+qi,Wt,te,Ut,wt):V.copyTexSubImage2D(Nt,_t,Ot,Ae,Wt,te,Ut,wt);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ds?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(Nt,_t,Ot,Ae,Qe,Ut,wt,Rt,Fe,di,Ue.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Nt,_t,Ot,Ae,Qe,Ue.width,Ue.height,Rt,Fe,Ue.data):V.texSubImage3D(Nt,_t,Ot,Ae,Qe,Ut,wt,Rt,Fe,di,Ue):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,_t,Ot,Ae,Ut,wt,Fe,di,Ue.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,_t,Ot,Ae,Ue.width,Ue.height,Fe,Ue.data):V.texSubImage2D(V.TEXTURE_2D,_t,Ot,Ae,Ut,wt,Fe,di,Ue);gt.pixelStorei(V.UNPACK_ROW_LENGTH,yi),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Te),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,fs),gt.pixelStorei(V.UNPACK_SKIP_ROWS,pi),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,Oo),_t===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Nt),gt.unbindTexture()},this.initRenderTarget=function(P){qt.get(P).__webglFramebuffer===void 0&&ie.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ie.setTextureCube(P,0):P.isData3DTexture?ie.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ie.setTexture2DArray(P,0):ie.setTexture2D(P,0),gt.unbindTexture()},this.resetState=function(){L=0,H=0,z=null,gt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Xh={pine:[{w:4.004,h:4.805,ax:1.05,ay:.26},{w:3.995,h:4.793,ax:1.719,ay:.291},{w:4.607,h:5.528,ax:2.685,ay:.201}],pineS:[{w:4.004,h:4.805,ax:1.05,ay:.26},{w:3.995,h:4.793,ax:1.719,ay:.291},{w:4.607,h:5.528,ax:2.685,ay:.201}],green:[{w:5.318,h:6.381,ax:1.479,ay:1.445},{w:7.177,h:8.613,ax:3.001,ay:1.964},{w:6.467,h:7.76,ax:3.035,ay:1.597}],spring:[{w:5.354,h:6.425,ax:1.865,ay:2.157},{w:5.644,h:6.773,ax:1.993,ay:1.156},{w:6.467,h:7.76,ax:3.035,ay:1.597}],autumn:[{w:5.318,h:6.381,ax:1.479,ay:1.445},{w:7.177,h:8.613,ax:3.001,ay:1.964},{w:6.467,h:7.76,ax:3.035,ay:1.597}],winter:[{w:5.056,h:6.068,ax:1.323,ay:1.312},{w:6.918,h:8.302,ax:2.851,ay:1.862},{w:6.138,h:7.365,ax:2.869,ay:1.433}],grass:[{w:1.032,h:.688,ax:.58,ay:.185},{w:1.184,h:.789,ax:.648,ay:.302},{w:1.183,h:.789,ax:.634,ay:.131},{w:1.565,h:1.044,ax:.759,ay:.135}]};var yv=["pine","pineS","green","spring","autumn","winter"],qh={};function ki(r,t=!0,e=!1){if(qh[r])return qh[r];let i=new tn().load(r,()=>{i.ready=!0,(i.cbs||[]).forEach(n=>n())});return i.colorSpace=t?Oe:Ni,i.anisotropy=8,e&&(i.wrapS=i.wrapT=dn),qh[r]=i}var _v=(r,t)=>{let e=yv.indexOf(r),i=Xh[r][t];return[t/3,1-(e+1)/6,1/3,1/6,i.w,i.h,i.ax,i.ay]},wv=r=>{let t=Xh.grass[r];return[r/4,0,1/4,1,t.w,t.h,t.ax,t.ay]},Td=r=>`
attribute vec3 iPos; attribute vec4 iUv; attribute vec4 iBox; attribute vec4 iS; // iS: \uD06C\uAE30, \uB4A4\uC9D1\uAE30, \uBC1D\uAE30, \uD754\uB4E4\uB9BC
uniform vec3 uRt; uniform vec2 uEl; uniform float uTime; uniform vec2 uPos[10]; varying vec2 vUv; varying float vT; varying float vF; varying float vFd; varying float vH;
void main(){ float row=position.y; float y01=row<.5?0.:row<1.5?iBox.w/iBox.y:1.; vUv=iUv.xy+vec2(position.x,y01)*iUv.zw; float qx=(position.x*iBox.x-iBox.z)*iS.y*iS.x, qy=(y01*iBox.y-iBox.w)*iS.x; vH=y01;
 float sw=sin(uTime*1.5+iPos.x*1.3+iPos.z*.9)*.6+sin(uTime*2.9+iPos.x*2.7)*.4; qx+=sw*iS.w*max(qy,0.); 
 vec3 w=iPos+uRt*qx; if(qy>=0.) w.y+=qy/uEl.x; else { w.y+=.012; w.z-=qy/uEl.y; }
 vT=iS.z; vFd=0.; ${r?"":"for(int i=0;i<10;i++){ vec2 d=iPos.xz-uPos[i]; if(abs(d.x)<.8&&d.y>-.12&&d.y<1.35) vFd=1.; }"}
 vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Ev=`
uniform sampler2D map; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; varying vec2 vUv; varying float vT; varying float vF; varying float vFd; varying float vH;
void main(){ vec4 c=texture2D(map,vUv,-.8); float a=clamp((c.a-.38)/max(fwidth(c.a),.02)+.5,0.,1.); if(a<.05) discard; if(vFd>.5) discard;
 float f=smoothstep(uFr.x,uFr.y,vF); gl_FragColor=vec4(mix(c.rgb*uTint*vT,uFog,f),a);
 #include <colorspace_fragment>
}`,bv=`#include <packing>
uniform sampler2D map; varying vec2 vUv; void main(){ if(texture2D(map,vUv).a<.42) discard; gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }`;function bn(r,t){let e=r.length,i=new wi;i.setAttribute("position",new Bt([0,0,0,1,0,0,0,1,0,1,1,0,0,2,0,1,2,0],3)),i.setIndex([0,1,3,0,3,2,2,3,5,2,5,4]);let n=new Float32Array(e*3),s=new Float32Array(e*4),o=new Float32Array(e*4),a=new Float32Array(e*4);r=r.slice().sort((d,p)=>p[2]-d[2]),r.forEach(([d,p,g,A,m,E,_,y],S)=>{let x=A==="grass"?wv(m):_v(A,m);n.set([d,p,g],S*3),s.set(x.slice(0,4),S*4),o.set(x.slice(4),S*4),a.set([E,y?-1:1,_,t.sway||0],S*4)});let l=(d,p,g)=>i.setAttribute(d,new ti(p,g));l("iPos",n,3),l("iUv",s,4),l("iBox",o,4),l("iS",a,4),i.instanceCount=e;let c={value:t.map},h={map:c,uRt:t.uRt,uEl:{value:new rt(Math.cos(t.el),Math.sin(t.el))},uTime:t.uTime,uPos:t.uPos||{value:Array.from({length:10},()=>new rt(999,999))},uTint:t.uTint||{value:new N(1,1,1)},uFog:t.uFog||{value:new K("#000")},uFr:t.uFr||{value:new rt(1e5,1e6)}},f=new se({vertexShader:Td(!1),fragmentShader:Ev,uniforms:h,side:Ee,alphaToCoverage:!0}),u=new kt(i,f);if(u.frustumCulled=!1,t.sun){u.castShadow=!0;let d=new N(0,1,0).cross(t.sun).normalize();u.customDepthMaterial=new se({vertexShader:Td(!0),fragmentShader:bv,uniforms:{...h,uRt:{value:d}},side:Ee})}return u}function Yl(r,t){let e=ki("art/n_grass.webp",!0,!0),i=ki("art/n_dirt.webp",!0,!0),n=new ii({vertexColors:!0,map:i});return n.onBeforeCompile=s=>{s.uniforms.tG={value:e},s.uniforms.tD={value:i},s.uniforms.uRep={value:r},s.uniforms.uK={value:t??1},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tD; uniform float uRep; uniform float uK;`).replace("#include <map_fragment>",`
  { vec2 q=vMapUv*uRep; mat2 r=mat2(.8,.6,-.6,.8); vec3 g=texture2D(tG,q).rgb/vec3(0.2915,0.3208,0.1263), g2=texture2D(tG,r*q*.37).rgb/vec3(0.2915,0.3208,0.1263); vec3 d=texture2D(tD,q*.9).rgb/vec3(0.8659,0.8659,0.8659), d2=texture2D(tD,r*q*.31).rgb/vec3(0.8659,0.8659,0.8659);
   g=mix(vec3(dot(g,vec3(.333))),g,.45)*mix(vec3(1.),g2,.45); d=mix(vec3(1.),d,1.25)*mix(vec3(1.),d2,.6); vec3 vc=vColor.rgb; float gr=smoothstep(-.10,.035,vc.g-vc.r)*smoothstep(.0,.03,vc.g-vc.b); vec3 k=mix(d,g,gr); diffuseColor.rgb*=mix(vec3(1.),clamp(k,.15,2.4),uK); }`)},n}var Wi=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float wv(vec2 p){ return n(p)*.55+n(p*2.13+7.)*.3+n(p*4.7+3.)*.15; }
vec2 gr(vec2 p){ float e=.12; float a=wv(p); return vec2(wv(p+vec2(e,0.))-a,wv(p+vec2(0.,e))-a)/e; }
vec2 flow(vec2 p,vec2 v,float t){ float a=fract(t),b=fract(t+.5); vec2 g=gr(p-v*(a-.5)), k=gr(p+17.3-v*(b-.5)); return mix(g,k,abs(a*2.-1.)); }`;function Cd(r,t){let e=new wi;e.setAttribute("position",new Bt([0,0,0,1,0,0,1,1,0,0,1,0],3)),e.setIndex([0,1,2,0,2,3]);let i=(f,u)=>{let d=new ti(new Float32Array(r*u),u);return d.setUsage(sn),e.setAttribute(f,d),d},n=i("iP",4),s=i("iD",4),o=i("iK",4);e.instanceCount=0;let a=new tn().load("art/hq/flames.webp");a.colorSpace=Oe,a.anisotropy=4;let l=new se({transparent:!0,depthWrite:!1,side:Ee,blending:Mn,blendSrc:os,blendDst:yn,uniforms:{map:{value:a},uTime:t,uInv:{value:0},uDim:{value:1}},vertexShader:"attribute vec4 iP; attribute vec4 iD; attribute vec4 iK; varying vec2 vU; varying vec4 vK; void main(){ vU=position.xy; vK=iK; vec3 v=normalize(cameraPosition-iP.xyz), d=normalize(iD.xyz), s=normalize(cross(iK.w>.5?d:vec3(0.,1.,0.),v)); vec3 w=iK.w>.5?iP.xyz+d*(position.x-.93)*iD.w+s*(position.y-.5)*iP.w:iP.xyz+d*(position.y-.04)*iD.w+s*(position.x-.5)*iP.w; vec4 mv=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mv; vec4 q=projectionMatrix*vec4(mv.xy,mv.z+.7,1.); gl_Position.z=q.z/q.w*gl_Position.w; }",fragmentShader:`uniform sampler2D map; uniform float uTime; uniform float uInv; uniform float uDim; varying vec2 vU; varying vec4 vK; ${Wi}
   vec3 cel(float c,vec2 u){ c=mod(c,vK.w>.5?2.:4.); u=clamp(u,.012,.988); return texture2D(map,vec2((c+u.x)*.25,1.-(vK.x+1.-u.y)*.25)).rgb; }
   void main(){ float sd=floor(vK.y*64.+.5)/64., t=uTime*(vK.w>.5?3.2:1.)+sd*7.; vec2 u=vU; float y=vK.w>.5?1.-u.x:u.y; float a1=n(vec2(u.x*3.+sd*9.,y*2.6-t*2.1)), a2=n(vec2(u.x*7.-sd*5.,y*5.5-t*3.6)); vec2 wv2=vec2((a1-.5)*.20+(a2-.5)*.075,(a2-.5)*.10)*smoothstep(.02,.65,y); if(vK.w>.5) u+=wv2.yx*vec2(.4,.9); else { u+=wv2; u.y/=(.90+.16*n(vec2(t*1.3,sd*3.))); }
    float f=t*1.9+sd*4., c=floor(f), k=smoothstep(.25,.75,fract(f)); vec3 A=mix(cel(c+floor(sd*4.),u),cel(c+1.+floor(sd*4.),u),k); if(vK.w<.5) A*=.84+.30*n(vec2(t*4.,sd*11.)); A*=vK.z; if(u.y<0.||u.y>1.||u.x<0.||u.x>1.) A*=0.; float l=max(A.r,A.g); float al=smoothstep(.015,.42,l); if(al<.01) discard; vec3 o=min(A*uDim,.94); if(uInv>.5){ vec3 a=2.51-2.43*o,b=.03-.59*o,e=.14*o; o=(-b+sqrt(max(b*b+4.*a*e,0.)))/(2.*a); } gl_FragColor=vec4(o,al*.62);
   #include <colorspace_fragment>
   }`}),c=new kt(e,l);c.frustumCulled=!1,c.renderOrder=6;let h=0;return{mesh:c,m:l,begin(){h=0},add(f,u,d,p,g,A,m,E,_,y,S,x){h>=r||(n.array.set([f,u,d,p],h*4),s.array.set([g,A,m,E],h*4),o.array.set([_,y,S,x?1:0],h*4),h++)},end(){n.needsUpdate=s.needsUpdate=o.needsUpdate=!0,e.instanceCount=h}}}function Kl(r,t,e,i=1){let n=l=>{let c=new wi;c.setAttribute("position",new Bt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),c.setIndex([0,1,2,0,2,3]);let h=new ti(new Float32Array(r*4),4),f=new ti(new Float32Array(r),1);h.setUsage(sn),c.setAttribute("iP",h),c.setAttribute("iT",f),c.instanceCount=0;let u=new se({transparent:!0,depthWrite:!1,side:Ee,blending:l?rs:Mn,blendSrc:os,blendDst:yn,uniforms:{uRt:t,uTime:e,uK:{value:i}},vertexShader:`attribute vec4 iP; attribute float iT; uniform vec3 uRt; uniform float uTime; varying vec2 vU; varying float vS; varying float vA; void main(){ vU=vec2(position.x+.5,position.y); vS=iP.x*7.3+iP.z*3.1; vA=clamp((uTime-iT)*1.4,0.,1.); float s=iP.w*vA; ${l?"vec3 w=iP.xyz+uRt*(position.x*s*(1.5+position.y*2.2)+position.y*position.y*s*.9)+vec3(0.,s*(.45+position.y*3.4),0.);":"vec3 w=iP.xyz+uRt*position.x*s*1.75+vec3(0.,position.y*s*1.95-.05*s,0.);"} vec4 mv=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mv; vec4 q=projectionMatrix*vec4(mv.xy,mv.z+.9,1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,fragmentShader:`uniform float uTime; uniform float uK; varying vec2 vU; varying float vS; varying float vA; ${Wi}
   void main(){ float t=uTime+vS; vec2 u=vU; ${l?"float n1=wv(vec2(u.x*2.6+vS,u.y*3.4-t*.55)); float n2=wv(vec2(u.x*5.+vS,u.y*6.-t*.9)); float d=abs(u.x-.5)*2.; float a=smoothstep(.26,.66,n1*.7+n2*.35)*(1.-smoothstep(.35,1.,d))*smoothstep(0.,.12,u.y)*(1.-smoothstep(.45,1.,u.y)); vec3 c=mix(vec3(.10,.085,.075),vec3(.30,.28,.26),u.y+n2*.3); gl_FragColor=vec4(c,a*.88*vA*uK);":`float sd=floor(vS*32.+.5)/32.; float y=u.y*1.18-.10; float x=(u.x-.5)*1.9; float w1=wv(vec2(x*2.2+vS,y*2.4-t*1.5)); x+=(w1-.5)*.55*smoothstep(0.,.7,y); y+=(wv(vec2(x*3.+vS*2.,y*3.-t*1.2))-.5)*.10;
    float H=0.; for(int i=0;i<38;i++){ float k=float(i); float h1=h(vec2(k,sd)), h2=h(vec2(k+31.,sd)), h3=h(vec2(k+67.,sd)); float cy=t*(.62+.50*h1)+h2; float ph=fract(cy); float h4=h(vec2(k,floor(cy)+sd)); float px=(h4-.5)*1.15*(1.-.62*ph)+sin(cy*5.+k)*.05*ph; float py=ph*(.30+.80*h3*h3+.18*h3)*(1.15-abs(h4-.5)*.9); float r=mix(.115,.020,ph)*(.70+.6*h1); vec2 d=vec2(x-px,(y-py)*.52); H+=(1.-ph)*(1.-ph*.35)*smoothstep(0.,.10,ph)*exp(-dot(d,d)/(r*r)); }
    float e1=wv(vec2(x*5.+vS,y*3.6-t*3.0)), e2=wv(vec2(x*12.-vS,y*8.-t*5.0)); float f=H*(.52+.62*e1+.26*e2)-.10-.16*(1.-e2)*smoothstep(.1,.6,y);
    float a=smoothstep(.03,.75,f)*(1.-.35*smoothstep(.45,1.,y)); vec3 c=mix(vec3(.42,.11,.02),vec3(.86,.27,.03),smoothstep(.05,.5,f)); c=mix(c,vec3(1.,.42,.05),smoothstep(.32,.95,f)); c=mix(c,vec3(1.,.70,.22),smoothstep(.85,1.7,f)); c=mix(c,vec3(1.,.90,.60),smoothstep(1.9,3.2,f)); a*=vA; gl_FragColor=vec4(c*a*1.15,a*.72);`}
   #include <colorspace_fragment>
   }`}),d=new kt(c,u);return d.frustumCulled=!1,d.renderOrder=l?7:6,d},s=n(!1),o=n(!0),a=0;return{fire:s,smoke:o,get n(){return a},clear(){a=0,s.geometry.instanceCount=o.geometry.instanceCount=0},add(l,c,h,f,u,d=1){if(!(a>=r)){s.geometry.attributes.iP.array.set([l,c,h,f],a*4),o.geometry.attributes.iP.array.set([l,c,h,f*d],a*4),s.geometry.attributes.iT.array[a]=o.geometry.attributes.iT.array[a]=u,a++;for(let p of[s,o])p.geometry.attributes.iP.needsUpdate=!0,p.geometry.attributes.iT.needsUpdate=!0,p.geometry.instanceCount=a}}}}var Zl=12,Id=8,Rd=.866,_e=(r,t)=>[r+.5*(t&1),t*Rd],oi=5.75,Je=3.5*Rd,ee=(r,t,e)=>r<t?t:r>e?e:r,ut=(r,t,e)=>r+(t-r)*e,st=(r,t,e)=>{let i=ee((e-r)/(t-r),0,1);return i*i*(3-2*i)};function He(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function $l(r,t){let e=Math.imul(r|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Ye(r,t){let e=Math.floor(r),i=Math.floor(t),n=r-e,s=t-i,o=n*n*(3-2*n),a=s*s*(3-2*s);return ut(ut($l(e,i),$l(e+1,i),o),ut($l(e,i+1),$l(e+1,i+1),o),a)}function ci(r,t,e=4){let i=0,n=.5,s=1;for(let o=0;o<e;o++)i+=n*Ye(r*s,t*s),n*=.5,s*=2.03;return i}var Jh={plain:{sky:"#B8A987",fog:"#CBB994",sun:"#F4C98A",sunI:2.5,amb:1.25,dirt:"#CDB78B",grass:"#8E966A",rock:"#827C6C",gAmt:.5,fogN:15,fogF:34,drift:"dust",tint:[1.03,.98,.9]},forest:{sky:"#A3A48F",fog:"#B3B39B",sun:"#EFD3A0",sunI:2,amb:1.35,dirt:"#A6946C",grass:"#76825A",rock:"#77756A",gAmt:.75,fogN:12,fogF:28,drift:"leaf",tint:[.95,.99,.92]},hill:{sky:"#A5A79F",fog:"#B9B6A6",sun:"#EBCB98",sunI:2.3,amb:1.25,dirt:"#B9A478",grass:"#8A8E69",rock:"#7D776A",gAmt:.35,fogN:13,fogF:30,drift:"dust",tint:[.98,.98,.96]},marsh:{sky:"#A9A47F",fog:"#B5B08E",sun:"#E8CC94",sunI:1.7,amb:1.45,dirt:"#94885F",grass:"#737F55",rock:"#6C6C5E",gAmt:.8,fogN:9,fogF:25,drift:"mist",tint:[.94,.97,.88]},snow:{sky:"#B9C0C6",fog:"#CDD3D6",sun:"#F2E3CC",sunI:1.9,amb:1.6,dirt:"#DADDDB",grass:"#C3C6BB",rock:"#8B8C8A",gAmt:.3,fogN:11,fogF:27,drift:"snow",tint:[.95,.99,1.06]},waste:{sky:"#C79F6E",fog:"#D2AC7C",sun:"#FFC27A",sunI:2.7,amb:1.15,dirt:"#CFA873",grass:"#A79A64",rock:"#8A7458",gAmt:.15,fogN:13,fogF:30,drift:"dust",tint:[1.08,.97,.84]}};function Rs(r,t,e,i){let n=document.createElement("canvas");n.width=r,n.height=t,e(n.getContext("2d"),r,t);let s=new vn(n);return s.colorSpace=Oe,i&&(s.wrapS=s.wrapT=dn,s.repeat.set(i,i)),s.anisotropy=4,s}function Sv(r,t,e,i){let n=document.createElement("canvas");n.width=r,n.height=t;let s=n.getContext("2d");e(s,r,t);let o=s.getImageData(0,0,r,t).data,a=new Uint8Array(r*t*4);for(let c=0;c<t;c++)for(let h=0;h<r;h++){let f=(c*r+h)*4,u=((t-1-c)*r+h)*4,d=o[f+3]>40?o[f]/200:.95;a[u]=Math.min(255,i[0]*d),a[u+1]=Math.min(255,i[1]*d),a[u+2]=Math.min(255,i[2]*d),a[u+3]=o[f+3]}let l=new Li(a,r,t,ni);return l.colorSpace=Oe,l.magFilter=We,l.minFilter=Qi,l.generateMipmaps=!0,l.needsUpdate=!0,l}var _r={};function Tv(r,t,e){let i=r+t;if(_r[i])return _r[i];let n=document.createElement("canvas");n.width=2048,n.height=256;let s=n.getContext("2d"),o=new vn(n);o.colorSpace=Oe,o.generateMipmaps=!0,o.anisotropy=4,o.premultiplyAlpha=!1;for(let a=0;a<8;a++){let l=new Image;l.onload=()=>{s.clearRect(a*256,0,256,256),s.save(),s.beginPath(),s.rect(a*256+3,3,250,250),s.clip(),s.drawImage(l,a*256,0,256,256),s.restore(),o.needsUpdate=!0},l.src=e(r,t,a)}return _r[i]=o}var Cv=`
attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; // iA: frame, flip, size, tint / iB: rot, alpha, lean, 0
uniform vec3 uR; uniform vec3 uU; uniform vec3 uSh; uniform float uShadow;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
void main(){ float a=iB.x; vec2 p=vec2(position.x*iA.y,position.y); p.x+=p.y*iB.z; vec2 q=vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a))*iA.z; vec3 w;
 if(uShadow>.5) w=iPos+vec3(uR.x,0.,uR.z)*q.x*.9+uSh*q.y+vec3(0.,.018,0.); else w=iPos+uR*q.x+uU*q.y;
 vUv=vec2((uv.x+iA.x)/8.,uv.y); vT=iA.w; vAl=iB.y; vH=uv.y; vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Iv=`
uniform sampler2D map; uniform vec3 uTeam; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uShadow; uniform vec3 uShC; uniform vec3 uLine;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec4 c=texture2D(map,vUv); float f=smoothstep(uFr.x,uFr.y,vF)*.3; if(uShadow<.5&&vAl<.99&&dz(gl_FragCoord.xy)>vAl) discard;
 if(uShadow>.5){ if(c.a<.2) discard; gl_FragColor=vec4(uShC,.42*c.a*vAl*(1.-f)*(1.-vH*.45)); }
 else { if(c.a<.42){ vec2 e=vec2(clamp(fwidth(vUv.x)*1.05,.0006,.0022),clamp(fwidth(vUv.y)*1.05,.005,.018)); float cx=floor(vUv.x*8.); float m=0.; for(int i=0;i<8;i++){ float g=float(i)*.7854; vec2 q=vUv+vec2(cos(g),sin(g))*e; if(floor(q.x*8.)==cx&&q.y>0.&&q.y<1.) m=max(m,texture2D(map,q).a); } if(m<.42) discard; gl_FragColor=vec4(mix(uLine,uFog,f),1.); 
 #include <colorspace_fragment>
 return; } vec3 g=vec3(dot(c.rgb,vec3(.3,.59,.11))); vec3 k=mix(g,c.rgb,1.28); k=max(k,0.); k=k*mix(vec3(1.),uTint,.5)*vT*(.86+.34*vH)*1.08; k=k*k*.62+k*.56; gl_FragColor=vec4(mix(k,uFog,f),1.); }
 #include <colorspace_fragment>
}`,Yh=class{constructor(t,e,i){let n=o=>{let a=new wi;a.setAttribute("position",new ge(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),a.setAttribute("uv",new ge(new Float32Array([0,0,1,0,1,1,0,1]),2)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iPos",this.P),a.setAttribute("iA",this.A),a.setAttribute("iB",this.Bb);let l=new se({vertexShader:Cv,fragmentShader:Iv,uniforms:{map:{value:t},uR:i.uR,uU:i.uU,uSh:i.uSh,uTint:i.uTint,uFog:i.uFog,uFr:i.uFr,uShC:i.uShC,uTeam:{value:i.team},uLine:{value:i.line},uShadow:{value:o?1:0}},transparent:o,depthWrite:!o,side:Ee});o&&(l.polygonOffset=!0,l.polygonOffsetFactor=-2,l.polygonOffsetUnits=-2);let c=new kt(a,l);return c.frustumCulled=!1,c.renderOrder=o?3:4,c},s=o=>{let a=new ti(new Float32Array(e*o),o);return a.setUsage(sn),a};this.P=s(3),this.A=s(4),this.Bb=s(4),this.cap=e,this.body=n(!1),this.sh=n(!0),this.n=0}begin(){this.n=0}add(t,e,i,n,s,o,a,l,c,h){let f=this.n;f>=this.cap||(this.P.array.set([t,e,i],f*3),this.A.array.set([n,s,o,a],f*4),this.Bb.array.set([l,c,h||0,0],f*4),this.n++)}end(){this.P.needsUpdate=this.A.needsUpdate=this.Bb.needsUpdate=!0,this.body.geometry.instanceCount=this.sh.geometry.instanceCount=this.n}};function Gn(r){let t=0,e=[],i=[],n=[],s=[];for(let{g:a,c:l,m:c}of r){let h=(a.index?a.toNonIndexed():a).clone();c&&h.applyMatrix4(c),e.push(...h.attributes.position.array),i.push(...h.attributes.normal.array),h.attributes.uv?s.push(...h.attributes.uv.array):s.push(...new Array(h.attributes.position.count*2).fill(0));let f=new K(l);for(let u=0;u<h.attributes.position.count;u++)n.push(f.r,f.g,f.b)}let o=new ce;return o.setAttribute("position",new Bt(e,3)),o.setAttribute("normal",new Bt(i,3)),o.setAttribute("color",new Bt(n,3)),o.setAttribute("uv",new Bt(s,2)),o}var U=(r,t,e,i=0,n=0,s=0,o=1,a=1,l=1)=>new $t().compose(new N(r,t,e),new je().setFromEuler(new hi(i,n,s)),new N(o,a,l)),Rv=r=>r.mob,Vn=class{constructor(t,e){this.o=e,this.host=t;let i=this.mob=e.mobile,n=e.season||"\uC5EC\uB984",s=e.wx||{k:"clear",dir:1};this.wx=s;let o={...Jh[e.mood]||Jh.plain},a=(p,g,A)=>"#"+new K(p).lerp(new K(g),A).getHexString();if(n==="\uACA8\uC6B8"&&e.mood!=="waste"){let p=Jh.snow;Object.assign(o,p,{fogN:Math.min(p.fogN,o.fogN),fogF:Math.min(p.fogF,o.fogF),drift:s.k==="snow"?"snow":"dust"}),e.mood="snow"}else n==="\uAC00\uC744"?(o.grass=a(o.grass,"#b08a45",.55),o.sun=a(o.sun,"#ffb36b",.35),o.tint=[o.tint[0]*1.03,o.tint[1]*.98,o.tint[2]*.93],o.drift="leaf"):n==="\uBD04"?(o.grass=a(o.grass,"#9db070",.5),o.gAmt=Math.min(1,o.gAmt+.15),o.drift="petal"):(o.grass=a(o.grass,"#6d8048",.45),o.gAmt=Math.min(1,o.gAmt+.22));s.k==="rain"&&(o.sunI*=.45,o.amb*=.88,o.sky=a(o.sky,"#6f7a7c",.65),o.fog=a(o.fog,"#7e8886",.6),o.fogN-=2,o.fogF-=5,o.dirt=a(o.dirt,"#6b5a3e",.35),o.tint=o.tint.map((p,g)=>p*[.84,.89,.94][g])),s.k==="fog"&&(o.sunI*=.6,o.fog=a(o.fog,"#d9d8cc",.5),o.fogN=12.5,o.fogF=28,o.drift="mist"),s.k==="snow"&&(o.sunI*=.75,o.fogF-=3,o.drift="snow"),this.sea=n,this.M=o,this.rnd=He(e.seed||7);let l=this.R=new vr({antialias:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(window.devicePixelRatio||1,i?1.75:2)),l.shadowMap.enabled=!0,l.shadowMap.type=en,l.toneMapping=Ci,t.append(l.domElement),l.domElement.className="bt-canvas";let c=this.S=new Hn,h=this.M;c.background=new K(h.sky),c.fog=new Jr(h.fog,h.fogN,h.fogF),this.cam=new li(35,1,.5,80),this.az=e.siege?-.1:.09,this.az0=this.az,this.el=Ts.degToRad(i?52:47),this.zoom=1,this.tgt=new N(oi,0,Je+.15),this.goal=null,this.shk=0,this.shT=0,c.add(new ws(new K("#e9e6da").lerp(new K(h.sky),.3),"#8a7a5a",h.amb*1.75));let f=this.sun=new Es(new K(h.sun).lerp(new K("#ffffff"),.35),h.sunI*1.25),u=new N(-.75,.62,-.52).normalize();this.sd=u,f.position.set(oi+u.x*18,u.y*18,Je+u.z*18),f.target.position.set(oi,0,Je),f.castShadow=!0;let d=f.shadow;d.mapSize.set(i?1024:2048,i?1024:2048),Object.assign(d.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:40}),d.bias=-8e-4,d.normalBias=.03,d.radius=3,c.add(f,f.target),this.env={uR:{value:new N(1,0,0)},uU:{value:new N(0,1,0)},uSh:{value:new N(-u.x/u.y*.62,0,-u.z/u.y*.62)},uTint:{value:new N(...h.tint)},uFog:{value:new K(h.fog)},uFr:{value:new rt(h.fogN,h.fogF)},uShC:{value:new K("#2c2318")},uTime:{value:0}},this.uPos={value:Array.from({length:10},()=>new rt(99,99))},this.hills=[],this.pools=[];for(let p in e.cells){let[g,A]=p.split(",").map(Number),[m,E]=_e(g,A);e.cells[p]==="h"&&this.hills.push([m,E,p===e.hill?.56:.36]),e.cells[p]==="w"&&this.pools.push([m,E])}this.ground(),this.water(),this.flora(),this.props(),e.siege?this.castle():e.hill&&this.banner(e.hill),this.hexes(),this.fxInit(),this.fire=Kl(48,this.env.uR,this.env.uTime),this.S.add(this.fire.smoke),this.fl=Cd(420,this.env.uTime),this.S.add(this.fl.mesh),this.tf=[],this.fireN=0,e.siege&&(this.fireSpots=[[10.6,.45,-1.4,.62],[12.9,.5,4.6,.7],[8,1,.35,.45],[13.5,.55,1.7,.8],[7.75,.72,5.3,.42],[12.8,.45,-.7,.7],[8.1,1.5,3.035-.75,.55],[8.1,1.5,3.035+.75,.55],[15.4,.75,3,1.1],[8.3,1.35,_e(8,1)[1]-.5,.6],[8.3,1.35,_e(8,6)[1]+.7,.6],[10.4,.45,7.8,.7],[12.6,.5,7.5,.8],[15.2,.5,-1.5,.8],[9.6,.02,1,.42],[9.9,.02,5.2,.42],[7.8,.75,1.3,.4],[15.6,.6,6.3,.9],[11.7,.5,-3,.8],[7.8,.75,6.6,.4],[8,1.75,3.035,.75],[11.2,.02,2.2,.4]],this.burn(1));for(let[p,g]of this.camp||[])this.fire.add(p,this.h(p,g)+.02,g,.2,0,.55);i&&(this.tgt.x=e.siege?3.2:3),this.units={},this.flocks={},this.dead=[],this.tweens=[],this.last=performance.now(),this.controls(),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.loop=this.loop.bind(this),this.raf=requestAnimationFrame(this.loop)}h(t,e){let i=this.o,n=Math.max(-.6-t,0,t-12.1),s=Math.max(-.6-e,0,e-6.7),o=Math.hypot(n,s),a=(ci(t*.55+9,e*.55+3,3)-.44)*.2;if(i.siege&&t>7.2&&o<1&&(a*=.25),o>0){let f=e<-.6?1:0;a+=st(.3,5,o)*(ci(t*.28+2,e*.28+7)*1.5-.35)*(f?1.25:.55),a+=st(4,14,o)*(e<0?3.4:.7)*ci(t*.13+5,e*.13+1),i.siege&&t>12.1&&(a*=.4)}let c=0;for(let[f,u,d]of this.hills){let p=Math.hypot(t-f,e-u)+(Ye(t*3,e*3)-.5)*.12,g=d*(1-st(.3,1.12,p));c=Math.max(c,g)+Math.min(c,g)*.35}let h=0;for(let[f,u]of this.pools){let d=Math.hypot(t-f,e-u)+(Ye(t*2.6+4,e*2.6)-.5)*.3;h=Math.max(h,1-st(.34,.66,d))}return ut(a+c,-.13,h)}ground(){let t=this.mob,e=44,i=34,n=t?200:310,s=t?150:240,o=new Ie(e,i,n,s);o.rotateX(-Math.PI/2),o.translate(oi,0,Je-5);let a=o.attributes.position,l=new Float32Array(a.count*3),c=this.M,h=new K(c.dirt),f=new K(c.grass),u=new K(c.rock),d=new K,p=new K("#5f583d"),g=new K("#4d4a33"),A=new K("#B9A478").lerp(h,.35),m=this.o.mood==="snow",E=Object.keys(this.o.cells).filter(y=>this.o.cells[y]==="f").map(y=>_e(...y.split(",").map(Number)));for(let y=0;y<a.count;y++){let S=a.getX(y),x=a.getZ(y),v=this.h(S,x);a.setY(y,v);let M=.12,b=Math.hypot(this.h(S+M,x)-v,this.h(S,x+M)-v)/M,w=ci(S*.8+20,x*.8,4),T=ci(S*3.1,x*3.1+8,3);d.copy(h).lerp(f,st(.62-c.gAmt*.42,.78-c.gAmt*.3,w*.75+T*.3)*.92),d.lerp(A,ee(v*1.6,0,.5)*(m?0:1)),d.lerp(u,st(.62,1.25,b+(T-.5)*.35)*.8);for(let[R,F]of E){let L=Math.hypot(S-R,x-F);L<.8&&d.lerp(g,(1-st(.25,.8,L))*.42)}for(let[R,F]of this.pools){let L=Math.hypot(S-R,x-F);L<.95&&d.lerp(p,(1-st(.42,.9,L))*.5)}let I=Math.abs(x-(Je+Math.sin(S*.5)*.5+(T-.5)*.35));I<.6&&!m&&d.lerp(new K("#b59b6c"),(1-st(.15,.6,I))*.45),this.o.siege&&S>8.6&&S<13.5&&x>-1&&x<7&&d.lerp(new K("#a99a79"),.6);let C=.86+T*.3;l[y*3]=d.r*C,l[y*3+1]=d.g*C,l[y*3+2]=d.b*C}o.setAttribute("color",new ge(l,3)),o.computeVertexNormals();let _=new kt(o,Yl(22,this.o.mood==="snow"?.38:.85));_.receiveShadow=!0,this.S.add(_)}water(){if(!this.pools.length)return;let t=new Ie(1.9,1.9,1,1);t.rotateX(-Math.PI/2);let e=this.o.mood==="snow",i={uTime:this.env.uTime,uFog:this.env.uFog,uFr:this.env.uFr,uSky:{value:new K(this.M.sky).lerp(new K("#cfe0ea"),.55)},uL:{value:this.sd},uCam:{value:this.cam.position},uIce:{value:e?1:0},uRain:{value:this.wx.k==="rain"?1:0}},n=new se({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 vW; varying float vF; varying vec2 vC; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vW=w.xyz; vC=position.xz; vec4 mv=viewMatrix*modelMatrix*w; vF=-mv.z; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform float uTime; uniform vec3 uFog; uniform vec2 uFr; uniform vec3 uSky; uniform vec3 uL; uniform vec3 uCam; uniform float uIce; uniform float uRain; varying vec3 vW; varying float vF; varying vec2 vC; ${Wi}
   void main(){ vec2 p=vW.xz; float e=length(vC)+(n(p*2.6+vec2(4.,0.))-.5)*.22+(n(p*9.)-.5)*.05; float dep=1.-smoothstep(.12,.60,e); float a=smoothstep(.62,.55,e); if(a<.01) discard;
    vec2 g=gr(p*4.+vec2(uTime*.22,uTime*.1))*.6+gr(p*9.-vec2(uTime*.2,-uTime*.26))*.4; if(uRain>.5) g+=gr(p*22.+uTime*6.)*.5; g*=(1.-uIce)*.22; vec3 N=normalize(vec3(-g.x,1.,-g.y)), V=normalize(uCam-vW); vec3 R=reflect(-V,N); float fr=.06+.7*pow(1.-max(dot(N,V),0.),3.); vec3 sky=mix(uSky*.95,uSky*.5,clamp(R.y,0.,1.)); vec3 c=mix(vec3(.17,.17,.085),vec3(.028,.062,.05),dep); c=mix(c,sky,clamp(fr+.12,0.,.8)); float sp=pow(max(dot(normalize(uL*vec3(1.,1.,-1.)*vec3(1.,1.,1.)+V),N),0.),260.); c+=vec3(1.,.9,.7)*sp*.8;
    float ck=smoothstep(.035,.0,abs(n(p*6.)-.5)); c=mix(c,mix(vec3(.42,.56,.64)+.08*n(p*3.),vec3(.86,.93,.97),ck*.6),uIce*.9); c=mix(c,vec3(.62,.66,.6),smoothstep(.50,.57,e)*.22); float f=smoothstep(uFr.x,uFr.y,vF); gl_FragColor=vec4(mix(c,uFog,f),a*mix(.62,.96,dep));
   #include <colorspace_fragment>
   }`}),s=new _i(t,n,this.pools.length);this.pools.forEach(([o,a],l)=>s.setMatrixAt(l,U(o,-.05,a))),s.renderOrder=1,s.frustumCulled=!1,this.S.add(s)}sway(t,e){let i=this.env.uTime;return t.onBeforeCompile=n=>{n.uniforms.uTime=i,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip=vec3(instanceMatrix[3]); float sw=sin(uTime*1.7+ip.x*1.3+ip.z*.9)*.6+sin(uTime*3.1+ip.x*2.7)*.4; transformed.x+=sw*${e}*position.y*position.y; transformed.z+=sw*${e}*.4*position.y;
#endif`)},t}leafTex(t){let e=He(t+4);return Sv(128,128,(i,n,s)=>{let o=t?120:150;for(let a=0;a<o;a++){let l=e()*6.28,c=Math.sqrt(e())*(t?50:46),h=64+Math.cos(l)*c,f=64+Math.sin(l)*c*(t?.9:.72),u=120+e()*135|0;if(i.strokeStyle=i.fillStyle=`rgb(${u},0,0)`,t)i.beginPath(),i.ellipse(h,f,4+e()*5,2.4+e()*2.6,e()*3,0,7),i.fill();else{let d=6+e()*8;i.lineWidth=1.5+e()*1.6;for(let p=-2;p<=2;p++)i.beginPath(),i.moveTo(h,f),i.lineTo(h+Math.sin(p*.42)*d,f-Math.cos(p*.42)*d),i.stroke()}}},[255,255,255])}crown(t,e,i){let n=[],s=[],o=[],a=[],l=new je,c=new hi,h=new N,f=new N,u=new K;for(let[p,g,A,m,E,_,y,S]of t)for(let x=0;x<y;x++){let v=i()*6.28,M=i()*1.7-.7,b=Math.sqrt(Math.max(0,1-M*M)),w=Math.cos(v)*b,T=M,I=Math.sin(v)*b,C=.72+i()*.3;c.set(-.75+(i()-.5)*1,(i()-.5)*1.2,(i()-.5)*1.2),l.setFromEuler(c),u.set(e[i()*e.length|0]).multiplyScalar(.72+.42*(T*.5+.5)+i()*.12),this.o.mood==="snow"&&T>-.15&&u.lerp(new K("#f4f7f8"),ee(.3+T*.6,0,.78));let R=S*(.8+i()*.45),F=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[L,H]of F)h.set(L*R,H*R,0).applyQuaternion(l),n.push(p+w*m*C+h.x,g+T*E*C+h.y,A+I*_*C+h.z),f.set(w,T*.9+.75,I).normalize(),s.push(f.x,f.y,f.z),o.push(u.r,u.g,u.b),a.push(L*.5+.5,H*.5+.5)}let d=new ce;return d.setAttribute("position",new Bt(n,3)),d.setAttribute("normal",new Bt(s,3)),d.setAttribute("color",new Bt(o,3)),d.setAttribute("uv",new Bt(a,2)),d}pine(t){let e=He(t),i=.24,n=[[0,0,0],[i*(e()-.5),.3,.03],[i*1.5*(e()-.5),.58,i*(e()-.5)],[i*1.2*(e()-.5),.92,0]].map(c=>new N(...c)),s=new or(n),o=[{g:new hr(s,9,.028,6),c:"#6b553d"}],a=[],l=6;for(let c=0;c<l;c++){let h=.4+c/(l-1)*.6,f=s.getPoint(Math.min(1,h)),u=c*2.3+e(),d=(1-h*.8)*.34,p=f.x+Math.cos(u)*d,g=f.z+Math.sin(u)*d,A=f.y+.02,m=1.2-h*.6;if(a.push([p,A,g,.2*m,.05*m,.17*m,this.mob?9:15,.105*m]),d>.08){let E=new ar(new N(f.x,f.y-.07,f.z),new N(p,A-.02,g));o.push({g:new hr(E,1,.012,4),c:"#6b553d"})}}return[Gn(o),this.crown(a,["#6d7a57","#596448","#7c8660"],e),0]}broad(t){let e=He(t),i=[{g:new Le(.02,.042,.46,6),c:"#735A3E",m:U(0,.22,0,0,0,.06)}],n=[];for(let s=0;s<6;s++){let o=s*2.4,a=s?.15:0;n.push([Math.cos(o)*a,.56+(e()-.4)*.17,Math.sin(o)*a,.15,.12,.15,this.mob?9:15,.085])}return[Gn(i),this.crown(n,this.sea==="\uAC00\uC744"?["#c0702f","#d19a3a","#a84f2a","#c98a35"]:this.sea==="\uBD04"?["#ecc3c8","#f3dcdb","#dfa7b0","#b7bd84"]:["#8d9760","#7b8752","#9a9f63"],e),1]}flora(){let t=this.rnd,e=this.o,i=this.S,n=e.mood,s=n==="snow",o=()=>{let w=this.sway(new ii({vertexColors:!0}),.018);return s&&(w.color=new K("#dfe6ea")),w},a=[[],[],[],[]],l=(w,T,I,C)=>a[C].push([w,T,I]);this.cellTrees={};for(let w in e.cells)if(e.cells[w]==="f"){let[T,I]=_e(...w.split(",").map(Number)),C=3+(t()<.35?1:0);for(let R=0;R<C;R++){let F=Math.PI*(1+(R+.5)/C)+(t()-.5)*.3+(R===C-1?1.9:0),L=.3+t()*.16,H=t()<.68;l(T+Math.cos(F)*L,I+Math.sin(F)*L*.9,H?.72+t()*.28:.78+t()*.3,H?t()<.5?0:1:t()<.5?2:3)}}let c=this.mob?130:300,h=n==="waste"?.35:n==="forest"?1.5:1;for(let w=0,T=0;w<c*h&&T<4e3;T++){let I=oi+(t()-.5)*36,C=Je+(t()-.62)*26,R=Math.max(-.9-I,0,I-12.5),F=Math.max(-1-C,0,C-7);if(Math.hypot(R,F)<=.15||C>7&&C<9.5&&Math.abs(I-oi)<5&&t()<.85||e.siege&&I>8&&C>-2.6&&C<9||ci(I*.35+3,C*.35)<.46&&t()<.8)continue;let H=t()<.72;l(I,C,(H?.85:.9)+t()*.55,H?t()<.5?0:1:t()<.5?2:3),w++}let f=this.sea,u=[],d=s?"pineS":"pine",p=s?"winter":f==="\uBD04"?"spring":f==="\uAC00\uC744"?"autumn":"green",g=this.wx.k==="rain"?.82:this.wx.k==="fog"?.92:1.06;a.forEach((w,T)=>w.forEach(([I,C,R])=>u.push([I,this.h(I,C)-.015,C,T<2?d:p,t()*3|0,R*(T<2?.158:.15),g*(s?.86:1)*(.86+t()*.26),t()<.5])));let A={el:this.el,uRt:this.env.uR,uTime:this.env.uTime,uTint:this.env.uTint,uFog:this.env.uFog,uFr:this.env.uFr,uPos:this.uPos};i.add(bn(u,{...A,map:ki("art/n_trees.webp"),sun:this.sd,sway:.012*(this.wx.k==="wind"?3:1)}));let m=[],E=(this.mob?520:1250)*(.35+this.M.gAmt)|0;for(let w=0;w<E*8&&m.length<E;w++){let T=oi+(t()-.5)*24,I=Je+(t()-.55)*17;if(ci(T*.9+20,I*.9,3)<.4+t()*.18||e.siege&&T>7.5&&T<13&&I>-1&&I<7)continue;let C=this.h(T,I);C<-.04||m.push([T,C-.01,I,"grass",t()<.8?t()<.5?0:1:2,.19+t()*.13,.52+t()*.28,t()<.5])}for(let[w,T]of this.pools)for(let I=0;I<13;I++){let C=t()*6.28,R=.52+t()*.16,F=w+Math.cos(C)*R,L=T+Math.sin(C)*R;m.push([F,Math.max(-.06,this.h(F,L))-.01,L,"grass",3,.24+t()*.14,.58+t()*.24,t()<.5])}let _=new K(this.M.grass).lerp(new K(s?"#a8935e":"#c9b98a"),s?.75:.3),y=1/Math.max(_.r,_.g,_.b);i.add(bn(m,{...A,map:ki("art/n_grassclump.webp"),uTint:{value:new N(_.r*y,_.g*y,_.b*y).multiplyScalar(s?.95:g)},sway:.1}));let S=new Di(1,1),x=S.attributes.position;for(let w=0;w<x.count;w++){let T=.7+.55*Ye(x.getX(w)*1.8+4,x.getZ(w)*1.8+x.getY(w)*2);x.setXYZ(w,x.getX(w)*T,x.getY(w)*T*.7,x.getZ(w)*T)}S.computeVertexNormals();let v=this.mob?70:150,M=new _i(S,new ii({color:this.M.rock,flatShading:!0}),v);for(let w=0;w<v;w++){let T,I,C;do T=oi+(t()-.5)*26,I=Je+(t()-.58)*18;while(e.siege&&T>7.4&&T<13&&I>-1&&I<7);C=T>-.5&&T<12&&I>-.5&&I<6.6?.025+t()*.055:t()*t()*.34+.05,M.setMatrixAt(w,U(T,this.h(T,I)-C*.08,I,t(),t()*6,t(),C,C,C))}M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1,i.add(M);function b(w){return w}}props(){let t=this.rnd,e="#5d4a34",i=[],n=(_,y)=>this.h(_,y),s=(_,y)=>{let S=n(_,y);i.push({g:new ts(.13,.018,5,14),c:e,m:U(_,S+.05,y,1.25,t()*3,0)});for(let x=0;x<4;x++)i.push({g:new Gt(.25,.014,.014),c:e,m:new $t().multiplyMatrices(U(_,S+.05,y,1.25,.5,0),U(0,0,0,0,0,x*.785))})},o=(_,y)=>{let S=n(_,y),x=.35+t()*.25;i.push({g:new Le(.007,.009,x,4),c:"#6a5238",m:U(_,S+x*.38,y,(t()-.5)*.9,0,(t()-.5)*.9)})},a=(_,y)=>i.push({g:new Le(.09,.09,.018,10),c:t()<.5?"#6b3a30":"#4b4a3f",m:U(_,n(_,y)+.03,y,.25,0,.2)}),l=(_,y)=>{let S=n(_,y);i.push({g:new Gt(.5,.04,.28),c:e,m:U(_,S+.13,y,.05,.6,.28)},{g:new Gt(.5,.12,.02),c:"#4f3f2c",m:U(_+.07,S+.19,y+.1,.05,.6,.28)}),s(_+.3,y-.1)},c=()=>{let _,y;do _=-.8+t()*13.4,y=-.9+t()*8;while(this.o.siege&&_>7.3);return[_,y]};for(let _=0;_<14;_++)o(...c());for(let _=0;_<5;_++)a(...c());s(...c()),l(-.95,.2),this.o.siege||l(12.9,5.4),l(3.2,7.25);let h=this.o.color(this.o.aO??1),f=(_,y,S)=>i.push({g:_,c:y,m:S});this.camp=[];let u=(_,y,S,x)=>{let v=n(_,y),M=new Ti(.42*S,.52*S,4,1);M.rotateY(Math.PI/4),f(M,"#dccfae",U(_,v+.42*S,y,0,.15,0,1.2,.9,1)),f(new Gt(.6*S,.24*S,.5*S),"#c4b591",U(_,v+.11*S,y,0,.15,0)),f(new Gt(.61*S,.045*S,.51*S),x,U(_,v+.055*S,y,0,.15,0)),f(new Gt(.16*S,.18*S,.02),"#3a2d22",U(_+.02,v+.08*S,y+.255*S,0,.15,0)),f(new Le(.008,.01,.3*S,4),"#4a3a26",U(_,v+.74*S,y))},d=(_,y,S)=>{let x=n(_,y);f(new Le(.012,.018,.42,5),"#6b5236",U(_,x+.13,y,S*.7,0,.75)),f(new Le(.012,.018,.42,5),"#5d462d",U(_,x+.13,y,-S*.7,0,-.75))},p=(_,y,S,x)=>{let v=Math.ceil(Math.hypot(S-_,x-y)/.24);for(let b=0;b<=v;b++)d(ut(_,S,b/v),ut(y,x,b/v),(b%2?1:-1)*.4);let M=n((_+S)/2,(y+x)/2);f(new Le(.014,.014,Math.hypot(S-_,x-y)+.2,5),"#6b5236",new $t().multiplyMatrices(U((_+S)/2,M+.13,(y+x)/2,0,Math.atan2(-(x-y),S-_),0),U(0,0,0,0,0,Math.PI/2)))};for(let[_,y,S]of[[-1.6,1.5,1],[-2.3,2.7,1.15],[-1.7,4,1],[-2.7,.6,.9],[-2.9,4.6,.95],[-2,5.6,.9],[-3.3,1.9,1],[-3.4,3.4,1]])u(_,y,S,h);this.camp.push([-1.25,2.75],[-2,4.85],[-1.35,.75]),p(-1,-.5,-1,.9),p(-1.05,5,-.9,6.4);for(let _=0;_<4;_++)d(-1.2+_*.05,1.9+_*.5,.4);let g=(_,y,S,x,v)=>{let M=n(_,y);f(new Gt(.52*S,.3*S,.4*S),"#a8926a",U(_,M+.13*S,y,0,x)),f(this.roof(.8*S,.66*S,.26*S,v).g,v,U(_,M+.28*S,y,0,x)),f(new Gt(.11*S,.2*S,.02),"#4a3626",new $t().multiplyMatrices(U(_,M+.1*S,y,0,x),U(0,0,.205*S)))},A=(_,y,S)=>f(new Ti(.13*S,.26*S,8),"#c9a555",U(_,n(_,y)+.11*S,y)),m=(_,y,S,x,v)=>{let M=this.sea==="\uACA8\uC6B8"?["#8d8470","#c9c6bb"]:this.sea==="\uAC00\uC744"?["#7d6238","#d3a63f"]:this.sea==="\uBD04"?["#6f5a3a","#8fae55"]:["#5f5233","#6f8f3e"],b=U(_,0,y,0,S),w=Math.round(v/.13);for(let T=0;T<w;T++){let I=(T+.5)/w*v-v/2,C=Math.max(2,Math.round(x/.5));for(let R=0;R<C;R++){let F=(R+.5)/C*x-x/2,L=new N(F,0,I).applyMatrix4(b),H=n(L.x,L.z);f(new Gt(x/C+.02,.05,.115),M[0],U(L.x,H,L.z,0,S)),f(new Gt(x/C-.03,.075,.05),M[1],U(L.x,H+.035,L.z,0,S))}}};if(this.o.siege){g(1.6,-1.8,1,.2,"#6b5b48"),g(2.6,-2.2,1.1,-.15,"#75634c"),g(3.5,-1.75,.9,.35,"#655646"),m(5.2,-2,.05,2,1.1),A(4.05,-1.5,1.2),A(1,-1.5,1);for(let[_,y]of[[-.65,1.2],[-.7,4.9]]){let S=n(_,y);f(new Gt(.34,.05,.9),"#5d4a34",U(_,S+.12,y,0,1.4,0)),f(new Gt(.03,.03,1.5),"#6b5236",U(_,S+.28,y,-.35,1.4,0))}}else{g(3.1,-1.9,1.1,.3,"#6b5b48"),g(4.2,-2.3,1,-.2,"#75634c"),g(5.1,-1.8,.9,.1,"#655646"),g(9.7,-2.1,1,.4,"#6b5b48"),m(6.9,-2.2,.1,2.2,1.1);for(let[_,y,S]of[[13.6,1.5,1],[14.3,2.7,1.1],[13.7,4,1],[14.9,1.1,.9],[15,4.3,.95]])u(_,y,S,this.o.color(this.o.dO));this.camp.push([13.2,2.7]),p(12.8,-.3,12.8,1),p(12.8,5,12.8,6.4)}m(1.8,7.7,.04,2.4,1),m(5.3,7.9,-.05,2.6,1.1),A(3.5,7.6,1.3),A(3.8,7.9,1),this.o.siege||(m(9.2,7.7,.05,2.3,1),g(11.4,7.6,1,.2,"#75634c"));let E=new kt(Gn(i),new ii({vertexColors:!0,side:Ee}));E.castShadow=E.receiveShadow=!0,this.S.add(E)}roof(t,e,i,n){let s=new ce,o=t/2,a=e/2,l=.07,c=[],h=6,f=d=>{let p=1-Math.pow(d,.62)*.92,g=i*d+(d===0?l*.4:0),A=1-(1-p)*.5;return[[-o*p,g,-a*A],[o*p,g,-a*A],[o*p,g,a*A],[-o*p,g,a*A]]};for(let d=0;d<h;d++){let p=f(d/h),g=f((d+1)/h);for(let A=0;A<4;A++){let m=(A+1)%4;c.push(...p[A],...g[A],...p[m],...p[m],...g[A],...g[m])}}let u=f(1);return c.push(...u[0],...u[3],...u[1],...u[1],...u[3],...u[2]),s.setAttribute("position",new Bt(c,3)),s.computeVertexNormals(),{g:s,c:n}}flagMesh(t,e,i){let n=Rs(128,96,(u,d,p)=>{u.fillStyle=t,u.fillRect(0,0,d,p),u.strokeStyle="rgba(247,241,228,.75)",u.lineWidth=5,u.strokeRect(5,5,d-10,p-10),e&&(u.fillStyle="#f7f1e4",u.font="bold 62px 'Noto Serif KR',serif",u.textAlign="center",u.textBaseline="middle",u.fillText(e,d/2,p/2+4))}),s=new Ie(.42*i,.3*i,10,1);s.translate(.21*i,0,0);let o=new ii({map:n,side:Ee}),a=this.env.uTime,l=Math.random()*6;o.onBeforeCompile=u=>{u.uniforms.uTime=a,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.z+=sin(position.x*11.-uTime*6.+${l.toFixed(2)})*.05*position.x/${(.42*i).toFixed(2)}; transformed.y+=sin(position.x*7.-uTime*4.)*.015;`)},o.customProgramCacheKey=()=>"flag"+l.toFixed(2)+i;let c=new Re,h=new kt(s,o);h.position.y=.82*i,h.castShadow=!0;let f=new kt(new Le(.009*i,.012*i,1*i,5),new ii({color:"#4a3a26"}));return f.position.y=.5*i,f.castShadow=!0,c.add(f,h),c.cloth=h,c}banner(t){let[e,i]=_e(...t.split(",").map(Number)),n=this.hillFlag=this.flagMesh("#8f8468","\u4E18",1.25);n.position.set(e+.36,this.h(e+.36,i-.22)-.03,i-.22),this.S.add(n)}setHill(t){if(!this.hillFlag||this._hc===t)return;this._hc=t;let e=this.hillFlag.position.clone();this.S.remove(this.hillFlag),this.hillFlag=this.flagMesh(t||"#8f8468","\u4E18",1.25),this.hillFlag.position.copy(e),this.S.add(this.hillFlag)}castle(){let t=this.S,e=He(5),i=Rs(256,256,(M,b,w)=>{M.fillStyle="#7b705c",M.fillRect(0,0,b,w);for(let T=0;T<8;T++)for(let I=-1;I<5;I++){let C=.86+e()*.28;M.fillStyle=`rgb(${156*C|0},${143*C|0},${118*C|0})`,M.fillRect(I*64+T%2*32+2,T*32+2,60,28),M.fillStyle="rgba(247,235,205,.18)",M.fillRect(I*64+T%2*32+2,T*32+2,60,4)}for(let T=0;T<60;T++)M.fillStyle=`rgba(70,72,50,${e()*.22})`,M.beginPath(),M.ellipse(e()*b,e()*w,4+e()*16,3+e()*22,0,0,7),M.fill()},1),n=new ii({map:i}),s=8.25,o=this.WH=.62,a=.72,l=(M,b,w,T,I,C)=>{let R=new Gt(M,b,w),F=R.attributes.uv,L=R.attributes.normal;for(let z=0;z<F.count;z++){let O=Math.abs(L.getX(z))>.5?w:M,Q=Math.abs(L.getY(z))>.5?w:b;F.setXY(z,F.getX(z)*O*1.1,F.getY(z)*Q*1.1)}let H=new kt(R,n);return H.position.set(T,I,C),H.castShadow=H.receiveShadow=!0,t.add(H),H},c=-5.5,h=11.5,f=2.15,u=3.92;l(a,o+.3,f-c,s,o/2-.15,(c+f)/2),l(a,o+.3,h-u,s,o/2-.15,(u+h)/2);for(let M=c;M<h;M+=.26)M>f-.1&&M<u-.1||l(.1,.15,.15,s-a/2+.05,o+.07,M);l(a+.22,.98,.3,s,.42,f-.02),l(a+.22,.98,.3,s,.42,u+.02),l(a+.22,.24,u-f+.3,s,.94,(f+u)/2);for(let M=f;M<=u;M+=.24)l(.09,.13,.14,s-a/2-.06,1.12,M);let d=[],p="#5a5148",g="#6e3a2c",A=(M,b,w)=>d.push({g:M,c:b,m:w}),m=(f+u)/2;A(new Gt(.5,.36,1.25),"#8a7a5c",U(s,1.24,m));for(let M of[-.6,-.2,.2,.6])A(new Le(.03,.03,.38,6),g,U(s-.3,1.24,m+M));let E=this.roof(1.05,1.85,.34,p);A(E.g,p,U(s,1.42,m)),A(new Gt(.05,.05,1.05),"#4d3d2e",U(s,1.77,m));for(let M of[_e(8,1)[1]-.55,_e(8,6)[1]+.62])l(a+.3,1,.85,s,.4,M),A(new Gt(.55,.3,.55),"#8a7a5c",U(s,1.05,M)),A(this.roof(1,1,.32,p).g,p,U(s,1.2,M));let _=[[10.6,-1.6,.9],[12.9,-.9,1.1],[13.6,1.6,1.2],[13.4,4.4,1],[12.6,7.6,1.1],[10.4,8,.9],[15.4,2.9,1.7],[15.2,-1.6,1.1],[15.6,6.4,1.2],[11.7,-3.1,1],[11.6,.2,.7],[11.9,6.1,.75],[14.4,-3.2,1.1],[17.2,.6,1.2],[17.4,4.9,1.3],[13.9,9.2,1.1],[9.7,-2.7,.7],[9.6,9,.75],[16.8,8.4,1.1]];for(let[M,b,w]of _){let T=this.h(M,b);A(new Gt(.7*w,.42*w,1*w),"#a08e6c",U(M,T+.2*w,b)),A(new Gt(.72*w,.05*w,1.02*w),g,U(M,T+.4*w,b)),A(this.roof(1.08*w,1.42*w,.34*w,p).g,(M*7|0)%2?"#5d554b":"#66594a",U(M,T+.42*w,b))}let y=new ii({vertexColors:!0,side:Ee});y.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <color_fragment>",`#include <color_fragment>
 if(diffuseColor.r<.16&&diffuseColor.g>.06){ float w=.5+.5*sin((abs(vNormal.x)>abs(vNormal.z)?vWp.z:vWp.x)*95.); float hh=.5+.5*sin(vWp.y*120.); diffuseColor.rgb*=.62+.6*w*(.75+.25*hh); }`)};let S=new kt(Gn(d),y);S.castShadow=S.receiveShadow=!0,t.add(S);let x=Rs(128,128,(M,b,w)=>{M.fillStyle="#5a3a28",M.fillRect(0,0,b,w);for(let T=0;T<6;T++)M.fillStyle="rgba(0,0,0,.28)",M.fillRect(T*22,0,2,w);M.fillStyle="#3b3a34";for(let T of[18,60,102])M.fillRect(0,T,b,9);M.fillStyle="#c6a559";for(let T=10;T<b;T+=22)for(let I of[22,64,106])M.beginPath(),M.arc(T,I,3,0,7),M.fill()});this.doors=[-1,1].map(M=>{let b=new Re,w=(u-f-.28)/2,T=new kt(new Gt(.09,.8,w),new ii({map:x}));return T.position.set(0,.4,-M*w/2),T.castShadow=T.receiveShadow=!0,b.add(T),b.position.set(s-.12,0,m+M*w),b.s=M,t.add(b),b});let v=M=>{let b=this.flagMesh(this.o.color(this.o.dO),"",1.1);b.position.set(s,1.72,m+M),t.add(b)};v(-.45),v(.45)}burn(t){if(!this.o.siege||!this.fire)return;let e=this.fireSpots,i=this.env.uTime.value;for(let n=0;n<t&&this.fireN<e.length;n++){let[s,o,a,l]=e[this.fireN++];this.fire.add(s,o,a,l,i+n*.16+Math.random()*.2)}this.glow||(this.glow=new xn("#ff8a3a",0,9,1.4),this.glow.position.set(8.6,1.7,3),this.S.add(this.glow)),this.glowK=Math.min(1,this.fireN/12)}gateHit(){if(this.burn(2),!this.doors)return;let t=this.now;this.tweens.push(e=>{let i=(e-t)/420,n=i<1?Math.sin(i*28)*(1-i)*.05:0;return this.doors.forEach(s=>s.rotation.y=n*s.s),i<1})}gateBreak(){if(this.burn(8),!this.doors)return;let t=this.now;this.tweens.push(e=>{let i=ee((e-t)/650,0,1),n=i*i;return this.doors.forEach(s=>{s.rotation.y=-s.s*n*1,s.rotation.z=-n*1.42,s.position.y=.05*n}),i<1})}hexes(){let t=[],e=[],i=[];this.cellV=[];let n=l=>Math.PI/6+l*Math.PI/3,s=1/Math.sqrt(3),o=0;for(let l=0;l<Id;l++)for(let c=0;c<Zl;c++){let[h,f]=_e(c,l),u=this.o.siege&&this.o.cells[c+","+l]==="W",d=o,p=(_,y)=>(u?this.WHv():this.hxY?this.hxY(_,y):this.h(_,y))+.022,g=(_,y)=>(e.push(_,p(_,y),y),o++),A=g(h,f),m=[.45,.86,.86,.95].map(_=>{let y=[];for(let S=0;S<6;S++)for(let x=0;x<3;x++){let v=n(S),M=n(S+1),b=x/3;y.push(g(h+s*_*ut(Math.cos(v),Math.cos(M),b),f+s*_*ut(Math.sin(v),Math.sin(M),b)))}return y}),E=18;for(let _=0;_<E;_++){let y=(_+1)%E;i.push(A,m[0][y],m[0][_]);for(let[S,x]of[[0,1],[2,3]])i.push(m[S][_],m[S][y],m[x][_],m[S][y],m[x][y],m[x][_])}this.cellV.push({s:d,fill:37,all:o-d})}let a=new ce;a.setAttribute("position",new Bt(e,3)),this.hc=new ge(new Float32Array(o*4),4),this.hc.setUsage(sn),a.setAttribute("color",this.hc),a.setIndex(i),this.hm=new kt(a,new ui({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ee,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.hm.renderOrder=2,this.hm.frustumCulled=!1,this.S.add(this.hm)}WHv(){return .62}paint(t){let e=this.constructor.HL;this.cellV.forEach((i,n)=>{let s=n%Zl+","+Math.floor(n/Zl),o=this.hlS&&this.HLS[t[s]]||e[t[s]]||e._;for(let a=0;a<i.all;a++){let c=a<i.fill?o[0]:o[1];this.hc.array.set(c,(i.s+a)*4)}}),this.hc.needsUpdate=!0}addUnit(t){let e=this.mob,i=t.type==="cav",n=i?e?4:6:e?8:12,s=i?e?2:3:4,o=Math.ceil(n/s),a=He(t.id.charCodeAt(0)*31+t.id.charCodeAt(1)*7+3),l=[];for(let d=0;d<n;d++){let p=d%s,g=Math.floor(d/s),A=Math.min(s,n-g*s);l.push({a:(p-(A-1)/2)*(i?.34:.215)+(a()-.5)*.06,b:(g-(o-1)/2)*(i?.38:.26)*-1+(a()-.5)*.06,ph:a()*10,k:.95+a()*.1,d:a(),alive:!0})}let c=t.oid+t.type;if(!this.flocks[c]){let d=this.flocks[c]=new Yh(Tv(t.oid,t.type,this.o.imgUrl),170,{...this.env,team:new K(this.o.color(t.oid)).lerp(new K("#777777"),.3),line:new K(this.o.color(t.oid)).lerp(new K("#0d0a08"),.8)});this.S.add(d.sh,d.body)}let[h,f]=_e(t.x,t.y),u=this.units[t.id]={s:t,key:c,men:l,x:h,z:f,face:t.face,fa:t.face*Math.PI/3,mode:"idle",t0:0,off:[0,0],flag:null,cav:i,size:i?1.3:t.type==="bow"?.95:1.19,foot:i?.094:.05};u.flag=this.flagMesh(this.o.color(t.oid),t.hero?"\u5C07":"",t.hero?1.12:.8),this.S.add(u.flag);{let d=new no(.5,32);d.rotateX(-Math.PI/2);let p=u.base=new kt(d,new ui({color:this.o.color(t.oid),transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30}));p.renderOrder=2,this.S.add(p);let g=new fo(.455,.52,40);g.rotateX(-Math.PI/2);let A=new kt(g,new ui({color:new K(this.o.color(t.oid)).multiplyScalar(1.25),transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-34}));A.renderOrder=2,A.position.y=.004,p.add(A)}return u}ground0(t,e,i){return this.o.siege&&t>7.86&&t<8.64?Math.abs(e-3.035)>.9?this.WHv():.02:this.h(t,e)}sync(t,e,i){for(let n of t){let s=this.units[n.id];if(!s){if(n.n<=0)continue;s=this.addUnit(n)}if(!s.walking&&n.n>0){let[c,h]=_e(n.x,n.y);Math.hypot(c-s.x,h-s.z)>.01&&(s.rout0!==n.routed&&n.routed?this.glide(s,c,h,520):this.o.phase&&this.o.phase()==="deploy"?this.glide(s,c,h,260):this.glide(s,c,h,420))}s.rout0=n.routed,s.face=n.face;let o=n.n<=0?0:Math.max(1,Math.ceil(s.men.length*n.n/n.n0)),a=s.men.filter(c=>c.alive).length,l=s.men.filter(c=>c.alive).sort((c,h)=>h.b-c.b+(c.d-h.d)*.25);for(;a>o;){let c=l.shift();c.alive=!1,a--,this.fall(s,c)}n.n<=0&&!s.gone&&(s.gone=!0,this.S.remove(s.flag),this.S.remove(s.base)),s.cur=e===n,s.sel=i===n}}glide(t,e,i,n){let s=t.x,o=t.z,a=this.now;t.walking=!0,t.mode="walk",this.tweens.push(l=>{let c=ee((l-a)/n,0,1);return t.x=ut(s,e,c),t.z=ut(o,i,c),c>=1&&(t.walking=!1,t.mode==="walk"&&(t.mode="idle")),c<1})}walk(t,e,i,n){let s=this.units[t.id];if(!s)return n();let o=[[s.x,s.z],...e.map(h=>_e(...h.split(",").map(Number)))],a=this.now,l=i*e.length;s.walking=!0,s.mode="walk";let c=-1;this.tweens.push(h=>{let f=ee((h-a)/l,0,1)*(o.length-1),u=Math.min(o.length-2,Math.floor(f)),d=f-u;return s.x=ut(o[u][0],o[u+1][0],d),s.z=ut(o[u][1],o[u+1][1],d),s.face=(Math.round(Math.atan2(-(o[u+1][1]-o[u][1]),o[u+1][0]-o[u][0])/(Math.PI/3))%6+6)%6,Math.random()<(s.cav?.7:.3)&&this.puff(s.x+(Math.random()-.5)*.6,s.z+(Math.random()-.5)*.4,s.cav?2:1,this.M.dirt,.9),c!==u&&(c=u),f>=o.length-1?(s.walking=!1,s.mode="idle",n(),!1):!0})}fall(t,e){let i=this.manPos(t,e);this.dead.length>(this.mob?60:140)&&this.dead.shift(),this.dead.push({key:t.key,x:i[0]+(Math.random()-.5)*.3,y:i[1],z:i[2]+(Math.random()-.5)*.24,t0:this.now+e.d*260,dir:(t.lastHit||1)*(e.d<.8?1:-1),flip:i[3],size:t.size*e.k,foot:t.foot,fr:7})}clash(t,e,i,n,s){let o=this.units[t.id],a=this.units[e.id];if(!o||!a)return s();let l=Math.hypot(a.x-o.x,a.z-o.z)||1,c=[(a.x-o.x)/l,(a.z-o.z)/l],h=this.now;o.mode="fight",a.mode=a.s.routed?"flee":"fight",o.dir=c,a.dir=[-c[0],-c[1]],a.lastHit=c[0]>=0?-1:1,o.fT=a.fT=h,o.lead=!0,a.lead=!1;let f=o.cav?.62:.42,u=!1;this.tweens.push(d=>{let p=(d-h)/i,g;p<.12?g=-.06*(p/.12):p<.36?g=ut(-.06,f,st(.12,.36,p)):p<.74?g=f+Math.sin(p*40)*.015:g=f*(1-st(.74,1,p)),o.off=[c[0]*g,c[1]*g];let A=p>.36?(n?.26:.14)*(1-st(.62,1,p))*st(.36,.44,p):0;if(a.off=[c[0]*A,c[1]*A],p>.34&&!u){u=!0;let m=ut(o.x,a.x,.62),E=ut(o.z,a.z,.62);this.puff(m,E,n?16:9,this.M.dirt,1.3),this.ink(m,E,c,n?16:9),this.shake(n?.09:.045,n?220:140),s()}if(u&&p<.74&&Math.random()<.25){let m=ut(o.x,a.x,.6)+(Math.random()-.5)*.5,E=ut(o.z,a.z,.6)+(Math.random()-.5)*.5;Math.random()<.5?this.spark(m,E):this.puff(m,E,1,this.M.dirt,.8)}return p>=1?(o.off=[0,0],a.off=[0,0],o.mode=a.mode="idle",!1):!0})}ram(t,e){let i=this.units[t.id];if(!i)return e();let n=this.now,s=!1;i.mode="fight",i.fT=n,i.dir=[1,0],i.lead=!0,this.tweens.push(o=>{let a=(o-n)/680;return i.off=[a<.25?-.12*a/.25:a<.45?ut(-.12,.3,st(.25,.45,a)):.3*(1-st(.55,1,a)),0],a>.45&&!s&&(s=!0,e()),a>=1?(i.off=[0,0],i.mode="idle",!1):!0})}arrows(t,e,i,n){let s=this.units[t.id],o=this.units[e.id];if(!s||!o)return n();s.mode="shoot",s.fT=this.now;let a=s.men.filter(h=>h.alive),l=this.mob?14:this.C?60:28,c=this.now+(this.C?230:150);for(let h=0;h<l;h++){let f=a[h%a.length],u=this.manPos(s,f),d=o.x+(Math.random()-.5)*.85,p=o.z+(Math.random()-.5)*.7;this.arr.push({hot:this.o.siege&&s.s.side!=="R"&&h%3===0,x0:u[0],y0:u[1]+.42,z0:u[2],x1:d,z1:p,y1:this.ground0(d,p)+.02,h:.7+Math.random()*.5+Math.hypot(d-u[0],p-u[2])*.14,t0:c+Math.random()*(this.C?280:150),T:i,stuck:0})}this.arr.length>420&&this.arr.splice(0,this.arr.length-420),setTimeout(()=>{this.dis||(o.lastHit=o.x>=s.x?-1:1,o.off=[0,0],this.puff(o.x,o.z,5,this.M.dirt,.8),this.o.siege&&s.s.side!=="R"&&this.fireN<7&&this.burn(1),n())},(this.C?390:150)+i+110),setTimeout(()=>{s.mode==="shoot"&&(s.mode="idle")},(this.C?390:150)+i+200)}manPos(t,e){let i=t.fa,n=Math.cos(i),s=-Math.sin(i),o=e.b*n-e.a*s,a=e.b*s+e.a*n,l=t.x+o+t.off[0],c=t.z+a*.92+t.off[1],h=this.ground0(l,c);return this.o.siege&&t.s&&this.o.cells[t.s.x+","+t.s.y]==="W"&&!t.walking&&(h=this.WHv()),[l,h,c,Math.cos(t.fa)<-.08?-1:1]}fxInit(){let t=this.fxN=this.mob?260:900,e=Rs(64,64,c=>{let h=c.createRadialGradient(32,32,2,32,32,31);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.5,"rgba(255,255,255,.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=h,c.fillRect(0,0,64,64)}),i=new ce;this.pp=new Float32Array(t*3),this.pc=new Float32Array(t*4),this.ps=new Float32Array(t),i.setAttribute("position",new ge(this.pp,3)),i.setAttribute("aC",new ge(this.pc,4)),i.setAttribute("aS",new ge(this.ps,1)),this.pg=i,this.uPx={value:800};let n=new se({transparent:!0,depthWrite:!1,uniforms:{map:{value:e},uPx:this.uPx},vertexShader:"attribute vec4 aC; attribute float aS; varying vec4 vC; varying vec2 vS; uniform float uPx; void main(){ vC=aC; vS=vec2(aS,fract(sin(aC.r*91.7+aC.a*0.+float(gl_VertexID)*7.13)*4373.1)); vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=aS*uPx/-mv.z; gl_Position=projectionMatrix*mv; if(aS>.3){ vec4 q=projectionMatrix*vec4(mv.xy,mv.z+min(1.1,aS*1.2),1.); gl_Position.z=q.z/q.w*gl_Position.w; } }",fragmentShader:`uniform sampler2D map; varying vec4 vC; varying vec2 vS; float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y); } float fb(vec2 p){ return n2(p)*.52+n2(p*2.1+3.)*.28+n2(p*4.3+7.)*.20; } void main(){ float a=texture2D(map,gl_PointCoord).r*texture2D(map,gl_PointCoord).a; vec3 k=vC.rgb; float big=smoothstep(.12,.26,vS.x); if(big>0.){ vec2 q=gl_PointCoord*3.2+vS.y*57.; float d=fb(q), e=fb(q+vec2(-.35,-.35)); float r=length(gl_PointCoord-.5)*2.; float s=smoothstep(1.,.25,r+(d-.5)*1.5)*smoothstep(.22,.62,d+.25*(1.-r)); a=mix(a,s*.85*smoothstep(1.,.62,r),big); k*=mix(1.,clamp(.92+(d-e)*2.4+(.5-gl_PointCoord.y)*.35,.55,1.45),big); } gl_FragColor=vec4(k,vC.a*a);
#include <colorspace_fragment>
}`}),s=new jr(i,n);if(s.frustumCulled=!1,s.renderOrder=6,this.S.add(s),this.pt=[],this.pi=0,this.wx.k==="rain"){let c=Rv(this)?350:800,h=new Float32Array(c*6),f=.12;for(let p=0;p<c;p++){let g=Math.random()*19-3.5,A=Math.random()*6,m=Math.random()*12-3;h.set([g,A,m,g+f*.35,A+.34,m],p*6)}let u=new ce;u.setAttribute("position",new ge(h,3));let d=new sr({color:"#dfe6e6",transparent:!0,opacity:.34,depthWrite:!1,fog:!1});this.rain=[0,3,6].map(p=>{let g=new $r(u,d);return g.position.y=p,g.frustumCulled=!1,this.S.add(g),g}).slice(0,2)}for(let c=0;c<t;c++)this.pt.push(null);let o=Gn([{g:new Gt(.2,.009,.009),c:"#3a2f22"},{g:new Gt(.045,.035,.004),c:"#d8cdb4",m:U(-.08,0,0)},{g:new Gt(.045,.004,.035),c:"#d8cdb4",m:U(-.08,0,0)},{g:new Ti(.011,.04,4),c:"#55504a",m:U(.11,0,0,0,0,-Math.PI/2)}]);this.arrM=new _i(o,new ii({vertexColors:!0}),440),this.arrM.count=0,this.arrM.frustumCulled=!1,this.S.add(this.arrM),this.arr=[];let a=this.mob?26:60;this.amb=[];let l={dust:["#d9c49a",.05],leaf:["#7a5f35",.07],mist:["#d3d0b4",1.5],snow:["#ffffff",.06],petal:["#f1c9cf",.06]}[this.M.drift];for(let c=0;c<(this.M.drift==="mist"?a*.5:this.M.drift==="snow"?a*3:a);c++)this.amb.push({x:Math.random()*18-3,y:Math.random()*2.6,z:Math.random()*11-2,c:new K(l[0]),s:l[1]*(.6+Math.random()*.8),v:(.25+Math.random()*.5)*(this.wx.k==="wind"?4.5*this.wx.dir:1),p:Math.random()*6})}emit(t){this.pt[this.pi]=t,this.pi=(this.pi+1)%(this.fxN-this.amb.length-2)}puff(t,e,i,n,s){let o=this.ground0(t,e),a=new K(n);for(let l=0;l<i;l++)this.emit({x:t+(Math.random()-.5)*.5,y:o+.05,z:e+(Math.random()-.5)*.35,vx:(Math.random()-.5)*.5,vy:.15+Math.random()*.35,vz:(Math.random()-.5)*.3,g:0,c:a,s:.18*s,gs:.55*s,a:.42,t0:this.now,T:650+Math.random()*450})}ink(t,e,i,n){let s=this.ground0(t,e)+.28;for(let o=0;o<n;o++){let a=new K(o%3?"#4a1f18":"#8c2f24");this.emit({x:t,y:s+(Math.random()-.5)*.25,z:e,vx:i[0]*(.4+Math.random()*1.4)+(Math.random()-.5)*.7,vy:.4+Math.random()*1.1,vz:i[1]*(.4+Math.random())+(Math.random()-.5)*.7,g:4.2,c:a,s:.05+Math.random()*.05,gs:0,a:.9,t0:this.now,T:480})}}spark(t,e){let i=this.ground0(t,e)+.4;for(let n=0;n<3;n++)this.emit({x:t,y:i,z:e,vx:(Math.random()-.5)*2,vy:Math.random()*1.4,vz:(Math.random()-.5)*2,g:5,c:new K("#ffe2a0"),s:.045,gs:0,a:1,t0:this.now,T:230})}shake(t,e){matchMedia("(prefers-reduced-motion:reduce)").matches||(this.shk=t,this.shT=this.now+e,this.shD=e)}resize(){let t=this.host.clientWidth||10,e=this.host.clientHeight||10;this.w=t,this.hh=e,this.R.setSize(t,e,!1),this.cam.aspect=t/e;let i=Math.tan(Ts.degToRad(17.5)),n=this.mob&&t<e*1.2?7.4:13.7,s=6.6*Math.sin(this.el)+1.7;this.d0=Math.max(n/(2*i*this.cam.aspect),s/(2*i))+.9,this.cam.updateProjectionMatrix(),this.uPx.value=e*this.R.getPixelRatio()/(2*i),this.fxN&&this.flocks&&this.cam.matrixWorld&&this.draw()}focus(t,e){if(!this.mob&&!e&&this.zoom<1.15)return;let[i,n]=_e(t.x,t.y),s=[ee(i+(this.mob?t.side==="R"?-1.1:t.side==="L"?1.1:0:0),2.6,9.2),ee(n*.45+Je*.55,2,4.2)];this._f=s,this.zg||(this.goal=s)}view(t,e,i,n){this.goal=[e,i],this.zg=n,clearTimeout(this._vz),this._vz=setTimeout(()=>{this.zg=null,this.mob?this._f&&(this.goal=this._f):this.goal=this.zoom<1.15?[oi,Je+.15]:null},t)}controls(){let t=this.R.domElement;t.style.touchAction="none";let e=new Map,i=0,n=0,s=!1,o=l=>{let c=t.getBoundingClientRect();return[l.clientX-c.left,l.clientY-c.top]};t.addEventListener("pointerdown",l=>{e.set(l.pointerId,o(l)),e.size===1&&(i=0),s=l.button===2;try{t.setPointerCapture(l.pointerId)}catch{}if(e.size===2){let[c,h]=[...e.values()];n=Math.hypot(c[0]-h[0],c[1]-h[1]),i=99}}),t.addEventListener("pointermove",l=>{let c=o(l),h=e.get(l.pointerId);if(!h){if(l.pointerType==="mouse"){let p=this.pick(...c);p!==this.hk&&(this.hk=p,this.o.onHover(p))}return}let f=c[0]-h[0],u=c[1]-h[1];if(i+=Math.abs(f)+Math.abs(u),e.set(l.pointerId,c),i<8)return;if(e.size===2){let[p,g]=[...e.values()],A=Math.hypot(p[0]-g[0],p[1]-g[1]);n&&(this.zoom=ee(this.zoom*A/n,.54,2.2)),n=A;return}if(this.goal=null,s){this.az=ee(this.az+f*.003,this.az0-.18,this.az0+.18);return}let d=this.d0/this.zoom*Math.tan(Ts.degToRad(17.5))*2/this.hh;this.tgt.x=ee(this.tgt.x-f*d,1,10.5),this.tgt.z=ee(this.tgt.z-u*d/Math.sin(this.el),.4,6)});let a=l=>{let c=e.get(l.pointerId);if(e.delete(l.pointerId),n=0,c&&i<8&&l.type==="pointerup"&&l.button!==2){let h=this.pick(...c);h&&this.o.onPick(...h.split(",").map(Number))}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("pointerleave",l=>{l.pointerType==="mouse"&&!e.size&&(this.hk=null,this.o.onHover(null))}),t.addEventListener("contextmenu",l=>l.preventDefault()),t.addEventListener("wheel",l=>{l.preventDefault(),this.zoom=ee(this.zoom*Math.exp(-l.deltaY*.0011),this.pl?1:.85,this.pl?2.4:1.9)},{passive:!1})}reset(){if(this.az=this.az0,this.mob&&this.w<this.hh*1.2){let t=this.zoom>.7;this.zoom=t?.56:1,this.goal=t?[oi,Je+.15]:null,t||(this.tgt.x=this.o.siege?3.2:3)}else this.zoom=1,this.goal=[oi,Je+.15]}pick(t,e){let i=new N(t/this.w*2-1,-(e/this.hh)*2+1,.5).unproject(this.cam).sub(this.cam.position).normalize(),n=this.cam.position,s=0,o,a;for(let d=0;d<6;d++){let p=(s-n.y)/i.y;o=n.x+i.x*p,a=n.z+i.z*p,s=this.ground0(o,a)}let l=null,c=.62;for(let d=0;d<Id;d++)for(let p=0;p<Zl;p++){let[g,A]=_e(p,d),m=Math.hypot(g-o,A-a);m<c&&(c=m,l=p+","+d)}if(l&&(d=>Object.values(this.units).some(p=>p.s.n>0&&p.s.x+","+p.s.y===d))(l))return l;let f=null,u=1e9;for(let d of Object.values(this.units)){if(d.s.n<=0)continue;let p=this.project(d.x,d.z,0),g=this.project(d.x,d.z,d.cav?.78:.6),A=this.pxHex*.36;t>p[0]-A&&t<p[0]+A&&e<p[1]&&e>g[1]&&-p[1]<u&&(u=-p[1],f=d)}return f&&!(l&&this.o.isOpen(l))?f.s.x+","+f.s.y:l}project(t,e,i){let n=new N(t,this.ground0(t,e)+(i||0),e).project(this.cam);return[(n.x+1)/2*this.w,(1-n.y)/2*this.hh]}cell(t,e,i){return this.project(..._e(t,e),i)}loop(t){this.dis||(this.raf=requestAnimationFrame(this.loop),this.step(t))}step(t){let e=t-this.last;!this.low&&!document.hidden&&(this.lag=(this.lag||16)*.93+Math.min(e,300)*.07,this.lagN=(this.lagN||0)+1,this.lagN>45&&this.lag>48&&(this.low=!0,this.R.setPixelRatio(1),this.resize(),this.sun.shadow.autoUpdate=!1));let i=Math.min(60,e)/1e3;this.last=t,this.now=t,this.env.uTime.value=t/1e3;let n=this.tweens;this.tweens=[];for(let x of n)x(t)&&this.tweens.push(x);this.goal&&(this.tgt.x+=(this.goal[0]-this.tgt.x)*Math.min(1,i*4),this.tgt.z+=(this.goal[1]-this.tgt.z)*Math.min(1,i*4)),this.zg?this.zv=(this.zv||1)+(this.zg-(this.zv||1))*Math.min(1,i*7):this.zv=(this.zv||1)+(1-(this.zv||1))*Math.min(1,i*4);let s=this.pl?this.d0:this.d0/(this.zoom*this.zv),o=0,a=0;if(t<this.shT){let x=(this.shT-t)/this.shD;o=Math.sin(t*.09)*this.shk*x,a=Math.cos(t*.12)*this.shk*x*.7}let l=Math.cos(this.el),c=Math.sin(this.el),h=this.pl?this.pl.x:this.tgt.x+o,f=this.pl?this.pl.z:this.tgt.z;this.pl&&(a=0),this.cam.position.set(h+Math.sin(this.az)*l*s,c*s+a,f+Math.cos(this.az)*l*s),this.cam.lookAt(h,.1+a*.5,f),this.cam.updateMatrixWorld(),this.pl&&this.lens(o);let u=this.cam.matrixWorld.elements;this.env.uR.value.set(u[0],0,u[2]).normalize();let d=new N(u[4],u[5],u[6]);this.env.uU.value.set(0,1,0).lerp(d,.62).normalize(),this.S.fog.near=s+(this.M.fogN-13)*.6+1.5,this.S.fog.far=s+(this.M.fogF-20)*.75+2,this.env.uFr.value.set(this.S.fog.near,this.S.fog.far),this.pxHex=this.uPx.value/this.R.getPixelRatio()/s,this.duelOn&&this.duels(t);for(let x in this.flocks)this.flocks[x].begin();this.duelOn&&this.drawCorp(t);for(let x in this.units){let v=this.units[x];if(v.gone)continue;let M=v.face*Math.PI/3-v.fa;for(;M>Math.PI;)M-=2*Math.PI;for(;M<-Math.PI;)M+=2*Math.PI;v.fa+=M*Math.min(1,i*9);let b=this.flocks[v.key],w=v.s,T=v.cav;for(let C of v.men){if(!C.alive)continue;let R=C.gen&&this.flocks["g"+w.oid]||b;if(R.K&&this.duelOn&&!C.ov){this.dress(v,C,t,R,v.s.acted&&!v.cur?.9:1,v.al??1);continue}let[F,L,H,z]=this.manPos(v,C),O=L,Q=F,et=H,ot=4,Dt=0,J=v.s.acted&&!v.cur?.9:1,dt=t*.001+C.ph,bt=v.size*C.k,Pt=0;if(w.stun&&w.stun>=this.o.round()&&(J=.7),v.mode==="walk")ot=Math.floor(dt*(T?11:8.5))%4,L+=Math.abs(Math.sin(dt*(T?17:13)))*(T?.045:.02),Pt=T?.08:.03,w.routed&&(z=w.side==="L"?-1:1);else if(v.mode==="fight"){let ht=t-v.fT,Lt=C.d*160;v.dir&&(z=v.dir[0]>=-.05?1:-1);let we=Math.sin((t+C.ph*300)*.018);ot=v.lead&&ht<260+Lt?T?Math.floor(dt*11)%4:Math.floor(dt*9)%4:we>-.1?5:T?6:4,F+=(v.dir?v.dir[0]:0)*we*.05,H+=Math.sin(dt*14)*.02}else if(v.mode==="shoot"){let ht=t-v.fT-C.d*70;ot=ht<140?5:ht<330?6:4}else Dt=Math.sin(dt*1.5)*.012,w.defending&&(ot=T||w.type==="spear"?4:5),w.mo<30&&(F+=Math.sin(dt*9)*.012,J*=.93),w.routed&&(ot=Math.floor(dt*3)%4,J*=.85),T&&Math.sin(dt*.7)>.985&&(ot=6),v.cur&&w.mo>=80&&!T&&Math.sin(dt*3)>.6&&(L+=.02);if(C.ov){let ht=C.ov;(ht.v&&this.flocks["v"+w.oid]||R).add(F,L+(ht.v?.02:-bt*.0746),H,ht.fr,ht.fl,ht.v?.602:bt,.98,(ht.rot||0)*ht.fl,1,ht.ln||0,ht.fb,ht.fl,ht.w||0);continue}R.K&&(L=O+.03,H=et,ot=this.kfr(v,C,t,Q,et,R.K),Dt+=(C.d-.5)*.1,ot<116&&(Pt=Math.min(Pt,.03))),R.add(F,L-v.foot,H,ot,z,bt,J*(.93+C.k*.07),Dt*z,v.al??1,Pt)}if(v.men.some(C=>C.alive)){let C=v.men.find(z=>z.alive),R=Math.cos(v.fa)<-.08?1:-1,F=v.x+R*.3+v.off[0],L=v.z-.2+v.off[1],H=this.o.cells[w.x+","+w.y]==="W"&&!v.walking&&this.o.siege?this.WHv():this.ground0(F,L);{let z=v.x+v.off[0],O=v.z+v.off[1],et=this.o.cells[w.x+","+w.y]==="W"&&!v.walking&&this.o.siege?this.WHv():Math.max(this.ground0(z,O),this.ground0(z-.3,O),this.ground0(z+.3,O),this.ground0(z,O-.3));v.base.position.set(z,et+.03,O),v.base.visible&&(v.base.material.opacity=v.cur?.55:this.duelOn?.1:.3)}v.flag.position.set(F,H-(w.routed?.25:0),L),v.flag.rotation.z=w.routed?.45:Math.sin(t*.0016+v.x)*.02,v.flag.cloth.rotation.y=this.wx.k==="wind"&&this.wx.dir<0?Math.PI+.25:-.25}}{let x=0;for(let v in this.units){let M=this.units[v];x<10&&this.uPos.value[x++].set(M.gone?99:M.x,M.gone?99:M.z)}for(;x<10;)this.uPos.value[x++].set(99,99)}this.dead=this.dead.filter(x=>t-x.t0<1700);for(let x of this.dead){let v=ee((t-x.t0)/380,0,1);if(t<x.t0){this.flocks[x.key].add(x.x,x.y-x.foot,x.z,x.fr,x.flip,x.size,.95,0,1,0);continue}let M=t-x.t0,b=v*v,w=1-st(800,1650,M);this.flocks[x.key].add(x.x+x.dir*b*.06,x.y-x.foot*(1-b)+.02,x.z,x.fr,x.flip,x.size*(1-.12*b),ut(.95,.8,Math.min(1,M/1500)),-x.dir*b*1.5,w,0)}for(let x in this.flocks)this.flocks[x].end();let p=new $t,g=new N,A=new je,m=new N(1,0,0),E=this.o.crew?(this.arrM.material.emissive.set("#4a3c26"),new N(1,.6,.6)):new N(1.25,1.25,1.25),_=new N,y=this.fl;y.begin();{let x=this.env.uTime.value,v=this.fire.fire.geometry.attributes.iP.array,M=this.fire.fire.geometry.attributes.iT.array;for(let b=0;b<this.fire.n;b++){let w=v[b*4],T=v[b*4+1],I=v[b*4+2],C=v[b*4+3],R=st(0,2.6,x-M[b]);R<=0||(C<.25?y.add(w,T,I,C*1.35,0,1,0,C*1.5,2,b*1.7,1):(y.add(w,T-.02,I,C*1.75*(.45+.55*R),.1,1,0,C*1.55*R,0,b*1.7,1),y.add(w+.05,T-.06,I+.06,C*2*(.35+.65*R),.06,1,0,C*.62*R,1,b*2.3+4,1)))}this.tf=this.tf.filter(b=>t<b.t0+b.T);for(let b of this.tf){let w=t-b.t0;if(w<0)continue;let T=st(0,b.in||260,w)*(1-st(b.T-900,b.T,w));y.add(b.x,b.y,b.z,b.w*(.4+.6*st(0,b.in||260,w)),.05,1,0,b.h*(.25+.75*T),b.row,b.sd,Math.min(1,T*1.6))}}let S=0;this.arr=this.arr.filter(x=>!(x.stuck&&t-x.stuck>(this.o.crew?(x.rk=x.rk??Math.random())<.4?4500:300:9e3)));for(let x of this.arr){let v=ee((t-x.t0)/x.T,0,1);if(t<x.t0)continue;let M=I=>[ut(x.x0,x.x1,I),ut(x.y0,x.y1,I)+x.h*4*I*(1-I),ut(x.z0,x.z1,I)],b=M(v),w=M(Math.max(0,Math.min(v,.985)-.015)),T=M(Math.min(v,.985));_.set(T[0]-w[0],T[1]-w[1],T[2]-w[2]).normalize(),A.setFromUnitVectors(m,_),v>=1&&!x.stuck&&(x.stuck=t),g.set(b[0]-_.x*.06*(v>=1?1:0),b[1]-_.y*.06*(v>=1?1:0),b[2]),p.compose(g,A,E),S<440&&this.arrM.setMatrixAt(S++,p),x.hot&&(x.sd=x.sd||Math.random()*9,x.stuck?t-x.stuck<2600&&b[1]>(this.o.crew?.45:0)&&y.add(b[0],b[1]+.02,b[2],.15,0,1,0,.19,2,x.sd,st(0,250,t-x.stuck)*(1-st(1700,2600,t-x.stuck))):(y.add(b[0]+_.x*.12,b[1]+_.y*.12,b[2]+_.z*.12,.125,_.x,_.y,_.z,.42,3,x.sd,1,!0),Math.random()<.1&&this.emit({x:b[0],y:b[1],z:b[2],vx:_.x*.2,vy:.12,vz:_.z*.2,g:.4,c:new K("#ff9a3c"),s:.024,gs:-.01,a:1,t0:this.now,T:420})))}y.end(),this.arrM.count=S,this.arrM.instanceMatrix.needsUpdate=!0;for(let x=0;x<this.fxN;x++){this.ps[x]=0;let v=this.pt[x];if(!v)continue;let M=(t-v.t0)/v.T;if(M>=1){this.pt[x]=null;continue}let b=(t-v.t0)/1e3;this.pp[x*3]=v.x+v.vx*b,this.pp[x*3+1]=Math.max(-.1,v.y+v.vy*b-.5*v.g*b*b),this.pp[x*3+2]=v.z+v.vz*b,this.pc.set([v.c.r,v.c.g,v.c.b,v.a*(1-M)],x*4),this.ps[x]=v.s+v.gs*M}if(this.amb.forEach((x,v)=>{let M=this.fxN-1-v;if(M<0)return;let b=t/1e3,w=this.M.drift==="mist",T=this.M.drift==="snow",I=((x.x+b*x.v*(w?.25:T?.6:1)+3)%18+18)%18-3,C=T?((x.y-b*.5)%2.6+2.6)%2.6:w?.18+x.y*.08:.2+x.y*.55+Math.sin(b*1.3+x.p)*.2;this.pp[M*3]=I,this.pp[M*3+1]=C,this.pp[M*3+2]=x.z+Math.sin(b*.7+x.p)*.3,this.pc.set([x.c.r,x.c.g,x.c.b,w?.13:T?.85:.55],M*4),this.ps[M]=x.s}),this.pg.attributes.position.needsUpdate=this.pg.attributes.aC.needsUpdate=this.pg.attributes.aS.needsUpdate=!0,this.glow&&(this.glow.intensity=this.glowK*(9+Math.sin(t*.013)*1.6+Math.sin(t*.031)*1.2)),this.fireN&&Math.random()<.5){let x=this.fireSpots[Math.random()*this.fireN|0];this.emit({x:x[0]+(Math.random()-.5)*x[3]*.6,y:x[1]+x[3]*.5,z:x[2],vx:.15+Math.random()*.3,vy:.7+Math.random()*.7,vz:(Math.random()-.5)*.2,g:0,c:new K("#ffae4a"),s:.018+Math.random()*.02,gs:0,a:1,t0:this.now,T:900+Math.random()*700})}this.rain&&this.rain.forEach((x,v)=>{x.position.y=((v*6-t*.011)%12+12)%12-6}),this.o.onFrame&&this.o.onFrame(this),this.draw()}draw(){this.R.render(this.S,this.cam)}dusk(){let t=this.now,e=this.sun.intensity,i=new K("#b0663c"),n=this.sun.color.clone(),s=this.S.fog.color.clone(),o=new K("#8a5a48");this.tweens.push(a=>{let l=ee((a-t)/1400,0,1);return this.sun.color.copy(n).lerp(i,l),this.sun.intensity=e*(1-.45*l),this.S.fog.color.copy(s).lerp(o,l*.7),this.env.uFog.value.copy(this.S.fog.color),this.env.uTint.value.set(...this.M.tint).multiply(new N(1-.1*l,1-.32*l,1-.38*l)),l<1})}dispose(){this.dis=!0,cancelAnimationFrame(this.raf),this.ro.disconnect(),this.S.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material;e.map&&!Object.values(_r).includes(e.map)&&e.map.dispose(),e.dispose()}});for(let t in _r)_r[t].dispose();this.R.dispose(),this.R.forceContextLoss(),this.R.domElement.remove()}},jt=(r,t)=>{let e=new K(r);return[e.r,e.g,e.b,t]};Vn.HL={_:[jt("#494330",0),jt("#494330",.1)],move:[jt("#6f9a56",.2),jt("#e6edc4",.17)],path:[jt("#d0af4f",.4),jt("#ffe9a8",.95)],attack:[jt("#b0392c",.3),jt("#e0503c",.95)],current:[jt("#e2bd5e",.28),jt("#ffd873",1)],flank:[jt("#d9a83a",.42),jt("#ffd873",1)],rear:[jt("#b0392c",.5),jt("#ff7a5e",1)],facing:[jt("#e2bd5e",.36),jt("#ffe9a8",1)],threat:[jt("#a8382c",.22),jt("#b8483a",.2)],hill:[jt("#c6a559",0),jt("#c6a559",.55)],deploy:[jt("#6f9a56",.17),jt("#e6edc4",.38)]};window.Board3D=Vn;var Bd=.9,Jt=Math.sin(Bd),jl=Math.cos(Bd),tc={".":[.05,.05,"#b3ab6c"],s:[.05,.07,"#98a65f"],d:[.07,.12,"#d6b47a"],f:[.07,.08,"#6f7d47"],j:[.06,.07,"#55703f"],h:[.17,.26,"#a39a62"],m:[.62,.75,"#8b806a"],S:[.8,.85,"#a5a49e"],w:[-.005,.05,"#7d8355"],p:[.03,.01,"#a9b35c"],g:[.24,.36,"#94866a"],x:[.12,.1,"#a89670"],",":[.05,.05,"#aeaa6a"],C:[.04,0,"#b8a878"],b:[.03,.02,"#b0a468"],r:[.04,.04,"#97a35f"],R:[.03,.04,"#98a262"],"~":[-.42,.05,"#a89a6c"]},Kh=class{constructor(t,e){this.o=e,this.mob=e.mobile,this.U=e.SZ*Math.sqrt(3),this.sea=e.season,this.wx={k:"clear",dir:1};let i=this.R=new vr({antialias:!0,alpha:!1});i.setPixelRatio(Math.min(devicePixelRatio||1,this.mob?1.5:1.75)),i.shadowMap.enabled=!0,i.shadowMap.type=en,i.toneMapping=Ci,t.prepend(i.domElement),i.domElement.id="map3",this.host=t,this.S=new Hn,this.S.background=new K("#7f9a98"),this.cam=new Nn(-5,5,5,-5,-60,120),this.env={uTime:{value:0}},this.uIce={value:0},this.hemi=new ws("#f1eee2","#8a7a5a",2.1);let n=this.sd=new N(-.62,.66,-.42).normalize(),s=this.sun=new Es("#ffe9c4",2.9);s.castShadow=!0,s.shadow.mapSize.set(this.mob?1024:2048,this.mob?1024:2048),s.shadow.bias=-.0012,s.shadow.normalBias=.03,this.S.add(this.hemi,s,s.target);let o=this.T=e.tiles.map((a,l)=>({i:l,t:a.castle?"C":a.t,x:a.x/this.U,z:a.y/this.U,c:l%e.W,r:Math.floor(l/e.W)}));this.dy=e.SZ*1.5/this.U,this.z0=o[0].z,this.x0=o[0].x,this.links(),this.build(),this.view=[0,0,0,0],this.dirty=!0,this.last=0,this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}at(t,e){let{W:i,H:n}=this.o;return t<0||e<0||t>=i||e>=n?null:this.T[e*i+t]}nb(t){return(t.r&1?[[1,0],[1,-1],[0,-1],[-1,0],[0,1],[1,1]]:[[1,0],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1]]).map(([i,n])=>this.at(t.c+i,t.r+n)).filter(Boolean)}links(){this.seg={};let t=o=>"rRb".includes(o.t),e=o=>o.t==="~",i=new Map,n=this.T.filter(o=>t(o)&&this.nb(o).some(e));for(n.forEach(o=>i.set(o.i,1));n.length;){let o=[];for(let a of n)for(let l of this.nb(a))t(l)&&!i.has(l.i)&&(i.set(l.i,i.get(a.i)+1),o.push(l));n=o}let s=(o,a)=>e(a)||(i.get(a.i)??99)<(i.get(o.i)??99)?1:-1;for(let o of this.T){if(!t(o))continue;let a=this.nb(o),l=a.filter(t),c=l.slice();if(l.length<2){let d=a.filter(e);d.length&&c.push(d[0])}let h=o.t==="R"||o.t==="b"&&a.some(d=>d.t==="R"),f=h?.2:.11,u=[];for(let d of c){let p=d.t==="R"||d.t==="~"||d.t==="b"&&h;u.push([o.x,o.z,(o.x+d.x)/2,(o.z+d.z)/2,f,p?.2:.11,s(o,d)]),e(d)&&u.push([(o.x+d.x)/2,(o.z+d.z)/2,d.x,d.z,.2,.3,1])}c.length||u.push([o.x-.2,o.z,o.x+.2,o.z,f,f,1]),this.seg[o.i]=u}}near(t,e){let i=Math.round((e-this.z0)/this.dy),n=[];for(let s=i-1;s<=i+1;s++){let o=Math.round(t-this.x0-.5*((s%2+2)%2));for(let a=o-1;a<=o+1;a++){let l=this.at(ee(a,0,this.o.W-1),ee(s,0,this.o.H-1));if(!l)continue;let c=this.x0+a+.5*((s%2+2)%2),h=this.z0+s*this.dy,f=(t-c)**2+(e-h)**2;f<1.4&&n.push([l,f])}}return n}sample(t,e){let i=t+(Ye(t*1.4+3,e*1.4)-.5)*.5+(Ye(t*4.1,e*4.1+2)-.5)*.16,n=e+(Ye(t*1.4,e*1.4+9)-.5)*.46+(Ye(t*4.1+7,e*4.1)-.5)*.16,s=this.near(i,n),o=0,a=0,l=0,c=null,h=0,f={};for(let[S,x]of s){let v=Math.exp(-x*7.5);l+=v;let M=tc[S.t]||tc["."];o+=M[0]*v,a+=M[1]*v,f[S.t]=(f[S.t]||0)+v,v>h&&(h=v,c=S)}if(!l)return{h:-.42,mix:{"~":1},best:null,river:9};o/=l,a/=l;for(let S in f)f[S]/=l;let u=ci(t*2.3+5,e*2.3+1,4),d=1-Math.abs(ci(t*1.5+11,e*1.5+4,4)*2-1),p=o+(a>.3?(d*d-.42)*a*1.25+(u-.5)*a*.5:(u-.47)*a*1.3),g=1-(f["~"]||0);g<.98&&(p=ut(-.42,Math.max(p,.02),st(.34,.62,g+(u-.5)*.16)));let A=9,m=0,E=0,_=new Set;for(let[S]of s){if(_.has(S.i))continue;_.add(S.i);let x=this.seg[S.i];if(x)for(let[v,M,b,w,T,I,C]of x){let R=b-v,F=w-M,L=ee(((i-v)*R+(n-M)*F)/(R*R+F*F||1),0,1),H=Math.hypot(i-v-R*L,n-M-F*L)-ut(T,I,L)*(.85+u*.35);H<A&&(A=H);let z=Math.hypot(R,F)||1,O=Math.exp(-Math.max(0,H+.2)*9)*(C||1)/z;m+=R*O,E+=F*O}}A<.16&&(p=ut(-.13,p,st(-.05,.16,A)));for(let[S,x]of s)if(S.t==="C"&&x<.3){let v=(t-S.x)**2+(e-S.z)**2;p=ut(.05,p,st(.1,.3,v))}let y=Math.hypot(m,E)||1;return{h:p,mix:f,best:c,river:A,n:u,rd:d,fx:m/Math.max(y,.25),fz:E/Math.max(y,.25)}}build(){let{W:t,H:e}=this.o,i=2.2,n=this.x0-1.2-i,s=this.x0+t+.7+i,o=this.z0-1.2-i,a=this.z0+(e-1)*this.dy+1.2+i,l=this.mob?5.6:9.5,c=Math.round((s-n)*l),h=Math.round((a-o)*l);this.nx=c,this.nz=h,this.gb=[n,s,o,a];let f=new Float32Array((c+1)*(h+1)*3),u=[];this.info=[];let d=0;for(let m=0;m<=h;m++)for(let E=0;E<=c;E++){let _=ut(n,s,E/c),y=ut(o,a,m/h),S=this.sample(_,y);this.info.push(S),f[d++]=_,f[d++]=S.h,f[d++]=y/Jt}for(let m=0;m<h;m++)for(let E=0;E<c;E++){let _=m*(c+1)+E,y=_+1,S=_+c+1,x=S+1;u.push(_,S,y,y,S,x)}let p=this.g=new ce;p.setAttribute("position",new ge(f,3)),p.setIndex(u),p.computeVertexNormals(),p.setAttribute("color",new ge(new Float32Array(f.length),3));let g=new Float32Array(f.length/3*2);for(let m=0;m<g.length/2;m++)g[m*2]=f[m*3]*.55,g[m*2+1]=f[m*3+2]*.55;p.setAttribute("uv",new ge(g,2));let A=new kt(p,Yl(2.1,.5));A.receiveShadow=A.castShadow=!0,A.frustumCulled=!1,this.S.add(A),this.water(n,s,o,a,c,h),this.castles(),this.paint(),this.trees(),this.life()}water(t,e,i,n,s,o){let a=s+1,l=o+1,c=new Uint16Array(a*l*4),h=vo.toHalfFloat;this.info.forEach((g,A)=>{c[A*4]=h(-.045-g.h),c[A*4+1]=h(Math.min(g.river,3)),c[A*4+2]=h(g.fx||0),c[A*4+3]=h(g.fz||0)});let f=new Li(c,a,l,ni,qe);f.magFilter=f.minFilter=We,f.needsUpdate=!0;let u=new Ie(e-t+30,(n-i)/Jt+30,1,1);u.rotateX(-Math.PI/2),u.translate((t+e)/2,-.045,(i+n)/2/Jt);let d=new se({transparent:!0,uniforms:{uTime:this.env.uTime,uIce:this.uIce,uT:{value:f},uB:{value:new me(t,i,e-t,n-i)},uSun:{value:this.sd}},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uTime; uniform float uIce; uniform sampler2D uT; uniform vec4 uB; uniform vec3 uSun; varying vec2 vP; ${Wi}
   void main(){ vec2 uv=vec2((vP.x-uB.x)/uB.z,(vP.y*${Jt.toFixed(5)}-uB.y)/uB.w); vec4 q=texture2D(uT,clamp(uv,0.,1.)); float dep=max(q.r,0.); float rv=1.-smoothstep(.02,.30,q.g); if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))){ dep=.37; rv=0.; } if(q.r<-.004&&dep<=0.) discard; vec2 f=q.ba; f*=min(1.,1./max(length(f),.001));
    float t=uTime; vec2 g1=flow(vP*7.,f*1.9,t*.42)*.75+flow(vP*15.,f*3.2,t*.6)*.45; vec2 g2=gr(vP*vec2(1.7,2.6)+vec2(t*.10,t*.16))*.8+gr(vP*vec2(4.6,6.)-vec2(t*.16,-t*.12))*.5+gr(vP*13.+vec2(-t*.3,t*.2))*.25; vec2 g=mix(g2,g1,rv)*(1.-uIce*rv); vec3 N=normalize(vec3(-g.x*.34,1.,-g.y*.34)); vec3 V=vec3(0.,${Jt.toFixed(4)},${jl.toFixed(4)});
    float d1=1.-exp(-dep*30.), d2=smoothstep(.04,.37,dep); vec3 c=mix(vec3(.19,.27,.19),vec3(.045,.145,.135),d1); c=mix(c,vec3(.022,.095,.135),d2); c+=.028*(wv(vP*.55)-.5)*vec3(.6,1.,1.1);
    vec3 R=reflect(-V,N); float fr=.10+.9*pow(1.-max(dot(N,V),0.),2.6); vec3 sky=mix(vec3(.62,.70,.72),vec3(.20,.36,.47),smoothstep(.35,1.,R.y)); c=mix(c,sky,clamp(fr*.85,0.,.62)); float sp=pow(max(dot(normalize(vec3(-.35,.9,.25)*1.+V),N),0.),180.); c+=vec3(1.,.93,.78)*sp*.30;
    float edge=1.-smoothstep(.0,.03,dep); float nz=wv(vP*9.-f*t*1.4+vec2(0.,t*.12)); float foam=edge*smoothstep(.50,.66,nz+.10*sin(dep*260.-t*1.6))*mix(.75,.42,rv); foam+=rv*smoothstep(.66,.80,wv((vP-f*t*.22)*vec2(13.)))*.22*d1; c=mix(c,vec3(.80,.86,.84),clamp(foam,0.,.8));
    float ic=uIce*rv; float ck=smoothstep(.03,.0,abs(n(vP*5.)-.5))+.5*smoothstep(.02,.0,abs(n(vP*11.)-.5)); c=mix(c,mix(vec3(.38,.52,.60)+.10*wv(vP*2.2),vec3(.88,.95,.98),clamp(ck,0.,1.)*.7),ic); gl_FragColor=vec4(c,mix(clamp(d1*1.05+.30+foam,0.,1.),1.,max(d2,ic)));
   #include <colorspace_fragment>
   }`}),p=new kt(u,d);p.frustumCulled=!1,p.renderOrder=1,this.S.add(p)}paint(){let t=this.g.attributes.color.array,e=this.g.attributes.position.array,i=this.g.attributes.normal.array,n=this.sea,s={};for(let p in tc)s[p]=new K(tc[p][2]);let o=(p,g,A)=>s[p].lerp(new K(g),A),a=[".",",","s","h","f","j","r","R","b","p","w"];if(n==="\uBD04")for(let p of a)o(p,"#8fa75c",.38);if(n==="\uC5EC\uB984")for(let p of a)o(p,"#6f8a42",.4);if(n==="\uAC00\uC744"){for(let p of[".","s","h","r","R","b"])o(p,"#c29a4a",.5);o("p","#d9b03f",.75),o("f","#a8743a",.45)}if(n==="\uACA8\uC6B8")for(let p of a)o(p,"#a59c80",.5);let l=new K("#eef1f2"),c=new K("#6f6658"),h=new K("#d8c593"),f=new K("#7c7350"),u=new K,d=new K;for(let p=0;p<this.info.length;p++){let g=this.info[p];u.setRGB(0,0,0);for(let b in g.mix)d.copy(s[b]||s["."]),u.r+=d.r*g.mix[b],u.g+=d.g*g.mix[b],u.b+=d.b*g.mix[b];let A=e[p*3],m=g.h,E=e[p*3+2]*Jt,_=i[p*3+1],y=g.n??.5,S=1-_,x=(g.mix.m||0)+(g.mix.S||0)+(g.mix.g||0);if(u.lerp(c,ee(st(.1,.42,S)*(.35+x),0,.85)),g.mix["~"]>.02&&u.lerp(h,(1-st(.012,.05,m))*.85),g.river<.24&&u.lerp(f,(1-st(.04,.24,g.river))*.62),m<.022&&m>-.2&&u.multiplyScalar(ut(.62,1,st(-.05,.022,m))),g.mix.p>.4){let b=Math.min(Math.abs((A*5.2%1+1)%1-.5),Math.abs((E*6.4%1+1)%1-.5));u.multiplyScalar(b<.07?.66:1.04)}g.mix.w>.4&&u.lerp(d.set("#4f6350"),st(.52,.62,y)*.6);let v=(g.mix.S||0)*st(.45,.95,m+(y-.5)*.5)*1.1+(g.mix.m||0)*st(.85,1.15,m)*.6;if(n==="\uACA8\uC6B8"&&m>-.01){let b=(g.mix.j||0)+(g.mix.d||0)*.6;v=Math.max(v,(.84-b*.62)*st(.18,.5,y+.12)*ee(1.25-S*1.6,0,1))}n==="\uBD04"&&(v*=.85),n==="\uC5EC\uB984"&&(v*=.7),u.lerp(l,ee(v,0,.95));let M=.74+y*.34;t[p*3]=u.r*M,t[p*3+1]=u.g*M,t[p*3+2]=u.b*M}this.g.attributes.color.needsUpdate=!0,this.uIce.value=n==="\uACA8\uC6B8"?1:0}trees(){this.tm&&this.tm.forEach(g=>{this.S.remove(g),g.dispose&&g.dispose()}),this.tm=[];let t=He(21),e=[[],[],[]],i={f:this.mob?7:11,j:this.mob?8:13,h:2.6,s:1.1,".":1.5,m:2.4,x:3,r:1.8,R:1.8,b:1.5,",":.5,p:.35,w:1.6,g:1.2};for(let g of this.T){let A=this.imp&&this.imp[g.i],m=(i[g.t]||0)*(A&&(A.imp||A.b)?A.imp==="farm"||A.b?0:.3:1);m=Math.floor(m)+(t()<m%1?1:0);for(let E=0,_=0;E<m&&_<40;_++){let y=t()*6.28,S=Math.sqrt(t())*(g.t==="f"||g.t==="j"?.52:.5),x=g.x+Math.cos(y)*S,v=g.z+Math.sin(y)*S*.9,M=this.sample(x,v);if(M.h<0||M.river<.05||M.h>.62||M.mix.C>.25){E+=.34;continue}let b=g.t==="j"?2:g.t==="m"||g.t==="x"||t()<(g.t==="f"?.62:.4)?0:1;e[b].push([x,M.h,v/Jt,(b===0?.36:.33)*(.75+t()*.5)]),E++}}let n=this.sea,s=n==="\uACA8\uC6B8",o=[],a=s?"winter":n==="\uBD04"?"spring":n==="\uAC00\uC744"?"autumn":"green";e.forEach((g,A)=>g.forEach(([m,E,_,y])=>o.push([m,E-.006,_,A===0?s&&t()<.6?"pineS":"pine":A===2||n==="\uBD04"&&t()<.45?"green":a,t()*3|0,y*(A===0?.205:.2),(A===2?.82:s?.78:1.04)*(.84+t()*.3),t()<.5]))),this.uRt||(this.uRt={value:new N(1,0,0)});let l=ki("art/n_trees.webp");(l.cbs=l.cbs||[]).push(()=>this.dirty=!0);let c=bn(o,{map:l,el:Math.PI/2-Math.atan2(jl,Jt)*1,uRt:this.uRt,uTime:this.env.uTime,sun:this.sd,sway:.01});c.dispose=()=>{c.geometry.dispose(),c.material.dispose()},this.S.add(c),this.tm.push(c);let h=[],f={r:5,R:5,b:3,w:9,".":2.2,s:3.2,h:2,f:2,j:3,p:.6,",":1.4},u=this.mob?.5:1;for(let g of this.T){let A=(f[g.t]||0)*u;for(let m=0;m<A;m++){let E=t()*6.28,_=Math.sqrt(t())*.52,y=g.x+Math.cos(E)*_,S=g.z+Math.sin(E)*_*.9,x=this.sample(y,S);if(x.h<-.02||x.river<0||x.h>.5||x.mix.C>.3)continue;let v=x.river<.12||g.t==="w";h.push([y,x.h-.004,S/Jt,"grass",v?3:t()<.5?0:1,v?.13+t()*.06:.12+t()*.05,.55+t()*.28,t()<.5])}}let d={\uBD04:[.8,1,.52],\uC5EC\uB984:[.66,.86,.4],\uAC00\uC744:[1.05,.82,.42],\uACA8\uC6B8:[1.1,1.06,.95]}[n]||[1,1,1],p=bn(h,{map:ki("art/n_grassclump.webp"),el:Math.PI/2-Math.atan2(jl,Jt)*1,uRt:this.uRt,uTime:this.env.uTime,uTint:{value:new N(...d)},sway:.1});this.S.add(p),this.tm.push(p)}castles(){let t=Object.create(Vn.prototype),e=[],i=(o,a,l)=>e.push({g:o,c:a,m:l}),n={n:["#b3a68d","#4d4640"],c:["#cfc4a8","#4f5a50"],w:["#a39b8b","#41474e"],s:["#c0a884","#5f4334"],cap:["#cdbb95","#7d5f2a"]};for(let o of this.o.castles){let a=o.x/this.U,l=o.y/this.U/Jt-.04,c=.05,[h,f]=n[o.cap?"cap":o.style]||n.c,u=o.cap?1.22:1,d=.42*u,p=.1*u;i(new Gt(2*d,.02,2*d),"#b5a27a",U(a,c,l));for(let[A,m,E,_]of[[0,-d,2*d,.06],[0,d,2*d,.06],[-d,0,.06,2*d],[d,0,.06,2*d]])i(new Gt(E,p,_),h,U(a+A,c+p/2,l+m));for(let A of[-1,1])for(let m of[-1,1])i(new Gt(.1*u,p*1.45,.1*u),h,U(a+A*d,c+p*.75,l+m*d)),i(t.roof(.17*u,.17*u,.08*u,f).g,f,U(a+A*d,c+p*1.45,l+m*d));i(new Gt(.24*u,p*1.7,.12*u),h,U(a,c+p*.85,l+d)),i(new Gt(.09*u,p*.9,.13*u),"#3a2a20",U(a,c+p*.45,l+d+.002)),i(t.roof(.36*u,.24*u,.12*u,f).g,f,U(a,c+p*1.7,l+d));let g=c;for(let[A,m]of[[.3,.13],[.21,.1],...o.cap?[[.14,.1]]:[]])i(new Gt(A*u,m*u,A*.8*u),"#9b4a35",U(a,g+m*u/2,l-.06*u)),g+=m*u,i(t.roof((A+.13)*u,(A*.8+.13)*u,.085*u,f).g,f,U(a,g,l-.06*u)),g+=.045*u;for(let[A,m]of[[-.27,.2],[.27,.2],[-.28,-.02],[.28,-.02],[-.27,-.26],[.27,-.26],[-.13,.25],[.13,.25]])i(new Gt(.09*u,.06*u,.08*u),"#b59f7a",U(a+A*u,c+.04*u,l+m*u)),i(t.roof(.135*u,.125*u,.055*u,f).g,f,U(a+A*u,c+.065*u,l+m*u))}for(let o of this.T)if(o.t==="b"){let a=0,l=0;for(let[M,b,w,T]of this.seg[o.i]||[]){let I=Math.atan2(T-b,w-M)*2;a+=Math.cos(I),l+=Math.sin(I)}let c=Math.atan2(l,a)/2,h=c+Math.PI/2,f=Math.cos(h),u=Math.sin(h),d=o.x,p=o.z,g=M=>{let b=.14;for(;b<.95;){let w=this.sample(d+f*M*b,p+u*M*b);if(w.h>.028&&w.river>.05)break;b+=.03}return Math.min(.95,b)+.1},A=g(1),m=g(-1),E=m+A,_=12,y=Math.atan2(-u/Jt,f),S=Math.hypot(f,u/Jt),x=M=>{let b=ut(-m,A,M);return[d+f*b,.045+.13*Math.sin(Math.PI*M),(p+u*b)/Jt]},v=[-(u/Jt)/S,f/S];for(let M=0;M<_;M++){let b=x(M/_),w=x((M+1)/_),T=Math.hypot(w[0]-b[0],w[2]-b[2]),I=Math.atan2(w[1]-b[1],T),C=new $t().multiplyMatrices(U((b[0]+w[0])/2,(b[1]+w[1])/2,(b[2]+w[2])/2,0,y,0),U(0,0,0,0,0,I));i(new Gt(T*1.06,.03,.26),M%2?"#b98d58":"#a87c49",C);for(let R of[-1,1])i(new Gt(T*1.06,.02,.02),"#8e2f24",new $t().multiplyMatrices(C,U(0,.085,R*.13))),i(new Gt(.022,.1,.022),"#7a271e",new $t().multiplyMatrices(C,U(0,.045,R*.13)))}for(let M of[.3,.7]){let b=x(M);for(let w of[-1,1])i(new Le(.02,.024,.34,6),"#5d4128",U(b[0]+v[0]*w*.1,b[1]-.17,b[2]+v[1]*w*.1))}for(let M of[0,1]){let b=x(M);i(new Gt(.11,.1,.32),"#bdb29a",U(b[0],b[1]-.03,b[2],0,y,0));for(let w of[-1,1])i(new Gt(.05,.2,.05),"#cfc5ac",U(b[0]+v[0]*w*.155,b[1]+.05,b[2]+v[1]*w*.155))}}let s=new kt(Gn(e),new ii({vertexColors:!0,side:Ee}));s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,this.S.add(s)}life(){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,31);i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64);let n=new vn(t);this.smoke=[];let s=this.mob?3:5;for(let A of this.o.castles)for(let m=0;m<s;m++)this.smoke.push([A.x/this.U+(m%2?.12:-.1),A.y/this.U/Jt-.1,m/s+Math.random()*.1]);let o=new Ie(1,1),a=new ui({map:n,transparent:!0,depthWrite:!1,color:"#e9e4d8",opacity:.42});this.sm=new _i(o,a,this.smoke.length),this.sm.frustumCulled=!1,this.sm.renderOrder=5,this.S.add(this.sm);let l=Gn([{g:new Gt(.2,.035,.07),c:"#5b3f28"},{g:new Gt(.05,.05,.075),c:"#5b3f28",m:U(.1,.02,0,0,0,.4)},{g:new Ie(.13,.17),c:"#efe6cf",m:U(-.005,.13,0,0,.25,0)}]);this.bm=new _i(l,new ii({vertexColors:!0,side:Ee}),14),this.bm.frustumCulled=!1,this.bm.castShadow=!0,this.S.add(this.bm),this.boats=[];let c=this.T.filter(A=>A.t==="R"),h=A=>this.nb(A).filter(m=>m.t==="R");c.forEach((A,m)=>{m%4===0&&this.boats.length<6&&h(A).length&&h(h(A)[0]).length>1&&this.boats.push({a:A,b:h(A)[0],q:0,p:null,v:.09+Math.random()*.05})}),this.way=h;let f=this.T.filter(A=>A.t==="~"&&this.nb(A).length===6&&this.nb(A).every(m=>m.t==="~"));for(let A=0;A<8&&f.length;A++){let m=f[(A*17+5)%f.length];this.boats.push({s:[m.x,m.z],ph:Math.random()*6,R:.8+Math.random()*.6})}let u=new se({transparent:!0,depthWrite:!1,uniforms:{uTime:this.env.uTime},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uTime; varying vec2 vP; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ vec2 p=vP*.16+vec2(uTime*.02,uTime*.008); float a=n(p)*.6+n(p*2.3)*.3+n(p*5.)*.1; gl_FragColor=vec4(.05,.06,.07,smoothstep(.55,.75,a)*.17); }"}),d=new Ie(120,110);d.rotateX(-Math.PI/2),d.translate(24,1.6,22);let p=new kt(d,u);p.renderOrder=6,p.material.depthTest=!1,this.S.add(p);let g=new ce;g.setAttribute("position",new Bt([0,0,0,-.09,.03,-.05,-.03,0,.02,0,0,0,.03,0,.02,.09,.03,-.05],3)),this.bd=new _i(g,new ui({color:"#2b2a26",side:Ee}),22),this.bd.frustumCulled=!1,this.S.add(this.bd)}alive(t){let e=t/1e3,i=this.sea==="\uACA8\uC6B8",n=new je,s=new hi,o=new N,a=new N,l=new $t;n.copy(this.cam.quaternion),this.smoke.forEach(([u,d,p],g)=>{let A=(e*.16+p)%1,m=(.07+A*.26)*(A>.8?(1-A)*5:1);l.compose(o.set(u+A*.32+Math.sin(e+p*9)*.02,.3+A*.75,d),n,a.set(m,m,m)),this.sm.setMatrixAt(g,l)}),this.sm.instanceMatrix.needsUpdate=!0;let c=Math.min(.2,e-(this.lt||e));this.lt=e;let h=0;for(let u of this.boats){let d,p,g;if(u.s){let A=e*.05+u.ph;d=u.s[0]+Math.cos(A)*u.R,p=(u.s[1]+Math.sin(A)*u.R*.6)/Jt,g=-A-Math.PI/2}else{if(i)continue;if(u.q+=c*u.v,u.q>=1){let A=this.way(u.b).filter(E=>E!==u.a),m=u.a;u.a=u.b,u.b=A.length?A[Math.floor(Math.random()*A.length)]:m,u.q=0}d=ut(u.a.x,u.b.x,u.q),p=ut(u.a.z,u.b.z,u.q)/Jt,g=Math.atan2(-(u.b.z-u.a.z)/Jt,u.b.x-u.a.x)}u.r=u.r==null?g:u.r+Math.atan2(Math.sin(g-u.r),Math.cos(g-u.r))*Math.min(1,c*2),this.bm.setMatrixAt(h++,U(d,-.025+Math.sin(e*2+d*5)*.006,p,Math.sin(e*1.4+d)*.06,u.r,0,1.25,1.25,1.25))}this.bm.count=h,this.bm.instanceMatrix.needsUpdate=!0;let f=0;for(let u=0;u<2;u++){let d=(e*.55+u*31)%62-5,p=(u?25:9)+Math.sin(e*.1+u)*2.5;for(let g=0;g<11;g++){let A=g===0?0:(g%2?1:-1)*Math.ceil(g/2);l.compose(o.set(d-Math.abs(A)*.2,1.9,p+A*.17),n.setFromEuler(s.set(0,-Math.PI/2,0)),a.set(1.2,1.2*Math.sin(e*9+g),1.2)),this.bd.setMatrixAt(f++,l)}}this.bd.instanceMatrix.needsUpdate=!0}gy(t,e){let[i,n,s,o]=this.gb,a=this.g.attributes.position.array,l=this.nx+1,c=ee((t-i)/(n-i)*this.nx,0,this.nx-1.001),h=ee((e-s)/(o-s)*this.nz,0,this.nz-1.001),f=c|0,u=h|0,d=c-f,p=h-u,g=(A,m)=>a[(m*l+A)*3+1];return ut(ut(g(f,u),g(f+1,u),d),ut(g(f,u+1),g(f+1,u+1),d),p)}works(t,e){let i=t.map(M=>(M.imp?M.imp[0]+(M.lv||1):"")+(M.b?"!":"")).join(",")+this.sea,n=e.map(M=>M.join()).join("|");if(this.bk!==n){this.bk=n,this.fire||(this.fire=Kl(60,this.uRt,this.env.uTime,.8),this.S.add(this.fire.smoke,this.fire.fire)),this.fire.clear();for(let[M,b]of e){let w=this.T[M];for(let[T,I,C]of[[-.2,-.1,.3],[.22,.06,.24],[.02,.24,.2],[.05,-.3,.26]].slice(0,b))this.fire.add(w.x+T,.14,w.z/Jt+I,C,0,1.1)}this.dirty=!0}if(this.wk===i)return;let s=!this.wk;this.wk=i,this.imp=t,this.wm&&(this.S.remove(this.wm),this.wm.geometry.dispose());let o=[],a=(M,b,w)=>o.push({g:M,c:b,m:w}),l=Object.create(Vn.prototype),c=this.sea==="\uACA8\uC6B8",h=this.sea==="\uAC00\uC744",f=this.sea==="\uBD04",u=(M,b)=>this.gy(M,b),d=(M,b,w,T,I,C,R,F=0)=>a(new Gt(T,I,C),R,U(M,b,w/Jt,0,F)),p=["#6b5b48","#5f4f3f","#75634c"],g=(M,b,w,T,I)=>{let C=u(M,b);d(M,C+.045*w,b,.17*w,.12*w,.13*w,"#c0a97e",T),a(l.roof(.27*w,.23*w,.1*w,p[I%3]).g,c?"#dfe2e0":p[I%3],U(M,C+.1*w,b/Jt,0,T)),d(M+Math.sin(T)*.066*w,C+.04*w,b+Math.cos(T)*.066*w*Jt,.04*w,.08*w,.01,"#4a3626",T)},A=(M,b,w)=>a(new Ti(.05*w,.11*w,7),c?"#d9d6cc":"#d2ab55",U(M,u(M,b)+.045*w,b/Jt)),m=[],E=(M,b,w,T)=>m.push([M,b,w,T]),_=M=>!M._&&t[M.i].imp==="road";for(let M of this.T)if(_(M)){let b=this.nb(M).filter(I=>_(I)||I.t==="C"||I.t==="b"),w=b.length?b:[{x:M.x+.4,z:M.z,_:1},{x:M.x-.4,z:M.z,_:1}];for(let I of w){let C=_(I)?.5:I.t==="C"?.62:I._?.9:.72,R=[],F=I.x-M.x,L=I.z-M.z,H=Math.hypot(F,L)||1;for(let z=0;z<=9;z++){let O=z/9*C,Q=Math.sin(O*Math.PI*2)*.014*(_(I)?M.i<I.i?1:-1:1);R.push([M.x+F*O-L/H*Q,M.z+L*O+F/H*Q])}E(R,.115,c?"#8b8069":"#7d6140",.01),E(R,.078,c?"#c9c2b0":"#e3c78f",.02);for(let z of[-1,1])E(R.map(([O,Q])=>[O-L/H*.022*z,Q+F/H*.022*z]),.008,c?"#a59a84":"#b8986a",.028)}let T=u(M.x,M.z);a(new Le(.085,.085,.004,14),c?"#c9c2b0":"#e3c78f",U(M.x,T+.026,M.z/Jt))}let y=c?"#8f8672":"#6b4f30",S=c?["#cfcabb",.012]:f?["#9bd14f",.022]:h?["#e8b52e",.055]:["#5fa83c",.042],x=[[-.17,-.14,.3,.24],[.19,-.17,.3,.22],[-.19,.17,.3,.24],[.17,.14,.32,.24],[0,.42,.36,.15],[-.02,-.42,.34,.14],[.44,0,.14,.26]];for(let M of this.T){let b=t[M.i];if(b.imp==="farm"){let w=b.lv||1,T=[0,4,6,7][w];for(let I=0;I<T;I++){let[C,R,F,L]=x[I],H=M.x+C,z=M.z+R,O=Math.max(u(H,z),u(H-F/2,z-L/2),u(H+F/2,z+L/2),u(H+F/2,z-L/2),u(H-F/2,z+L/2));d(H,O,z,F+.03,.05,(L+.03)/Jt,c?"#a79d86":"#a8895a"),d(H,O+.012,z,F,.05,L/Jt,y);let Q=Math.max(3,Math.round(L/.045));for(let et=0;et<Q;et++)d(H,O+.036+S[1]/2,z-L/2+(et+.5)/Q*L,F-.03,S[1],.029,S[0])}c||(A(M.x+.36,M.z+.33,1.1),h&&(A(M.x+.42,M.z+.26,1.2),A(M.x+.3,M.z+.38,1))),w>1&&g(M.x-.42,M.z-.04,.95,.3,1),w>2&&(a(new Le(.06,.065,.13,10),"#c79b56",U(M.x-.4,u(M.x-.4,M.z+.36)+.06,(M.z+.36)/Jt)),a(new Ti(.085,.07,10),"#e0bf74",U(M.x-.4,u(M.x-.4,M.z+.36)+.16,(M.z+.36)/Jt)))}if(b.imp==="tower"){let w=M.x+.02,T=M.z-.02,I=u(w,T);for(let C of[-1,1])for(let R of[-1,1])a(new Le(.013,.017,.44,5),"#6b4a2c",U(w+C*.075,I+.2,T/Jt+R*.075,R*-.08,0,C*.08));d(w,I+.4,T,.23,.022,.23,"#8a6239");for(let C of[-1,1])d(w+C*.11,I+.45,T,.014,.07,.23,"#7a271e"),a(new Gt(.23,.07,.014),"#7a271e",U(w,I+.45,T/Jt+C*.11));for(let C of[-1,1])for(let R of[-1,1])a(new Le(.009,.009,.16,4),"#6b4a2c",U(w+C*.09,I+.49,T/Jt+R*.09));a(l.roof(.32,.32,.13,"#4d4640").g,c?"#dfe2e0":"#4d4640",U(w,I+.56,T/Jt)),a(new Le(.006,.006,.2,4),"#3a2d1f",U(w,I+.76,T/Jt)),d(w+.06,I+.8,T,.11,.07,.006,"#c02f24")}if(b.imp==="mine"){let w=M.x+.05,T=M.z+.1,I=u(w,T);d(w-.09,I+.08,T,.03,.18,.04,"#6b4a2c"),d(w+.09,I+.08,T,.03,.18,.04,"#6b4a2c"),d(w,I+.18,T,.25,.035,.05,"#7d5936"),d(w,I+.07,T-.012,.155,.16,.02,"#15110d");for(let C of[-.03,.03])a(new Gt(.012,.01,.34),"#77716a",U(w+C,u(w,T+.15)+.02,(T+.15)/Jt));d(w,u(w,T+.2)+.06,T+.2,.1,.06,.12,"#5b4a36"),a(new Di(.045,0),"#d8b14a",U(w,u(w,T+.2)+.1,(T+.2)/Jt)),a(new Di(.05,0),"#a59b8b",U(w+.2,u(w+.2,T+.16)+.02,(T+.16)/Jt)),a(new Di(.035,0),"#d8b14a",U(w+.25,u(w+.25,T+.22)+.02,(T+.22)/Jt))}if(b.b){let w=M.x,T=M.z,I=u(w,T);for(let C of[-1,1])for(let R of[-1,1])a(new Le(.01,.012,.34,5),"#8a6239",U(w+C*.16,I+.15,T/Jt+R*.13));for(let C of[.12,.27])for(let R of[-1,1])a(new Gt(.38,.014,.014),"#a87c49",U(w,I+C,T/Jt+R*.13)),a(new Gt(.014,.014,.3),"#a87c49",U(w+R*.16,I+C,T/Jt));d(w+.32,u(w+.32,T+.1)+.03,T+.1,.2,.05,.09,"#c79b63",.4),d(w-.3,u(w-.3,T+.16)+.02,T+.16,.14,.05,.1,"#9a8f7c",-.3)}if(!b.imp&&!b.b&&M.t!=="C"){let w=(Math.imul(M.i+11,2654435761)>>>0)%1e3/1e3,T=M.t==="."||M.t==="s"||M.t===","||M.t==="p",I=this.nb(M).some(F=>F.t==="C"),C=this.nb(M).some(F=>"rRb~".includes(F.t)),R=He(M.i*7+3);if(T&&!I&&w<(C?.1:.15)){let F=3+(R()*3|0);for(let O=0;O<F;O++){let Q=O/F*6.28+R()*.8,et=.17+R()*.16,ot=M.x+Math.cos(Q)*et,Dt=M.z+Math.sin(Q)*et*.8,J=this.sample(ot,Dt);J.h>0&&J.river>.12&&g(ot,Dt,.85+R()*.35,(R()-.5)*1.2,O)}let L=M.x+(R()<.5?-1:1)*.36,H=M.z+.18,z=this.sample(L,H);if(z.h>.01&&z.river>.12){let O=u(L,H);d(L,O+.004,H,.22,.03,.17,y);for(let Q=0;Q<4;Q++)d(L,O+.026,H-.055+Q*.036,.19,.02,.014,S[0])}A(M.x+.02,M.z+.3,.9)}else if((M.t==="h"||M.t==="f")&&w<.045){let F=M.x,L=M.z,H=u(F,L);d(F,H+.02,L,.26,.07,.24,"#b9ae98");for(let[z,O]of[[.15,.1],[.12,.08],[.09,.07]])d(F,H+.05+O/2,L,z,O,z,"#9b4a35"),H+=O,a(l.roof(z+.1,z+.1,.05,"#4d4640").g,c?"#dfe2e0":"#4d4640",U(F,H+.05,L/Jt)),H+=.03}else if(M.t==="d"&&w<.09)for(let F=0;F<3;F++){let L=M.x-.2+F*.2,H=M.z+F%2*.12,z=new Ti(.085,.12,4,1);z.rotateY(.78),a(z,["#d8c9a4","#b5533c","#d8c9a4"][F],U(L,u(L,H)+.055,H/Jt))}}}o.length||a(new Gt(.001,.001,.001),"#000",U(0,-5,0));let v=Gn(o);{let M=[],b=[],w=[],T=[];for(let[C,R,F,L]of m){let H=new K(F),z=C.map(([O,Q],et)=>{let ot=C[Math.max(0,et-1)],Dt=C[Math.min(C.length-1,et+1)],J=Dt[0]-ot[0],dt=(Dt[1]-ot[1])/Jt,bt=Math.hypot(J,dt)||1,Pt=-dt/bt*R,ht=J/bt*R,Lt=.12/R,we=Math.max(u(O,Q),u(O+Pt*Lt,Q+ht*Lt*Jt),u(O-Pt*Lt,Q-ht*Lt*Jt)),Qt=(ae,ve)=>[ae,we+L,ve];return[Qt(O+Pt,Q/Jt+ht),Qt(O-Pt,Q/Jt-ht)]});for(let O=0;O<z.length-1;O++){let[Q,et]=z[O],[ot,Dt]=z[O+1];for(let J of[Q,ot,et,et,ot,Dt])M.push(...J),b.push(H.r,H.g,H.b),w.push(0,1,0),T.push(0,0)}}let I=(C,R,F)=>{let L=v.attributes[C].array,H=new Float32Array(L.length+R.length);H.set(L),H.set(R,L.length),v.setAttribute(C,new ge(H,F))};I("position",M,3),I("color",b,3),I("normal",w,3),I("uv",T,2)}this.wm=new kt(v,this.wmat||(this.wmat=new ii({vertexColors:!0,side:Ee}))),this.wm.castShadow=this.wm.receiveShadow=!0,this.wm.frustumCulled=!1,this.S.add(this.wm),this.trees(),this.dirty=!0}season(t){this.sea!==t&&(this.sea=t,this.paint(),this.trees(),this.dirty=!0)}slow(){this.low=!0,this.R.setPixelRatio(1),this.sw=0,this.sun.shadow.mapSize.set(512,512),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.dirty=!0}loop(t){if(this.dis)return;requestAnimationFrame(this.loop);let e=t-(this.pt||t);if(this.pt=t,!this.low&&this.drew&&!document.hidden&&(this.lag=(this.lag||0)*.8+Math.min(e,400)*.2,this.lc=(this.lc||0)+1,this.lc>8&&this.lag>70&&this.slow()),this.drew=!1,document.hidden||this.pause&&this.pause())return;let i=this.o.svg.viewBox.baseVal,n=this.host.clientWidth,s=this.host.clientHeight;if(!n||!s||!i||!i.width)return;let o=[i.x,i.y,i.width,i.height,n,s];o.some((a,l)=>a!==this.view[l])&&(this.view=o,this.dirty=!0,this.o.svg&&this.onView&&this.onView()),!(!this.dirty&&(this.low||t-this.last<(this.mob?90:40)))&&(this.drew=!0,this.last=t,this.dirty=!1,this.draw(t))}draw(t){let[e,i,n,s,o,a]=this.view;(this.sw!==o||this.sh!==a)&&(this.R.setSize(o,a,!1),this.sw=o,this.sh=a),this.env.uTime.value=t/1e3,this.alive(t);let l=Math.min(o/n,a/s),c=this.U,h=(e+n/2)/c,f=(i+s/2)/c/Jt,u=o/l/c/2,d=a/l/c/2,p=this.cam;p.left=-u,p.right=u,p.top=d,p.bottom=-d,p.position.set(h,40*Jt,f+40*jl),p.up.set(0,1,0),p.lookAt(h,0,f),p.updateProjectionMatrix();let g=this.sun,A=this.sd,m=this.zq=Math.max(u,d/Jt)*1.12+1.2;g.target.position.set(h,0,f),g.position.set(h+A.x*30,A.y*30,f+A.z*30);let E=g.shadow.camera;E.left=-m,E.right=m,E.top=m,E.bottom=-m,E.near=5,E.far=60,E.updateProjectionMatrix(),this.R.render(this.S,p)}};window.Map3D=Kh;var cs={s:{n:233,i:{walk:[0,24],idle:[24,6],ready:[30,6],run:[36,20],atkA:[56,21],atkB:[77,21],block:[98,9],hit:[107,9],death:[116,15],heave:[131,18],build:[149,20],carry:[169,20],tote:[189,20],raise:[209,20],brace:[229,4]}},g:{n:149,i:{walk:[0,24],idle:[24,6],ready:[30,6],run:[36,20],atkA:[56,23],atkB:[79,19],block:[98,9],hit:[107,9],death:[116,15],heave:[131,18]}},a:{n:129,i:{walk:[0,24],idle:[24,6],ready:[30,6],run:[36,20],shoot:[56,28],atkA:[84,21],hit:[105,9],death:[114,15]}},c:{n:151,i:{walk:[0,24],idle:[24,8],ready:[32,8],run:[40,24],charge:[64,24],atkA:[88,23],hit:[111,21],death:[132,19]}}},Pd={s:.4,g:.46,a:.27,c:.46},Fd={s:.096,g:.104,a:.088,c:.2},Bv={atkA:.86,atkB:.8,block:.44,hit:.56},Zh={r:12,l:-168,d:-64,e:-112,u:86,v:122},Pv={r:0,l:0,d:1,u:2,e:1,v:2},Fv=57.29578,Ld=(r,t)=>{let e=(r-t)%360;return e>180&&(e-=360),e<-180&&(e+=360),e},Hd=(r,t,e)=>r<t?t:r>e?e:r,Dd={dSide(r,t,e){let i=this.env.uR.value,n=Math.atan2(t*i.z-e*i.x,t*i.x+e*i.z)*Fv,s=r.sd||"r",o=Math.abs(Ld(n,Zh[s]))-9;for(let a in Zh){let l=Math.abs(Ld(n,Zh[a]));l<o&&(o=l,s=a)}return r.sd=s},dKind(r,t){return t.gen?"g":r.cav?"c":r.s.type==="bow"?"a":"s"},dFr(r,t,e,i){let n=cs[r],s=n.i[t]||n.i.ready,o=s[1],a=Hd(Math.floor(e),0,o-1);return[100+n.n*Pv[i]+s[0]+a,i==="e"||i==="v"||i==="l"?2:1]},shock(r,t,e,i){if(!r||!r.men)return;let n=r.x,s=r.z;for(let o of r.men){if(!o.alive||o.px==null)continue;let a=(o.px-n)*t[0]+(o.pz-s)*t[1];if(a>.16||Math.random()>(e>.25?.8:.45))continue;let l=(e>.25?1.5:.8)*(.5+Math.random()*.7)*(a<-.05?1:.6);o.vx+=t[0]*l+(Math.random()-.5)*.5,o.vz+=t[1]*l+(Math.random()-.5)*.5,o.st=(r.cav,"hit"),o.s0=this.now,o.sT=r.cav?900:620}},slay(r,t,e,i){if(!t.alive)return;t.alive=!1;let n=this.dKind(r,t),s=e||[Math.cos(t.h||0),Math.sin(t.h||0)],o=i||.4,a=t.px??r.x,l=t.pz??r.z,c=this.dSide(t,-s[0],-s[1]);if((this.corp=this.corp||[]).push({lf:t.lf,k:n,o:r.s.oid,x:a,z:l,y:t.py??0,vx:s[0]*o*(.6+Math.random()*.8),vz:s[1]*o*(.6+Math.random()*.8),t0:this.now,sd:c,sz:r.size*t.k*(t.gen,1),fly:o>1?.16+Math.random()*.2:0,T:n==="c"?1500:820+Math.random()*180,rot:(Math.random()-.5)*.16,wall:!!(r.r&&r.r.wall)}),this.corp.length>170){let h=this.corp.find(f=>!f.out);h&&(h.out=this.now)}},blastMen(r,t,e){this.bz=[r,t,e,this.now];for(let i in this.units){let n=this.units[i];if(!n.gone)for(let s of n.men){if(!s.alive||s.px==null)continue;let o=s.px-r,a=s.pz-t,l=Math.hypot(o,a);if(l<e+.25){let c=1.6*(1-l/(e+.3));s.vx+=o/(l||1)*c,s.vz+=a/(l||1)*c,s.st="hit",s.s0=this.now,s.sT=700}}}},quota(r,t){let e=0;for(let l of r.men)l.alive&&e++;if(r.kq=e-t,r.kq<=0){r.kq=0,r.kT=this.now;return}let i=r.eng&&t>0,n=i?950:120;if(this.now-(r.kT||0)<n)return;r.kT=this.now;let s=r.men.filter(l=>l.alive).sort((l,c)=>(l.gen?9:0)-(c.gen?9:0)),o,a=this.bz&&this.now-this.bz[3]<500?this.bz:null;for(a&&(o=s.map(l=>[l,Math.hypot((l.px??r.x)-a[0],(l.pz??r.z)-a[1])+(l.gen?9:0)]).sort((l,c)=>l[1]-c[1]));r.kq>0&&s.length;){if(a){let l=o.shift()[0];s.splice(s.indexOf(l),1);let c=l.px-a[0],h=l.pz-a[1],f=Math.hypot(c,h)||1;this.slay(r,l,[c/f,h/f],1.7)}else{let l=0;if(i){let f=9;s.forEach((u,d)=>{let p=u.op?Math.hypot(u.op.m.px-u.px,u.op.m.pz-u.pz)+(u.gen?9:0):5+(u.gen?9:0);p<f&&(f=p,l=d)})}else l=Math.floor(Math.random()*Math.max(1,s.length-(s[s.length-1].gen?1:0)));let c=s.splice(l,1)[0],h=r.hd||[Math.cos(r.fa+3.1416),-Math.sin(r.fa+3.1416)];this.slay(r,c,h,.35)}if(r.kq--,i)break}},duels(r){let t=this._dt??r;this._dt=r;let e=Hd(r-t,0,160)/1e3,i=Math.max(1,Math.ceil(e/.034)),n=[];for(let s in this.units){let o=this.units[s];if(o.gone)continue;let a=o.r||{};{let f=o.face*Math.PI/3-o.fa;if(f=Math.atan2(Math.sin(f),Math.cos(f)),Math.abs(f)>1.9){o.fa+=Math.PI;for(let u of o.men)u.a=-u.a,u.b=-u.b}}o.fr=!(o.lift>.02||a.climb||a.wall||o.tt>0||o.rm);let l=o.men,c=a.act==="work"&&a.ord&&a.ord.w==="pont",h=0;for(let f of l){if(!f.alive)continue;let u=this.manPos(o,f);f.jb=0,c&&this.pontJob(o,f,h++,u,r),f.bx=u[0],f.by=u[1],f.bz=u[2],f.bf=u[3],(f.px==null||!o.fr||f.ov||Math.hypot(f.px-u[0],f.pz-u[2])>1.3)&&(f.vx=f.vz=0,f.px=u[0],f.pz=u[2],f.h==null&&(f.h=-o.fa))}o.us=(o.us||0)*.8+.2*(o.lx==null||!e?0:Math.min(2,Math.hypot(o.x-o.lx,o.z-o.lz)/e)),o.lx=o.x,o.lz=o.z,n.push(o)}for(let s of n){let o=s.r||{};if(s.foes=[],s.eng=!1,!(!s.fr||o.rout||o.hid)){for(let a of n){let l=a.r||{};if(a.s.side===s.s.side||!a.fr||l.hid)continue;Math.hypot(a.x-s.x,a.z-s.z)<(s.cav||a.cav?1.35:1.15)&&(o.act==="fight"&&o.tgt===a.s.id||l.act==="fight"&&l.tgt===s.s.id)&&s.foes.push(a)}if(s.eng=s.foes.length>0,s.eng){let a=null,l=9;for(let u of s.foes){let d=Math.hypot(u.x-s.x,u.z-s.z);d<l&&(l=d,a=u)}let c=(a.x-s.x)/(l||1),h=(a.z-s.z)/(l||1),f=Math.max(0,(s.cav||a.cav?1.36:1.22)-l)*.5;s.wd=Math.min(1,(s.wd||0)+e*1.2);for(let u of s.men)if(u.alive){let d=u.bx-s.x,p=u.bz-s.z,g=-d*h+p*c;u.bx+=-c*f-h*g*.38*s.wd,u.bz+=-h*f+c*g*.38*s.wd}}else s.wd=Math.max(0,(s.wd||0)-e*.8)}}if(e>0)for(let s=0;s<i;s++)this.dStep(n,e/i,r-(i-1-s)*e/i*1e3)},dStep(r,t,e){let i=[];for(let o of r)if(o.fr)for(let a of o.men)a.alive&&!a.ov&&(a.at=0,a.K=this.dKind(o,a),i.push(a),a.U=o);for(let o of i)o.op&&(!o.op.m.alive||!o.U.eng||!o.U.foes.includes(o.op.u)?o.op=null:o.op.m.at++);for(let o of i){let a=o.U,l=o.K,c=Pd[l];if(o.cd>0&&(o.cd-=t),a.eng&&(!o.op||e>(o.rt||0))){o.rt=e+350+Math.random()*350;let M=null,b=l==="c"?1.25:1;for(let w of a.foes)for(let T of w.men){if(!T.alive||T.px==null)continue;let I=o.op&&o.op.m===T;if(!I&&T.at>=(w.cav?3:2))continue;let C=Math.hypot(T.px-o.px,T.pz-o.pz)+.13*Math.max(0,T.at-(I?1:0))-(I?.07:0);C<b&&(b=C,M={m:T,u:w})}o.op&&o.op.m.at--,o.op=M,M&&M.m.at++}let h=o.bx,f=o.bz,u=0,d=0,p=Math.max(.62,a.us*1.6+.15),g=a.chg>e;g&&(p=1.7);let A=o.op,m=9;if(A){u=A.m.px-o.px,d=A.m.pz-o.pz,m=Math.hypot(u,d)||.01,u/=m,d/=m;let M=A.m.at>3&&!o.st,b=(c+(A.u.cav?.09:0))*(M?1.55:.93),w=.055*Math.sin(e*.0011+o.ph*3);h=A.m.px-u*b-d*w,f=A.m.pz-d*b+u*w;let T=h-o.bx,I=f-o.bz,C=Math.hypot(T,I),R=a.cav?.6:.44;C>R&&(h=o.bx+T/C*R,f=o.bz+I/C*R),p=g?1.7:l==="c"?.75:.52}let E=A||l==="c"?4.2:3.1+o.d*.8,_=(h-o.px)*E,y=(f-o.pz)*E,S=Math.hypot(_,y);S>p&&(_*=p/S,y*=p/S),S<.1&&!A&&(_=y=0);let x=A?8:l==="c"?4.5:5+o.d*2;if(o.st){let M=(e-o.s0)/o.sT;if(o.st==="hit")_=y=0,x=4.5;else if(o.st!=="block"){let b=M>.22&&M<.5?.55:0;_=(o.ax||0)*b,y=(o.az||0)*b,x=12}else _*=.1,y*=.1;(o.st==="atkA"||o.st==="atkB")&&!o.dn&&M>.47&&(o.dn=1,this.dHit(o,e)),M>=1&&((o.st==="atkA"||o.st==="atkB")&&(o.cd=.25+Math.random()*(l==="c"?.9:1.15)),o.st=null)}else A&&o.cd<=0&&m<c*1.22+(A.u.cav?.09:0)?(o.st=l==="a"||l==="c"||Math.random()<.55?"atkA":"atkB",o.s0=e,o.sT=Bv[o.st]*1e3*(l==="c"?1.15:1)*(.92+Math.random()*.2),o.dn=0,o.ax=u,o.az=d):o.cd==null&&(o.cd=Math.random()*.7);let v=Math.min(1,t*x);o.vx+=(_-o.vx)*v,o.vz+=(y-o.vz)*v}let n=new Map,s=.28;for(let o of i){let a=Math.floor(o.px/s)*997+Math.floor(o.pz/s),l=n.get(a);l?l.push(o):n.set(a,[o])}for(let o of i){let a=Math.floor(o.px/s),l=Math.floor(o.pz/s);for(let c=-1;c<2;c++)for(let h=-1;h<2;h++){let f=n.get((a+c)*997+l+h);if(f)for(let u of f){if(u===o||u.uid<=o.uid)continue;let d=u.U.s.side!==o.U.s.side;if(!d&&u.U===o.U&&!o.U.eng&&!o.st)continue;let p=(Fd[o.K]+Fd[u.K])*(d?1.5:1),g=u.px-o.px,A=u.pz-o.pz,m=Math.hypot(g,A);if(m>=p)continue;let E=(p-m)/(m||.01)*.5*Math.min(1,t*22),_=o.K==="c"&&u.K!=="c"?.3:u.K==="c"&&o.K!=="c"?1.7:1;g*=E,A*=E,o.px-=g*_,o.pz-=A*_,u.px+=g*(2-_),u.pz+=A*(2-_)}}}for(let o of i){let a=o.px+o.vx*t,l=o.pz+o.vz*t;this.openAt&&!this.openAt(a,l)&&(o.U.x<5.7||o.U.x>9.1)?(o.px+=(o.bx-o.px)*Math.min(1,t*6),o.pz+=(o.bz-o.pz)*Math.min(1,t*6),o.vx*=.5,o.vz*=.5):(o.px=a,o.pz=l);let c=o.U,h=Math.hypot(o.vx,o.vz);o.sp=(o.sp||0)*.8+.2*h,o.di=(o.di||0)+h*t;let f=-c.fa,u=o.op;if(o.st&&o.ax!=null&&o.st!=="hit"&&u)f=Math.atan2(u.m.pz-o.pz,u.m.px-o.px);else if(u)f=Math.atan2(u.m.pz-o.pz,u.m.px-o.px);else if(c.mode==="shoot"&&c.aim)f=Math.atan2(c.aim[1]-o.pz,c.aim[0]-o.px);else if(o.sp>.1){let d=o.vx/(h||1),p=o.vz/(h||1);if(c.us>.12){let g=Math.cos(c.fa),A=-Math.sin(c.fa);d*g+p*A>.2&&(d+=g*1.3,p+=A*1.3)}f=Math.atan2(p,d)}if(o.st!=="hit"){let d=f-o.h;d=Math.atan2(Math.sin(d),Math.cos(d)),o.h+=d*Math.min(1,t*8)}}},dHit(r,t){let e=r.op;if(!e||!e.m.alive)return;let i=e.m,n=e.u,s=i.px-r.px,o=i.pz-r.pz,a=Math.hypot(s,o)||.01;if(a>Pd[r.K]*1.6+.1)return;s/=a,o/=a;let l=i.px-s*.05,c=i.pz-o*.05;if(n.kq>0&&!(i.gen&&n.men.some(f=>f.alive&&!f.gen))){n.kq--,n.kT=t,this.slay(n,i,[s,o],r.K==="c"?.9:.45),this.onDuel&&this.onDuel("kill",l,c,r.K);return}let h=Math.random();(i.st==="atkA"||i.st==="atkB")&&h<.6||((i.K==="s"||i.K==="g")&&h<.62?(i.st="block",i.s0=t,i.sT=440,i.ax=-s,i.az=-o,i.vx+=s*.12,i.vz+=o*.12,this.onDuel&&this.onDuel("block",l,c,r.K)):(i.K!=="c"||h<.5)&&(i.st="hit",i.s0=t,i.sT=i.K==="c"?900:560,i.vx+=s*(r.K==="c"?.8:.38),i.vz+=o*(r.K==="c"?.8:.38),i.cd=Math.max(i.cd||0,.3),this.onDuel&&this.onDuel("hit",l,c,r.K)))},pontJob(r,t,e,i,n){let s=this.pontZ||.866,o=this.pontP||0,a=5.55+Math.max(0,Math.floor(o*10.2)*.2-.12);if(e<6){t.jb=1;let l=e%3,c=e/3|0;i[0]=Math.min(a,7.4)-c*.24,i[2]=s+(l-1)*.17}else if(e<18){t.jb=2;let l=(n*11e-5+(e-6)/12)%1,c=l<.5,h=c?l*2:2-l*2,f=4.35,u=Math.max(5,a-.45);t.cy=c,i[0]=f+(u-f)*h,i[2]=s+(c?-.11:.13)+(i[0]<5.4?c?-.12:.22:0)}i[1]=this.ground0(i[0],i[2]),i[0]>5.7&&o>0&&(i[1]=Math.max(i[1],.06))},dress(r,t,e,i,n,s){let o=this.dKind(r,t),a=r.r||{},l=r.fr&&!t.ov,c=l?t.px:t.bx,h=l?t.pz:t.bz,f=l?this.ground0(c,h):t.by;t.jb&&c>5.62&&(f=Math.max(f,.075)),t.py=f;let u="idle",d,p=e*.001+t.ph,g=w=>cs[o].i[w][1];if(!l){let w=t._x==null?0:Math.hypot(c-t._x,h-t._z),T=Math.max(8,e-(t._t||e-16));w<.3&&(t.di=(t.di||0)+w),t.sp=(t.sp||0)*.85+.15*Math.min(2,w/T*1e3);let I=r.mode==="shoot"&&r.aim?Math.atan2(r.aim[1]-h,r.aim[0]-c):t.sp>.12&&w>1e-4?Math.atan2(h-t._z,c-t._x):-r.fa;r.rm&&(I=0),t.an&&t.hh!=null&&(t.an[0]!=="wait"||t.sp<.12)&&(I=t.hh);let C=I-(t.h??I);C=Math.atan2(Math.sin(C),Math.cos(C)),t.h=(t.h??I)+C*Math.min(1,T*.008)}t._x=c,t._z=h,t._t=e;let A=t.sp||0,m=r.chg>e||a.chT>0||a.ord&&(a.ord.k==="charge"||a.ord.k==="flank"),E=!l&&t.an,_=(E&&E[0]==="tote"||l&&r.tote&&!r.eng&&t.px>4.7)&&o==="s",y=o==="c"?.13:.11,S=t.mv=A>(t.mv?y*.62:y*1.15),x=t.rn=o==="c"?A>(t.rn?.46:.56):A>(t.rn?.58:.7),v=!0;if(l&&t.st)u=t.st,d=(e-t.s0)/t.sT*(g(u)-1),v=!1;else if(_)u="tote",d=(t.di/.31+t.ph)%1*g(u);else if(E&&E[0]==="raise"&&o==="s")u="raise",d=(t.di/.22+e*25e-5+t.ph)%1*g(u);else if(E&&E[0]==="brace"&&o==="s")u="brace",d=e*.004%g(u);else if(E&&E[1]!=null&&cs[o].i[E[0]])u=E[0],u==="ready"?d=p*6.5%g(u):(d=E[1]*(g(u)-1),v=!1);else if(S)o==="c"?(u=m&&x?"charge":x?"run":"walk",d=(t.di/(u==="walk"?.4:.78)+t.ph)%1*g(u)):(u=x||a.rout?"run":"walk",d=(t.di/(u==="run"?.52:.31)+t.ph)%1*g(u));else if(r.mode==="shoot"&&o==="a"){u="shoot";let w=e-r.fT-t.d*200;d=w<230?8+Math.max(0,(w+120)/118):w<480?11+(w-230)/84:w<820?13:Math.min(7.5,(w-820)/105),d*=g(u)/14,v=!1}else r.rm&&(o==="s"||o==="g")?(u="heave",d=((r.rm.ph||0)+t.d*.06)%1*g(u)):a.act==="work"&&o==="s"&&a.ord&&/pont|open/.test(a.ord.w)&&t.jb===1?(u="build",d=p*.95%1*g(u)):a.act==="work"&&o==="s"&&!r.rm&&a.ord&&a.ord.w==="chain"?(u="atkA",d=(p*.9+t.d)%1*(g(u)-1),v=!1):(u=r.eng||a.ord&&a.ord.k==="hold"||r.rm||e-(r.lE||-9e9)<2500?"ready":"idle",d=p*(u==="ready"?6.5:4.5)*(.9+t.d*.2)%g(u));r.eng&&(r.lE=e),t.jb===2&&t.cy&&u==="walk"&&(u="carry",d=d/g("walk")*g("carry"));let M=this.dSide(t,Math.cos(t.h),Math.sin(t.h)),b=this.dMix(t,o,u,d,M,e,v);i.add(c,f+(o==="c"?.05:.025),h,b[0],b[1],r.size*t.k,n*(.93+t.k*.07),(t.d-.5)*.05,s,0,b[2],b[3],b[4])},dMix(r,t,e,i,n,s,o){let a=(cs[t].i[e]||cs[t].i.ready)[1];i=Math.max(0,i);let l=Math.floor(i),c=i-l,h;o?(l%=a,h=(l+1)%a):(l>=a-1&&(l=a-1,c=0),h=Math.min(a-1,l+1));let f=this.dFr(t,e,l,n),u=this.dFr(t,e,h,n),d=c<.5?f:u,p=e+n;r.xk!==p&&(r.lf&&(r.xf=r.lf,r.xt=s),r.xk=p),r.lf=d;let g=e==="hit"||e==="death"?70:120,A=(s-(r.xt||-9e9))/g;return r.xf&&A<1&&A>=0?[...r.xf,...d,A*A*(3-2*A)]:(r.xf=null,[...f,...u,c])},drawCorp(r){this.corp&&(this.corp=this.corp.filter(t=>{let e=r-t.t0;if(!t.out&&e>t.T+(t.k==="c"?1700:1200)&&(t.out=r),t.out&&r-t.out>900)return!1;if(e<0)return!0;let i=Math.min(1,e/420),n=.42*(1-(1-i)*(1-i))*.5,s=t.x+t.vx*n*1.6,o=t.z+t.vz*n*1.6,a=(t.wall?t.y:Math.max(this.ground0(s,o),t.y>1?t.y:-9))+(t.fly?t.fly*4*i*(1-i):0),l=this.flocks[t.k==="g"?"g"+t.o:t.o+{s:"spear",a:"bow",c:"cav"}[t.k]];if(!l)return!0;let c=cs[t.k].i.death[1],h=this.dMix(t,t.k,"death",e/t.T*(c-1),t.sd,r,!1);return!t.pf&&e>t.T*.8&&(t.pf=1,this.puff&&this.puff(s,o,t.k==="c"?5:2,this.M.dirt,.8)),l.add(s,a+.02,o,h[0],h[1],t.sz,Lv(.95,.72,Math.min(1,e/6e3)),t.rot*Math.min(1,e/t.T),t.out?1-(r-t.out)/900:1,0,h[2],h[3],h[4]),!0}))}},Lv=(r,t,e)=>r+(t-r)*e;var ec=[-.215,0,.215],Sn=2.1,$h=7.352,Hv=.035,ic=-.24,nc=1.75,Dv=.251,Tn=Math.PI/2,Ud=.6,Uv=(r,t)=>window.HIT15&&window.HIT15(r,t),Bs=(r,t,e,i=8)=>new Le(r,t,e,i),Nv=(r,t,e)=>r.map((i,n)=>ut(i,t[n],e)),Nd=r=>({lad3(t){this.lad||(this.lad=1,this.ladZ=t,this.ladX=7,this.lads=ec.map((e,i)=>{let n=new r,s=He(9+i*7),o=["#a5805a","#b08a63","#9a7450"][i],a=g=>.066-.01*g/Sn;for(let g of[-1,1]){for(let m=0;m<5;m++){let E=Sn*m/5,_=Sn*(m+1)/5,y=(E+_)/2;n.add("wood",Bs(.015-.001*(m+1),.015-.001*m,_-E+.004,9),U((s()-.5)*.004,y,g*a(y)),o)}n.add("wood",Bs(.004,.013,.05,7),U(0,-.018,g*a(0),Math.PI),"#4b4a48"),n.add("wood",Bs(.006,.007,.1,7),U(.042,Sn+.012,g*a(Sn),0,0,-Tn),"#4b4a48"),n.add("wood",Bs(.003,.006,.055,7),U(.09,Sn-.012,g*a(Sn),Math.PI),"#4b4a48"),n.add("wood",Bs(.0165,.0165,.035,9),U(0,Sn-.012,g*a(Sn)),"#55514b")}let l=17;for(let g=0;g<l;g++){let A=.09+(Sn-.2)*g/(l-1),m=a(A);n.add("wood",Bs(.0088,.0088,m*2+.052,7),U(.004,A+(s()-.5)*.006,0,Tn+(s()-.5)*.05),g%3===1?"#8f6b48":"#a37c55");for(let E of[-1,1])n.add("cloth",Bs(.0195,.0195,.02,9),U(0,A,E*m),"#6e5a3c")}let c=new Re,h=new Re;n.build(this.mats,h),c.add(h),this.S.add(c);let f=5.15-i*.1,u=t-.6-i*.185,d=[f,this.ground0(f-1,u)+.03,u,Tn,0],p={g:c,s:h,j:i,P:d,rest:d.slice(),from:d,k:1,mode:"rest"};return this.ladSet(p,d),p}))},ladSet(t,e){t.P=e,t.g.position.set(e[0],e[1],e[2]),t.g.rotation.z=e[3],t.s.rotation.y=e[4]},ladTh(t,e){let i=(t-.45-e*.09)/1.5;if(i<=0)return Tn-.19;if(i<1)return ut(Tn-.19,ic,st(0,1.14,i)/st(0,1.14,1));let n=(i-1)*1.5;return ic+.05*Math.exp(-7*n)*Math.abs(Math.sin(13*n))},ladTick(t,e){if(!this.lads)return;let i=this.now,n=Math.min(.1,Math.max(0,(i-(this.ladT||i))/1e3));this.ladT=i;let s=t&&t.tt||0,o=t&&(this.lads[0].mode==="carry"||t.x>4.75&&Math.abs(t.z-this.ladZ)<.42)&&t.x>4.2&&t.x<8.2&&Math.abs(t.z-this.ladZ)<.8,a=e?"up":t&&s>0&&t.tf?"raise":o?"carry":"rest",l=0;for(let c of this.lads){if(c.mode!==a&&!(c.mode==="raise"&&a==="up")){if(a==="rest"){let p=c.mode==="rest"?c.P[0]:ee(c.P[0],0,7.3);c.rest=[p,Math.max(.03,this.ground0(p-1,c.P[2]))+.035,c.P[2],Tn,0]}c.from=c.P.slice(),c.k=0}c.mode=a,c.k=Math.min(1,c.k+n/(a==="carry"?.85:a==="rest"?.55:.45));let h;if(a==="rest")h=c.rest;else if(a==="carry"){let p=Math.min(1,Math.max(0,(t.x-4.9)/.7));h=[Math.min(7.52,t.x+.84),.405+.006*Math.sin(i*.013+c.j*2),this.ladZ+(c.j-1)*.165*ut(1.25,1,p)+.062,Tn-.012,Tn],c.k>.55&&(l=1)}else h=[$h,Hv,this.ladZ+ec[c.j],a==="up"?ic:this.ladTh(s,c.j),0];let f=st(0,1,c.k),u=Nv(c.from,h,f);a==="carry"&&(u[1]+=.1*Math.sin(Math.PI*f)),this.ladSet(c,u);let d=a==="raise"&&s>1.95+c.j*.09;d&&!c.hit?(c.hit=1,Uv("land",.45),this.puff($h+.5,this.ladZ+ec[c.j],2,"#9b8a6c",.5)):!d&&a!=="up"&&(c.hit=0)}t&&(t.tote=l)},ladMan(t,e,i){let n=t.tt,s=t.tf,o=this.ladZ,a=this.now;t.lst||(t.lst=a||1,t.men.filter(C=>C.alive).forEach((C,R)=>{C.li=R,C.qx=C.px,C.qz=C.pz})),e.li==null&&(e.li=0);let l=e.li%3,c=Math.floor(e.li/3),h=3,f=(s?2.5:.7)+c*Ud+e.d*.07,u=o+ec[l],d=$h-.018;e.ov=null,e.an=null,e.hh=0;let p=(C,R,F,L)=>{let H=Math.floor(C),z=C-H,O=L?(H%F+F)%F:ee(H,0,F-1),Q=L?(O+1)%F:Math.min(F-1,O+1);e.ov={v:1,fr:R+O,fb:R+Q,w:z,fl:1}};if(n<f){let C=(f-n)/Ud,R=.02+.165*Math.min(c+1,C),F=u,L=s?this.ladTh(n,l):ic,H=Tn-L,z=null;if(s&&n<2.25)if(c===0)R=.17,z=n<.35?"tote":"brace";else{let et=.46/Math.tan(ee(H,.05,1.5));c<5&&(R=Math.min(R,Math.max(.2,et)+(c-1)*.15)),R=Math.max(R,.2+c*.13);let ot=1-st(.45,1.15,H);F+=(c%2?1:-1)*.088*ot*st(0,.4,n),z=n<.35?"tote":c<5&&n<2.12?"raise":null}let O=d-R,Q=st(0,.75,(a-t.lst)/1e3);return e.qx!=null&&Q<1&&(O=ut(e.qx,O,Q),F=ut(e.qz,F,Q)),z?e.an=[z]:e.an=[s&&n<2.4||Q<1?"stay":"wait"],[O,this.ground0(O,F),F,1]}let g=(n-f)/h,A=1.7;if(g<1){let C=A/(.956*Dv),R=g*C+e.ph%1,F=.012*Math.sin(R*12.566),L=.05+A*(g+.1*g*(1-g));return p((R%1+1)%1*24,0,24,1),[d+.245*(L-.05)+.006*F,L+F*.35,u+.006*Math.sin(R*6.283),1]}let m=Math.floor(e.li/3),E=e.li%3,_=7.98+.21*E,y=s?this.wFr(n):o-1.32,S=Math.min(o+.22,y+.12+.125*m)+.04*E,x=n-f-h,v=.55,M=s?Math.max(8.7+c*.18,f+h+v+.35):f+h+v+.35,b=n-M;if(x<v){let C=x/v;return p(C*8,24,8,0),[ut(d+.245*A,7.93,st(0,1,C)),.05+A+(nc-.05-A)*C+.13*Math.sin(C*Math.PI),u,1]}if(b<0){let C=x-v,R=Math.hypot(_-7.93,S-u),F=st(0,Math.max(.25,R/.62),C),L=s&&this.wf&&this.wf.n>0,H=0;if(F>=1)if(e.hh=-Tn,L&&m<3){let z=a*.00105+e.ph*1.7,O=Math.floor(z),Q=z-O,et=((O*7+e.li*13)%10+10)%10;e.an=[et<5?"atkA":et<8?"atkB":"ready",Q],H=et<8?st(.24,.48,Q)*(1-st(.62,.95,Q)):0}else e.an=[L?"ready":"wait"];return[ut(7.93,_,F),nc,ut(u,S,F)-.06*H,1]}if(b<.5)return[ut(_,8.84,st(0,.5,b)),nc,S,1];if(b<1.02){let C=(b-.5)/.52,R=this.ground0(9.28,S);return e.ov={v:1,fr:49,fl:1},[ut(8.84,9.28,C),ut(nc,R,C*C)+.14*Math.sin(C*Math.PI),S,1]}let w=i(),T=st(1.02,1.02+Math.max(.5,Math.hypot(w[0]-9.28,w[2]-S)/.75),b);if(T>=1&&n>(s?11.6:16.5))return w;let I=[ut(9.28,w[0],T),0,ut(S,w[2],T),w[3]];return I[1]=this.ground0(I[0],I[2]),I}});var Y=Math.random,Qn=Math.PI*2,kv=8.36,wr=7.845,Ov=1.75,bi=3.031,zv=(r,t)=>window.HIT15&&window.HIT15(r,t),jh=null,Gv=()=>{if(jh)return jh;let r=256,t=new Uint8Array(r*r*4),e=(o,a)=>{let l=He(a),c=new Float32Array(o*o);for(let h=0;h<c.length;h++)c[h]=l();return(h,f)=>{h*=o,f*=o;let u=Math.floor(h),d=Math.floor(f),p=h-u,g=f-d;p=p*p*(3-2*p),g=g*g*(3-2*g);let A=(m,E)=>c[E%o*o+m%o];return(A(u,d)*(1-p)+A(u+1,d)*p)*(1-g)+(A(u,d+1)*(1-p)+A(u+1,d+1)*p)*g}},i=[4,8,16,32,64,128].map((o,a)=>e(o,11+a*7)),n=(o,a,l)=>{let c=0,h=0,f=1;for(let u=o;u<Math.min(6,o+4);u++)c+=i[u](a,l)*f,h+=f,f*=.5;return c/h};for(let o=0;o<r;o++)for(let a=0;a<r;a++){let l=a/r,c=o/r,h=(o*r+a)*4,f=0,u=0,d=1;for(let p=1;p<5;p++)f+=(1-Math.abs(2*i[p](l,c)-1))*d,u+=d,d*=.52;t[h]=n(0,l,c)*255,t[h+1]=n(2,l,c)*255,t[h+2]=n(4,l,c)*255,t[h+3]=f/u*255}let s=new Li(t,r,r,ni);return s.wrapS=s.wrapT=dn,s.magFilter=We,s.minFilter=Qi,s.generateMipmaps=!0,s.needsUpdate=!0,jh=s},Wn=class{constructor(t,e,i,n,s,o){this.cap=i,this.i=0,this.at=e;let a=this.g=new wi;a.index=t.index;for(let c in t.attributes)a.setAttribute(c,t.attributes[c]);this.A=e.map(c=>{let h=new ti(new Float32Array(i*4),4);return h.setUsage(sn),a.setAttribute(c,h),h});for(let c=0;c<i;c++)this.A[0].array[c*4+3]=-1e4;a.instanceCount=i;let l=this.m=new kt(a,n);l.frustumCulled=!1,l.renderOrder=o,l.visible=!1,s.add(l),this.end=0}put(t,...e){let i=this.i;this.i=(i+1)%this.cap,e.forEach((n,s)=>{this.A[s].array.set(n,i*4)}),this.d=1,this.end=Math.max(this.end,t)}tick(t){if(this.d){for(let e of this.A)e.needsUpdate=!0;this.d=0}this.m.visible=t<this.end}},rn="uniform float uT; uniform sampler2D uN; uniform vec3 uL; ",Vv=rn+`attribute vec4 iP; attribute vec4 iV; attribute vec4 iS; attribute vec4 iC; attribute vec4 iK; varying vec2 q; varying float ag; varying vec4 C; varying vec4 K; varying vec3 Lv; varying float gy;
void main(){ float s=uT-iP.w; ag=s/iS.z; if(ag<0.||ag>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; } q=position.xy*2.; C=iC; K=vec4(iK.x,iS.w,iK.z,0.); float dr=max(iV.w,.01); vec3 p=iP.xyz+iV.xyz*(1.-exp(-dr*s))/dr; p.y+=iK.y*s*(1.-.25*ag); float sz=mix(iS.x,iS.y,1.-exp(-2.6*ag)); p.y=max(p.y,iK.w+sz*.20);
 vec4 mv=viewMatrix*vec4(p,1.); if(iK.x<.01) sz=max(iS.y,iS.x)*1.55; mv.xy+=position.xy*sz*2.; gy=(p.y+position.y*sz*1.7-iK.w)/sz; Lv=normalize((viewMatrix*vec4(uL,0.)).xyz); gl_Position=projectionMatrix*mv; vec4 z=projectionMatrix*vec4(mv.xy,mv.z+min(1.0,sz*.75),1.); gl_Position.z=z.z/z.w*gl_Position.w; }`,Qv=rn+`uniform sampler2D uPf; varying vec2 q; varying float ag; varying vec4 C; varying vec4 K; varying vec3 Lv; varying float gy;
void main(){ if(K.x<.01){ float ro=(K.y-.5)*.8, f=clamp(32.*pow(ag,.72)-.6,0.,30.99), a0=floor(f); vec2 e=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*q*.5+vec2(.5,.62); if(e.x<0.||e.y<0.||e.x>1.||e.y>1.) discard; e.y=1.-e.y; float va=K.y*7.>3.5?4.:0.; vec2 m=e*.98+.01; vec4 a=texture2D(uPf,vec2((mod(a0,8.)+m.x)/8.,1.-(floor(a0/8.)+va+m.y)/8.),-.5), b=texture2D(uPf,vec2((mod(a0+1.,8.)+m.x)/8.,1.-(floor((a0+1.)/8.)+va+m.y)/8.),-.5); a.rgb*=a.a; b.rgb*=b.a; vec4 c=mix(a,b,f-a0); if(c.a<.004) discard; vec3 k=c.rgb/c.a; k*=k; vec4 n=texture2D(uN,q*.9+K.y*5.); float al=c.a*smoothstep(-.05,.35+.3*ag*K.z,c.a+(n.b-.5)*.8*ag)*(1.-smoothstep(.45,1.,ag))*smoothstep(-.05,.25,gy)*min(1.,C.a*1.15); if(al<.004) discard; gl_FragColor=vec4(C.rgb*k*1.42*(.86+.28*n.b)*al,al);
 #include <colorspace_fragment>
 return; } float r=length(q); if(r>1.) discard; vec2 o=vec2(fract(K.y*7.31),fract(K.y*3.17)); vec2 u=q*.17+o; float ro=(K.y-.5)*1.1*ag; u=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*(u-o)*(1.-.22*ag)+o+vec2(0.,-.05*ag); vec4 a=texture2D(uN,u), b=texture2D(uN,u*2.3+a.rg*.10+vec2(.3,-.06*ag)); float bl=a.a*.62+b.a*.38, er=ag*ag*K.z;
 float d=(1.-r*r)*1.02+(bl-.60)*1.55-er*1.12-.05; vec4 fg=texture2D(uN,u*7.+a.rg*.2); d+=(fg.b-.5)*.34*(1.-K.x*.6); float al=(smoothstep(.0,.62,d)*.80+smoothstep(.55,1.15,d)*.20)*C.a*smoothstep(0.,.05,ag)*(1.-smoothstep(.62,1.,ag))*smoothstep(-.02,.34,gy); if(al<.006) discard;
 float e=.012; vec2 gr=vec2(texture2D(uN,u+vec2(e,0.)).a-a.a,texture2D(uN,u+vec2(0.,e)).a-a.a); vec3 N=normalize(vec3(q*.95-gr*5.2,sqrt(max(.05,1.-r*r))*.95)); float li=clamp(dot(N,Lv)*.62+.38,0.,1.); li*=mix(.66,1.14,bl)*mix(.86,1.12,fg.b); li*=mix(.62,1.,smoothstep(-.9,.5,q.y+.3*a.g)); vec3 c=C.rgb*(vec3(.30,.32,.35)+vec3(1.02,.95,.83)*li*1.18);
 float h=K.x*(1.-smoothstep(.06,.58,ag)); vec3 em=vec3(0.); if(h>.01){ float t=clamp(h*(1.35-r*.75)+(bl-.62)*1.7,0.,1.3); vec3 fc=mix(vec3(.34,.022,.0),vec3(.95,.17,.012),smoothstep(.16,.55,t)); fc=mix(fc,vec3(1.45,.58,.075),smoothstep(.55,1.05,t)); fc*=.70+.55*fg.b; float k=smoothstep(.10,.34,t); em=fc*k; c*=1.-k*.92; }
 gl_FragColor=vec4((c+em)*al,al); 
 #include <colorspace_fragment>
}`,tu=rn+`attribute vec4 iP; attribute vec4 iV; attribute vec4 iR; attribute vec4 iC; attribute vec4 iL; varying vec3 n; varying vec3 c; varying vec3 lp; varying float up;
mat3 rm(vec3 a,float t){ float s=sin(t),k=cos(t),o=1.-k; return mat3(o*a.x*a.x+k,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+k,o*a.y*a.z+a.x*s,o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+k); }
void main(){ float s=uT-iP.w; if(s<0.||s>iL.y){ gl_Position=vec4(2.,2.,2.,1.); return; } float tl=iL.x,a=min(s,tl); vec3 p=iP.xyz+iV.xyz*a; p.y-=.5*iL.z*a*a; float b=clamp((s-tl)/.30,0.,1.); p.xz+=iV.xz*.11*(1.-(1.-b)*(1.-b)); p.y+=iL.w*4.*b*(1.-b); float sp=a+min(max(s-tl,0.),.30)*.55; mat3 M=rm(normalize(iR.xyz),iR.w*sp+iR.x*6.); float sc=iV.w*(1.-smoothstep(iL.y-.7,iL.y,s)); vec3 v=M*(position*vec3(1.,1.,1.))*sc; n=M*normal; lp=position*(sc>.03?1.:.6)+iR.xyz*3.; c=iC.rgb; up=iC.a; gl_Position=projectionMatrix*viewMatrix*vec4(p+v,1.); }`,eu=rn+`varying vec3 n; varying vec3 c; varying vec3 lp; varying float up; void main(){ vec4 g=texture2D(uN,lp.xy*.20+lp.z*.13), g2=texture2D(uN,lp.yz*.55+lp.x*.21); vec3 N=normalize(n+(vec3(g.g,g2.g,g.b)-.5)*1.5); float ao=.62+.75*(g.r*.5+g2.b*.5); float l=max(dot(N,uL),0.); vec3 k=c*ao*(vec3(.24,.27,.31)*(.7+.3*N.y)+vec3(1.32,1.18,.96)*l); gl_FragColor=vec4(k,1.);
 #include <colorspace_fragment>
}`,Wv=rn+`attribute vec4 iP; attribute vec4 iV; attribute vec4 iC; varying vec3 c; varying vec2 q; varying float ag; vec3 at(float s){ vec3 p=iP.xyz+iV.xyz*(1.-exp(-1.4*s))/1.4; p.y-=.5*iC.w*s*s; return p; }
void main(){ float s=uT-iP.w; ag=s/iV.w; if(ag<0.||ag>1.){ gl_Position=vec4(2.,2.,2.,1.); return; } vec4 A=projectionMatrix*viewMatrix*vec4(at(s),1.), B=projectionMatrix*viewMatrix*vec4(at(max(0.,s-.045)),1.); vec2 d=A.xy/A.w-B.xy/B.w; float l=length(d); d=l>1e-5?d/l:vec2(0.,1.); vec2 nn=vec2(-d.y,d.x); q=position.xy*2.; vec4 P=mix(B,A,position.y+.5); P.xy+=(nn*position.x*.0036+d*position.y*.003)*vec2(1.,1.6)*P.w*(1.-.6*ag); gl_Position=P; c=iC.rgb; }`,Xv=`varying vec3 c; varying vec2 q; varying float ag; void main(){ float a=(1.-smoothstep(.2,1.,abs(q.x)))*smoothstep(-1.,.6,q.y)*(1.-ag*ag); gl_FragColor=vec4(c*a*(1.5-.8*ag),a*.35);
 #include <colorspace_fragment>
}`,qv=rn+"attribute vec3 id; uniform vec4 uP; uniform vec4 uQ; varying vec2 q; varying float a; varying vec3 W; varying float sd; void main(){ float s=uT-uP.w; a=s/uQ.z; float t=uv.y,x=uv.x*2.-1.; sd=id.y; float dl=id.z; float T=max(0.,s-dl); float an=id.x; vec4 g=texture2D(uN,vec2(id.y+x*.09,t*.22-T*.25)); float H=uQ.y*(.55+.75*fract(id.y*7.7)), vy=H*3.4, k=1.-exp(-5.2*T); float reach=t*k; float R0=uQ.x*(.34+.50*T); float rr=R0+uQ.x*reach*(.42+.55*fract(id.y*3.3))+T*T*.35*t; float y=H*reach*(1.2-.35*t)-1.55*T*T*(.35+t)*uQ.y; float w=uQ.x*(.20+.34*t)*(1.-.35*t)*(.8+.5*g.g); vec2 d=vec2(cos(an),sin(an)), sdv=vec2(-d.y,d.x); vec3 p=uP.xyz+vec3(d.x*rr+sdv.x*x*w,max(-.05,y+(g.r-.5)*.16*uQ.y*t*(1.-x*x)),d.y*rr+sdv.y*x*w); q=vec2(x,t); W=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",Jv=rn+`uniform vec3 uC; uniform float uW; varying vec2 q; varying float a; varying vec3 W; varying float sd; void main(){ if(a>=1.) discard; vec4 g=texture2D(uN,vec2(q.x*.16+sd*3.1,q.y*.30-a*.42)), f=texture2D(uN,vec2(q.x*.42+sd,q.y*.75-a*1.1)); float d=g.a*.60+f.b*.36+f.g*.25-.22*q.x*q.x-.34*q.y*q.y-.66*a*a-.24; float al=smoothstep(.0,.10,d)*(1.-smoothstep(.7,1.,a)); if(al<.02) discard; vec3 N=normalize(cross(dFdx(W),dFdy(W))); if(N.y<0.) N=-N; N=normalize(N+vec3(f.g-.5,.2,g.g-.5)*1.5); float l=max(dot(N,uL),0.); vec3 c=uC*(.34+1.0*l)*(.55+.75*f.b); if(uW>.5) c+=vec3(.55,.62,.62)*pow(f.a,5.)*1.3; gl_FragColor=vec4(c*al,al);
 #include <colorspace_fragment>
}`,Yv="varying vec2 e; varying vec3 W; attribute vec2 loc; attribute float ok; varying float o; void main(){ e=loc; o=ok; W=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",Kv=rn+`uniform vec4 uQ; uniform vec3 uC; uniform float uM; uniform float uW; varying vec2 e; varying vec3 W; varying float o; 
float cr(vec2 p,float fr,float sd){ float r=length(p), a=atan(p.y,p.x); vec4 g=texture2D(uN,p*.21+sd), g2=texture2D(uN,p*.62+sd*1.7); a+=(g.r-.5)*1.5*min(1.,r*1.2)+(g2.g-.5)*.42; float m=0.; for(int i=0;i<9;i++){ float f=float(i), h=fract(sin(f*12.98+sd*78.2)*43758.5), c=(f+.75*h)/9.*6.28318-3.14159, L=(.52+.48*fract(h*7.7))*fr; float d=abs(mod(a-c+3.14159,6.28318)-3.14159)*r; float w=.034*(1.-r/max(L,.01))*(.6+.8*g2.b)+.002; m=max(m,(1.-smoothstep(.45,1.,d/max(w,.001)))*step(r,L)); float sg=h>.5?1.:-1., r0=L*(.30+.25*h); vec2 dv=vec2(cos(c),sin(c)); float d2=abs(mod(a-c-sg*(r-r0)*1.15/max(r,.05)+3.14159,6.28318)-3.14159)*r; float L2=min(L*.92,r0+.42); if(r>r0) m=max(m,(1.-smoothstep(.35,1.,d2/(.013*clamp(1.-(r-r0)/max(L2-r0,.01),0.,1.)+.003)))*step(r,L2)*.85); } return m; }
vec3 vor(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; vec2 id=vec2(0.); for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 g=vec2(float(x),float(y)); vec2 h=fract(sin(vec2(dot(i+g,vec2(127.1,311.7)),dot(i+g,vec2(269.5,183.3))))*43758.5); float d=length(g+h*.8+.1-f); if(d<a){ b=a; a=d; id=i+g; } else if(d<b) b=d; } return vec3(b-a,id); }
float hol(vec2 e,float sd){ vec3 v=vor(e*vec2(5.4,6.6)+sd*7.); vec2 c=(v.yz+.5-sd*7.)/vec2(5.4,6.6); float r=length(c)+(fract(sin(dot(v.yz,vec2(41.3,17.9)))*9631.3)-.5)*.10; return smoothstep(.02,.0,r-.215); }
void main(){ if(o<.98) discard; float s=uT-uQ.w; float r=length(e); if(uM>1.5){ if(s<.10) discard; float h0=hol(e,uQ.z), hu=hol(e+vec2(.030,.055),uQ.z), hd=hol(e-vec2(.022,.040),uQ.z); vec4 g=texture2D(uN,e*.9+uQ.z), g2=texture2D(uN,e*2.6); float m=cr(e,uQ.x*(1.-exp(-s*9.)),uQ.z)*(1.-h0); vec3 in_=vec3(.105,.088,.066)*(.35+1.1*g2.g)*(.55+.9*g.a); in_*=.42*mix(.45,1.,hu); in_+=vec3(.16,.13,.088)*(1.-hd)*(.4+.8*g2.b); float rim=clamp(hd-h0,0.,1.)*.55; float al=max(h0,max(m*.80,rim*.7)); if(al<.03) discard; vec3 k=h0>.5?in_:mix(vec3(.45,.39,.29),vec3(.05,.042,.034),step(rim*.7,m*.80)); gl_FragColor=vec4(k*al,al); }
 else if(uM<.5){ float fr=uQ.x*(1.-exp(-s*7.)); if(r>fr) discard; float m=cr(e,fr,uQ.z), hi=cr(e+vec2(.016,.012),fr,uQ.z); float al=m*.88*(1.-uQ.y); vec3 c=uC; float lip=clamp(hi-m,0.,1.)*(uW>.5?.20:.32); if(al+lip<.02) discard; float A=al+lip*(1.-al); vec3 k=mix(uW>.5?vec3(.50,.46,.38):uC*5.2,c,al/max(A,.01)); gl_FragColor=vec4(k*A,A); }
 else { vec4 g=texture2D(uN,e*.24+uQ.z), f=texture2D(uN,e*.8-vec2(0.,uT*.05)); float ed=r+(g.r-.5)*.62+(g.g-.5)*.20, sp=uQ.x*(1.-exp(-s*2.6)), oil=1.-smoothstep(sp-.05,sp,ed); if(oil<.01) discard; float fs=s-uQ.y, ff=fs*1.9; float bt=smoothstep(ed-.10,ed+.05,ff)*step(0.,fs); vec3 c=mix(vec3(.030,.020,.010)+vec3(.35,.30,.20)*pow(g.a,7.),vec3(.012,.010,.009),bt); float em=bt*(1.-smoothstep(2.2,5.6,fs)); float rim=(1.-smoothstep(.0,.16,abs(ed-ff)))*step(0.,fs); float hot=pow(clamp(f.a*1.1,0.,1.),4.)*em; vec3 E=vec3(1.0,.23,.022)*(hot*.80+rim*.62)+vec3(.8,.10,.01)*em*.16*f.g; float al=oil*mix(.84,.86*(1.-smoothstep(sp*.62,sp*1.04,ed)),smoothstep(2.,7.,fs))*(.75+.25*g.g); gl_FragColor=vec4(c*al+E*oil,al); }
 #include <colorspace_fragment>
}`,kd={earth:{g:[7,7],n:48,h:1.92,as:1,up:1.02,T:2.6,ex:1.55,z:[1.28,.78,.3]},wall:{g:[7,7],n:48,h:1.62,as:352/320,up:2.05,T:2.5,ex:1.5,z:[-.55,.78,.5]},fire:{g:[12,8],n:96,h:1.36,as:400/256,up:.86,T:4.7,ex:1.12,z:[1.28,.7,.25]}},Ho={},Od=r=>{if(Ho[r])return Ho[r];let t=new tn().load("art/hq/fx_"+r+".webp");return t.colorSpace=Ni,t.anisotropy=4,t.minFilter=Qi,Ho[r]=t},Zv=rn+`attribute vec4 iP; attribute vec4 iS; attribute vec4 iC; uniform vec4 uG; uniform vec4 uD; uniform vec4 uZ; varying vec2 u0,u1; varying float wt,ag,sd; varying vec4 C; varying vec2 q;
void main(){ float s=(uT-iP.w)/iS.y; ag=s/uD.z; if(s<0.||ag>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; } float f=clamp(uG.z*pow(ag,1./uD.w)-.6,0.,uG.z-1.001), a=floor(f); wt=f-a; vec2 e=vec2(position.x+.5,.5-position.y); q=e; vec2 m=e*.992+.004; u0=(vec2(mod(a,uG.x),floor(a/uG.x))+m)/uG.xy; float b=a+1.; u1=(vec2(mod(b,uG.x),floor(b/uG.x))+m)/uG.xy; u0.y=1.-u0.y; u1.y=1.-u1.y; C=iC; sd=iS.z; float x=position.x*2.*uD.x, y=(position.y+.5)*2.*uD.x*uG.w-uD.y; vec4 mv=viewMatrix*vec4(iP.xyz,1.); mv.xy+=vec2(x,y)*iS.x; gl_Position=projectionMatrix*mv; float b2=(y<0.?-y*uZ.x:y*uZ.y)+uZ.z; vec4 z=projectionMatrix*vec4(mv.xy,mv.z+b2*iS.x,1.); gl_Position.z=z.z/z.w*gl_Position.w; }`,$v=rn+`uniform sampler2D map; uniform float uE; varying vec2 u0,u1; varying float wt,ag,sd; varying vec4 C; varying vec2 q; void main(){ vec4 a=texture2D(map,u0,-.5), b=texture2D(map,u1,-.5); a.rgb*=a.a; b.rgb*=b.a; vec4 c=mix(a,b,wt); if(c.a<.004) discard; vec3 k=c.rgb/c.a; k*=k; vec4 n=texture2D(uN,q*2.1+sd+vec2(0.,-ag*.12)), n2=texture2D(uN,q*5.3-sd); float g=(n.b*.6+n2.g*.4-.5);
 float al=c.a; al*=smoothstep(-.02,uE>.5?.16:.30+.25*ag,al+g*.55*(.3+ag)*(uE>.5?.35:1.)); al*=1.-smoothstep(uE>.5?.90:.55,1.,ag); k*=1.+g*.55; if(uE>.5){ float h=smoothstep(.30,.80,(k.r-k.b)/(k.r+.002))*smoothstep(.05,.45,k.r); k*=.82+.34*h; k.g*=1.-.16*h; } else k*=C.rgb; al*=C.a; gl_FragColor=vec4(k*al,al);
 #include <colorspace_fragment>
}`,jv="uniform vec3 uP; uniform float uR; varying vec2 q; void main(){ q=position.xy*2.; vec4 mv=viewMatrix*vec4(uP,1.); mv.xy+=position.xy*2.*uR; gl_Position=projectionMatrix*mv; }",tx="uniform vec3 uK; varying vec2 q; void main(){ float r=length(q); if(r>1.) discard; float a=pow(1.-r,1.7); gl_FragColor=vec4(uK*a,1.); }",ex=rn+"attribute vec4 iP; attribute vec4 iV; attribute vec4 iL; attribute vec4 iK; uniform vec3 uS; varying vec2 q; varying float al; void main(){ float s=uT-iP.w; if(s<0.||s>iL.y){ gl_Position=vec4(2.,2.,2.,1.); return; } float a=min(s,iL.x); vec3 p=iP.xyz+iV.xyz*a; p.y-=.5*iL.z*a*a; float b=clamp((s-iL.x)/.30,0.,1.); p.xz+=iV.xz*.11*(1.-(1.-b)*(1.-b)); float hh=max(0.,p.y-iK.x); q=position.xz*2.; float r=iV.w*(1.35+hh*.35); al=(.62/(1.+hh*1.3))*(1.-smoothstep(iL.y-.7,iL.y,s)); vec3 w=vec3(p.x+uS.x*hh*.8,iK.x+.022,p.z+uS.z*hh*.8)+vec3(position.x*2.*r*1.35+iV.w*.5,0.,position.z*2.*r); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",ix="varying vec2 q; varying float al; void main(){ float d=1.-dot(q,q); if(d<0.) discard; gl_FragColor=vec4(0.,0.,0.,al*smoothstep(0.,.7,d)); }",Lo=r=>new se({transparent:!0,depthWrite:!1,blending:Mn,blendEquation:On,blendSrc:os,blendDst:yn,side:Ee,...r}),nx=()=>{let r=new Di(1,1).toNonIndexed(),t=r.attributes.position,e=(i,n,s)=>{let o=Math.sin(i*12.9+n*78.2+s*37.7)*43758.5;return o-Math.floor(o)};for(let i=0;i<t.count;i++){let n=t.getX(i),s=t.getY(i),o=t.getZ(i),a=.66+.5*e(Math.round(n*50)/50,Math.round(s*50)/50,Math.round(o*50)/50);t.setXYZ(i,n*a,s*a*.78,o*a*.9)}return r.computeVertexNormals(),r},Ri=(r,t=1)=>{let e=new K(r);return[e.r*t,e.g*t,e.b*t]},zd={vfx(){if(this.V)return this.V;let r=this.env.uSh.value,t={uT:{value:0},uN:{value:Gv()},uL:{value:new N(-r.x,.95,-r.z).normalize()}},e=this.S,i=new Ie(1,1),n=l=>({...t,...l});t.uPf={value:Od("puff")};let s=l=>{let c=kd[l];return new Wn(i,["iP","iS","iC"],l==="fire"?6:14,Lo({uniforms:n({map:{value:Od(l)},uE:{value:l==="fire"?1:0},uG:{value:new me(c.g[0],c.g[1],c.n,c.as)},uD:{value:new me(c.h,c.up,c.T,c.ex)},uZ:{value:new me(...c.z,0)}}),vertexShader:Zv,fragmentShader:$v}),e,l==="fire"?6.3:6.1)},o=new Ie(1,1);o.rotateX(-Math.PI/2);let a=new Gt(1.5,1.1,1.2,2,2,2);{let l=a.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c),f=l.getY(c),u=l.getZ(c),d=Math.sin(h*9.1+f*17.3+u*5.7);l.setXYZ(c,h*(1+.1*d),f*(1+.12*Math.sin(d*9)),u*(1-.1*d))}a.computeVertexNormals()}this.V={U:t,u:n,t0:this.now,L:[],E:s("earth"),W:s("wall"),F:s("fire"),Q:new Wn(a,["iP","iV","iR","iC","iL"],60,new se({uniforms:n(),vertexShader:tu,fragmentShader:eu}),e,2),H:new Wn(o,["iP","iV","iL","iK"],420,new se({transparent:!0,depthWrite:!1,uniforms:n({uS:{value:new N(1.05,0,.16)}}),vertexShader:ex,fragmentShader:ix,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}),e,1.2),P:new Wn(i,["iP","iV","iS","iC","iK"],700,Lo({uniforms:n(),vertexShader:Vv,fragmentShader:Qv}),e,6.2),D:new Wn(nx(),["iP","iV","iR","iC","iL"],420,new se({uniforms:n(),vertexShader:tu,fragmentShader:eu}),e,2),B:new Wn(new Gt(.16,2,.16),["iP","iV","iR","iC","iL"],160,new se({uniforms:n(),vertexShader:tu,fragmentShader:eu}),e,2),S:new Wn(i,["iP","iV","iC"],260,Lo({uniforms:n(),vertexShader:Wv,fragmentShader:Xv}),e,6.4)};for(let l of"PDBSEWFQH")e.remove(this.V[l].m),e.add(this.V[l].m);return this.V},vWarm(){if(this.V&&this.V.keep)return;let r=this.vfx();this.vL=new xn("#ff8a3a",0,5,1.5),this.vL.position.set(7.15,1,bi),this.S.add(this.vL),this.crDig({x:-60,z:-60,r:.02,d:0,s:1});let t=r.L.length;this.vJet(-60,0,-60,.1,.1,1,[0,0,0]),this.vMark(-60,-60,.1,0,{T:1}),r.keep=r.L.splice(t);for(let e of r.keep)e.m.position.y=-50;for(let e of"PDBSEWFQH")r[e].end=.4;for(let e of["earth","wall","fire","puff"])this.R.initTexture&&Ho[e].image&&this.R.initTexture(Ho[e]);this.R.compile(this.S,this.cam)},vt(r){return(this.now-this.vfx().t0+(r||0))/1e3},vTick(){let r=this.V;if(!r)return;let t=r.U.uT.value=(this.now-r.t0)/1e3;for(let e of"PDBSEWFQH")r[e].tick(t);r.L=r.L.filter(e=>t<e.end?!0:(this.S.remove(e.m),e.m.geometry.dispose(),e.m.material.dispose(),!1))},vPuff(r,t,e,i){let n=this.vfx(),s=this.vt(i.t||0),o=i.T||1.4;n.P.put(s+o,[r,t,e,s],[...i.v||[0,0,0],i.dr??2.6],[i.s0||.1,i.s1||.4,o,Y()],[...i.c,i.a??.8],[i.heat||0,i.up??.12,i.er??.9,i.gy??(this.ground0(r,e)||0)])},vBit(r,t,e,i,n,s,o,a={}){let l=this.vfx(),c=a.g||6.6,h=this.vt(a.t||0),f=.8,u=0;for(let p=0;p<3;p++){let g=t+n[0]*f,A=i+n[2]*f;u=this.wetAt(g,A)>.4&&this.deck(g,A)==null?-.35:this.ground0(g,A),a.wall&&g<kv&&u>1&&(u=0),u+=s*.45;let m=n[1]*n[1]+2*c*(e-u);f=m>0?(n[1]+Math.sqrt(m))/c:.05}let d=f+(a.T||2.2+Y()*1.6);return s>.018&&u>-.2&&l.H.put(h+d,[t,e,i,h],[...n,s*(r==="B"?.7:1.1)],[f,d,c,0],[u-s*.45,0,0,0]),l[r].put(h+d,[t,e,i,h],[...n,s],[Y()-.5,Y()-.5,Y()-.5,(Y()-.5)*(a.sp||26)],[...o,1],[f,d,c,u<-.2?0:.05+Y()*.06]),f},vFlip(r,t,e,i,n,s,o=1,a=1,l=0){let c=this.vfx(),h=this.vt(l);c[{earth:"E",wall:"W",fire:"F"}[r]].put(h+kd[r].T*a,[t,e,i,h],[n,a,Y(),0],[...s,o])},vGlow(r,t,e,i,n,s,o=[1,.4,.09]){let a=new se({transparent:!0,depthWrite:!1,depthTest:!1,blending:Mn,blendSrc:nl,blendDst:os,uniforms:{uP:{value:new N(r,t,e)},uR:{value:i},uK:{value:new N}},vertexShader:jv,fragmentShader:tx}),l=new kt(new Ie(1,1),a),c=this.now;this.vMesh(l,n/1e3+.3,5.5),this.tweens.push(h=>{let f=(h-c)/n,u=s(f)*(1+.13*Math.sin(h*.031)+.1*Math.sin(h*.077+1));return a.uniforms.uK.value.set(o[0]*u,o[1]*u,o[2]*u),f<1})},vSpark(r,t,e,i,n,s=.5,o=4,a=0){let l=this.vt(a);this.vfx().S.put(l+s,[r,t,e,l],[...i,s],[...n,o])},vMesh(r,t,e){return r.frustumCulled=!1,r.renderOrder=e,this.S.add(r),t&&this.vfx().L.push({m:r,end:this.vt()+t}),r},vJet(r,t,e,i,n,s,o,a={}){let l=this.vfx(),c=a.n||13,h=7,f=14,u=[],d=[],p=[];for(let A=0;A<c;A++){let m=(A+Y()*.8)/c*Qn,E=Y(),_=Y()*.05,y=u.length/2;if(!(a.half!=null&&Math.cos(m-a.half)<-.1)){for(let S=0;S<=f;S++)for(let x=0;x<=h;x++)if(u.push(x/h,S/f),d.push(m,E,_),x<h&&S<f){let v=y+S*(h+1)+x;p.push(v,v+1,v+h+1,v+1,v+h+2,v+h+1)}}}let g=new ce;g.setAttribute("position",new Bt(new Float32Array(u.length/2*3),3)),g.setAttribute("uv",new Bt(u,2)),g.setAttribute("id",new Bt(d,3)),g.setIndex(p),this.vMesh(new kt(g,Lo({uniforms:l.u({uP:{value:new me(r,t,e,this.vt())},uQ:{value:new me(i,n,s,0)},uC:{value:new K(...o)},uW:{value:a.water?1:0}}),vertexShader:qv,fragmentShader:Jv})),s,5.8)},vMark(r,t,e,i,n={}){let s=this.vfx(),o=n.wall?2:44,a=[],l=[],c=[],h=[],f=n.wall?n.y:this.ground0(r,t);for(let p=0;p<=o;p++)for(let g=0;g<=o;g++){let A=(g/o*2-1)*e,m=(p/o*2-1)*e;if(n.wall)a.push(wr-.012,n.y+m,t+A),l.push(A,m),c.push(1);else{let E=r+A,_=t+m,y=this.ground0(E,_),S=this.deck(E,_)!=null;a.push(E,y+.017,_),l.push(A,m),c.push(Math.abs(y-f)>.34||!S&&this.wetAt(E,_)>.35||n.deck&&!S?0:1)}if(g<o&&p<o){let E=p*(o+1)+g;h.push(E,E+1,E+o+1,E+1,E+o+2,E+o+1)}}let u=new ce;u.setAttribute("position",new Bt(a,3)),u.setAttribute("loc",new Bt(l,2)),u.setAttribute("ok",new Bt(c,1)),u.setIndex(h);let d=Lo({uniforms:s.u({uQ:{value:new me(i===1?e*.8:e,i&&n.fire||0,Y()*10,this.vt(n.t||0))},uC:{value:new K(...n.c||[.045,.03,.018])},uM:{value:i},uW:{value:n.wall?1:0}}),vertexShader:Yv,fragmentShader:Kv});return d.polygonOffset=!0,d.polygonOffsetFactor=-4,d.polygonOffsetUnits=-4,this.vMesh(new kt(u,d),n.T||0,n.wall?2.4:.75)},dirtC(r=1){let t=new K(this.M.dirt),e=(t.r+t.g+t.b)/3;return[ut(t.r,e*1.1,.42)*r*.92,ut(t.g,e,.42)*r*.92,ut(t.b,e*.86,.42)*r*.92]},vEarth(r,t,e,i){let n=i?1:.76,s=this.dirtC(.92),o=this.dirtC(.42);this.vMark(r,e,1.25*n,0,{});let a=this.dirtC(1.65);this.vFlip("earth",r,t+.02,e,.9*n,a,.96,.86),this.vFlip("earth",r+.05,t+.02,e-.04,.5*n,this.dirtC(1.02),.95,.62,30),this.vGlow(r,t+.15,e,.75*n,190,l=>1.5*(1-l));for(let l=0;l<34;l++){let c=Y()*Qn,h=1.2+Y()*2.6;this.vSpark(r,t+.08,e,[Math.cos(c)*h,.6+Y()*2.4,Math.sin(c)*h],[1.5,.72,.2],.16+Y()*.28,6)}for(let l=0;l<14;l++){let c=(l+Y())/14*Qn,h=(2.6+Y()*1.2)*n;this.vPuff(r+Math.cos(c)*.3,t+.04,e+Math.sin(c)*.3,{t:120,v:[Math.cos(c)*h,.06,Math.sin(c)*h],dr:2.9,s0:.1,s1:(.24+Y()*.12)*n,T:1.6+Y()*.9,c:this.dirtC(.95+Y()*.25),a:.5,up:.04,er:1.2})}for(let l=0;l<(i?110:64);l++){let c=Y()*Qn,h=(.5+Y()*2.1)*n,f=(1.7+Y()*3)*n,u=.007+Math.pow(Y(),3.2)*.062*n,d=[Math.cos(c)*h,f,Math.sin(c)*h],p=this.vBit("D",r+Math.cos(c)*.1,t+.08,e+Math.sin(c)*.1,d,u,l%4?this.dirtC(.36+Y()*.25):Ri("#7d786c",.6));if(u>.045)for(let g=1;g<6;g++){let A=g*.075;A<p&&this.vPuff(r+d[0]*A,t+.08+d[1]*A-3.3*A*A,e+d[2]*A,{t:A*1e3,s0:u*.8,s1:u*2.6,T:.55,c:s,a:.42,up:0,er:1})}}},vWall(r,t,e){let i=e?1:.76,n=wr-.03,s=Ri("#8f8774",.8),o=Ri("#b5ac98",.8);if(r=Math.min(r,Ov+.1),!this.wallDown){let a=ee(r+(Y()-.5)*.36,.75,1.35),l=t+(Y()-.5)*.44;this.vMark(0,l,.8*i,2,{wall:1,y:a,c:[.05,.042,.034]});let c=this.S.children[this.S.children.length-1];(this.wMk=this.wMk||[]).push(c),this.wMk.length>8&&this.S.remove(this.wMk.shift())}this.vFlip("wall",n,r,t,1.05*i,s.map(a=>a*1.18),.94,.9),this.vFlip("wall",n-.02,r-.05,t+.12,.55*i,o,.85,.66,40),this.vGlow(n-.1,r,t,.8*i,170,a=>1.6*(1-a));for(let a=0;a<54;a++){let l=Y()*Qn,c=1.4+Y()*3.8;this.vSpark(n-.06,r,t,[-.8-Y()*3.4,Math.sin(l)*c*.8+.6,Math.cos(l)*c*.8],[1.6,.85+Y()*.35,.28],.22+Y()*.42,5)}for(let a=0;a<14;a++)this.vPuff(n-.08-Y()*.12,r-.15-Y()*.3,t+(Y()-.5)*.8*i,{gy:-.1,t:300+Y()*900,v:[-.12-Y()*.2,-.3-Y()*.5,(Y()-.5)*.25],dr:.5,s0:.07,s1:.2+Y()*.12,T:1.3+Y()*.7,c:o,a:.42,up:-.28,er:1.1});for(let a=0;a<(e?11:6);a++)this.vBit("Q",n-.06,r+(Y()-.5)*.35,t+(Y()-.5)*.4,[-(.5+Y()*1.9)*i,.4+Y()*1.8,(Y()-.5)*2*i],(.04+Y()*.045)*i,Ri(["#a59c8a","#8d8574","#b3a48a"][a%3],.62),{wall:1,sp:13,T:3+Y()*2});for(let a=0;a<(e?84:50);a++){let l=.009+Math.pow(Y(),2.6)*.082*i;this.vBit("D",n-.05,r+(Y()-.5)*.35,t+(Y()-.5)*.35,[-(.5+Y()*2.6)*i,.2+Y()*2.3,(Y()-.5)*2.8*i],l,Ri(["#8f8878","#a79f8c","#6f695c"][a%3],.62),{wall:1})}},vWater(r,t,e){let i=e?1:.8,n=[.3,.36,.34],s=[.62,.7,.68];this.vJet(r,-.12,t,.36*i,1.5*i,1.15,n,{water:1}),this.vJet(r,-.12,t,.18*i,2.3*i,1.25,n,{water:1,n:7});for(let o=0;o<26;o++){let a=Y()*Qn,l=(.3+Y()*1.5)*i;this.vPuff(r+Math.cos(a)*.1,0,t+Math.sin(a)*.1,{gy:-.13,t:Y()*120,v:[Math.cos(a)*l,(.8+Y()*2.4)*i,Math.sin(a)*l],dr:2.8,s0:.07,s1:.26+Y()*.2,T:.9+Y()*.8,c:s,a:.24,up:-.1,er:1.2})}for(let o=0;o<50;o++){let a=Y()*Qn,l=.4+Y()*1.6;this.vSpark(r,-.05,t,[Math.cos(a)*l,1.6+Y()*3.2,Math.sin(a)*l],[.3,.36,.36],.6+Y()*.4,6.4)}},vFall(r){let t=Ri("#8f8774",.84),e=Ri("#a89f8c",.72);(this.wMk||[]).forEach(i=>this.S.remove(i)),this.wMk=[];for(let[i,n,s,o,a]of[[1.35,-.22,1,0,1.1],[.95,.26,1.05,170,1.15],[1.5,.1,1.1,380,1.3],[.6,-.05,.9,620,1.1]])this.vFlip("wall",wr-.05,i,r+n,s,o>300?e:t,.92,a,o);this.vFlip("earth",wr-.55,0,r,.85,t,.85,1.3,760);for(let i=0;i<26;i++)this.vBit("Q",wr-.06,.3+Y()*1.4,r+(Y()-.5)*.8,[-(.4+Y()*2),.3+Y()*1.4,(Y()-.5)*1.4],.045+Y()*.055,Ri(["#a59c8a","#8d8574","#b3a48a"][i%3],.62),{wall:1,sp:11,t:Y()*650,T:3+Y()*2});for(let i=0;i<120;i++){let n=.2+Y()*1.5,s=.01+Math.pow(Y(),2.2)*.085;this.vBit("D",wr-.05,n,r+(Y()-.5)*.95,[-(.5+Y()*2.4)*(.5+n*.5),.1+Y()*1.9,(Y()-.5)*1.8],s,Ri(["#8f8878","#a79f8c","#6f695c"][i%3],.6),{wall:1,t:Y()*700})}},vWood(r,t,e,i,n,s=1){for(let o=0;o<i;o++){let a=.018+Math.pow(Y(),1.8)*.085*s;this.vBit("B",r+(Y()-.5)*.12,t+(Y()-.5)*.7,e+(Y()-.5)*1,[n[0]*(.6+Y()*2.4)+(Y()-.5)*.8,.6+Y()*2.5,n[1]*(.6+Y()*2.4)+(Y()-.5)*2.4],a,Ri(["#8a6442","#5a3f2a","#b08a5e"][o%3],.7),{sp:20})}},vGate(){this.vFlip("wall",7.62,.75,bi,.8,Ri("#97886f",.74),.9,.9),this.vFlip("earth",7.62-.25,.07,bi,.55,Ri("#97886f",.7),.85,.8,60);for(let t=0;t<12;t++){let e=Y()*Qn;this.vPuff(7.62,.45+Y()*.6,bi+(Y()-.5)*.9,{gy:.05,v:[-(.8+Y()*2.6),.15+Y()*.9,(Y()-.5)*2.2],dr:2.9,s0:.12,s1:.42+Y()*.3,T:1.8+Y()*1.4,c:Ri(["#8a7860","#97886f"][t%2],.72),a:.58,up:.1})}this.vWood(7.62,.7,bi,64,[-1,0],1.15);for(let t=0;t<26;t++)this.vSpark(7.62,.7+Y()*.5,bi+(Y()-.5),[-1-Y()*3,Y()*2.4,(Y()-.5)*3],[1.5,.8,.3],.3+Y()*.4,5)},vCharge(r,t,e,i=1){let n=this.ground0(r,t),s=[-e[1],e[0]];for(let[o,a,l,c]of[[.34,0,.36,0],[.1,-.42,.29,45],[.1,.42,.29,60],[.66,-.12,.3,120],[.62,.2,.27,150]])this.vFlip("earth",r+e[0]*o+s[0]*a,n+.02,t+e[1]*o+s[1]*a,l*i,this.dirtC(1.7),.66,.62,c);for(let o=0;o<30;o++){let a=o/29*2-1,l=.55-Math.abs(a)*.95,c=(2.6-Math.abs(a)*1.1+Y()*.6)*i;this.vPuff(r+e[0]*l*.5+s[0]*a*.55,n+.05,t+e[1]*l*.5+s[1]*a*.55,{t:Y()*70,v:[e[0]*c+s[0]*a*1.7,.25+Y()*.75*(1-Math.abs(a)),e[1]*c+s[1]*a*1.7],dr:3.2,s0:.09,s1:(.27+Y()*.2)*i,T:1.2+Y()*.9,c:this.dirtC(.75+Y()*.35),a:.66,up:.08,er:1})}for(let o=0;o<40;o++){let a=(Y()-.5)*2.2,l=.8+Y()*2.6,c=[e[0]*Math.cos(a)+s[0]*Math.sin(a),e[1]*Math.cos(a)+s[1]*Math.sin(a)];this.vBit("D",r+s[0]*(Y()-.5)*.9,n+.08,t+s[1]*(Y()-.5)*.9,[c[0]*l,1.2+Y()*2.4,c[1]*l],.012+Math.pow(Y(),2)*.034,this.dirtC(.34+Y()*.2))}for(let o=0;o<13;o++)this.vBit("B",r+s[0]*(Y()-.5)*.9,n+.35,t+s[1]*(Y()-.5)*.9,[e[0]*(.4+Y()*1.6)+(Y()-.5),1.5+Y()*2,e[1]*(.4+Y()*1.6)+(Y()-.5)],.045+Y()*.07,Ri("#8a6846",.75),{sp:18});for(let o=0;o<34;o++){let a=(Y()-.5)*1,l=Y()*Qn,c=1+Y()*2.4;this.vSpark(r+s[0]*a,n+.32+Y()*.15,t+s[1]*a,[e[0]*1.2+Math.cos(l)*c,Y()*2.2,e[1]*1.2+Math.sin(l)*c],[1.6,1,.42],.2+Y()*.3,5,Y()*160)}},vOil(r){let t=this.ground0(r,bi),e=this.now,i=820;for(let s=0;s<170;s++)this.vPuff(7.74,1.93,bi+(s%3-1)*.42+(Y()-.5)*.035,{gy:-9,t:s/170*640,v:[-.62-s%3*.1-Y()*.08,-.15,(Y()-.5)*.05],dr:.15,s0:.045,s1:.052,T:.95,c:[.04,.026,.013],a:1,up:-1.95,er:.35});for(let s=0;s<14;s++)this.vPuff(r+(Y()-.5)*.9,t+.2,bi+(Y()-.5)*1.1,{t:500+Y()*500,v:[0,.3,0],s0:.1,s1:.4,T:1.2,c:[.42,.41,.39],a:.16,up:.5,er:1.1});this.vMark(r,bi,1.15,1,{t:430,fire:(i-430)/1e3,deck:1,T:26});let n=!1;this.tweens.push(s=>{let o=s-e;if(!n&&o>=i){n=!0,zv("splash",.6),this.shake(.05,260),this.vL==null&&(this.vL=new xn("#ff8a3a",0,5,1.5),this.vL.position.set(r,1,bi),this.S.add(this.vL)),this.vFlip("fire",r-.08,t+.02,bi,1.24,[1,1,1],1,1),this.vGlow(r-.1,t+.45,bi,2.7,4500,a=>a<.04?a*25*1.35:1.35*Math.pow(1-st(.55,1,a),1.2));for(let a=0;a<60;a++)this.vSpark(r+(Y()-.5)*.9,t+.15,bi+(Y()-.5)*1,[(Y()-.5)*1.4,.9+Y()*2.4,(Y()-.5)*1.4],[1.7,.62,.12],.7+Y()*1,.8,Y()*1800)}return n&&o<4e3&&Y()<.3&&this.vSpark(r+(Y()-.5)*1,t+.2,bi+(Y()-.5)*1.1,[(Y()-.5)*.8,.8+Y()*1.3,(Y()-.5)*.8],[1.7,.62,.12],.9+Y()*1,.3),this.vL&&(this.vL.intensity=n?Math.max(0,3.2*(1-(o-i)/3900))*(.85+.15*Math.sin(s*.03)+.1*Math.sin(s*.071)):0),o<5600})}};var sc={s:{n:699,c:[275,161],s:[4096,1904],d:"aQu+AXQADwA6AIEApwu+AXQADwA6AIEAwgJEAnMAEAA8AIAAAgNEAnMAEAA8AIAAAghEAnMAEAA8AH8AAgPIAnQAEQA7AH0AqgrIAnQAEQA7AHwA6QrIAnQAEQA6AHwACQJJA3UAEQA5AHsARgJJA3UAEAA4AHsArQxJA3UAEAA4AHoAMQxJA3QAEAA6AHoAsQtJA3IAEAA8AHoADwFJA28AEAA8AHsAZwrIAmwAEAA/AHwAjQBJA24AEQA9AHsATwFJA3EAEQA6AHsAvQJJA3UAEQA2AHsAEwRJA3gAEQAzAHsAowNJA3gAEQA0AHsAMQNJA3cAEQA1AHsAggJJA3YAEAA3AHsAZAvIAnYAEAA3AHwAJA1EAnUAEAA5AH4AXwy+AXQADQA4AIEAfwNEAnQADQA4AIAAuwNEAnQADQA4AIAA9wNEAnQADgA4AIAAmwy+AXQADQA4AIEA1wy+AXQADQA4AIEACAo7BU4AFwCLAHEAlwo7BU4AFwCLAHEAJgs7BU4AFwCLAHEAYAOyBU4AGACLAHAA7wOyBU4AGACLAHAAfgSyBU4AGACLAHAAPQ5JA04AGACLAHkAuARJA00AGACLAHoAxwXIA00AGQCLAHgAXwlFBE0AGgCLAHYADQnBBE0AGwCLAHQAJQU7BU0AHACLAHIAtQs7BU4AGwCLAHEAIAGyBU8AGgCKAHEARAw7BU8AGQCLAHEA0ww7BVAAGACLAHEAhgmyBVEAGACKAG8ADQWyBVIAGACLAHAA5Q2yBVIAGQCKAG4AiggnBlIAGgCKAGwAuw4nBlIAGwCLAGoArQSZBlIAGwCKAGkAmQuZBlEAGwCLAGcAHgSZBlAAGgCLAGkAFAqyBVAAGQCKAG8AVgHBBE4AGACLAHUAYg07BU4AFwCLAHEAtAU7BUwAFgCLAHIA5QHBBEgAEwCLAHUAVgbIA0MAEACKAHgAzA5JAz8ADwCJAHkAWQ9JAz0ADgCJAHkA5AbIA0IADwCJAHgA0AY7BVMAFQCIAHIAkQCZBmYAHgCHAGoAeQqZBmsAIwCMAGcA6AmZBmsAIwCNAGcAGgeZBmsAIgCNAGgAqweZBmsAIgCNAGgACQuZBmsAIwCMAGcAtwyZBmsAIwCJAGcAywiZBmYAIQCJAGgASg8nBl8AHgCLAGoAhAUnBlkAGwCLAG0A9wiyBVMAGQCLAG8AnAWyBU8AGACLAHAA8Q07BU4AFwCLAHEAgA47BU4AFwCLAHEAeAk7BUsAFwCMAHEAKwayBUYAGACLAHAAogqyBUAAGQCKAG8Acw6yBTsAGgCKAG4AAQ+yBToAGgCKAG4AAgCZBkUAHQCLAGoAKAyZBloAIQCLAGcAHAwnBmkAHwCPAGsAugMnBmkAHgCVAG0AhgInBmkAHgCWAG0AIAMnBmoAHgCWAG0AUwQnBmoAHgCVAG0A7AQnBmkAHgCUAG0AiAsnBmkAHwCQAGsAKw4nBmcAIACMAGoAPAiZBmEAIQCLAGgArwwnBloAHQCLAGsAVQ2yBVMAGgCMAG4AugayBU8AGACLAHAADw87BU4AFwCLAHEAAgCyBU4AFwCLAHEAQwY7BUwAFgCJAHIAAgA7BUkAFQCHAHMAJwrBBEgAEwCEAHQA7glFBEQAEQCDAHYAdQpFBEYAEQCDAHYAnAnBBEkAEwCHAHQA/w7BBEwAFQCKAHMAkQCyBU4AFwCLAHEAtwFFBFYAEQBxAHcALAJFBFkAEQBnAHcA1gvBBFkAEwBWAHQArgGyBVIAFQBWAHEACAKyBVMAFQBVAHEA2QE7BVkAEwBcAHMAewPBBFQAEgBvAHUA+gLBBFAAEgB9AHUAdALBBE8AEgCCAHUA/ApFBFkAEQB9AHYAjQA7BVkAEwB9AHMAXAc7BVkAFQB+AHIAAgAnBlgAGACAAG4AEwYnBlMAGQCIAG0A6wEnBkcAGQCXAG0ApwDBBDUAHACrAHUA3g2mACAAGwDAAIUA5A5EAg8AJACyAH0AOwEnBgcANACsAG0AKQMHBwYAPgCrAGMAAgAHBwUAPACuAGUADwEHBwQAPQCtAGQA6wYHBwIAQACxAGEAoAcHBwIAQACvAGEAJQ/IA2wAEABAAHgAaQ/IA2wAEABAAHgAAgBFBGwAEAA/AHgAmw7IA2oAEABBAHgADw7IA2kAEABCAHgANg3IA2YAEABFAHgAfw3IA2UAEABFAHgA6wzIA2MAEABHAHgAnwzIA2EAEABIAHgAWAZFBGAAEQBJAHcAvAVFBF8AEQBKAHcAKw3BBGwAEwBAAHQAPg0nBmoAHQBNAGsAwAEHB2oAJgBVAGQANgQHB2oAJwBWAGMADAUHB2oAKABXAGIAGQIHB2oAJQBVAGQAhwg7BW0AFgBEAHIAcQ6ZBmoAKgBWAGYAyw6ZBmoAKgBVAGYAnQ2ZBmoAKQBSAGcAWAmZBmoAKABOAGgAkAWZBmoAJwBKAGkAjw0nBmoAJQBKAGsA3Q0nBmoAJQBKAGsAcAonBmoAJABKAGwAvgonBmoAJABKAGwA3gWZBmoAJwBKAGkAZwUHB2oALgBUAGIAvgoHB2oANQBfAFsAwgsHB2oANwBiAFkAKAwHB2oAOABiAFgAjgwHB2oAOABiAFgAXgsHB2oANgBgAFoA5AkHB2oAMwBeAF0AUwgHB2oAMABcAGAA2AMHB2oALQBaAGMAtAAHB2oAKwBXAGUA3we+AVMAEABiAIEAKA6+AVMAEABiAIAAjg6+AVMAEABiAIAA7QlEAlMAEQBiAH4Amg9EAlMAEQBiAH0AsQXIAlMAEQBiAHwAFwbIAlMAEQBiAHwAKg7IAlMAEQBiAHsAygVJA1MAEABiAHoAMAZJA1MAEABiAHoAlgZJA1MAEABiAHoAAgDIA1MAEABiAHkAfQtFBFMAEQBiAHYA7gPBBFMAEQBiAHUADgE7BVMAEgBiAHMArwrBBFMAEgBiAHQAVATBBFMAEgBiAHUAlwJFBFMAEQBiAHcAkA7IAlMAEABiAHsAAgDIAlMAEABiAH0ATQ2+AXAAEAA1AIEAHAVEAnAAEAAyAIAAiAVEAnEAEAAuAIAAsQ5EAnEAEQAvAH4AsgPIAnEAEQAyAH0A2gvIAnEAEQA1AHwAJwvIAnEAEQA5AHwAjQFJA3EAEQA6AHsAbwxJA3EAEAA6AHoA8QtJA3AAEAA8AHoALwtJA3AAEAA9AHoAfwPIA3AAEAA6AHkARQ5FBG4AEQA5AHYAngbBBHEAEQA3AHUAYAM7BXEAEgA2AHMAHQ7BBHEAEgA1AHQAMQjBBHEAEgAzAHUA8AhFBHEAEQA0AHcA2wNJA3EAEAA0AHsAegPIAnAAEAA0AH0ASgRJA3MAFQAzAHsAjwXIA3MAFgA0AHkARQBFBHQAFwA0AHgAAgDBBHQAGAA0AHYAOgDBBHMAGAA0AHYA2QbBBHIAGAA2AHUAgg5FBHIAFwA5AHYAyQ1FBHIAFgA6AHYABw5FBHIAFQA6AHYAvw5FBHIAFQA4AHYAhwfBBHMAFgA1AHUAfgQ7BXMAFwA0AHMAuQKyBXMAGAA1AHEAHQ2yBXQAGAA0AG8AcgyyBXMAGAA1AG8AyQAnBnIAGAA1AG4A8gKyBXIAFgAzAHEAtgQ7BXIAFQA0AHMA+QfBBHIAFQA0AHUAKAlFBHIAFQAzAHcAvwUHB2UAJwBHAGIACgYHB2UAJgBHAGIAVQYHB2UAJwBHAGIAoAYHB2UAJwBHAGIAKg2mAGwAEABDAIYAUQE1AWwAEABEAIUA1QY1AWsAEQBFAIQAiQW+AWsAEQBFAIIAAgBEAmsAEQBFAIAAQAtEAmsAEgBFAH4AewjIAmsAEgBFAHwAAgBJA2wAEgBDAHsASAlJA2wAEQBDAHoAyA3IA2wAEQBDAHgADQnIAmwAEABDAHwAOAdEAm0AEABCAH8AnAq+AW0AEABCAIEAOQJEAm0AEABBAIAAfgJEAm4AEABAAIAAvgLIAm4AEQBAAH0ASQBJA24AEQBAAHsAvALIA24AEgBAAHkArQ/IA24AEgBAAHgA4A7IA20AEgBBAHgApQHIA20AEQBCAHkAMgLIAm0AEQBCAH0AlABEAmwAEQBDAIAAQQ41AWwAEQBDAIMA2wBEAm0ADABCAIAAIQFEAm0ADABCAIAAZwFEAm0ADABCAIAA4gq+AW0ACwBCAIEArQFEAm0ADABCAIAA8wFEAm0ADABCAIAAzgfIA1kAGQBXAHgAKQjIA1kAGQBXAHgAhAjIA1kAGQBXAHgAWQNFBFkAGgBXAHcAtANFBFkAGgBXAHcADwRFBFkAGgBXAHcAfQbIAloAHgBXAHwAWAdJA1oAHwBXAHoA/QJFBFkAIABYAHcAegvBBFkAIQBYAHQASQeyBVkAIgBYAHAAnwYnBlkAIgBYAG0AGAknBlkAIQBYAGwAHAGZBloAIABXAGoAdwGZBlsAHwBVAGoA3gc7BVsAHgBVAHIAXAvIA1sAHQBVAHgAxARFBFsAHQBVAHcAMAzBBFwAHgBUAHQAYQKyBVwAHwBUAHEA+wYnBlwAIABUAG0A0AGZBlwAIQBUAGoAJA+ZBlsAIQBVAGYARA2ZBlsAIABVAGcAkQuyBVsAHwBVAG8AQgxFBFoAHwBXAHYA3wjIA1kAGQBXAHgA/AZJA1gAFwBYAHoAaADIAlYAEgBaAH0ARQi+AVQADABbAIEAlgk1AVIACABbAIMANgQ1AVEABgBbAIQA9Qk1AVUACABaAIMAUA++AV8AEABUAIAALQjIAmsAGQBKAHwArQhJA3EAHgBKAHoA+whJA3MAHgBJAHoABQzIA3MAIABJAHgAUgzIA3MAIABJAHgACgZFBHEAIQBKAHcAdAXBBG4AIgBMAHUANwg7BWoAJABMAHIA+QeyBWUAJQBOAHAAOQI7BWAAIQBRAHMAHAXBBFwAHQBUAHUAOgnIA1kAGgBXAHgAlQnIA1kAGQBXAHgA8AnIA1kAGQBXAHgAcQfIA1cAGQBZAHgA4wtFBFUAGgBbAHYAugTBBFIAGwBeAHUAFQvBBE8AGwBhAHQAdAE7BU8AHABhAHMAMAuyBVUAIgBdAG8AfQKZBmMALABQAGoA0QKZBm4ALwBQAGoAyQknBnIALgBQAGwA/QcnBnIALgBQAG0AUwcnBnIALgBRAG0AqAcnBnIALgBRAG0AHQonBnIALgBPAGwAKAKZBm4ALwBRAGoAOwWZBmoALwBRAGkAdAknBmUAKgBRAGwApQeyBWEAJABQAHAAiAzBBF0AHwBTAHQAagRFBFoAGwBWAHcASwrIA1kAGQBXAHgApgrIA1kAGQBXAHgAswdJA1gAFwBWAHoA2AbIAlcAFQBVAHwApAi+AVYAEABWAIEArgWmAFQACQBXAIgAzwumAFUACwBWAIYA/gi+AVYAEABWAIEA9g7IAlgAFgBXAHsAAQvIA1kAGQBXAHgAKQymAGIACgBTAIYA1wymAGQACABPAIYAkgU1AWMABgBNAIQAOwW+AWMABQBKAIIA8g01AWMABQBLAIMAhQY1AWMABgBMAIQAqwA1AWEACABPAIUA/A6mAF0ACgBUAIUAog6mAFsACwBWAIUAUAWmAFwABwBaAIgAFgumAFwACABaAIYAtgqmAFsACQBcAIYA0QM1AVoACgBhAIQAIgk1AVYACQBwAIMAwQICAFIABQB9AJIAAgACAE4AAQB8AKAAggACAEoABAB8AJ0ANgICAEAADwCHAJIARQI1AToAHQCNAIQAHgXIAjgAJQCPAHwAugVEAjgAIgCPAH8AwAa+ATkAIACOAIEAUge+AT4AIACJAIEAnQC+AUEAHwCGAIIAnAmmAHMACgAwAIcA0AmmAHMACgAwAIcA8AamAHMACQAwAIgAJAemAHMACQAvAIgAIwSmAHIACAAwAIkAhAOmAHEACAAxAIkAuQOmAHEABwAxAIkA7gOmAHAABwAxAIkA9QKmAHAABgAxAIoAiQKmAG8ABgAyAIoAvwKmAG8ABgAyAIoAcQ81AXMADwAxAIMAbw3BBHMAIQA2AHQAfQ+ZBnMAMQA8AGYAcgIHB3MAMwA8AGQAkAQHB3MANAA9AGMA8w2ZBnMALwA7AGcAgQRJA3QAGAAzAHsA7gIHB3IALwA3AGQAsgIHB3EALwA4AGQAvQ+ZBnAALQA5AGYAMg6ZBm4ALAA7AGcAZwOZBm0AKQA8AGoADAsnBmsAJwA+AGwAhgAnBmoAJQA/AG4A6guyBWkAJABAAG8ALgyyBWkAJABAAG8AJQOZBmsAKQA+AGoAswgHB3AAMwA5AGAAIQsHB3MAPgA5AFsAKgkHB3MAQAA6AF8AaAkHB3MAQQA6AF8ApgkHB3MAQQA6AF8ARgoHB3MAPwA5AF0A9AwHB3MAOwA4AFgAgwoHB3MANwA3AFwA8AgHB3MAMwA2AGAA0QQHB3IAMAA3AGMAHgmmAGMAEAA9AIcAmQE1AWMAEAA8AIUAiA41AWMAEQA8AIMAKAu+AWMAEQA9AIEAfgdEAmMAEQA+AH8A3wnIAmMAEgBAAHwAVAnIAmMAEQBCAHwAjwlJA2MAEQBCAHoA1QlJA2MAEABCAHoA0gtEAmMAEABCAH4AVAq+AWMAEABEAIEASwBEAmMAEABFAIAAiQtEAmMAEQBFAH4AxAjIAmMAEQBFAHwAXAHIA2MAEgBFAHkA8QZFBGMAEgBFAHcAOw1FBGMAEgBEAHYAGwpJA2MAEQBCAHoAGAxEAmMAEQBBAH4A0gW+AWMAEAA/AIIABAqmAHEAEAAvAIcAEwI1AXEAEAAuAIUApg81AXEAEQAuAIMA9Q2+AXEAEQAvAIEAJwlEAnEAEQAwAH8AvQzIAnEAEgAyAHwAhQzIAnEAEQA0AHwAXQ1JA3EAEQA0AHoAlQ1JA3EAEAA0AHoA1Q1EAnEAEAA0AH4AEw2+AXEAEAA2AIEAMwREAnEAEAA3AIAAYQ1EAnEAEQA3AH4AnwvIAnEAEQA3AHwA+wPIA3EAEgA3AHkABwhFBHEAEgA3AHcA+w5FBHEAEgA2AHYAzQ1JA3EAEQA0AHoADQ5EAnEAEQAzAH4Aiwa+AXEAEAAxAIIAEwzIAnIAGQA1AHwA5ATIA3IAGgA1AHkANQ9FBHIAHAA2AHYAEwfBBHIAHAA2AHUAmgM7BXIAHAA1AHMA0wM7BXIAGwA1AHMAjw7BBHIAGQA0AHQAVg7BBHEAGAA1AHQADAQ7BXEAFwA1AHMAxw7BBHIAFwA0AHQAtwhFBHIAGAA1AHcAqQ3BBHIAGgA2AHQAzwg7BXIAGwA2AHIASwiyBXIAGwA2AHAAhQiyBXIAGwA2AHAAqwyyBXIAGgA1AG8A5AyyBXIAGQA1AG8ARQQ7BXEAFwA1AHMAqQ9FBHEAFwA1AHYAfQBFBHIAGAA0AHgALAaZBnEAJwA6AGkApwOZBnEAJgA6AGoAagaZBnEAJwA6AGkAqgmZBnEAKAA6AGgA2QE1AXIABQA2AIUAWgc1AXIABgA1AIQAyA41AXIABwA1AIMAhg2+AXMABwA0AIEARA5EAnQACAAzAH4Aew5EAnUACAAyAH4A8QhEAnUACAAyAH8Avg2+AXUACAAzAIEAAQ81AXQABwA0AIMAcQ2mAHQABgA0AIYAtwamAHQABQA1AIgAfwCmAHMABAA2AIsACg8CAHMAAwA3AIwARQ8CAHMAAwA3AIwAzg4CAHMAAwA4AIwATAKmAHIABAA5AIoAXwmmAHIABAA5AIcAHgc1AXMABAA4AIQAbgREAnMABQA3AIAAQghEAnMABQA3AH8AqQREAnMABQA2AIAAUga+AXQABQA1AIIAOQ81AXQABQA0AIMAkwc1AXMABQA1AIQAzAc1AXMACAA1AIQABQg1AXMACAA1AIQAPgg1AXMACAA1AIQAdwg1AXMACAA1AIQAsAg1AXMACAA1AIQA6Qg1AXMACAA1AIQApQG+AXgAEABQAIIArQs1AXgADwBQAIMA+QG+AXgAEABQAIIAWAm+AXgAEQBQAIEArAm+AXgAEQBQAIEAAAq+AXgAEQBQAIEACQamAHIABABXAIgAFAimAG8ABQBZAIcAVwemAG0ABgBbAIcA9A6+AXAABwBYAIAAMQfIAnQACABUAHwATQZEAnkACABPAH8AmAS+AXsABwBOAIIA/gA1AXoABwBPAIUAZAamAHoABgBPAIgA3wsCAHsABABPAI0AMgwCAHsABABPAI0AMwsCAHkABABSAI0AiQsCAHkABQBSAI0AVwA1AXsABwBQAIUAUwpEAnsACABQAH4AaADIA3oACABRAHkAiQfIAnkACABRAHwAqA++AXcABwBTAIAAUwo1AXUABgBUAIMAcQimAHMABQBWAIcATQK+AXgAEABQAIIAqQw1AXgAEABPAIMAAQw1AXYAEABQAIMAWAs1AXMAEABRAIMAqwo1AXAAEABTAIMAAgs1AW8AEABSAIMAlQQ1AXEADwBTAIQA9QGmAHYACwBTAIoAEQ4CAHUABgBbAIwA0gQCAHQAAQBfAI8AQgMCAHQAAQBgAI8ApgMCAHQAAQBgAI8ACgQCAHQAAQBgAI8AbgQCAHQAAgBgAI8ANQUCAHUAAwBeAI8AZQYCAHYABQBbAI4AcA4CAHUACABaAIwAKgOmAHYACwBWAIkAVA+mAHgADgBSAIUAVQw1AXgAEABQAIMAoQK+AXgAEABQAIIA9QK+AXgAEABQAIIA/Aw1AXgAEABPAIMA6gS+AXgAEQBNAIIAog01AXcAEABMAIMA4wU1AXQADwBNAIQAQAU1AXMADwBOAIQANAY1AXgAEABNAIQA3AoCAHgACQBTAI0AGgoCAHAABQBhAI0ASAkCAG0AAwBlAI0AsQkCAG0AAwBlAI0AdAgCAG0AAwBmAI0A3ggCAG0AAwBmAI0AlwUCAG4AAwBlAI4AAAYCAHAABABhAI4AxAYCAHQABgBbAI4AfwoCAHQACABZAI0AmwGmAHUACwBWAIoAqg+mAHcADgBSAIUA7AQ1AXgADwBQAIQASQO+AXgAEABQAIIAnQO+AXgAEABQAIIARQS+AXkAEQBPAIIAywimAHkADABPAIcAgAymAHQADgBTAIYAtgemAGsADwBaAIcAdAumAG4ADwBXAIYAAgA1AXUADwBRAIUATw01AXgAEABPAIMA8QO+AXgAEABQAIIAqg0CAG8ABgBjAIwAmgcCAGsABgBpAI0AMg0CAGEACQB0AIwAuQCmAFsADQB6AIoAAgCmAFwACwB5AIsAIwcCAGIACQBzAI0ABwgCAGoACABpAI0ANwGmAHAACgBgAIoA7wSmAHEADABdAIgAVAM1AW4ADQB5AIQA1gI1AW0ADQB6AIQANwqmAGwADQB7AIYAJwG+AWwAEQB6AIIARwVJA2cAGQB/AHoAWwlEAlYAEQCOAH4AVwSmAE4ABwCUAIgAAgECAEsAAwCVAJkAmwECAEgADgCXAJMAAgC+AUgAHwCXAIIAGwFFBEgAKgCYAHcA8wzIAkgAJgCYAHsA6APIAkgAJQCXAHwAjw3IAkgAJgCXAHsAgwTIAkgAJQCXAHwA7gQ7BXIAHgAzAHMAQQk7BXIAHwAzAHIACQk7BXEAHwA0AHIAKQOyBXEAIQAzAHEAvwiyBXAAIgA0AHAAAgEnBm8AJAA1AG4AUQgnBm4AJgA1AG0ATgsnBm0AJwA2AGwA5QOZBm0AKQA1AGoAqAaZBm0AKgA1AGkA4QaZBm0AKgA1AGkAaAjBBHQAHwAzAHUAqQ2mAHwADwAxAIYAgA8CAHwABwA1AIwAhQwCAHwABgA2AI0AvwwCAHwABgA2AI0A+QwCAHwABwA1AI0AUgVEAnkAEwAyAIAAAAPIA3sAHQA8AHkAQAPIA3sAHQA7AHkAvQPIA3sAHQA6AHkAQghFBHsAHwA3AHcAbw9FBHoAIAA2AHYAnwjBBHoAIQAzAHUAcgDBBHkAIAAxAHYAtQBFBHkAHgAvAHgA6ABFBHkAHgAvAHgA1gjBBHoAIQAzAHUAywFJA3sAGwA6AHsA6wHIAnkAGQBDAH0AxgDIAngAGQBGAH0AEAHIAngAGQBFAH0AWQHIAngAGQBFAH0AogHIAngAGQBFAH0AeALIAnkAGQBCAH0AIwrIAnoAGgBAAHwAzgBJA3sAGwA9AHsAcAtJA3sAHAA9AHoADQhJA2wADwBMAHoAXQhJA2wAEABMAHoAvQDIA2wAEABMAHkAHQVFBGwAEABMAHcAxAXBBGwAEQBMAHUAnQxFBGwAEQBMAHYAtQvIA2wAEQBMAHgAUQ/IAmwAEABMAHsA3gfIAm0AEABLAHwApwpEAm8AEABJAH4AoAZEAnAADwBIAH8A7AZEAnAAEABIAH8A9ApEAnAAEABIAH4AoQ/IAnAAEABIAHsApQZFBHAAEQBIAHcA3wzBBHAAEQBIAHQAjgI7BW8AEQBJAHMA7QxFBG4AEABKAHYAbQVFBG0AEABLAHcADQHIA20AEABLAHkA6wHIA2wAEABCAHkAYQpJA2wAEABCAHoAMQLIA2wAEABCAHkAOgdFBGwAEABCAHcAFAbBBGwAEQBCAHUAgw1FBGwAEQBCAHYAVQ7IA2wAEQBCAHgApwpJA2wAEQBCAHoAmgnIAm0AEABBAHwAXQxEAm8AEAA/AH4AoAxEAnAAEAA+AH4AwAdEAnAAEAA+AH8A4gxEAnAAEAA+AH4A7QpJA3AAEQA+AHoAxQdFBHAAEQA+AHcAHgM7BXAAEgA+AHMA2wI7BW8AEQA/AHMAWgbBBG4AEQBAAHUAgAdFBG0AEABBAHcAdwLIA20AEABBAHkA9wJJA3EADQA2AHsAagNJA3IADAA1AHsA6QxJA3IADAA2AHoANgTIA3IADAA2AHkAcATIA3IADgA2AHkAqgTIA3EADwA2AHkAHQXIA3EAEAA1AHkABQ5JA3EAEAA0AHoAQQPIAnEADwA1AH0AnA1EAnEADgA1AH4AfQhEAnEADQA2AH8A4wREAnIADAA1AIAAtwhEAnIADAA2AH8ATAzIAnIADQA1AHwAVgXIA3IADgA1AHkAwAfBBHEADwA1AHUA4w3BBHEAEAA2AHQATQfBBHEAEAA2AHUAfQhFBHEADwA2AHcAIw1JA3EADgA2AHoA5Qu+AXAAFwA5AIEAFQa+AXAAFgA5AIIAIgy+AXAAFwA5AIEAQgNEAnAAGAA5AIAA"},g:{n:447,c:[235,170],s:[4096,1084],d:"BwokAVcAKAA2AHQA7gokAVcAKAA0AHQAtQokAVcAKAA1AHQAzAkkAVYAKAA3AHQAbAafAVUAKQA5AHIAqQafAVUAKQA4AHIAQAAWAlQAKQA5AHEAeQUWAlMAKQA8AHAA9QQWAlIAKQA/AHAAbQQWAlEAKABAAHAAsQQWAlEAKABAAHAAUwMWAlAAKABDAHAAmgMWAlAAKABDAHAAKAQWAlAAKABBAHAALw+fAVEAKAA+AHEAOAUWAlEAKQA9AHAA+AUWAlIAKQA6AHAAdAYWAlMAKQA5AHAA6gkWAlQAKgA3AG8AYAoWAlUAKgA2AG8A7gYWAlYAKQA2AHAAJQoWAlYAKQA3AG8AtgAWAlcAKAA0AHEA4A4kAVcAKAA2AHMAGg8kAVUAJwA2AHMAVA8kAVUAJwA2AHMAAgCfAVYAJwA1AHMAjg8kAVUAJwA2AHMAag4kAVQAJwA3AHMApQ4kAVQAJwA3AHMAZAv8AkIALgB0AGcAjgj8AkIALgB1AGcABwn8AkIALgB1AGcAkwNqA0IALwB0AGYACwRqA0IALwB0AGYAgwRqA0IALwB0AGYAywefAUQALAByAHEAQQifAUQALQBxAHEAKAcWAkQALgBxAG8AYg8WAkQALwBxAG0AFwSLAkQALwBxAGwAgQeLAkQALwBxAGsAswyLAkQALwBxAGoAxwuLAkUALgByAGoAlQaLAkUALAByAGsA9geLAkYAKwBxAGsAawiLAkcAKgBxAGsACweLAkcAKgByAGsAPQyLAkcAKwByAGoAlwP8AkcALAByAGgA+wRqA0cALQByAGYAnAZqA0cALQByAGUA4gtqA0cALQBxAGQAEgdqA0YALQByAGUAgwT8AkYALQBxAGgASQsWAkUALABxAG4A3Av8AkIALgB0AGcAVAz8AkIALgB0AGcAlw2LAkYAKwBqAGoA4QCLAk8AKABMAG0AYAYCAEkAFABFAIEAZwQCAEQADgBJAIcAtQMCAEIADQBLAIgAtAQCAEoADgBGAIcAZQ+kAFcAHQBDAHcAEwL8AlwAKwBNAGkAawtqA1YAMgBzAGQAhAfVA1sANwBuAGEA9gfVA1sANwBtAGEA9QjVA1sAOABtAGAAZgnVA1sAOABtAGAA1wnVA1sAOABtAGAAzwXVA1gANgBuAGIA8gDVA1MANABxAGMAmA5qA04AMwB0AGMAhwlqA0kAMgB1AGQAAApqA0UAMQB1AGQAoQJqA0MALwB1AGYAzAz8AkIALgB0AGcARA38AkIALgB0AGcAgAn8AkAALgB1AGcA+Qn8AjwALgB1AGcAcgr8AjcALgB1AGcA6wr8AjQALgB1AGcAvA38AjYALgB0AGcAEA9qA0EAMgB0AGMAiA9qA1AANQB0AGMA8wPVA1gANwBzAGIAagTVA1kANwBzAGIA4QTVA1kAOABzAGIAWAXVA1kAOABzAGIAewPVA1cANwB0AGIAAgDVA1QANQB0AGMAegDVA08ANAB0AGMAeQpqA0oAMgB1AGQA8gpqA0YAMQB1AGQAGgNqA0MALwB1AGYANA78AkIALgB0AGcArA78AkIALgB0AGcAbAX8AkgALQBtAGgAUAmLAlAAKgBSAGsAuQwkAU0AIgBMAHMAcAckAUUAIQBPAHQAmgCfAUUAIwBRAHIAZg6LAkwAKwBcAGoA+AT8AkUALQBwAGgAJA/8AkIALgB0AGcABQ6LAkoAKwBdAGoAsgH8AkUALABdAGkAeQBqAzoALgBaAGcAVwxqAzUAMABaAGQAtQxqAzYAMABZAGQAcQVqAzoALgBeAGYA3QX8AkEALQBjAGgASAH8AkYALABmAGkA2gD8AkUALABqAGkADQT8AkIALAByAGgAAgBqA0EALQBzAGcAJgJqAz4ALwB3AGYAHgZqAzwAMgB6AGUAAQlqAzcANACCAGQA6gLVAy4ANACNAGIA9wL8AiEANQCcAGgAmgoWAhIAPACrAG4A6wf8AgUAQwCfAGcAfwvVAwAAUACVAFoAfA7VAwAAWACVAFIAsQzVAwAAVwCVAFMASg3VAwAAVwCVAFMA4w3VAwAAVwCVAFMAGAzVAwAAVgCVAFQAMQGLAkoAKQBIAG0AfQGLAkoAKQBIAG0AyQGLAkoAKQBIAG0AFQKLAkkAKQBIAG0A5wqLAkgAKgBJAGsAmQqLAkcAKgBKAGsASQqLAkUAKgBMAGsA+AmLAkMAKgBNAGsApgmLAkIAKgBOAGsAGw+LAkEAKwBPAGoAbg+LAkEAKwBPAGoARAb8Ak0ALQBFAGgAEg1qA1kAMgBCAGQAMgvVA1sAOABJAF8A4wrVA1sAOQBLAF8AkwrVA1sAOQBMAF8ASArVA1sANwBHAGAAaQFqA1kALgA+AGcAgg0CAFsAJAAyAH0AXwGkAFoAJAA0AHwAzgGkAFoAJQA0AHsAwgOkAFoAJQA1AHoAhAAkAVkAJgA2AHcAxgIkAVgAJgA3AHYAOAYkAVcAJgA3AHUAQQokAVcAJgA2AHQAIQefAVYAJgA3AHIA5QafAVUAJQA4AHIAkAkkAVUAJQA4AHQAfgykAFUAJAA4AHgApwakAFUAJAA4AHkA4wakAFUAJAA4AHkAugykAFYAJAA3AHgAAQMkAVYAJQA3AHYAewokAVcAJQA2AHQAyA8kAVcAJQA2AHMAfQAWAlgAJgA1AHEAXAefAVkAJQA0AHIAlAefAVoAJQAzAHIAcwYkAVoAJQAzAHUAHwekAFoAJAAzAHkABgKkAFsAJAAyAHsASQQkAV0AIwAvAHYA4QMkAVwAIwAwAHYAdAMkAVkAIwAzAHYAPAMkAVgAIwA0AHYAqwMkAVoAIwAyAHYAFQQkAVwAIwAwAHYAQwGfAUwAKwBNAHIAlAGfAUwAKwBNAHIA5QGfAUwAKwBNAHIANgKfAUwAKwBNAHIAjwqfAUwALABNAHEA4AqfAUwALABNAHEA0Q6kAE4ALQBGAHcAGw+kAE4ALQBGAHcAtAgkAU4ALgBGAHQA0AufAU4ALwBGAHEA0AwWAk0AMABHAG4AjASLAk0AMABHAGwAAgD8Ak4ALwBGAGoAZAL8Ak4ALgBGAGkAjQb8Ak8ALgBFAGgAegIWAk8ALABFAHAA/ggkAU8ALABFAHQARwkkAU8ALABFAHQAGgyfAVAALQBEAHEAZA0WAlAALgBEAG4AIgWLAk8ALgBFAGwArgL8Ak8ALwBFAGkA1wBqA08ALgBFAGcAIAFqA08ALgBFAGcAGw0WAk8ALQBFAG4AWQ0kAU4ALQBGAHMAhwKfAUwAKwBNAHIACQ0kAU0AKgBMAHMAZwgkAU4AJwBJAHQAigIkAVUAIwA4AHYA1wUCAFIAFQA5AIIAZAICAFEACAA5AI0AeQECAFAABAA6AJAA8AICAFUADQA2AIoAvgAkAVsAJgAyAHcAJgskAV0AKgA0AHQATAD8Al0AOABEAGoAsAHVA2AAQwA/AGMA8wHVA2AARAA/AGMAng1qA2AARAA/AGQAiAdqA2AARAA/AGUAywdqA2AAQwA/AGUAWA1qA10APwBCAGQAHwf8AloAOgBEAGgA1wSLAlYANQBHAGwAZwgWAlIAMQBKAG8AMQufAU8ALgBMAHEAbQSfAU0ALABMAHIA2AKfAUwAKwBNAHIAKQOfAUwAKwBNAHIADQWfAUwAKwBLAHIAgQufAUoAKgBLAHEAkgEWAkgAKQBKAHAA4AEWAkYAKABJAHAALQIWAkcAKQBJAHAAYQKLAk8AMABHAG0A1gb8AlkAOgBFAGgAQQbVA14AQwBEAGIAiQbVA14AQwBEAGIAZwjVA18ARABDAGEArgjVA18ARABDAGEAZwHVA10AQgBFAGMA0wVqA1oAPQBHAGYANAuLAlcANwBIAGsAgwwWAlMAMgBJAG4AQwEWAlAALwBLAHAAvQSfAU0ALABMAHIAegOfAUwAKwBNAHIAywOfAUwAKwBNAHIAwwckAU0AKQBOAHQArA+kAFUAJgA/AHcAMA2kAFoAJQA1AHgA7QCkAFgAIQA1AHwAbA8CAFcAIQA3AHwA3AqkAFAAJQBGAHgAFQgkAUwAKQBOAHQAHASfAUwAKwBNAHIA+wukAFMAJAA+AHgAtgukAE8AIwBBAHgA9wEkAUgAIQBGAHYAfAQkAUQAIABIAHUAyAQkAUUAIABHAHUAQQIkAUgAIQBFAHYAcAukAEwAIgBCAHgAPQykAFAAJAA9AHgAAgAkAU8AJQA+AHcAXwakAE4AIgBEAHkAywWkAE0AIgBGAHkAJgukAEwAIwBGAHgArAEkAUoAJQBHAHYAEwUkAUcAJABGAHUAFAYCAEIAIQBIAIEAoQICADwAHwBLAIsAYgMCADYAIgBPAIgA0AsCADIALQBSAH0A5QmfATMAOQBRAHEAxg6LAjMAQABRAGoALQwWAjIAPABSAG4A7gAWAjMAOgBRAHAAOgqfATMAOQBRAHEA7wCfATMAOABQAHIA+wOkAFkAIwAxAHoAMASkAFkAIwAxAHoAPAKkAFgAIgAyAHsAlwGkAFcAIQAzAHwAJgGkAFUAIQA1AHwAswCkAFQAIQA2AHwARw0CAFMAIAA3AH0Apw8CAFIAIAA3AHwAAgCkAFIAIAA3AHwAPQCkAFIAIAA3AHwAeACkAFIAIAA3AHwA9QykAFUAJgA3AHgAcgkWAloAMQA4AG8AqwFqA14AOwA7AGcADghqA18APQA7AGUA4Q1qA2AAPgA7AGQA6gFqA2AAOgA4AGcAXgskAVwAKwAyAHQAMw4WAlYAKQA5AG4ANQkWAlYAKQA5AG8ArgkWAlYAKQA4AG8AKwOLAlYAKgA4AG0A6g4WAlYAKgA4AG4AZwOLAlYAKwA4AG0AJg8WAlYAKwA4AG4AcA4WAlYAKwA5AG4AsQYWAlYAKgA5AHAANgYWAlYAKgA6AHAAuQUWAlUAKgA7AHAA7AWfAVUAKQA8AHIALAafAVUAKQA8AHIA6g0kAVUAKQA8AHMAKg4kAVUAKQA8AHMAcQ+fAVUAKQA8AHEAsQ+fAVUAKQA8AHEAtQgWAlUAKgA8AG8A9QgWAlUAKgA8AG8A8w0WAlUAKgA8AG4ArAKLAlUAKgA8AG0A7AKLAlUAKgA7AG0AawWLAlUAKgA7AGwArQ4WAlYAKQA5AG4AWwaLAlkALQA2AGwAowOLAlkALAA2AG0A3QOLAlkALAA2AG0AqgWLAlgALQA3AGwA5QWLAlgALQA3AGwAIAaLAlgALQA3AGwAYgyfAVYALQBEAHEAWg6fAVcALQBDAHEAoQ6fAVcALQBDAHEA6A6fAVcALQBDAHEAwwIWAlYALgBEAHAACwMWAlYALgBEAHAAJAmkAFUAIQBUAHgAfAmkAFUAIQBUAHgA1AmkAFUAIgBUAHgAIQ6kAFUAIwBUAHcAeQ6kAFUAJABUAHcALAqkAFUAJABUAHgAGwWkAFUAJABUAHkAcwWkAFUAIwBUAHkA3AKkAFUAIgBVAHoAyQ4CAFQAIQBWAHwAuA0CAFQAIQBXAHwAEw4CAFQAIQBXAHwAbg4CAFQAIgBXAHwAZQSkAFQAIwBXAHkAwASkAFQAIwBXAHkAbwikAFQAJABXAHgAygikAFQAIwBWAHgAxw2kAFQAIwBWAHcAUgEkAVQAIgBWAHYAhAqkAFUAIQBUAHgAqgyfAVYALQBEAHEAow0kAVYAKwBDAHMAlQUCAFYAHAA+AIIAtwECAFUADwAzAI8AKgMCAFQAFAA0AIoAXAUCAFQAHAA1AIMASwkCAFQAHwA3AH8A7gECAFUAEQAzAI4AAgACAFcAAQA2AJ4APAACAFgAAwA8AJwA0AcCAF0AIABJAH8AqQYCAGAAHgBIAIAA9QYCAGAAHgBIAIAAQQcCAGAAHgBIAIAAtQgCAGAAHwBHAH8AHQgCAF8AHwBIAH8AaQgCAF4AIABIAH8AAAkCAF0AIQBHAH8AJgwCAFoAJABIAH0AFQakAFkAJwBGAHkAXQUkAVcAKgBFAHUAXAWfAVcALABEAHIA8gyfAVYALQBEAHEAOg2fAVYALQBEAHEA4QMWAlYALgBDAHAArA0WAlUAMQBDAG4AlAD8AlQANQBCAGoAZwf8AlMANwBCAGgAgAuLAlMANQBDAGsApgUkAVcALABFAHUAcgwCAF0AIgBHAH0AhgkCAGEAHgBHAH4A0QkCAGIAHgBGAH4AGwoCAGIAHgBGAH4AZQoCAGIAHgBGAH4ArwoCAGEAHwBGAH4A+QoCAF8AIABGAH4AIw8CAF0AIwBFAHwANQOkAFoAJgBFAHoA7wUkAVgAKgBFAHUApAWfAVcALABEAHIAgg2fAVYALQBEAHEAyg2fAVYALQBEAHEAjQcCAFYAHgA/AIAAvAACAFYADQA8AJIAfAACAFUACwA8AJQAOwECAFIADwA6AJIA/AACAFIADwA7AJIAJQICAFUAEwA7AI0AfgOkAFYAJQBAAHoAEg6fAVYALQBEAHEAWgwkAVYAKwBbAHMADwckAVUAKwBdAHQAlAskAVIALgBhAHMAtgifAU4AMQBlAHEAHwmfAU8AMABkAHEAqgYkAVIALQBhAHQA+QskAVUALQBdAHMAhwmfAVUALwBaAHEACggWAlUAMABZAG8AvgsWAlcALwBrAG4AcgCLAlcAMABrAG0AAgCLAlYAMQBsAG0A4AiLAlYAMwBsAGsAKA2LAlYANABrAGoAnQcWAlcALABpAG8AcgKkAFkAIgBmAHoABAQCAF4AHwBfAIcA/gQCAGIAJwBaAIMAVgekAGYAMgBbAHgAOwCfAWcAOABbAHIA9AAkAWcANABaAHYAtQekAGgAMgBZAHgAaQ2kAGgAMwBaAHcAEgikAGkAMgBZAHgATQhqA1QAOAA4AGUAiQhqA1QAOAA4AGUAIA5qA1QAOQA4AGQAxQhqA1QAOQA4AGUAXA5qA1QAOgA4AGQANgLVA1MAPAA4AGMAcgLVA1MAPQA4AGMASQfVA1MAPwA3AGIArgLVA1IAPwA4AGMA0QbVA1IAQAA4AGIADQfVA1IAQAA4AGIArQf8AlQAOAA6AGgARAAkAVgAKgA8AHcAvQwCAFwAIgBCAH0AQwsCAFwAIQBDAH4AigsCAF0AIQBCAH4AAw0CAFwAIwBAAH0AAgAWAlcALgA6AHEA"},a:{n:387,c:[245,175],s:[4096,1076],d:"KgakAGAAEgA+AIwAGwWkAF8AEgBAAIwAegOkAF4AEgBCAIwAzQmkAF4AEwBCAIoAcA6kAF4AFABCAIkAKwE2AV4AFABCAIgAcQE2AV4AFABBAIgAKAo2AV8AFAA/AIYA7wo2AWAAFAA9AIYAMAs2AWIAEwA8AIYAAgDCAWMAEwA6AIUAawo2AWEAEgA+AIYAww42AWAAEgA/AIUARw82AWAAEgA8AIUA9wvCAV0AEwA9AIIAAQlLAl4AFAA7AIAAkg9LAmEAFQA4AH4ArwDQAmYAFQAzAH4A5gDQAmcAFQAyAH4A+wxLAmcAFQAxAH8ASAZLAmYAFQAxAIEAAAPCAWQAFAA1AIQA+gY2AWMAEwA4AIcA+g6kAGEAEwA7AIkA5Ac2AWMAEgA0AIcAHAg2AWMAEgA0AIcAVAg2AWMAEgA0AIcAqwc2AWIAEgA1AIcA4Aw2AWIAEwA1AIYAGQ02AWMAEwA0AIYAYgjCAWMAFQBFAIIA4gPCAWMAFABFAIMAdQHCAWMAEwBFAIQAKwTCAWMAFABFAIMAqwjCAWMAFQBFAIIA9AjCAWMAFQBFAIIA4wA2AWQAFwBEAIgAjw2kAF8AFwBLAIkArQQ2AVwAGABQAIcA3Q02AWAAGQBMAIUAJQHCAWAAGQBMAIQAFQjCAWIAGgBJAIIAbQdLAmUAGgBDAIAA+QdLAmYAGQA/AIAAPAhLAmYAGAA+AIAAJAdLAmEAFwBFAIAA/g5LAl4AFwBIAH4A4wtLAloAFwBIAH8ALwLQAlYAGABIAH0AUQrQAloAGgBFAHoA8A3QAmEAGwA9AHgAxQ/QAmYAGwA3AHcAaQNSA2gAGwAzAHUAAgBSA2kAGgA2AHcASgPQAmcAGAA6AH0ABgLCAWYAFwA/AIQADwRLAmEAFQA9AIEAUARLAmEAFQA9AIEAkQRLAmEAFQA9AIEA0gRLAmEAFQA9AIEABQNLAl8AFQA/AIEA6wrCAV4AFABAAIIALwvCAV4AFABAAIIAOAzCAV8AFAA9AIIAeQzCAWEAFAA8AIIAcwvCAWEAFAA+AIIAUAfCAWEAFABkAIIADwbCAWEAFABoAIIA5gbCAWEAFABmAIIAewbCAWEAFABnAIIAJw3CAWEAFQBmAIEAkQ3CAWEAFQBhAIEA9g3CAWAAFQBcAIEAVg7CAV4AFQBYAIEAsg7CAV0AFQBWAIEADA/CAV0AFQBWAIEAZg/CAV0AFQBWAIEAAgBLAl0AFQBWAIEAXABLAl0AFQBWAIEAogFLAlwAFQBEAIEA6gFLAl0AFQBEAIEAMgJLAl4AFQBDAIEASANLAmAAFQA/AIEAEwVLAmEAFQA9AIEAPQnCAWMAFQBFAIIApgrCAWIAFABBAIIAiALCAWIAEgA5AIQArQo2AV0AEAA+AIYArQ+kAFUADgBHAIgA3QykAEgADQBVAIkANg2kAEgADQBVAIkAdATCAV4AEgA+AIMAPQ3QAlsAHgBrAHgAHQtSA1sAKQB2AG8AJgpSA1sAKQB4AG8AogpSA1sAKQB3AG8AlwtSA1sAKQB1AG8AEAxSA1sAKQB1AG8ACA1SA1sAKgB1AG0ArglSA1sAJwB0AHAAKwFSA1wAIQBvAHUAjQnQAl8AHABiAHoApg5LAmEAGABUAH4A1gZLAmIAFgBKAIAAhgnCAWMAFQBFAIIAzwnCAVcAFABEAIIAVQFLAlEAFABJAIEANQtLAkUAFQBUAH8AkA1LAj4AFgBZAH4ASg5LAj8AFgBYAH4AjQtLAkYAFQBSAH8ABwFLAk8AFABKAIEAeQJLAlcAFABDAIEAwAJLAlsAFABBAIEAswRSA0UAIQBcAHQADwhSA0QAIwBdAHEAgQ1SA0AAJwBhAG0A5g1SAzwAKwBiAGkATA5SAzUALQBlAGcAtQ5SAykALgBuAGYAjwdSAxgALAB8AHEAUQ02AQUAKgCIAIUAUAHQAgAAMgCEAH0AiQxSAwAAQgB7AG0AfgDNAwAATAB4AGMAJw9SAwAASwB4AGQAAgDNAwAASwB4AGQA+gDNAwAATgB4AGEAdgHNAwAATgB4AGEA3AECAFwAEAA+AJQAmQECAFwAEAA/AJQAHgICAFsAEABAAJMAxgkCAFsAEQBAAJAAHg4CAFsAEQBAAI8AXwWkAFsAEgBAAIwAJwukAFsAEgBAAIoAawukAFwAEQA+AIoA+QE2AVwAEQA+AIgAugY2AV0AEAA8AIcAMAykAF4AEAA6AIoAAwOkAF8AEAA4AI0ACgoCAGAADwA2AJAAQAGkAGAAEAA2AI4AegGkAGAAEAA2AI4A6QakAGEAEAA1AIwAbgykAGEAEQA1AIoAcQc2AWAAEgA2AIcAbAw2AWAAEgA2AIYAxQLCAV8AEgA3AIQALww2AV4AEgA5AIYADQmkAF4AEQA6AIsASwCkAF0AEQA8AI4AyQUCAF0AEAA8AJIAiQKkAF4ADQA5AI0AxgKkAF4ADQA5AI0AiwCkAF4ADAA5AI4AyACkAF4ADAA5AI4ABQGkAF8ADAA3AI4APwOkAF8ADQA3AI0AEwqkAFoAFQBBAIoA/gekAFoAFABBAIsATASkAFoAEwBBAIwAkQSkAFoAEwBBAIwAQwikAFoAFABBAIsAWAqkAFoAFQBBAIoARQKkAF4AGwBAAI0A/wGkAF0AGwBCAI0A3g2kAFsAHABFAIkA3wk2AVsAHQBFAIYAFwrCAVwAHgBEAIIALwxLAloAHgBGAH8ABgPQAl4AHQBAAH0AYwbQAmAAHAA9AHwApAbQAmAAGwA7AHwASQLCAWAAGgA7AIQAOQ+kAGEAGgA4AIkANgc2AWEAGwA3AIcAQADCAWAAGwA5AIUA0wVLAmEAHQA4AIEAiAPQAmEAHgA4AH0AWAvQAmEAHgA3AHoArQ7QAmEAHQA3AHgAcA7QAmAAHQA5AHgAQAlLAmAAHAA7AIAAOwI2AWAAGwA8AIgAYg4CAFkAEABAAI8A2Q0CAFgAEABBAI8ATQ0CAFcAEABCAI8AMQwCAFYAEABDAI8AeAwCAFYAEABDAI8AvwwCAFYAEABDAI8ABg0CAFYAEABDAI8Apg4CAFcAEABAAI8A6g4CAFgAEABAAI8ALg8CAGEAEAA3AI8AnQoCAGIAEABSAI8ARAoCAGIAEABVAI8A8woCAGIAEABSAI8ASQsCAGIAEABRAI8AnggCAGIADwBOAJAAMwcCAGIADgBJAJEAywcCAGIADgBFAJEAgAUCAF4ADQBFAJIADgQCAFsADQBGAJIAWAQCAFsADQBGAJIAogQCAFsADQBGAJIA7AQCAFsADQBGAJIANgUCAFsADQBGAJIAFAgCAFYADgBBAJEAWQgCAFYADgBBAJEAgAkCAFYADwBCAJAAOQkCAFYADwBDAJAAkw0CAFcAEABCAI8AnQqkAFoAFQBBAIoAwAOkAFkAEwBCAIwAAgCkAFYAEABFAI4AngsCAFQADgBHAI8ATQECAFMACQBIAJQAiwACAE8AAgBMAJoAOwACAE8AAgBMAJsA6QsCAFcAEABEAI8AXwrCAWIAIABDAIIAYwVSA2QAMQBIAHQAYQlSA2QANABJAHEAEglSA2QANABLAHEAcAhSA2QANABNAHEAwQhSA2QANABNAHEAEwVSA2QAMQBMAHQAkwvQAmMAKwBKAHkASg9LAmMAJABEAH4AtgTCAWAAHgA9AIMAeAY2AV0AGQA+AIcAtg6kAFsAFgBAAIkA4gqkAFoAFQBBAIoA5QYCAFUADQBKAJEAlQYCAFQADABMAJEAQQYCAFEACwBQAJEAYgICAEoACgBYAJIAGgMCAE0ACgBVAJIAcwMCAFYACgBKAJIAwQMCAFYACwBJAJIAgAcCAFYADQBHAJEA8AgCAFcADgBFAJAAtAGkAFYAEABHAI0AIgekAFYAEQBIAIsAgQmkAFUAEwBIAIoA/gg2AVQAFgBHAIYALQ42AVAAFgBIAIUAtgBLAkkAFABNAIEAVgQ2AUAAEQBTAIcAvgICADYAFQBYAJIAaQ8CAC8AIQBZAI4AuAfCASsALQBZAIIA8wnQAikANQBaAHoAUAXQAikAMwBaAHwArgXQAioAMwBZAHwACwbQAi8AMwBUAHwA2AHQAjAAMgBTAH0AHAvQAmAAHgA4AHoABgjQAmAAHgA2AHsAQAjQAmAAHgA1AHsA4QvQAmEAHgA1AHkAvgJSA2EAHwA1AHUA9wJSA2EAHwA1AHUAMANSA2EAIAA1AHUAPABSA2AAIAA1AHcAGgzQAmAAHwA1AHkA4wbQAl8AHgA1AHwAPQDQAl4AHQA1AH4AfwlLAlwAHQA5AIAAwAhLAlsAHQA9AIAAiwNLAlsAHQA+AIEAtAdLAloAHgBBAIAAwQLQAloAHwBBAH0AmgrQAloAHwBBAHoAeQJSA1oAIABBAHUACwdSA1sAIAA/AHIATgdSA1sAIAA9AHIA5gVSA1wAIAA9AHMA6gBSA10AHwA9AHYAMQ7QAl4AHwA7AHgA3wrQAl8AHgA5AHoArwVSA2AAJgAzAHQAoANSA2AAJQAzAHUA1wNSA2AAJQAzAHUADgRSA2AAJQAzAHUARQRSA2AAJQAzAHUAfARSA2AAJQAzAHUAAQU2AV8AGABHAIcAAgA2AV8AFwBHAIgATQA2AV8AFwBHAIgATAU2AV8AGABHAIcASQk2AV8AGQBHAIYAlAk2AV8AGQBHAIYAcAs2AWAAFAA8AIYA8As2AV8AFQA7AIYAsAs2AV4AFQA8AIYAvQxLAmAAFgA6AH8AeQjQAmUAFwA1AHsAAgDQAmUAFwA3AH4AvAlLAmMAFwA1AIAAOQPCAWIAFgA0AIQAuwI2AWAAFAA0AIgArQakAF0AEwA4AIwAbAakAFsAEwA9AIwA5wWkAFoAEwA/AIwABgSkAFkAFABCAIwAvgHCAVgAFgBEAIQAewLQAlkAFwBCAH0ArA3QAloAFwBAAHgAwQfQAlsAFwBBAHsAeQxLAl0AFgBAAH8AtQvCAV8AFQA+AIIAhw82AWEAFQA7AIUAAATQAmMAIgA1AH0AOQTQAmMAIgA1AH0AcgTQAmMAIgA1AH0AxAPQAmMAIgA4AH0AqwTQAmMAIgA0AH0A4wTQAmMAIgAzAH0AGgXQAmMAIgAyAH0AHAfQAmUAIwAwAHwAHAHQAmUAIQAwAH4A9wTCAWYAHAAxAIMApgw2AWYAGQA2AIYAFAECAGYABgA1AJkAAgACAGYAAQA1AJ4A2wACAGYABQA1AJoACQYCAGYADQA0AJIASwmkAGUAFAAyAIsAJQQ2AWQAFwAtAIgA8wM2AWMAFwAuAIgAJwM2AWIAFwAvAIgAWgM2AWIAFwAvAIgAjQM2AWIAFwAvAIgAwAM2AWIAFwAvAIgA8wI2AWEAFwAwAIgApwykAGEAFQAyAIoAdQ+kAGEAFgA0AIkAfQDCAWIAGgAzAIUADwZLAmIAHgA1AIEAdgDQAmMAIQA1AH4AlwU2AV8AGABHAIcAJw6kAF8AFgBFAIkA7wukAF8AFQA9AIoABg82AVoAGwA9AIUAfghLAlUAIAA+AIAAVAVLAlIAHwA9AIEAzQNLAlIAHwA+AIEAlQVLAl8AIQA6AIEAewI2AWYAGwA8AIgAbgekAGIAFgBEAIsAtgekAGIAFQBEAIsAiAikAGIAFQBAAIsA1gSkAGIAFQBBAIwAowWkAGIAFQBAAIwAzAikAGIAFgA9AIsArQukAGQAGAA+AIoAtgE2AWYAGgA/AIgAeQ42AWAAHABGAIUAmAA2AV8AGABHAIgA4gU2AV8AGABHAIcALQY2AV8AGABHAIcAMA1LAlYAIgBcAH4AaQpLAlAAIgBiAH8AnwXCAUcAIQBsAIIAtADCAUIAIQBtAIQAcQPCAUMAIQBtAIMAuQzCAUgAIgBqAIEAzwpLAk8AIwBiAH8A7Q1LAlYAIwBZAH4AfQZLAlkAIQBVAIAAJgnQAl8AJgBjAHoAXQ/QAl4AKABkAHcADgJSA1wAKwBnAHUAnAZSA1wALgBrAHIAngFSA2EALABsAHUAUAfQAmYAIgBtAHsA9QlLAmoAFgBwAH8ALAXCAXAADQBvAIIAjAg2AXQAEgBuAIYAsgjQAnMAIABwAHoAJwZSA3IAKABxAHIAdQBSA3IAJABxAHYAUwzQAnIAIgBxAHgA6A7QAnIAIwBxAHcAyAzQAnIAIgBxAHgA"},c:{n:453,c:[302,201],s:[4096,2196],d:"KgG9BFkALgCNAJIAvgi9BFkALgCMAJEA3gm9BFoALgCLAJEASwK9BFoALQCLAJIA/Aq9BFsALgCKAJEAbQq9BFsALQCLAJEArgBTBVsALQCMAJAAuwVTBVsALgCNAI8AmQXnBVsALgCNAI0AlwxTBVoALgCOAI4AAgB5BloALgCOAIsAeAd5BloALgCNAIoAqgp5BlkALgCNAIkAOwt5BlkALgCMAIkAKgbnBVkALgCMAI0AuwG9BFkALQCMAJIApQqJA1gALQCNAJQAEwqJA1gALQCOAJQAlwC9BFgALQCPAJIAng6JA1cALQCRAJMAMw+JA1cALgCRAJMAAgAmBFcALgCRAJMAlwAmBFgALgCQAJMAKwEmBFgALgCPAJMAvgEmBFsALACMAJMATgImBFsALACMAJMA2gK9BFwALQCKAJIAaAO9BFwALQCKAJIA/gMmBFsALACLAJMAjQQmBFsALACLAJMA3gImBFsALACMAJMAbgMmBFsALACMAJMAYwgmBFYALQCXAJIAMgIIB1YALQCWAIgAzAIIB1YALQCWAIgAZgMIB1YALQCWAIgAmQkmBFcALQCWAJIAMwomBFcALQCWAJIAzQomBFcALQCWAJIAZwsmBFcALQCWAJIAWwWUB0IANQCoAIAAeQ4IB0IANgCoAIIAhgEIB0IAMgCoAIgATATnBUIAMQCoAI0AbwRTBUIAMQCpAI8AAgBTBUMAMgCoAJAA6wtTBUMAMgCoAI4A8gLnBUMAMwCpAI0AnwPnBUMANgCpAI0APgtTBUMAOQCpAI4ADQW9BEMANQCpAJEAGQyJA0IAMQCqAJMA0AUmBEEALgCrAJIAvg69BEEALQCrAJAA9AvnBUEALgCqAIwA+wl5BkAALgCrAIkAkQoIB0AALgCrAIUAUAiUB0AAMQCqAH8AMw6UB0AAMwCqAHoAKgIZCEAANQCqAHcAfQEZCEEAOACpAHgA4Q6UB0EAOgCoAHoA6wuUB0EAOACpAH0A/giUB0EANgCpAH8AqwmUB0IANwC9AH4AmgSUB0IAOAC9AIAAzwkIB0IANQC+AIUAew7nBUIAMwC/AIsAbQHnBUIAMwC/AI0AMALnBUMANQC+AI0AtwnnBUMANAC+AIwApwR5BkMANgC9AIoAaAV5BkMAOQC8AIoAeQrnBUMAOwC7AIwAPwJTBUMANwC7AI8ATwS9BEIAMwC6AJEAAA69BEEAMAC6AJAA/gJTBUEALgC6AI8AKAZ5BkEAMAC4AIoAyQAIB0AALwC5AIgAngsIB0AALwC5AIQAbAqUB0AAMgC6AH4AwAAZCEAANQC5AHgAWgQZCEAANwC6AHUA2AIZCEEAOgC6AHYAAgAZCEEAPAC6AHgAcw2UB0EAOgC8AHsAKguUB0EAOAC9AH0AZg2JA1QALQCYAJMA/ggmBFQALQCXAJIAyA0mBFUALACRAJIATgm9BFYAKwCMAJEAKQ1TBVMAKwCOAI4AogznBVEAKgCPAIwA5AZ5Bk8AKgCQAIoAuw1TBVQAKwCNAI4AfwYmBFUALgCgAJIAOAvnBVQANQC4AIwAAgUIB1MAOgDDAIcAyQUIB1MAOgDCAIcAwg15BlIAOQDDAIgAiQ55BlIAOQDDAIgAAgAIB1EAOQDDAIgA4gN5BlEANwDBAIoAPg/nBVEANgC9AIsAgwpTBVEAMwC3AI4AvANTBVIAMQCvAI8AugW9BFIALwCnAJEAIwcmBFMALgCgAJIAxwyJA1MALQCbAJMAAg6JA1QALQCYAJMAAQe9BFUALQCRAJEAMg0mBFUALACSAJIAmgwmBFUALACUAJIAAQwmBFUALACVAJIAXQ4mBFcALQCRAJIATAZTBVoALQCIAI8A8AgIB1kAKwB9AIYAiAh5BlsAKABxAIoAngF5Bl4AJgBuAIsAEAJ5Bl4AJgBrAIsAtQ3nBV8AJQBnAIwATAjnBV8AJQBmAI0AAgDnBV8AJABqAI4AQA9TBV8AJABuAI4AzQ5TBV0AJABvAI4ASwx5BlYAKAB5AIkAlAB5BlcAKwCGAIsAKwi9BFYALgCPAJEA8g4mBFUALQCRAJIAAgC9BFUALQCRAJIAlge9BFUALQCRAJEAxwcmBE4ALACYAJIAZQa9BE8ALQCYAJEAHAVTBU8ALQCbAI8A+ATnBVAALgCdAI0AjwYIB1EAMQCeAIcAyw0IB1EANgCqAIIAlgeUB1IAOwC2AH8AlgMZCFIARADAAHUAzwoZCFIATwDLAGkARg4ZCFMAVgDTAGMARQwZCFUAUQDXAGcAGAUZCFYASgDYAHIAmAyUB1cARQDXAHsAvQaUB1kAQwDVAH8AAgCUB1kAQgDVAIEA2wCUB1kAQgDVAIEAtAGUB1oAQgDUAIEAjAKUB1oAQgDUAIEAZAOUB1oAQgDUAIEAiAlFAnIAKwBNAJ4A2QlFAnIAKwBNAJ4AmQ9FAnIAKwBNAJ0AAgDoAnIAKgBNAJ0AKgpFAnIAKwBNAJ4AsAJFAnIAKgBOAJ8AAgNFAnIAKgBOAJ8ASAdFAnIAKwBPAJ4AmwdFAnIAKwBPAJ4Aqw1FAnIAKwBPAJ0AmgXoAnIAKwBOAJwA7AXoAnIAKwBOAJwAIQfoAnIAKwBNAJsASQ7oAnIAKwBNAJoAmg7oAnIAKgBNAJoAewpFAnIAKgBNAJ4A7gRFAnIAKgBNAJ8AVANFAnIAKgBOAJ8A4g6QAXIAKQBOAKAAtwFFAnIAKgBPAJ8ACgJFAnIAKgBPAJ8AXQJFAnIAKgBPAJ8A7gdFAnIAKwBOAJ4AQAhFAnIAKwBOAJ4ApgNFAnIAKABOAJ8AkghFAnIAKQBOAJ4AUQ5FAnIAKgBOAJ0A5AhFAnIAKQBOAJ4ANglFAnIAKQBOAJ4A+ANFAnIAKABOAJ8ASgRFAnIAKABOAJ8AnARFAnIAKABOAJ8A9AZFAm0AKgBQAJ4ARQaJA20AKgBPAJYAagmJA2wAKwBRAJUAvwmJA20AKwBQAJUAAgxFAm0AKwBSAJ0AWAxFAm0AKwBSAJ0A8gVFAm0AKgBSAJ4ASAZFAm0AKgBSAJ4AcA0IB2sAMgBXAIMAXgQIB2wAMgBWAIgAaQy9BG0ALwBVAJEAqQGJA20ALgBVAJkAyQboAm4ALgBUAJsAAgKJA24AMABUAJkAnQ3oAm0ALwBVAJoATwOJA20AMQBWAJgAEgmJA28ANABUAJUA9gO9BG4ANwBVAJIA7AWJA24AMwBVAJYAQw3oAm0ALwBWAJoApwtFAmwALABXAJ0APwVFAmsAKwBYAJ4A5APoAmoAKwBZAJwAMgSJA2oAKwBZAJcAPgFTBWkAKwBZAJAANAgIB2gALQBaAIcAPASUB2gALwBaAIEABwaUB2gAMQBaAIAAJQ8IB2gANABaAIIAEw0IB2kANgBZAIMAWwwIB2oANABYAIQAtwwIB2oAMgBYAIQAEgnnBWsANgBXAI0A5AhTBWwANgBXAI8APwlTBW0ANABWAI8ABQiJA20AMgBWAJUA6QSJA24AMgBVAJcAuQiJA24ANABVAJUAXwiJA20ANABWAJUAvwuJA20ANQBWAJQAwgy9BG8AOABUAJEAmQlTBW4AOgBVAI8AdwUmBG4ANgBVAJMAjwSJA20AMgBWAJcA6AzoAmwALwBXAJoAQQToAmsALQBYAJwATAGJA2oALgBZAJkAqAeJA2oALQBZAJUAcADnBWkALQBZAI4AQAsIB2gAMABaAIUAcQkIB2gAMgBaAIYAkggIB2gANABaAIcAAAQIB2gANwBaAIgA/Qh5BmkAOQBZAIoAfwJ5BmoAOABYAIsAtgjnBWoANgBYAI0ACwFFAm0AKgBSAJ8AtABFAmwAKQBTAJ8AmwVFAmsAKABTAJ4AnQToAmoAJgBTAJwAAgBFAmgAIwBVAJ8Ahw6QAWYAIQBXAKEApw2QAWYAIABWAKIAWwBFAmgAIwBVAJ8AAw1FAm8ALABQAJ0ADwy9BHIAOABWAJEAyAx5BnAAQABUAIkAIA15BnEAQABTAIkAWgl5BnEAPwBTAIoAiwN5BnEAPgBTAIsA2wJ5BnEAPgBUAIsAIA7nBXEAPQBXAIwAmwFTBXAAOQBYAJAAHAUmBHAANgBXAJMAQgWJA3AAMgBTAJcA9g3oAnEALwBPAJoAVw1FAm8ALABQAJ0AngZFAm0AKwBSAJ4AYQFFAm0AKgBSAJ8AUwDoAnIAKQBNAJ0Aow5FAnIAKQBOAJ0A/g1FAnIAKQBPAJ0ArgxFAnEAKQBRAJ0A9AToAnIAKgBPAJwARgHoAnQAKQBJAJ0AuAQIB3MAJgBGAIgAsQl5BnMAIQBGAIoAbQnnBXMAHgBGAI0AJAHnBXMAHQBFAI4AOwpTBXMAHABEAI8A9wFTBXMAGwBEAJAAcA29BHMAGgBEAJEAuA29BHMAGgBEAJEA8glTBXMAHABFAI8Adw15BnIAIgBHAIkAcgfoAnMAJgBIAJsAzApFAnMAKgBMAJ4A9Q5FAnIAKgBOAJ0ApADoAnIAKQBNAJ0A9QDoAnIAKQBNAJ0ARw9FAnEAKABOAJ0ARwXoAnEAKQBPAJwAmQWJA3IAKwBPAJcAGg29BHEALgBSAJEAzQDnBXEANABTAI4AMwN5BnEAPgBUAIsAZQaUB3AASQBUAIAA9AUZCG8AVwBhAHIAVgoZCGoAXwB1AGoAwQ0ZCGQAZQCBAGQAHQ8ZCGAAaACQAGEAIA0ZCF8AYwCdAGYAngsZCGIAYACjAGkAWQYZCGMAXwCnAGoABAcZCGQAXwCmAGoArgcZCGQAXwCmAGoAWAgZCGQAXwCmAGoAAgkZCGQAXwCmAGoArAkZCGQAXwCmAGoAPwECAG4AAwBeAMYAoQECAG4AAwBeAMYAAwICAG4AAwBeAMYAZQICAG4AAwBeAMYA3AACAG0AAwBfAMYAegcCAG0AAwBfAMQAmw8CAGwAAgBgAL8AhQPNAGwAAgBgALsAsQHNAGwAAgBgAL0AAgDNAGwAAgBgAL8AQQ4CAG0AAwBfAMAALwwCAG0AAwBfAMEADQoCAG4AAwBeAMMA3QcCAG4AAwBeAMQAxwICAG4AAwBeAMYAbQQCAG4AAwBeAMUAbwoCAG4AAwBeAMMATwHNAG4AAwBeAL4AZgDNAG4AAgBeAL8AkgwCAG4AAgBeAMEA0QoCAG4AAgBeAMMAPwgCAG4AAgBeAMQAzwQCAG4AAwBeAMUAKQMCAG4AAwBeAMYAMQUCAG4AAgBeAMUAkwUCAG4AAgBeAMUAeAACAG0AAQBgAMYACgQCAG0AAgBfAMUA9QUCAG4AAgBeAMUAVwYCAG4AAgBdAMUAuAYCAG4AAgBdAMUAGQcCAG4AAgBdAMUAAgCJA24ALwBqAJkAFAnoAmsALwBtAJoAvgfoAmkALwBuAJoAMAjoAmoALwBuAJoAYw/oAmwALwBsAJkAcACJA24ALwBqAJkA4QKJA24ALwBqAJgA3gCJA24ALwBqAJkAnwbNAGIADABzALYAyAjNAGEADAB1ALQAuwzNAGAACQB2ALMAFQLNAF8ABgB4ALwAIAkCAF4ABQB5AMMAMwsCAF0ABwB6AMIAoQgCAF0ABgB7AMMAsQsCAF0ABwB6AMIApA4CAF4ACgB5AL8AkQLNAF4ADQB4ALwA9AwCAF8ACQB3AMAAIQ8CAF8ABQB2AL8ADQPNAGAAAgB0ALwAWwTNAGEAAQByALgANQ3NAGIAAwBxALMAqg3NAGMAAwBvALMA+AfNAGMAAwBvALUAFgfNAGQABwBtALYAhwfNAGQACgBtALYALQbNAGQADABuALcA6QPNAGQADgBuALkARQXNAGQAEQBvALgA0QTNAGMADwBwALgAuAXNAGMADQBxALcA2AZTBWIAMwCBAI8AQgfnBWEAMwCDAI0AugbnBWAALwCEAI0AmAaJA18ALQCFAJUAHgLoAl4ALACGAJwAkwHoAl0ALQCHAJwAHAtFAl0ALACHAJ0APgboAl0ALgCHAJsAqQOJA14AMgCFAJcANguJA14ANQCFAJQAWgKJA18AMQCDAJgAIQeJA18ALwCDAJUAigu9BGAALQCBAJEAyQfnBWEALAB/AI0AMQcIB2IALwB+AIcAswcIB2MALwB9AIcAywt5BmMALwB8AIkACQh5BmQAMwB7AIoAHgF5BmQANQB8AIsANQ3nBWQANwB8AIwATA5TBWQAOQB9AI4AYwhTBWQAOgB9AI8AXQdTBWMAOAB/AI8A4AdTBWMANQB/AI8AhQnoAm0ALwBrAJoA9AnoAmwALwBrAJoAQQvoAmsALwBqAJoArwvoAmsALwBmAJoAgQzoAmoALgBjAJoAHgPoAmoALABgAJwAggPoAmoAKwBeAJwAGQzoAmoALgBkAJoA6w7oAmkAMAB0AJkAAQ6QAWkAJwCCAKEAfgmQAWoAIwCHAKQACQqQAWoAIwCHAKQAlAqQAWsAIwCGAKQA9giQAWwAIwCEAKUAHguQAW0AJACDAKQApQuQAW0AJACCAKQAKwyQAW0AJgB/AKIArgyQAW0AJwB8AKIANA+QAW4AKgB2AJ8AqALoAm4ALQByAJwAogjoAm4ALwBuAJoAYwroAm4ALwBrAJoA0groAm0ALwBrAJoAQQnNAG4AEQBlALQAHQ7NAGwAEABoALMAdgOQAWsADwBqALAA9gSQAWoADwBsAK8AjAeQAWoAEQBpAKwAvQaQAWwAEwBkAK0AZgWQAWsAFQBjAK8A8g7NAG0AFQBdALIADQrNAG4AFQBZALQAagrNAG4AFQBYALQAxgrNAG4AFQBYALQAIgvNAG4AFQBXALQAfQvNAG4AFQBXALQA2AvNAG4AFQBWALQAawjNAG4AFABZALUAqgnNAG4AFABfALQA9ACQAW8AEgBgALEAJQeQAW8AEwBjAK0AVAaQAW4AEgBlAK0AiwCQAW4AEQBlALEAiQ7NAG4AEQBlALMA2Q0CAGkACABkAMAAbw0CAGkABwBmAMAAnQkCAGgABABsAMMAAgACAGgAAgByAMcAiwMCAGcABAB7AMUAyADNAGcACwCDAL4AMgzNAGgAFgCFALMA8wKQAWoAGQB/ALAA+QeQAWoAHAB2AKoALg2QAWcAIAB1AKIAcwiQAWIAHQB/AKYAzQWQAWAAGACDAK0A5AOQAV4AFQCFAK8AUw/NAF0AFACFALEAAgCQAV0AFACFALEAWAGQAV0AFQCFALAA4QGQAV0AFQCFALAAagKQAV0AFQCFALAAbQSQAV0AFgCFAK8A"}};var Er={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var on=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sx=new Nn(-1,1,1,-1,0,1),iu=class extends ce{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}},rx=new iu,br=class{constructor(t){this._mesh=new kt(rx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Sr=class extends on{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof se?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Is.clone(t.uniforms),this.material=new se({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new br(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Do=class extends on{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},rc=class extends on{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var oc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new rt);this._width=i.width,this._height=i.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sr(Er),this.copyPass.material.blending=kn,this.timer=new go}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Do!==void 0&&(o instanceof Do?i=!0:o instanceof rc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ac=class extends on{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new K}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var Gd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Tr=class r extends on{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(s,o,{type:qe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Xe(s,o,{type:qe,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Xe(s,o,{type:qe,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}let a=Gd;this.highPassUniforms=Is.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new se({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Is.clone(Er.uniforms),this.blendMaterial=new se({uniforms:this.copyUniforms,vertexShader:Er.vertexShader,fragmentShader:Er.fragmentShader,premultipliedAlpha:!0,blending:xo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new ui,this._fsQuad=new br(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new rt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],s=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),s.push(c)}return new se({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new se({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Tr.BlurDirectionX=new rt(1,0);Tr.BlurDirectionY=new rt(0,1);var ox=0,Bi=(r,t=!0,e=!0)=>{let i=ki("art/hq/"+r+".webp",e,t);return i.anisotropy=8,i},Be=8.36,De=1,Mi=1.75,lc=2.06,oe=3.031,Xn=.7,cc=.72,Vd={plain:{sun:"#F6DDB4",sky:"#c9d3d6",gnd:"#5c5340",fog:"#B2BAB2",dirt:[1,1,1],grass:[1,1,.96],g:.92},forest:{sun:"#F0D6A4",sky:"#bccac4",gnd:"#4d4c38",fog:"#A9B4A6",dirt:[.92,.94,.9],grass:[.9,1,.92],g:1},hill:{sun:"#F4D8AC",sky:"#c6d0d4",gnd:"#5a5548",fog:"#B6BAB4",dirt:[1,.99,.98],grass:[1,1,1.02],g:.7},marsh:{sun:"#E8D8A8",sky:"#b7c4b4",gnd:"#454a36",fog:"#A9B29C",dirt:[.8,.84,.78],grass:[.92,.98,.86],g:.9},snow:{sun:"#F6E4CC",sky:"#cfdae6",gnd:"#8e96a0",fog:"#C9D2DA",dirt:[1.5,1.75,2.3],grass:[2,2.05,4.2],g:.34},waste:{sun:"#FFD08E",sky:"#d9ccb4",gnd:"#8a6a44",fog:"#D8C09A",dirt:[1.38,1.26,1.08],grass:[1.5,1.2,1.3],g:.12}},No={},uc=(r,t)=>{let e=({spear:"f",bow:"b",cav:"c"}[t]||t)+r;if(No[e])return No[e];let i=Bi(e,!1);return i.generateMipmaps=!0,No[e]=i},ax=`
attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; attribute vec3 iC; uniform vec3 uR; uniform vec3 uU; uniform vec3 uSh; uniform float uShadow; uniform float uFoot; uniform float uAs; uniform vec3 uG; uniform highp sampler2D uTb; uniform vec4 uCl;
varying vec2 vUv; varying vec2 vUb; varying vec4 vRa; varying vec4 vRb; varying float vW; varying float vT; varying float vAl; varying float vF; varying float vH;
void pk(float fr,float fl,out vec2 p,out vec4 r){ float ix=floor(fr+.5)+(fl<0.?uG.z:0.); vec4 a=texelFetch(uTb,ivec2(int(ix),0),0), b=texelFetch(uTb,ivec2(int(ix),1),0); p=vec2(fl>1.5?1.-uv.x:uv.x,1.-uv.y)*uCl.xy-a.zw+a.xy; r=vec4(a.xy-uCl.w,a.xy+b.xy+uCl.w); }
void main(){ float a=iB.x; vec2 p=vec2(position.x*uAs,position.y-uFoot); p.x+=p.y*iB.z; vec2 q=vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a))*iA.z; vec3 w;
 if(uShadow>.5) w=iPos+vec3(uR.x,0.,uR.z)*q.x*.8+uSh*max(q.y,-.02)+vec3(0.,.022,0.); else w=iPos+uR*q.x+uU*q.y;
 pk(iA.x,iA.y,vUv,vRa); if(iC.z>.001) pk(iC.x,iC.y,vUb,vRb); else { vUb=vUv; vRb=vRa; } vW=iC.z; vT=iA.w; vAl=iB.y; vH=uv.y; vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,lx=`
uniform sampler2D map; uniform vec2 uAt; uniform float uKr; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uShadow; varying vec2 vUv; varying vec2 vUb; varying vec4 vRa; varying vec4 vRb; varying float vW; varying float vT; varying float vAl; varying float vF; varying float vH;
float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
vec4 smp(vec2 p,vec4 r){ vec4 c=texture2D(map,vec2(p.x*uAt.x,1.-p.y*uAt.y),-.6); vec2 s=step(r.xy,p)*step(p,r.zw); c.a*=s.x*s.y; return c; }
float shp(float a){ return clamp((a-.45)/max(fwidth(a),.05)+.5,0.,1.); }
void main(){ vec4 cA=smp(vUv,vRa), cB=smp(vUb,vRb), c=vec4(0.); float sA=shp(cA.a), sB=shp(cB.a); c.a=mix(cA.a,cB.a,vW); c.rgb=mix(cA.rgb*cA.a,cB.rgb*cB.a,vW)/max(c.a,.001); float f=smoothstep(uFr.x,uFr.y,vF)*.75; if(uShadow<.5&&uKr<.5&&vAl<.99&&dz(gl_FragCoord.xy)>vAl) discard;
 if(uShadow>.5){ if(c.a<.1) discard; gl_FragColor=vec4(.022,.022,.018,.62*c.a*vAl*(1.-f)*(1.-vH*.45)); }
 else { float a=clamp(mix(sA,sB,vW)*(1.+2.*vW*(1.-vW)),0.,1.)*mix(1.,vAl,uKr); if(a<.04) discard; vec3 k=c.rgb; { float rd=clamp((k.r-max(k.g,k.b))*2.2,0.,1.); k=mix(k,k*mix(vec3(.34,.42,.46),vec3(.47,.48,.50),uKr),min(1.,rd*1.8)); k*=1.+.28*uKr; } k=k*uTint*vT*(.40+.95*vH); k=mix(vec3(dot(k,vec3(.33))),k,1.12); gl_FragColor=vec4(mix(k,uFog,f),a); }
 #include <colorspace_fragment>
}`,nu={},cx=(r,t)=>{let e=r||t.join();if(nu[e])return nu[e];let i=r?sc[r].n:t[0]*t[1],n=new Float32Array(i*8),s,o;if(r){let l=sc[r],c=atob(l.d),h=new Uint16Array(c.length/2);for(let f=0;f<h.length;f++)h[f]=c.charCodeAt(f*2)|c.charCodeAt(f*2+1)<<8;for(let f=0;f<i;f++){for(let u=0;u<4;u++)n[f*4+u]=h[f*6+u];n[(i+f)*4]=h[f*6+4],n[(i+f)*4+1]=h[f*6+5]}s=[...l.c,0,2],o=[1/l.s[0],1/l.s[1]]}else{for(let l=0;l<i;l++)n[l*4]=l%t[0],n[l*4+1]=Math.floor(l/t[0]),n[(i+l)*4]=n[(i+l)*4+1]=1;s=[1,1,0,0],o=[1/t[0],1/t[1]]}let a=new Li(n,i,2,ni,Ei);return a.needsUpdate=!0,nu[e]={t:a,cl:new me(...s),at:new rt(...o)}},su=.251,Qd=[-.285,-.095,.095,.285],hc=.602,an=0,Oi=(r,t)=>window.HIT15&&window.HIT15(r,t),hx={v:{cell:2.4,foot:.0917,g:[16,7,56]},w:{cell:1.8375,foot:.1197,g:[16,10,80]},s:{cell:2.3625,as:1.7081,foot:.1905,g:[1,1,233]},g:{cell:3.0319,as:1.3824,foot:.1484,g:[1,1,149]},a:{cell:2.575,as:1.4,foot:.1748,g:[1,1,129]},c:{cell:3.4667,as:1.5025,foot:.1298,g:[1,1,151]}},Zd=0,Wd={s:.71,g:.71,a:.56,c:.8,v:2.4,w:2.4},ux={s:.247,g:.298,a:.247,c:.238,v:1,w:1},Xd={0:".20,.145,.07",1:".34,.05,.035",2:".36,.22,.04",3:".05,.16,.28"},ru=(r,t,e,i)=>{let n=hx[t],s=new Cr(uc(r,(t==="v"||t==="w"?"k":"n")+t),e,i,n.foot,n.g,sc[t]&&t);s.K=t,s.uKr.value=1,s.uAs.value=n.as||1;{let o=s.gh.material=s.gh.material.clone();o.uniforms=s.body.material.uniforms;let a=o.fragmentShader,l=a.lastIndexOf(" if(mod(");o.fragmentShader=a.slice(0,l)+(" gl_FragColor=vec4("+(Xd[r]||Xd[0])+",.22*min(1.,vAl)*step(.5,a0)); }"),o.fragmentShader=o.fragmentShader.replace("float a=clamp(","float a=0.; a0=c.a; a=clamp(").replace("void main(){","float a0; void main(){"),o.transparent=!1,o.blending=Mn,o.blendSrc=Mo,o.blendDst=yn,o.alphaToCoverage=!1,o.stencilWrite=!0,o.stencilRef=1,o.stencilFunc=gh,o.stencilZPass=mh,o.needsUpdate=!0}return s.ks=ux[t]*n.cell/Wd[t],s.con.material.uniforms.uFoot={value:t==="c"?.13:.07},s.con.material.uniforms.uCs={value:(t==="c"?1:t==="v"||t==="w"?.6:.84)/(s.ks*Wd[t])},s},qd={spear:"s",bow:"a",cav:"c",w:"w",v:"v"},Jd=(r,t,e)=>{if(r==="v"||r==="w")return t;if(t>=100)return t-100;let i=cs[r].i;return t<4?i.walk[0]+Math.floor(t/4*i.walk[1]):t===7?i.hit[0]+2:i.idle[0]+Math.floor(Zd*3.2+e*2.7)%i.idle[1]},Cr=class{constructor(t,e,i,n,s,o){let a=cx(o,s||[8,2,8]),l=h=>{let f=new ti(new Float32Array(e*h),h);return f.setUsage(sn),f};this.ft=n,this.P=l(3),this.A=l(4),this.Bb=l(4),this.C=l(3),this.cap=e,this.n=0;let c=h=>{let f=new wi;f.setAttribute("position",new ge(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),f.setAttribute("uv",new ge(new Float32Array([0,0,1,0,1,1,0,1]),2)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("iPos",this.P),f.setAttribute("iA",this.A),f.setAttribute("iB",this.Bb),f.setAttribute("iC",this.C);let u=new se({vertexShader:ax,fragmentShader:lx,uniforms:{map:{value:t},uTb:{value:a.t},uCl:{value:a.cl},uAt:{value:a.at},uKr:this.uKr=this.uKr||{value:0},uAs:this.uAs=this.uAs||{value:1},uR:i.uR,uU:i.uU,uSh:i.uSh,uTint:i.uTint,uFog:i.uFog,uFr:i.uFr,uFoot:{value:n},uG:{value:new N(...s||[8,2,8])},uShadow:{value:h?1:0}},transparent:h,depthWrite:!h,side:Ee,alphaToCoverage:!h});h&&(u.polygonOffset=!0,u.polygonOffsetFactor=-3,u.polygonOffsetUnits=-3);let d=new kt(f,u);return d.frustumCulled=!1,d.renderOrder=h?3:4,d};this.body=c(!1),this.sh=c(!0);{let h=this.body.material.clone();h.uniforms=this.body.material.uniforms,h.alphaToCoverage=!1,h.depthWrite=!1,h.depthFunc=Ys;let f=h.fragmentShader,u=f.lastIndexOf("}");h.fragmentShader=f.slice(0,u)+" if(mod(floor(gl_FragCoord.x*.5)+floor(gl_FragCoord.y*.5),2.)>.5) discard; gl_FragColor.rgb=gl_FragColor.rgb*.55+vec3(.42,.33,.20)*.55; }";let d=this.gh=new kt(this.body.geometry,h);d.frustumCulled=!1,d.renderOrder=3.5,d.visible=!1,this.body.add(d)}{let h=new wi;h.setAttribute("position",new ge(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),h.setIndex([0,2,1,0,3,2]),h.setAttribute("iPos",this.P),h.setAttribute("iA",this.A),h.setAttribute("iB",this.Bb);let f=new se({uniforms:{uFoot:{value:n},uCs:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; uniform float uFoot; uniform float uCs; varying vec2 q; varying float a; void main(){ q=position.xz; a=iB.y; vec3 w=iPos+vec3(q.x*(uFoot>.12?.20:.115),uFoot*.0+.016,q.y*.075)*iA.z*1.15*uCs; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying vec2 q; varying float a; void main(){ float d=dot(q,q); if(d>1.) discard; gl_FragColor=vec4(.02,.02,.015,.46*(1.-d)*a); }",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),u=new kt(h,f);u.frustumCulled=!1,u.renderOrder=3,this.con=u,this.sh.add(u)}}begin(){this.n=0,an=0}add(t,e,i,n,s,o,a,l,c,h,f,u,d){let p=this.n;p>=this.cap||(this.K&&(d&&(f=Jd(this.K,f,p)),n=Jd(this.K,n,p),s<0&&this.K!=="v"&&this.K!=="w"&&(s=2),o*=this.ks),this.P.array.set([t,e,i],p*3),this.A.array.set([n,s,o,a],p*4),this.C.array.set([d?f:0,d?u:1,d||0],p*3),this.Bb.array.set([l,c,(h||0)*s+an*s,0],p*4),an=0,this.n++)}end(){this.P.needsUpdate=this.C.needsUpdate=this.A.needsUpdate=this.Bb.needsUpdate=!0,this.body.geometry.instanceCount=this.sh.geometry.instanceCount=this.con.geometry.instanceCount=this.n}},Si=class{constructor(){this.b={}}add(t,e,i,n){let s=e.index?e.toNonIndexed():e.clone();return i&&s.applyMatrix4(i),(this.b[t]=this.b[t]||[]).push([s,n?new K(n):null]),this}build(t,e){for(let i in this.b){let n=0;for(let[u]of this.b[i])n+=u.attributes.position.count;let s=new Float32Array(n*3),o=new Float32Array(n*3),a=new Float32Array(n*2),l=new Float32Array(n*3).fill(1),c=0;for(let[u,d]of this.b[i]){let p=u.attributes.position.count;s.set(u.attributes.position.array,c*3),o.set(u.attributes.normal.array,c*3),u.attributes.uv&&a.set(u.attributes.uv.array,c*2);let g=u.attributes.color;for(let A=0;A<p;A++){let m=g?g.getX(A):1;l[(c+A)*3]=(d?d.r:1)*m,l[(c+A)*3+1]=(d?d.g:1)*m,l[(c+A)*3+2]=(d?d.b:1)*m}c+=p,u.dispose()}let h=new ce;h.setAttribute("position",new ge(s,3)),h.setAttribute("normal",new ge(o,3)),h.setAttribute("uv",new ge(a,2)),h.setAttribute("color",new ge(l,3));let f=new kt(h,t[i]);f.castShadow=f.receiveShadow=!0,e.add(f)}this.b={}}},pt=(r,t,e,i=1,n=1)=>{let s=new Gt(r,t,e),o=s.attributes.uv,a=s.attributes.normal;for(let l=0;l<o.count;l++){let c=Math.abs(a.getX(l))>.5?e:r,h=Math.abs(a.getY(l))>.5?e:t;o.setXY(l,o.getX(l)*c*i,o.getY(l)*h*n)}return s},Kt=(r,t,e,i=8)=>new Le(r,t,e,i),ft=(r,t)=>new $t().multiplyMatrices(r,t);function fx(r,t,e,i={}){let n=r/2,s=t/2,o=i.ridge??Math.max(.02,s-n*.75),a=i.p||.062,l=i.lift??.1*Math.min(1.6,r),c=[],h=[],f=[],u=i.rows||7,d=new N,p=new N,g=new N,A=[[-.5,0],[-.3,0],[-.22,.62],[0,1],[.22,.62],[.3,0]];for(let y=0;y<4;y++){let S=y<2?s:n,x=y%2?-1:1,v=Math.max(4,Math.round(2*S/a)),M=2*S/v,b=[];for(let T=0;T<v;T++)for(let[I,C]of A)b.push([(T+.5+I)*M-S,C*M*.3]);b.push([S,0]);let w=(T,I,C)=>{let[R,F]=b[T],L=y<2?s+(o-s)*I:n*(1-I);R=ee(R,-L,L);let H=Math.abs(b[T][0])/S,z=y<2?n*(1-I):s+(o-s)*I,O=e*(I*.66+.34*I*I)+l*Math.pow(Math.min(1,Math.abs(R)/S),4)*(1-I)*(1-I)+F+C;return y<2?[x*z,O,R*x*-1]:[R*x,O,x*z]};for(let T=0;T<u;T++){let I=T/u,C=(T+1)/u;for(let R=0;R<b.length-1;R++){let F=w(R,I,.014),L=w(R+1,I,.014),H=w(R+1,C,0),z=w(R,C,0);if(Math.abs(F[0]-L[0])+Math.abs(F[2]-L[2])<1e-5&&Math.abs(H[0]-z[0])+Math.abs(H[2]-z[2])<1e-5)continue;let O=.62+.38*b[R][1]/(M*.3)*1,Q=.62+.38*b[R+1][1]/(M*.3);for(let et of[[F,O],[L,Q],[H,Q*1.12],[F,O],[H,Q*1.12],[z,O*1.12]]){c.push(...et[0]);let ot=et[1]*(.92+.16*((T*7+R*3)%5)/5);f.push(ot,ot,ot)}}}}let m=new ce;m.setAttribute("position",new Bt(c,3)),m.setAttribute("color",new Bt(f,3)),m.computeVertexNormals();let E=m.attributes.normal,_=m.attributes.position;for(let y=0;y<_.count;y+=3)if(E.getY(y)<0)for(let S=0;S<3;S++)E.setXYZ(y+S,-E.getX(y+S),-E.getY(y+S),-E.getZ(y+S));return{g:m,rl:o,lift:l}}function qn(r,t,e,i,n,s={}){let o=fx(e,i,n,s);r.add("tile",o.g,t);let a=(l,c,h,f="tile")=>{let u=new N(...l),d=new N(...c),p=u.distanceTo(d),g=pt(h*1.5,h*2,p),A=new $t().lookAt(u,d,new N(0,1,0));A.setPosition(u.clone().add(d).multiplyScalar(.5)),r.add(f,g,ft(t,A),"#d8dad6")};a([0,n+.02,-o.rl-.03],[0,n+.02,o.rl+.03],.036);for(let l of[-1,1]){r.add("tile",pt(.05,.1,.05),ft(t,U(0,n+.07,l*(o.rl+.03))),"#d8dad6");for(let c of[-1,1]){let f=null;for(let u=0;u<=5;u++){let d=u/5,p=[c*(e/2)*(1-d),n*(d*.66+.34*d*d)+o.lift*(1-d)**2+.03,l*(i/2+(o.rl-i/2)*d)];f&&a(f,p,.024),f=p}}}return r.add("wood",pt(e-.1,.035,i-.1),ft(t,U(0,-.012,0)),"#8a6a54"),o}function Yd(r,t,e,i,n,s){let o=new ys;o.moveTo(-.13,0),o.lineTo(.09,0),o.quadraticCurveTo(.25,.2,.1,.4),o.quadraticCurveTo(-.02,.5,-.14,.41),o.quadraticCurveTo(-.15,.33,-.07,.33),o.quadraticCurveTo(.02,.3,-.01,.18),o.quadraticCurveTo(-.03,.08,-.13,.07),o.closePath();let a=new cr(o,{depth:.11,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:8});a.translate(0,0,-.055),r.add("clay",a,ft(t,U(0,i,e,0,-Math.PI/2*n,0,s,s,s)),"#8d8a80")}function dx(r,t,e){let i=[],n=[],s=[],l=(h,f)=>{let u=h/12,d=f/28*Math.PI*2,p=2.6,g=Math.cos(d),A=Math.sin(d),m=1/Math.pow(Math.pow(Math.abs(g),p)+Math.pow(Math.abs(A),p),1/p),E=Math.pow(1-u,.62),_=t*.5-r*.4,y=g*m*r/2*E,S=A*m*(_*Math.min(1,.55+E*.6)*0+t/2*(.36+.64*E)*1)*(u>=1?.36/.36:1);return[y,e*(1-Math.pow(1-u,1.35))+0,S]};for(let h=0;h<12;h++)for(let f=0;f<28;f++){let u=l(h,f),d=l(h,f+1),p=l(h+1,f+1),g=l(h+1,f),A=f/28*(r+t)*1.6,m=(f+1)/28*(r+t)*1.6,E=h/12*.9,_=(h+1)/12*.9;for(let[y,S,x]of[[u,A,E],[p,m,_],[d,m,E],[u,A,E],[g,A,_],[p,m,_]]){i.push(...y),n.push(S,x);let v=.62+.5*x;s.push(v,v,v)}}for(let h=0;h<28;h++){let f=l(0,h),u=l(0,h+1),d=-.055;[[f,0],[u,0],[u,d],[f,0],[u,d],[f,d]].forEach(([g,A],m)=>{i.push(g[0]*(A?.95:1),g[1]+A,g[2]*(A?.95:1)),n.push(m%2*.3+h*.3,A?0:.1),s.push(.55,.55,.55)})}let c=new ce;return c.setAttribute("position",new Bt(i,3)),c.setAttribute("uv",new Bt(n,2)),c.setAttribute("color",new Bt(s,3)),c.computeVertexNormals(),c}function hs(r,t,e,i,n,s,o){for(let[a,l,c]of[[s,e,U(0,i/2,n/2)],[s,e,U(0,i/2,-n/2,0,Math.PI)],[o,n,U(e/2,i/2,0,0,Math.PI/2)],[o,n,U(-e/2,i/2,0,0,-Math.PI/2)]])r.add(a,new Ie(l,i),ft(t,c))}function Uo(r,t,e,i,n,s,o,a){let l=ft(U(t,e,i,0,n),U(0,0,0,0,0,0,s,s,s)),c=.92,h=.62,f=.44;r.add("stone",pt(c+.1,.1,h+.1,1.1,1.1),ft(l,U(0,0,0))),hs(r,ft(l,U(0,.03,0)),c,f,h,"hf","hs");let u=ft(l,U(0,f+.05,0,0,Math.PI/2));if(o==="flat"){r.add("stone",pt(c+.06,.07,h+.06,1.2,1.2),ft(l,U(0,f+.05,0)),"#e8cfa4");for(let d of[-1,1])r.add("stone",pt(.05,.09,h+.06,1.2,1.2),ft(l,U(d*(c/2+.01),f+.12,0)),"#e8cfa4");for(let d of[-1,1])r.add("stone",pt(c+.06,.09,.05,1.2,1.2),ft(l,U(0,f+.12,d*(h/2+.01))),"#e8cfa4")}else o==="thatch"?r.add("thatch",dx(h+.4,c+.36,.36),u):qn(r,u,h+.36,c+.34,.31,{ridge:(c+.34)/2*.74});if(r.add("wood",pt(.3,.03,.12),ft(l,U(0,.03,h/2+.1)),"#a08a74"),a()<.7)for(let d=0;d<3;d++)r.add("wood",pt(.1,.09,.1),ft(l,U(c/2+.1+d%2*.11,.05+(d>1?.09:0),-.1+d*.05,0,a())),"#c9a37a");if(a()<.6)for(let d=0;d<2;d++)r.add("clay",new Un(.05,10,8),ft(l,U(-c/2-.09,.05,.12+d*.11,0,0,0,1,1.15,1)))}var Kd={moat:{az:-.42,el:38,gate:2,B:[-17,-12.6,-8.4,-4.6,-1.25,7.2,11.2]},river:{az:-.18,el:40,gate:1,B:[-15,-10,-5.4,-1.4,7.4,12]},mount:{az:-.6,el:36,gate:0,B:[-14,-9.6,-6.2,-3.4,-1,7,9.4,12]},snow:{az:-.52,el:39,gate:1,B:[-13,-8,-3.2,7.6,11.6]},harbor:{az:-.3,el:42,gate:2,B:[-16,-11,-6.6,-1.8,7.6,11.6]},desert:{az:-.05,el:39,gate:3,B:[-15,-10.5,-6.2,-1.9,7.1,10.8]},plain:{az:-.7,el:37,gate:4,B:[-18,-12,-6.8,-1.6,7.6,12.6]}},Ir=class extends Vn{get arch(){return Kd[this.o.mood==="snow"&&this.terr==="mount"?"snow":this.terr]||Kd.plain}constructor(t,e){if(e.pmood&&(e={...e,mood:e.pmood,season:e.pseason,seed:7}),super(t,e),this.R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.siege){let i=this.arch;this.elH=i.el,this.fire.clear(),this.fireN=0,this.glowK=0,this.fireSpots=this.fs14;for(let[n,s]of this.camp)this.fire.add(n,this.h(n,s)+.02,s,.16,0,.55);this.az=this.az0=this.arch.az,this.tgt.x=oi-.05}else this.elH=31,this.az=this.az0=-.36,this.tgt.x=oi,this.tgt.z=Je+.05;this.el=Ts.degToRad(this.elH||38),this.resize(),e.plate&&this.setPlate(e.plate)}get terr(){return this.o.terr||"plain"}WHv(){return Mi}riverX(t){return this.terr==="moat"?6.83:5.45+Math.sin(t*.55+.6)*.1}fordK(t){let e=0;for(let i of this.fords||[])e=Math.max(e,1-st(.45,.95,Math.abs(t-i)));return e}wetAt(t,e){let i=0,n=this.terr;if(n==="moat"){let s=5.92+(Ye(t*1.3+3,e*1.3)-.5)*.34+Math.sin(e*.7)*.05;i=st(0,.34,t-s)*(1-st(7.95,8.05,t))}if(n==="river"){let s=Math.abs(t-this.riverX(e))+(Ye(t*2.2+3,e*2.2)-.5)*.22;i=1-st(.62,1.02,s),i=Math.min(i,1-this.fordK(e)*.62)}if(n==="harbor"){let s=e-(4.86+Math.sin(t*.8)*.12+(t<4.4?(4.4-t)*.55:0))+(Ye(t*2,e*2)-.5)*.2;i=Math.max(i,st(0,.7,s)*(t>7.9?1-st(7.9,8,t):1))}return i}h(t,e){return this.h16(t,e)+(this.pit?this.crH(t,e):0)}h16(t,e){let i=super.h(t,e),n=this.terr;if(!this.o.siege&&this.H15){let s=0;for(let[a,l,c]of this.H15){let h=Math.hypot(t-a,(e-l)*1.08)+(Ye(t*1.1+a,e*1.1)-.5)*.42,f=(c>.5?.74:.44)*(1-st(.32,c>.5?2.05:1.45,h));s=Math.max(s,f)+Math.min(s,f)*.25}i+=s;let o=Math.max(-2.2-t,t-13.8,-1.4-e,0);o>0&&(i+=st(0,7,o)*(1.1*ci(t*.16+3,e*.16+5)+.25*ci(t*.6,e*.6)))}if(this.o.siege&&(i=ut(i,cc+i*.35,st(8.75,9.55,t))),n==="river"||n==="harbor"||n==="moat"){let s=this.wetAt(t,e);i=ut(i*(1-st(0,.5,s)*.8),-.4,s)}if(n==="mount"){i-=.5*(1-st(2.6,7.3,t));for(let o of[_e(6,1),_e(6,6)]){let a=Math.hypot(t-o[0],(e-o[1])*1.05)+(Ye(t*2.6,e*2.6)-.5)*.18;i=Math.max(i,ut(i,.62+o[1]*0,1-st(.55,1.12,a)))}let s=e<-.35?-.35-e:e>6.6?e-6.6:0;s>0&&(i+=st(2.4,4.6,t)*(1-st(7.3,7.9,t))*st(0,1.1,s)*(1.1+Ye(t*1.2,e*1.2)*1.5)),t>13&&(i+=st(13,19,t)*2.6*ci(t*.3,e*.3))}if(n==="desert"&&(t<-1||e<-1.2||e>7.4)){let s=Math.max(-1-t,-1.2-e,e-7.4);i+=st(0,4,s)*(.55+.55*Math.sin(t*.7+e*.45+Math.sin(e*.4)*1.4))}return t>8.9||n!=="moat"||(i*=.6),i}deck(t,e){if(this.terr==="moat"){if(this.brK>.98&&Math.abs(e-oe)<.92&&t>5.62&&t<7.95)return .075;if(this.pont&&Math.abs(e-this.pont[1])<.4&&t>5.7&&t<8)return .05;if(this.rub&&Math.abs(e-this.rub[1])<.52&&t>5.7&&t<9.2)return this.rubY(t)}return this.terr==="harbor"&&Math.abs(e-_e(5,6)[1])<.44&&t>4.4&&t<7.85?.09:null}rubY(t){return .06+.62*st(6.6,8.1,t)+.05*Math.sin(t*9)}ground0(t,e){let i=this.deck(t,e);return i??(this.o.siege&&t>Be-De/2-.02&&t<Be+De/2+.02?Math.abs(e-oe)<Xn+.12||this.terr==="harbor"&&Math.abs(e-_e(8,6)[1])<.4?Math.max(.03,this.h(t,e)):Mi:this.h(t,e))}ground(){this.o.siege||(this.H15=this.hills.map(x=>[...x]),this.hills.length=0);let t=this.o,e=this.sea,i=this.wx.k,n=t.mood,s={...Vd[n]||Vd.plain};this.P=s;let o=n==="waste";this.wet=i==="rain"?1:i==="fog"?.5:i==="snow"||n==="snow"?.25:o?0:.34,this.terr==="river"&&(this.fords=[_e(6,1)[1],oe,_e(6,6)[1]]),this.brK=0,e==="\uAC00\uC744"&&n!=="snow"&&(s.grass=[1.45,1.02,.75],s.sun="#F8CC90"),e==="\uBD04"&&n!=="snow"&&(s.grass=[1.06,1.1,1.02]),e==="\uACA8\uC6B8"&&n!=="snow"&&!o&&(s.grass=[1.3,1.12,1.5],s.g*=.7);let a=new K(s.sun),l=i==="rain"||i==="fog"||i==="snow",c=this.S,h=this.sun,f=this.sd=new N(-.8,l?.62:.5,-.4).normalize();h.position.set(oi+f.x*20,f.y*20,Je+f.z*20),h.color.copy(a).lerp(new K("#dfe6ea"),l?.65:0),h.intensity=l?1.75:4.3;let u=h.shadow;u.mapSize.set(4096,4096),Object.assign(u.camera,{left:-14,right:14,top:11.5,bottom:-10.5,near:2,far:46}),u.bias=-4e-4,u.normalBias=.02,u.radius=2.2,this.R.shadowMap.type=en,c.children.filter(x=>x.isHemisphereLight).forEach(x=>{x.color.set(s.sky),x.groundColor.set(s.gnd),x.intensity=l?2.2:1.35});let d=new K(s.fog).lerp(new K("#8f9a9c"),l?.45:0);c.fog.color.copy(d),c.background=d.clone(),this.env.uFog.value.copy(d),this.env.uSh.value.set(-f.x/f.y*.74,0,-f.z/f.y*.74);let p=l?[.46,.5,.54]:[.56,.52,.46];this.env.uTint.value.set(...p);{let x=new Hn,v=new Un(10,32,16),M=new se({side:fi,uniforms:{a:{value:new K(s.sky)},b:{value:d},c:{value:new K(s.gnd)},s:{value:a},d:{value:f}},vertexShader:"varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 a,b,c,s,d; varying vec3 v; void main(){ vec3 n=normalize(v); vec3 k=n.y>0.?mix(b*1.15,a*.85,pow(n.y,.5)):mix(b*.8,c*.5,pow(-n.y,.4)); k+=s*pow(max(dot(n,d),0.),60.)*${l?"1.":"7."}+s*pow(max(dot(n,d),0.),6.)*${l?".12":".5"}; gl_FragColor=vec4(k,1.); }`});x.add(new kt(v,M));let b=new gr(this.R);this.envT=b.fromScene(x,.02).texture,c.environment=this.envT,c.environmentIntensity=l?.55:.42,b.dispose(),v.dispose(),M.dispose()}let g=x=>new Vi({vertexColors:!0,roughness:.9,metalness:0,...x}),A=this.wet,m=n==="snow",E=(x,v)=>(m&&(x.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vNw=normalize(mat3(modelMatrix)*objectNormal);`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.92),smoothstep(.35,.8,vNw.y)*${v});`)}),x),_=x=>{let v=x.onBeforeCompile;return x.onBeforeCompile=M=>{v&&v(M),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.)).xyz;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; `+Wi.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")).replace("#include <map_fragment>",`#include <map_fragment>
 { float l=dot(diffuseColor.rgb,vec3(.33,.45,.22)); diffuseColor.rgb=mix(vec3(l)*vec3(1.05,1.02,.94),diffuseColor.rgb,.30)*1.05; vec2 q=vec2(vQ.z+vQ.x*.7,vQ.y); float st=nN(vec2(q.x*2.3,q.y*.5))*.6+nN(q*vec2(7.,1.6))*.4; diffuseColor.rgb*=.72+.46*st; float mo=smoothstep(.50,.78,nN(q*vec2(1.6,1.1)+4.)*.6+nN(q*6.)*.4+(.55-vQ.y)*.20); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.075,.022)*(.7+nN(q*30.)*.8),mo*${o||m?".1":".62"}); diffuseColor.rgb*=smoothstep(-.5,.5,vQ.y)*.35+.65; }`)},x.customProgramCacheKey=()=>"moss"+m+o,x},y=Bi("stone");this.K=new Si;let S=o;this.mats={stone:E(g({map:y,bumpMap:y,bumpScale:3,roughness:.92-.3*A,color:S?"#e9c79a":"#cfd2cc"}),.85),tile:E(g({color:"#4b504e",roughness:.62-.22*A,metalness:.05,side:Ee}),.9),wood:E(g({map:Rs(128,128,(x,v,M)=>{let b=He(3);x.fillStyle="#74614c",x.fillRect(0,0,v,M);for(let w=0;w<220;w++){let T=50+b()*90|0;x.fillStyle=`rgba(${T+18},${T+2},${T*.78|0},.30)`,x.fillRect(0,b()*M,v,1+b()*2)}},1),roughness:.86-.25*A}),.5),hf:g({map:Bi("house_f",!1),roughness:.95}),hs:g({map:Bi("house_s",!1),roughness:.95}),pav:g({map:Bi("pavil",!1),roughness:.75}),gate:g({map:Bi("gate",!1),roughness:.7}),thatch:E(g({map:Bi("thatch"),bumpMap:Bi("thatch"),bumpScale:2,roughness:1,color:"#e6dcc6"}),.9),cloth:g({roughness:1,side:Ee}),clay:g({color:"#6b4634",roughness:.5}),rock:E(g({map:Bi("dirt"),bumpMap:Bi("dirt"),bumpScale:3,color:S?"#c9a274":"#8f8d84",roughness:.95-.3*A}),.9)},this.mats.stone=_(this.mats.stone),this.terrain()}terrain(){let s=new Ie(52,40,400,300);s.rotateX(-Math.PI/2),s.translate(oi+1,0,Je-6);let o=s.attributes.position,a=new Float32Array(o.count*4),l=this.o,c=this.terr,h=this.P,f=Object.keys(l.cells).filter(g=>l.cells[g]==="f").map(g=>_e(...g.split(",").map(Number)));for(let g=0;g<o.count;g++){let A=o.getX(g),m=o.getZ(g),E=this.h(A,m);o.setY(g,E);let _=.14,y=Math.hypot(this.h(A+_,m)-E,this.h(A,m+_)-E)/_,S=ci(A*.55+20,m*.55,4),x=ci(A*1.9,m*1.9+8,3),v=st(.66-h.g*.46,.8-h.g*.3,S*.8+x*.32),M=Math.abs(m-(Je+Math.sin(A*.42)*.55+(x-.5)*.5)),b=(1-st(.1,.62,M))*.8;if(l.siege&&A>9.4){let R=1-st(.3,.95,Math.abs(A-11.55-Math.sin(m*.5)*.5+(x-.5)*.7));b=Math.max(b,R)}for(let[R,F]of f){let L=Math.hypot(A-R,m-F);L<1&&(v=Math.max(v,(1-st(.4,1,L))*.8))}v*=1-b*.85;let w=this.wetAt(A,m),T=st(0,.25,w);v*=1-T;let I=st(.75,1.5,y+(x-.5)*.5);c==="mount"&&(I=Math.max(I,st(.25,.5,E-.1)*.9*(A<8?1:0)));let C=A<-.4?1-st(.5,2.4,Math.abs(A+1.8)):0;v*=1-C*.55,l.siege&&A>8.6&&A<17&&(v*=.62);for(let[R,F]of this.pools){let L=Math.hypot(A-R,m-F);w=Math.max(w,(1-st(.36,.82,L))*.9)}a.set([v,w,b,I],g*4)}s.setAttribute("aS",new ge(a,4)),s.computeVertexNormals();let u=this.wet,d=new Vi({map:Bi("dirt"),roughness:1,metalness:0});d.onBeforeCompile=g=>{Object.assign(g.uniforms,{tG:{value:Bi("grass")},tR:{value:Bi("stone")},cD:{value:new N(...h.dirt)},cG:{value:new N(...h.grass)},uWet:{value:u}}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS; varying vec4 vS; varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=aS; vP=position;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tR; uniform vec3 cD; uniform vec3 cG; uniform float uWet; varying vec4 vS; varying vec3 vP; float gWet; ${Wi.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")}`).replace("#include <map_fragment>",`vec2 q=vP.xz*.36; mat2 r=mat2(.8,.6,-.6,.8); vec3 d=texture2D(map,q).rgb, d2=texture2D(map,r*q*.31).rgb; d=d*(d2/vec3(.245,.153,.071)*.55+.45); d=mix(vec3(dot(d,vec3(.35,.5,.15))),d,.66)*cD*.92; vec3 gg=texture2D(tG,q*1.05).rgb, g2=texture2D(tG,r*q*.29).rgb; gg=gg*(g2/vec3(.109,.107,.026)*.5+.5)*cG; gg=mix(vec3(dot(gg,vec3(.33))),gg,.74)*vec3(1.02,.98,1.0);
    float lum=dot(gg,vec3(.33)); float nz=wvN(vP.xz*1.7)*.6+wvN(vP.xz*5.3)*.4; float ga=smoothstep(.36,.64,vS.x+(nz-.5)*.75+(lum-.09)*1.6); vec3 k=mix(d,gg,ga); k*=mix(1.,1.16,vS.z*(1.-ga)); vec3 rk=mix(vec3(dot(d,vec3(.4))),d,.35)*1.15; k=mix(k,rk,vS.w*smoothstep(.3,.6,nz+vS.w*.4));
    float pud=smoothstep(.62,.70,wvN(vP.xz*.83+11.)*.75+wvN(vP.xz*2.9)*.25+(uWet-.6)*.11+vS.z*.045-vS.w)*(1.-ga)*step(.2,uWet); float damp=clamp(uWet*.55*(1.-ga*.5)+smoothstep(.02,.35,vS.y)*.9,0.,1.); gWet=max(damp*.62,pud*.97); k*=mix(1.,.52,max(damp*.8,pud)); diffuseColor.rgb=k;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.97,.06,smoothstep(.55,.97,gWet)); roughnessFactor=min(roughnessFactor,1.-gWet*.45);").replace("#include <normal_fragment_maps>","{ float e=.02; float a=nN(vP.xz*26.)+nN(vP.xz*61.)*.5; float bx=nN((vP.xz+vec2(e,0.))*26.)+nN((vP.xz+vec2(e,0.))*61.)*.5-a, bz=nN((vP.xz+vec2(0.,e))*26.)+nN((vP.xz+vec2(0.,e))*61.)*.5-a; vec3 nw=vec3(-bx,0.,-bz)*.55*(1.-smoothstep(.6,.95,gWet)); normal=normalize(normal+(viewMatrix*vec4(nw,0.)).xyz); }")};let p=this.terM=new kt(s,d);p.receiveShadow=!0,this.S.add(p)}water(){let t=this.terr,e=[];if(t==="river"||t==="moat"){let l=new Ie(t==="moat"?2.5:3,44,1,1);l.rotateX(-Math.PI/2),l.translate(t==="moat"?6.85:5.45,0,-5),e.push([l,-.13])}if(t==="harbor"){let l=new Ie(46,16,1,1);l.rotateX(-Math.PI/2),l.translate(6,0,12),e.push([l,-.1])}for(let[l,c]of this.pools){let h=new Ie(1.7,1.7);h.rotateX(-Math.PI/2),h.translate(l,0,c),e.push([h,-.045])}if(!e.length)return;let i=this.sea==="\uACA8\uC6B8"||this.o.mood==="snow",n=t==="river"||t==="moat"?1:0,s=new Vi({color:i?"#b9cdd6":t==="marsh"?"#39412c":"#2f4642",roughness:i?.28:.09,metalness:0,transparent:!0,opacity:i?.94:.84}),o=this.env.uTime,a=this.wx.k==="rain"?1:0;s.onBeforeCompile=l=>{l.uniforms.uTime=o,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vP; ${Wi.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")}`).replace("#include <normal_fragment_maps>",`{ vec2 q=vP.xz; vec2 f=vec2(${t==="moat"?"uTime*.03,-uTime*.10":n?"uTime*.05,-uTime*.55":"uTime*.12,uTime*.10"}); float e=.03; vec2 a=q*vec2(3.4,${n?"1.7":"3.4"})+f*2., b=q*8.5+f*4.; float h0=nN(a)+nN(b)*.4${a?"+nN(q*24.+uTime*7.)*.35":""}; float h1=nN(a+vec2(e*3.4,0.))+nN(b+vec2(e*8.5,0.))*.4${a?"+nN((q+vec2(e,0.))*24.+uTime*7.)*.35":""}; float h2=nN(a+vec2(0.,e*3.))+nN(b+vec2(0.,e*8.5))*.4${a?"+nN((q+vec2(0.,e))*24.+uTime*7.)*.35":""}; vec3 n=vec3(h0-h1,0.,h0-h2)*${i?".25":"1.35"}; normal=normalize(normal+(viewMatrix*vec4(n,0.)).xyz); }`).replace("#include <color_fragment>",`#include <color_fragment>
 { vec2 q=vP.xz; float fo=nN(q*vec2(5.,${n?"1.6":"5."})+vec2(0.,-uTime*${n?"1.5":".2"})); diffuseColor.rgb+=vec3(.22,.25,.24)*smoothstep(.86,.99,fo)*${i?"0.":t==="river"?".8":".12"}; ${i?"float ck=smoothstep(.03,.0,abs(nN(q*4.)-.5)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.93,.97),ck*.5);":""} }`)};for(let[l,c]of e){let h=new kt(l,s);h.position.y=c,h.renderOrder=1,h.receiveShadow=!0,this.S.add(h)}}flora(){let t=this.rnd,e=this.o,i=e.mood,n=i==="snow",s=this.terr,o=this.sea,a=i==="waste",l=n?"pineS":"pine",c=n?"winter":o==="\uBD04"?"spring":o==="\uAC00\uC744"?"autumn":o==="\uACA8\uC6B8"?"winter":"green",h=[],f=this.wx.k==="rain"?.8:.98;this.cellTrees={};let u=(b,w,T,I)=>!e.siege&&b>-3.6&&b<16&&w>-2.6&&w<10||h.push([b,this.h(b,w)-.02,w,I?l:c,t()*3|0,T*(I?.185:.172),f*(.86+t()*.24),t()<.5]);for(let b in e.cells)if(e.cells[b]==="f"){let[w,T]=_e(...b.split(",").map(Number));if(e.siege)for(let I=0;I<3;I++){let C=I*2.1+t();u(w+Math.cos(C)*.27,T+Math.sin(C)*.25,.52+t()*.18,t()<.35)}else for(let I=0;I<5;I++){let C=Math.PI*(1.02+I*.24)+(t()-.5)*.12;u(w+Math.cos(C)*.46,T+Math.sin(C)*.44,.62+t()*.24,t()<.4)}}let d=a?60:i==="forest"?620:i==="hill"||s==="mount"?430:360;for(let b=0,w=0;b<d&&w<6e3;w++){let T=oi+(t()-.5)*42,I=Je+(t()-.66)*32;Math.hypot(Math.max(-3.4-T,0,T-12.4),Math.max(-1-I,0,I-7.3))<.1||I>8.6&&t()<.75||e.siege&&T>7.4&&T<9.8||e.siege&&T>9.8&&T<21&&t()<.72||T>-5.4&&T<5.4&&I>-7.4&&I<0&&t()<.88||T<-.8&&T>-4.8&&I>-.8&&I<7.4||this.wetAt(T,I)>.1||ci(T*.33+3,I*.33)<.45&&t()<.86||(u(T,I,.62+t()*.38,t()<(i==="hill"||s==="mount"?.75:.3)),b++)}let p={el:this.el,uRt:this.env.uR,uTime:this.env.uTime,uFog:this.env.uFog,uFr:this.env.uFr,uPos:this.uPos},g=this.wx.k!=="clear"&&this.wx.k!=="wind",A=n?[.98,1.02,1.08]:g?[.8,.86,.86]:[1.04,.98,.84];this.S.add(bn(h,{...p,uTint:{value:new N(...A)},map:ki("art/n_trees.webp"),sun:this.sd,sway:.012*(this.wx.k==="wind"?3:1)}));let m=[],E=[],_=a?160:n?700:3e3;for(let b=0;b<_*7&&E.length<_;b++){let w=oi+(t()-.45)*27,T=Je+(t()-.55)*19;ci(w*.55+20,T*.55,4)<.52-this.P.g*.22+t()*.16||Math.abs(T-Je-Math.sin(w*.42)*.55)<.5&&t()<.8||e.siege&&w>7.6&&w<8.95||this.deck(w,T)!=null||this.wetAt(w,T)>.12||E.push([w,this.h(w,T)-.012,T,"grass",t()<.85?t()<.5?0:1:2,.06+t()*.08,.42+t()*.3,t()<.5])}if(s==="river"||s==="marsh"||s==="harbor"||s==="moat")for(let b=0;b<900;b++){let w,T;if(s==="moat"){if(T=-16+t()*27,w=5.98+t()*.3-t()*t()*.5,Math.abs(T-oe)<1)continue}else if(s==="river"){if(T=-9+t()*20,w=this.riverX(T)+(t()<.5?-1:1)*(.84+t()*.2),this.fordK(T)>.3)continue}else{let C=this.pools[t()*this.pools.length|0];if(!C||b>420)break;let R=t()*6.3;w=C[0]+Math.cos(R)*(.5+t()*.14),T=C[1]+Math.sin(R)*(.5+t()*.14)}let I=t()<.45;E.push([w,Math.max(-.12,this.h(w,T))-.02,T,"grass",I?3:t()<.5?0:1,(I?.15:.1)+t()*.12,.42+t()*.34,t()<.5])}if(s==="moat"||s==="river")for(let b=0;b<46;b++){let w=-15+t()*26;if(Math.abs(w-oe)<1.3||this.fordK(w)>.1)continue;let T=(s==="moat"?5.62:this.riverX(w)-1.15)-t()*.35;w>-.4&&w<6.6&&t()<.7||m.push([T,this.h(T,w)-.03,w,"green",t()*3|0,(.24+t()*.22)*.1152,f*(.8+t()*.2),t()<.5])}if(e.siege&&!a)for(let b=0;b<260;b++){let w=-6+t()*17;Math.abs(w-oe)<Xn+.3||E.push([Be-De/2-.06-t()*.08,s==="moat"?-.14:0,w,"grass",t()*3|0,.12+t()*.16,.44+t()*.25,t()<.5])}let y=n?[1.5,1.35,1.9]:o==="\uAC00\uC744"?[1.5,1.06,.75]:o==="\uACA8\uC6B8"?[1.45,1.2,1.05]:a?[1.5,1.2,.8]:[.74,.74,.5];this.S.add(bn(E,{...p,map:ki("art/n_grassclump.webp"),uTint:{value:new N(...y).multiplyScalar(f*.92)},sway:.09})),m.length&&this.S.add(bn(m,{...p,uTint:{value:new N(...A)},map:ki("art/n_trees.webp"),sun:this.sd,sway:.02}));let S=b=>{let w=new Di(1,2),T=w.attributes.position;for(let C=0;C<T.count;C++){let R=T.getX(C),F=T.getY(C),L=T.getZ(C),H=.72+.5*Ye(R*1.5+b,L*1.5+F*1.7)+.12*Ye(R*5+b,L*5+F*4);T.setXYZ(C,R*H,F*H*.72,L*H)}w.computeVertexNormals();let I=w.attributes.uv;for(let C=0;C<I.count;C++)I.setXY(C,T.getX(C)*.5+T.getZ(C)*.3,T.getY(C)*.6+T.getZ(C)*.3);return w},x=[S(3),S(9),S(17)];this.rocks=x;let v=this.K,M=(b,w,T,I)=>v.add("rock",x[t()*3|0],U(b,this.h(b,w)+T*.12,w,0,t()*6,0,T,T*(I||1),T*(.8+t()*.4)));for(let b=0;b<110;b++){let w=oi+(t()-.5)*26,T=Je+(t()-.6)*18,I=w>-.6&&w<12&&T>-.6&&T<6.6;this.deck(w,T)!=null||this.wetAt(w,T)>.1||e.siege&&w>5.5&&w<9.4&&s==="moat"||e.siege&&w>7.4&&w<9||M(w,T,I?.02+t()*.03:.03+t()*t()*.24)}if(s==="river")for(let b of this.fords)for(let w=0;w<13;w++)M(4.7+w*.125+(t()-.5)*.12,b+(t()-.5)*.6,.05+t()*.05,.7);if(s==="mount")for(let b=0;b<120;b++){let w=4.6+t()*3,T=-1.6+t()*9.6,I=Math.min(...[_e(6,1),_e(6,6)].map(C=>Math.hypot(w-C[0],T-C[1])));I<.68||T>1.75&&T<4.4||I>1.25&&T>-.3&&T<6.5||M(w,T,.09+t()*.16,1.1+t()*.8)}}props(){let t=this.K,e=this.rnd,i=this.o,n=(m,E)=>this.h(m,E),o="#"+new K(i.color(i.aO??1)).clone().lerp(new K("#5a4636"),.25).getHexString(),a="#"+new K(i.color(i.dO)).lerp(new K("#5a4636"),.3).getHexString();this.camp=[],this.cf=[];let l=(m,E,_,y)=>{let S=n(m,E),x=U(m,S,E,0,e()*.8-.4,0,_,_,_),v=16,M=(b,w,T,I,C)=>{let R=[],F=[],L=[];for(let z=0;z<v*2;z++){let O=z/(v*2)*6.2832,Q=(z+1)/(v*2)*6.2832,et=J=>1+(J%2?.035:-.015),ot=(J,dt,bt)=>[Math.cos(J)*ut(b,w,bt)*et(dt),I+T*(bt-(C?Math.sin(bt*Math.PI)*.1:0)),Math.sin(J)*ut(b,w,bt)*et(dt)],Dt=4;for(let J=0;J<Dt;J++){let dt=ot(O,z,J/Dt),bt=ot(Q,z+1,J/Dt),Pt=ot(Q,z+1,(J+1)/Dt),ht=ot(O,z,(J+1)/Dt);for(let we of[dt,Pt,bt,dt,ht,Pt])R.push(...we);let Lt=z%2?.95:.8;for(let we=0;we<6;we++)L.push(Lt,Lt,Lt)}}let H=new ce;return H.setAttribute("position",new Bt(R,3)),H.setAttribute("color",new Bt(L,3)),H.computeVertexNormals(),H};t.add("cloth",M(.4,.4,.22,0),x,"#c8b893"),t.add("cloth",M(.47,.03,.4,.2,1),x,"#dccfae"),t.add("cloth",M(.475,.455,.045,.185),x,y),t.add("cloth",M(.415,.405,.05,0),x,y),t.add("wood",Kt(.012,.015,.8),ft(x,U(0,.4,0))),t.add("cloth",new Ie(.18,.21),ft(x,U(0,.105,.412)),"#2a211a");for(let b=0;b<8;b++){let w=b*.785+.3;t.add("wood",Kt(.003,.003,.42,4),ft(x,U(Math.cos(w)*.53,.12,Math.sin(w)*.53,Math.sin(w)*-.9,0,Math.cos(w)*.9)),"#d8cbb0")}},c=(m,E,_)=>{let y=U(m,n(m,E),E,0,_,0,.72,.72,.72);t.add("wood",pt(.5,.02,.02),ft(y,U(0,.22,0)));for(let S of[-1,1])t.add("wood",Kt(.013,.016,.3),ft(y,U(S*.23,.13,0)));for(let S=0;S<6;S++)t.add("wood",Kt(.006,.007,.62,5),ft(y,U(-.2+S*.08,.3,.03,-.14,0,(e()-.5)*.08)),"#a5825c"),t.add("clay",new Ti(.013,.06,5),ft(y,U(-.2+S*.08,.62,-.015,-.14)),"#b9bdbb")},h=(m,E,_)=>t.add("wood",pt(.13*_,.12*_,.13*_),U(m,n(m,E)+.055*_,E,0,e()*2),"#b8906a"),f=(m,E)=>t.add("wood",Kt(.05,.045,.13,12),U(m,n(m,E)+.06,E),"#8a674a"),u=(m,E,_,y)=>{let S=Math.ceil(Math.hypot(_-m,y-E)/.16),x=-Math.atan2(y-E,_-m);for(let v=0;v<=S;v++){let M=ut(m,_,v/S),b=ut(E,y,v/S);t.add("wood",Kt(.013,.017,.3+e()*.05,6),U(M,n(M,b)+.12,b,(e()-.5)*.1,0,(e()-.5)*.1),"#9a785a")}for(let v of[.1,.21])t.add("wood",pt(Math.hypot(_-m,y-E),.018,.018),U((m+_)/2,n((m+_)/2,(E+y)/2)+v,(E+y)/2,0,x),"#8d6c50")},d=(m,E,_)=>{let y=U(m,n(m,E)+.13,E,0,_);t.add("wood",Kt(.02,.02,.8,7),ft(y,U(0,0,0,0,0,Math.PI/2)),"#8a6a4e");for(let S=0;S<7;S++)for(let x of[-1,1])t.add("wood",Kt(.004,.011,.42,6),ft(y,U(-.33+S*.11,0,0,x*.8)),"#a07c5a")},p=(m,E,_)=>{let y=U(m,n(m,E),E,0,_);for(let S of[-1,1]){t.add("wood",pt(.72,.04,.04),ft(y,U(0,.08,S*.115))),t.add("wood",pt(.04,.46,.04),ft(y,U(.12,.28,S*.115,0,0,.42))),t.add("wood",pt(.04,.46,.04),ft(y,U(-.06,.28,S*.115,0,0,-.42)));for(let x of[-.28,.28])t.add("wood",Kt(.09,.09,.03,14),ft(y,U(x,.08,S*.21,Math.PI/2)))}t.add("wood",Kt(.018,.018,.42,8),ft(y,U(.03,.47,0,Math.PI/2))),t.add("wood",pt(.95,.03,.03),ft(y,U(-.16,.4,0,0,0,.42)),"#a5815f"),t.add("rock",this.rocks[1],ft(y,U(.27,.5,0,0,0,0,.09,.09,.09)))},g=i.siege;if([[-3.6,.2,.72],[-4.5,1.2,.75],[-3.7,3,.72],[-4.6,3.9,.78],[-3.5,5.7,.75],[-4.4,6.4,.72],[-5.3,2.4,.7],[-5.6,.2,.7],[-5.5,5.1,.72],[-6.4,3.6,.72],[-5.2,-2,.7],[-6.2,-3.2,.7],[-5,-4.4,.68],[-6.6,-.9,.7]].forEach(([m,E,_])=>{g&&this.wetAt(m,E)<.1&&l(m,E,_,o)}),g&&(this.cf.push([-2.9,2],[-3,4.6]),c(-2.5,2.7,1.3),c(-2.6,5.4,1.4)),g)for(let m=0;m<22;m++)(e()<.6?h:f)(-2.6-e()*2.6,-1+e()*7,.55+e()*.4);g&&this.engines(t),this.flags=[[-2.7,1.2],[-2.8,4]],!g&&this.terr==="plain"&&(((E,_,y,S)=>{for(let x=0;x<S/.11;x++)for(let v=0;v<y/.5;v++){let M=E+(v+.5)*.5-y/2,b=_+x*.11-S/2;t.add("cloth",pt(.48,.05,.05),U(M,n(M,b)+.02,b),this.sea==="\uAC00\uC744"?"#b8923c":this.sea==="\uACA8\uC6B8"?"#8d846c":"#5f7038")}})(3.6,-2.9,2.6,1.1),Uo(t,1.2,n(1.2,-3.3),-3.3,.3,.95,"thatch",e),Uo(t,5.7,n(5.7,-3.5),-3.5,-.25,.7,"thatch",e));for(let[m,E]of this.cf){let _=n(m,E);for(let y=0;y<5;y++)t.add("wood",Kt(.014,.018,.2,6),U(m+Math.cos(y*1.25)*.05,_+.05,E+Math.sin(y*1.25)*.05,Math.sin(y*1.25)*.9,0,-Math.cos(y*1.25)*.9),"#4a3626");for(let y=0;y<8;y++)t.add("rock",this.rocks[0],U(m+Math.cos(y*.785)*.13,_+.02,E+Math.sin(y*.785)*.13,0,y,0,.035,.03,.035));this.camp.push([m,E])}this.terr==="harbor"&&this.dock(),g&&this.spots(t,h,f,d),g||(this.K.build(this.mats,this.S),this.flagsUp(),this.crowdField())}spots(t,e,i,n){let s=this.terr,o=(a,l)=>this.h(a,l);if(s==="river"){Uo(t,7.15,o(7.15,-.35),-.35,.1,.62,"thatch",()=>.9),Uo(t,7.2,o(7.2,-1.25),-1.25,-.1,.62,"tile",()=>.9);for(let a=0;a<9;a++)(a%2?e:i)(6.75+a%3*.115,.18+(a/3|0)*.13,.8)}if(s==="desert")for(let[a,l]of[[5,1],[6,6]]){let[c,h]=_e(a,l),f=h-.44,u=o(c,f),d=14;for(let p=0;p<3;p++)for(let g=0;g<d;g++){let A=(g+p*.5)/d*6.283;t.add("stone",pt(.105,.07,.08,.9,.9),U(c+Math.cos(A)*.23,u+.03+p*.07,f+Math.sin(A)*.23,0,-A+Math.PI/2))}t.add("clay",Kt(.19,.19,.02,16),U(c,u+.12,f),"#1c2c30");for(let p of[-1,1])t.add("wood",Kt(.018,.02,.52,6),U(c+p*.24,u+.26,f));t.add("wood",Kt(.02,.02,.56,8),U(c,u+.46,f,0,0,Math.PI/2)),t.add("wood",Kt(.045,.036,.08,10),U(c+.06,u+.3,f))}if(s==="plain")for(let[a,l]of[[7,1],[7,4],[7,6]]){let[c,h]=_e(a,l);n(c-.52,h-.34,1.2),n(c-.52,h+.34,1.9)}}engines(t){let e=(s,o)=>this.h(s,o),i="wood",n=(s,o,a,l)=>{let c=U(s,e(s,o),o,0,a,0,l,l,l),h=2.3;for(let f of[-1,1])for(let u of[-1,1])t.add(i,Kt(.035,.045,h,6),ft(c,U(f*.34,h/2+.12,u*.34,u*.055*-1,0,f*.055)),"#a07a58");for(let f=0;f<4;f++){let u=.24+f*.56,d=.8-f*.075;t.add(i,pt(d+.06,.05,d+.06),ft(c,U(0,u,0)),"#9a7554");for(let p of[-1,1])t.add(i,pt(.04,.4,d-.04),ft(c,U(p*(d/2-.02),u+.24,0)),"#7e5d42"),t.add(i,pt(d-.04,.4,.04),ft(c,U(0,u+.24,p*(d/2-.02))),"#74553c"),t.add(i,pt(d*1.12,.035,.02),ft(c,U(0,u+.26,p*(d/2+.02),0,0,.5*p)),"#b08a66"),t.add(i,pt(.02,.035,d*1.12),ft(c,U(p*(d/2+.02),u+.26,0,.5*p)),"#b08a66")}t.add("cloth",pt(.92,.03,.92),ft(c,U(0,h+.42,0)),"#6d5a40"),t.add(i,pt(.74,.05,.74),ft(c,U(0,h+.14,0)),"#9a7554");for(let f of[-1,1])for(let u of[-1,1])t.add(i,Kt(.02,.02,.3,5),ft(c,U(f*.32,h+.28,u*.32)),"#80604a");for(let f of[-.3,0,.3])for(let u of[-1,1])t.add(i,Kt(.13,.13,.06,16),ft(c,U(f,.12,u*.42,Math.PI/2)),"#6d4f38");t.add(i,pt(.5,.03,.5),ft(c,U(.52,h-.16,0,0,0,-.9)),"#8d6b4e")};n(-1.55,-1.7,.12,.8),n(1.1,-3.3,.18,.8),this.arms=[],this.treb(-.35,1.15,.05,.86),this.treb(-.45,4.65,-.05,.86),this.terr==="moat"&&(this.foeT=this.treb(12.9,2.7,Math.PI-.08,.74,1))}treb(t,e,i,n,s){let o="wood",a=this.h(t,e),l=new Re,c=new Si;for(let m of[-1,1])c.add(o,pt(1.5,.06,.07),U(0,.1,m*.26),"#d8bd9a"),c.add(o,pt(.06,1.02,.06),U(.21,.56,m*.24,0,0,.4),"#e0c7a4"),c.add(o,pt(.06,1.02,.06),U(-.21,.56,m*.24,0,0,-.4),"#e0c7a4"),c.add(o,pt(.6,.045,.04),U(0,.45,m*.26),"#c0a484");for(let m of[-.62,0,.62])c.add(o,pt(.06,.06,.62),U(m,.1,0),"#c0a484");c.add(o,Kt(.03,.03,.62,8),U(0,1,0,Math.PI/2),"#8a6a4e");for(let m=0;m<8;m++)c.add("rock",this.rocks[m%3],U(-.98+m%3*.16,.07+(m>5?.11:0),.46+(m>>1)%3*.12,0,m,0,.085,.08,.085));c.build(this.mats,l);let h=new Re;{let m=new Si;m.add(o,Kt(.07,.07,.42,14),U(0,0,0,Math.PI/2),"#a5815f"),m.add(o,Kt(.026,.026,.8,10),U(0,0,0,Math.PI/2),"#8a6a4e");for(let E of[-1,1])for(let _=0;_<4;_++)m.add(o,Kt(.011,.011,.34,6),U(0,0,E*.36,0,0,_*Math.PI/4),"#8a6a4e");m.build(this.mats,h),h.position.set(-.55,.22,0),l.add(h)}let f=new Re,u=new Si;u.add(o,Kt(.028,.05,1.75,8),U(-.42,0,0,0,0,Math.PI/2),"#e8d0ae"),u.add(o,pt(.3,.34,.34),U(.46,-.26,0),"#a5866a"),u.add("clay",pt(.31,.04,.35),U(.46,-.2,0),"#565858"),u.add("clay",pt(.31,.04,.35),U(.46,-.34,0),"#565858"),u.add("cloth",pt(.18,.03,.14),U(-1.28,-.05,0),"#4a3a28"),u.build(this.mats,f);let d=this.o.crew?this.boulder():new kt(this.rocks[0],this.mats.rock.clone());this.o.crew||(d.material.vertexColors=!1),d.position.set(-1.28,.07,0),d.visible=!1,d.castShadow=!0,f.add(d),f.position.set(0,1,0),f.rotation.z=-1.15,l.add(f),l.position.set(t,a,e),l.rotation.y=i,l.scale.setScalar(n),this.S.add(l);let p=new kt(new Le(.011,.011,1,5),new Vi({color:"#8a6f48",roughness:1}));p.visible=!1,l.add(p);let g=new kt(d.geometry,d.material);g.visible=!1,g.castShadow=!0,l.add(g);let A={G:l,g:f,b:d,dr:h,rp:p,cs:g,x:t,y:a,z:e,a:i,s:n,foe:s,l:0,t:null};return s||this.arms.push(A),(this.trebs=this.trebs||[]).push(A),A}setLoad(t,e){for(let i of this.trebs||[])if(!!i.foe==!!e&&i.l!==t){let n=i.g.rotation.z,s=[-1.15,-.18,.6,.66][t],o=this.now,a=t>i.l?2200:400;i.l=t;let l=i.t={};t<2&&(i.b.visible=!1),this.tweens.push(c=>{if(i.t!==l)return!1;let h=ee((c-o)/a,0,1),f=Math.floor(h*6)/6,u=ut(f,h,.35);return i.g.rotation.z=ut(n,s,u),h<1&&Math.random()<.1&&this.puff(i.x-.4*Math.cos(i.a),i.z,1,"#a5977c",.5),h>=1&&t>=2&&(i.b.visible=!0,i.b.scale.setScalar(t>=3?.185:.125),this.puff(i.x-1*Math.cos(i.a)*i.s,i.z,4,"#a5977c",.6)),h<1}),i.pull=[o,o+a]}}loader(t,e,i,n){for(let s of this.arms||[]){let o=e*.58;if(!n){s.cy=null,s.lo=null,s.rp.visible=!1,s.cs.visible=!1;continue}s.t={},s.l=2;let a=ee(t/o,0,1),l=ut(a,st(0,1,a),.45),c=ut(-1.15,.62,l);s.g.rotation.z=c+(a>=1?.012*Math.exp(-(t-o)*5)*Math.sin((t-o)*26):0);let h=4;s.dr.rotation.z=l*h*Math.PI+Math.PI/8;let f=Math.floor(l*h*4);s.ck!==f&&(s.ck=f,a<1&&f&&s===this.arms[0]&&Oi("chain",.07)),s.lo=a<1?{c:l*h}:null;let u=-1.02*Math.cos(c),d=1-1.02*Math.sin(c),p=u+.55,g=d-.24,A=Math.hypot(p,g);s.rp.visible=!0,s.rp.scale.set(1,A,1),s.rp.position.set(-.55+p/2,.24+g/2,0),s.rp.rotation.z=Math.atan2(-p,g);let m=(t-o)/(e-o),E=(t-e)/(i-e),_=m>=1,y=_?E:m;if(s.b.visible=m>=.86,s.b.scale.setScalar(ut(.125,.185,st(.84,.92,E))),y>0&&y<1){let S=-1.28*Math.cos(c)-.07*Math.sin(c),x=1-1.28*Math.sin(c)+.07*Math.cos(c),v=[-.86,.1,.6],M=[-.9,.28,.6],b=[S+.02,.28,.1],w=[S,x+.02,0],T=(C,R,F)=>C.map((L,H)=>ut(L,R[H],F)),I=y<.24?T(v,M,st(.1,.24,y)):y<.7?T(M,b,st(-.04,1.04,(y-.24)/.46)):T(b,w,st(.7,.82,y));y>=.7&&y<.84&&(I[1]+=.05*Math.sin((y-.7)/.14*Math.PI)),s.cs.visible=y<.9,s.cs.position.set(...I),s.cs.scale.setScalar(_?.15:.125),s.cy={u:y,S:I,C:b,dt:_?i-e:e-o}}else s.cy=null,s.cs.visible=!1}}crewMan(t,e){let i=t.R,n=t.i,s=t[0],o=t[4],a=e*.001+t[6],l,c,h=76,f=1,u=i.cy,d=(_,y)=>(Math.floor(_*y)%y+y)%y,p=1.24*su/i.s;if(n<4){let _=n%2?1:-1,y=n<2?-1:1;l=-.55+_*.1152,c=y*.36,f=-_;let S=i.lo?i.lo.c+(y>0?.5:0):i.hc||0;i.lo&&(i.hc=0);let x=i.lo?d(S,24):0;h=i.lo?_<0?x:23-x:76+(Math.sin(a*1.1)>0?1:0),i.lo||(l+=_*.05)}else if(n<6){let _=n===4?-1:1,y=n===4?-1.24:-.58,S=n===4?.7:.86;if(u){let{u:x,S:v}=u,M=v[0]+_*.18,b=v[2]+(_>0?.07:.03),w=-.86+_*.18,T=.6+(_>0?.07:.03),I=u.C[0]+_*.18,C=u.C[2]+(_>0?.07:.03);f=-_;let R=(F,L,H,z)=>Math.hypot(H-F,z-L);if(x<.08){let F=st(0,.08,x);l=ut(y,w,F),c=ut(S,T,F),h=60+d(F*R(y,S,w,T)/p+.1,16)}else if(x<.24){l=M,c=b;let F=st(.1,.24,x);h=x<.1?40+Math.round(11*(1-st(.08,.1,x))):40+Math.min(11,Math.round(F*11))}else if(x<.7){l=M,c=b;let F=R(w,T,M,b)/p*1.15;h=24+d(_>0?F:1-F,16)}else if(x<.84)l=I,c=C,h=52+Math.min(7,Math.floor((x-.7)/.14*8));else{let F=st(.84,1,x),L=R(I,C,y,S)/p;l=ut(I,y,F),c=ut(C,S,F),f=y>I?1:-1,F>.97&&(f=-_),h=F>=.99?76:60+d(F*L+.1,16)}}else l=y,c=S,f=-_,h=76+(Math.sin(a*1.2)>0?1:0)}else l=n===6?-1.12:-.28,c=n===6?1.02:-.74,h=76+(Math.sin(a*1)>0?1:0);i.foe&&(f=-f);let g=Math.cos(i.a),A=Math.sin(i.a),m=i.x+(l*g+c*A)*i.s,E=i.z+(-l*A+c*g)*i.s;s.add(m,this.ground0(m,E)+.028,E,h,f,o,.97,0,1,0)}ladPos(t,e,i){if(this.lads)return this.ladMan(t,e,i);let n=t.tt,s=t.tf,o=this.ladZ,a=this.now;e.li==null&&(t.men.filter(C=>C.alive).sort((C,R)=>R.b-C.b||C.a-R.a).forEach((C,R)=>C.li=R),e.li==null&&(e.li=0));let l=e.li%4,c=Math.floor(e.li/4),h=s?4:2.9,f=(s?1.7+c*.92:.35+c*.6)+e.d*.16,u=o+Qd[l];an=0,e.ov=null;let d=(C,R)=>(Math.floor(C*R)%R+R)%R,p=7.335,g=1.24*su;if(n<f){let C=i(Math.min(7,this.ladX||7),o),R=st(f-.75,f-.05,n),F=C[0],L=C[2],H=Math.min(.3,Math.max(0,n-1.2)*.05);return C[0]=ut(Math.min(7.12,F+(s?H:H*2)),p,R),C[2]=ut(L,u,R),C[1]=this.ground0(C[0],C[2]),C[3]=1,e.ov={v:0,fr:R>0&&R<1?Math.floor(a*.0085+e.ph*4)%4:4,fl:1},C}let A=(n-f)/h,m=1.7;if(A<1){let C=m/(.956*su),R=A*C+e.ph%1,F=.012*Math.sin(R*12.566),L=.05+m*A;return e.ov={v:1,fr:d(R,24),fl:1},[p+.245*(L-.05)+.006*F,L+F*.35,u+.006*Math.sin(R*6.283),1]}let E=Math.floor(e.li/3),_=7.98+.21*(e.li%3),y=s?this.wFr(n):o-1.32,S=Math.min(o+.22,y+.12+.125*E)+.04*(e.li%3),x=n-f-h,v=.55,M=s?Math.max(11.2+c*.22,f+h+v+.55):f+h+v+.35,b=n-M;if(x<v){let C=x/v;return e.ov={v:1,fr:24+Math.min(7,Math.floor(C*8)),fl:1},[ut(p+.245*m,7.93,st(0,1,C)),.05+m+(Mi-.05-m)*C+.13*Math.sin(C*Math.PI),u,1]}if(b<0){let C=x-v,R=Math.hypot(_-7.93,S-u),F=st(0,Math.max(.25,R/.62),C),L=s&&this.wf&&this.wf.n>0,H=E<3,z=a*95e-5+e.ph*1.7,O=z-Math.floor(z),Q=L&&H?st(.36,.52,O)*(1-st(.66,.95,O)):0;return e.ov=F<1?{v:0,fr:Math.floor(a*.0085+e.ph*4)%4,fl:s&&L&&S<u?-1:1}:{v:1,fr:L&&H?32+d(O,16):48,fl:s&&L?-1:1,ln:L&&!H?.03*Math.sin(a*.003+e.ph):0},[ut(7.93,_,F),Mi,ut(u,S,F)-.075*Q,1]}if(b<.5)return e.ov={v:0,fr:Math.floor(a*.0085+e.ph*4)%4,fl:1},[ut(_,8.84,st(0,.5,b)),Mi,S,1];if(b<1.02){let C=(b-.5)/.52,R=this.ground0(9.28,S);return e.ov={v:1,fr:49,fl:1},[ut(8.84,9.28,C),ut(Mi,R,C*C)+.14*Math.sin(C*Math.PI),S,1]}let w=i(),T=st(1.02,1.02+Math.max(.5,Math.hypot(w[0]-9.28,w[2]-S)/.75),b);if(T>=1&&n>16.5)return w;let I=[ut(9.28,w[0],T),0,ut(S,w[2],T),w[3]];return I[1]=this.ground0(I[0],I[2]),e.ov={v:0,fr:T<1?Math.floor(a*.0085+e.ph*4)%4:4,fl:1},I}wFr(t){return this.ladZ-.1-1.22*st(6.3,9.7,t)}wallFight(t){let e=this.wf||(this.wf={n:0,L:this.wm.filter(s=>s[3]>this.ladZ-1.75&&s[3]<this.ladZ+.45&&!s[9]).sort((s,o)=>o[3]-s[3])});e.T=t;let i=Math.max(1,e.L.length);e.L.forEach((s,o)=>{s.w=6.5+o/i*3.2});let n=0;for(let s of e.L)s[9]||(s.rk=n++);if(e.n=n,t>6&&n&&Math.random()<.14){let s=this.wFr(t)-.02;for(let o=0;o<4;o++)this.emit({x:8+Math.random()*.5,y:Mi+.42,z:s,vx:(Math.random()-.5)*1.2,vy:.5+Math.random()*.8,vz:(Math.random()-.5)*1.2,g:3.2,c:new K("#ffd89a"),s:.02,gs:-.01,a:1,t0:this.now,T:300})}}wallMan(t,e){let i=this.wf.T,n=this.crV,s=st(3.4,5.6,i),o=8+.24*(t.rk%2)+.06,a=Math.max(this.ladZ-1.9,this.wFr(i)-.13-.13*Math.floor(t.rk/2));t.lz=t.lz==null?t[3]:t.lz+(a-t.lz)*.1;let l=ut(t[1],o,s),c=ut(t[3],t.lz,s);if(i>=t.w){t[9]=1,this.dead.push({key:"v"+this.o.dO,x:l,y:Mi,z:c,t0:this.now,dir:1,flip:1,size:hc,foot:hc*.0917,fr:50});return}let h=e*9e-4+t[6]*1.7,f=h-Math.floor(h),u=s>.8&&t.rk<4,d=u?st(.36,.52,f)*(1-st(.66,.95,f)):0;n.add(l,Mi+.02,c+.065*d,u?32+Math.floor(f*16)%16:48,1,hc,.95,0,1,u?0:.03*Math.sin(e*.003+t[6]),u?32+(Math.floor(f*16)+1)%16:48,1,u?f*16%1:0)}sling(t,e,i,n,s,o,a){let l=o?[this.foeT].filter(Boolean):this.arms||[],c=this.now;l.forEach((h,f)=>{let u=f*150,d=h.t={},p=h.g.rotation.z,g=u+330,A=1050,m=h.b.clone();m.material=h.b.material,m.visible=!1;let E=(a?.185:.125)*h.s;m.scale.setScalar(E);let _=!1,y=!1,S=new N;h.l=0,this.tweens.push(x=>{let v=x-c-u,M=ee(v/430,0,1);h.t===d&&(h.g.rotation.z=v<430?ut(p,-1.62,M*M*M*(M*(6*M-15)+10)):-1.15-.47*Math.exp(-(v-430)/500)*Math.cos((v-430)/170));let b=ee((x-c-g)/A,0,1);if(x-c>g&&!_&&(_=!0,h.b.visible=!1,h.g.updateWorldMatrix(!0,!1),S.set(-1.28,.1,0).applyMatrix4(h.g.matrixWorld),this.S.add(m),m.visible=!0,this.puff(h.x-.9*Math.cos(h.a)*h.s,h.z,5,this.o.crew?"#6f5a3e":"#a5977c",this.o.crew?.6:1.1)),_&&!y){let w=f?Math.random()*0+.1:0;if(m.position.set(ut(S.x,e+w,b),ut(S.y,i,b)+7.2*b*(1-b),ut(S.z,n+(f?.22:0),b)),m.rotation.set(v*.008,v*.006,0),Math.random()<.6&&this.emit({x:m.position.x,y:m.position.y,z:m.position.z,vx:0,vy:0,vz:0,g:0,c:new K("#8d8674"),s:.1,gs:.22,a:.32,t0:this.now,T:460}),b>=1){y=!0;let T=e+w,I=n+(f?.22:0);this.land(m,T,i,I,a)||this.S.remove(m),f===0&&s&&s()}}return v<2600})}),l.length||s&&s()}crH(t,e){let i=0;for(let n of this.pit){let s=Math.hypot(t-n.x,e-n.z);s<n.r*1.9&&(i+=this.crK(n,t,e,s))}return i}crK(t,e,i,n){let s=Math.atan2(i-t.z,e-t.x),o=n/(t.r*(1+.1*Math.sin(s*3+t.s)+.07*Math.sin(s*5+t.s*2.3)+.04*Math.sin(s*11+t.s))),a=-t.d*(1-st(.12,.98,o)),l=t.d*.42*Math.exp(-Math.pow((o-1.1)/.2,2))*(1+.35*Math.sin(s*7+t.s*1.7));return a+l}land(t,e,i,n,s){if(!this.o.crew)return this.land0(t,e,i,n,s);let o=this.h16(e,n),a=this.deck(e,n),l=i>o+.45||e>Be-De/2-.15&&e<Be+De/2+.15;this.mute=1;let c=this.land0(t,e,i,n,s);return this.mute=0,l?this.vWall(i,n,s):a!=null?(this.vEarth(e,a,n,!1),this.vWood(e,a+.1,n,30,[0,0],1)):this.wetAt(e,n)>.3?this.vWater(e,n,s):this.vEarth(e,o,n,s),c}land0(t,e,i,n,s){let o=this.h16(e,n),a=this.deck(e,n);if(i>o+.45||this.o.siege&&e>Be-De/2-.15&&e<Be+De/2+.15)return this.boom(e,i,n,s?44:24),this.cloud(Math.min(e,Be-De/2),i,n,s?40:30,{k:s?1.25:1,w:.3,h:.6,d:.6,sp:1.35,T:1400,up:.45}),this.cloud(Be-.25,Mi+.05,n,s?26:18,{k:s?1.2:.95,w:.5,h:.25,d:.6,sp:.35,T:2300,up:.8,t:160}),!1;if(a!=null)return this.boom(e,i,n,s?44:24),this.splinter(e,a+.05,n,24),!1;if(this.wetAt(e,n)>.3){this.stop(70),this.shake(6*.016,300),Oi("splash");for(let u=0;u<110;u++){let d=Math.random()*6.283,p=Math.random(),g=u%3,A=new K(["#c2d0cd","#93a9a6","#dbe5e2"][g]);this.emit({x:e+Math.cos(d)*.12,y:-.05,z:n+Math.sin(d)*.12,vx:Math.cos(d)*(.2+p*.9),vy:1.6+Math.random()*(g?2.2:3.2),vz:Math.sin(d)*(.2+p*.9),g:5.4,c:A,s:g?.12+Math.random()*.12:.03,gs:g?.32:.01,a:g?.36:.8,t0:this.now+Math.random()*50,T:750+Math.random()*450})}return!1}if((this.pit||[]).some(u=>Math.hypot(u.x-e,u.z-n)<u.r*.8))return this.boom(e,o+.05,n,s?52:30),this.burst(e,n,10,this.M.dirt,.9),t.position.set(e+.05,this.h(e,n)+t.scale.y*.4,n+.04),t.rotation.set(.4,1.9,.8),!0;let l={x:e,z:n,r:s?.4:.29,d:s?.17:.12,s:Math.random()*6.28};(this.pit=this.pit||[]).push(l),this.crDig(l),this.boom(e,o+.05,n,s?52:30);let c=new K(this.M.dirt).multiplyScalar(.62),h=new K(this.M.dirt).multiplyScalar(.9);for(let u=0;u<(s?90:55);u++){let d=Math.random()*6.283,p=.25+Math.random()*1.25;this.emit({x:e+Math.cos(d)*l.r*.5,y:o+.05,z:n+Math.sin(d)*l.r*.5,vx:Math.cos(d)*p,vy:1.5+Math.random()*(s?3.4:2.4),vz:Math.sin(d)*p,g:6.4,c:u%3?c:h,s:.035+Math.random()*.065,gs:0,a:1,t0:this.now,T:800+Math.random()*600})}this.burst(e,n,s?26:16,"#"+h.getHexString(),s?1.25:.95),t.position.set(e+.03,o-l.d*.72+t.scale.y*.42,n-.02),t.rotation.set(1.1,l.s,.6),t.castShadow=!0;let f=t.material;for(let u=0;u<(s?15:9);u++){let d=new kt(t.geometry,f),p=Math.random()*6.283,g=l.r*(1+Math.random()*1.5),A=e+Math.cos(p)*g,m=n+Math.sin(p)*g;if(this.wetAt(A,m)>.2)continue;let E=t.scale.y*(.12+Math.random()*.24);d.scale.set(E,E*.8,E*1.1),d.position.set(A,this.h(A,m)+E*.3,m),d.rotation.set(p,p*2,p*3),d.castShadow=!0,this.S.add(d)}return this.rehex(),!0}crDig(t){let e=this.terM,i=t.r*2.6;if(e&&this.pl){let p=e.geometry.attributes.position;for(let g=0;g<p.count;g++){let A=Math.hypot(p.getX(g)-t.x,p.getZ(g)-t.z);A<t.r*1.75&&p.setY(g,p.getY(g)-(t.d*1.35+.05)*(1-st(t.r*1.15,t.r*1.75,A)))}p.needsUpdate=!0}let n=56,s=new Float32Array((n+1)*(n+1)*3),o=[];for(let p=0;p<=n;p++)for(let g=0;g<=n;g++){let A=t.x+(g/n*2-1)*i,m=t.z+(p/n*2-1)*i,E=(p*(n+1)+g)*3;if(s[E]=A,s[E+1]=this.h(A,m)+.012,s[E+2]=m,g<n&&p<n){let _=p*(n+1)+g;o.push(_,_+n+1,_+1,_+1,_+n+1,_+n+2)}}let a=new ce;a.setAttribute("position",new ge(s,3)),a.setIndex(o),a.computeVertexNormals();let l=this.env.uSh.value,c=new N(-l.x,.95,-l.z).normalize(),h=this.gp?this.gp.uniforms.uW.value:new N(1,1,1),f=this.pm0&&this.pm0.uniforms,u=new se({transparent:!0,depthWrite:!0,uniforms:{C:{value:new me(t.x,t.z,t.r,t.s)},L:{value:c},W:{value:h},D:{value:new K(this.M.dirt)},map:{value:this.plT||null},VP:{value:f?f.VP.value:new $t},wet:{value:this.wx.k==="rain"?.78:1},sn:{value:this.hlS?1:0}},vertexShader:"varying vec3 p; varying vec3 nn; void main(){ p=position; nn=normal; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:`uniform vec4 C; uniform vec3 L; uniform vec3 W; uniform vec3 D; uniform sampler2D map; uniform mat4 VP; uniform float wet; uniform float sn; varying vec3 p; varying vec3 nn; ${Wi}
   void main(){ vec2 e=p.xz-C.xy; float r=length(e)/C.z, a=atan(e.y,e.x); float w=1.+.10*sin(a*3.+C.w)+.07*sin(a*5.+C.w*2.3)+.04*sin(a*11.+C.w); float q=r/w;
    float f1=n(p.xz*22.), f2=n(p.xz*58.+4.), f3=n(p.xz*9.+7.); vec3 N=normalize(nn+vec3(n(p.xz*30.+1.)-.5,0.,n(p.xz*30.+9.)-.5)*.75+vec3(n(p.xz*80.+3.)-.5,0.,n(p.xz*80.+5.)-.5)*.5);
    float li=max(dot(N,L),0.); vec4 v=VP*vec4(p,1.); vec3 base=texture2D(map,clamp(v.xy/v.w*.5+.5,vec2(.002),vec2(.998))).rgb; vec3 soil=mix(D*vec3(.62,.54,.46),D*vec3(.92,.84,.74),f1*.6+f2*.4)*wet; float in_=1.-smoothstep(.55,1.02,q); soil*=mix(1.,.62,in_); vec3 y=soil*(.34+1.25*li); y*=mix(1.,.72,1.-smoothstep(0.,.55,q));
    float ray=smoothstep(.42,.80,n(vec2(a*4.2+C.w*3.,r*.7))+.30*(f1-.5)); float al=1.-smoothstep(1.18,1.42,q+(f3-.5)*.5+(f1-.5)*.35); float ej=ray*(1.-smoothstep(1.2,2.45,r))*.72+smoothstep(.70,.80,f2+f1*.12)*(1.-smoothstep(1.3,2.4,r))*.75; al=max(al,clamp(ej,0.,.85)); if(al<.03) discard;
    float out_=smoothstep(1.0,1.5,q); y=mix(y,mix(y,base*.8,.25),out_); y=min(y,.94); vec3 A=2.51-2.43*y,B=.03-.59*y,E=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*E,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),al); }`}),d=new kt(a,u);d.frustumCulled=!1,d.renderOrder=.6,this.S.add(d),(this.pitM=this.pitM||[]).push(d)}boom(t,e,i,n=26){if(this.o.crew){let s=this.now;this.tweens.push(o=>o-s<55?!0:(this.stop(n>30?110:80),!1))}else this.stop(n>30?110:80);this.shake((n>30?9:6)*.016,350),Oi("stone",n>30?1:.7),this.dustRing(t,i,null,14);for(let s in this.units){let o=this.units[s],a=Math.hypot(o.x-t,o.z-i);if(!o.gone&&a<.7){let l=[(o.x-t)/(a||1)||1,(o.z-i)/(a||1)||0];this.hitAt(o,l,.25,420),o.hd=[l[0],l[1],.35],setTimeout(()=>{o.hd=null},900)}}for(let s=0;s<n;s++)this.emit({x:t+(Math.random()-.5)*.4,y:e+Math.random()*.2,z:i+(Math.random()-.5)*.4,vx:(Math.random()-.6)*2.6,vy:.8+Math.random()*2.6,vz:(Math.random()-.5)*2.4,g:6,c:new K(Math.random()<.5?"#6f695c":"#4d4840"),s:.04+Math.random()*.07,gs:0,a:1,t0:this.now,T:700+Math.random()*600});this.puff(t,i,14,"#877c66",1.7)}bridge(){let t=this.br=new Re,e=new Si,i=He(8),n=2.02,s=1.72;t.position.set(7.6,.02,oe);for(let a=0;a<19;a++)e.add("wood",pt(n/19-.008,.07,s+(i()-.5)*.03),U(-n*(a+.5)/19,0,(i()-.5)*.02),["#e0c7a4","#cdb18e","#b89d7e","#d6bc98"][a*7%4]);for(let a of[-.72,-.25,.25,.72])e.add("wood",pt(n,.09,.09),U(-n/2,-.07,a),"#6b4e38");for(let a of[.12,.7,1.32,1.92])e.add("clay",pt(.07,.085,s+.05),U(-a,.004,0),"#5a5c5c");for(let a of[-1,1]){e.add("wood",pt(n,.1,.07),U(-n/2,.07,a*(s/2-.02)),"#b0957a");for(let l=0;l<9;l++)e.add("wood",Kt(.022,.024,.17,6),U(-.12-l*.225,.1,a*(s/2-.02)),"#5f4632");e.add("clay",new ts(.07,.018,6,14),U(-1.55,.13,a*(s/2-.02)),"#4c4f50")}e.build(this.mats,t),this.S.add(t);let o=new ts(.036,.0125,5,8);o.scale(1.45,1,1),this.ch=new _i(o,new Vi({color:"#5d6162",roughness:.45,metalness:.6}),88),this.ch.castShadow=!0,this.ch.frustumCulled=!1,this.S.add(this.ch),this.setBr(0)}setBr(t){this.brK=t;let e=(1-t)*1.5;this.br.rotation.z=-e;let i=new $t,n=new N(1,0,0),s=new je,o=new je,a=new N,l=new N(1,1,1),c=0;for(let h of[-1,1]){let f=oe+h*.84,u=new N(7.64,1.88,f),d=new N(7.6-Math.cos(e)*1.55+Math.sin(e)*-.13,.02+Math.sin(e)*1.55+Math.cos(e)*.13,f),p=this.cut?1:0,g=44,A=u.distanceTo(d),m=Math.min(g,Math.max(4,Math.round(A/.078)));for(let E=0;E<m;E++){let _=S=>{let x=u.clone().lerp(d,S);return x.y-=Math.sin(S*Math.PI)*(.05+.1*t),x},y=_((E+.5)/m);a.copy(_((E+1)/m)).sub(_(E/m)).normalize(),s.setFromUnitVectors(n,a),o.setFromAxisAngle(n,E%2?0:Math.PI/2),s.multiply(o),i.compose(y,s,l),this.ch.setMatrixAt(c++,i)}}this.ch.count=c,this.ch.instanceMatrix.needsUpdate=!0}dropBr(t){if(!this.br||this.brK>.98)return t&&t();let e=this.now,i=!1,n=!1;this.punch(6.5,oe,1.13,450,1250,700),this.tweens.push(s=>{let o=s-e;if(!n){n=!0,Oi("chain"),this.shake(2.4*.016,160);for(let l of[oe-.84,oe+.84])for(let c=0;c<4;c++)this.emit({x:7.55,y:1.75+Math.random()*.2,z:l,vx:-1.2*Math.random(),vy:Math.random()*1.4,vz:(Math.random()-.5)*1.6,g:6,c:new K("#ffd890"),s:.05,gs:0,a:1,t0:this.now,T:320})}let a;if(o<350)a=.05*st(0,350,o)+Math.sin(o*.07)*.006;else if(o<1100){let l=(o-350)/750;a=.05+.95*Math.pow(l,2.7)}else{let l=o-1100;if(a=1-.026*Math.exp(-l/130)*Math.abs(Math.sin(l*.0135)),!i){i=!0,a=1,this.stop(90),this.shake(9.5*.016,500),Oi("bridge"),this.dustRing(5.65,oe,[-1,0],26);for(let c=0;c<12;c++)this.puff(5.5+Math.random()*.2,oe+(Math.random()-.5)*1.8,1,"#8a7a5a",1.5);for(let c=0;c<150;c++){let h=Math.random()<.5?-1:1,f=c%3,u=new K(["#c2d0cd","#93a9a6","#dbe5e2"][c%3]);f?this.emit({x:5.95+Math.random()*1.7,y:-.05,z:oe+h*(.86+Math.random()*.14),vx:(Math.random()-.5)*.4,vy:1.1+Math.random()*1.9,vz:h*(.25+Math.random()*.9),g:5.2,c:u,s:.09+Math.random()*.1,gs:.3,a:.34,t0:this.now+Math.random()*60,T:620+Math.random()*380}):this.emit({x:5.95+Math.random()*1.7,y:-.02,z:oe+h*(.84+Math.random()*.1),vx:(Math.random()-.5)*.8,vy:1.6+Math.random()*2.2,vz:h*(.5+Math.random()*1.3),g:6,c:u,s:.022+Math.random()*.03,gs:.01,a:.8,t0:this.now,T:700+Math.random()*350})}this.burst(5.55,oe,24,this.M.dirt,1.15);for(let c in this.units){let h=this.units[c];!h.gone&&Math.hypot(h.x-5.4,h.z-oe)<1.6&&this.hitAt(h,[-1,0],.1,200)}this.rehex()}if(l>620)return this.setBr(1),t&&t(),!1}return this.setBr(Math.min(1,a)),!0})}raiseBr(t){if(!this.br||this.brK<.02)return t&&t();let e=this.now;this.tweens.push(i=>{let n=ee((i-e)/1500,0,1);return this.setBr(1-st(0,1,n)),n>=1&&(this.rehex(),t&&t()),n<1})}rehex(){let t=this.hm;t&&(this.S.remove(t),t.geometry.dispose(),t.material.dispose(),this.hexes(),this._pm&&this.paint(this._pm))}paint(t){this._pm=t,super.paint(t)}hxY(t,e){return this.deck(t,e)??this.h(t,e)}chunks(){if(this.ck)return this.ck;let t=this.wb.z,e=He(33),i=[],n=3,s=8,o=6;for(let f=0;f<n;f++)for(let u=0;u<s;u++)for(let d=0;d<o;d++){let p=De/n,g=(Mi+.26)/s,A=.88/o,m=u%2*.5*A;i.push({p:[Be-De/2+(f+.5)*p,(u+.5)*g,t-.44+(d+.5)*A+(m-A*.25)*.6],s:[p*(.94+e()*.05),g*.95,A*(.93+e()*.05)],v:[0,0,0],r:[0,0,0],w:[0,0,0],i:f,j:u,k:d,on:!1,rest:!1,dl:0})}let a=pt(1,1,1,1,1);{let f=a.attributes.uv;for(let u=0;u<f.count;u++)f.setXY(u,f.getX(u)*.28,f.getY(u)*.2)}let l=this.mats.stone.clone();l.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 { float l=dot(diffuseColor.rgb,vec3(.33,.45,.22)); diffuseColor.rgb=mix(vec3(l)*vec3(1.16,1.0,.78),diffuseColor.rgb,.30)*.62; }`)},l.customProgramCacheKey=()=>"chunk",l.vertexColors=!1,l.bumpScale=1.2,l.color.set("#ffffff");let c=this.pl?this.ckPl(i):new _i(a,l,i.length);c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c.visible=!1,this.S.add(c);let h=new K;return i.forEach((f,u)=>c.setColorAt(u,h.setScalar(.62+e()*.5))),this.ck={L:i,M:c},this.ckDraw(),this.ck}ckPl(t){let e=new Gt(1,1,1,3,3,3),i=t.length,n=new Float32Array(i*3),s=new Float32Array(i*3);t.forEach((c,h)=>{n.set(c.p,h*3),s.set(c.s,h*3)}),e.setAttribute("iP",new ti(n,3)),e.setAttribute("iS",new ti(s,3));let o=this.pm0.uniforms,a=this.env.uSh.value,l=new se({uniforms:{map:o.map,VP:o.VP,W:o.W,st:{value:this.krT||this.mats.stone.map},L:{value:new N(-a.x,.95,-a.z).normalize()}},vertexShader:`attribute vec3 iP; attribute vec3 iS; uniform mat4 VP; varying vec4 q; varying vec3 vP; varying vec3 vO; varying float mv;
   float h3(vec3 p){ return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55); }
   void main(){ vec3 r=iP+position*iS; q=VP*vec4(r,1.); vec3 c=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; mv=smoothstep(.02,.22,length(c-iP)); vec3 p=position; float e=step(.49,abs(p.x))+step(.49,abs(p.y))+step(.49,abs(p.z)); p*=mix(1.,(e>2.5?${this.krT?".58":".66"}:e>1.5?${this.krT?".80":".84"}:1.02)+.30*(h3(floor(p*3.1+.5)+iP*7.)-.5),mv); vO=p*iS+iP; vec4 w=instanceMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D map; uniform sampler2D st; uniform vec3 W; uniform vec3 L; varying vec4 q; varying vec3 vP; varying vec3 vO; varying float mv; void main(){ vec3 y=texture2D(map,clamp(q.xy/q.w*.5+.5,vec2(.002),vec2(.998))).rgb; if(mv>.001){ vec3 N=normalize(cross(dFdx(vP),dFdy(vP))); float li=max(dot(N,L),0.); vec2 t=vO.xy*.9+vO.zz*vec2(.8,.3); vec3 s=texture2D(st,t).rgb; float l=dot(s,vec3(.33,.45,.22)); vec3 b0=texture2D(map,clamp(q.xy/q.w*.5+.5,vec2(.002),vec2(.998)),4.5).rgb; vec3 k=mix(vec3(.20,.145,.085),b0,.55)*(.40+1.5*l)*(.42+1.1*li); ${this.krT?"k=texture2D(st,vO.xy*.55+vO.zz*vec2(.5,.3)).rgb*(.55+.75*li);":""} y=mix(y,k,mv); } y=min(y,.95); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),1.); }`});return new _i(e,l,i)}ckDraw(){let{L:t,M:e}=this.ck,i=new $t,n=new je,s=new hi,o=new N,a=new N;t.forEach((l,c)=>{s.set(...l.r),n.setFromEuler(s),o.set(...l.p),a.set(...l.s),l.hide&&a.setScalar(0),i.compose(o,n,a),e.setMatrixAt(c,i)}),e.instanceMatrix.needsUpdate=!0}ckRun(t,e){let{L:i}=this.ck,n=this.now,s=n,o=this.ckT={};this.tweens.push(a=>{let l=Math.min(.04,(a-s)/1e3);s=a;let c=a-n;for(let h of i){if(!h.on||h.rest||c<h.dl)continue;h.go||(h.go=1),h.v[1]-=9.5*l;for(let d=0;d<3;d++)h.p[d]+=h.v[d]*l,h.r[d]+=h.w[d]*l;let f=h.p[0],u=this.wallDown?f>5.7&&f<9.2?Math.max(this.rubY(f)-.1,-.1):this.h(f,h.p[2]):-.13;if(h.p[1]<u+h.s[1]*.4){if(!this.wallDown||f<6){if(!h.sp){h.sp=1;for(let d=0;d<5;d++)this.emit({x:f,y:-.05,z:h.p[2],vx:(Math.random()-.5)*.8,vy:.8+Math.random()*1.4,vz:(Math.random()-.5)*.8,g:5,c:new K("#c9d6d4"),s:.05+Math.random()*.05,gs:0,a:.8,t0:this.now,T:560})}h.p[1]<-.55&&(h.rest=!0,h.hide=!0);continue}h.p[1]=u+h.s[1]*.4,Math.abs(h.v[1])<.7?h.rest=!0:(h.v[1]*=-.22,h.v[0]*=.5,h.v[2]*=.5,h.w=h.w.map(d=>d*.4),Math.random()<.4&&this.puff(f,h.p[2],1,"#a59b86",.9))}}return this.ckDraw(),c>=t?(e&&e(),!1):!0})}crack(){if(!this.wb)return;let t=this.chunks(),e=this.wb.z;if(this.wallDown=!1,t.M.visible=!0,!this.crk){let o=Rs(256,384,(l,c,h)=>{let f=He(12);l.clearRect(0,0,c,h);let u=(d,p,g,A,m)=>{let E=d,_=p;for(let y=0;y<A;y++){let S=E+Math.cos(g)*13,x=_+Math.sin(g)*13;l.strokeStyle=`rgba(24,18,12,${.72-.45*y/A})`,l.lineWidth=m*(1-y/A*.7),l.lineCap="round",l.beginPath(),l.moveTo(E,_),l.lineTo(S,x),l.stroke(),E=S,_=x,g+=(f()-.5)*1.1,f()<.2&&m>3&&u(E,_,g+(f()<.5?-1:1)*.9,A*.45|0,m*.6)}};for(let d=0;d<11;d++)u(c*.5+(f()-.5)*70,h*.42+(f()-.5)*130,d*.698+f()*.7,11+f()*13|0,1.6+f()*3)}),a=new kt(new Ie(1,1.62),new ui({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));a.rotation.y=-Math.PI/2,a.position.set(Be-De/2-.02,.98,e),a.renderOrder=2,this.S.add(a),this.crk=a}let i=0;for(let o of t.L)o.hide=!0,o.i===0&&o.j>=4&&o.j<=7&&Math.abs(o.k-2.5)<2&&i<9&&(o.j*5+o.k*3)%3===0&&(i++,o.hide=!1,o.on=!0,o.p[0]-=.18,o.v=[-1.2-Math.random()*1.4,.6+Math.random()*1.3,(Math.random()-.5)*1.4],o.w=[Math.random()*8-4,Math.random()*8-4,Math.random()*8-4],o.s=o.s.map(a=>a*.72));this.puff(Be-.7,e,16,"#877c66",1.4);let n=this.now,s=this.wb.g;this.tweens.push(o=>{let a=(o-n)/600;return s.position.z=a<1?Math.sin(a*46)*.02*(1-a):0,a<1}),this.ckRun(1700)}cloud(t,e,i,n,s={}){if(this.o.crew){if(this.mute)return;let l=s.k||1,c=s.sp||1;for(let h=0,f=Math.max(1,Math.round(n*.62));h<f;h++){let u=Math.random()*6.283,d=Math.random(),p=new K((s.col||["#8b7d66"])[0]).lerp(new K((s.col||[0,"#c0b298"])[1]),Math.random());this.vPuff(t+(Math.random()-.5)*(s.w||.4)-.12,e+(Math.random()-.5)*(s.h||.4),i+(Math.random()-.5)*(s.d||.5),{gy:0,t:s.t?Math.random()*s.t:0,v:[(-.6-d*1.6)*c+Math.cos(u)*.5,(.2+Math.random()*.9)*c,Math.sin(u)*1.2*c],dr:2.4,s0:(.12+Math.random()*.1)*l,s1:(.36+Math.random()*.28)*l,T:(s.T||1500)*(.8+Math.random()*.7)/1e3,c:[p.r*.62,p.g*.6,p.b*.57],a:(s.a||.86)*.6,up:(s.up||0)*.45+.02,er:.9})}return}let o=s.k||1,a=s.sp||1;for(let l=0;l<n;l++){let c=Math.random()*6.283,h=Math.random(),f=.4+Math.random()*.34,u=new K((s.col||["#6e604a"])[0]).lerp(new K((s.col||[0,"#a3937a"])[1]),f);this.emit({x:t+(Math.random()-.5)*(s.w||.4)-.12,y:e+(Math.random()-.5)*(s.h||.4),z:i+(Math.random()-.5)*(s.d||.5),vx:(-.35-h*.75)*a+Math.cos(c)*.25,vy:(.12+Math.random()*.55)*a+(s.up||0)*(.55+Math.random()*.75),vz:Math.sin(c)*.62*a,g:-.05,c:u,s:(.34+Math.random()*.3)*o,gs:(.55+Math.random()*.55)*o,a:s.a||.86,t0:this.now+(s.t?Math.random()*s.t:0),T:(s.T||1500)*(.7+Math.random()*.6)})}}breach(t){if(!this.wb)return t&&t();let e=this.wb.z,i=Be-De/2,n=this.now;Oi("wall"),this.shake(10.5*.016,1100),this.punch(7.6,e,1.07,200,1700,700),this.cloud(i,.95,e,46,{k:1.05,w:.35,h:1.5,d:.9,sp:.8,T:1500,up:.35}),this.cloud(Be-.1,Mi+.1,e,44,{k:1.45,w:.8,h:.3,d:.95,sp:.35,T:3e3,up:.95,t:420});let s=!1;this.tweens.push(o=>{let a=o-n;return!s&&a>300&&(s=!0,this.o.crew&&this.vFall(e),this.breach2(t)),a<1250&&Math.random()<.75&&this.cloud(i+.1+Math.random()*.5,.3+Math.random()*1.2,e,2,{k:1.15,w:.6,h:.8,d:.95,sp:.55,T:1900,up:.5}),a<1500&&Math.random()<.6&&this.cloud(Be-.1,1.5,e,2,{k:1.5,w:.9,h:.6,d:1,sp:.3,T:2900,up:.85}),a<1500})}breach2(t){let e=this.wb.z;this.ck&&this.S.remove(this.ck.M),this.ck=null;let i=this.chunks();this.wb.g.visible=!1,this.uBk&&(this.uBk.value=1),this.crk&&(this.crk.visible=!1),this.wallDown=!0,i.M.visible=!0;for(let s of i.L){s.on=!0;let o=s.j/8;s.dl=60+Math.abs(s.j-4)*70+s.i*90+Math.random()*120,s.v=[-(1+Math.random()*1.5)*(.35+o)-(s.i===0?.7:0),(s.j<5?.1:.5)*Math.random(),(Math.random()-.5)*.9],s.w=[Math.random()*6-3,Math.random()*4-2,Math.random()*7-1]}this.wbR.visible=!0,this.wbR.position.y=-.95;let n=this.now;this.tweens.push(s=>{let o=ee((s-n-350)/1100,0,1);return this.wbR.position.y=-.95*(1-st(0,1,o)),s-n<1500&&Math.random()<.55&&this.puff(Be-.9+Math.random()*1.2-o*.8,e+(Math.random()-.5)*1.1,2,Math.random()<.5?"#8f836b":"#6f6653",2.3),o<1});for(let[s,o]of[[0,.9],[260,1.4],[620,.5]])setTimeout(()=>!this.dis&&this.dustRing(Be-.6,e,[-1,0],10),s);this.ckRun(2100,()=>{this.rub=[Be,e],this.rehex(),t&&t()})}pontoon(t,e){let i=new Re,n=new Si,s=He(4);for(let a=0;a<5;a++){let l=new Un(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2);n.add("wood",l,U(6.05+a*.4,.05,t,0,0,0,.15,.15,.52),"#6b4e38")}for(let a=0;a<21;a++)n.add("wood",pt(.098,.035,.62+(s()-.5)*.05),U(5.78+a*.103,.045,t+(s()-.5)*.02),["#b48c68","#9a7656"][a%2]);n.build(this.mats,i),this.S.add(i);let o=this.o.crew?this.now-900:this.now;this.pontOff&&this.pontOff(),this.tweens.push(a=>{let l=ee((a-o)/800,0,1);return i.position.x=-1.9*(1-st(0,1,l)),l>=1&&(this.pont=[6.8,t],this.rehex(),e&&e()),l<1})}ladders(t){if(this.o.crew)return this.lad3(t);if(this.lad)return;this.lad=1,this.ladZ=t;let e=new Si,i=new Re;for(let s of Qd){for(let l of[-.052,.052])e.add("wood",Kt(.012,.014,2.08,6),U(7.6,.98,t+s+l,0,0,-.24),"#b48c68");for(let l=0;l<17;l++){let c=(l+.5)/17-.5;e.add("wood",Kt(.008,.008,.11,5),U(7.6+Math.sin(.24)*c*2.08,.98+Math.cos(.24)*c*2.08,t+s,Math.PI/2),"#8d6b4e")}}e.build(this.mats,i);let n=new Re;n.position.x=7.36,i.position.x=-7.36,n.add(i),this.ladG=n,this.S.add(n)}dock(){let t=this.K,e=_e(5,6)[1],i=this.rnd;for(let s=0;s<32;s++)t.add("wood",pt(.1,.035,.88),U(4.42+s*.108,.07,e,0,(i()-.5)*.03),s%3?"#a88663":"#8d6e54");for(let s=0;s<8;s++)for(let o of[-.42,.42])t.add("wood",Kt(.03,.035,.62,8),U(4.5+s*.46,-.1,e+o),"#6b5240");let n=(s,o,a,l)=>{let c=U(s,-.08,o,0,a,0,l,l,l),h=[],f=10,u=(p,g)=>{let A=p/f*2-1,m=.24*(1-Math.pow(Math.abs(A),2.6)*.85),E=.2+.2*A*A*(A>0?1.1:.8),_=[[0,-.1],[.62,-.02],[1,E]][g];return[A*.95,_[1],m*_[0]]};for(let p of[1,-1])for(let g=0;g<f;g++)for(let A=0;A<2;A++){let m=x=>[x[0],x[1],x[2]*p],E=m(u(g,A)),_=m(u(g+1,A)),y=m(u(g+1,A+1)),S=m(u(g,A+1));for(let x of[E,_,y,E,y,S])h.push(...x)}let d=new ce;d.setAttribute("position",new Bt(h,3)),d.computeVertexNormals(),t.add("cloth",d,c,"#5e4330"),t.add("wood",pt(1.5,.02,.36),ft(c,U(0,.12,0)),"#a98560"),t.add("wood",Kt(.018,.024,1.15,8),ft(c,U(.05,.66,0)),"#7c5f45"),t.add("cloth",pt(.018,.72,.7),ft(c,U(.09,.72,0)),"#cdbb94");for(let p=0;p<5;p++)t.add("wood",Kt(.008,.008,.74,5),ft(c,U(.105,.42+p*.15,0,Math.PI/2)),"#6b5240");t.add("wood",pt(.34,.16,.26),ft(c,U(-.55,.2,0)),"#8a5a42"),t.add("thatch",pt(.42,.05,.34),ft(c,U(-.55,.3,0)))};n(3.4,6.9,.25,1.2),n(6.6,6.85,-.12,1.1),n(1.2,8.6,.5,1.3)}castle(){let t=this.K,e=He(5),i=this.terr,n=this.o,s=this.S,o=Be,a=Mi,l=.92,c="stone",h=this.KR=!!n.kr||/_kr/.test(n.plate||"");this.men0=[];let f=i==="harbor"?_e(8,6)[1]:null,u=i==="moat"?_e(8,6)[1]:null,d=this.arch,p=(x,v,M,b)=>{let w=M-v,T=(v+M)/2;if(x.add(c,pt(De,a+.75,w,l,l),U(o,a/2-.375,T)),x.add(c,pt(De+.14,.3,w,l,l),U(o,-.05,T)),x.add(c,pt(.09,.14,w,l,l),U(o-De/2+.045,a+.07,T)),x.add(c,pt(.07,.08,w,l,l),U(o+De/2-.035,a+.04,T)),h){let I=Math.max(1,Math.round(w/.4));for(let C=0;C<I;C++){let R=v+w*(C+.5)/I;x.add(c,pt(.18,.17,.25,l,l),U(o-De/2+.09,a+.22,R)),x.add(c,pt(.13,.1,.25,l,l),U(o+De/2-.065,a+.1,R))}}else{let I=Math.max(1,Math.round(w/.21));for(let C=0;C<I;C++)x.add(c,pt(.1,.11,.125,l,l),U(o-De/2+.05,a+.195,v+w*(C+.5)/I))}if(!b)for(let I=v+.2;I<M-.1;I+=.17)this.men0.push([o-.22+(e()-.5)*.06,a,I+(e()-.5)*.05])},g=x=>{let v=a+.24,M=De+.42,b=1;if(h){let T=o-.14;t.add(c,Kt(.7,.86,v+.6,40),U(T,v/2-.3,x)),t.add(c,Kt(.75,.75,.1,40),U(T,v-.03,x));let I=U(T+.06,v+.02,x);for(let L of[-1,1])for(let H of[-1,1])t.add("wood",Kt(.04,.052,.42,12),ft(I,U(L*.35,.21,H*.37)),"#a23f31");hs(t,I,.52,.4,.56,"hs","hs");for(let L of[-1,1])t.add("wood",pt(.8,.06,.05),ft(I,U(0,.41,L*.37)),"#3f6b54"),t.add("wood",pt(.05,.06,.8),ft(I,U(L*.35,.41,0)),"#3f6b54");let C=.46,R=.36,F=.34;qn(t,ft(I,U(0,C,0)),1.14,1.24,R,{ridge:F,lift:.1,p:.075,rows:5});for(let L of[-1,1])Yd(t,I,L*F,C+R+.02,L,.42);return}t.add(c,pt(M,v+.75,b,l,l),U(o-.06,v/2-.375,x)),t.add(c,pt(M+.14,.34,b+.14,l,l),U(o-.06,-.04,x));let w=U(o,v,x);if(d.gate===3){t.add(c,pt(.86,.62,.8,l,l),ft(w,U(0,.31,0)));for(let T=0;T<4;T++)for(let I of[-1,1])t.add(c,pt(.12,.12,.12,l,l),ft(w,U(-.36+T*.24,.68,I*.34))),t.add(c,pt(.12,.12,.12,l,l),ft(w,U(I*.37,.68,-.34+T*.227)));return}if(d.gate===4){for(let T=0;T<5;T++)for(let I of[-1,1])t.add(c,pt(.12,.12,.13,l,l),ft(w,U(-.56+T*.28,.06,I*.43)));t.add("wood",Kt(.03,.035,.9,8),ft(w,U(.2,.45,0)),"#7a5a40"),t.add("clay",Kt(.1,.07,.12,10),ft(w,U(.2,.92,0)),"#4c4f50");return}for(let T of[-1,1])for(let I of[-1,1])t.add("wood",Kt(.026,.028,.4,8),ft(w,U(T*.36,.2,I*.36)),"#8d3f34");hs(t,w,.54,.4,.54,"hs","hs");for(let T of[-1,1])t.add("wood",pt(.76,.03,.025),ft(w,U(0,.13,T*.36)),"#7a3a30"),t.add("wood",pt(.025,.03,.76),ft(w,U(T*.36,.13,0)),"#7a3a30");qn(t,ft(w,U(0,.44,0)),1.02,1.02,.34,{ridge:.12,lift:.1,p:.075,rows:5})},A=d.B,m=oe-1.05,E=oe+1.05,_=[[-22,-22]];for(let x of A)_.push([x-.5,x+.5]);_.push([m,E],[15,15]),_.sort((x,v)=>x[0]-v[0]);for(let x of A)g(x);for(let x=0;x<_.length-1;x++){let v=_[x][1],M=_[x+1][0],b=u??f;if(b!=null&&v<b&&M>b)if(p(t,v,b-.44),M-(b+.44)>.05&&p(t,b+.44,M),u!=null){let T=new Re,I=new Si;p(I,b-.44,b+.44,1),I.build(this.mats,T),s.add(T),this.wb={g:T,z:b};let C=new Re,R=new Si,F=He(21);if(h){let L=this.krT=new tn().load("art/plate/moat_kr_stone.webp");L.wrapS=L.wrapT=Ks,L.colorSpace=Oe,L.anisotropy=4,this.mats.krk=new Vi({map:L,vertexColors:!0,roughness:.96,metalness:0});let H=["#ffffff","#e9e2d4","#d8d2c4","#f4ecdc","#cfcab8"];for(let z=0;z<330;z++){let O=5.75+F()*3.3,Q=b+(F()+F()-1)*.64,et=F()<.22,ot=et?.15+F()*.09:.06+F()*.09;R.add("krk",this.rocks[z%3],U(O,this.rubY(O)-.12-Math.abs(Q-b)*.25+F()*.05,Q,F()*3,F()*3,F()*3,ot*1.1,ot*.95,ot),H[z%5])}}for(let L=0;L<(h?0:210);L++){let H=5.75+F()*3.3,z=b+(F()+F()-1)*.62,O=.07+F()*.13;R.add(F()<.55?"rock":c,F()<.55?this.rocks[L%3]:pt(1.5,1,1.3,.3,.3),U(H,this.rubY(H)-.1-Math.abs(z-b)*.25+F()*.05,z,F()*3,F()*3,F()*3,O,O*.85,O))}for(let L=0;L<(h?0:60);L++){let H=5.8+F()*3.1;R.add(c,pt(1.6,1,1.3,.3,.3),U(H,this.rubY(H)-.055,b+(F()-.5)*.8,F()*.3,F()*3,F()*.3,.17,.1,.15))}R.build(this.mats,C),C.visible=!1,s.add(C),this.wbR=C}else t.add(c,pt(De,a-.7,.88,l,l),U(o,(a+.7)/2,b)),t.add("gate",new Ie(.8,.74),U(o-.12,.35,b,0,-Math.PI/2)),t.add(c,pt(.09,.14,.88,l,l),U(o-De/2+.045,a+.07,b));else p(t,v,M)}{let x=new ys,v=1.05;x.moveTo(-v,-.6),x.lineTo(v,-.6),x.lineTo(v,lc),x.lineTo(-v,lc),x.closePath();let M=new Ms;M.moveTo(-Xn,-.5),M.lineTo(-Xn,.52),M.absarc(0,.52,Xn,Math.PI,0,!0),M.lineTo(Xn,-.5),M.closePath(),x.holes.push(M);let b=De+.36,w=new cr(x,{depth:b,bevelEnabled:!1,curveSegments:18}),T=w.attributes.uv;for(let L=0;L<T.count;L++)T.setXY(L,T.getX(L)*l,T.getY(L)*l);t.add(c,w,U(o-b/2,0,oe,0,Math.PI/2));let I=o-b/2;for(let L=0;L<13;L++){let H=Math.PI*(L+.5)/13;t.add(c,pt(.07,.15,.155,1.1,1.1),new $t().multiplyMatrices(U(I-.015,.52+Math.sin(H)*(Xn+.06),oe+Math.cos(H)*(Xn+.06)),U(0,0,0,Math.PI/2-H)),"#e6e2d8")}t.add(c,pt(.1,.1,2.1,l,l),U(I,lc-.12,oe));for(let L of[-1,1])t.add("clay",pt(.12,.12,.1),U(I-.03,1.88,oe+L*.84),"#3f4243");let C=lc,R=U(o,C,oe),F=d.gate;if(h){t.add(c,pt(b+.06,.08,2.16,l,l),ft(R,U(0,0,0))),hs(t,ft(R,U(.06,.04,0)),.66,.56,1.62,"hs","pav");for(let O of[-1,1])for(let Q=0;Q<4;Q++){let et=-.92+Q*.6133;t.add("wood",Kt(.055,.072,.6,14),ft(R,U(O*.54,.34,et)),"#a23f31"),t.add(c,Kt(.095,.1,.05,14),ft(R,U(O*.54,.065,et)))}for(let O of[-1,1])t.add("wood",pt(.07,.1,2.02),ft(R,U(O*.54,.62,0)),"#3f6b54"),t.add("wood",pt(.05,.04,2.04),ft(R,U(O*.54,.54,0)),"#a23f31");for(let O of[-1,1])t.add("wood",pt(1.12,.1,.07),ft(R,U(0,.62,O*.92)),"#3f6b54");let L=.7,H=.66,z=.8;qn(t,ft(R,U(0,L,0)),1.72,2.66,H,{ridge:z,lift:.17,rows:9}),t.add("tile",pt(.12,.12,z*2+.1),ft(R,U(0,L+H+.04,0)),"#d8dad6");for(let O of[-1,1])Yd(t,R,O*(z+.02),L+H+.03,O,.92)}else if(F===3){for(let L of[-1,1]){t.add(c,pt(1.2,1,.62,l,l),ft(R,U(0,.5,L*.74)));for(let H=0;H<4;H++)for(let z of[-1,1])t.add(c,pt(.14,.14,.12,l,l),ft(R,U(-.48+H*.32,1.06,L*.74+z*.25)))}t.add(c,pt(1.1,.34,.9,l,l),ft(R,U(0,.17,0)));for(let L=0;L<4;L++)t.add(c,pt(.12,.13,.13,l,l),ft(R,U(-.48,.4,-.33+L*.22)))}else if(F===0){for(let L=0;L<9;L++)t.add(c,pt(.12,.15,.15,l,l),ft(R,U(-.6,.075,-.94+L*.235)));t.add("wood",pt(.9,.05,1.5),ft(R,U(.05,.03,0)),"#8a6a54");for(let L of[-1,1])for(let H=0;H<4;H++)t.add("wood",Kt(.035,.04,.62,8),ft(R,U(.05+L*.38,.31,-.66+H*.44)),"#7c5b42");for(let L of[-1,1])t.add("wood",pt(.05,.24,1.4),ft(R,U(.05+L*.4,.16,0)),"#9a7656");qn(t,ft(R,U(.05,.62,0)),1.16,1.86,.42,{ridge:.62,lift:.09})}else if(F===1){t.add("wood",pt(b-.04,.05,2.06),ft(R,U(0,.02,0)),"#8a6a54"),hs(t,ft(R,U(.05,.04,0)),.7,.5,1.56,"hs","pav");for(let L of[-1,1])for(let H=0;H<6;H++)t.add("wood",Kt(.028,.03,.54,9),ft(R,U(L*.56,.3,-.93+H*.372)),"#a8453a");qn(t,ft(R,U(0,.58,0)),1.52,2.34,.52,{ridge:.78,lift:.16,rows:8})}else if(F===4){t.add("wood",pt(b-.04,.05,2.06),ft(R,U(0,.02,0)),"#8a6a54");for(let[L,H,z,O]of[[.74,1.62,.04,.36],[.58,1.26,.6,.28],[.42,.9,1.08,.26]]){hs(t,ft(R,U(.02,z,0)),L,O,H,"hs","pav");for(let Q of[-1,1])for(let et=0;et<5;et++)t.add("wood",Kt(.02,.022,O,8),ft(R,U(.02+Q*(L/2+.06),z+O/2,-H/2+et*H/4)),"#a8453a");qn(t,ft(R,U(.02,z+O+.02,0)),L+.52,H+.52,z>1?.36:.18,{ridge:(H+.52)*.3,rows:z>1?7:4,lift:.12})}}else{t.add("wood",pt(b-.04,.05,2.06),ft(R,U(0,.02,0)),"#8a6a54"),hs(t,ft(R,U(.12,.04,0)),.62,.44,1.5,"hs","pav");for(let L of[-1,1])for(let H=0;H<6;H++)t.add("wood",Kt(.026,.028,.46,9),ft(R,U(L*.56,.26,-.93+H*.372)),"#a8453a");for(let L of[-1,1])t.add("wood",pt(.025,.1,1.9),ft(R,U(L*.57,.12,0)),"#8d3f34");t.add("wood",Kt(.11,.11,.72,14),ft(R,U(-.4,.19,0,Math.PI/2)),"#a5815f");for(let L of[-.25,-.1,.1,.25])t.add("clay",Kt(.125,.125,.05,14),ft(R,U(-.4,.19,L,Math.PI/2)),"#4c4f50");qn(t,ft(R,U(0,.49,0)),1.52,2.34,.2,{ridge:.8,rows:4,lift:.13}),hs(t,ft(R,U(0,.58,0)),.56,.34,1.28,"hs","pav");for(let L of[-1,1])for(let H=0;H<5;H++)t.add("wood",Kt(.02,.022,.34,8),ft(R,U(L*.36,.75,-.68+H*.34)),"#a8453a");qn(t,ft(R,U(0,.93,0)),1.14,1.86,.4,{ridge:.56,lift:.14})}}for(let x=0;x<9;x++)t.add(c,pt(.13,(a-cc)*(1-x/9),.4,l,l),U(o+De/2+.06+x*.125,cc+(a-cc)*(1-x/9)/2-.02,-.35));let y=0,S=this.houses=[];for(let x=0;x<900&&y<64;x++){let v=10+e()*13,M=-17+e()*26,b=.6+e()*.26;v<12.3&&M>-.6&&M<6.7||i==="harbor"&&M>5||S.some(T=>Math.hypot(T[0]-v,T[1]-M)<.8*(b+T[2]))||(S.push([v,M,b]),Uo(t,v,this.h(v,M),M,(e()-.5)*.4+(e()<.3?1.57:0),b,i==="desert"?"flat":e()<(i==="plain"?.55:.3)?"thatch":"tile",e),y++)}for(let x=0;x<14;x++){let v=12.4+e()*8,M=-6+e()*14;for(let b=0;b<5;b++)t.add("wood",Kt(.008,.01,.17,5),U(v+b*.09,this.h(v,M)+.07,M,(e()-.5)*.12),"#8d6c50");t.add("wood",pt(.42,.012,.012),U(v+.18,this.h(v,M)+.11,M),"#8d6c50")}i==="moat"&&this.bridge(),t.build(this.mats,s),this.doors=[-1,1].map(x=>{let v=new Re,M=Xn,b=this.mats.gate.clone();b.vertexColors=!1;let w=new Gt(.07,1.2,M);{let I=w.attributes.uv;for(let C=0;C<I.count;C++)I.setX(C,I.getX(C)*.5+(x<0?0:.5))}let T=new kt(w,b);return T.position.set(0,.6,-x*M/2),T.castShadow=T.receiveShadow=!0,v.add(T),v.position.set(o-.18,0,oe+x*M),v.s=x,s.add(v),v});for(let x of[-10.4,-6.4,-2.9,.55,5.75,9.2])this.flags.push([o+.3,x,a,1]);this.flagsUp(),this.crowd(),this.fs14=S.filter(x=>x[0]>10.4&&x[0]<18&&x[1]>-5.5&&x[1]<8).sort((x,v)=>Math.hypot(x[0]-13,x[1]-1.5)-Math.hypot(v[0]-13,v[1]-1.5)).slice(0,12).filter((x,v)=>v%2===0||v>5).flatMap((x,v)=>{let M=this.h(x[0],x[1])+.52*x[2];return v%3===2?[[x[0]+.06,M,x[1]+.12,.8*x[2]]]:[[x[0]-.1,M+.02,x[1]+.1,.92*x[2]],[x[0]+.2,M-.1,x[1]+.24,.6*x[2]]]})}crowd(){let t=this.o.aO??1,e=this.o.dO,i=He(77),n=(h,f,u,d)=>{let p=this.o.crew?ru(h,qd[f],u,this.env):new Cr(uc(h,f),u,this.env,d,{w:[16,10,80],v:[16,7,56]}[f]);return this.S.add(p.sh,p.body),p};this.cr=[];let s=[n(t,"spear",1300,.0746),n(t,"bow",700,.0957),n(t,"cav",200,.1486)],o=n(e,"bow",420,.0957),a=n(e,"spear",300,.0746),l=(h,f,u,d,p)=>{if(this.wetAt(h+.4,f)>.05||Math.abs(this.h(h+.4,f)-this.h(h-.4,f))+Math.abs(this.h(h,f+.4)-this.h(h,f-.4))>.3)return;let g=this.o.crew;g&&(d=u===2?4:6,p=u===2?3:4);for(let m=0;m<d;m++)for(let E=0;E<p;E++){let _=u===2,y=h+(E-(p-1)/2)*(g?_?.42:.19:_?.27:.135)+(i()-.5)*.04,S=f+(m-(d-1)/2)*(g?_?.19:.145:_?.17:.1)+(i()-.5)*.02;this.cr.push([s[u],y,this.h(y,S),S,_?.92:u===1?.6:.76,1,i()*10,i()])}let A=this.flagMesh(this.o.color(t),"",.62);A.position.set(h-.1,this.h(h,f),f-d/2*(u===2?.17:.1)-.05),this.S.add(A)},c=this.o.crew?[n(t,"w",40,.0917),n(e,"w",20,.0917)]:null;if(this.o.crew){this.crV=n(e,"v",80,.0917),this.vF={};for(let h of[t,e])this.vF["v"+h]=n(h,"v",160,.0917);for(let h of[t,e]){let f=this.vF["g"+h]=ru(h,"g",8,this.env);this.S.add(f.sh,f.body)}}for(let h of this.trebs||[])for(let f=0;f<8;f++){let u=f%2?-1:1,d=-.72-(f>>1)*.13,p=u*(.4+f%3*.05),g=Math.cos(h.a),A=Math.sin(h.a),m=h.x+(d*g+p*A)*h.s,E=h.z+(-d*A+p*g)*h.s,_=[h.foe?a:s[0],m,this.h(m,E),E,.76,h.foe?-1:1,i()*10,i()];_.R=h,_.i=f,this.o.crew&&(_[0]=h.foe?c[1]:c[0],_[4]=hc),this.cr.push(_)}this.terr,[-1.15,-2.15,-3.2,-4.3,-5.5,-6.8].forEach((f,u)=>{for(let d=0;d<5;d++){let p=-.6+d*1.28+u%2*.5;p>(this.o.crew?3.55:5)||u<4&&Math.abs(p+1.55)<.9&&Math.abs(f+1.7)<.8||Math.abs(p-1.1)<.9&&Math.abs(f+3.3)<.8||l(p,f,(d+u)%4===3?2:(d+u)%3===1?1:0,(d+u)%4===3?4:8,(d+u)%4===3?4:6)}});for(let[f,u,d]of[[-1.9,2.3,0],[-1.95,3.4,1],[-1.9,6,0]])l(f,u,d,d===2?4:8,d===2?4:6);this.wm=[];for(let[h,f,u]of this.men0){let d=[i()<.62?o:a,h,f,u,0,-1,i()*10,i()];d[4]=d[0]===o?.6:.76,this.cr.push(d),this.wm.push(d)}this.crF=[...s,o,a,...c||[],...this.crV?[this.crV]:[]]}crowdField(){let t=this.o.aO??1,e=this.o.dO,i=He(77),n=(c,h,f,u)=>{let d=new Cr(uc(c,h),f,this.env,u);return this.S.add(d.sh,d.body),d};this.cr=[];let s=c=>[n(c,"spear",900,.0746),n(c,"bow",600,.0957),n(c,"cav",160,.1486)],o=s(t),a=s(e),l=(c,h,f,u,d,p)=>{let g=p===2,A=g?4:8,m=g?4:6;for(let _=0;_<A;_++)for(let y=0;y<m;y++){let S=u+(y-(m-1)/2)*(g?.27:.135)+(i()-.5)*.03,x=d+(_-(A-1)/2)*(g?.17:.1)+(i()-.5)*.02;this.cr.push([c[p],S,this.h(S,x),x,g?.92:p===1?.6:.76,f===1?1:-1,i()*10,i(),0,0,1])}let E=this.flagMesh(this.o.color(h),"",.62);E.position.set(u,this.h(u,d),d-A/2*(g?.17:.1)-.05),this.S.add(E)};for(let c=0;c<7;c++)for(let h=0;h<2;h++){let f=-1.6+c*1.22,u=(h+c)%4===3?2:(h+c)%3===1?1:0;l(o,t,1,-1.15-h*1.35-c%2*.3,f,u),l(a,e,-1,12.75+h*1.35+c%2*.3,f,u)}this.crF=[...o,...a]}hitAt(t,e,i,n){if(this.o.crew){this.shock(t,e,i);return}(t.kb=(t.kb||[]).filter(s=>this.now-s.t0<1500)).push({t0:this.now,dir:e,a:i,h:n||360})}emit(t){this.mute||super.emit(t)}puff(t,e,i,n,s){if(!this.o.crew)return super.puff(t,e,i,n,s);if(this.mute)return;let o=this.ground0(t,e),a=new K(n);for(let l=0,c=Math.max(1,Math.round(i*.7));l<c;l++)this.vPuff(t+(Math.random()-.5)*.4,o+.04,e+(Math.random()-.5)*.3,{v:[(Math.random()-.5)*.6,.12+Math.random()*.3,(Math.random()-.5)*.4],dr:2,s0:.05*s,s1:(.17+Math.random()*.1)*s,T:.9+Math.random()*.6,c:[a.r*.95,a.g*.95,a.b*.95],a:.38,up:.08,er:1.1})}after15(){if(this._inv&&this.fl&&(this.fl.m.uniforms.uInv.value=1,this._inv=0),this.fire&&this.fire.n&&Math.random()<.3){let t=this.fire.fire.geometry.attributes.iP.array,e=(Math.random()*this.fire.n|0)*4,i=t[e+3];for(let n=0;n<2;n++)this.emit({x:t[e]+(Math.random()-.5)*i*.7,y:t[e+1]+i*(.3+Math.random()*.9),z:t[e+2]+(Math.random()-.5)*i*.3,vx:.1+Math.random()*.25,vy:.45+Math.random()*.7,vz:(Math.random()-.5)*.2,g:-.1,c:new K(["#ffb04a","#ff7a22","#ffd98a"][Math.random()*3|0]),s:.016+Math.random()*.016,gs:-.006,a:1,t0:this.now,T:900+Math.random()*900})}if(this.ramO&&this.ramO.fade){let t=ee((this.now-this.ramO.fade)/500,0,1);this.ramO.G.position.y=-t*.9,t>=1&&(this.ramO.G.visible=!1,this.ramO.fade=0)}}fall(t,e){let i=this.dead.length,n=this.manPos(t,e);an=0,super.fall(t,e);let s=this.dead[this.dead.length-1];if(!s||!t.hd)return;let[o,a,l]=t.hd,c=e.d<(l>.2?.16:.05);e.gen&&(s.key="g"+t.s.oid),s.t0=this.now+e.d*(l>.2?240:620),s.f={x:n[0],y:n[1],z:n[2],dx:o*(c?.45+e.k*.35:.1+l*.5)+(e.d-.5)*.18,dz:a*(c?.45+e.k*.35:.1+l*.5)+(e.ph%1-.5)*.18,h:c?.26+l*.4:.02,T:c?520:300}}clash(t,e,i,n,s){let o=this.units[t.id],a=this.units[e.id];if(!o||!a)return s();let l=Math.hypot(a.x-o.x,a.z-o.z)||1,c=[(a.x-o.x)/l,(a.z-o.z)/l],h=o.cav,f=h?400:220,u=h?300:200,d=f+u,p=h?.35:n?.24:.12,g=this.now;o.mode="fight",o.lead=!0,o.fT=g+d-300,o.dir=c,a.dir=[-c[0],-c[1]],o.off=[0,0],a.off=[0,0],a.lastHit=c[0]>=0?-1:1,o.cl={t0:g,W:f,R:u,T:i,dir:c,reach:(h?.72:.5)*Math.min(1.15,l)};let A=ut(o.x,a.x,.6),m=ut(o.z,a.z,.6);this.punch(A,m,h||n?1.17:1.09,d,i-d-200,420),h&&Oi("gallop");let E=!1,_=0,y=[d+300,d+560];this.tweens.push(S=>{let x=S-g;if(h&&x<d&&Math.random()<.6&&this.puff(o.x+c[0]*.4*x/d-c[0]*.3,o.z+(Math.random()-.5)*.5,1,this.M.dirt,.9),x>=d&&!E){E=!0,a.mode=a.s.routed?"flee":"fight",a.fT=S,a.lead=!1,this.stop(h||n?100:65),this.shake((h||n?5:2.4)*.016,h||n?280:150),Oi(h?"cav":n?"heavy":"melee"),this.hitAt(a,c,p,h?520:380),a.hd=[c[0],c[1],p],this.dustRing(A,m,c,h?20:n?14:8);for(let v=0;v<(h||n?5:3);v++)this.spark(A+(Math.random()-.5)*.3,m+(Math.random()-.5)*.5);this.ink(A,m,c,h||n?14:7),s()}return E&&_<2&&x>y[_]&&i-y[_]>380&&(_++,this.hitAt(a,c,p*.45,220),this.hitAt(o,[-c[0],-c[1]],.05,160),this.shake(1.6*.016,120),Oi("melee",.5),this.spark(A+(Math.random()-.5)*.4,m+(Math.random()-.5)*.5),this.puff(A,m,3,this.M.dirt,.9)),x>=i?(o.cl=null,o.mode=a.mode="idle",a.hd=null,!1):!0})}dustRing(t,e,i,n){if(this.o.crew){if(this.mute)return;let a=this.ground0(t,e);for(let l=0;l<n;l++){let c=(l+Math.random())/n*6.283,h=1.2+Math.random()*1;this.vPuff(t+Math.cos(c)*.15,a+.05,e+Math.sin(c)*.15,{v:[Math.cos(c)*h+(i?i[0]*.8:0),.15,Math.sin(c)*h+(i?i[1]*.8:0)],dr:3,s0:.08,s1:.24+Math.random()*.12,T:1+Math.random()*.6,c:this.dirtC(.9+Math.random()*.25),a:.45,up:.05,er:1.1})}return}let s=new K(this.M.dirt).lerp(new K("#8a6f52"),.5),o=this.ground0(t,e);for(let a=0;a<n;a++){let l=Math.random()*6.283,c=.5+Math.random()*.9;this.emit({x:t+(Math.random()-.5)*.35,y:o+.04+Math.random()*.1,z:e+(Math.random()-.5)*.35,vx:Math.cos(l)*c*.8+(i?i[0]*.5:0),vy:.1+Math.random()*.3,vz:Math.sin(l)*c*.55+(i?i[1]*.4:0),g:0,c:s,s:.16+Math.random()*.12,gs:.55+Math.random()*.35,a:.3,t0:this.now,T:700+Math.random()*600})}}boulder(){if(!this.bdG){let t=new Un(1,30,22),e=t.attributes.position,i=new Float32Array(e.count*3);for(let n=0;n<e.count;n++){let s=e.getX(n),o=e.getY(n),a=e.getZ(n),l=Ye(s*1.4+3,a*1.4+o*1.6),c=Ye(s*3.7+9,a*3.7+o*3.1),h=Ye(s*9+1,a*9+o*8),f=.8+.26*l+.13*c+.045*h;s*.62+o*.6+a*.5>.74&&(f*=.9),-s*.7+a*.66>.78&&(f*=.92),e.setXYZ(n,s*f,o*f*.84,a*f);let d=.42+.34*c+.3*h-.14*(o<-.3?1:0),p=l*.1;i.set([d*(1+p)*.115,d*(.95+p*.4)*.115,d*.84*.115],n*3)}t.setAttribute("color",new ge(i,3)),t.computeVertexNormals();{let n=t.attributes.normal;for(let s=0;s<=22;s++){let o=s*31,a=o+30,l=n.getX(o)+n.getX(a),c=n.getY(o)+n.getY(a),h=n.getZ(o)+n.getZ(a),f=Math.hypot(l,c,h)||1;n.setXYZ(o,l/f,c/f,h/f),n.setXYZ(a,l/f,c/f,h/f)}}this.bdG=t}return new kt(this.bdG,new Vi({vertexColors:!0,roughness:.95,envMapIntensity:.35}))}pontK(t,e){if(!this.pB){let n=new Re,s=He(4),o=[];for(let a=0;a<10;a++){let l=new Si,c=new Re;a%2===0&&l.add("wood",new Un(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),U(6.05+a*.2,.05,t,0,0,0,.15,.15,.52),"#6b4e38");for(let h=0;h<2+(a===9?1:0);h++){let f=a*2+h;l.add("wood",pt(.098,.035,.62+(s()-.5)*.05),U(5.78+f*.103,.045,t+(s()-.5)*.02),["#b48c68","#9a7656"][f%2])}l.build(this.mats,c),c.visible=!1,c.t0=0,n.add(c),o.push(c)}this.pB={g:n,L:o},this.S.add(n)}let i=e>=1?10:Math.floor(e*10.2);return this.pB.L.forEach((n,s)=>{let o=s<i;if(o&&!n.visible?(n.visible=!0,n.t0=this.now,this.burst&&this.puff(5.9+s*.2,t+.3,1,"#a8bdb9",.5)):o||(n.visible=!1),o){let a=ee((this.now-n.t0)/420,0,1);n.position.y=.16*(1-a)*(1-a)-(a<1,0),n.position.x=-.18*(1-a)}}),i}pontOff(){this.pB&&(this.S.remove(this.pB.g),this.pB=null)}mkRam(){if(this.ramO)return this.ramO;let t=new Re,e=new Re,i=new Si,n=i,s="wood";{let o=this.o.crew?new Si:n;o.add(s,Kt(.085,.095,1.05,12),U(-.05,.3,0,0,0,Math.PI/2),"#d8b890");for(let a of[-.4,-.05,.28])o.add("clay",Kt(.1,.1,.05,12),U(a,.3,0,0,0,Math.PI/2),"#55595a");if(o.add("clay",new Ti(.115,.2,10),U(.56,.3,0,0,0,-Math.PI/2),"#4a4e50"),o.add("clay",Kt(.115,.115,.08,12),U(.44,.3,0,0,0,Math.PI/2),"#5d6162"),this.o.crew){for(let a of[-.36,.18])for(let l of[-.09,.09])o.add(s,Kt(.008,.008,.34,5),U(a,.48,l*.6),"#c9b48c");o.build(this.mats,e),t.add(e)}}for(let o of[-.42,.22])for(let a of[-1,1])i.add(s,pt(.045,.66,.045),U(o,.36,a*.13,a*-.18),"#a5815f"),i.add(s,Kt(.1,.1,.04,14),U(o,.1,a*.19,Math.PI/2),"#8a6a4e");i.add(s,pt(.86,.05,.05),U(-.1,.68,0),"#a5815f");for(let o of[-1,1])i.add("cloth",pt(.92,.025,.24),U(-.1,.62,o*.105,o*.62),"#7a6548");i.build(this.mats,t);{let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d"),l=He(9);a.fillStyle="#5b4432",a.fillRect(0,0,256,256);for(let f=0;f<70;f++)a.fillStyle=["rgba(38,26,18,.35)","rgba(122,94,66,.28)","rgba(84,60,42,.4)"][f%3],a.beginPath(),a.ellipse(l()*256,l()*256,14+l()*40,10+l()*26,l()*3,0,7),a.fill();a.strokeStyle="rgba(20,12,8,.75)",a.lineWidth=3;for(let f of[64,128,192]){a.beginPath(),a.moveTo(f+l()*8,0);for(let u=0;u<=256;u+=32)a.lineTo(f+(l()-.5)*14,u);a.stroke()}a.fillStyle="#1d1510";for(let f=0;f<9;f++)for(let u of[12,244])a.beginPath(),a.arc(14+f*28,u,4,0,7),a.fill();let c=new vn(o);c.colorSpace=Oe;let h=new Vi({map:c,roughness:.62,envMapIntensity:.5});for(let f of[-1,1]){let u=new kt(new Gt(.96,.035,.27),h);u.position.set(-.1,.635,f*.108),u.rotation.x=f*.62,u.castShadow=!0,t.add(u)}}return t.visible=!1,this.S.add(t),this.ramO={G:t,L:e,x:6.8}}ram(t,e){let i=this.units[t.id];if(!i)return e();if(Math.abs(i.x-7.25)>.9)return super.ram(t,e);let n=this.mkRam(),s=this.now,o=7.56;n.fade=0,n.G.position.set(0,0,0),n.G.visible=!0;let a=c=>{n.x=c,n.G.position.set(c,Math.max(0,this.ground0(c,oe)),oe)};a(6.75),i.rm={k:0,ln:0},i.mode="walk",this.punch(7.2,oe,1.2,560,1150,520);let l=!1;Oi("creak"),this.tweens.push(c=>{let h=c-s;if(h<380)i.rm.k=st(0,380,h),a(6.75),n.G.position.y-=.5*(1-i.rm.k);else if(h<1030){let f=st(0,1,(h-380)/650);i.rm.k=1,i.rm.ln=-.16*f,a(ut(6.75,6.42,f))}else if(h<1190){let f=(h-1030)/160;i.rm.ln=.3,a(ut(6.42,o,f*f))}else{if(!l){l=!0,i.mode="fight",i.dir=[1,0],i.fT=c-9999,this.stop(130),this.shake(9*.016,380),Oi("ram"),this.splinter(8.02,.42,oe,26),this.burst(7.55,oe,16,"#8a6f52",1);for(let u=0;u<16;u++)this.emit({x:7.72-Math.random()*.1,y:1.1+Math.random()*.9,z:oe+(Math.random()-.5)*1.7,vx:-.1-Math.random()*.2,vy:-.1,vz:0,g:3.2,c:new K("#9b907a"),s:.03+Math.random()*.03,gs:.03,a:.8,t0:this.now+Math.random()*180,T:800});e()}let f=h-1190;if(a(o-.15*(1-Math.exp(-f/70))*(1-.4*st(200,600,f))-.5*st(620,900,f)),i.rm.ln=-.2*Math.exp(-f/140),i.rm.k=1-st(560,900,f),f>900)return i.rm=null,i.mode="idle",n.fade=c,!1}return!0})}burst(t,e,i,n,s){if(this.o.crew){if(this.mute)return;let l=Math.max(this.ground0(t,e),0),c=new K(n);for(let h=0;h<i*.7;h++){let f=Math.random()*6.283,u=.5+Math.random()*1.8;this.vPuff(t+(Math.random()-.5)*.3,l+.1+Math.random()*.4,e+(Math.random()-.5)*.8,{v:[Math.cos(f)*u-.6,.4+Math.random()*1.2,Math.sin(f)*u],dr:2.8,s0:.1*s,s1:(.32+Math.random()*.22)*s,T:1.2+Math.random()*.9,c:[c.r,c.g,c.b],a:.7,up:.1})}return}let o=Math.max(this.ground0(t,e),0),a=new K(n);for(let l=0;l<i;l++){let c=Math.random()*6.283,h=.3+Math.random()*1.1;this.emit({x:t+(Math.random()-.5)*.3,y:o+.05+Math.random()*.4,z:e+(Math.random()-.5)*.9,vx:Math.cos(c)*h-.45,vy:.35+Math.random()*.85,vz:Math.sin(c)*h,g:.5,c:a,s:(.22+Math.random()*.2)*s,gs:(.8+Math.random()*.6)*s,a:.5,t0:this.now+Math.random()*50,T:900+Math.random()*700})}}splinter(t,e,i,n){if(this.o.crew){this.mute||this.vWood(Math.min(t,7.66),e,i,Math.round(n*.9),[-1,0],1);return}t=Math.min(t,7.66);for(let s=0;s<n*1.5;s++)this.emit({x:t+(Math.random()-.5)*.1,y:e+(Math.random()-.5)*.6,z:i+(Math.random()-.5)*1,vx:-.9-Math.random()*2.6,vy:.7+Math.random()*2.3,vz:(Math.random()-.5)*2.8,g:6.5,c:new K(["#8a6442","#5a3f2a","#b08a5e"][s%3]),s:.045+Math.random()*.075,gs:0,a:1,t0:this.now,T:600+Math.random()*500})}gateHit(){if(this.burn(1),!this.doors)return;let t=this.now;this.splinter(8,.6,oe,14),this.tweens.push(e=>{let i=e-t,n=i/620,s=n<1?Math.exp(-i/110)*.115*Math.cos(i*.045):0;return this.doors.forEach(o=>{o.rotation.y=-s*o.s,o.position.x=(o.x0??(o.x0=o.position.x))+(n<1?.05*Math.exp(-i/90):0)}),n<1})}arrowRain(){}kfr(t,e,i,n,s,o){let a=e._x==null?0:Math.hypot(n-e._x,s-e._z),l=Math.max(1,i-(e._t||i-16));a<.35&&(e._d=(e._d||0)+a),e._v=(e._v||0)*.86+.14*Math.min(2,a/l*1e3),e._x=n,e._z=s,e._t=i;let c=i*.001+e.ph,h=t.r||{},f=o==="c",u=h.act;if(t.mode==="walk"&&e._v>.05||e._v>.3)return 100+Math.floor((e._d/(f?.66:.31)+e.ph)*16)%16;if(t.rm&&u==="work")return 138+Math.floor(c*1.6)%2;if(t.kb&&e.d<.4&&o!=="c"&&t.kb.some(d=>i-d.t0>0&&i-d.t0<260))return 140+Math.min(3,Math.floor((i-t.kb[t.kb.length-1].t0)/75));if(t.mode==="shoot"&&o==="a"){let d=i-t.fT-e.d*220,p=d<230?10+Math.max(0,Math.min(2,(d+80)/110)):d<470?13+(d-230)/80:d<800?15:Math.min(10,(d-800)/90);return 124+Math.max(0,Math.min(15,Math.floor(p)))}if(t.mode==="fight"){if(o==="a")return 124+Math.floor(c*.55%1*16);let d=e.b>-.02||f,p=(d?1.05:2.1)+e.d*.6,g=(c+e.d*7)/p%1,A=d?.88:.45;return g<A?124+Math.min(13,Math.floor(g/A*14)):f?124:138}return t.s.defending&&(o==="s"||o==="g")?138+Math.floor(c*.8)%2:116+Math.floor(c*3.2)%8}get duelOn(){return!!this.o.crew}drawCrowd(t){if(Zd=t*.001,!this.cr)return;for(let n of this.crF)n.begin();let e=t*.001,i=[];for(let n in this.units){let s=this.units[n];!s.gone&&this.o.cells[s.s.x+","+s.s.y]==="W"&&i.push(s.z)}for(let n of this.cr){let[s,o,a,l,c,h,f,u]=n;if(n[9])continue;if(n.R&&this.o.crew){this.crewMan(n,t);continue}if(n.w&&this.wf&&this.wf.T>2){this.wallMan(n,t);continue}if(n.R){let p=n.R.pull,g=p&&t<p[1],A=e*3+f;s.add(o-(g?(.03+Math.sin(t*.008+u)*.03)*h:0),a-c*s.ft,l,g?Math.floor(t*.005+u*4)%4:4,g?-h:h,c,.95,g?.1*h:Math.sin(A*.4)*.01,1,0);continue}if(h<0&&!n[10]&&(i.some(p=>Math.abs(p-l)<.52)||this.rub&&Math.abs(this.rub[1]-l)<.5))continue;let d=e+f;s.add(o+Math.sin(d*.8)*.006,a-c*s.ft,l,4,h,c*(.95+u*.1),.92+u*.12,Math.sin(d*1.3)*.012*h,1,0)}for(let n of this.crF)n.end()}flagsUp(){for(let[t,e,i,n]of this.flags||[]){let s=this.flagMesh(n?"#"+new K(this.o.color(this.o.dO)).getHexString():this.o.color(this.o.aO??1),"",n?.9:.95);s.position.set(t,i??this.h(t,e),e),this.S.add(s)}this.lights14()}lights14(){for(let[t,e]of this.camp){let i=new xn("#ff9a4a",1.6,3.2,1.6);i.position.set(t,this.h(t,e)+.28,e),this.S.add(i),(this.fl14=this.fl14||[]).push(i)}this.comp()}comp(){let t=this.R,e=new Xe(4,4,{type:qe,samples:4,stencilBuffer:!!this.o.crew}),i=this.C=new oc(t,e);this.fl?this.fl.m.uniforms.uInv.value=1:this._inv=1,i.addPass(new ac(this.S,this.cam)),this.bl=new Tr(new rt(256,256),.16,.6,.92),i.addPass(this.bl);let n=this.wx.k==="clear"||this.wx.k==="wind";this.gp=new Sr({uniforms:{tDiffuse:{value:null},uR:{value:new rt(1,1)},uPl:{value:0},uW:{value:new N(...n?[1.03,1,.955]:[.97,1,1.02])}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uR; uniform vec3 uW; uniform float uPl; varying vec2 v; vec3 tm(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
   void main(){ vec3 c=texture2D(tDiffuse,v).rgb; vec2 e=1./uR; vec3 b=(texture2D(tDiffuse,v+vec2(e.x,0.)).rgb+texture2D(tDiffuse,v-vec2(e.x,0.)).rgb+texture2D(tDiffuse,v+vec2(0.,e.y)).rgb+texture2D(tDiffuse,v-vec2(0.,e.y)).rgb)*.25; c=max(c+clamp((c-b)*.55*(1.-uPl),-.12,.12),0.); c=tm(c*.92*uW); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,mix(1.10,1.,uPl)); vec2 q=v-.5; c*=1.-dot(q,q)*mix(.55,.15,uPl); gl_FragColor=vec4(c,1.); 
   #include <colorspace_fragment>
   }`}),i.addPass(this.gp)}resize(){if(super.resize(),this.d0*=this.o.siege?1.16:1.05,this.pl){let t=this.w/this.hh,e=Math.tan(17.5*Math.PI/180);this.cam.fov=2*Math.atan(t>this.pl.A?e*this.pl.A/t:e)*180/Math.PI,this.d0=this.pl.d,this.cam.updateProjectionMatrix()}if(this.C){let t=this.R.getPixelRatio();this.C.setPixelRatio(t),this.C.setSize(this.w,this.hh),this.bl.resolution.set(this.w/2,this.hh/2),this.gp.uniforms.uR.value.set(this.w*t,this.hh*t)}}draw(){this.haze(),this.drawCrowd(this.now||0),this.C&&!this.plain?this.C.render():this.R.render(this.S,this.cam)}addUnit(t){let e=t.oid+t.type,i=t.type==="cav";if(!this.flocks[e]){let u=this.flocks[e]=this.o.crew?ru(t.oid,qd[t.type],620,this.env):new Cr(uc(t.oid,t.type),620,this.env,i?.1486:t.type==="bow"?.0957:.0746);this.S.add(u.sh,u.body)}this.vF&&Object.assign(this.flocks,this.vF);let n=super.addUnit(t),s=He(t.id.charCodeAt(0)*31+t.id.charCodeAt(1)*7+3),o=this.o.crew,a=o?i?10:24:i?16:42,l=o?i?5:6:i?5:7,c=o?i?.185:.143:i?.125:.088,h=o?i?-.4:-.192:i?-.165:-.102,f=Math.ceil(a/l);n.men.length=0;for(let u=0;u<a;u++){let d=u%l,p=Math.floor(u/l),g=Math.min(l,a-p*l);n.men.push({a:(d-(g-1)/2)*c+(o?(p%2-.5)*c*.2:0)+(s()-.5)*(o?.022:.012),b:(p-(f-1)/2)*h+(o?(d%2-.5)*h*.5:0)+(s()-.5)*(o?.03:.02),ph:s()*10,k:.96+s()*.08,d:s(),alive:!0,uid:ox++})}return o&&t.hero&&!i&&n.men[2]&&(n.men[2].gen=!0),n.size=i?.8:t.type==="bow"?.56:.71,n.foot=0,n.flag.visible=!1,n.base.material.opacity=0,n.base.visible=!1,n}manPos(t,e){if(t.s&&this.o.siege&&this.o.cells[t.s.x+","+t.s.y]==="W"&&!t.walking){let[s,o]=_e(t.s.x,t.s.y),a=Math.round(e.b*9.5),l=o<oe?-1:1;return[Be-.26+-e.b*.55+.04,Mi,o+l*.1+e.a*.8,-1]}let i=super.manPos(t,e);i[2]+=.11;let n=this.now;if(an=0,t.cl){let s=t.cl,o=n-s.t0-e.d*70,a=ee(e.b/.3,-1,1),l;if(o<s.W){let c=st(0,s.W,o);l=-(t.cav?.17:.11)*c,an=-.13*c}else if(o<s.W+s.R){let c=(o-s.W)/s.R;l=ut(t.cav?-.17:-.11,s.reach+a*.07+(e.d-.5)*.2,c*c),an=.1+.24*c}else{let c=1-st(s.T-420,s.T-40,o);l=(s.reach+a*.07+(e.d-.5)*.2+Math.sin(n*.015+e.ph*5)*.035)*c,an=(.1+Math.sin(n*.015+e.ph*5)*.12)*c}i[0]+=s.dir[0]*l,i[2]+=s.dir[1]*l}if(t.kb)for(let s of t.kb){let o=ee(.5-e.b/.6,0,1),a=n-s.t0-o*130;if(a<0)continue;let l=s.a*(1-Math.exp(-a/65))*(1-st(s.h,s.h+520,a))*(1.15-o*.45+(e.d-.5)*.5);i[0]+=s.dir[0]*l+s.dir[1]*l*(e.d-.5)*.5,i[2]+=s.dir[1]*l-s.dir[0]*l*(e.d-.5)*.5,an-=.42*Math.exp(-a/170)*(s.a>.2?1:.6)}if(t.rm){let s=this.ramO,o=t.men.indexOf(e),a=o%2?-1:1,l=(o>>1)%2,c=t.rm.k,h=s.x-.62+(o>>2)%10*.115,f=oe+a*(.15+l*.105);i[0]=ut(i[0],h,c),i[2]=ut(i[2],f,c),i[1]=this.ground0(i[0],i[2]),i[3]=1,an=t.rm.ln*c}return t.lift&&(i[1]=Math.max(i[1],0)+(i[0]<Be-De/2?t.lift:0)),i}trees15(){let t=this.o.mood,e={plain:[0,1,0,2,1],forest:[4,5,2,4,4],hill:[2,6,2,1],marsh:[3,7,3,1],snow:[2,2,7,2],waste:[7]}[t]||[0,1],i=He(41),n=[],s=[.484,.486,.499,.5,.499,.461,.426,.402],o=.352,a=-.936,l=.936,c=.352,h=(m,E,_,y)=>n.push([m,this.h(m,E)-.03,E,_,y,i()<.45?-1:1,.88+i()*.2]),f=()=>e[i()*e.length|0];for(let m in this.o.cells)if(this.o.cells[m]==="f"){let[E,_]=_e(...m.split(",").map(Number)),y=f();for(let S=0;S<3;S++){let x=(S-1)*.4+(i()-.5)*.1,v=.34+(S===1?.12:0)+i()*.08;h(E+l*x+o*v,_+c*x+a*v,(S===1?1.22:.92)+i()*.34,S===1?y:f())}}if(t!=="waste")for(let m=0,E=0;m<900&&E<(t==="forest"?34:t==="snow"||t==="hill"?14:15);m++){let _=-4+i()*20,y=-2.7+i()*13;_>-3.4&&_<15.4&&y>-1&&y<7.6||y>7.4&&_>1.2&&_<12&&i()<.9||n.some(S=>Math.hypot(S[0]-_,S[2]-y)<.55)||y<0&&this.wetAt(_,y)>.1||(h(_,y,(y>7?1.5:1.15)+i()*.6,f()),E++)}let u=n.length,d=new Float32Array(u*4),p=new Float32Array(u*4);n.sort((m,E)=>m[0]*o+m[2]*a-(E[0]*o+E[2]*a)),n.forEach((m,E)=>{d.set([m[0],m[1],m[2],m[3]],E*4),p.set([m[4],m[5],m[6],s[m[4]]],E*4)});let g=Bi("trees",!1),A=m=>{let E=new wi;E.setAttribute("position",new ge(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),E.setIndex([0,1,2,0,2,3]),E.setAttribute("iP",new ti(d,4)),E.setAttribute("iQ",new ti(p,4)),E.instanceCount=u;let _=new se({uniforms:{map:{value:g},uR:this.env.uR,uU:this.env.uU,uSh:this.env.uSh,uTime:this.env.uTime,uPos:this.uPos,W:{value:this.gp?this.gp.uniforms.uW.value:new N(1,1,1)},uSn:{value:t==="snow"?1:0},uD:{value:this.wx.k==="rain"||this.wx.k==="fog"?.78:1}},transparent:m,depthWrite:!m,side:Ee,alphaToCoverage:!m,vertexShader:`attribute vec4 iP; attribute vec4 iQ; uniform vec3 uR,uU,uSh; uniform float uTime; uniform vec2 uPos[10]; varying vec2 u; varying float d; varying float fa; varying float yy; void main(){ float X=(position.x-iQ.w)*iQ.y*iP.w, Y=position.y*iP.w; X+=sin(uTime*1.1+iP.x*2.)*.012*Y; vec3 w=${m?"iP.xyz+vec3(uR.x,0.,uR.z)*X*.85+uSh*Y*.92+vec3(0.,.03,0.)":"iP.xyz+uR*X+normalize(mix(vec3(0.,1.,0.),uU,.35))*Y"}; fa=1.; ${m?"":"for(int i=0;i<10;i++){ vec2 e=uPos[i]-iP.xz; float s=dot(e,vec2(.352,-.936)), q=abs(dot(e,vec2(.936,.352))); if(s>.05&&s<1.5&&q<.80) fa=min(fa,.36); }"} u=vec2((position.x+mod(iQ.x,4.))/4.,(position.y+1.-floor(iQ.x/4.))/2.); d=iQ.z; yy=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform sampler2D map; uniform vec3 W; uniform float uSn; uniform float uD; varying vec2 u; varying float d; varying float fa; varying float yy; float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); } void main(){ vec4 c=texture2D(map,u,-.4); ${m?"if(c.a<.08) discard; gl_FragColor=vec4(.018,.02,.014,.50*c.a*(1.-yy*.35));":"float a=clamp((c.a-.45)/max(fwidth(c.a),.06)+.5,0.,1.); if(a<.05) discard; a*=fa; vec3 y=c.rgb/max(c.a,.6); float l=dot(y,vec3(.3,.6,.1)); y=mix(y,vec3(.42,.48,.56)*(.5+l*3.),uSn*smoothstep(.03,.16,l)*.75); { float w=smoothstep(1.2,1.7,y.r/max(y.g,.02)); y*=mix(vec3(1.),vec3(.80,.84,.62),w); } y=min(y*d*uD*(.66+.34*yy),.94); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),a);"} }`});m&&(_.polygonOffset=!0,_.polygonOffsetFactor=-2,_.polygonOffsetUnits=-2);let y=new kt(E,_);return y.frustumCulled=!1,y.renderOrder=m?1.5:2.5,this.S.add(y),y};this.tr15=[A(!0),A(!1)]}setPlate(t){let e=1.7768331562167907,i=Math.tan(17.5*Math.PI/180),n=Math.max(13.7/(2*i*e),(6.6*Math.sin(this.el)+1.7)/(2*i))+.9;this.pl={x:this.tgt.x,z:this.tgt.z,A:e,d:n*(this.o.siege?1.16:1.05)};let s=Math.cos(this.el),o=Math.sin(this.el),a=new li(35,e,.5,80);a.position.set(this.pl.x+Math.sin(this.az0)*s*this.pl.d,o*this.pl.d,this.pl.z+Math.cos(this.az0)*s*this.pl.d),a.lookAt(this.pl.x,.1,this.pl.z),a.updateMatrixWorld(),a.updateProjectionMatrix();let l=new $t().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);/snow/.test(t)&&(this.hlS=1),this.M=Object.assign({},this.M,{dirt:/snow/.test(t)?"#aab4c0":/desert|waste/.test(t)?"#94765a":"#6d5740"});let c=new tn().load(t);c.colorSpace=Oe,c.anisotropy=8,this.plT=c;let h=this.gp.uniforms.uW.value;if(this.krT&&this.wbR){let g=this.env.uSh.value,A=new se({vertexColors:!0,uniforms:{t:{value:this.krT},W:{value:h},L:{value:new N(-g.x,.95,-g.z).normalize()}},vertexShader:"varying vec2 u; varying vec3 n,c; varying float y; void main(){ u=uv; n=normalize(mat3(modelMatrix)*normal); c=color; vec4 p=modelMatrix*vec4(position,1.); y=p.y; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"uniform sampler2D t; uniform vec3 W,L; varying vec2 u; varying vec3 n,c; varying float y; void main(){ float li=max(dot(normalize(n),L),0.); vec3 k=texture2D(t,u*.8).rgb*mix(vec3(.72),c,.8)*(.50+.72*li)*mix(vec3(.55,.60,.55),vec3(1.),smoothstep(-.06,.16,y)); k=min(k,.95); vec3 A=2.51-2.43*k,B=.03-.59*k,C=.14*k; gl_FragColor=vec4((-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A)/(.92*W),1.); }"});this.wbR.traverse(m=>{m.material===this.mats.krk&&(m.material=A)})}let f=g=>new se({uniforms:{map:{value:c},VP:{value:l},W:{value:h},uTime:this.env.uTime,uBk:this.uBk=this.uBk||{value:0},uC:{value:a.position.clone()}},side:Ee,vertexShader:"uniform mat4 VP; varying vec4 q; varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; q=VP*p; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`uniform sampler2D map; uniform vec3 W; uniform float uTime; uniform float uBk; uniform vec3 uC; uniform mat4 VP; varying vec4 q; varying vec3 vP; ${Wi}
   vec2 pj(vec3 p){ vec4 a=VP*vec4(p,1.); return a.xy/a.w*.5+.5; }
   void main(){ vec2 u=q.xy/q.w*.5+.5; float sh=1.; if(uBk>.5){ vec3 lo=vec3(${(Be-De/2-.1).toFixed(2)},-.6,${(this.wb?this.wb.z-.35:0).toFixed(3)}), hi=vec3(${(Be+De/2+.05).toFixed(2)},${(Mi+.34).toFixed(2)},${(this.wb?this.wb.z+.43:0).toFixed(3)}); vec3 d=vP-uC, a=(lo-uC)/d, b=(hi-uC)/d; vec3 mn=min(a,b), mx=max(a,b); float t0=max(max(mn.x,mn.y),mn.z), t1=min(min(mx.x,mx.y),mx.z); if(t0<t1&&t0<.995){ if(vP.x<hi.x+.02&&vP.y>.05){ u=pj(vec3(lo.x+.1,vP.y,${(this.wb?this.wb.z+.95:0).toFixed(3)}+(vP.x-${Be.toFixed(2)})*.7)); sh=.62; } else { u=pj(vec3(10.9+(vP.x-8.8)*.45,.72,5.3+(vP.z-5.2)*.5)); sh=.9; } } } ${g?"{ float a=n(vP.xz*vec2(5.,3.)+vec2(0.,uTime*.5))-.5, b=n(vP.xz*vec2(9.,6.)-vec2(uTime*.4,uTime*.3))-.5; u+=vec2(a*.5+b*.5,a+b*.6)*vec2(.0022,.0058); }":""} vec3 y=min(texture2D(map,clamp(u,vec2(.002,.006),vec2(.998,.996))).rgb,.96); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W)*sh,1.); }`}),u=this.pm0=f(!1),d=f(!0),p=new Set([...this.tr15||[],this.br,this.ch,this.hm,this.arrM,this.fl&&this.fl.mesh,this.fire.smoke,this.wbR,...(this.trebs||[]).map(g=>g.G),...this.doors||[]].filter(Boolean));this.S.children.forEach(g=>{if(!(p.has(g)||g.cloth||g.isPoints||g.isLight||g.isLineSegments)&&!(g.material&&g.material.uniforms&&g.material.uniforms.uShadow)){if(g.isMesh&&g.material&&g.material.isShaderMaterial||!this.o.siege&&g!==this.terM&&g.renderOrder!==1){g.visible=!1;return}g.traverse(A=>{A.isMesh&&(A._m=A.material,A.material=A.renderOrder===1&&A.material.transparent?d:u,A.castShadow=!1,A.matrixAutoUpdate=!1,A.updateMatrix())})}});{let g=this.sun.shadow;g.mapSize.set(2048,2048),g.map&&g.map.dispose(),g.map=null}(this.doors||[]).forEach(g=>g.traverse(A=>{A.isMesh&&(A._m=A.material,A.material=u)})),this.gp.uniforms.uPl.value=1,this.o.siege||this.fire.clear();{let g=this.fire.smoke.material;g.fragmentShader=g.fragmentShader.replace("vec4(c,","vec4(c*c*1.3,"),g.needsUpdate=!0,this.arrM.material.color.set("#6b6152"),this.wbR&&this.wbR.traverse(A=>{A.isMesh&&A.material.color&&(A.material=A.material.clone(),A.material.color.set("#787164"),A.material.envMapIntensity=.4)})}this.env.uTint.value.set(.52,.42,.31),this.o.siege?this.env.uSh.value.set(1.05,0,.16):this.env.uSh.value.set(1.04,0,.68),this.o.siege||this.trees15(),this.sun.intensity=5.2,this.sun.color.set("#ffd9a0"),this.S.environmentIntensity=.95,this.S.children.forEach(g=>{g.isHemisphereLight&&(g.intensity=2.3)}),this.az=this.az0,this.resize()}stop(t){this.stopU=Math.max(this.stopU||0,(this.rl??performance.now())+t)}shake(t,e){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;let i=Math.min(11,t/.016),n=this.rl??performance.now(),s=this.sk,o=s&&n<s.t0+s.ms?s.px*(1-(n-s.t0)/s.ms):0;i<o||(this.sk={px:i,ms:Math.max(120,e),t0:n})}punch(t,e,i,n,s,o){this.pn={x:t,z:e,k:i-1,t0:this.rl??performance.now(),a:n,b:s,c:o}}lens(t){let e=this.rl||0,i=0,n=0,s=0;if(this.pn){let g=this.pn,A=e-g.t0;i=A<g.a?st(0,g.a,A):A<g.a+g.b?1:1-st(0,g.c,A-g.a-g.b),A>g.a+g.b+g.c&&(this.pn=null)}if(this.sk){let g=this.sk,A=e-g.t0;if(A>g.ms||A<0)this.sk=null;else{let m=Math.pow(1-A/g.ms,1.6)*g.px*this.hh/1080*1.25;n=(Math.sin(A*.115)*.7+Math.sin(A*.071+2)*.5)*m*.6,s=Math.cos(A*.098)*m}}t=0;let o=this.cam,a=Math.max(1,this.zoom*(this.zv||1)*(this.pn?1+this.pn.k*i:1));o.clearViewOffset();let l=new N(this.pn?ut(this.tgt.x,this.pn.x,i*.8):this.tgt.x,0,this.pn?ut(this.tgt.z,this.pn.z,i*.8):this.tgt.z).project(o),c=1-1/a,h=this.freeX&&this.pl&&this.w/this.hh<this.pl.A?this.pl.A/(this.w/this.hh)-1/a:c,f=ee(l.x,-h,h)+t*.02,u=ee(l.y,-c,c)+t*.02,d=this.w,p=this.hh;o.setViewOffset(d*a,p*a,(d*a-d)/2+f*d*a/2,(p*a-p)/2-u*p*a/2,d,p),(n||s)&&(o.view.offsetX+=n,o.view.offsetY+=s,o.updateProjectionMatrix()),this.uPx.value=p*this.R.getPixelRatio()/(2*Math.tan(o.fov*Math.PI/360))*a}at15(t,e){let[i,n]=_e(t,e);return[i,this.ground0(i,n)+.12,n]}oil(t,e={}){if(this.o.crew&&!e.c)return this.vOil(e.x||7.15);let i=e.x||7.15,n=new K(e.c||"#1b120a");for(let a=0;a<150;a++){let l=oe+(a%3-1)*.42+(Math.random()-.5)*.16;this.emit({x:7.74-Math.random()*.08,y:1.92+Math.random()*.06,z:l,vx:-.42-Math.random()*.55,vy:-.25-Math.random()*.4,vz:(Math.random()-.5)*.14,g:5.2,c:a%7===0?new K("#6a4a22"):n,s:.045+Math.random()*.055,gs:-.01,a:1.9,t0:this.now+Math.random()*620,T:760})}this.cloud(7.62,1.75,oe,10,{k:.55,w:.2,h:.2,d:1.1,sp:.4,T:1300,up:.7,a:.4,col:["#d9d6cc","#f1eee6"]});let s=this.now,o=!1;this.tweens.push(a=>{let l=a-s;if(!o&&l>820){o=!0,Oi("splash",.6),this.shake(.05,260),[[0,-.42,1,.62],[-.3,.05,1.3,.8],[.1,.48,.95,.58],[-.62,-.34,.85,.48],[-.55,.5,.8,.46],[-.12,-.12,.9,.7]].forEach(([c,h,f,u],d)=>this.tf.push({x:i+c,y:this.ground0(i+c,oe+h)+.02,z:oe+h,w:f,h:u,row:1,sd:d*3.1+Math.random(),t0:a+d*70,T:4200-d*260,in:240}));for(let c=0;c<34;c++)this.emit({x:i+(Math.random()-.5)*1.1,y:.12,z:oe+(Math.random()-.5)*1.1,vx:(Math.random()-.5)*1.2,vy:.7+Math.random()*1.6,vz:(Math.random()-.5)*1,g:3.4,c:new K(["#ffb347","#ff7a1f"][c%2]),s:.03,gs:-.01,a:1,t0:a,T:700})}return o&&l<4600&&Math.random()<.5&&this.cloud(i+(Math.random()-.5)*.8,.45,oe+(Math.random()-.5)*.7,1,{k:.85,w:.2,h:.2,d:.2,sp:.25,T:2200,up:.95,a:.62,col:["#15110e","#2c2621"]}),l<4600})}arrowsTo(t,e,i,n){let s=this.units[t.id];if(!s)return n();s.mode="shoot",s.fT=this.now;let o=s.men.filter(l=>l.alive),a=this.now+150;for(let l=0;l<34;l++){let c=this.manPos(s,o[l%o.length]),h=e[l%e.length];this.arr.push({hot:l%4===0,x0:c[0],y0:c[1]+.3,z0:c[2],x1:h[0]+(Math.random()-.5)*.25,y1:h[1]+(Math.random()-.5)*.5,z1:h[2]+(Math.random()-.5)*.25,h:.9+Math.random()*.5,t0:a+Math.random()*180,T:i+120,stuck:0})}setTimeout(()=>{this.dis||n()},150+i+260),setTimeout(()=>{s.mode==="shoot"&&(s.mode="idle")},500+i)}climb(t,e,i){let n=this.units[t.id];if(!n)return i();let[s,o]=_e(...e),a=n.x,l=n.z,c=this.now;n.walking=!0,n.mode="walk";let h=this.manPos.bind(this);n.lift=0,this.tweens.push(f=>{let u=ee((f-c)/1900,0,1);return u<.55?(n.x=ut(a,Be-.35,u/.55),n.lift=st(.05,.5,u)*Mi):(n.x=ut(Be-.35,s,(u-.55)/.45),n.z=ut(l,o,(u-.55)/.45),n.lift=0),u>=1&&(n.lift=0,n.walking=!1,n.mode="idle",i()),u<1})}objFlags(){this.o.objs&&(this.of=this.o.objs.map(([t,e,i])=>{let[n,s]=_e(...t.split(",").map(Number));return{k:t,mk:a=>{let l=this.flagMesh(a,i,1.35);return l.position.set(n+.3,this.ground0(n+.3,s-.3),s-.3),this.S.add(l),l},f:null,h:-1}}))}setObjs(t){this.of||this.objFlags(),(this.of||[]).forEach((e,i)=>{e.h!==t[i]&&(e.h=t[i],e.f&&this.S.remove(e.f),e.f=e.mk(t[i]==="L"?this.o.color(this.o.aO??1):t[i]==="R"?this.o.color(this.o.dO):"#8f8468"),this.now&&t[i]==="L"&&this.puff(e.f.position.x,e.f.position.z,10,"#d9c79a",1.2))})}haze(){if(this.pl){this.S.fog.near=60,this.S.fog.far=120,this.env.uFr.value.set(22,46);return}let t=this.d0/(this.zoom*(this.zv||1));this.S.fog.near=t+1.5,this.S.fog.far=t+19,this.env.uFr.value.set(this.S.fog.near,this.S.fog.far+3)}step(t){let e=this.rl?t-this.rl:0;this.rl&&this.stopU>this.rl&&(this.lost=(this.lost||0)+Math.min(e,this.stopU-this.rl)),this.rl=t;let i=t-(this.lost||0);for(let n of this.dead)if(n.f){let s=ee((i-n.t0)/n.f.T,0,1);if(i>n.t0){let o=1-(1-s)*(1-s);n.x=n.f.x+n.f.dx*o,n.z=n.f.z+n.f.dz*o,n.y=Math.max(n.f.y+n.f.h*4*s*(1-s),s>=1?this.ground0(n.x,n.z):-9)}}super.step(i),this.after15(i),this.vTick(),this.fl14&&this.fl14.forEach((n,s)=>n.intensity=1.5+Math.sin(t*.011+s*2)*.35+Math.sin(t*.027+s)*.25)}openNow(t){this.setBr(1),this.rehex(),t&&this.doors&&(this.doors.forEach(e=>{e.rotation.y=-e.s,e.rotation.z=-1.42,e.position.y=.05,e.traverse(i=>{i._m&&(i.material=i._m)})}),this.pl&&!this.dk&&(this.dk=new kt(new Ie(1.36,1.2),new ui({color:"#0b0a08"})),this.dk.rotation.y=-Math.PI/2,this.dk.position.set(Be+.1,.6,oe),this.S.add(this.dk)))}gateBreak(){if(super.gateBreak(),!!this.doors){this.o.crew&&this.vGate(),this.stop(150),this.shake(10*.016,520),Oi("gate"),this.splinter(8,.6,oe,70),this.burst(7.55,oe,34,"#84694d",1.35),this.doors.forEach(t=>t.traverse(e=>{e._m&&(e.material=e._m)})),this.pl&&!this.dk&&(this.dk=new kt(new Ie(1.36,1.2),new ui({color:"#0b0a08"})),this.dk.rotation.y=-Math.PI/2,this.dk.position.set(Be+.1,.6,oe),this.S.add(this.dk));for(let t=0;t<26;t++)this.emit({x:7.75,y:.2+Math.random()*.6,z:3+(Math.random()-.5)*1.2,vx:-.4-Math.random()*1.8,vy:.8+Math.random()*1.8,vz:(Math.random()-.5)*1.6,g:5,c:new K(Math.random()<.5?"#6b4a34":"#3a2a20"),s:.05+Math.random()*.06,gs:0,a:1,t0:this.now,T:700+Math.random()*500})}}dispose(){super.dispose(),this.C&&this.C.dispose&&this.C.dispose(),this.envT&&this.envT.dispose();for(let t in No)No[t].dispose()}},px={move:[jt("#5a6f86",.05),jt("#3d5166",.34)],deploy:[jt("#5a6f86",.1),jt("#3d5166",.42)]};Ir.HL={_:[jt("#000",0),jt("#efe6c8",0)],move:[jt("#e6e2b4",.012),jt("#f6f0d0",.085)],path:[jt("#e2c266",.34),jt("#ffe9a8",.95)],attack:[jt("#b0392c",.26),jt("#ff6a50",.95)],current:[jt("#ffd873",.18),jt("#ffe08a",.95)],flank:[jt("#d9a83a",.4),jt("#ffd873",1)],rear:[jt("#b0392c",.48),jt("#ff7a5e",1)],facing:[jt("#e2bd5e",.34),jt("#ffe9a8",1)],threat:[jt("#a8382c",.2),jt("#b8483a",.22)],hill:[jt("#c6a559",.06),jt("#ffe19a",.55)],deploy:[jt("#e6e2b4",.07),jt("#f6f0d0",.16)]};Ir.prototype.HLS=px;window.BoardHQ=Ir;Object.assign(Ir.prototype,Dd,Nd(Si),zd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
