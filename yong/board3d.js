(()=>{var uf=0,eh=1,ff=2;var nn=1,df=2,mr=3,rs=0,di=1,Se=2,sn=0,os=1,wo=2,ih=3,nh=4,wn=5;var kn=100,pf=101,Af=102,mf=103,gf=104,vf=200,as=201,xf=202,Mf=203,_o=204,_n=205,wf=206,_f=207,sl=208,yf=209,Sf=210,bf=211,Ef=212,Tf=213,Cf=214,ya=0,Sa=1,ba=2,Zs=3,Ea=4,Ta=5,js=6,Ca=7,rl=0,Bf=1,Rf=2,Bi=0,sh=1,rh=2,oh=3,ah=4,lh=5,ch=6,hh=7;var uh=300,zn=301,ls=302,yo=303,So=304,pn=1e3,fn=1001,$s=1002,Ge=1003,ol=1004;var fh=1005;var Xe=1006,If=1007;var Ji=1008;var Ri=1009,dh=1010,ph=1011,gr=1012,al=1013,rn=1014,Si=1015,We=1016,ll=1017,cl=1018,Cs=1020,Ah=35902,mh=35899,gh=1021,vh=1022,ni=1023,An=1026,yn=1027,hl=1028,ul=1029,cs=1030,fl=1031;var dl=1033,bo=33776,Eo=33777,To=33778,Co=33779,pl=35840,Al=35841,ml=35842,gl=35843,vl=36196,xl=37492,Ml=37496,wl=37488,_l=37489,Bo=37490,yl=37491,Sl=37808,bl=37809,El=37810,Tl=37811,Cl=37812,Bl=37813,Rl=37814,Il=37815,Pl=37816,Dl=37817,Ll=37818,Ul=37819,Nl=37820,Fl=37821,Ol=36492,Hl=36494,kl=36495,zl=36283,Gl=36284,Ro=36285,Ql=36286;var Vr=2300,Ba=2301,wa=2302,Qc=2303,Vc=2400,Jc=2401,Wc=2402;var Pf=3200;var Io=0,Df=1,Oi="",ke="srgb",Jr="srgb-linear",Wr="linear",Ce="srgb";var _a=7680,xh=7681;var Mh=517;var Lf=519,Uf=512,Nf=513,Ff=514,wh=515,Of=516,Hf=517,_h=518,yh=519,kf=35044,on=35048;var Sh="300 es",Qi=2e3,tr=2001;function lp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cp.Float16Array=Float16Array);function hp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function er(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function zf(){let r=er("canvas");return r.style.display="block",r}var _u={},ir=null;function bh(...r){let t="THREE."+r.shift();ir?ir("log",t,...r):console.log(t,...r)}function Gf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Vt(...r){r=Gf(r);let t="THREE."+r.shift();if(ir)ir("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Yt(...r){r=Gf(r);let t="THREE."+r.shift();if(ir)ir("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function dn(...r){let t=r.join(" ");t in _u||(_u[t]=!0,Vt(...r))}function Qf(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Vf={[ya]:ya,[ba]:js,[Ea]:Ea,[Zs]:Ta,[Sa]:Sa,[js]:ba,[Ca]:Ca,[Ta]:Zs},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yu=1234567,kr=Math.PI/180,nr=180/Math.PI;function Bs(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mi[r&255]+mi[r>>8&255]+mi[r>>16&255]+mi[r>>24&255]+"-"+mi[t&255]+mi[t>>8&255]+"-"+mi[t>>16&15|64]+mi[t>>24&255]+"-"+mi[e&63|128]+mi[e>>8&255]+"-"+mi[e>>16&255]+mi[e>>24&255]+mi[i&255]+mi[i>>8&255]+mi[i>>16&255]+mi[i>>24&255]).toLowerCase()}function ue(r,t,e){return Math.max(t,Math.min(e,r))}function Eh(r,t){return(r%t+t)%t}function up(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function fp(r,t,e){return r!==t?(e-r)/(t-r):0}function zr(r,t,e){return(1-e)*r+e*t}function dp(r,t,e,i){return zr(r,t,1-Math.exp(-e*i))}function pp(r,t=1){return t-Math.abs(Eh(r,t*2)-t)}function Ap(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function mp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function gp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function vp(r,t){return r+Math.random()*(t-r)}function xp(r){return r*(.5-Math.random())}function Mp(r){r!==void 0&&(yu=r);let t=yu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wp(r){return r*kr}function _p(r){return r*nr}function yp(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Sp(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Po(r){return Math.pow(2,Math.floor(Math.log2(r)))}function bp(r,t,e,i,n){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),f=s((t-i)/2),u=o((t-i)/2),d=s((i-t)/2),p=o((i-t)/2);switch(n){case"XYX":r.set(a*h,l*f,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*f,a*c);break;case"ZXZ":r.set(l*f,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*p,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*p,a*c);break;case"ZYZ":r.set(l*p,l*d,a*h,a*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Th(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Wf(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Rs={DEG2RAD:kr,RAD2DEG:nr,generateUUID:Bs,clamp:ue,euclideanModulo:Eh,mapLinear:up,inverseLerp:fp,lerp:zr,damp:dp,pingpong:pp,smoothstep:Ap,smootherstep:mp,randInt:gp,randFloat:vp,randFloatSpread:xp,seededRandom:Mp,degToRad:wp,radToDeg:_p,isPowerOfTwo:yp,ceilPowerOfTwo:Sp,floorPowerOfTwo:Po,setQuaternionFromProperEuler:bp,normalize:Wf,denormalize:Jf},Dh=class Dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dh.prototype.isVector2=!0;var rt=Dh,$e=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=s[o+0],d=s[o+1],p=s[o+2],g=s[o+3];if(f!==g||l!==u||c!==d||h!==p){let A=l*u+c*d+h*p+f*g;A<0&&(u=-u,d=-d,p=-p,g=-g,A=-A);let m=1-a;if(A<.9995){let S=Math.acos(A),_=Math.sin(S);m=Math.sin(m*S)/_,a=Math.sin(a*S)/_,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+g*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+g*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=s[o],u=s[o+1],d=s[o+2],p=s[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),f=a(s/2),u=l(i/2),d=l(n/2),p=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-n)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-n)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lh=class Lh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-s*n),f=2*(s*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=n+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lh.prototype.isVector3=!0;var O=Lh,mc=new O,Su=new $e,Uh=class Uh{constructor(t,e,i,n,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],g=n[0],A=n[3],m=n[6],S=n[1],_=n[4],w=n[7],b=n[2],x=n[5],v=n[8];return s[0]=o*g+a*S+l*b,s[3]=o*A+a*_+l*x,s[6]=o*m+a*w+l*v,s[1]=c*g+h*S+f*b,s[4]=c*A+h*_+f*x,s[7]=c*m+h*w+f*v,s[2]=u*g+d*S+p*b,s[5]=u*A+d*_+p*x,s[8]=u*m+d*w+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*s,d=c*s-o*l,p=e*f+i*u+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=f*g,t[1]=(n*c-h*i)*g,t[2]=(a*i-n*o)*g,t[3]=u*g,t[4]=(h*e-n*l)*g,t[5]=(n*s-a*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(t,e)),this}rotate(t){return dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uh.prototype.isMatrix3=!0;var se=Uh,gc=new se,bu=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){let r={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ce&&(n.r=Un(n.r),n.g=Un(n.g),n.b=Un(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(n.r=qs(n.r),n.g=qs(n.g),n.b=qs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Oi?Wr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Jr]:{primaries:t,whitePoint:i,transfer:Wr,toXYZ:bu,fromXYZ:Eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:bu,fromXYZ:Eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),r}var we=Ep();function Un(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Us,Ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Us===void 0&&(Us=er("canvas")),Us.width=t.width,Us.height=t.height;let n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Un(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Un(e[i]/255)*255):e[i]=Un(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tp=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(vc(n[o].image)):s.push(vc(n[o]))}else s=vc(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function vc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ra.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Cp=0,xc=new O,ci=class r extends mn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=fn,n=fn,s=Xe,o=Ji,a=ni,l=Ri,c=r.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Bs(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pn:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case $s:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pn:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case $s:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=uh;ci.DEFAULT_ANISOTROPY=1;var Nh=class Nh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],g=l[2],A=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-A)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+A)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,w=(d+1)/2,b=(m+1)/2,x=(h+u)/4,v=(f+g)/4,M=(p+A)/4;return _>w&&_>b?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=x/i,s=v/i):w>b?w<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(w),i=x/n,s=M/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=v/s,n=M/s),this.set(i,n,s,e),this}let S=Math.sqrt((A-p)*(A-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(A-p)/S,this.y=(f-g)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nh.prototype.isVector4=!0;var me=Nh,Ia=class extends mn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new ci({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Ia{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Kr=class extends ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var nl=class nl{constructor(t,e,i,n,s,o,a,l,c,h,f,u,d,p,g,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,h,f,u,d,p,g,A)}set(t,e,i,n,s,o,a,l,c,h,f,u,d,p,g,A){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=g,m[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ns.setFromMatrixColumn(t,0).length(),s=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u+g*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u-g*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,g=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-g*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bp,t,Rp)}lookAt(t,e,i){let n=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Yn.crossVectors(i,Pi),Yn.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Yn.crossVectors(i,Pi)),Yn.normalize(),Qo.crossVectors(Pi,Yn),n[0]=Yn.x,n[4]=Qo.x,n[8]=Pi.x,n[1]=Yn.y,n[5]=Qo.y,n[9]=Pi.y,n[2]=Yn.z,n[6]=Qo.z,n[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],g=i[6],A=i[10],m=i[14],S=i[3],_=i[7],w=i[11],b=i[15],x=n[0],v=n[4],M=n[8],E=n[12],y=n[1],T=n[5],B=n[9],C=n[13],R=n[2],D=n[6],L=n[10],U=n[14],z=n[3],k=n[7],V=n[11],et=n[15];return s[0]=o*x+a*y+l*R+c*z,s[4]=o*v+a*T+l*D+c*k,s[8]=o*M+a*B+l*L+c*V,s[12]=o*E+a*C+l*U+c*et,s[1]=h*x+f*y+u*R+d*z,s[5]=h*v+f*T+u*D+d*k,s[9]=h*M+f*B+u*L+d*V,s[13]=h*E+f*C+u*U+d*et,s[2]=p*x+g*y+A*R+m*z,s[6]=p*v+g*T+A*D+m*k,s[10]=p*M+g*B+A*L+m*V,s[14]=p*E+g*C+A*U+m*et,s[3]=S*x+_*y+w*R+b*z,s[7]=S*v+_*T+w*D+b*k,s[11]=S*M+_*B+w*L+b*V,s[15]=S*E+_*C+w*U+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],g=t[7],A=t[11],m=t[15],S=l*d-c*u,_=a*d-c*f,w=a*u-l*f,b=o*d-c*h,x=o*u-l*h,v=o*f-a*h;return e*(g*S-A*_+m*w)-i*(p*S-A*b+m*x)+n*(p*_-g*b+m*v)-s*(p*w-g*x+A*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(s*h-a*l)+n*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],g=t[13],A=t[14],m=t[15],S=e*a-i*o,_=e*l-n*o,w=e*c-s*o,b=i*l-n*a,x=i*c-s*a,v=n*c-s*l,M=h*g-f*p,E=h*A-u*p,y=h*m-d*p,T=f*A-u*g,B=f*m-d*g,C=u*m-d*A,R=S*C-_*B+w*T+b*y-x*E+v*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/R;return t[0]=(a*C-l*B+c*T)*D,t[1]=(n*B-i*C-s*T)*D,t[2]=(g*v-A*x+m*b)*D,t[3]=(u*x-f*v-d*b)*D,t[4]=(l*y-o*C-c*E)*D,t[5]=(e*C-n*y+s*E)*D,t[6]=(A*w-p*v-m*_)*D,t[7]=(h*v-u*w+d*_)*D,t[8]=(o*B-a*y+c*M)*D,t[9]=(i*y-e*B-s*M)*D,t[10]=(p*x-g*w+m*S)*D,t[11]=(f*w-h*x-d*S)*D,t[12]=(a*E-o*T-l*M)*D,t[13]=(e*T-i*E+n*M)*D,t[14]=(g*_-p*b-A*S)*D,t[15]=(h*b-f*_+u*S)*D,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,f=a+a,u=s*c,d=s*h,p=s*f,g=o*h,A=o*f,m=a*f,S=l*c,_=l*h,w=l*f,b=i.x,x=i.y,v=i.z;return n[0]=(1-(g+m))*b,n[1]=(d+w)*b,n[2]=(p-_)*b,n[3]=0,n[4]=(d-w)*x,n[5]=(1-(u+m))*x,n[6]=(A+S)*x,n[7]=0,n[8]=(p+_)*v,n[9]=(A-S)*v,n[10]=(1-(u+g))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=Ns.set(n[0],n[1],n[2]).length(),a=Ns.set(n[4],n[5],n[6]).length(),l=Ns.set(n[8],n[9],n[10]).length();s<0&&(o=-o),Yi.copy(this);let c=1/o,h=1/a,f=1/l;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=h,Yi.elements[5]*=h,Yi.elements[6]*=h,Yi.elements[8]*=f,Yi.elements[9]*=f,Yi.elements[10]*=f,e.setFromRotationMatrix(Yi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,s,o,a=Qi,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===Qi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===tr)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=Qi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===Qi)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===tr)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};nl.prototype.isMatrix4=!0;var jt=nl,Ns=new O,Yi=new jt,Bp=new O(0,0,0),Rp=new O(1,1,1),Yn=new O,Qo=new O,Pi=new O,Tu=new jt,Cu=new $e,ui=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ip=0,Bu=new O,Fs=new $e,Bn=new jt,Vo=new O,Pr=new O,Pp=new O,Dp=new $e,Ru=new O(1,0,0),Iu=new O(0,1,0),Pu=new O(0,0,1),Du={type:"added"},Lp={type:"removed"},Os={type:"childadded",child:null},Mc={type:"childremoved",child:null},wc=!0,_c=!0,vi=class r extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new O,e=new ui,i=new $e,n=new O(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new se}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=wc,this.matrixWorldAutoUpdate=_c,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(Ru,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Pu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ru,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Vo.copy(t):Vo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Pr,Vo,this.up):Bn.lookAt(Vo,Pr,this.up),this.quaternion.setFromRotationMatrix(Bn),n&&(Bn.extractRotation(n.matrixWorld),Fs.setFromRotationMatrix(Bn),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Du),Os.child=t,this.dispatchEvent(Os),Os.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lp),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Du),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c=t}};vi.DEFAULT_UP=new O(0,1,0);var Re=class extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let A=e.getJointPose(g,i),m=this._getHandJoint(c,g);A!==null&&(m.matrix.fromArray(A.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=A.radius),m.visible=A!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},ms={h:0,s:0,l:0};function yc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var q=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=we.workingColorSpace){if(t=Eh(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=yc(o,s,t+1/3),this.g=yc(o,s,t),this.b=yc(o,s,t-1/3)}return we.colorSpaceToWorking(this,n),this}setStyle(t,e=ke){function i(s){s!==void 0&&parseFloat(s)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=Kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return we.workingToColorSpace(gi.copy(this),t),Math.round(ue(gi.r*255,0,255))*65536+Math.round(ue(gi.g*255,0,255))*256+Math.round(ue(gi.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(gi.copy(this),e);let i=gi.r,n=gi.g,s=gi.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(n-s)/f+(n<s?6:0);break;case n:l=(s-i)/f+2;break;case s:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(gi.copy(this),e),t.r=gi.r,t.g=gi.g,t.b=gi.b,t}getStyle(t=ke){we.workingToColorSpace(gi.copy(this),t);let e=gi.r,i=gi.g,n=gi.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(ms),qi.s===0&&(qi.h=ms.h),ms.s===0&&(ms.h=qi.h);let i=zr(qi.h,ms.h,e),n=zr(qi.s,ms.s,e),s=zr(qi.l,ms.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new q;q.NAMES=Kf;var Yr=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new q(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nn=class extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zi=new O,Rn=new O,Sc=new O,In=new O,Hs=new O,ks=new O,Lu=new O,bc=new O,Ec=new O,Tc=new O,Cc=new me,Bc=new me,Rc=new me,qr=class r{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Zi.subVectors(t,e),n.cross(Zi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Zi.subVectors(n,e),Rn.subVectors(i,e),Sc.subVectors(t,e);let o=Zi.dot(Zi),a=Zi.dot(Rn),l=Zi.dot(Sc),c=Rn.dot(Rn),h=Rn.dot(Sc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(o,In.y),l.addScaledVector(a,In.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return Cc.setScalar(0),Bc.setScalar(0),Rc.setScalar(0),Cc.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,i),Rc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Cc,s.x),o.addScaledVector(Bc,s.y),o.addScaledVector(Rc,s.z),o}static isFrontFacing(t,e,i,n){return Zi.subVectors(i,e),Rn.subVectors(t,e),Zi.cross(Rn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zi.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),Zi.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;Hs.subVectors(n,i),ks.subVectors(s,i),bc.subVectors(t,i);let l=Hs.dot(bc),c=ks.dot(bc);if(l<=0&&c<=0)return e.copy(i);Ec.subVectors(t,n);let h=Hs.dot(Ec),f=ks.dot(Ec);if(h>=0&&f<=h)return e.copy(n);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Hs,o);Tc.subVectors(t,s);let d=Hs.dot(Tc),p=ks.dot(Tc);if(p>=0&&d<=p)return e.copy(s);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(ks,a);let A=h*p-d*f;if(A<=0&&f-h>=0&&d-p>=0)return Lu.subVectors(s,n),a=(f-h)/(f-h+(d-p)),e.copy(n).addScaledVector(Lu,a);let m=1/(A+g+u);return o=g*m,a=u*m,e.copy(i).addScaledVector(Hs,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ji):ji.fromBufferAttribute(s,o),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Dr),Wo.subVectors(this.max,Dr),zs.subVectors(t.a,Dr),Gs.subVectors(t.b,Dr),Qs.subVectors(t.c,Dr),!Ic(Np,zs,Gs,Qs,Wo)))return!1;qn.subVectors(Gs,zs),Zn.subVectors(Qs,Gs),gs.subVectors(zs,Qs);let e=[0,-qn.z,qn.y,0,-Zn.z,Zn.y,0,-gs.z,gs.y,qn.z,0,-qn.x,Zn.z,0,-Zn.x,gs.z,0,-gs.x,-qn.y,qn.x,0,-Zn.y,Zn.x,0,-gs.y,gs.x,0];return Ic(e,zs,Gs,Qs,Wo)?(Ko.crossVectors(qn,Zn),e=[Ko.x,Ko.y,Ko.z],Ic(e,zs,Gs,Qs,Wo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new O,new O,new O,new O,new O,new O,new O,new O],ji=new O,Jo=new gn,zs=new O,Gs=new O,Qs=new O,qn=new O,Zn=new O,gs=new O,Dr=new O,Wo=new O,Ko=new O,vs=new O,Np=[1,0,0,0,1,0,0,0,1];function Ic(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){vs.fromArray(r,s);let a=n.x*Math.abs(vs.x)+n.y*Math.abs(vs.y)+n.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=i.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var je=new O,Xo=new rt,Fp=0,ge=class extends mn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kf,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wf(t,this.array)}};var Zr=class extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var jr=class extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var It=class extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Op=new gn,Lr=new O,Pc=new O,vn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Op.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Lr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Pc)),this.expandByPoint(Lr.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hp=0,Gi=new jt,Dc=new vi,Vs=new O,Di=new gn,Ur=new gn,hn=new O,Yo=new O,qo=new O,ce=class r extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lp(t)?jr:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new se().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,i){return Gi.makeTranslation(t,e,i),this.applyMatrix4(Gi),this}scale(t,e,i){return Gi.makeScale(t,e,i),this.applyMatrix4(Gi),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Di.setFromBufferAttribute(s),this.morphTargetsRelative?(Yo.addVectors(this.boundingBox.min,Di.min),qo.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(Yo),this.boundingBox.expandByPoint(qo)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Yo.addVectors(Di.min,Ur.min),qo.addVectors(Di.max,Ur.max),Di.expandByPoint(Yo),Di.expandByPoint(qo)):(Di.expandByPoint(Ur.min),Di.expandByPoint(Ur.max))}Di.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)hn.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(hn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hn.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(t,c),hn.add(Vs)),n=Math.max(n,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new O,l[E]=new O;let h=new O,f=new O,u=new O,d=new rt,p=new rt,g=new rt,A=new O,m=new O;function S(E,y,T){c[E]=c[y]=c[T]=1,h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,y),u.fromBufferAttribute(i,T),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,y),g.fromBufferAttribute(s,T),f.sub(h),u.sub(h),p.sub(d),g.sub(d);let B=1/(p.x*g.y-g.x*p.y);isFinite(B)&&(A.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(B),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(B),a[E].add(A),a[y].add(A),a[T].add(A),l[E].add(m),l[y].add(m),l[T].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,y=_.length;E<y;++E){let T=_[E],B=T.start,C=T.count;for(let R=B,D=Math.min(t.count,B+C);R<D;R+=3)S(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let w=new O,b=new O,x=new O,v=new O;function M(E){x.fromBufferAttribute(n,E),v.copy(x);let y=a[E];w.copy(y),w.sub(x.multiplyScalar(x.dot(y))).normalize(),w.lengthSq()===0&&(Math.abs(v.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(v,w).normalize()),b.crossVectors(v,y);let B=b.dot(l[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,B)}for(let E=0,y=i.count;E<y;++E)c[E]&&M(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let n=new O,s=new O,o=new O,a=new O,l=new O,c=new O,h=new O,f=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),g=t.getX(u+1),A=t.getX(u+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,A),h.subVectors(o,s),f.subVectors(n,s),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,A),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(A,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),f.subVectors(n,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let g=0,A=l.length;g<A;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new ge(u,h,f)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new O,kp=new O,zp=new se,$i=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Lc.subVectors(i,e).cross(kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Lc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||zp.getNormalMatrix(t),n=this.coplanarPoint(Lc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gp=0,tn=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=os,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=_n,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new q().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new $i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Dn=new O,Uc=new O,Zo=new O,jo=new O,or=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Uc.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),jo.copy(this.origin).sub(Uc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Zo),a=jo.dot(this.direction),l=-jo.dot(Zo),c=jo.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=s*h,f>=0)if(u>=-p)if(u<=p){let g=1/h;f*=g,u*=g,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Uc).addScaledVector(Zo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Dn.subVectors(t.center,this.origin);let i=Dn.dot(this.direction),n=Dn.dot(Dn)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,i,n,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,g=e.y-o.y,A=e.z-o.z,m=i.x-o.x,S=i.y-o.y,_=i.z-o.z,w=Math.abs(l),b=Math.abs(c),x=Math.abs(h),v,M,E,y,T,B,C,R,D,L,U,z;if(w>=b&&w>=x?(E=l,B=f,D=p,z=m,l>=0?(v=c,M=h,y=u,T=d,C=g,R=A,L=S,U=_):(v=h,M=c,y=d,T=u,C=A,R=g,L=_,U=S)):b>=x?(E=c,B=u,D=g,z=S,c>=0?(v=h,M=l,y=d,T=f,C=A,R=p,L=_,U=m):(v=l,M=h,y=f,T=d,C=p,R=A,L=m,U=_)):(E=h,B=d,D=A,z=_,h>=0?(v=l,M=c,y=f,T=u,C=p,R=g,L=m,U=S):(v=c,M=l,y=u,T=f,C=g,R=p,L=S,U=m)),E===0)return null;let k=v/E,V=M/E,et=1/E,ot=y-k*B,Nt=T-V*B,X=C-k*D,dt=R-V*D,bt=L-k*z,Pt=U-V*z,ut=bt*dt-Pt*X,Lt=ot*Pt-Nt*bt,ye=X*Nt-dt*ot;if(n){if(ut<0||Lt<0||ye<0)return null}else if((ut<0||Lt<0||ye<0)&&(ut>0||Lt>0||ye>0))return null;let Jt=ut+Lt+ye;if(Jt===0)return null;let ae=et*(ut*B+Lt*D+ye*z);return(Jt>0?ae<0:ae>0)?null:this.at(ae/Jt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fi=class extends tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uu=new jt,xs=new or,$o=new vn,Nu=new O,ta=new O,ea=new O,ia=new O,Fu=new O,Ou=new O,Hu=new O,na=new rt,sa=new rt,ra=new rt,Nc=new me,oa=new me,ku=new O,aa=new O,Ht=class extends vi{constructor(t=new ce,e=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){oa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Nc.fromBufferAttribute(o[c],e),a?oa.addScaledVector(Nc,f):oa.addScaledVector(Nc.sub(i),f))}i.add(oa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(s),xs.copy(t.ray).recast(t.near),!($o.containsPoint(xs.origin)===!1&&(xs.intersectSphere($o,Nu)===null||xs.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Uu.copy(s).invert(),xs.copy(t.ray).applyMatrix4(Uu),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let A=u[p],m=o[A.materialIndex],S=Math.max(A.start,d.start),_=Math.min(a.count,Math.min(A.start+A.count,d.start+d.count));for(let w=S,b=_;w<b;w+=3){let x=a.getX(w),v=a.getX(w+1),M=a.getX(w+2);n=la(this,m,t,i,c,h,f,x,v,M),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=A.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let A=p,m=g;A<m;A+=3){let S=a.getX(A),_=a.getX(A+1),w=a.getX(A+2);n=la(this,o,t,i,c,h,f,S,_,w),n&&(n.faceIndex=Math.floor(A/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let A=u[p],m=o[A.materialIndex],S=Math.max(A.start,d.start),_=Math.min(l.count,Math.min(A.start+A.count,d.start+d.count));for(let w=S,b=_;w<b;w+=3){let x=w,v=w+1,M=w+2;n=la(this,m,t,i,c,h,f,x,v,M),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=A.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let A=p,m=g;A<m;A+=3){let S=A,_=A+1,w=A+2;n=la(this,o,t,i,c,h,f,S,_,w),n&&(n.faceIndex=Math.floor(A/3),e.push(n))}}}};function Qp(r,t,e,i,n,s,o,a){let l;if(t.side===di?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===rs,a),l===null)return null;aa.copy(a),aa.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:r}}function la(r,t,e,i,n,s,o,a,l,c){r.getVertexAttribute("position",a,ta),r.getVertexAttribute("position",l,ea),r.getVertexAttribute("position",c,ia);let h=Qp(r,t,e,i,ta,ea,ia,ku);if(h){let f=new O;qr.getBarycoord(ku,ta,ea,ia,f),n&&(r.getVertexAttribute("uv",a,na),r.getVertexAttribute("uv",l,sa),r.getVertexAttribute("uv",c,ra),h.uv=new rt().addScaledVector(na,f.x).addScaledVector(sa,f.y).addScaledVector(ra,f.z)),s&&(r.getVertexAttribute("uv1",a,na),r.getVertexAttribute("uv1",l,sa),r.getVertexAttribute("uv1",c,ra),h.uv1=new rt().addScaledVector(na,f.x).addScaledVector(sa,f.y).addScaledVector(ra,f.z)),o&&(r.getVertexAttribute("normal",a,Fu),r.getVertexAttribute("normal",l,Ou),r.getVertexAttribute("normal",c,Hu),h.normal=new O().addScaledVector(Fu,f.x).addScaledVector(Ou,f.y).addScaledVector(Hu,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new O,materialIndex:0};qr.getNormal(ta,ea,ia,u.normal),h.face=u,h.barycoord=f}return h}var Li=class extends ci{constructor(t=null,e=1,i=1,n,s,o,a,l,c=Ge,h=Ge,f,u){super(null,o,a,l,c,h,n,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class extends ge{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new jt,zu=new jt,ca=[],Gu=new gn,Vp=new jt,Nr=new Ht,Fr=new vn,_i=class extends Ht{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Vp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Js),Gu.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(Gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Js),Fr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(i),t.ray.intersectsSphere(Fr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Js),zu.multiplyMatrices(i,Js),Nr.matrixWorld=zu,Nr.raycast(t,ca);for(let o=0,a=ca.length;o<a;o++){let l=ca[o];l.instanceId=s,l.object=this,e.push(l)}ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(n*this.count),n,this.count,hl,Si));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new vn,Jp=new rt(.5,.5),ha=new O,ts=class{constructor(t=new $i,e=new $i,i=new $i,n=new $i,s=new $i,o=new $i){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qi,i=!1){let n=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],p=s[8],g=s[9],A=s[10],m=s[11],S=s[12],_=s[13],w=s[14],b=s[15];if(n[0].setComponents(c-o,d-h,m-p,b-S).normalize(),n[1].setComponents(c+o,d+h,m+p,b+S).normalize(),n[2].setComponents(c+a,d+f,m+g,b+_).normalize(),n[3].setComponents(c-a,d-f,m-g,b-_).normalize(),i)n[4].setComponents(l,u,A,w).normalize(),n[5].setComponents(c-l,d-u,m-A,b-w).normalize();else if(n[4].setComponents(c-l,d-u,m-A,b-w).normalize(),e===Qi)n[5].setComponents(c+l,d+u,m+A,b+w).normalize();else if(e===tr)n[5].setComponents(l,u,A,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=Jp.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ha.x=n.normal.x>0?t.max.x:t.min.x,ha.y=n.normal.y>0?t.max.y:t.min.y,ha.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qu=new jt,Da=class r{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];Qu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new ts),i[n].setFromProjectionMatrix(Qu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ts),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var ar=class extends tn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},La=new O,Ua=new O,Vu=new jt,Or=new or,ua=new vn,Fc=new O,Ju=new O,Na=class extends vi{constructor(t=new ce,e=new ar){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)La.fromBufferAttribute(e,n-1),Ua.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=La.distanceTo(Ua);t.setAttribute("lineDistance",new It(i,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(n),ua.radius+=s,t.ray.intersectsSphere(ua)===!1)return;Vu.copy(n).invert(),Or.copy(t.ray).applyMatrix4(Vu);let a=s/n.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,A=p-1;g<A;g+=c){let m=h.getX(g),S=h.getX(g+1),_=fa(this,t,Or,l,m,S,g);_&&e.push(_)}if(this.isLineLoop){let g=h.getX(p-1),A=h.getX(d),m=fa(this,t,Or,l,g,A,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,A=p-1;g<A;g+=c){let m=fa(this,t,Or,l,g,g+1,g);m&&e.push(m)}if(this.isLineLoop){let g=fa(this,t,Or,l,p-1,d,p-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function fa(r,t,e,i,n,s,o){let a=r.geometry.attributes.position;if(La.fromBufferAttribute(a,n),Ua.fromBufferAttribute(a,s),e.distanceSqToSegment(La,Ua,Fc,Ju)>i)return;Fc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Fc);if(!(c<t.near||c>t.far))return{distance:c,point:Ju.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Wu=new O,Ku=new O,$r=class extends Na{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)Wu.fromBufferAttribute(e,n),Ku.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Wu.distanceTo(Ku);t.setAttribute("lineDistance",new It(i,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fa=class extends tn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xu=new jt,Kc=new or,da=new vn,pa=new O,to=class extends vi{constructor(t=new ce,e=new Fa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(n),da.radius+=s,t.ray.intersectsSphere(da)===!1)return;Xu.copy(n).invert(),Kc.copy(t.ray).applyMatrix4(Xu);let a=s/n.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,g=d;p<g;p++){let A=c.getX(p);pa.fromBufferAttribute(f,A),Yu(pa,A,l,n,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,g=d;p<g;p++)pa.fromBufferAttribute(f,p),Yu(pa,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Yu(r,t,e,i,n,s,o){let a=Kc.distanceSqToPoint(r);if(a<e){let l=new O;Kc.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var eo=class extends ci{constructor(t=[],e=zn,i,n,s,o,a,l,c,h){super(t,e,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xn=class extends ci{constructor(t,e,i,n,s,o,a,l,c){super(t,e,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends ci{constructor(t,e,i=rn,n,s,o,a=Ge,l=Ge,c,h=An,f=1){if(h!==An&&h!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},io=class extends Fn{constructor(t,e=rn,i=zn,n,s,o=Ge,a=Ge,l,c=An){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},no=class extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gt=class r extends ce{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(f,2));function p(g,A,m,S,_,w,b,x,v,M,E){let y=w/v,T=b/M,B=w/2,C=b/2,R=x/2,D=v+1,L=M+1,U=0,z=0,k=new O;for(let V=0;V<L;V++){let et=V*T-C;for(let ot=0;ot<D;ot++){let Nt=ot*y-B;k[g]=Nt*S,k[A]=et*_,k[m]=R,c.push(k.x,k.y,k.z),k[g]=0,k[A]=0,k[m]=x>0?1:-1,h.push(k.x,k.y,k.z),f.push(ot/v),f.push(1-V/M),U+=1}}for(let V=0;V<M;V++)for(let et=0;et<v;et++){let ot=u+et+D*V,Nt=u+et+D*(V+1),X=u+(et+1)+D*(V+1),dt=u+(et+1)+D*V;l.push(ot,Nt,dt),l.push(Nt,X,dt),z+=6}a.addGroup(d,z,E),d+=z,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var so=class r extends ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new O,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(a,3)),this.setAttribute("uv",new It(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class r extends ce{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],f=[],u=[],d=[],p=0,g=[],A=i/2,m=0;S(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new It(f,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function S(){let w=new O,b=new O,x=0,v=(e-t)/i;for(let M=0;M<=s;M++){let E=[],y=M/s,T=y*(e-t)+t;for(let B=0;B<=n;B++){let C=B/n,R=C*l+a,D=Math.sin(R),L=Math.cos(R);b.x=T*D,b.y=-y*i+A,b.z=T*L,f.push(b.x,b.y,b.z),w.set(D,v,L).normalize(),u.push(w.x,w.y,w.z),d.push(C,1-y),E.push(p++)}g.push(E)}for(let M=0;M<n;M++)for(let E=0;E<s;E++){let y=g[E][M],T=g[E+1][M],B=g[E+1][M+1],C=g[E][M+1];(t>0||E!==0)&&(h.push(y,T,C),x+=3),(e>0||E!==s-1)&&(h.push(T,B,C),x+=3)}c.addGroup(m,x,0),m+=x}function _(w){let b=p,x=new rt,v=new O,M=0,E=w===!0?t:e,y=w===!0?1:-1;for(let B=1;B<=n;B++)f.push(0,A*y,0),u.push(0,y,0),d.push(.5,.5),p++;let T=p;for(let B=0;B<=n;B++){let R=B/n*l+a,D=Math.cos(R),L=Math.sin(R);v.x=E*L,v.y=A*y,v.z=E*D,f.push(v.x,v.y,v.z),u.push(0,y,0),x.x=D*.5+.5,x.y=L*.5*y+.5,d.push(x.x,x.y),p++}for(let B=0;B<n;B++){let C=b+B,R=T+B;w===!0?h.push(R,R+1,C):h.push(R+1,R,C),M+=3}c.addGroup(m,M,w===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ci=class r extends Ue{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class r extends ce{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];a(n),c(i),h(),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(s.slice(),3)),this.setAttribute("uv",new It(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let _=new O,w=new O,b=new O;for(let x=0;x<e.length;x+=3)d(e[x+0],_),d(e[x+1],w),d(e[x+2],b),l(_,w,b,S)}function l(S,_,w,b){let x=b+1,v=[];for(let M=0;M<=x;M++){v[M]=[];let E=S.clone().lerp(w,M/x),y=_.clone().lerp(w,M/x),T=x-M;for(let B=0;B<=T;B++)B===0&&M===x?v[M][B]=E:v[M][B]=E.clone().lerp(y,B/T)}for(let M=0;M<x;M++)for(let E=0;E<2*(x-M)-1;E++){let y=Math.floor(E/2);E%2===0?(u(v[M][y+1]),u(v[M+1][y]),u(v[M][y])):(u(v[M][y+1]),u(v[M+1][y+1]),u(v[M+1][y]))}}function c(S){let _=new O;for(let w=0;w<s.length;w+=3)_.x=s[w+0],_.y=s[w+1],_.z=s[w+2],_.normalize().multiplyScalar(S),s[w+0]=_.x,s[w+1]=_.y,s[w+2]=_.z}function h(){let S=new O;for(let _=0;_<s.length;_+=3){S.x=s[_+0],S.y=s[_+1],S.z=s[_+2];let w=A(S)/2/Math.PI+.5,b=m(S)/Math.PI+.5;o.push(w,1-b)}p(),f()}function f(){for(let S=0;S<o.length;S+=6){let _=o[S+0],w=o[S+2],b=o[S+4],x=Math.max(_,w,b),v=Math.min(_,w,b);x>.9&&v<.1&&(_<.2&&(o[S+0]+=1),w<.2&&(o[S+2]+=1),b<.2&&(o[S+4]+=1))}}function u(S){s.push(S.x,S.y,S.z)}function d(S,_){let w=S*3;_.x=t[w+0],_.y=t[w+1],_.z=t[w+2]}function p(){let S=new O,_=new O,w=new O,b=new O,x=new rt,v=new rt,M=new rt;for(let E=0,y=0;E<s.length;E+=9,y+=6){S.set(s[E+0],s[E+1],s[E+2]),_.set(s[E+3],s[E+4],s[E+5]),w.set(s[E+6],s[E+7],s[E+8]),x.set(o[y+0],o[y+1]),v.set(o[y+2],o[y+3]),M.set(o[y+4],o[y+5]),b.copy(S).add(_).add(w).divideScalar(3);let T=A(b);g(x,y+0,S,T),g(v,y+2,_,T),g(M,y+4,w,T)}}function g(S,_,w,b){b<0&&S.x===1&&(o[_]=S.x-1),w.x===0&&w.z===0&&(o[_]=b/2/Math.PI+.5)}function A(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);let h=i[n],u=i[n+1]-h,d=(o-h)/u;return(n+d)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),l=e||(o.isVector2?new rt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,n=[],s=[],o=[],a=new O,l=new jt;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new O)}s[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),f=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ue(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(n[d],s[d])}if(e===!0){let d=Math.acos(ue(s[0].dot(s[t]),-1,1));d/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),o[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends Ui{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ha=class extends lr{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let r=0,t=0,e=0,i=0;function n(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,n(o,a,u,d)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+i*a}}}var qu=new O,Zu=new O,Oc=new Ch,Hc=new Ch,kc=new Ch,cr=class extends Ui{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new O){let i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%s]:(Zu.subVectors(n[0],n[1]).add(n[0]),c=Zu);let f=n[a%s],u=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(qu.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=qu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),A=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),A<1e-4&&(A=g),Oc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,g,A),Hc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,g,A),kc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,g,A)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Hc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),kc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Oc.calc(l),Hc.calc(l),kc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new O().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ju(r,t,e,i,n){let s=(i-t)*.5,o=(n-e)*.5,a=r*r,l=r*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*r+e}function Wp(r,t){let e=1-r;return e*e*t}function Kp(r,t){return 2*(1-r)*r*t}function Xp(r,t){return r*r*t}function Gr(r,t,e,i){return Wp(r,t)+Kp(r,e)+Xp(r,i)}function Yp(r,t){let e=1-r;return e*e*e*t}function qp(r,t){let e=1-r;return 3*e*e*r*t}function Zp(r,t){return 3*(1-r)*r*r*t}function jp(r,t){return r*r*r*t}function Qr(r,t,e,i,n){return Yp(r,t)+qp(r,e)+Zp(r,i)+jp(r,n)}var ro=class extends Ui{constructor(t=new rt,e=new rt,i=new rt,n=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new rt){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Qr(t,n.x,s.x,o.x,a.x),Qr(t,n.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends Ui{constructor(t=new O,e=new O,i=new O,n=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new O){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Qr(t,n.x,s.x,o.x,a.x),Qr(t,n.y,s.y,o.y,a.y),Qr(t,n.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends Ui{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hr=class extends Ui{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends Ui{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Gr(t,n.x,s.x,o.x),Gr(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Ui{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Gr(t,n.x,s.x,o.x),Gr(t,n.y,s.y,o.y),Gr(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],f=n[o>n.length-3?n.length-1:o+2];return i.set(ju(a,l.x,c.x,h.x,f.x),ju(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new rt().fromArray(n))}return this}},za=Object.freeze({__proto__:null,ArcCurve:Ha,CatmullRomCurve3:cr,CubicBezierCurve:ro,CubicBezierCurve3:ka,EllipseCurve:lr,LineCurve:oo,LineCurve3:hr,QuadraticBezierCurve:ao,QuadraticBezierCurve3:lo,SplineCurve:co}),Ga=class extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new za[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new za[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},_s=class extends Ga{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new oo(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new ao(this.currentPoint.clone(),new rt(t,e),new rt(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){let a=new ro(this.currentPoint.clone(),new rt(t,e),new rt(i,n),new rt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new co(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,o,a,l),this}absellipse(t,e,i,n,s,o,a,l){let c=new lr(t,e,i,n,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ys=class extends _s{constructor(t){super(t),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new _s().fromJSON(n))}return this}};function $p(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=Xf(r,0,n,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=sA(r,t,s,e)),r.length>80*e){a=r[0],l=r[1];let h=a,f=l;for(let u=e;u<n;u+=e){let d=r[u],p=r[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ho(s,o,e,a,l,c,0),o}function Xf(r,t,e,i,n){let s;if(n===AA(r,t,e,i)>0)for(let o=t;o<e;o+=i)s=$u(o/i|0,r[o],r[o+1],s);else for(let o=e-i;o>=t;o-=i)s=$u(o/i|0,r[o],r[o+1],s);return s&&ur(s,s.next)&&(fo(s),s=s.next),s}function Ss(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(ur(e,e.next)||ze(e.prev,e,e.next)===0)){if(fo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ho(r,t,e,i,n,s,o){if(!r)return;!o&&s&&cA(r,i,n,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?eA(r,i,n,s):tA(r)){t.push(l.i,r.i,c.i),fo(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=iA(Ss(r),t),ho(r,t,e,i,n,s,2)):o===2&&nA(r,t,e,i,n,s):ho(Ss(r),t,e,i,n,s,1);break}}}function tA(r){let t=r.prev,e=r,i=r.next;if(ze(t,e,i)>=0)return!1;let n=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,s,o),f=Math.min(a,l,c),u=Math.max(n,s,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Hr(n,a,s,l,o,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function eA(r,t,e,i){let n=r.prev,s=r,o=r.next;if(ze(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,h=n.y,f=s.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),g=Math.max(a,l,c),A=Math.max(h,f,u),m=Xc(d,p,t,e,i),S=Xc(g,A,t,e,i),_=r.prevZ,w=r.nextZ;for(;_&&_.z>=m&&w&&w.z<=S;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=A&&_!==n&&_!==o&&Hr(a,h,l,f,c,u,_.x,_.y)&&ze(_.prev,_,_.next)>=0||(_=_.prevZ,w.x>=d&&w.x<=g&&w.y>=p&&w.y<=A&&w!==n&&w!==o&&Hr(a,h,l,f,c,u,w.x,w.y)&&ze(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=A&&_!==n&&_!==o&&Hr(a,h,l,f,c,u,_.x,_.y)&&ze(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;w&&w.z<=S;){if(w.x>=d&&w.x<=g&&w.y>=p&&w.y<=A&&w!==n&&w!==o&&Hr(a,h,l,f,c,u,w.x,w.y)&&ze(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function iA(r,t){let e=r;do{let i=e.prev,n=e.next.next;!ur(i,n)&&qf(i,e,e.next,n)&&uo(i,n)&&uo(n,i)&&(t.push(i.i,e.i,n.i),fo(e),fo(e.next),e=r=n),e=e.next}while(e!==r);return Ss(e)}function nA(r,t,e,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fA(o,a)){let l=Zf(o,a);o=Ss(o,o.next),l=Ss(l,l.next),ho(o,t,e,i,n,s,0),ho(l,t,e,i,n,s,0);return}a=a.next}o=o.next}while(o!==r)}function sA(r,t,e,i){let n=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:r.length,c=Xf(r,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(uA(c))}n.sort(rA);for(let s=0;s<n.length;s++)e=oA(n[s],e);return e}function rA(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function oA(r,t){let e=aA(r,t);if(!e)return t;let i=Zf(e,r);return Ss(i,i.next),Ss(e,e.next)}function aA(r,t){let e=t,i=r.x,n=r.y,s=-1/0,o;if(ur(r,e))return e;do{if(ur(r,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let f=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Yf(n<c?i:s,n,l,c,n<c?s:i,n,e.x,e.y)){let f=Math.abs(n-e.y)/(i-e.x);uo(e,r)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&lA(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function lA(r,t){return ze(r.prev,r,t.prev)<0&&ze(t.next,r,r.next)<0}function cA(r,t,e,i){let n=r;do n.z===0&&(n.z=Xc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,hA(n)}function hA(r){let t,e=1;do{let i=r,n;r=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=o}s.nextZ=null,e*=2}while(t>1);return r}function Xc(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function uA(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Yf(r,t,e,i,n,s,o,a){return(n-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(n-o)*(i-a)}function Hr(r,t,e,i,n,s,o,a){return!(r===o&&t===a)&&Yf(r,t,e,i,n,s,o,a)}function fA(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!dA(r,t)&&(uo(r,t)&&uo(t,r)&&pA(r,t)&&(ze(r.prev,r,t.prev)||ze(r,t.prev,t))||ur(r,t)&&ze(r.prev,r,r.next)>0&&ze(t.prev,t,t.next)>0)}function ze(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function ur(r,t){return r.x===t.x&&r.y===t.y}function qf(r,t,e,i){let n=ma(ze(r,t,e)),s=ma(ze(r,t,i)),o=ma(ze(e,i,r)),a=ma(ze(e,i,t));return!!(n!==s&&o!==a||n===0&&Aa(r,e,t)||s===0&&Aa(r,i,t)||o===0&&Aa(e,r,i)||a===0&&Aa(e,t,i))}function Aa(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ma(r){return r>0?1:r<0?-1:0}function dA(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&qf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function uo(r,t){return ze(r.prev,r,r.next)<0?ze(r,t,r.next)>=0&&ze(r,r.prev,t)>=0:ze(r,t,r.prev)<0||ze(r,r.next,t)<0}function pA(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function Zf(r,t){let e=Yc(r.i,r.x,r.y),i=Yc(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function $u(r,t,e,i){let n=Yc(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function fo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Yc(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function AA(r,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}var qc=class{static triangulate(t,e,i=2){return $p(t,e,i)}},ws=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];tf(t),ef(i,t);let o=t.length;e.forEach(tf);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,ef(i,e[l]);let a=qc.triangulate(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function tf(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function ef(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var fr=class r extends ce{constructor(t=new ys([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new It(n,3)),this.setAttribute("uv",new It(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,A=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:mA,_,w=!1,b,x,v,M;if(m){_=m.getSpacedPoints(h),w=!0,u=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,nt),x=new O,v=new O,M=new O}u||(A=0,d=0,p=0,g=0);let E=a.extractPoints(c),y=E.shape,T=E.holes;!ws.isClockWise(y)&&(y=y.reverse());for(let nt=0,xt=T.length;nt<xt;nt++){let mt=T[nt];ws.isClockWise(mt)&&(T[nt]=mt.reverse())}function C(nt){let mt=10000000000000001e-36,Dt=nt[0];for(let St=1;St<=nt.length;St++){let re=St%nt.length,Qt=nt[re],de=Qt.x-Dt.x,xe=Qt.y-Dt.y,Ee=de*de+xe*xe,Q=Math.max(Math.abs(Qt.x),Math.abs(Qt.y),Math.abs(Dt.x),Math.abs(Dt.y)),qe=mt*Q*Q;if(Ee<=qe){nt.splice(re,1),St--;continue}Dt=Qt}}C(y),T.forEach(C);let R=T.length,D=y;for(let nt=0;nt<R;nt++){let xt=T[nt];y=y.concat(xt)}function L(nt,xt,mt){return xt||Yt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(xt,mt)}let U=y.length;function z(nt,xt,mt){let Dt,St,re,Qt=nt.x-xt.x,de=nt.y-xt.y,xe=mt.x-nt.x,Ee=mt.y-nt.y,Q=Qt*Qt+de*de,qe=Qt*Ee-de*xe;if(Math.abs(qe)>Number.EPSILON){let pe=Math.sqrt(Q),De=Math.sqrt(xe*xe+Ee*Ee),gt=xt.x-de/pe,Qe=xt.y+Qt/pe,Kt=mt.x-Ee/De,ie=mt.y+xe/De,N=((Kt-gt)*Ee-(ie-Qe)*xe)/(Qt*Ee-de*xe);Dt=gt+Qt*N-nt.x,St=Qe+de*N-nt.y;let I=Dt*Dt+St*St;if(I<=2)return new rt(Dt,St);re=Math.sqrt(I/2)}else{let pe=!1;Qt>Number.EPSILON?xe>Number.EPSILON&&(pe=!0):Qt<-Number.EPSILON?xe<-Number.EPSILON&&(pe=!0):Math.sign(de)===Math.sign(Ee)&&(pe=!0),pe?(Dt=-de,St=Qt,re=Math.sqrt(Q)):(Dt=Qt,St=de,re=Math.sqrt(Q/2))}return new rt(Dt/re,St/re)}let k=[];for(let nt=0,xt=D.length,mt=xt-1,Dt=nt+1;nt<xt;nt++,mt++,Dt++)mt===xt&&(mt=0),Dt===xt&&(Dt=0),k[nt]=z(D[nt],D[mt],D[Dt]);let V=[],et,ot=k.concat();for(let nt=0,xt=R;nt<xt;nt++){let mt=T[nt];et=[];for(let Dt=0,St=mt.length,re=St-1,Qt=Dt+1;Dt<St;Dt++,re++,Qt++)re===St&&(re=0),Qt===St&&(Qt=0),et[Dt]=z(mt[Dt],mt[re],mt[Qt]);V.push(et),ot=ot.concat(et)}let Nt;if(A===0)Nt=ws.triangulateShape(D,T);else{let nt=[],xt=[];for(let mt=0;mt<A;mt++){let Dt=mt/A,St=d*Math.cos(Dt*Math.PI/2),re=p*Math.sin(Dt*Math.PI/2)+g;for(let Qt=0,de=D.length;Qt<de;Qt++){let xe=L(D[Qt],k[Qt],re);Lt(xe.x,xe.y,-St),Dt===0&&nt.push(xe)}for(let Qt=0,de=R;Qt<de;Qt++){let xe=T[Qt];et=V[Qt];let Ee=[];for(let Q=0,qe=xe.length;Q<qe;Q++){let pe=L(xe[Q],et[Q],re);Lt(pe.x,pe.y,-St),Dt===0&&Ee.push(pe)}Dt===0&&xt.push(Ee)}}Nt=ws.triangulateShape(nt,xt)}let X=Nt.length,dt=p+g;for(let nt=0;nt<U;nt++){let xt=u?L(y[nt],ot[nt],dt):y[nt];w?(v.copy(b.normals[0]).multiplyScalar(xt.x),x.copy(b.binormals[0]).multiplyScalar(xt.y),M.copy(_[0]).add(v).add(x),Lt(M.x,M.y,M.z)):Lt(xt.x,xt.y,0)}for(let nt=1;nt<=h;nt++)for(let xt=0;xt<U;xt++){let mt=u?L(y[xt],ot[xt],dt):y[xt];w?(v.copy(b.normals[nt]).multiplyScalar(mt.x),x.copy(b.binormals[nt]).multiplyScalar(mt.y),M.copy(_[nt]).add(v).add(x),Lt(M.x,M.y,M.z)):Lt(mt.x,mt.y,f/h*nt)}for(let nt=A-1;nt>=0;nt--){let xt=nt/A,mt=d*Math.cos(xt*Math.PI/2),Dt=p*Math.sin(xt*Math.PI/2)+g;for(let St=0,re=D.length;St<re;St++){let Qt=L(D[St],k[St],Dt);Lt(Qt.x,Qt.y,f+mt)}for(let St=0,re=T.length;St<re;St++){let Qt=T[St];et=V[St];for(let de=0,xe=Qt.length;de<xe;de++){let Ee=L(Qt[de],et[de],Dt);w?Lt(Ee.x,Ee.y+_[h-1].y,_[h-1].x+mt):Lt(Ee.x,Ee.y,f+mt)}}}bt(),Pt();function bt(){let nt=n.length/3;if(u){let xt=0,mt=U*xt;for(let Dt=0;Dt<X;Dt++){let St=Nt[Dt];ye(St[2]+mt,St[1]+mt,St[0]+mt)}xt=h+A*2,mt=U*xt;for(let Dt=0;Dt<X;Dt++){let St=Nt[Dt];ye(St[0]+mt,St[1]+mt,St[2]+mt)}}else{for(let xt=0;xt<X;xt++){let mt=Nt[xt];ye(mt[2],mt[1],mt[0])}for(let xt=0;xt<X;xt++){let mt=Nt[xt];ye(mt[0]+U*h,mt[1]+U*h,mt[2]+U*h)}}i.addGroup(nt,n.length/3-nt,0)}function Pt(){let nt=n.length/3,xt=0;ut(D,xt),xt+=D.length;for(let mt=0,Dt=T.length;mt<Dt;mt++){let St=T[mt];ut(St,xt),xt+=St.length}i.addGroup(nt,n.length/3-nt,1)}function ut(nt,xt){let mt=nt.length;for(;--mt>=0;){let Dt=mt,St=mt-1;St<0&&(St=nt.length-1);for(let re=0,Qt=h+A*2;re<Qt;re++){let de=U*re,xe=U*(re+1),Ee=xt+Dt+de,Q=xt+St+de,qe=xt+St+xe,pe=xt+Dt+xe;Jt(Ee,Q,qe,pe)}}}function Lt(nt,xt,mt){l.push(nt),l.push(xt),l.push(mt)}function ye(nt,xt,mt){ae(nt),ae(xt),ae(mt);let Dt=n.length/3,St=S.generateTopUV(i,n,Dt-3,Dt-2,Dt-1);ve(St[0]),ve(St[1]),ve(St[2])}function Jt(nt,xt,mt,Dt){ae(nt),ae(xt),ae(Dt),ae(xt),ae(mt),ae(Dt);let St=n.length/3,re=S.generateSideWallUV(i,n,St-6,St-3,St-2,St-1);ve(re[0]),ve(re[1]),ve(re[3]),ve(re[1]),ve(re[2]),ve(re[3])}function ae(nt){n.push(l[nt*3+0]),n.push(l[nt*3+1]),n.push(l[nt*3+2])}function ve(nt){s.push(nt.x),s.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return gA(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new za[n.type]().fromJSON(n)),new r(i,t.options)}},mA={generateTopUV:function(r,t,e,i,n){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new rt(s,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(r,t,e,i,n,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[n*3],d=t[n*3+1],p=t[n*3+2],g=t[s*3],A=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-f),new rt(u,1-p),new rt(g,1-m)]:[new rt(a,1-l),new rt(h,1-f),new rt(d,1-p),new rt(A,1-m)]}};function gA(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ni=class r extends Oa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Be=class r extends ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],g=[],A=[];for(let m=0;m<h;m++){let S=m*u-o;for(let _=0;_<c;_++){let w=_*f-s;p.push(w,-S,0),g.push(0,0,1),A.push(_/a),A.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let _=S+c*m,w=S+c*(m+1),b=S+1+c*(m+1),x=S+1+c*m;d.push(_,w,x),d.push(w,b,x)}this.setIndex(d),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(g,3)),this.setAttribute("uv",new It(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},po=class r extends ce{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/n,d=new O,p=new rt;for(let g=0;g<=n;g++){for(let A=0;A<=i;A++){let m=s+A/i*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let g=0;g<n;g++){let A=g*(i+1);for(let m=0;m<i;m++){let S=m+A,_=S,w=S+i+1,b=S+i+2,x=S+1;a.push(_,w,x),a.push(w,b,x)}}this.setIndex(a),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var On=class r extends ce{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new O,u=new O,d=[],p=[],g=[],A=[];for(let m=0;m<=i;m++){let S=[],_=m/i,w=o+_*a,b=t*Math.cos(w),x=Math.sqrt(t*t-b*b),v=0;m===0&&o===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let E=M/e,y=n+E*s;f.x=-x*Math.cos(y),f.y=b,f.z=x*Math.sin(y),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),A.push(E+v,1-_),S.push(c++)}h.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){let _=h[m][S+1],w=h[m][S],b=h[m+1][S],x=h[m+1][S+1];(m!==0||o>0)&&d.push(_,w,x),(m!==i-1||l<Math.PI)&&d.push(w,b,x)}this.setIndex(d),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(g,3)),this.setAttribute("uv",new It(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var es=class r extends ce{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],f=[],u=new O,d=new O,p=new O;for(let g=0;g<=i;g++){let A=o+g/i*a;for(let m=0;m<=n;m++){let S=m/n*s;d.x=(t+e*Math.cos(A))*Math.cos(S),d.y=(t+e*Math.cos(A))*Math.sin(S),d.z=e*Math.sin(A),c.push(d.x,d.y,d.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/n),f.push(g/i)}}for(let g=1;g<=i;g++)for(let A=1;A<=n;A++){let m=(n+1)*g+A-1,S=(n+1)*(g-1)+A-1,_=(n+1)*(g-1)+A,w=(n+1)*g+A;l.push(m,S,w),l.push(S,_,w)}this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var dr=class r extends ce{constructor(t=new lo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new rt,h=new O,f=[],u=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new It(f,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function g(){for(let _=0;_<e;_++)A(_);A(s===!1?e:0),S(),m()}function A(_){h=t.getPointAt(_/e,h);let w=o.normals[_],b=o.binormals[_];for(let x=0;x<=n;x++){let v=x/n*Math.PI*2,M=Math.sin(v),E=-Math.cos(v);l.x=E*w.x+M*b.x,l.y=E*w.y+M*b.y,l.z=E*w.z+M*b.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let w=1;w<=n;w++){let b=(n+1)*(_-1)+(w-1),x=(n+1)*_+(w-1),v=(n+1)*_+w,M=(n+1)*(_-1)+w;p.push(b,x,M),p.push(x,v,M)}}function S(){for(let _=0;_<=e;_++)for(let w=0;w<=n;w++)c.x=_/e,c.y=w/n,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new za[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Is(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(nf(n))n.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(nf(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function xi(r){let t={};for(let e=0;e<r.length;e++){let i=Is(r[e]);for(let n in i)t[n]=i[n]}return t}function nf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function vA(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Bh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Ps={clone:Is,merge:xi},xA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,MA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ne=class extends tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xA,this.fragmentShader=MA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=vA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new q().setHex(n.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new me().fromArray(n.value);break;case"m3":this.uniforms[i].value=new se().fromArray(n.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qa=class extends ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vi=class extends tn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ii=class extends tn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Va=class extends tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ws(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ga(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var is=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends is{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jc:s=t,a=2*e-i;break;case Wc:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:o=t,l=2*i-e;break;case Wc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),g=p*p,A=g*p,m=-u*A+2*u*g-u*p,S=(1+u)*A+(-1.5-2*u)*g+(-.5+u)*p+1,_=(-1-d)*A+(1.5+d)*g+.5*p,w=d*A-d*g;for(let b=0;b!==a;++b)s[b]=m*o[h+b]+S*o[c+b]+_*o[l+b]+w*o[f+b];return s}},Ka=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*h;return s}},Xa=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ya=class extends is{interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(n-e),g=1-p;for(let A=0;A!==a;++A)s[A]=o[c+A]*g+o[l+A]*p;return s}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let g=o[c+p],A=o[l+p],m=d*u+p*2,S=f[m],_=f[m+1],w=t*u+p*2,b=h[w],x=h[w+1],v=_A(i,e,S,b,n);s[p]=jf(v,g,_,x,A)}return s}};function jf(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function wA(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function _A(r,t,e,i,n){let s=(r-t)/(n-t);for(let o=0;o<8;o++){let a=jf(s,t,e,i,n)-r;if(Math.abs(a)<1e-10)break;let l=wA(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Fi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ga(t.settings)&&(i.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break;case Qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ga(this.settings)&&(sf(this.settings.inTangents,t),sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ga(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&hp(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===wa,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let g=e[f+p];if(g!==e[u+p]||g!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ga(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sf(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function rf(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Ba;var ns=class extends Fi{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Vr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};qa.prototype.ValueTypeName="color";var Za=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};Za.prototype.ValueTypeName="number";var ja=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)$e.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ao=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Fi{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Vr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Fi{constructor(t,e,i,n){super(t,e,i,n)}};$a.prototype.ValueTypeName="vector";var $n={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(of(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!of(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function of(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var tl=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$f=new tl,bs=class{constructor(t){this.manager=t!==void 0?t:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=new WeakMap,el=class extends bs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=$n.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=Ks.get(o);f===void 0&&(f=[],Ks.set(o,f)),f.push({onLoad:e,onError:n})}return o}let a=er("img");function l(){h(),e&&e(this);let f=Ks.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ks.delete(this),s.manager.itemEnd(t)}function c(f){h(),n&&n(f),$n.remove(`image:${t}`);let u=Ks.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Ks.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$n.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var en=class extends bs{constructor(t){super(t)}load(t,e,i,n){let s=new ci,o=new el(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},pr=class extends vi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new q(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Es=class extends pr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zc=new jt,af=new O,lf=new O,mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;af.setFromMatrixPosition(t.matrixWorld),e.position.copy(af),lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(zc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=n?n.z/s.x:1,a=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===tr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},va=new O,xa=new $e,un=new O,go=class extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(va,xa,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,xa,un.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(va,xa,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,xa,un.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},jn=new O,cf=new rt,hf=new rt,li=class extends go{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,cf,hf),e.subVectors(hf,cf)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zc=class extends mo{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0}},Mn=class extends pr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Hn=class extends go{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jc=class extends mo{constructor(){super(new Hn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yi=class extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Gc=new WeakMap,vo=class extends bs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Vt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Vt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=$n.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{Gc.has(o)===!0?(n&&n(Gc.get(o)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(c),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return $n.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){n&&n(c),Gc.set(l,c),$n.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});$n.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xs=-90,Ys=1,Ar=class extends vi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new li(Xs,Ys,t,e);n.layers=this.layers,this.add(n);let s=new li(Xs,Ys,t,e);s.layers=this.layers,this.add(s);let o=new li(Xs,Ys,t,e);o.layers=this.layers,this.add(o);let a=new li(Xs,Ys,t,e);a.layers=this.layers,this.add(a);let l=new li(Xs,Ys,t,e);l.layers=this.layers,this.add(l);let c=new li(Xs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let A=!1;t.isWebGLRenderer===!0?A=t.state.buffers.depth.getReversed():A=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},il=class extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},xo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=yA.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function yA(){this._document.hidden===!1&&this.reset()}var Rh="\\[\\]\\.:\\/",SA=new RegExp("["+Rh+"]","g"),Ih="[^"+Rh+"]",bA="[^"+Rh.replace("\\.","")+"]",EA=/((?:WC+[\/:])*)/.source.replace("WC",Ih),TA=/(WCOD+)?/.source.replace("WCOD",bA),CA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),BA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),RA=new RegExp("^"+EA+TA+CA+BA+"$"),IA=["material","materials","bones","map"],Ma=["__proto__","constructor","prototype"],$c=class{constructor(t,e,i){let n=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(SA,"")}static parseTrackName(t){let e=RA.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);IA.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ma.includes(i)||Ma.includes(e.objectIndex)||Ma.includes(n)||Ma.includes(s)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=$c;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wx=new Float32Array(1);var Fh=class Fh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};Fh.prototype.isMatrix2=!0;var th=Fh;var Ln=PA();function PA(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:o,offsetTable:a}}function DA(r){Math.abs(r)>65504&&Vt("DataUtils.toHalfFloat(): Value out of range."),r=ue(r,-65504,65504),Ln.floatView[0]=r;let t=Ln.uint32View[0],e=t>>23&511;return Ln.baseTable[e]+((t&8388607)>>Ln.shiftTable[e])}function LA(r){let t=r>>10;return Ln.uint32View[0]=Ln.mantissaTable[Ln.offsetTable[t]+(r&1023)]+Ln.exponentTable[t],Ln.floatView[0]}var Mo=class{static toHalfFloat(t){return DA(t)}static fromHalfFloat(t){return LA(t)}};function Ph(r,t,e,i){let n=UA(i);switch(e){case gh:return r*t;case hl:return r*t/n.components*n.byteLength;case ul:return r*t/n.components*n.byteLength;case cs:return r*t*2/n.components*n.byteLength;case fl:return r*t*2/n.components*n.byteLength;case vh:return r*t*3/n.components*n.byteLength;case ni:return r*t*4/n.components*n.byteLength;case dl:return r*t*4/n.components*n.byteLength;case bo:case Eo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case To:case Co:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Al:case gl:return Math.max(r,16)*Math.max(t,8)/4;case pl:case ml:return Math.max(r,8)*Math.max(t,8)/2;case vl:case xl:case wl:case _l:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Bo:case yl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ol:case Hl:case kl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case zl:case Gl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ro:case Ql:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function UA(r){switch(r){case Ri:case dh:return{byteLength:1,components:1};case gr:case ph:case We:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case rn:case al:case Si:return{byteLength:4,components:1};case Ah:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wd(){let r=null,t=!1,e=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function FA(r){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,f);else{u.sort(n);let d=0;for(let p=1;p<u.length;p++){let g=u[d],A=u[p];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++d,u[d]=A)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let A=u[p];r.bufferSubData(h,A.start*f.BYTES_PER_ELEMENT,f,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}var OA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,HA=`#ifdef USE_ALPHAHASH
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
#endif`,kA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,QA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VA=`#ifdef USE_AOMAP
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
#endif`,JA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WA=`#ifdef USE_BATCHING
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
#endif`,KA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,XA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZA=`#ifdef USE_IRIDESCENCE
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
#endif`,jA=`#ifdef USE_BUMPMAP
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
#endif`,$A=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bm=`#ifdef USE_ANISOTROPY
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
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
#endif`,Um=`uniform sampler2D dfgLUT;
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
}`,Nm=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,t0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o0=`#ifdef USE_NORMALMAP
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
#endif`,a0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_0=`float getShadowMask() {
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
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,b0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform float backgroundBlurriness;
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,$0=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,ig=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,og=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,lg=`#define STANDARD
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
}`,cg=`#define TOON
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
}`,hg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:OA,alphahash_pars_fragment:HA,alphamap_fragment:kA,alphamap_pars_fragment:zA,alphatest_fragment:GA,alphatest_pars_fragment:QA,aomap_fragment:VA,aomap_pars_fragment:JA,batching_pars_vertex:WA,batching_vertex:KA,begin_vertex:XA,beginnormal_vertex:YA,bsdfs:qA,iridescence_fragment:ZA,bumpmap_pars_fragment:jA,clipping_planes_fragment:$A,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:em,clipping_planes_vertex:im,color_fragment:nm,color_pars_fragment:sm,color_pars_vertex:rm,color_vertex:om,common:am,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:fm,colorspace_fragment:dm,colorspace_pars_fragment:pm,envmap_fragment:Am,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Bm,envmap_vertex:xm,fog_vertex:Mm,fog_pars_vertex:wm,fog_fragment:_m,fog_pars_fragment:ym,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:bm,lights_lambert_fragment:Em,lights_lambert_pars_fragment:Tm,lights_pars_begin:Cm,lights_toon_fragment:Rm,lights_toon_pars_fragment:Im,lights_phong_fragment:Pm,lights_phong_pars_fragment:Dm,lights_physical_fragment:Lm,lights_physical_pars_fragment:Um,lights_fragment_begin:Nm,lights_fragment_maps:Fm,lights_fragment_end:Om,lightprobes_pars_fragment:Hm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Qm,map_fragment:Vm,map_pars_fragment:Jm,map_particle_fragment:Wm,map_particle_pars_fragment:Km,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:qm,morphcolor_vertex:Zm,morphnormal_vertex:jm,morphtarget_pars_vertex:$m,morphtarget_vertex:t0,normal_fragment_begin:e0,normal_fragment_maps:i0,normal_pars_fragment:n0,normal_pars_vertex:s0,normal_vertex:r0,normalmap_pars_fragment:o0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:l0,clearcoat_pars_fragment:c0,iridescence_pars_fragment:h0,opaque_fragment:u0,packing:f0,premultiplied_alpha_fragment:d0,project_vertex:p0,dithering_fragment:A0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:M0,shadowmap_vertex:w0,shadowmask_pars_fragment:_0,skinbase_vertex:y0,skinning_pars_vertex:S0,skinning_vertex:b0,skinnormal_vertex:E0,specularmap_fragment:T0,specularmap_pars_fragment:C0,tonemapping_fragment:B0,tonemapping_pars_fragment:R0,transmission_fragment:I0,transmission_pars_fragment:P0,uv_pars_fragment:D0,uv_pars_vertex:L0,uv_vertex:U0,worldpos_vertex:N0,background_vert:F0,background_frag:O0,backgroundCube_vert:H0,backgroundCube_frag:k0,cube_vert:z0,cube_frag:G0,depth_vert:Q0,depth_frag:V0,distance_vert:J0,distance_frag:W0,equirect_vert:K0,equirect_frag:X0,linedashed_vert:Y0,linedashed_frag:q0,meshbasic_vert:Z0,meshbasic_frag:j0,meshlambert_vert:$0,meshlambert_frag:tg,meshmatcap_vert:eg,meshmatcap_frag:ig,meshnormal_vert:ng,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:og,meshphysical_vert:ag,meshphysical_frag:lg,meshtoon_vert:cg,meshtoon_frag:hg,points_vert:ug,points_frag:fg,shadow_vert:dg,shadow_frag:pg,sprite_vert:Ag,sprite_frag:mg},Uo=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new eo(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Gt(5,5,5),s=new ne({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:di,blending:sn});s.uniforms.tEquirect.value=e;let o=new Ht(n,s),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Xe),new Ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Wl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new Ht(new Gt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===zn||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kl(r,t,e){return new Uo(r,{minFilter:Ji,generateMipmaps:t,type:We,colorSpace:Jr,depthBuffer:e})}function wr(r,t,e){return new ne({name:r,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:di,blending:sn,depthTest:!1,depthWrite:!1})}function td(r){return wr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ed(r){return wr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gg=256,id=256,vg=512,kh=class{constructor(t){this._cubeMapGenerator=new Wl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(Po(6/s),16),gg),a=Math.min(2*o,id),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Kl(o,!1,!1),i.texture.minFilter=Xe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=xg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===zn||t.mapping===ls?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Po(n),id),vg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kl(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function xg(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Bt={common:{diffuse:{value:new q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new q(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},bn={basic:{uniforms:xi([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:xi([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:xi([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:xi([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:xi([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new q(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:xi([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:xi([Bt.points,Bt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:xi([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:xi([Bt.common,Bt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:xi([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:xi([Bt.sprite,Bt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:xi([Bt.common,Bt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:xi([Bt.lights,Bt.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};bn.physical={uniforms:xi([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Vl={r:0,b:0,g:0},Mg=new jt,_d=new se;_d.set(-1,0,0,0,1,0,0,0,1);function wg(r,t,e,i,n,s){let o=new q(0),a=n===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function g(b){let x=b.isScene===!0?b.background:null;if(x&&x.isTexture){let v=x.mapping;(v===zn||v===ls||v===yo||v===So)&&b.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=A(b):x=t.get(x)}return x}function A(b){let x=b.background,v=d.get(b);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(b,v));let M=b.backgroundBlurriness;if(v.texture!==x||v.version!==x.pmremVersion||v.blurriness!==M){let E=x.image;if(!(E&&(x.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new kh(r)),v.renderTarget=p.fromTexture(x,M,v.renderTarget),v.texture!==x&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),x.addEventListener("dispose",v.onTextureDispose),v.texture=x),v.version=x.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function m(b){let x=!1,v=g(b);v===null?_(o,a):v&&v.isColor&&(_(v,1),x=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function S(b,x){let v=g(x);v&&v.isCubeTexture?(c===void 0&&(c=new Ht(new Gt(1,1,1),new ne({name:"BackgroundCubeMaterial",uniforms:Is(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(x.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=we.getTransfer(v.colorSpace)!==Ce,(h!==v||f!==v.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ht(new Be(2,2),new ne({name:"BackgroundMaterial",uniforms:Is(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=we.getTransfer(v.colorSpace)!==Ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function _(b,x){b.getRGB(Vl,Bh(r)),e.buffers.color.setClear(Vl.r,Vl.g,Vl.b,x,s)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),a=x,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,_(o,a)},render:m,addToRenderList:S,dispose:w}}function _g(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,o=!1;function a(T,B,C,R,D){let L=!1,U=f(T,R,C,B);s!==U&&(s=U,c(s.object)),L=d(T,R,C,D),L&&p(T,R,C,D),D!==null&&t.update(D,r.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,w(T,B,C,R),D!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return r.createVertexArray()}function c(T){return r.bindVertexArray(T)}function h(T){return r.deleteVertexArray(T)}function f(T,B,C,R){let D=R.wireframe===!0,L=i[B.id];L===void 0&&(L={},i[B.id]=L);let U=T.isInstancedMesh===!0?T.id:0,z=L[U];z===void 0&&(z={},L[U]=z);let k=z[C.id];k===void 0&&(k={},z[C.id]=k);let V=k[D];return V===void 0&&(V=u(l()),k[D]=V),V}function u(T){let B=[],C=[],R=[];for(let D=0;D<e;D++)B[D]=0,C[D]=0,R[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:C,attributeDivisors:R,object:T,attributes:{},index:null}}function d(T,B,C,R){let D=s.attributes,L=B.attributes,U=0,z=C.getAttributes();for(let k in z)if(z[k].location>=0){let et=D[k],ot=L[k];if(ot===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(ot=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(ot=T.instanceColor)),et===void 0||et.attribute!==ot||ot&&et.data!==ot.data)return!0;U++}return s.attributesNum!==U||s.index!==R}function p(T,B,C,R){let D={},L=B.attributes,U=0,z=C.getAttributes();for(let k in z)if(z[k].location>=0){let et=L[k];et===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(et=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(et=T.instanceColor));let ot={};ot.attribute=et,et&&et.data&&(ot.data=et.data),D[k]=ot,U++}s.attributes=D,s.attributesNum=U,s.index=R}function g(){let T=s.newAttributes;for(let B=0,C=T.length;B<C;B++)T[B]=0}function A(T){m(T,0)}function m(T,B){let C=s.newAttributes,R=s.enabledAttributes,D=s.attributeDivisors;C[T]=1,R[T]===0&&(r.enableVertexAttribArray(T),R[T]=1),D[T]!==B&&(r.vertexAttribDivisor(T,B),D[T]=B)}function S(){let T=s.newAttributes,B=s.enabledAttributes;for(let C=0,R=B.length;C<R;C++)B[C]!==T[C]&&(r.disableVertexAttribArray(C),B[C]=0)}function _(T,B,C,R,D,L,U){U===!0?r.vertexAttribIPointer(T,B,C,D,L):r.vertexAttribPointer(T,B,C,R,D,L)}function w(T,B,C,R){g();let D=R.attributes,L=C.getAttributes(),U=B.defaultAttributeValues;for(let z in L){let k=L[z];if(k.location>=0){let V=D[z];if(V===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(V=T.instanceColor)),V!==void 0){let et=V.normalized,ot=V.itemSize,Nt=t.get(V);if(Nt===void 0)continue;let X=Nt.buffer,dt=Nt.type,bt=Nt.bytesPerElement,Pt=dt===r.INT||dt===r.UNSIGNED_INT||V.gpuType===al;if(V.isInterleavedBufferAttribute){let ut=V.data,Lt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,ye=V.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Jt=0;Jt<k.locationSize;Jt++)m(k.location+Jt,ut.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Jt=0;Jt<k.locationSize;Jt++)A(k.location+Jt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let Jt=0;Jt<k.locationSize;Jt++)_(k.location+Jt,ot/k.locationSize,dt,et,Lt*bt,(ye+ot/k.locationSize*Jt)*bt,Pt)}else{if(V.isInstancedBufferAttribute){for(let ut=0;ut<k.locationSize;ut++)m(k.location+ut,V.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ut=0;ut<k.locationSize;ut++)A(k.location+ut);r.bindBuffer(r.ARRAY_BUFFER,X);for(let ut=0;ut<k.locationSize;ut++)_(k.location+ut,ot/k.locationSize,dt,et,ot*bt,ot/k.locationSize*ut*bt,Pt)}}else if(U!==void 0){let et=U[z];if(et!==void 0)switch(et.length){case 2:r.vertexAttrib2fv(k.location,et);break;case 3:r.vertexAttrib3fv(k.location,et);break;case 4:r.vertexAttrib4fv(k.location,et);break;default:r.vertexAttrib1fv(k.location,et)}}}}S()}function b(){E();for(let T in i){let B=i[T];for(let C in B){let R=B[C];for(let D in R){let L=R[D];for(let U in L)h(L[U].object),delete L[U];delete R[D]}}delete i[T]}}function x(T){if(i[T.id]===void 0)return;let B=i[T.id];for(let C in B){let R=B[C];for(let D in R){let L=R[D];for(let U in L)h(L[U].object),delete L[U];delete R[D]}}delete i[T.id]}function v(T){for(let B in i){let C=i[B];for(let R in C){let D=C[R];if(D[T.id]===void 0)continue;let L=D[T.id];for(let U in L)h(L[U].object),delete L[U];delete D[T.id]}}}function M(T){for(let B in i){let C=i[B],R=T.isInstancedMesh===!0?T.id:0,D=C[R];if(D!==void 0){for(let L in D){let U=D[L];for(let z in U)h(U[z].object),delete U[z];delete D[L]}delete C[R],Object.keys(C).length===0&&delete i[B]}}}function E(){y(),o=!0,s!==n&&(s=n,c(s.object))}function y(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:E,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:x,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:A,disableUnusedAttributes:S}}function yg(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Sg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(v){return!(v!==ni&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ri&&v!==Si&&!M&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),A=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),w=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),x=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:A,maxAttributes:m,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:w,maxSamples:b,samples:x}}function bg(r){let t=this,e=null,i=0,n=!1,s=!1,o=new $i,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,A=f.clipShadows,m=r.get(f);if(!n||p===null||p.length===0||s&&!A)s?h(null):c();else{let S=s?0:i,_=S*4,w=m.clippingState||null;l.value=w,w=h(p,u,_,d);for(let b=0;b!==_;++b)w[b]=e[b];m.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let g=f!==null?f.length:0,A=null;if(g!==0){if(A=l.value,p!==!0||A===null){let m=d+g*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(A===null||A.length<m)&&(A=new Float32Array(m));for(let _=0,w=d;_!==g;++_,w+=4)o.copy(f[_]).applyMatrix4(S,a),o.normal.toArray(A,w),A[w+3]=o.constant}l.value=A,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,A}}var nd=256,Eg=3,Tg=20,yd=256,Sd=16,Cg=3,Bg=new O,Rg=new q,xr=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:o=256,position:a=Bg}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Rg));let A=new Ar(i,n,h);return A.position.copy(a),A.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nd,Po(t))}_fromTexture(t,e){t.mapping===zn||t.mapping===ls?this._setSize(t.image.length===0?nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Kl(t,!1,!1),i=Math.log2(t)-Eg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ig(),this._integrationMaterial=Pg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Sd);for(let o=0;o<=i;o++){let a=r.lodToRoughness(o,i);if(o>i-Cg)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(yd*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dg());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function Ig(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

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
	`)}function Pg(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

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
	`)}function Dg(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tg}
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
	`)}function Lg(r){let t=new WeakMap,e=new WeakMap,i=null;function n(u,d=!1){return u==null?null:d?o(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===yo||d===So)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let g=new Uo(p.height);return g.fromEquirectangularTexture(r,u),t.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===yo||d===So,g=d===zn||d===ls;if(p||g){let A=e.get(u),m=A!==void 0?A.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new xr(r)),A=p?i.fromEquirectangular(u,A):i.fromCubemap(u,A),A.texture.pmremVersion=u.pmremVersion,e.set(u,A),A.texture;if(A!==void 0)return A.texture;{let S=u.image;return p&&S&&S.height>0||g&&S&&l(S)?(i===null&&(i=new xr(r)),A=p?i.fromEquirectangular(u):i.fromCubemap(u),A.texture.pmremVersion=u.pmremVersion,e.set(u,A),u.addEventListener("dispose",h),A.texture):null}}}return u}function a(u,d){return d===yo?u.mapping=zn:d===So&&(u.mapping=ls),u}function l(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function Ug(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&dn("WebGLRenderer: "+i+" extension not supported."),n}}}function Ng(r,t,e,i){let n={},s=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let A in p.attributes)t.remove(p.attributes[A]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let g=s.get(p);g&&(t.remove(g),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return n[g.id]!==void 0||(g.addEventListener("dispose",a),n[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let A in g)t.update(g[A],r.ARRAY_BUFFER)}function f(p){let g=p.index,A=p.attributes.position,m=0;if(A===void 0)return;let S=g!==null?g.count:A.count-1,_=A.count>=65535?jr:Zr,w=new _(Math.ceil(S/3)*6,1),b=w.array;if(g!==null){let v=g.array;m=g.version;for(let M=0,E=0;M<S;M+=3){let y=v[M+0],T=v[M+1],B=v[M+2];b[E++]=y,b[E++]=T,b[E++]=T,b[E++]=B,b[E++]=B,b[E++]=y}}else{m=A.version;for(let v=0,M=0;v<S;v+=3){let E=v+0,y=v+1,T=v+2;b[M++]=E,b[M++]=y,b[M++]=y,b[M++]=T,b[M++]=T,b[M++]=E}}w.version=m;let x=s.get(p);x&&t.remove(x),s.set(p,w)}function u(p){let g=s.get(p);if(g){let A=p.index;A!==null&&g.version<A.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in n){let g=n[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Fg(r,t,e){let i;function n(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,u){r.drawElements(i,u,s,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(r.drawElementsInstanced(i,u,s,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,d);let g=0;for(let A=0;A<d;A++)g+=u[A];e.update(g,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Og(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Hg(r,t,e){let i=new WeakMap,n=new me;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let E=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,A=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),g===!0&&(_=3);let w=a.attributes.position.count*_,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let x=new Float32Array(w*b*4*f),v=new Kr(x,w,b,f);v.type=Si,v.needsUpdate=!0;let M=_*4;for(let y=0;y<f;y++){let T=A[y],B=m[y],C=S[y],R=w*b*4*y;for(let D=0;D<T.count;D++){let L=D*M;d===!0&&(n.fromBufferAttribute(T,D),x[R+L+0]=n.x,x[R+L+1]=n.y,x[R+L+2]=n.z,x[R+L+3]=0),p===!0&&(n.fromBufferAttribute(B,D),x[R+L+4]=n.x,x[R+L+5]=n.y,x[R+L+6]=n.z,x[R+L+7]=0),g===!0&&(n.fromBufferAttribute(C,D),x[R+L+8]=n.x,x[R+L+9]=n.y,x[R+L+10]=n.z,x[R+L+11]=C.itemSize===4?n.w:1)}}u={count:f,texture:v,size:new rt(w,b)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function kg(r,t,e,i,n){let s=new WeakMap;function o(c){let h=n.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var zg={[sh]:"LINEAR_TONE_MAPPING",[rh]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[ah]:"ACES_FILMIC_TONE_MAPPING",[ch]:"AGX_TONE_MAPPING",[hh]:"NEUTRAL_TONE_MAPPING",[lh]:"CUSTOM_TONE_MAPPING"};function Gg(r,t,e,i,n,s){let o=new Je(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ce;h.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new It([0,2,0,0,2,0],2));let f=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(h,f),d=new Hn(-1,1,1,-1,0,1),p=null,g=null,A=!1,m,S=null,_=[],w=!1,b=performance.now();this.setSize=function(x,v){o.setSize(x,v),a!==null&&a.setSize(x,v),l!==null&&l.setSize(x,v);for(let M=0;M<_.length;M++){let E=_[M];E.setSize&&E.setSize(x,v)}},this.setEffects=function(x){_=x,w=_.length>0&&_[0].isRenderPass===!0;let v=o.width,M=o.height;_.length>0&&a===null&&(a=new Je(v,M,{type:We,depthBuffer:!1,stencilBuffer:!1}),l=new Je(v,M,{type:We,depthBuffer:!1,stencilBuffer:!1}));let E=n===!0&&_.some(y=>y.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Fn(v,M),s===!0&&(c.format=yn,c.type=Cs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let y=0;y<_.length;y++){let T=_[y];T.setSize&&T.setSize(v,M),E&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(x,v){if(A||x.toneMapping===Bi&&_.length===0)return!1;if(S=v,v!==null){let M=v.width,E=v.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return w===!1&&x.setRenderTarget(o),m=x.toneMapping,x.toneMapping=Bi,!0},this.hasRenderPass=function(){return w},this.end=function(x){x.toneMapping=m,A=!0;let v=performance.now(),M=(v-b)/1e3;b=v;let E=o,y=a;for(let T=0;T<_.length;T++){let B=_[T];B.enabled!==!1&&(B.render(x,y,E,M),B.needsSwap!==!1&&(E=y,y=y===a?l:a))}if(p!==x.outputColorSpace||g!==x.toneMapping){p=x.outputColorSpace,g=x.toneMapping,f.defines={},we.getTransfer(p)===Ce&&(f.defines.SRGB_TRANSFER="");let T=zg[g];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(S),x.render(u,d),S=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var bd=new ci,Ed=new Fn(1,1),Td=new io(1),Cd=new Kr,Bd=new Pa,Rd=new eo,sd=[],rd=[],od=new Float32Array(16),ad=new Float32Array(9),ld=new Float32Array(4);function _r(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=sd[n];if(s===void 0&&(s=new Float32Array(n),sd[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function si(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ri(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Xl(r,t){let e=rd[t];e===void 0&&(e=new Int32Array(t),rd[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Qg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Vg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;r.uniform2fv(this.addr,t),ri(e,t)}}function Jg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(si(e,t))return;r.uniform3fv(this.addr,t),ri(e,t)}}function Wg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;r.uniform4fv(this.addr,t),ri(e,t)}}function Kg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;ld.set(i),r.uniformMatrix2fv(this.addr,!1,ld),ri(e,i)}}function Xg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;ad.set(i),r.uniformMatrix3fv(this.addr,!1,ad),ri(e,i)}}function Yg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;od.set(i),r.uniformMatrix4fv(this.addr,!1,od),ri(e,i)}}function qg(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Zg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;r.uniform2iv(this.addr,t),ri(e,t)}}function jg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;r.uniform3iv(this.addr,t),ri(e,t)}}function $g(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;r.uniform4iv(this.addr,t),ri(e,t)}}function t1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function e1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;r.uniform2uiv(this.addr,t),ri(e,t)}}function i1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;r.uniform3uiv(this.addr,t),ri(e,t)}}function n1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;r.uniform4uiv(this.addr,t),ri(e,t)}}function Yl(r){return r.version===0&&(r.compareFunction=yh,r.needsUpdate=!0),r}function s1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=Yl(Ed):s=bd,e.setTexture2D(t||s,n)}function r1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Bd,n)}function o1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Yl(Td):s=Rd,e.setTextureCube(t||s,n)}function a1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Cd,n)}function l1(r){switch(r){case 5126:return Qg;case 35664:return Vg;case 35665:return Jg;case 35666:return Wg;case 35674:return Kg;case 35675:return Xg;case 35676:return Yg;case 5124:case 35670:return qg;case 35667:case 35671:return Zg;case 35668:case 35672:return jg;case 35669:case 35673:return $g;case 5125:return t1;case 36294:return e1;case 36295:return i1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return a1}}function c1(r,t){r.uniform1fv(this.addr,t)}function h1(r,t){let e=_r(t,this.size,2);r.uniform2fv(this.addr,e)}function u1(r,t){let e=_r(t,this.size,3);r.uniform3fv(this.addr,e)}function f1(r,t){let e=_r(t,this.size,4);r.uniform4fv(this.addr,e)}function d1(r,t){let e=_r(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function p1(r,t){let e=_r(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function A1(r,t){let e=_r(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function m1(r,t){r.uniform1iv(this.addr,t)}function g1(r,t){r.uniform2iv(this.addr,t)}function v1(r,t){r.uniform3iv(this.addr,t)}function x1(r,t){r.uniform4iv(this.addr,t)}function M1(r,t){r.uniform1uiv(this.addr,t)}function w1(r,t){r.uniform2uiv(this.addr,t)}function _1(r,t){r.uniform3uiv(this.addr,t)}function y1(r,t){r.uniform4uiv(this.addr,t)}function S1(r,t,e){let i=this.cache,n=t.length,s=Xl(e,n);si(i,s)||(r.uniform1iv(this.addr,s),ri(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Yl(Ed):o=bd;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,s[a])}function b1(r,t,e){let i=this.cache,n=t.length,s=Xl(e,n);si(i,s)||(r.uniform1iv(this.addr,s),ri(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Bd,s[o])}function E1(r,t,e){let i=this.cache,n=t.length,s=Xl(e,n);si(i,s)||(r.uniform1iv(this.addr,s),ri(i,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Yl(Td):o=Rd;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,s[a])}function T1(r,t,e){let i=this.cache,n=t.length,s=Xl(e,n);si(i,s)||(r.uniform1iv(this.addr,s),ri(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Cd,s[o])}function C1(r){switch(r){case 5126:return c1;case 35664:return h1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return A1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return v1;case 35669:case 35673:return x1;case 5125:return M1;case 36294:return w1;case 36295:return _1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return T1}}var zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=l1(e.type)}},Gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C1(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function cd(r,t){r.seq.push(t),r.map[t.id]=t}function B1(r,t,e){let i=r.name,n=i.length;for(Oh.lastIndex=0;;){let s=Oh.exec(i),o=Oh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){cd(e,c===void 0?new zh(a,r,t):new Gh(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new Qh(a),cd(e,f)),e=f}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);B1(a,l,this)}let n=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function hd(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var R1=37297,I1=0;function P1(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ud=new se;function D1(r){we._getMatrix(ud,we.workingColorSpace,r);let t=`mat3( ${ud.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(r)){case Wr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function fd(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+P1(r.getShaderSource(t),a)}else return s}function L1(r,t){let e=D1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U1={[sh]:"Linear",[rh]:"Reinhard",[oh]:"Cineon",[ah]:"ACESFilmic",[ch]:"AgX",[hh]:"Neutral",[lh]:"Custom"};function N1(r,t){let e=U1[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new O;function F1(){we.getLuminanceCoefficients(Jl);let r=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function H1(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function k1(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Lo(r){return r!==""}function dd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(r){return r.replace(z1,G1)}function G1(r,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vh(e)}var Q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(r){return r.replace(Q1,V1)}function V1(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function md(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var J1={[nn]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function W1(r){return J1[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K1={[ls]:"ENVMAP_MODE_REFRACTION"};function X1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":K1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Y1={[rl]:"ENVMAP_BLENDING_MULTIPLY",[Bf]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function q1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Y1[r.combine]||"ENVMAP_BLENDING_NONE"}function Z1(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=W1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=X1(e),f=q1(e),u=O1(e),d=H1(s),p=n.createProgram(),g,A,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Lo).join(`
`),g.length>0&&(g+=`
`),A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Lo).join(`
`),A.length>0&&(A+=`
`)):(g=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),A=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?fe.tonemapping_pars_fragment:"",e.toneMapping!==Bi?N1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,L1("linearToOutputTexel",e.outputColorSpace),F1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lo).join(`
`)),o=Vh(o),o=dd(o,e),o=pd(o,e),a=Vh(a),a=dd(a,e),a=pd(a,e),o=Ad(o),a=Ad(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,A=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let S=m+g+o,_=m+A+a,w=hd(n,n.VERTEX_SHADER,S),b=hd(n,n.FRAGMENT_SHADER,_);n.attachShader(p,w),n.attachShader(p,b),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function x(y){if(r.debug.checkShaderErrors){let T=n.getProgramInfoLog(p)||"",B=n.getShaderInfoLog(w)||"",C=n.getShaderInfoLog(b)||"",R=T.trim(),D=B.trim(),L=C.trim(),U=!0,z=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,w,b);else{let k=fd(n,w,"vertex"),V=fd(n,b,"fragment");Yt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+R+`
`+k+`
`+V)}else R!==""?Vt("WebGLProgram: Program Info Log:",R):(D===""||L==="")&&(z=!1);z&&(y.diagnostics={runnable:U,programLog:R,vertexShader:{log:D,prefix:g},fragmentShader:{log:L,prefix:A}})}n.deleteShader(w),n.deleteShader(b),v=new vr(n,p),M=k1(n,p)}let v;this.getUniforms=function(){return v===void 0&&x(this),v};let M;this.getAttributes=function(){return M===void 0&&x(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=n.getProgramParameter(p,R1)),E},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=b,this}var j1=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wh(t),e.set(t,i)),i}},Wh=class{constructor(t){this.id=j1++,this.code=t,this.usedTimes=0}};function $1(r){return r===cs||r===Bo||r===Ro}function tv(r,t,e,i,n,s){let o=new Xr,a=new Jh,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,E,y,T,B){let C=y.fog,R=T.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?y.environment:null,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=t.get(v.envMap||D,L),z=u[v.type],k=i.precision;v.precision!==null&&(k=i.getMaxPrecision(v.precision),k!==v.precision&&Vt("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));let V=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,et=V!==void 0?V.length:0,ot=0;R.morphAttributes.position!==void 0&&(ot=1),R.morphAttributes.normal!==void 0&&(ot=2),R.morphAttributes.color!==void 0&&(ot=3);let Nt,X,dt,bt;if(z){let Ct=bn[z];Nt=Ct.vertexShader,X=Ct.fragmentShader}else{Nt=v.vertexShader,X=v.fragmentShader;let Ct=a.getVertexShaderStage(v),he=a.getFragmentShaderStage(v);a.update(v,Ct,he),dt=Ct.id,bt=he.id}let Pt=r.getRenderTarget(),ut=r.state.buffers.depth.getReversed(),Lt=T.isInstancedMesh===!0,ye=T.isBatchedMesh===!0,Jt=!!v.map,ae=!!v.matcap,ve=!!U,nt=ve&&U.isPMREMTexture===!0,xt=!!v.aoMap,mt=!!v.lightMap,Dt=!!v.bumpMap&&v.wireframe===!1,St=!!v.normalMap,re=!!v.displacementMap,Qt=!!v.emissiveMap,de=!!v.metalnessMap,xe=!!v.roughnessMap,Ee=v.anisotropy>0,Q=v.clearcoat>0,qe=v.diffuseRoughness>0,pe=v.dispersion>0,De=v.retroreflectivity>0,gt=v.iridescence>0,Qe=v.sheen>0,Kt=v.transmission>0,ie=Ee&&!!v.anisotropyMap,N=Q&&!!v.clearcoatMap,I=Q&&!!v.clearcoatNormalMap,J=Q&&!!v.clearcoatRoughnessMap,lt=qe&&!!v.diffuseRoughnessMap,it=gt&&!!v.iridescenceMap,vt=gt&&!!v.iridescenceThicknessMap,wt=Qe&&!!v.sheenColorMap,$=Qe&&!!v.sheenRoughnessMap,tt=!!v.specularMap,Mt=!!v.specularColorMap,Ut=!!v.specularIntensityMap,H=Kt&&!!v.transmissionMap,j=Kt&&!!v.thicknessMap,ct=!!v.gradientMap,At=!!v.alphaMap,Et=v.alphaTest>0,Tt=!!v.alphaHash,Zt=!!v.extensions,ht=Bi;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ht=r.toneMapping);let le=nt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,zt={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:Nt,fragmentShader:X,defines:v.defines,customVertexShaderID:dt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:ye,batchingColor:ye&&T._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&T.instanceColor!==null,instancingMorph:Lt&&T.morphTexture!==null,outputColorSpace:Pt===null?r.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Jt,matcap:ae,envMap:ve,envMapMode:ve&&U.mapping,envMapPMREM:nt,envMapMaxLod:nt?le.length-1:null,envMapSize:nt?le[0].width:null,aoMap:xt,lightMap:mt,bumpMap:Dt,normalMap:St,displacementMap:re,emissiveMap:Qt,normalMapObjectSpace:St&&v.normalMapType===Df,normalMapTangentSpace:St&&v.normalMapType===Io,packedNormalMap:St&&v.normalMapType===Io&&$1(v.normalMap.format),metalnessMap:de,roughnessMap:xe,anisotropy:Ee,anisotropyMap:ie,clearcoat:Q,clearcoatMap:N,clearcoatNormalMap:I,clearcoatRoughnessMap:J,diffuseRoughness:qe,diffuseRoughnessMap:lt,dispersion:pe,retroreflection:De,iridescence:gt,iridescenceMap:it,iridescenceThicknessMap:vt,sheen:Qe,sheenColorMap:wt,sheenRoughnessMap:$,specularMap:tt,specularColorMap:Mt,specularIntensityMap:Ut,transmission:Kt,transmissionMap:H,thicknessMap:j,gradientMap:ct,opaque:v.transparent===!1&&v.blending===os&&v.alphaToCoverage===!1,alphaMap:At,alphaTest:Et,alphaHash:Tt,combine:v.combine,mapUv:Jt&&d(v.map.channel),aoMapUv:xt&&d(v.aoMap.channel),lightMapUv:mt&&d(v.lightMap.channel),bumpMapUv:Dt&&d(v.bumpMap.channel),normalMapUv:St&&d(v.normalMap.channel),displacementMapUv:re&&d(v.displacementMap.channel),emissiveMapUv:Qt&&d(v.emissiveMap.channel),metalnessMapUv:de&&d(v.metalnessMap.channel),roughnessMapUv:xe&&d(v.roughnessMap.channel),anisotropyMapUv:ie&&d(v.anisotropyMap.channel),clearcoatMapUv:N&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(v.sheenRoughnessMap.channel),specularMapUv:tt&&d(v.specularMap.channel),specularColorMapUv:Mt&&d(v.specularColorMap.channel),specularIntensityMapUv:Ut&&d(v.specularIntensityMap.channel),transmissionMapUv:H&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:At&&d(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(St||Ee),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!R.attributes.uv&&(Jt||At),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&St===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ot,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&E.length>0,shadowMapType:r.shadowMap.type,toneMapping:ht,decodeVideoTexture:Jt&&v.map.isVideoTexture===!0&&we.getTransfer(v.map.colorSpace)===Ce,decodeVideoTextureEmissive:Qt&&v.emissiveMap.isVideoTexture===!0&&we.getTransfer(v.emissiveMap.colorSpace)===Ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Se,flipSided:v.side===di,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function g(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)M.push(E),M.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(A(M,v),m(M,v)),M.push(v.customProgramCacheKey),M.join()}function A(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function S(v){let M=u[v.type],E;if(M){let y=bn[M];E=Ps.clone(y.uniforms)}else E=v.uniforms;return E}function _(v,M){let E=h.get(M);return E!==void 0?++E.usedTimes:(E=new Z1(r,M,v,n),c.push(E),h.set(M,E)),E}function w(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){a.remove(v)}function x(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:S,acquireProgram:_,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:x}}function ev(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function iv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function gd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function vd(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,g,A,m){let S=r[t];return S===void 0?(S={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:A,group:m},r[t]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=p,S.materialVariant=o(u),S.groupOrder=g,S.renderOrder=u.renderOrder,S.z=A,S.group=m),t++,S}function l(u,d,p,g,A,m,S){S.reversedDepth===!0&&(A=-A);let _=a(u,d,p,g,A,m);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):e.push(_)}function c(u,d,p,g,A,m){let S=a(u,d,p,g,A,m);p.transmission>0?i.unshift(S):p.transparent===!0?n.unshift(S):e.unshift(S)}function h(u,d){e.length>1&&e.sort(u||iv),i.length>1&&i.sort(d||gd),n.length>1&&n.sort(d||gd)}function f(){for(let u=t,d=r.length;u<d;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:f,sort:h}}function nv(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new vd,r.set(i,[o])):n>=s.length?(o=new vd,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function sv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new q};break;case"SpotLight":e={position:new O,direction:new O,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new q,groundColor:new q};break;case"RectAreaLight":e={color:new q,position:new O,halfWidth:new O,halfHeight:new O};break}return r[t.id]=e,e}}}function rv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var ov=0;function av(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function lv(r){let t=new sv,e=rv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new O,s=new jt,o=new jt;function a(c){let h=0,f=0,u=0,d=0,p=0,g=0,A=0,m=0,S=0,_=0,w=0,b=0,x=0,v=0,M=0,E=0;c.sort(av);for(let T=0,B=c.length;T<B;T++){let C=c[T],R=C.color,D=C.intensity,L=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===cs?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=R.r*D,f+=R.g*D,u+=R.b*D;else if(C.isSunLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,V=e.get(C);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[p]=V,i.sunShadowMap[p]=U;let et=k.getViewportCount();for(let ot=0;ot<et;ot++)i.sunShadowMatrix[g+ot]=k.getMatrix(ot),i.sunShadowCascade[g+ot]=k._cascadeData[ot];g+=et,p++}i.sun[d]=z,d++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,V=e.get(C);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize=k.mapSize,i.directionalShadow[A]=V,i.directionalShadowMap[A]=U,i.directionalShadowMatrix[A]=C.shadow.matrix,b++}i.directional[A]=z,A++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(R).multiplyScalar(D),z.distance=L,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[S]=z;let k=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,k.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[S]=k.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize=k.mapSize,i.spotShadow[S]=V,i.spotShadowMap[S]=U,v++}S++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(R).multiplyScalar(D),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=z,_++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let k=C.shadow,V=e.get(C);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize=k.mapSize,V.shadowCameraNear=k.camera.near,V.shadowCameraFar=k.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=C.shadow.matrix,x++}i.point[m]=z,m++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(D),z.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[w]=z,w++}}_>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let y=i.hash;(y.sunLength!==d||y.directionalLength!==A||y.pointLength!==m||y.spotLength!==S||y.rectAreaLength!==_||y.hemiLength!==w||y.numSunShadows!==p||y.numDirectionalShadows!==b||y.numPointShadows!==x||y.numSpotShadows!==v||y.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=A,i.spot.length=S,i.rectArea.length=_,i.point.length=m,i.hemi.length=w,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,y.sunLength=d,y.directionalLength=A,y.pointLength=m,y.spotLength=S,y.rectAreaLength=_,y.hemiLength=w,y.numSunShadows=p,y.numDirectionalShadows=b,y.numPointShadows=x,y.numSpotShadows=v,y.numSpotMaps=M,i.version=ov++)}function l(c,h){let f=0,u=0,d=0,p=0,g=0,A=0,m=h.matrixWorldInverse;for(let S=0,_=c.length;S<_;S++){let w=c[S];if(w.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),f++}else if(w.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),u++}else if(w.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let b=i.hemi[A];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),A++}}}return{setup:a,setupView:l,state:i}}function xd(r){let t=new lv(r),e=[],i=[],n=[];function s(f){h.camera=f,e.length=0,i.length=0,n.length=0}function o(f){f.isLightProbeGrid?n.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function cv(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new xd(r),t.set(n,[a])):s>=o.length?(a=new xd(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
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
}`,fv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],dv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Md=new jt,Do=new O,Hh=new O;function pv(r,t,e){let i=new ts,n=new rt,s=new rt,o=new me,a=new Va,l=new Ja,c={},h=e.maxTextureSize,f={[rs]:di,[di]:rs,[Se]:Se},u=new ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:hv,fragmentShader:uv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ce;p.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ht(p,u),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nn;let m=this.type;this.render=function(x,v,M){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||x.length===0)return;this.type===df&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nn);let E=r.getRenderTarget(),y=r.getActiveCubeFace(),T=r.getActiveMipmapLevel(),B=r.state;B.setBlending(sn),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let C=m!==this.type;C&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(D=>D.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,D=x.length;R<D;R++){let L=x[R],U=L.shadow;if(U===void 0){Vt("WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let z=U.getFrameExtents();n.multiply(z),s.copy(U.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/z.x),n.x=s.x*z.x,U.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/z.y),n.y=s.y*z.y,U.mapSize.y=s.y));let k=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=k,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===mr){if(L.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Je(n.x,n.y,{format:cs,type:We,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),U.map.texture.name=L.name+".shadowMap",U.map.depthTexture=new Fn(n.x,n.y,Si),U.map.depthTexture.name=L.name+".shadowMapDepth",U.map.depthTexture.format=An,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ge,U.map.depthTexture.magFilter=Ge}else L.isPointLight?(U.map=new Uo(n.x),U.map.depthTexture=new io(n.x,rn)):(U.map=new Je(n.x,n.y),U.map.depthTexture=new Fn(n.x,n.y,rn)),U.map.depthTexture.name=L.name+".shadowMap",U.map.depthTexture.format=An,this.type===nn?(U.map.depthTexture.compareFunction=k?_h:wh,U.map.depthTexture.minFilter=Xe,U.map.depthTexture.magFilter=Xe):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ge,U.map.depthTexture.magFilter=Ge);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);let V=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();L.isPointLight!==!0&&U.updateMatrices(L,M);let et=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let ot=0;ot<V;ot++){let Nt=U.getCamera(ot);if(L.isPointLight){let X=U.camera,dt=U.matrix,bt=L.distance||X.far;bt!==X.far&&(X.far=bt,X.updateProjectionMatrix()),Do.setFromMatrixPosition(L.matrixWorld),X.position.copy(Do),Hh.copy(X.position),Hh.add(fv[ot]),X.up.copy(dv[ot]),X.lookAt(Hh),X.updateMatrixWorld(),dt.makeTranslation(-Do.x,-Do.y,-Do.z),Md.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Md,X.coordinateSystem,X.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,ot),r.clear();else{ot===0&&(r.setRenderTarget(U.map),r.clear());let X=U.getViewport(ot);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),B.viewport(o)}i=U.getFrustum(ot),w(v,M,Nt,L,et,this.type)}U.isPointLightShadow!==!0&&this.type===mr&&S(U,M),U.needsUpdate=!1}m=this.type,A.needsUpdate=!1,r.setRenderTarget(E,y,T)};function S(x,v){let M=t.update(g);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null?x.mapPass=new Je(n.x,n.y,{format:cs,type:We}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,r.setRenderTarget(x.mapPass),r.clear(),r.renderBufferDirect(v,null,M,u,g,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,r.setRenderTarget(x.map),r.clear(),r.renderBufferDirect(v,null,M,d,g,null)}function _(x,v,M,E){let y=null,T=M.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(T!==void 0)y=T;else if(y=M.isPointLight===!0?l:a,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=y.uuid,C=v.uuid,R=c[B];R===void 0&&(R={},c[B]=R);let D=R[C];D===void 0&&(D=y.clone(),R[C]=D,v.addEventListener("dispose",b)),y=D}if(y.visible=v.visible,y.wireframe=v.wireframe,E===mr?y.side=v.shadowSide!==null?v.shadowSide:v.side:y.side=v.shadowSide!==null?v.shadowSide:f[v.side],y.alphaMap=v.alphaMap,y.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,y.map=v.map,y.clipShadows=v.clipShadows,y.clippingPlanes=v.clippingPlanes,y.clipIntersection=v.clipIntersection,y.displacementMap=v.displacementMap,y.displacementScale=v.displacementScale,y.displacementBias=v.displacementBias,y.wireframeLinewidth=v.wireframeLinewidth,y.linewidth=v.linewidth,M.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let B=r.properties.get(y);B.light=M}return y}function w(x,v,M,E,y,T){if(x.visible===!1)return;if(x.layers.test(y)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&T===mr)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,x.matrixWorld);let R=t.update(x),D=x.material;if(Array.isArray(D)){let L=R.groups;for(let U=0,z=L.length;U<z;U++){let k=L[U],V=D[k.materialIndex];if(V&&V.visible){let et=_(x,V,E,T);x.onBeforeShadow(r,x,v,M,R,et,k),r.renderBufferDirect(M,null,R,et,x,k),x.onAfterShadow(r,x,v,M,R,et,k)}}}else if(D.visible){let L=_(x,D,E,T);x.onBeforeShadow(r,x,v,M,R,L,null),r.renderBufferDirect(M,null,R,L,x,null),x.onAfterShadow(r,x,v,M,R,L,null)}}let C=x.children;for(let R=0,D=C.length;R<D;R++)w(C[R],v,M,E,y,T)}function b(x){x.target.removeEventListener("dispose",b);for(let M in c){let E=c[M],y=x.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}function Av(r,t){function e(){let H=!1,j=new me,ct=null,At=new me(0,0,0,0);return{setMask:function(Et){ct!==Et&&!H&&(r.colorMask(Et,Et,Et,Et),ct=Et)},setLocked:function(Et){H=Et},setClear:function(Et,Tt,Zt,ht,le){le===!0&&(Et*=ht,Tt*=ht,Zt*=ht),j.set(Et,Tt,Zt,ht),At.equals(j)===!1&&(r.clearColor(Et,Tt,Zt,ht),At.copy(j))},reset:function(){H=!1,ct=null,At.set(-1,0,0,0)}}}function i(){let H=!1,j=!1,ct=null,At=null,Et=null;return{setReversed:function(Tt){if(j!==Tt){let Zt=t.get("EXT_clip_control");Tt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),j=Tt;let ht=Et;Et=null,this.setClear(ht)}},getReversed:function(){return j},setTest:function(Tt){Tt?ut(r.DEPTH_TEST):Lt(r.DEPTH_TEST)},setMask:function(Tt){ct!==Tt&&!H&&(r.depthMask(Tt),ct=Tt)},setFunc:function(Tt){if(j&&(Tt=Vf[Tt]),At!==Tt){switch(Tt){case ya:r.depthFunc(r.NEVER);break;case Sa:r.depthFunc(r.ALWAYS);break;case ba:r.depthFunc(r.LESS);break;case Zs:r.depthFunc(r.LEQUAL);break;case Ea:r.depthFunc(r.EQUAL);break;case Ta:r.depthFunc(r.GEQUAL);break;case js:r.depthFunc(r.GREATER);break;case Ca:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}At=Tt}},setLocked:function(Tt){H=Tt},setClear:function(Tt){Et!==Tt&&(Et=Tt,j&&(Tt=1-Tt),r.clearDepth(Tt))},reset:function(){H=!1,ct=null,At=null,Et=null,j=!1}}}function n(){let H=!1,j=null,ct=null,At=null,Et=null,Tt=null,Zt=null,ht=null,le=null;return{setTest:function(zt){H||(zt?ut(r.STENCIL_TEST):Lt(r.STENCIL_TEST))},setMask:function(zt){j!==zt&&!H&&(r.stencilMask(zt),j=zt)},setFunc:function(zt,Ct,he){(ct!==zt||At!==Ct||Et!==he)&&(r.stencilFunc(zt,Ct,he),ct=zt,At=Ct,Et=he)},setOp:function(zt,Ct,he){(Tt!==zt||Zt!==Ct||ht!==he)&&(r.stencilOp(zt,Ct,he),Tt=zt,Zt=Ct,ht=he)},setLocked:function(zt){H=zt},setClear:function(zt){le!==zt&&(r.clearStencil(zt),le=zt)},reset:function(){H=!1,j=null,ct=null,At=null,Et=null,Tt=null,Zt=null,ht=null,le=null}}}let s=new e,o=new i,a=new n,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],g=null,A=!1,m=null,S=null,_=null,w=null,b=null,x=null,v=null,M=new q(0,0,0),E=0,y=!1,T=null,B=null,C=null,R=null,D=null,L=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=z>=2);let V=null,et={},ot=r.getParameter(r.SCISSOR_BOX),Nt=r.getParameter(r.VIEWPORT),X=new me().fromArray(ot),dt=new me().fromArray(Nt);function bt(H,j,ct,At){let Et=new Uint8Array(4),Tt=r.createTexture();r.bindTexture(H,Tt),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Zt=0;Zt<ct;Zt++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,At,0,r.RGBA,r.UNSIGNED_BYTE,Et):r.texImage2D(j+Zt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Et);return Tt}let Pt={};Pt[r.TEXTURE_2D]=bt(r.TEXTURE_2D,r.TEXTURE_2D,1),Pt[r.TEXTURE_CUBE_MAP]=bt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[r.TEXTURE_2D_ARRAY]=bt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Pt[r.TEXTURE_3D]=bt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(r.DEPTH_TEST),o.setFunc(Zs),St(!1),re(eh),ut(r.CULL_FACE),mt(sn);function ut(H){h[H]!==!0&&(r.enable(H),h[H]=!0)}function Lt(H){h[H]!==!1&&(r.disable(H),h[H]=!1)}function ye(H,j){return H===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===j&&u[r.READ_FRAMEBUFFER]===j?!1:(r.bindFramebuffer(r.FRAMEBUFFER,j),u[r.DRAW_FRAMEBUFFER]=j,u[r.READ_FRAMEBUFFER]=j,!0):u[H]===j?!1:(r.bindFramebuffer(H,j),u[H]=j,!0)}function Jt(H){return H===r.FRAMEBUFFER&&(H=r.DRAW_FRAMEBUFFER),u[H]||null}function ae(H,j){let ct=p,At=!1;if(H){ct=d.get(j),ct===void 0&&(ct=[],d.set(j,ct));let Et=H.textures;if(ct.length!==Et.length||ct[0]!==r.COLOR_ATTACHMENT0){for(let Tt=0,Zt=Et.length;Tt<Zt;Tt++)ct[Tt]=r.COLOR_ATTACHMENT0+Tt;ct.length=Et.length,At=!0}}else ct[0]!==r.BACK&&(ct[0]=r.BACK,At=!0);At&&r.drawBuffers(ct)}function ve(H){return g!==H?(r.useProgram(H),g=H,!0):!1}let nt={[kn]:r.FUNC_ADD,[pf]:r.FUNC_SUBTRACT,[Af]:r.FUNC_REVERSE_SUBTRACT};nt[mf]=r.MIN,nt[gf]=r.MAX;let xt={[vf]:r.ZERO,[as]:r.ONE,[xf]:r.SRC_COLOR,[_o]:r.SRC_ALPHA,[Sf]:r.SRC_ALPHA_SATURATE,[sl]:r.DST_COLOR,[wf]:r.DST_ALPHA,[Mf]:r.ONE_MINUS_SRC_COLOR,[_n]:r.ONE_MINUS_SRC_ALPHA,[yf]:r.ONE_MINUS_DST_COLOR,[_f]:r.ONE_MINUS_DST_ALPHA,[bf]:r.CONSTANT_COLOR,[Ef]:r.ONE_MINUS_CONSTANT_COLOR,[Tf]:r.CONSTANT_ALPHA,[Cf]:r.ONE_MINUS_CONSTANT_ALPHA};function mt(H,j,ct,At,Et,Tt,Zt,ht,le,zt){if(H===sn){A===!0&&(Lt(r.BLEND),A=!1);return}if(A===!1&&(ut(r.BLEND),A=!0),H!==wn){if(H!==m||zt!==y){if((S!==kn||b!==kn)&&(r.blendEquation(r.FUNC_ADD),S=kn,b=kn),zt)switch(H){case os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case wo:r.blendFunc(r.ONE,r.ONE);break;case ih:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case nh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Yt("WebGLState: Invalid blending: ",H);break}else switch(H){case os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case wo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case ih:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",H);break}_=null,w=null,x=null,v=null,M.set(0,0,0),E=0,m=H,y=zt}return}Et=Et||j,Tt=Tt||ct,Zt=Zt||At,(j!==S||Et!==b)&&(r.blendEquationSeparate(nt[j],nt[Et]),S=j,b=Et),(ct!==_||At!==w||Tt!==x||Zt!==v)&&(r.blendFuncSeparate(xt[ct],xt[At],xt[Tt],xt[Zt]),_=ct,w=At,x=Tt,v=Zt),(ht.equals(M)===!1||le!==E)&&(r.blendColor(ht.r,ht.g,ht.b,le),M.copy(ht),E=le),m=H,y=!1}function Dt(H,j){H.side===Se?Lt(r.CULL_FACE):ut(r.CULL_FACE);let ct=H.side===di;j&&(ct=!ct),St(ct),H.blending===os&&H.transparent===!1?mt(sn):mt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let At=H.stencilWrite;a.setTest(At),At&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),de(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ut(r.SAMPLE_ALPHA_TO_COVERAGE):Lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function St(H){T!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),T=H)}function re(H){H!==uf?(ut(r.CULL_FACE),H!==B&&(H===eh?r.cullFace(r.BACK):H===ff?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Lt(r.CULL_FACE),B=H}function Qt(H){H!==C&&(U&&r.lineWidth(H),C=H)}function de(H,j,ct){H?(ut(r.POLYGON_OFFSET_FILL),(R!==j||D!==ct)&&(R=j,D=ct,o.getReversed()&&(j=-j,ct=-ct),r.polygonOffset(j,ct))):Lt(r.POLYGON_OFFSET_FILL)}function xe(H){H?ut(r.SCISSOR_TEST):Lt(r.SCISSOR_TEST)}function Ee(H){H===void 0&&(H=r.TEXTURE0+L-1),V!==H&&(r.activeTexture(H),V=H)}function Q(H,j,ct){ct===void 0&&(V===null?ct=r.TEXTURE0+L-1:ct=V);let At=et[ct];At===void 0&&(At={type:void 0,texture:void 0},et[ct]=At),(At.type!==H||At.texture!==j)&&(V!==ct&&(r.activeTexture(ct),V=ct),r.bindTexture(H,j||Pt[H]),At.type=H,At.texture=j)}function qe(){let H=et[V];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function pe(){try{r.compressedTexImage2D(...arguments)}catch(H){Yt("WebGLState:",H)}}function De(){try{r.compressedTexImage3D(...arguments)}catch(H){Yt("WebGLState:",H)}}function gt(){try{r.texSubImage2D(...arguments)}catch(H){Yt("WebGLState:",H)}}function Qe(){try{r.texSubImage3D(...arguments)}catch(H){Yt("WebGLState:",H)}}function Kt(){try{r.compressedTexSubImage2D(...arguments)}catch(H){Yt("WebGLState:",H)}}function ie(){try{r.compressedTexSubImage3D(...arguments)}catch(H){Yt("WebGLState:",H)}}function N(){try{r.texStorage2D(...arguments)}catch(H){Yt("WebGLState:",H)}}function I(){try{r.texStorage3D(...arguments)}catch(H){Yt("WebGLState:",H)}}function J(){try{r.texImage2D(...arguments)}catch(H){Yt("WebGLState:",H)}}function lt(){try{r.texImage3D(...arguments)}catch(H){Yt("WebGLState:",H)}}function it(H){return f[H]!==void 0?f[H]:r.getParameter(H)}function vt(H,j){f[H]!==j&&(r.pixelStorei(H,j),f[H]=j)}function wt(H){X.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),X.copy(H))}function $(H){dt.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),dt.copy(H))}function tt(H,j){let ct=c.get(j);ct===void 0&&(ct=new WeakMap,c.set(j,ct));let At=ct.get(H);At===void 0&&(At=r.getUniformBlockIndex(j,H.name),r.uniformBlockBinding(j,At,At),ct.set(H,At))}function Mt(H,j,ct){let Et=c.get(j).get(H);l[Et]!==ct&&(r.bindBufferBase(r.UNIFORM_BUFFER,Et,ct),l[Et]=ct)}function Ut(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},f={},V=null,et={},u={},l={},d=new WeakMap,p=[],g=null,A=!1,m=null,S=null,_=null,w=null,b=null,x=null,v=null,M=new q(0,0,0),E=0,y=!1,T=null,B=null,C=null,R=null,D=null,X.set(0,0,r.canvas.width,r.canvas.height),dt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ut,disable:Lt,bindFramebuffer:ye,getBoundFramebuffer:Jt,drawBuffers:ae,useProgram:ve,setBlending:mt,setMaterial:Dt,setFlipSided:St,setCullFace:re,setLineWidth:Qt,setPolygonOffset:de,setScissorTest:xe,activeTexture:Ee,bindTexture:Q,unbindTexture:qe,compressedTexImage2D:pe,compressedTexImage3D:De,texImage2D:J,texImage3D:lt,pixelStorei:vt,getParameter:it,updateUBOMapping:tt,uniformBlockBinding:Mt,texStorage2D:N,texStorage3D:I,texSubImage2D:gt,texSubImage3D:Qe,compressedTexSubImage2D:Kt,compressedTexSubImage3D:ie,scissor:wt,viewport:$,reset:Ut}}function mv(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,g=new FinalizationRegistry(N=>p.delete(N)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,I){return A?new OffscreenCanvas(N,I):er("canvas")}function S(N,I,J){let lt=1,it=ie(N);if((it.width>J||it.height>J)&&(lt=J/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let vt=Math.floor(lt*it.width),wt=Math.floor(lt*it.height);u===void 0&&(u=m(vt,wt));let $=I?m(vt,wt):u;return $.width=vt,$.height=wt,$.getContext("2d").drawImage(N,0,0,vt,wt),Vt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+vt+"x"+wt+")."),$}else return"data"in N&&Vt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),N;return N}function _(N){return N.type===Si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function w(N){r.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(N,I,J,lt,it,vt=!1){if(N!==null){if(r[N]!==void 0)return r[N];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let wt;lt&&(wt=t.get("EXT_texture_norm16"),wt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=I;if(I===r.RED&&(J===r.FLOAT&&($=r.R32F),J===r.HALF_FLOAT&&($=r.R16F),J===r.UNSIGNED_BYTE&&($=r.R8),J===r.UNSIGNED_SHORT&&wt&&($=wt.R16_EXT),J===r.SHORT&&wt&&($=wt.R16_SNORM_EXT)),I===r.RED_INTEGER&&(J===r.UNSIGNED_BYTE&&($=r.R8UI),J===r.UNSIGNED_SHORT&&($=r.R16UI),J===r.UNSIGNED_INT&&($=r.R32UI),J===r.BYTE&&($=r.R8I),J===r.SHORT&&($=r.R16I),J===r.INT&&($=r.R32I)),I===r.RG&&(J===r.FLOAT&&($=r.RG32F),J===r.HALF_FLOAT&&($=r.RG16F),J===r.UNSIGNED_BYTE&&($=r.RG8),J===r.UNSIGNED_SHORT&&wt&&($=wt.RG16_EXT),J===r.SHORT&&wt&&($=wt.RG16_SNORM_EXT)),I===r.RG_INTEGER&&(J===r.UNSIGNED_BYTE&&($=r.RG8UI),J===r.UNSIGNED_SHORT&&($=r.RG16UI),J===r.UNSIGNED_INT&&($=r.RG32UI),J===r.BYTE&&($=r.RG8I),J===r.SHORT&&($=r.RG16I),J===r.INT&&($=r.RG32I)),I===r.RGB_INTEGER&&(J===r.UNSIGNED_BYTE&&($=r.RGB8UI),J===r.UNSIGNED_SHORT&&($=r.RGB16UI),J===r.UNSIGNED_INT&&($=r.RGB32UI),J===r.BYTE&&($=r.RGB8I),J===r.SHORT&&($=r.RGB16I),J===r.INT&&($=r.RGB32I)),I===r.RGBA_INTEGER&&(J===r.UNSIGNED_BYTE&&($=r.RGBA8UI),J===r.UNSIGNED_SHORT&&($=r.RGBA16UI),J===r.UNSIGNED_INT&&($=r.RGBA32UI),J===r.BYTE&&($=r.RGBA8I),J===r.SHORT&&($=r.RGBA16I),J===r.INT&&($=r.RGBA32I)),I===r.RGB&&(J===r.UNSIGNED_SHORT&&wt&&($=wt.RGB16_EXT),J===r.SHORT&&wt&&($=wt.RGB16_SNORM_EXT),J===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),J===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),I===r.RGBA){let tt=vt?Wr:we.getTransfer(it);J===r.FLOAT&&($=r.RGBA32F),J===r.HALF_FLOAT&&($=r.RGBA16F),J===r.UNSIGNED_BYTE&&($=tt===Ce?r.SRGB8_ALPHA8:r.RGBA8),J===r.UNSIGNED_SHORT&&wt&&($=wt.RGBA16_EXT),J===r.SHORT&&wt&&($=wt.RGBA16_SNORM_EXT),J===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),J===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(N,I){let J;return N?I===null||I===rn||I===Cs?J=r.DEPTH24_STENCIL8:I===Si?J=r.DEPTH32F_STENCIL8:I===gr&&(J=r.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===rn||I===Cs?J=r.DEPTH_COMPONENT24:I===Si?J=r.DEPTH_COMPONENT32F:I===gr&&(J=r.DEPTH_COMPONENT16),J}function M(N,I){return _(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ge&&N.minFilter!==Xe?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function E(N){let I=new WeakRef(N);i.get(N).__ref=I,p.add(I),g.register(N,I,I)}function y(N){let I=i.get(N).__ref;I!==void 0&&(p.delete(I),g.unregister(I))}function T(N){C(N.target)}function B(N){R(N.target)}function C(N){N.removeEventListener("dispose",T),y(N),L(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function R(N){N.removeEventListener("dispose",B),y(N),z(N)}function D(){for(let N of p){let I=N.deref();I!==void 0&&(I.isRenderTarget===!0?R(I):C(I))}p.clear(),f.clear()}function L(N){let I=i.get(N);if(I.__webglInit===void 0)return;let J=N.source,lt=d.get(J);if(lt){let it=lt[I.__cacheKey];it.usedTimes--,it.usedTimes===0&&U(N),Object.keys(lt).length===0&&d.delete(J)}i.remove(N)}function U(N){let I=i.get(N);r.deleteTexture(I.__webglTexture);let J=N.source,lt=d.get(J);delete lt[I.__cacheKey],o.memory.textures--}function z(N){let I=i.get(N);I.__depthDisposeCallback&&I.__depthDisposeCallback();let J=N.depthTexture;if(J&&J.renderTarget===N&&C(J),N.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(I.__webglFramebuffer[it]))for(let vt=0;vt<I.__webglFramebuffer[it].length;vt++)r.deleteFramebuffer(I.__webglFramebuffer[it][vt]);else r.deleteFramebuffer(I.__webglFramebuffer[it]);I.__webglDepthbuffer&&r.deleteRenderbuffer(I.__webglDepthbuffer[it])}else{if(Array.isArray(I.__webglFramebuffer))for(let it=0;it<I.__webglFramebuffer.length;it++)r.deleteFramebuffer(I.__webglFramebuffer[it]);else r.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&r.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&r.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let it=0;it<I.__webglColorRenderbuffer.length;it++)I.__webglColorRenderbuffer[it]&&r.deleteRenderbuffer(I.__webglColorRenderbuffer[it]);I.__webglDepthRenderbuffer&&r.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let lt=N.textures;for(let it=0,vt=lt.length;it<vt;it++){let wt=i.get(lt[it]);wt.__webglTexture&&(r.deleteTexture(wt.__webglTexture),o.memory.textures--),i.remove(lt[it])}i.remove(N)}let k=0;function V(){k=0}function et(){return k}function ot(N){k=N}function Nt(){let N=k;return N>=n.maxTextures&&Vt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,N}function X(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.mipmapsAutoUpdate),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function dt(N,I){let J=i.get(N);if(N.isVideoTexture&&Qe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let lt=N.image;if(lt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(J,N,I);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,J.__webglTexture,r.TEXTURE0+I)}function bt(N,I){let J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){mt(J,N,I);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,J.__webglTexture,r.TEXTURE0+I)}function Pt(N,I){let J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){mt(J,N,I);return}e.bindTexture(r.TEXTURE_3D,J.__webglTexture,r.TEXTURE0+I)}function ut(N,I){let J=i.get(N);if(N.version>0&&J.__version!==N.version){Dt(J,N,I);return}e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+I)}let Lt={[pn]:r.REPEAT,[fn]:r.CLAMP_TO_EDGE,[$s]:r.MIRRORED_REPEAT},ye={[Ge]:r.NEAREST,[ol]:r.NEAREST_MIPMAP_NEAREST,[fh]:r.NEAREST_MIPMAP_LINEAR,[Xe]:r.LINEAR,[If]:r.LINEAR_MIPMAP_NEAREST,[Ji]:r.LINEAR_MIPMAP_LINEAR},Jt={[Uf]:r.NEVER,[yh]:r.ALWAYS,[Nf]:r.LESS,[wh]:r.LEQUAL,[Ff]:r.EQUAL,[_h]:r.GEQUAL,[Of]:r.GREATER,[Hf]:r.NOTEQUAL};function ae(N,I){let J=I.magFilter,lt=I.minFilter;if(I.type===Si&&I.format!==An&&I.format!==yn&&t.has("OES_texture_float_linear")===!1&&((J!==Ge||lt!==Ge&&lt!==ol)&&dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ge,lt=lt!==Ge&&lt!==Xe&&I.mipmaps.length>0?ol:Ge),r.texParameteri(N,r.TEXTURE_WRAP_S,Lt[I.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,Lt[I.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,Lt[I.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,ye[J]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,ye[lt]),I.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,Jt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Ge||I.minFilter!==fh&&I.minFilter!==Ji||I.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");r.texParameterf(N,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,n.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function ve(N,I){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",T),E(I));let lt=I.source,it=d.get(lt);it===void 0&&(it={},d.set(lt,it));let vt=X(I);if(vt!==N.__cacheKey){it[vt]===void 0&&(it[vt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,J=!0),it[vt].usedTimes++;let wt=it[N.__cacheKey];wt!==void 0&&(it[N.__cacheKey].usedTimes--,wt.usedTimes===0&&U(I)),N.__cacheKey=vt,N.__webglTexture=it[vt].texture}return J}function nt(N,I,J){return Math.floor(Math.floor(N/J)/I)}function xt(N,I,J,lt){let vt=N.updateRanges;if(vt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,I.width,I.height,J,lt,I.data);else{vt.sort((Ut,H)=>Ut.start-H.start);let wt=0;for(let Ut=1;Ut<vt.length;Ut++){let H=vt[wt],j=vt[Ut],ct=H.start+H.count,At=nt(j.start,I.width,4),Et=nt(H.start,I.width,4);j.start<=ct+1&&At===Et&&nt(j.start+j.count-1,I.width,4)===At?H.count=Math.max(H.count,j.start+j.count-H.start):(++wt,vt[wt]=j)}vt.length=wt+1;let $=e.getParameter(r.UNPACK_ROW_LENGTH),tt=e.getParameter(r.UNPACK_SKIP_PIXELS),Mt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,I.width);for(let Ut=0,H=vt.length;Ut<H;Ut++){let j=vt[Ut],ct=Math.floor(j.start/4),At=Math.ceil(j.count/4),Et=ct%I.width,Tt=Math.floor(ct/I.width),Zt=At,ht=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(r.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(r.TEXTURE_2D,0,Et,Tt,Zt,ht,J,lt,I.data)}N.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,$),e.pixelStorei(r.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(r.UNPACK_SKIP_ROWS,Mt)}}function mt(N,I,J){let lt=r.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(lt=r.TEXTURE_2D_ARRAY),I.isData3DTexture&&(lt=r.TEXTURE_3D);let it=ve(N,I),vt=I.source;e.bindTexture(lt,N.__webglTexture,r.TEXTURE0+J);let wt=i.get(vt);if(vt.version!==wt.__version||it===!0){if(e.activeTexture(r.TEXTURE0+J),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let ht=we.getPrimaries(we.workingColorSpace),le=I.colorSpace===Oi?null:we.getPrimaries(I.colorSpace),zt=I.colorSpace===Oi||ht===le?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(r.UNPACK_ALIGNMENT,I.unpackAlignment);let tt=S(I.image,!1,n.maxTextureSize);tt=Kt(I,tt);let Mt=s.convert(I.format,I.colorSpace),Ut=s.convert(I.type),H=x(I.internalFormat,Mt,Ut,I.normalized,I.colorSpace,I.isVideoTexture);ae(lt,I);let j,ct=I.mipmaps,At=I.isVideoTexture!==!0,Et=wt.__version===void 0||it===!0,Tt=vt.dataReady,Zt=M(I,tt);if(I.isDepthTexture)H=v(I.format===yn,I.type),Et&&(At?e.texStorage2D(r.TEXTURE_2D,1,H,tt.width,tt.height):e.texImage2D(r.TEXTURE_2D,0,H,tt.width,tt.height,0,Mt,Ut,null));else if(I.isDataTexture)if(ct.length>0){At&&Et&&e.texStorage2D(r.TEXTURE_2D,Zt,H,ct[0].width,ct[0].height);for(let ht=0,le=ct.length;ht<le;ht++)j=ct[ht],At?Tt&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,j.width,j.height,Mt,Ut,j.data):e.texImage2D(r.TEXTURE_2D,ht,H,j.width,j.height,0,Mt,Ut,j.data);I.generateMipmaps=!1}else At?(Et&&e.texStorage2D(r.TEXTURE_2D,Zt,H,tt.width,tt.height),Tt&&xt(I,tt,Mt,Ut)):e.texImage2D(r.TEXTURE_2D,0,H,tt.width,tt.height,0,Mt,Ut,tt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){At&&Et&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Zt,H,ct[0].width,ct[0].height,tt.depth);for(let ht=0,le=ct.length;ht<le;ht++)if(j=ct[ht],I.format!==ni)if(Mt!==null)if(At){if(Tt)if(I.layerUpdates.size>0){let zt=Ph(j.width,j.height,I.format,I.type);for(let Ct of I.layerUpdates){let he=j.data.subarray(Ct*zt/j.data.BYTES_PER_ELEMENT,(Ct+1)*zt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,Ct,j.width,j.height,1,Mt,he)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,tt.depth,Mt,j.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ht,H,j.width,j.height,tt.depth,0,j.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Tt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,tt.depth,Mt,Ut,j.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ht,H,j.width,j.height,tt.depth,0,Mt,Ut,j.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{At&&Et&&e.texStorage2D(r.TEXTURE_2D,Zt,H,ct[0].width,ct[0].height);for(let ht=0,le=ct.length;ht<le;ht++)j=ct[ht],I.format!==ni?Mt!==null?At?Tt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ht,0,0,j.width,j.height,Mt,j.data):e.compressedTexImage2D(r.TEXTURE_2D,ht,H,j.width,j.height,0,j.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Tt&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,j.width,j.height,Mt,Ut,j.data):e.texImage2D(r.TEXTURE_2D,ht,H,j.width,j.height,0,Mt,Ut,j.data)}else if(I.isDataArrayTexture)if(At){if(Et&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Zt,H,tt.width,tt.height,tt.depth),Tt)if(I.layerUpdates.size>0){let ht=Ph(tt.width,tt.height,I.format,I.type);for(let le of I.layerUpdates){let zt=tt.data.subarray(le*ht/tt.data.BYTES_PER_ELEMENT,(le+1)*ht/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,le,tt.width,tt.height,1,Mt,Ut,zt)}I.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,Mt,Ut,tt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,H,tt.width,tt.height,tt.depth,0,Mt,Ut,tt.data);else if(I.isData3DTexture)At?(Et&&e.texStorage3D(r.TEXTURE_3D,Zt,H,tt.width,tt.height,tt.depth),Tt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,Mt,Ut,tt.data)):e.texImage3D(r.TEXTURE_3D,0,H,tt.width,tt.height,tt.depth,0,Mt,Ut,tt.data);else if(I.isFramebufferTexture){if(Et)if(At)e.texStorage2D(r.TEXTURE_2D,Zt,H,tt.width,tt.height);else{let ht=tt.width,le=tt.height;for(let zt=0;zt<Zt;zt++)e.texImage2D(r.TEXTURE_2D,zt,H,ht,le,0,Mt,Ut,null),ht>>=1,le>>=1}}else if(I.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ht=r.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ht){ht.appendChild(tt),f.add(I),ht.onpaint=he=>{let Ze=he.changedElements;for(let Ki of f)Ze.includes(Ki.image)&&(Ki.needsUpdate=!0)},ht.requestPaint();return}let le;try{le=ht.getElementImageDefaultSize(tt)}catch(he){if(he.name!=="InvalidStateError")throw he;ht.requestPaint();return}let zt=Math.ceil(le.width),Ct=Math.ceil(le.height);if(zt===0||Ct===0)return;(Et||N.__width!==zt||N.__height!==Ct)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,zt,Ct,0,r.RGBA,r.UNSIGNED_BYTE,null),N.__width=zt,N.__height=Ct),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,tt,{width:zt,height:Ct}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ct.length>0){if(At&&Et){let ht=ie(ct[0]);e.texStorage2D(r.TEXTURE_2D,Zt,H,ht.width,ht.height)}for(let ht=0,le=ct.length;ht<le;ht++)j=ct[ht],At?Tt&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,Mt,Ut,j):e.texImage2D(r.TEXTURE_2D,ht,H,Mt,Ut,j);I.generateMipmaps=!1}else if(At){if(Et){let ht=ie(tt);e.texStorage2D(r.TEXTURE_2D,Zt,H,ht.width,ht.height)}Tt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Ut,tt)}else e.texImage2D(r.TEXTURE_2D,0,H,Mt,Ut,tt);_(I)&&I.mipmapsAutoUpdate===!0&&w(lt),wt.__version=vt.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function Dt(N,I,J){if(I.image.length!==6)return;let lt=ve(N,I),it=I.source;e.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+J);let vt=i.get(it);if(it.version!==vt.__version||lt===!0){e.activeTexture(r.TEXTURE0+J);let wt=we.getPrimaries(we.workingColorSpace),$=I.colorSpace===Oi?null:we.getPrimaries(I.colorSpace),tt=I.colorSpace===Oi||wt===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Mt=I.isCompressedTexture||I.image[0].isCompressedTexture,Ut=I.image[0]&&I.image[0].isDataTexture,H=[];for(let Ct=0;Ct<6;Ct++)!Mt&&!Ut?H[Ct]=S(I.image[Ct],!0,n.maxCubemapSize):H[Ct]=Ut?I.image[Ct].image:I.image[Ct],H[Ct]=Kt(I,H[Ct]);let j=H[0],ct=s.convert(I.format,I.colorSpace),At=s.convert(I.type),Et=x(I.internalFormat,ct,At,I.normalized,I.colorSpace),Tt=I.isVideoTexture!==!0,Zt=vt.__version===void 0||lt===!0,ht=it.dataReady,le=M(I,j);ae(r.TEXTURE_CUBE_MAP,I);let zt;if(I.isDepthTexture){if(Et=v(I.format===yn,I.type),Zt)if(Tt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,Et,j.width,j.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Et,j.width,j.height,0,ct,At,null)}else if(Mt){Tt&&Zt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,le,Et,j.width,j.height);for(let Ct=0;Ct<6;Ct++){zt=H[Ct].mipmaps;for(let he=0;he<zt.length;he++){let Ze=zt[he];I.format!==ni?ct!==null?Tt?ht&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,0,0,Ze.width,Ze.height,ct,Ze.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,Et,Ze.width,Ze.height,0,Ze.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,0,0,Ze.width,Ze.height,ct,At,Ze.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,Et,Ze.width,Ze.height,0,ct,At,Ze.data)}}}else{if(zt=I.mipmaps,Tt&&Zt){zt.length>0&&le++;let Ct=ie(H[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,le,Et,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ut){Tt?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,H[Ct].width,H[Ct].height,ct,At,H[Ct].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Et,H[Ct].width,H[Ct].height,0,ct,At,H[Ct].data);for(let he=0;he<zt.length;he++){let Ki=zt[he].image[Ct].image;Tt?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,0,0,Ki.width,Ki.height,ct,At,Ki.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,Et,Ki.width,Ki.height,0,ct,At,Ki.data)}}else{Tt?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ct,At,H[Ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Et,ct,At,H[Ct]);for(let he=0;he<zt.length;he++){let Ze=zt[he];Tt?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,0,0,ct,At,Ze.image[Ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,Et,ct,At,Ze.image[Ct])}}}_(I)&&I.mipmapsAutoUpdate===!0&&w(r.TEXTURE_CUBE_MAP),vt.__version=it.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function St(N,I,J,lt,it,vt){let wt=s.convert(J.format,J.colorSpace),$=s.convert(J.type),tt=x(J.internalFormat,wt,$,J.normalized,J.colorSpace),Mt=i.get(I),Ut=i.get(J);if(Ut.__renderTarget=I,!Mt.__hasExternalTextures){let H=Math.max(1,I.width>>vt),j=Math.max(1,I.height>>vt);it===r.TEXTURE_3D||it===r.TEXTURE_2D_ARRAY?e.texImage3D(it,vt,tt,H,j,I.depth,0,wt,$,null):e.texImage2D(it,vt,tt,H,j,0,wt,$,null)}e.bindFramebuffer(r.FRAMEBUFFER,N),gt(I)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,lt,it,Ut.__webglTexture,0,De(I)):(it===r.TEXTURE_2D||it>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,lt,it,Ut.__webglTexture,vt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function re(N,I,J){if(r.bindRenderbuffer(r.RENDERBUFFER,N),I.depthBuffer){let lt=I.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,vt=v(I.stencilBuffer,it),wt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;gt(I)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,De(I),vt,I.width,I.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,De(I),vt,I.width,I.height):r.renderbufferStorage(r.RENDERBUFFER,vt,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,N)}else{let lt=I.textures;for(let it=0;it<lt.length;it++){let vt=lt[it],wt=s.convert(vt.format,vt.colorSpace),$=s.convert(vt.type),tt=x(vt.internalFormat,wt,$,vt.normalized,vt.colorSpace);gt(I)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,De(I),tt,I.width,I.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,De(I),tt,I.width,I.height):r.renderbufferStorage(r.RENDERBUFFER,tt,I.width,I.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Qt(N,I,J){let lt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(I.depthTexture);it.__renderTarget=I;let vt=lt?I.depthTexture.image[0]:I.depthTexture.image;(!it.__webglTexture||vt.width!==I.width||vt.height!==I.height)&&(vt.width=I.width,vt.height=I.height,I.depthTexture.needsUpdate=!0),lt?ut(I.depthTexture,0):dt(I.depthTexture,0);let wt=it.__webglTexture,$=De(I),tt=lt?r.TEXTURE_CUBE_MAP_POSITIVE_X+J:r.TEXTURE_2D,Mt=I.depthTexture.format===yn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(I.depthTexture.format===An)gt(I)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,tt,wt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,Mt,tt,wt,0);else if(I.depthTexture.format===yn)gt(I)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,tt,wt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,Mt,tt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(N){let I=i.get(N),J=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let lt=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),lt){let it=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),I.__depthDisposeCallback=it}I.__boundDepthTexture=lt}if(N.depthTexture&&!I.__autoAllocateDepthBuffer)if(J)for(let lt=0;lt<6;lt++)Qt(I.__webglFramebuffer[lt],N,lt);else N.texture.mipmaps.length>0?Qt(I.__webglFramebuffer[0],N,0):Qt(I.__webglFramebuffer,N,0);else if(J){I.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(r.FRAMEBUFFER,I.__webglFramebuffer[lt]),I.__webglDepthbuffer[lt]===void 0)I.__webglDepthbuffer[lt]=r.createRenderbuffer(),re(I.__webglDepthbuffer[lt],N,!1);else{let it=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=I.__webglDepthbuffer[lt];r.bindRenderbuffer(r.RENDERBUFFER,vt),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,vt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=r.createRenderbuffer(),re(I.__webglDepthbuffer,N,!1);else{let it=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=I.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,vt),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,vt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function xe(N,I,J){let lt=i.get(N);I!==void 0&&St(lt.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),J!==void 0&&de(N)}function Ee(N){let I=N.texture,J=i.get(N),lt=i.get(I);N.addEventListener("dispose",B),E(N);let it=N.textures,vt=N.isWebGLCubeRenderTarget===!0,wt=it.length>1;if(wt||(lt.__webglTexture===void 0&&(lt.__webglTexture=r.createTexture()),lt.__version=I.version,o.memory.textures++),vt){J.__webglFramebuffer=[];for(let $=0;$<6;$++)if(I.mipmaps.length>0){J.__webglFramebuffer[$]=[];for(let tt=0;tt<I.mipmaps.length;tt++)J.__webglFramebuffer[$][tt]=r.createFramebuffer()}else J.__webglFramebuffer[$]=r.createFramebuffer()}else{if(I.mipmaps.length>0){J.__webglFramebuffer=[];for(let $=0;$<I.mipmaps.length;$++)J.__webglFramebuffer[$]=r.createFramebuffer()}else J.__webglFramebuffer=r.createFramebuffer();if(wt)for(let $=0,tt=it.length;$<tt;$++){let Mt=i.get(it[$]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=r.createTexture(),o.memory.textures++)}if(N.samples>0&&gt(N)===!1){J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let $=0;$<it.length;$++){let tt=it[$];J.__webglColorRenderbuffer[$]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,J.__webglColorRenderbuffer[$]);let Mt=s.convert(tt.format,tt.colorSpace),Ut=s.convert(tt.type),H=x(tt.internalFormat,Mt,Ut,tt.normalized,tt.colorSpace,N.isXRRenderTarget===!0),j=De(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,j,H,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,J.__webglColorRenderbuffer[$])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),re(J.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(vt){e.bindTexture(r.TEXTURE_CUBE_MAP,lt.__webglTexture),ae(r.TEXTURE_CUBE_MAP,I);for(let $=0;$<6;$++)if(I.mipmaps.length>0)for(let tt=0;tt<I.mipmaps.length;tt++)St(J.__webglFramebuffer[$][tt],N,I,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,tt);else St(J.__webglFramebuffer[$],N,I,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);_(I)?w(r.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let $=0,tt=it.length;$<tt;$++){let Mt=it[$],Ut=i.get(Mt),H=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(H=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(H,Ut.__webglTexture),ae(H,Mt),St(J.__webglFramebuffer,N,Mt,r.COLOR_ATTACHMENT0+$,H,0),_(Mt)&&w(H)}e.unbindTexture()}else{let $=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&($=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture($,lt.__webglTexture),ae($,I),I.mipmaps.length>0)for(let tt=0;tt<I.mipmaps.length;tt++)St(J.__webglFramebuffer[tt],N,I,r.COLOR_ATTACHMENT0,$,tt);else St(J.__webglFramebuffer,N,I,r.COLOR_ATTACHMENT0,$,0);_(I)?w($):I.mipmaps.length>0&&r.texParameteri($,r.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&de(N)}function Q(N){let I=N.textures;for(let J=0,lt=I.length;J<lt;J++){let it=I[J];if(_(it)&&it.mipmapsAutoUpdate===!0){let vt=b(N),wt=i.get(it).__webglTexture;e.bindTexture(vt,wt),w(vt),e.unbindTexture()}}}let qe=[];function pe(N){if(N.samples>0){if(gt(N)===!1){let I=N.textures,J=N.width,lt=N.height,it=r.COLOR_BUFFER_BIT,vt=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=i.get(N),$=I.length>1;if($)for(let Mt=0;Mt<I.length;Mt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<I.length;Mt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(it|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(it|=r.STENCIL_BUFFER_BIT)),$){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let Ut=i.get(I[Mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ut,0)}r.blitFramebuffer(0,0,J,lt,0,0,J,lt,it,r.NEAREST),l===!0&&(qe.length=0,qe.push(r.COLOR_ATTACHMENT0+Mt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&qe.push(vt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),$)for(let Mt=0;Mt<I.length;Mt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let Ut=i.get(I[Mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,Ut,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let I=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[I])}}}function De(N){return Math.min(n.maxSamples,N.samples)}function gt(N){let I=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Qe(N){let I=o.render.frame;h.get(N)!==I&&(h.set(N,I),N.update())}function Kt(N,I){let J=N.colorSpace,lt=N.format,it=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==Jr&&J!==Oi&&(we.getTransfer(J)===Ce?(lt!==ni||it!==Ri)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",J)),I}function ie(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=V,this.getTextureUnits=et,this.setTextureUnits=ot,this.setTexture2D=dt,this.setTexture2DArray=bt,this.setTexture3D=Pt,this.setTextureCube=ut,this.rebindTextures=xe,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=St,this.useMultisampledRTT=gt,this.dispose=D}function gv(r,t){function e(i,n=Oi){let s,o=we.getTransfer(n);if(i===Ri)return r.UNSIGNED_BYTE;if(i===ll)return r.UNSIGNED_SHORT_4_4_4_4;if(i===cl)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Ah)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===mh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===dh)return r.BYTE;if(i===ph)return r.SHORT;if(i===gr)return r.UNSIGNED_SHORT;if(i===al)return r.INT;if(i===rn)return r.UNSIGNED_INT;if(i===Si)return r.FLOAT;if(i===We)return r.HALF_FLOAT;if(i===gh)return r.ALPHA;if(i===vh)return r.RGB;if(i===ni)return r.RGBA;if(i===An)return r.DEPTH_COMPONENT;if(i===yn)return r.DEPTH_STENCIL;if(i===hl)return r.RED;if(i===ul)return r.RED_INTEGER;if(i===cs)return r.RG;if(i===fl)return r.RG_INTEGER;if(i===dl)return r.RGBA_INTEGER;if(i===bo||i===Eo||i===To||i===Co)if(o===Ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===bo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===To)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===bo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===To)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Co)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pl||i===Al||i===ml||i===gl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ml)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vl||i===xl||i===Ml||i===wl||i===_l||i===Bo||i===yl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vl||i===xl)return o===Ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ml)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===wl)return s.COMPRESSED_R11_EAC;if(i===_l)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Bo)return s.COMPRESSED_RG11_EAC;if(i===yl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sl||i===bl||i===El||i===Tl||i===Cl||i===Bl||i===Rl||i===Il||i===Pl||i===Dl||i===Ll||i===Ul||i===Nl||i===Fl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===El)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ll)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ul)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ol||i===Hl||i===kl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ol)return o===Ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zl||i===Gl||i===Ro||i===Ql)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===zl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ro)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new no(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ne({vertexShader:vv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Be(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends mn{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,g=typeof XRWebGLBinding<"u",A=new Kh,m={},S=e.getContextAttributes(),_=null,w=null,b=[],x=[],v=new rt,M=null,E=null,y=new li;y.viewport=new me;let T=new li;T.viewport=new me;let B=[y,T],C=new il,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let dt=b[X];return dt===void 0&&(dt=new rr,b[X]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(X){let dt=b[X];return dt===void 0&&(dt=new rr,b[X]=dt),dt.getGripSpace()},this.getHand=function(X){let dt=b[X];return dt===void 0&&(dt=new rr,b[X]=dt),dt.getHandSpace()};function L(X){let dt=x.indexOf(X.inputSource);if(dt===-1)return;let bt=b[dt];bt!==void 0&&(bt.update(X.inputSource,X.frame,c||o),bt.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",z);for(let X=0;X<b.length;X++){let dt=x[X];dt!==null&&(x[X]=null,b[X].disconnect(dt))}R=null,D=null,A.reset();for(let X in m)delete m[X];if(t.setRenderTarget(_),d=null,u=null,f=null,n=null,w=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),E!==null){let X=E.camera;X.fov=E.fov,X.zoom=E.zoom,X.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",U),n.addEventListener("inputsourceschange",z),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Pt=null,ut=null;S.depth&&(ut=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=S.stencil?yn:An,Pt=S.stencil?Cs:rn);let Lt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Lt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Je(u.textureWidth,u.textureHeight,{format:ni,type:Ri,depthTexture:new Fn(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,bt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Je(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Nt.setContext(n),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function z(X){for(let dt=0;dt<X.removed.length;dt++){let bt=X.removed[dt],Pt=x.indexOf(bt);Pt>=0&&(x[Pt]=null,b[Pt].disconnect(bt))}for(let dt=0;dt<X.added.length;dt++){let bt=X.added[dt],Pt=x.indexOf(bt);if(Pt===-1){for(let Lt=0;Lt<b.length;Lt++)if(Lt>=x.length){x.push(bt),Pt=Lt;break}else if(x[Lt]===null){x[Lt]=bt,Pt=Lt;break}if(Pt===-1)break}let ut=b[Pt];ut&&ut.connect(bt)}}function k(X,dt){dt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(dt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let dt=X.near,bt=X.far;A.texture!==null&&(A.depthNear>0&&(dt=A.depthNear),A.depthFar>0&&(bt=A.depthFar)),C.near=T.near=y.near=dt,C.far=T.far=y.far=bt,(R!==C.near||D!==C.far)&&(n.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,D=C.far),C.layers.mask=X.layers.mask|6,y.layers.mask=C.layers.mask&-5,T.layers.mask=C.layers.mask&-3;let Pt=X.parent,ut=C.cameras;k(C,Pt);for(let Lt=0;Lt<ut.length;Lt++)k(ut[Lt],Pt);C.projectionMatrix.copy(y.projectionMatrix),C.projectionMatrixInverse.copy(y.projectionMatrixInverse),E===null&&X.isPerspectiveCamera&&(E={camera:X,fov:X.fov,zoom:X.zoom}),V(X,C,Pt)};function V(X,dt,bt){bt===null?X.matrix.copy(dt.matrixWorld):(X.matrix.copy(bt.matrixWorld),X.matrix.invert(),X.matrix.multiply(dt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(dt.projectionMatrix),X.projectionMatrixInverse.copy(dt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=nr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(C)},this.getCameraTexture=function(X){return m[X]};let et=null;function ot(X,dt){if(h=dt.getViewerPose(c||o),p=dt,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let Pt=!1;bt.length!==C.cameras.length&&(C.cameras.length=0,Pt=!0);for(let Jt=0;Jt<bt.length;Jt++){let ae=bt[Jt],ve=null;if(d!==null)ve=d.getViewport(ae);else{let xt=f.getViewSubImage(u,ae);ve=xt.viewport,Jt===0&&(t.setRenderTargetTextures(w,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(w))}let nt=B[Jt];nt===void 0&&(nt=new li,nt.layers.enable(Jt),nt.viewport=new me,B[Jt]=nt),nt.matrix.fromArray(ae.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ae.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ve.x,ve.y,ve.width,ve.height),Jt===0&&(C.matrix.copy(nt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Pt===!0&&C.cameras.push(nt)}let ut=n.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let Jt=f.getDepthInformation(bt[0]);Jt&&Jt.isValid&&Jt.texture&&A.init(Jt,n.renderState)}if(ut&&ut.includes("camera-access")&&g){t.state.unbindTexture(),f=i.getBinding();for(let Jt=0;Jt<bt.length;Jt++){let ae=bt[Jt].camera;if(ae){let ve=m[ae];ve||(ve=new no,m[ae]=ve);let nt=f.getCameraImage(ae);ve.sourceTexture=nt}}}}for(let bt=0;bt<b.length;bt++){let Pt=x[bt],ut=b[bt];Pt!==null&&ut!==void 0&&ut.update(Pt,dt,c||o)}et&&et(X,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),p=null}let Nt=new wd;Nt.setAnimationLoop(ot),this.setAnimationLoop=function(X){et=X},this.dispose=function(){}}},Mv=new jt,Id=new se;Id.set(-1,0,0,0,1,0,0,0,1);function wv(r,t){function e(A,m){A.matrixAutoUpdate===!0&&A.updateMatrix(),m.value.copy(A.matrix)}function i(A,m){m.color.getRGB(A.fogColor.value,Bh(r)),m.isFog?(A.fogNear.value=m.near,A.fogFar.value=m.far):m.isFogExp2&&(A.fogDensity.value=m.density)}function n(A,m,S,_,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(A,m):m.isMeshLambertMaterial?(s(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(A,m),f(A,m)):m.isMeshPhongMaterial?(s(A,m),h(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(A,m),u(A,m),m.isMeshPhysicalMaterial&&d(A,m,w)):m.isMeshMatcapMaterial?(s(A,m),p(A,m)):m.isMeshDepthMaterial?s(A,m):m.isMeshDistanceMaterial?(s(A,m),g(A,m)):m.isMeshNormalMaterial?s(A,m):m.isLineBasicMaterial?(o(A,m),m.isLineDashedMaterial&&a(A,m)):m.isPointsMaterial?l(A,m,S,_):m.isSpriteMaterial?c(A,m):m.isShadowMaterial?(A.color.value.copy(m.color),A.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(A,m){A.opacity.value=m.opacity,m.color&&A.diffuse.value.copy(m.color),m.emissive&&A.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(A.map.value=m.map,e(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.bumpMap&&(A.bumpMap.value=m.bumpMap,e(m.bumpMap,A.bumpMapTransform),A.bumpScale.value=m.bumpScale,m.side===di&&(A.bumpScale.value*=-1)),m.normalMap&&(A.normalMap.value=m.normalMap,e(m.normalMap,A.normalMapTransform),A.normalScale.value.copy(m.normalScale),m.side===di&&A.normalScale.value.negate()),m.displacementMap&&(A.displacementMap.value=m.displacementMap,e(m.displacementMap,A.displacementMapTransform),A.displacementScale.value=m.displacementScale,A.displacementBias.value=m.displacementBias),m.emissiveMap&&(A.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,A.emissiveMapTransform)),m.specularMap&&(A.specularMap.value=m.specularMap,e(m.specularMap,A.specularMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest);let S=t.get(m),_=S.envMap,w=S.envMapRotation;_&&(A.envMap.value=_,A.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(w)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(Id),A.reflectivity.value=m.reflectivity,A.ior.value=m.ior,A.refractionRatio.value=m.refractionRatio),m.lightMap&&(A.lightMap.value=m.lightMap,A.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,A.lightMapTransform)),m.aoMap&&(A.aoMap.value=m.aoMap,A.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,A.aoMapTransform))}function o(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,m.map&&(A.map.value=m.map,e(m.map,A.mapTransform))}function a(A,m){A.dashSize.value=m.dashSize,A.totalSize.value=m.dashSize+m.gapSize,A.scale.value=m.scale}function l(A,m,S,_){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.size.value=m.size*S,A.scale.value=_*.5,m.map&&(A.map.value=m.map,e(m.map,A.uvTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function c(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.rotation.value=m.rotation,m.map&&(A.map.value=m.map,e(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function h(A,m){A.specular.value.copy(m.specular),A.shininess.value=Math.max(m.shininess,1e-4)}function f(A,m){m.gradientMap&&(A.gradientMap.value=m.gradientMap)}function u(A,m){A.metalness.value=m.metalness,m.metalnessMap&&(A.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,A.metalnessMapTransform)),A.roughness.value=m.roughness,m.roughnessMap&&(A.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,A.roughnessMapTransform)),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)}function d(A,m,S){A.ior.value=m.ior,m.diffuseRoughness>0&&(A.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),m.sheen>0&&(A.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),A.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(A.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,A.sheenColorMapTransform)),m.sheenRoughnessMap&&(A.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,A.sheenRoughnessMapTransform))),m.clearcoat>0&&(A.clearcoat.value=m.clearcoat,A.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(A.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,A.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(A.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===di&&A.clearcoatNormalScale.value.negate())),m.dispersion>0&&(A.dispersion.value=m.dispersion),m.retroreflectivity>0&&(A.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(A.iridescence.value=m.iridescence,A.iridescenceIOR.value=m.iridescenceIOR,A.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(A.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,A.iridescenceMapTransform)),m.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),m.transmission>0&&(A.transmission.value=m.transmission,A.transmissionSamplerMap.value=S.texture,A.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(A.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,A.transmissionMapTransform)),A.thickness.value=m.thickness,m.thicknessMap&&(A.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=m.attenuationDistance,A.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(A.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(A.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=m.specularIntensity,A.specularColor.value.copy(m.specularColor),m.specularColorMap&&(A.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,A.specularColorMapTransform)),m.specularIntensityMap&&(A.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,A.specularIntensityMapTransform))}function p(A,m){m.matcap&&(A.matcap.value=m.matcap)}function g(A,m){let S=t.get(m).light;A.referencePosition.value.setFromMatrixPosition(S.matrixWorld),A.nearDistance.value=S.shadow.camera.near,A.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function _v(r,t,e,i){let n={},s={};function o(S,_){let w=_.program;i.uniformBlockBinding(S,w,n[S.id])}function a(S,_){let w=n[S.id];w===void 0&&(p(S),w=l(S),n[S.id]=w,S.addEventListener("dispose",A));let b=_.program;i.updateUBOMapping(S,b);let x=t.render.frame;s[S.id]!==x&&(c(S),s[S.id]=x)}function l(S){let _=r.createBuffer(),w=S.__size,b=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,w,b),r.bindBuffer(r.UNIFORM_BUFFER,null),_}function c(S){let _=n[S.id],w=S.uniforms,b=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let x=0,v=w.length;x<v;x++){let M=w[x];if(Array.isArray(M))for(let E=0,y=M.length;E<y;E++)h(M[E],x,E,b);else h(M,x,0,b)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(S,_,w,b){if(u(S,_,w,b)===!0){let x=S.__offset,v=S.value;if(Array.isArray(v)){let M=0;for(let E=0;E<v.length;E++){let y=v[E],T=g(y,!0);f(y,S.__data,M),M+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,S.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,x,S.__data)}}function f(S,_,w){typeof S=="number"||typeof S=="boolean"?_[w]=S:S.isMatrix3?(_[w]=S.elements[0],_[w+1]=S.elements[1],_[w+2]=S.elements[2],_[w+3]=0,_[w+4]=S.elements[3],_[w+5]=S.elements[4],_[w+6]=S.elements[5],_[w+7]=0,_[w+8]=S.elements[6],_[w+9]=S.elements[7],_[w+10]=S.elements[8],_[w+11]=0):ArrayBuffer.isView(S)?_.set(S.subarray(0,_.length-w),w):S.toArray(_,w)}function u(S,_,w,b){let x=S.value,v=_+"_"+w;if(Array.isArray(x)){b[v]===void 0&&(b[v]=[]);let M=b[v],E=!1;for(let y=0;y<x.length;y++)d(x[y],M,y)===!0&&(E=!0);return E}return d(x,b,v)}function d(S,_,w){if(_[w]===void 0)return typeof S=="number"||typeof S=="boolean"?_[w]=S:ArrayBuffer.isView(S)?_[w]=S.slice():_[w]=S.clone(),!0;{let b=_[w];if(typeof S=="number"||typeof S=="boolean"){if(b!==S)return _[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(b.equals(S)===!1)return b.copy(S),!0}}return!1}function p(S){let _=S.uniforms,w=0,b=16;for(let v=0,M=_.length;v<M;v++){let E=Array.isArray(_[v])?_[v]:[_[v]];for(let y=0,T=E.length;y<T;y++){let B=E[y],C=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(_[v])||Array.isArray(B.value),D=w;for(let U=0,z=C.length;U<z;U++){let k=C[U],V=g(k,R),et=w%b,ot=et%V.boundary,Nt=et+ot;w+=ot,Nt!==0&&b-Nt<V.storage&&(w+=b-Nt),U===0&&(D=w),w+=V.storage}let L=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new L((w-D)/Float32Array.BYTES_PER_ELEMENT),B.__offset=D}}let x=w%b;return x>0&&(w+=b-x),S.__size=w,S.__cache={},this}function g(S,_){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",S),_===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function A(S){let _=S.target;_.removeEventListener("dispose",A),r.deleteBuffer(n[_.id]),delete n[_.id],delete s[_.id]}function m(){for(let S in n)r.deleteBuffer(n[S]);n={},s={}}return{bind:o,update:a,dispose:m}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function Sv(){return Sn===null&&(Sn=new Li(yv,16,16,cs,We),Sn.name="DFG_LUT",Sn.minFilter=Xe,Sn.magFilter=Xe,Sn.wrapS=fn,Sn.wrapT=fn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var Mr=class{constructor(t={}){let{canvas:e=zf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ri}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=d,A=new Set([dl,fl,ul]),m=new Set([Ri,rn,gr,Cs,ll,cl]),S=new Uint32Array(4),_=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,v=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1,B=null,C=null,R=null,D=null;this._outputColorSpace=ke;let L=0,U=0,z=null,k=-1,V=null,et=new me,ot=new me,Nt=null,X=new q(0),dt=0,bt=e.width,Pt=e.height,ut=1,Lt=null,ye=null,Jt=new me(0,0,bt,Pt),ae=new me(0,0,bt,Pt),ve=!1,nt=new ts,xt=new Da,mt=!1,Dt=!1,St=new jt,re=new O,Qt=new me,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ee(){return z===null?ut:1}let Q=i;function qe(P,G){return e.getContext(P,G)}let pe,De,gt,Qe,Kt,ie,N,I,J,lt,it,vt,wt,$,tt,Mt,Ut,H,j,ct,At,Et,Tt;try{let P={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),Q===null){let G="webgl2";if(Q=qe(G,P),Q===null)throw qe(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(P){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Yt("WebGLRenderer: "+P.message),P}function Zt(){pe=new Ug(Q),pe.init(),At=new gv(Q,pe),De=new Sg(Q,pe,t,At),gt=new Av(Q,pe),De.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),C=Q.createFramebuffer(),R=Q.createFramebuffer(),D=Q.createFramebuffer(),Qe=new Og(Q),Kt=new ev,ie=new mv(Q,pe,gt,Kt,De,At,Qe),N=new Lg(y),I=new FA(Q),Et=new _g(Q,I),J=new Ng(Q,I,Qe,Et),lt=new kg(Q,J,I,Et,Qe),H=new Hg(Q,De,ie),tt=new bg(Kt),it=new tv(y,N,pe,De,Et,tt),vt=new wv(y,Kt),wt=new nv,$=new cv(pe),Ut=new wg(y,N,gt,lt,p,l),Mt=new pv(y,lt,De),Tt=new _v(Q,Qe,De,gt),j=new yg(Q,pe,Qe),ct=new Fg(Q,pe,Qe),Qe.programs=it.programs,y.capabilities=De,y.extensions=pe,y.properties=Kt,y.renderLists=wt,y.shadowMap=Mt,y.state=gt,y.info=Qe}g!==Ri&&(E=new Gg(g,e.width,e.height,a,n,s));let ht=new Xh(y,Q);this.xr=ht,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let P=pe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=pe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(P){P===void 0||P===ut||(ut=P,this.setSize(bt,Pt,!1))},this.getSize=function(P){return P.set(bt,Pt)},this.setSize=function(P,G,Z=!0){if(ht.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=P,Pt=G,e.width=Math.floor(P*ut),e.height=Math.floor(G*ut),Z===!0&&(e.style.width=P+"px",e.style.height=G+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(bt*ut,Pt*ut).floor()},this.setDrawingBufferSize=function(P,G,Z){bt=P,Pt=G,ut=Z,e.width=Math.floor(P*Z),e.height=Math.floor(G*Z),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,G)},this.setEffects=function(P){if(g===Ri){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let G=0;G<P.length;G++)if(P[G].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(et)},this.getViewport=function(P){return P.copy(Jt)},this.setViewport=function(P,G,Z,W){P.isVector4?Jt.set(P.x,P.y,P.z,P.w):Jt.set(P,G,Z,W),gt.viewport(et.copy(Jt).multiplyScalar(Ee()).round())},this.getScissor=function(P){return P.copy(ae)},this.setScissor=function(P,G,Z,W){P.isVector4?ae.set(P.x,P.y,P.z,P.w):ae.set(P,G,Z,W),gt.scissor(ot.copy(ae).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(P){gt.setScissorTest(ve=P)},this.setOpaqueSort=function(P){Lt=P},this.setTransparentSort=function(P){ye=P},this.getClearColor=function(P){return P.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,Z=!0){let W=0;if(P){let K=!1;if(z!==null){let _t=z.texture.format;K=A.has(_t)}if(K){let _t=z.texture.type,Ft=m.has(_t),yt=Ut.getClearColor(),Rt=Ut.getClearAlpha(),Wt=yt.r,ee=yt.g,Me=yt.b;Ft?(S[0]=Wt,S[1]=ee,S[2]=Me,S[3]=Rt,Q.clearBufferuiv(Q.COLOR,0,S)):(_[0]=Wt,_[1]=ee,_[2]=Me,_[3]=Rt,Q.clearBufferiv(Q.COLOR,0,_))}else W|=Q.COLOR_BUFFER_BIT}G&&(W|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&Q.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),B=P},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),E!==null&&E.dispose(),Ut.dispose(),wt.dispose(),$.dispose(),ie.dispose(),Kt.dispose(),N.dispose(),lt.dispose(),J.dispose(),Et.dispose(),Tt.dispose(),it.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",fu),ht.removeEventListener("sessionend",du),ds.stop()};function le(P){P.preventDefault(),bh("WebGLRenderer: Context Lost."),T=!0}function zt(){bh("WebGLRenderer: Context Restored."),T=!1;let P=Qe.autoReset,G=Mt.enabled,Z=Mt.autoUpdate,W=Mt.needsUpdate,K=Mt.type;Zt(),Qe.autoReset=P,Mt.enabled=G,Mt.autoUpdate=Z,Mt.needsUpdate=W,Mt.type=K}function Ct(P){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function he(P){let G=P.target;G.removeEventListener("dispose",he),Ze(G)}function Ze(P){Ki(P),Kt.remove(P)}function Ki(P){let G=Kt.get(P).programs;G!==void 0&&(G.forEach(function(Z){it.releaseProgram(Z)}),(P.isShaderMaterial||P.isNodeMaterial)&&it.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,Z,W,K,_t){G===null&&(G=de);let Ft=K.isMesh&&K.matrixWorld.determinantAffine()<0,yt=rp(P,G,Z,W,K);gt.setMaterial(W,Ft);let Rt=Z.index,Wt=1;if(W.wireframe===!0){if(Rt=J.getWireframeAttribute(Z),Rt===void 0)return;Wt=2}let ee=Z.drawRange,Me=Z.attributes.position,kt=ee.start*Wt,Ae=(ee.start+ee.count)*Wt;_t!==null&&(kt=Math.max(kt,_t.start*Wt),Ae=Math.min(Ae,(_t.start+_t.count)*Wt)),Rt!==null?(kt=Math.max(kt,0),Ae=Math.min(Ae,Rt.count)):Me!=null&&(kt=Math.max(kt,0),Ae=Math.min(Ae,Me.count));let Ve=Ae-kt;if(Ve<0||Ve===1/0)return;Et.setup(K,W,yt,Z,Rt);let Fe,Le=j;if(Rt!==null&&(Fe=I.get(Rt),Le=ct,Le.setIndex(Fe)),K.isMesh)W.wireframe===!0?(gt.setLineWidth(W.wireframeLinewidth*Ee()),Le.setMode(Q.LINES)):Le.setMode(Q.TRIANGLES);else if(K.isLine){let pi=W.linewidth;pi===void 0&&(pi=1),gt.setLineWidth(pi*Ee()),K.isLineSegments?Le.setMode(Q.LINES):K.isLineLoop?Le.setMode(Q.LINE_LOOP):Le.setMode(Q.LINE_STRIP)}else K.isPoints?Le.setMode(Q.POINTS):K.isSprite&&Le.setMode(Q.TRIANGLES);if(K.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Le.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let pi=K._multiDrawStarts,Ot=K._multiDrawCounts,wi=K._multiDrawCount,Te=Rt?I.get(Rt).bytesPerElement:1,ps=Kt.get(W).currentProgram.getUniforms();for(let Ai=0;Ai<wi;Ai++)ps.setValue(Q,"_gl_DrawID",Ai),Le.render(pi[Ai]/Te,Ot[Ai])}else if(K.isInstancedMesh)Le.renderInstances(kt,Ve,K.count);else if(Z.isInstancedBufferGeometry){let pi=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ot=Math.min(Z.instanceCount,pi);Le.renderInstances(kt,Ve,Ot)}else Le.render(kt,Ve)};function uu(P,G,Z,W){B!==null&&P.isNodeMaterial&&B.setObject(W,P),mt===!0&&tt.setState(P,Z,!1),P.transparent===!0&&P.side===Se&&P.forceSinglePass===!1?(P.side=di,P.needsUpdate=!0,Ir(P,G,W),P.side=rs,P.needsUpdate=!0,Ir(P,G,W),P.side=Se):Ir(P,G,W)}this.compile=function(P,G,Z=null){Z===null&&(Z=P),B!==null&&B.renderStart(P,G,Z),x=$.get(Z),x.init(G),M.push(x),Z.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),P!==Z&&P.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights(),B!==null&&B.updateLights(x.state.lightsArray),Dt=this.localClippingEnabled,mt=tt.init(this.clippingPlanes,Dt),mt===!0&&tt.setGlobalState(this.clippingPlanes,G),B!==null&&Mt.render(x.state.shadowsArray,Z,G);let W=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let _t=K.material;if(_t)if(Array.isArray(_t))for(let Ft=0;Ft<_t.length;Ft++){let yt=_t[Ft];uu(yt,Z,G,K),W.add(yt)}else uu(_t,Z,G,K),W.add(_t)}),x=M.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(P,G,Z=null){let W=this.compile(P,G,Z);return new Promise(K=>{function _t(){if(W.forEach(function(Ft){let Rt=Kt.get(Ft).currentProgram;(Rt===void 0||Rt.isReady())&&W.delete(Ft)}),W.size===0){K(P);return}setTimeout(_t,10)}pe.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let pc=null;function np(P){pc&&pc(P)}function fu(){ds.stop()}function du(){ds.start()}let ds=new wd;ds.setAnimationLoop(np),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(P){pc=P,ht.setAnimationLoop(P),P===null?ds.stop():ds.start()},ht.addEventListener("sessionstart",fu),ht.addEventListener("sessionend",du),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;B!==null&&B.renderStart(P,G);let Z=ht.enabled===!0&&ht.isPresenting===!0,W=E!==null&&(z===null||Z)&&E.begin(y,z);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(G),G=ht.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,G,z),x=$.get(P,M.length),x.init(G),x.state.textureUnits=ie.getTextureUnits(),M.push(x),St.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?xt.setFromArrayCamera(G):nt.setFromProjectionMatrix(St,Qi,G.reversedDepth),Dt=this.localClippingEnabled,mt=tt.init(this.clippingPlanes,Dt),b=wt.get(P,v.length),b.init(),v.push(b),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Ft=y.xr.getDepthSensingMesh();Ft!==null&&Ac(Ft,G,-1/0,y.sortObjects)}Ac(P,G,0,y.sortObjects),b.finish(),B!==null&&B.updateLights(x.state.lightsArray),y.sortObjects===!0&&b.sort(Lt,ye),xe=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,xe&&Ut.addToRenderList(b,P),this.info.autoReset===!0&&this.info.reset(),mt===!0&&tt.beginShadows();let K=x.state.shadowsArray;if(Mt.render(K,P,G),mt===!0&&tt.endShadows(),(W&&E.hasRenderPass())===!1){let Ft=b.opaque,yt=b.transmissive;if(x.setupLights(),G.isArrayCamera){let Rt=G.cameras;if(yt.length>0)for(let Wt=0,ee=Rt.length;Wt<ee;Wt++){let Me=Rt[Wt];Au(Ft,yt,P,Me)}xe&&Ut.render(P);for(let Wt=0,ee=Rt.length;Wt<ee;Wt++){let Me=Rt[Wt];pu(b,P,Me,Me.viewport)}}else yt.length>0&&Au(Ft,yt,P,G),xe&&Ut.render(P),pu(b,P,G)}z!==null&&U===0&&(ie.updateMultisampleRenderTarget(z),ie.updateRenderTargetMipmap(z)),W&&E.end(y),P.isScene===!0&&P.onAfterRender(y,P,G),Et.resetDefaultState(),k=-1,V=null,M.pop(),M.length>0?(x=M[M.length-1],ie.setTextureUnits(x.state.textureUnits),mt===!0&&tt.setGlobalState(y.clippingPlanes,x.state.camera)):x=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,B!==null&&B.renderEnd()};function Ac(P,G,Z,W){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)x.pushLight(P),P.castShadow&&x.pushShadow(P);else if(P.isSprite){let Ft=G.isArrayCamera?xt:nt;if(!P.frustumCulled||P.intersectsFrustum(Ft)){W&&Qt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(St);let yt=lt.update(P),Rt=P.material;Rt.visible&&b.push(P,yt,Rt,Z,Qt.z,null,G)}}else if(P.isMesh||P.isLine||P.isPoints){let Ft=G.isArrayCamera?xt:nt;if(!P.frustumCulled||P.intersectsFrustum(Ft)){let yt=lt.update(P),Rt=P.material;if(W&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Qt.copy(P.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Qt.copy(yt.boundingSphere.center)),Qt.applyMatrix4(P.matrixWorld).applyMatrix4(St)),Array.isArray(Rt)){let Wt=yt.groups;for(let ee=0,Me=Wt.length;ee<Me;ee++){let kt=Wt[ee],Ae=Rt[kt.materialIndex];Ae&&Ae.visible&&b.push(P,yt,Ae,Z,Qt.z,kt,G)}}else Rt.visible&&b.push(P,yt,Rt,Z,Qt.z,null,G)}}}let _t=P.children;for(let Ft=0,yt=_t.length;Ft<yt;Ft++)Ac(_t[Ft],G,Z,W)}function pu(P,G,Z,W){let{opaque:K,transmissive:_t,transparent:Ft}=P;x.setupLightsView(Z),mt===!0&&tt.setGlobalState(y.clippingPlanes,Z),W&&gt.viewport(et.copy(W)),K.length>0&&zo(K,G,Z),_t.length>0&&zo(_t,G,Z),Ft.length>0&&zo(Ft,G,Z),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Au(P,G,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[W.id]===void 0){let kt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[W.id]=new Je(1,1,{generateMipmaps:!0,type:kt?We:Ri,minFilter:Ji,samples:Math.max(4,De.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let _t=x.state.transmissionRenderTarget[W.id],Ft=W.viewport||et;_t.setSize(Ft.z*y.transmissionResolutionScale,Ft.w*y.transmissionResolutionScale);let yt=y.getRenderTarget(),Rt=y.getActiveCubeFace(),Wt=y.getActiveMipmapLevel();y.setRenderTarget(_t),y.getClearColor(X),dt=y.getClearAlpha(),dt<1&&y.setClearColor(16777215,.5),y.clear(),xe&&Ut.render(Z);let ee=y.toneMapping;y.toneMapping=Bi;let Me=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),x.setupLightsView(W),mt===!0&&tt.setGlobalState(y.clippingPlanes,W),zo(P,Z,W),ie.updateMultisampleRenderTarget(_t),ie.updateRenderTargetMipmap(_t),pe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Ae=0,Ve=G.length;Ae<Ve;Ae++){let Fe=G[Ae],{object:Le,geometry:pi,material:Ot,group:wi}=Fe;if(Ot.side===Se&&Le.layers.test(W.layers)){let Te=Ot.side;Ot.side=di,Ot.needsUpdate=!0,mu(Le,Z,W,pi,Ot,wi),Ot.side=Te,Ot.needsUpdate=!0,kt=!0}}kt===!0&&(ie.updateMultisampleRenderTarget(_t),ie.updateRenderTargetMipmap(_t))}y.setRenderTarget(yt,Rt,Wt),y.setClearColor(X,dt),Me!==void 0&&(W.viewport=Me),y.toneMapping=ee}function zo(P,G,Z){let W=G.isScene===!0?G.overrideMaterial:null;for(let K=0,_t=P.length;K<_t;K++){let Ft=P[K],{object:yt,geometry:Rt,group:Wt}=Ft,ee=Ft.material;ee.allowOverride===!0&&W!==null&&(ee=W),yt.layers.test(Z.layers)&&mu(yt,G,Z,Rt,ee,Wt)}}function mu(P,G,Z,W,K,_t){B!==null&&K.isNodeMaterial&&B.setObject(P,K),P.onBeforeRender(y,G,Z,W,K,_t),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(y,G,Z,W,P,_t),K.transparent===!0&&K.side===Se&&K.forceSinglePass===!1?(K.side=di,K.needsUpdate=!0,y.renderBufferDirect(Z,G,W,K,P,_t),K.side=rs,K.needsUpdate=!0,y.renderBufferDirect(Z,G,W,K,P,_t),K.side=Se):y.renderBufferDirect(Z,G,W,K,P,_t),P.onAfterRender(y,G,Z,W,K,_t)}function gu(P){let G=0;for(let Z of P)Z.texture!==null&&G++;return G}function Ir(P,G,Z){G.isScene!==!0&&(G=de);let W=Kt.get(P),K=x.state.lights,_t=x.state.shadowsArray,Ft=K.state.version,yt=it.getParameters(P,K.state,_t,G,Z,x.state.lightProbeGridArray),Rt=it.getProgramCacheKey(yt),Wt=W.programs;W.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?G.environment:null,W.fog=G.fog;let ee=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;W.envMap=N.get(P.envMap||W.environment,ee),W.envMapRotation=W.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",he),Wt=new Map,W.programs=Wt,W.programVariants=new Map);let Me=Wt.get(Rt);if(Me!==void 0){if(W.currentProgram===Me&&W.lightsStateVersion===Ft)return xu(P,yt),Me}else yt.uniforms=it.getUniforms(P),B!==null&&P.isNodeMaterial&&B.build(P,Z,yt),P.onBeforeCompile(yt,y),Me=it.acquireProgram(yt,Rt),Wt.set(Rt,Me),W.uniforms=yt.uniforms;let kt=W.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(kt.clippingPlanes=tt.uniform),xu(P,yt),W.needsLights=ap(P),W.lightsStateVersion=Ft,W.needsLights&&(kt.ambientLightColor.value=K.state.ambient,kt.sunLights.value=K.state.sun,kt.sunLightShadows.value=K.state.sunShadow,kt.directionalLights.value=K.state.directional,kt.directionalLightShadows.value=K.state.directionalShadow,kt.spotLights.value=K.state.spot,kt.spotLightShadows.value=K.state.spotShadow,kt.rectAreaLights.value=K.state.rectArea,kt.ltc_1.value=K.state.rectAreaLTC1,kt.ltc_2.value=K.state.rectAreaLTC2,kt.pointLights.value=K.state.point,kt.pointLightShadows.value=K.state.pointShadow,kt.hemisphereLights.value=K.state.hemi,kt.sunShadowMatrix.value=K.state.sunShadowMatrix,kt.sunShadowCascade.value=K.state.sunShadowCascade,kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,kt.spotLightMatrix.value=K.state.spotLightMatrix,kt.spotLightMap.value=K.state.spotLightMap,kt.pointShadowMatrix.value=K.state.pointShadowMatrix),W.numLightProbeGrids=gu(x.state.lightProbeGridArray),W.currentProgram=Me,W.uniformsList=null,Me}function sp(P,G,Z,W,K){let _t=Kt.get(P),Ft=_t.currentProgram.id+","+W+","+K,yt=_t.programVariants.get(Ft);return yt===void 0?(yt=Ir(P,G,Z),_t.programVariants.set(Ft,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=W,_t.toneMapping=K),yt}function vu(P){if(P.uniformsList===null){let G=P.currentProgram.getUniforms();P.uniformsList=vr.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function xu(P,G){let Z=Kt.get(P);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function rp(P,G,Z,W,K){G.isScene!==!0&&(G=de),ie.resetTextureUnits();let _t=G.fog,Ft=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?G.environment:null,yt=z===null?y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:we.workingColorSpace,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Wt=N.get(W.envMap||Ft,Rt),ee=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Me=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),kt=!!Z.morphAttributes.position,Ae=!!Z.morphAttributes.normal,Ve=!!Z.morphAttributes.color,Fe=Bi;W.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Fe=y.toneMapping);let Le=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pi=Le!==void 0?Le.length:0,Ot=Kt.get(W),wi=x.state.lights;if(mt===!0&&(Dt===!0||P!==V)){let Oe=P===V&&W.id===k;tt.setState(W,P,Oe)}let Te=!1,ps=!1;W.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==wi.state.version||K.isBatchedMesh&&Ot.batching===!1||!K.isBatchedMesh&&Ot.batching===!0||K.isBatchedMesh&&Ot.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ot.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ot.instancing===!1||!K.isInstancedMesh&&Ot.instancing===!0||K.isSkinnedMesh&&Ot.skinning===!1||!K.isSkinnedMesh&&Ot.skinning===!0||K.isInstancedMesh&&Ot.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ot.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ot.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ot.instancingMorph===!1&&K.morphTexture!==null||Ot.envMap!==Wt||W.fog===!0&&Ot.fog!==_t||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==tt.numPlanes||Ot.numIntersection!==tt.numIntersection)||Ot.vertexAlphas!==ee||Ot.vertexTangents!==Me||Ot.morphTargets!==kt||Ot.morphNormals!==Ae||Ot.morphColors!==Ve||Ot.morphTargetsCount!==pi||Ot.numLightProbeGrids!==gu(x.state.lightProbeGridArray)?Te=!0:(Ot.outputColorSpace!==yt||Ot.toneMapping!==Fe)&&(ps=!0):(Te=!0,Ot.__version=W.version);let Ai=Ot.currentProgram;(Te===!0||ps===!0)&&(Ai=ps===!0?sp(W,G,K,yt,Fe):Ir(W,G,K),B&&W.isNodeMaterial&&B.onUpdateProgram(W,Ai,Ot));let Go=!1,Xn=!1,As=!1,be=Ai.getUniforms(),ai=Ot.uniforms;if(gt.useProgram(Ai.program)&&(Go=!0,Xn=!0,As=!0),W.id!==k&&(k=W.id,Xn=!0),Go||V!==P){gt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),be.setValue(Q,"projectionMatrix",P.projectionMatrix),be.setValue(Q,"viewMatrix",P.matrixWorldInverse);let ei=be.map.cameraPosition;ei!==void 0&&ei.setValue(Q,re.setFromMatrixPosition(P.matrixWorld)),De.logarithmicDepthBuffer&&be.setValue(Q,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&be.setValue(Q,"isOrthographic",P.isOrthographicCamera===!0),V!==P&&(V=P,Xn=!0,As=!0)}if(Ot.needsLights&&(wi.state.sunShadowMap.length>0&&be.setValue(Q,"sunShadowMap",wi.state.sunShadowMap,ie),wi.state.directionalShadowMap.length>0&&be.setValue(Q,"directionalShadowMap",wi.state.directionalShadowMap,ie),wi.state.spotShadowMap.length>0&&be.setValue(Q,"spotShadowMap",wi.state.spotShadowMap,ie),wi.state.pointShadowMap.length>0&&be.setValue(Q,"pointShadowMap",wi.state.pointShadowMap,ie)),K.isSkinnedMesh){be.setOptional(Q,K,"bindMatrix"),be.setOptional(Q,K,"bindMatrixInverse");let Oe=K.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),be.setValue(Q,"boneTexture",Oe.boneTexture,ie))}K.isBatchedMesh&&(be.setOptional(Q,K,"batchingTexture"),be.setValue(Q,"batchingTexture",K._matricesTexture,ie),be.setOptional(Q,K,"batchingIdTexture"),be.setValue(Q,"batchingIdTexture",K._indirectTexture,ie),be.setOptional(Q,K,"batchingColorTexture"),K._colorsTexture!==null&&be.setValue(Q,"batchingColorTexture",K._colorsTexture,ie));let Xi=Z.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&H.update(K,Z,Ai),(Xn||Ot.receiveShadow!==K.receiveShadow)&&(Ot.receiveShadow=K.receiveShadow,be.setValue(Q,"receiveShadow",K.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&G.environment!==null&&(ai.envMapIntensity.value=G.environmentIntensity),ai.dfgLUT!==void 0&&(ai.dfgLUT.value=Sv()),Xn){if(be.setValue(Q,"toneMappingExposure",y.toneMappingExposure),Ot.needsLights&&op(ai,As),_t&&W.fog===!0&&vt.refreshFogUniforms(ai,_t),vt.refreshMaterialUniforms(ai,W,ut,Pt,x.state.transmissionRenderTarget[P.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Oe=w,ei=0;for(let cn of x.state.lightProbeGridArray)cn.texture!==null&&(Oe.textures[ei]=cn.texture,Oe.min[ei]=cn.boundingBox.min,Oe.max[ei]=cn.boundingBox.max,Oe.resolution[ei]=cn.resolution,Oe.intensity[ei]=cn.intensity,ei++);for(let cn in Oe)Oe[cn].length=ei;ai.probesSH.value=Oe.textures,ai.probesMin.value=Oe.min,ai.probesMax.value=Oe.max,ai.probesResolution.value=Oe.resolution,ai.probesIntensity.value=Oe.intensity}vr.upload(Q,vu(Ot),ai,ie)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(vr.upload(Q,vu(Ot),ai,ie),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&be.setValue(Q,"center",K.center),be.setValue(Q,"modelViewMatrix",K.modelViewMatrix),be.setValue(Q,"normalMatrix",K.normalMatrix),be.setValue(Q,"modelMatrix",K.matrixWorld),W.uniformsGroups!==void 0){let Oe=W.uniformsGroups;for(let ei=0,cn=Oe.length;ei<cn;ei++){let wu=Oe[ei];Tt.update(wu,Ai),Tt.bind(wu,Ai)}}return Ai}function op(P,G){P.ambientLightColor.needsUpdate=G,P.sunLights.needsUpdate=G,P.sunLightShadows.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function ap(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(P,G,Z){let W=Kt.get(P);W.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Kt.get(P.texture).__webglTexture=G,Kt.get(P.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){let Z=Kt.get(P);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,Z=0){z=P,L=G,U=Z;let W=null,K=!1,_t=!1;if(P){let yt=Kt.get(P);if(yt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(Q.FRAMEBUFFER,yt.__webglFramebuffer),et.copy(P.viewport),ot.copy(P.scissor),Nt=P.scissorTest,gt.viewport(et),gt.scissor(ot),gt.setScissorTest(Nt),k=-1;return}else if(yt.__webglFramebuffer===void 0)ie.setupRenderTarget(P);else if(yt.__hasExternalTextures)ie.rebindTextures(P,Kt.get(P.texture).__webglTexture,Kt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ee=P.depthTexture;if(yt.__boundDepthTexture!==ee){if(ee!==null&&Kt.has(ee)&&(P.width!==ee.image.width||P.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(P)}}let Rt=P.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(_t=!0);let Wt=Kt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Wt[G])?W=Wt[G][Z]:W=Wt[G],K=!0):P.samples>0&&ie.useMultisampledRTT(P)===!1?W=Kt.get(P).__webglMultisampledFramebuffer:Array.isArray(Wt)?W=Wt[Z]:W=Wt,et.copy(P.viewport),ot.copy(P.scissor),Nt=P.scissorTest}else et.copy(Jt).multiplyScalar(ut).round(),ot.copy(ae).multiplyScalar(ut).round(),Nt=ve;if(Z!==0&&(W=C),gt.bindFramebuffer(Q.FRAMEBUFFER,W)&&gt.drawBuffers(P,W),gt.viewport(et),gt.scissor(ot),gt.setScissorTest(Nt),K){let yt=Kt.get(P.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+G,yt.__webglTexture,Z)}else if(_t){let yt=G;for(let Rt=0;Rt<P.textures.length;Rt++){let Wt=Kt.get(P.textures[Rt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Rt,Wt.__webglTexture,Z,yt)}}else if(P!==null&&Z!==0){let yt=Kt.get(P.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,yt.__webglTexture,Z)}k=-1};function Mu(P){let G=Kt.get(P);return(G.__readFormat!==P.format||G.__readType!==P.type)&&(G.__readFormat=P.format,G.__readType=P.type,G.__formatReadable=De.textureFormatReadable(P.format),G.__typeReadable=De.textureTypeReadable(P.type)),G}this.readRenderTargetPixels=function(P,G,Z,W,K,_t,Ft,yt=0){if(!(P&&P.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Kt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(Rt=Rt[Ft]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Wt=gt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Rt);try{let ee=P.textures[yt],Me=ee.format,kt=ee.type;P.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+yt);let Ae=Mu(ee);if(Ae.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-W&&Z>=0&&Z<=P.height-K&&Q.readPixels(G,Z,W,K,At.convert(Me),At.convert(kt),_t)}finally{gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,G,Z,W,K,_t,Ft,yt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Kt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(Rt=Rt[Ft]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(G>=0&&G<=P.width-W&&Z>=0&&Z<=P.height-K){let Wt=gt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Rt);let ee=P.textures[yt],Me=ee.format,kt=ee.type;P.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+yt);let Ae=Mu(ee);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ve),Q.bufferData(Q.PIXEL_PACK_BUFFER,_t.byteLength,Q.STREAM_READ),Q.readPixels(G,Z,W,K,At.convert(Me),At.convert(kt),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Wt);let Fe=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Qf(Q,Fe,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ve),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,_t),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Ve),Q.deleteSync(Fe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,Z=0){let W=Math.pow(2,-Z),K=Math.floor(P.image.width*W),_t=Math.floor(P.image.height*W),Ft=G!==null?G.x:0,yt=G!==null?G.y:0;ie.setTexture2D(P,0),gt.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,Z,0,0,Ft,yt,K,_t),gt.unbindTexture()},this.copyTextureToTexture=function(P,G,Z=null,W=null,K=0,_t=0){let Ft,yt,Rt,Wt,ee,Me,kt,Ae,Ve,Fe=P.isCompressedTexture?P.mipmaps[_t]:P.image;if(Z!==null)Ft=Z.max.x-Z.min.x,yt=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Wt=Z.min.x,ee=Z.min.y,Me=Z.isBox3?Z.min.z:0;else{let be=Math.pow(2,-K);Ft=Math.floor(P.width*be),yt=Math.floor(P.height*be),P.isDataArrayTexture?Rt=Fe.depth:P.isData3DTexture?Rt=Math.floor(Fe.depth*be):Rt=1,Wt=0,ee=0,Me=0}W!==null?(kt=W.x,Ae=W.y,Ve=W.z):(kt=0,Ae=0,Ve=0);let Le=At.convert(G.format),pi=At.convert(G.type),Ot;G.isData3DTexture?(ie.setTexture3D(G,0),Ot=Q.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ie.setTexture2DArray(G,0),Ot=Q.TEXTURE_2D_ARRAY):(ie.setTexture2D(G,0),Ot=Q.TEXTURE_2D),gt.activeTexture(Q.TEXTURE0),gt.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,G.flipY),gt.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),gt.pixelStorei(Q.UNPACK_ALIGNMENT,G.unpackAlignment);let wi=gt.getParameter(Q.UNPACK_ROW_LENGTH),Te=gt.getParameter(Q.UNPACK_IMAGE_HEIGHT),ps=gt.getParameter(Q.UNPACK_SKIP_PIXELS),Ai=gt.getParameter(Q.UNPACK_SKIP_ROWS),Go=gt.getParameter(Q.UNPACK_SKIP_IMAGES);gt.pixelStorei(Q.UNPACK_ROW_LENGTH,Fe.width),gt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Fe.height),gt.pixelStorei(Q.UNPACK_SKIP_PIXELS,Wt),gt.pixelStorei(Q.UNPACK_SKIP_ROWS,ee),gt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Me);let Xn=P.isDataArrayTexture||P.isData3DTexture,As=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){let be=Kt.get(P),ai=Kt.get(G),Xi=Kt.get(be.__renderTarget),Oe=Kt.get(ai.__renderTarget);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,Xi.__webglFramebuffer),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let ei=0;ei<Rt;ei++)Xn&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Kt.get(P).__webglTexture,K,Me+ei),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Kt.get(G).__webglTexture,_t,Ve+ei)),Q.blitFramebuffer(Wt,ee,Wt+Ft,ee+yt,kt,Ae,kt+Ft,Ae+yt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||Kt.has(P)){let be=Kt.get(P),ai=Kt.get(G);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,R),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,D);for(let Xi=0;Xi<Rt;Xi++)Xn?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,be.__webglTexture,K,Me+Xi):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,be.__webglTexture,K),As?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ai.__webglTexture,_t,Ve+Xi):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,ai.__webglTexture,_t),K!==0?Q.blitFramebuffer(Wt,ee,Wt+Ft,ee+yt,kt,Ae,kt+Ft,Ae+yt,Q.COLOR_BUFFER_BIT,Q.NEAREST):As?Q.copyTexSubImage3D(Ot,_t,kt,Ae,Ve+Xi,Wt,ee,Ft,yt):Q.copyTexSubImage2D(Ot,_t,kt,Ae,Wt,ee,Ft,yt);gt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),gt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else As?P.isDataTexture||P.isData3DTexture?Q.texSubImage3D(Ot,_t,kt,Ae,Ve,Ft,yt,Rt,Le,pi,Fe.data):G.isCompressedArrayTexture?Q.compressedTexSubImage3D(Ot,_t,kt,Ae,Ve,Fe.width,Fe.height,Rt,Le,Fe.data):Q.texSubImage3D(Ot,_t,kt,Ae,Ve,Ft,yt,Rt,Le,pi,Fe):P.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,_t,kt,Ae,Ft,yt,Le,pi,Fe.data):P.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,_t,kt,Ae,Fe.width,Fe.height,Le,Fe.data):Q.texSubImage2D(Q.TEXTURE_2D,_t,kt,Ae,Ft,yt,Le,pi,Fe);gt.pixelStorei(Q.UNPACK_ROW_LENGTH,wi),gt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Te),gt.pixelStorei(Q.UNPACK_SKIP_PIXELS,ps),gt.pixelStorei(Q.UNPACK_SKIP_ROWS,Ai),gt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Go),_t===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&Q.generateMipmap(Ot),gt.unbindTexture()},this.initRenderTarget=function(P){Kt.get(P).__webglFramebuffer===void 0&&ie.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ie.setTextureCube(P,0):P.isData3DTexture?ie.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ie.setTexture2DArray(P,0):ie.setTexture2D(P,0),gt.unbindTexture()},this.resetState=function(){L=0,U=0,z=null,gt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Yh={pine:[{w:4.004,h:4.805,ax:1.05,ay:.26},{w:3.995,h:4.793,ax:1.719,ay:.291},{w:4.607,h:5.528,ax:2.685,ay:.201}],pineS:[{w:4.004,h:4.805,ax:1.05,ay:.26},{w:3.995,h:4.793,ax:1.719,ay:.291},{w:4.607,h:5.528,ax:2.685,ay:.201}],green:[{w:5.318,h:6.381,ax:1.479,ay:1.445},{w:7.177,h:8.613,ax:3.001,ay:1.964},{w:6.467,h:7.76,ax:3.035,ay:1.597}],spring:[{w:5.354,h:6.425,ax:1.865,ay:2.157},{w:5.644,h:6.773,ax:1.993,ay:1.156},{w:6.467,h:7.76,ax:3.035,ay:1.597}],autumn:[{w:5.318,h:6.381,ax:1.479,ay:1.445},{w:7.177,h:8.613,ax:3.001,ay:1.964},{w:6.467,h:7.76,ax:3.035,ay:1.597}],winter:[{w:5.056,h:6.068,ax:1.323,ay:1.312},{w:6.918,h:8.302,ax:2.851,ay:1.862},{w:6.138,h:7.365,ax:2.869,ay:1.433}],grass:[{w:1.032,h:.688,ax:.58,ay:.185},{w:1.184,h:.789,ax:.648,ay:.302},{w:1.183,h:.789,ax:.634,ay:.131},{w:1.565,h:1.044,ax:.759,ay:.135}]};var Ev=["pine","pineS","green","spring","autumn","winter"],qh={};function Hi(r,t=!0,e=!1){if(qh[r])return qh[r];let i=new en().load(r,()=>{i.ready=!0,(i.cbs||[]).forEach(n=>n())});return i.colorSpace=t?ke:Oi,i.anisotropy=8,e&&(i.wrapS=i.wrapT=pn),qh[r]=i}var Tv=(r,t)=>{let e=Ev.indexOf(r),i=Yh[r][t];return[t/3,1-(e+1)/6,1/3,1/6,i.w,i.h,i.ax,i.ay]},Cv=r=>{let t=Yh.grass[r];return[r/4,0,1/4,1,t.w,t.h,t.ax,t.ay]},Pd=r=>`
attribute vec3 iPos; attribute vec4 iUv; attribute vec4 iBox; attribute vec4 iS; // iS: \uD06C\uAE30, \uB4A4\uC9D1\uAE30, \uBC1D\uAE30, \uD754\uB4E4\uB9BC
uniform vec3 uRt; uniform vec2 uEl; uniform float uTime; uniform vec2 uPos[10]; varying vec2 vUv; varying float vT; varying float vF; varying float vFd; varying float vH;
void main(){ float row=position.y; float y01=row<.5?0.:row<1.5?iBox.w/iBox.y:1.; vUv=iUv.xy+vec2(position.x,y01)*iUv.zw; float qx=(position.x*iBox.x-iBox.z)*iS.y*iS.x, qy=(y01*iBox.y-iBox.w)*iS.x; vH=y01;
 float sw=sin(uTime*1.5+iPos.x*1.3+iPos.z*.9)*.6+sin(uTime*2.9+iPos.x*2.7)*.4; qx+=sw*iS.w*max(qy,0.); 
 vec3 w=iPos+uRt*qx; if(qy>=0.) w.y+=qy/uEl.x; else { w.y+=.012; w.z-=qy/uEl.y; }
 vT=iS.z; vFd=0.; ${r?"":"for(int i=0;i<10;i++){ vec2 d=iPos.xz-uPos[i]; if(abs(d.x)<.8&&d.y>-.12&&d.y<1.35) vFd=1.; }"}
 vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Bv=`
uniform sampler2D map; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; varying vec2 vUv; varying float vT; varying float vF; varying float vFd; varying float vH;
void main(){ vec4 c=texture2D(map,vUv,-.8); float a=clamp((c.a-.38)/max(fwidth(c.a),.02)+.5,0.,1.); if(a<.05) discard; if(vFd>.5) discard;
 float f=smoothstep(uFr.x,uFr.y,vF); gl_FragColor=vec4(mix(c.rgb*uTint*vT,uFog,f),a);
 #include <colorspace_fragment>
}`,Rv=`#include <packing>
uniform sampler2D map; varying vec2 vUv; void main(){ if(texture2D(map,vUv).a<.42) discard; gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }`;function En(r,t){let e=r.length,i=new yi;i.setAttribute("position",new It([0,0,0,1,0,0,0,1,0,1,1,0,0,2,0,1,2,0],3)),i.setIndex([0,1,3,0,3,2,2,3,5,2,5,4]);let n=new Float32Array(e*3),s=new Float32Array(e*4),o=new Float32Array(e*4),a=new Float32Array(e*4);r=r.slice().sort((d,p)=>p[2]-d[2]),r.forEach(([d,p,g,A,m,S,_,w],b)=>{let x=A==="grass"?Cv(m):Tv(A,m);n.set([d,p,g],b*3),s.set(x.slice(0,4),b*4),o.set(x.slice(4),b*4),a.set([S,w?-1:1,_,t.sway||0],b*4)});let l=(d,p,g)=>i.setAttribute(d,new ti(p,g));l("iPos",n,3),l("iUv",s,4),l("iBox",o,4),l("iS",a,4),i.instanceCount=e;let c={value:t.map},h={map:c,uRt:t.uRt,uEl:{value:new rt(Math.cos(t.el),Math.sin(t.el))},uTime:t.uTime,uPos:t.uPos||{value:Array.from({length:10},()=>new rt(999,999))},uTint:t.uTint||{value:new O(1,1,1)},uFog:t.uFog||{value:new q("#000")},uFr:t.uFr||{value:new rt(1e5,1e6)}},f=new ne({vertexShader:Pd(!1),fragmentShader:Bv,uniforms:h,side:Se,alphaToCoverage:!0}),u=new Ht(i,f);if(u.frustumCulled=!1,t.sun){u.castShadow=!0;let d=new O(0,1,0).cross(t.sun).normalize();u.customDepthMaterial=new ne({vertexShader:Pd(!0),fragmentShader:Rv,uniforms:{...h,uRt:{value:d}},side:Se})}return u}function ql(r,t){let e=Hi("art/n_grass.webp",!0,!0),i=Hi("art/n_dirt.webp",!0,!0),n=new ii({vertexColors:!0,map:i});return n.onBeforeCompile=s=>{s.uniforms.tG={value:e},s.uniforms.tD={value:i},s.uniforms.uRep={value:r},s.uniforms.uK={value:t??1},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tD; uniform float uRep; uniform float uK;`).replace("#include <map_fragment>",`
  { vec2 q=vMapUv*uRep; mat2 r=mat2(.8,.6,-.6,.8); vec3 g=texture2D(tG,q).rgb/vec3(0.2915,0.3208,0.1263), g2=texture2D(tG,r*q*.37).rgb/vec3(0.2915,0.3208,0.1263); vec3 d=texture2D(tD,q*.9).rgb/vec3(0.8659,0.8659,0.8659), d2=texture2D(tD,r*q*.31).rgb/vec3(0.8659,0.8659,0.8659);
   g=mix(vec3(dot(g,vec3(.333))),g,.45)*mix(vec3(1.),g2,.45); d=mix(vec3(1.),d,1.25)*mix(vec3(1.),d2,.6); vec3 vc=vColor.rgb; float gr=smoothstep(-.10,.035,vc.g-vc.r)*smoothstep(.0,.03,vc.g-vc.b); vec3 k=mix(d,g,gr); diffuseColor.rgb*=mix(vec3(1.),clamp(k,.15,2.4),uK); }`)},n}var Wi=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float wv(vec2 p){ return n(p)*.55+n(p*2.13+7.)*.3+n(p*4.7+3.)*.15; }
vec2 gr(vec2 p){ float e=.12; float a=wv(p); return vec2(wv(p+vec2(e,0.))-a,wv(p+vec2(0.,e))-a)/e; }
vec2 flow(vec2 p,vec2 v,float t){ float a=fract(t),b=fract(t+.5); vec2 g=gr(p-v*(a-.5)), k=gr(p+17.3-v*(b-.5)); return mix(g,k,abs(a*2.-1.)); }`;function Dd(r,t){let e=new yi;e.setAttribute("position",new It([0,0,0,1,0,0,1,1,0,0,1,0],3)),e.setIndex([0,1,2,0,2,3]);let i=(f,u)=>{let d=new ti(new Float32Array(r*u),u);return d.setUsage(on),e.setAttribute(f,d),d},n=i("iP",4),s=i("iD",4),o=i("iK",4);e.instanceCount=0;let a=new en().load("art/hq/flames.webp");a.colorSpace=ke,a.anisotropy=4;let l=new ne({transparent:!0,depthWrite:!1,side:Se,blending:wn,blendSrc:as,blendDst:_n,uniforms:{map:{value:a},uTime:t,uInv:{value:0},uDim:{value:1}},vertexShader:"attribute vec4 iP; attribute vec4 iD; attribute vec4 iK; varying vec2 vU; varying vec4 vK; void main(){ vU=position.xy; vK=iK; vec3 v=normalize(cameraPosition-iP.xyz), d=normalize(iD.xyz), s=normalize(cross(iK.w>.5?d:vec3(0.,1.,0.),v)); vec3 w=iK.w>.5?iP.xyz+d*(position.x-.93)*iD.w+s*(position.y-.5)*iP.w:iP.xyz+d*(position.y-.04)*iD.w+s*(position.x-.5)*iP.w; vec4 mv=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mv; vec4 q=projectionMatrix*vec4(mv.xy,mv.z+.7,1.); gl_Position.z=q.z/q.w*gl_Position.w; }",fragmentShader:`uniform sampler2D map; uniform float uTime; uniform float uInv; uniform float uDim; varying vec2 vU; varying vec4 vK; ${Wi}
   vec3 cel(float c,vec2 u){ c=mod(c,vK.w>.5?2.:4.); u=clamp(u,.012,.988); return texture2D(map,vec2((c+u.x)*.25,1.-(vK.x+1.-u.y)*.25)).rgb; }
   void main(){ float sd=floor(vK.y*64.+.5)/64., t=uTime*(vK.w>.5?3.2:1.)+sd*7.; vec2 u=vU; float y=vK.w>.5?1.-u.x:u.y; float a1=n(vec2(u.x*3.+sd*9.,y*2.6-t*2.1)), a2=n(vec2(u.x*7.-sd*5.,y*5.5-t*3.6)); vec2 wv2=vec2((a1-.5)*.20+(a2-.5)*.075,(a2-.5)*.10)*smoothstep(.02,.65,y); if(vK.w>.5) u+=wv2.yx*vec2(.4,.9); else { u+=wv2; u.y/=(.90+.16*n(vec2(t*1.3,sd*3.))); }
    float f=t*1.9+sd*4., c=floor(f), k=smoothstep(.25,.75,fract(f)); vec3 A=mix(cel(c+floor(sd*4.),u),cel(c+1.+floor(sd*4.),u),k); if(vK.w<.5) A*=.84+.30*n(vec2(t*4.,sd*11.)); A*=vK.z; if(u.y<0.||u.y>1.||u.x<0.||u.x>1.) A*=0.; float l=max(A.r,A.g); float al=smoothstep(.015,.42,l); if(al<.01) discard; vec3 o=min(A*uDim,.94); if(uInv>.5){ vec3 a=2.51-2.43*o,b=.03-.59*o,e=.14*o; o=(-b+sqrt(max(b*b+4.*a*e,0.)))/(2.*a); } gl_FragColor=vec4(o,al*.62);
   #include <colorspace_fragment>
   }`}),c=new Ht(e,l);c.frustumCulled=!1,c.renderOrder=6;let h=0;return{mesh:c,m:l,begin(){h=0},add(f,u,d,p,g,A,m,S,_,w,b,x){h>=r||(n.array.set([f,u,d,p],h*4),s.array.set([g,A,m,S],h*4),o.array.set([_,w,b,x?1:0],h*4),h++)},end(){n.needsUpdate=s.needsUpdate=o.needsUpdate=!0,e.instanceCount=h}}}function Zl(r,t,e,i=1){let n=l=>{let c=new yi;c.setAttribute("position",new It([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),c.setIndex([0,1,2,0,2,3]);let h=new ti(new Float32Array(r*4),4),f=new ti(new Float32Array(r),1);h.setUsage(on),c.setAttribute("iP",h),c.setAttribute("iT",f),c.instanceCount=0;let u=new ne({transparent:!0,depthWrite:!1,side:Se,blending:l?os:wn,blendSrc:as,blendDst:_n,uniforms:{uRt:t,uTime:e,uK:{value:i}},vertexShader:`attribute vec4 iP; attribute float iT; uniform vec3 uRt; uniform float uTime; varying vec2 vU; varying float vS; varying float vA; void main(){ vU=vec2(position.x+.5,position.y); vS=iP.x*7.3+iP.z*3.1; vA=clamp((uTime-iT)*1.4,0.,1.); float s=iP.w*vA; ${l?"vec3 w=iP.xyz+uRt*(position.x*s*(1.5+position.y*2.2)+position.y*position.y*s*.9)+vec3(0.,s*(.45+position.y*3.4),0.);":"vec3 w=iP.xyz+uRt*position.x*s*1.75+vec3(0.,position.y*s*1.95-.05*s,0.);"} vec4 mv=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mv; vec4 q=projectionMatrix*vec4(mv.xy,mv.z+.9,1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,fragmentShader:`uniform float uTime; uniform float uK; varying vec2 vU; varying float vS; varying float vA; ${Wi}
   void main(){ float t=uTime+vS; vec2 u=vU; ${l?"float n1=wv(vec2(u.x*2.6+vS,u.y*3.4-t*.55)); float n2=wv(vec2(u.x*5.+vS,u.y*6.-t*.9)); float d=abs(u.x-.5)*2.; float a=smoothstep(.26,.66,n1*.7+n2*.35)*(1.-smoothstep(.35,1.,d))*smoothstep(0.,.12,u.y)*(1.-smoothstep(.45,1.,u.y)); vec3 c=mix(vec3(.10,.085,.075),vec3(.30,.28,.26),u.y+n2*.3); gl_FragColor=vec4(c,a*.88*vA*uK);":`float sd=floor(vS*32.+.5)/32.; float y=u.y*1.18-.10; float x=(u.x-.5)*1.9; float w1=wv(vec2(x*2.2+vS,y*2.4-t*1.5)); x+=(w1-.5)*.55*smoothstep(0.,.7,y); y+=(wv(vec2(x*3.+vS*2.,y*3.-t*1.2))-.5)*.10;
    float H=0.; for(int i=0;i<38;i++){ float k=float(i); float h1=h(vec2(k,sd)), h2=h(vec2(k+31.,sd)), h3=h(vec2(k+67.,sd)); float cy=t*(.62+.50*h1)+h2; float ph=fract(cy); float h4=h(vec2(k,floor(cy)+sd)); float px=(h4-.5)*1.15*(1.-.62*ph)+sin(cy*5.+k)*.05*ph; float py=ph*(.30+.80*h3*h3+.18*h3)*(1.15-abs(h4-.5)*.9); float r=mix(.115,.020,ph)*(.70+.6*h1); vec2 d=vec2(x-px,(y-py)*.52); H+=(1.-ph)*(1.-ph*.35)*smoothstep(0.,.10,ph)*exp(-dot(d,d)/(r*r)); }
    float e1=wv(vec2(x*5.+vS,y*3.6-t*3.0)), e2=wv(vec2(x*12.-vS,y*8.-t*5.0)); float f=H*(.52+.62*e1+.26*e2)-.10-.16*(1.-e2)*smoothstep(.1,.6,y);
    float a=smoothstep(.03,.75,f)*(1.-.35*smoothstep(.45,1.,y)); vec3 c=mix(vec3(.42,.11,.02),vec3(.86,.27,.03),smoothstep(.05,.5,f)); c=mix(c,vec3(1.,.42,.05),smoothstep(.32,.95,f)); c=mix(c,vec3(1.,.70,.22),smoothstep(.85,1.7,f)); c=mix(c,vec3(1.,.90,.60),smoothstep(1.9,3.2,f)); a*=vA; gl_FragColor=vec4(c*a*1.15,a*.72);`}
   #include <colorspace_fragment>
   }`}),d=new Ht(c,u);return d.frustumCulled=!1,d.renderOrder=l?7:6,d},s=n(!1),o=n(!0),a=0;return{fire:s,smoke:o,get n(){return a},clear(){a=0,s.geometry.instanceCount=o.geometry.instanceCount=0},add(l,c,h,f,u,d=1){if(!(a>=r)){s.geometry.attributes.iP.array.set([l,c,h,f],a*4),o.geometry.attributes.iP.array.set([l,c,h,f*d],a*4),s.geometry.attributes.iT.array[a]=o.geometry.attributes.iT.array[a]=u,a++;for(let p of[s,o])p.geometry.attributes.iP.needsUpdate=!0,p.geometry.attributes.iT.needsUpdate=!0,p.geometry.instanceCount=a}}}}var jl=12,Ld=8,Ud=.866,_e=(r,t)=>[r+.5*(t&1),t*Ud],oi=5.75,Ye=3.5*Ud,te=(r,t,e)=>r<t?t:r>e?e:r,at=(r,t,e)=>r+(t-r)*e,st=(r,t,e)=>{let i=te((e-r)/(t-r),0,1);return i*i*(3-2*i)};function Ie(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function $l(r,t){let e=Math.imul(r|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Ke(r,t){let e=Math.floor(r),i=Math.floor(t),n=r-e,s=t-i,o=n*n*(3-2*n),a=s*s*(3-2*s);return at(at($l(e,i),$l(e+1,i),o),at($l(e,i+1),$l(e+1,i+1),o),a)}function hi(r,t,e=4){let i=0,n=.5,s=1;for(let o=0;o<e;o++)i+=n*Ke(r*s,t*s),n*=.5,s*=2.03;return i}var Zh={plain:{sky:"#B8A987",fog:"#CBB994",sun:"#F4C98A",sunI:2.5,amb:1.25,dirt:"#CDB78B",grass:"#8E966A",rock:"#827C6C",gAmt:.5,fogN:15,fogF:34,drift:"dust",tint:[1.03,.98,.9]},forest:{sky:"#A3A48F",fog:"#B3B39B",sun:"#EFD3A0",sunI:2,amb:1.35,dirt:"#A6946C",grass:"#76825A",rock:"#77756A",gAmt:.75,fogN:12,fogF:28,drift:"leaf",tint:[.95,.99,.92]},hill:{sky:"#A5A79F",fog:"#B9B6A6",sun:"#EBCB98",sunI:2.3,amb:1.25,dirt:"#B9A478",grass:"#8A8E69",rock:"#7D776A",gAmt:.35,fogN:13,fogF:30,drift:"dust",tint:[.98,.98,.96]},marsh:{sky:"#A9A47F",fog:"#B5B08E",sun:"#E8CC94",sunI:1.7,amb:1.45,dirt:"#94885F",grass:"#737F55",rock:"#6C6C5E",gAmt:.8,fogN:9,fogF:25,drift:"mist",tint:[.94,.97,.88]},snow:{sky:"#B9C0C6",fog:"#CDD3D6",sun:"#F2E3CC",sunI:1.9,amb:1.6,dirt:"#DADDDB",grass:"#C3C6BB",rock:"#8B8C8A",gAmt:.3,fogN:11,fogF:27,drift:"snow",tint:[.95,.99,1.06]},waste:{sky:"#C79F6E",fog:"#D2AC7C",sun:"#FFC27A",sunI:2.7,amb:1.15,dirt:"#CFA873",grass:"#A79A64",rock:"#8A7458",gAmt:.15,fogN:13,fogF:30,drift:"dust",tint:[1.08,.97,.84]}};function Ds(r,t,e,i){let n=document.createElement("canvas");n.width=r,n.height=t,e(n.getContext("2d"),r,t);let s=new xn(n);return s.colorSpace=ke,i&&(s.wrapS=s.wrapT=pn,s.repeat.set(i,i)),s.anisotropy=4,s}function Iv(r,t,e,i){let n=document.createElement("canvas");n.width=r,n.height=t;let s=n.getContext("2d");e(s,r,t);let o=s.getImageData(0,0,r,t).data,a=new Uint8Array(r*t*4);for(let c=0;c<t;c++)for(let h=0;h<r;h++){let f=(c*r+h)*4,u=((t-1-c)*r+h)*4,d=o[f+3]>40?o[f]/200:.95;a[u]=Math.min(255,i[0]*d),a[u+1]=Math.min(255,i[1]*d),a[u+2]=Math.min(255,i[2]*d),a[u+3]=o[f+3]}let l=new Li(a,r,t,ni);return l.colorSpace=ke,l.magFilter=Xe,l.minFilter=Ji,l.generateMipmaps=!0,l.needsUpdate=!0,l}var Sr={};function Pv(r,t,e){let i=r+t;if(Sr[i])return Sr[i];let n=document.createElement("canvas");n.width=2048,n.height=256;let s=n.getContext("2d"),o=new xn(n);o.colorSpace=ke,o.generateMipmaps=!0,o.anisotropy=4,o.premultiplyAlpha=!1;for(let a=0;a<8;a++){let l=new Image;l.onload=()=>{s.clearRect(a*256,0,256,256),s.save(),s.beginPath(),s.rect(a*256+3,3,250,250),s.clip(),s.drawImage(l,a*256,0,256,256),s.restore(),o.needsUpdate=!0},l.src=e(r,t,a)}return Sr[i]=o}var Dv=`
attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; // iA: frame, flip, size, tint / iB: rot, alpha, lean, 0
uniform vec3 uR; uniform vec3 uU; uniform vec3 uSh; uniform float uShadow;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
void main(){ float a=iB.x; vec2 p=vec2(position.x*iA.y,position.y); p.x+=p.y*iB.z; vec2 q=vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a))*iA.z; vec3 w;
 if(uShadow>.5) w=iPos+vec3(uR.x,0.,uR.z)*q.x*.9+uSh*q.y+vec3(0.,.018,0.); else w=iPos+uR*q.x+uU*q.y;
 vUv=vec2((uv.x+iA.x)/8.,uv.y); vT=iA.w; vAl=iB.y; vH=uv.y; vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Lv=`
uniform sampler2D map; uniform vec3 uTeam; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uShadow; uniform vec3 uShC; uniform vec3 uLine;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec4 c=texture2D(map,vUv); float f=smoothstep(uFr.x,uFr.y,vF)*.3; if(uShadow<.5&&vAl<.99&&dz(gl_FragCoord.xy)>vAl) discard;
 if(uShadow>.5){ if(c.a<.2) discard; gl_FragColor=vec4(uShC,.42*c.a*vAl*(1.-f)*(1.-vH*.45)); }
 else { if(c.a<.42){ vec2 e=vec2(clamp(fwidth(vUv.x)*1.05,.0006,.0022),clamp(fwidth(vUv.y)*1.05,.005,.018)); float cx=floor(vUv.x*8.); float m=0.; for(int i=0;i<8;i++){ float g=float(i)*.7854; vec2 q=vUv+vec2(cos(g),sin(g))*e; if(floor(q.x*8.)==cx&&q.y>0.&&q.y<1.) m=max(m,texture2D(map,q).a); } if(m<.42) discard; gl_FragColor=vec4(mix(uLine,uFog,f),1.); 
 #include <colorspace_fragment>
 return; } vec3 g=vec3(dot(c.rgb,vec3(.3,.59,.11))); vec3 k=mix(g,c.rgb,1.28); k=max(k,0.); k=k*mix(vec3(1.),uTint,.5)*vT*(.86+.34*vH)*1.08; k=k*k*.62+k*.56; gl_FragColor=vec4(mix(k,uFog,f),1.); }
 #include <colorspace_fragment>
}`,jh=class{constructor(t,e,i){let n=o=>{let a=new yi;a.setAttribute("position",new ge(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),a.setAttribute("uv",new ge(new Float32Array([0,0,1,0,1,1,0,1]),2)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iPos",this.P),a.setAttribute("iA",this.A),a.setAttribute("iB",this.Bb);let l=new ne({vertexShader:Dv,fragmentShader:Lv,uniforms:{map:{value:t},uR:i.uR,uU:i.uU,uSh:i.uSh,uTint:i.uTint,uFog:i.uFog,uFr:i.uFr,uShC:i.uShC,uTeam:{value:i.team},uLine:{value:i.line},uShadow:{value:o?1:0}},transparent:o,depthWrite:!o,side:Se});o&&(l.polygonOffset=!0,l.polygonOffsetFactor=-2,l.polygonOffsetUnits=-2);let c=new Ht(a,l);return c.frustumCulled=!1,c.renderOrder=o?3:4,c},s=o=>{let a=new ti(new Float32Array(e*o),o);return a.setUsage(on),a};this.P=s(3),this.A=s(4),this.Bb=s(4),this.cap=e,this.body=n(!1),this.sh=n(!0),this.n=0}begin(){this.n=0}add(t,e,i,n,s,o,a,l,c,h){let f=this.n;f>=this.cap||(this.P.array.set([t,e,i],f*3),this.A.array.set([n,s,o,a],f*4),this.Bb.array.set([l,c,h||0,0],f*4),this.n++)}end(){this.P.needsUpdate=this.A.needsUpdate=this.Bb.needsUpdate=!0,this.body.geometry.instanceCount=this.sh.geometry.instanceCount=this.n}};function Gn(r){let t=0,e=[],i=[],n=[],s=[];for(let{g:a,c:l,m:c}of r){let h=(a.index?a.toNonIndexed():a).clone();c&&h.applyMatrix4(c),e.push(...h.attributes.position.array),i.push(...h.attributes.normal.array),h.attributes.uv?s.push(...h.attributes.uv.array):s.push(...new Array(h.attributes.position.count*2).fill(0));let f=new q(l);for(let u=0;u<h.attributes.position.count;u++)n.push(f.r,f.g,f.b)}let o=new ce;return o.setAttribute("position",new It(e,3)),o.setAttribute("normal",new It(i,3)),o.setAttribute("color",new It(n,3)),o.setAttribute("uv",new It(s,2)),o}var F=(r,t,e,i=0,n=0,s=0,o=1,a=1,l=1)=>new jt().compose(new O(r,t,e),new $e().setFromEuler(new ui(i,n,s)),new O(o,a,l)),Uv=r=>r.mob,Qn=class{constructor(t,e){this.o=e,this.host=t;let i=this.mob=e.mobile,n=e.season||"\uC5EC\uB984",s=e.wx||{k:"clear",dir:1};this.wx=s;let o={...Zh[e.mood]||Zh.plain},a=(p,g,A)=>"#"+new q(p).lerp(new q(g),A).getHexString();if(n==="\uACA8\uC6B8"&&e.mood!=="waste"){let p=Zh.snow;Object.assign(o,p,{fogN:Math.min(p.fogN,o.fogN),fogF:Math.min(p.fogF,o.fogF),drift:s.k==="snow"?"snow":"dust"}),e.mood="snow"}else n==="\uAC00\uC744"?(o.grass=a(o.grass,"#b08a45",.55),o.sun=a(o.sun,"#ffb36b",.35),o.tint=[o.tint[0]*1.03,o.tint[1]*.98,o.tint[2]*.93],o.drift="leaf"):n==="\uBD04"?(o.grass=a(o.grass,"#9db070",.5),o.gAmt=Math.min(1,o.gAmt+.15),o.drift="petal"):(o.grass=a(o.grass,"#6d8048",.45),o.gAmt=Math.min(1,o.gAmt+.22));s.k==="rain"&&(o.sunI*=.45,o.amb*=.88,o.sky=a(o.sky,"#6f7a7c",.65),o.fog=a(o.fog,"#7e8886",.6),o.fogN-=2,o.fogF-=5,o.dirt=a(o.dirt,"#6b5a3e",.35),o.tint=o.tint.map((p,g)=>p*[.84,.89,.94][g])),s.k==="fog"&&(o.sunI*=.6,o.fog=a(o.fog,"#d9d8cc",.5),o.fogN=12.5,o.fogF=28,o.drift="mist"),s.k==="snow"&&(o.sunI*=.75,o.fogF-=3,o.drift="snow"),this.sea=n,this.M=o,this.rnd=Ie(e.seed||7);let l=this.R=new Mr({antialias:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(window.devicePixelRatio||1,i?1.75:2)),l.shadowMap.enabled=!0,l.shadowMap.type=nn,l.toneMapping=Bi,t.append(l.domElement),l.domElement.className="bt-canvas";let c=this.S=new Nn,h=this.M;c.background=new q(h.sky),c.fog=new Yr(h.fog,h.fogN,h.fogF),this.cam=new li(35,1,.5,80),this.az=e.siege?-.1:.09,this.az0=this.az,this.el=Rs.degToRad(i?52:47),this.zoom=1,this.tgt=new O(oi,0,Ye+.15),this.goal=null,this.shk=0,this.shT=0,c.add(new Es(new q("#e9e6da").lerp(new q(h.sky),.3),"#8a7a5a",h.amb*1.75));let f=this.sun=new Ts(new q(h.sun).lerp(new q("#ffffff"),.35),h.sunI*1.25),u=new O(-.75,.62,-.52).normalize();this.sd=u,f.position.set(oi+u.x*18,u.y*18,Ye+u.z*18),f.target.position.set(oi,0,Ye),f.castShadow=!0;let d=f.shadow;d.mapSize.set(i?1024:2048,i?1024:2048),Object.assign(d.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:40}),d.bias=-8e-4,d.normalBias=.03,d.radius=3,c.add(f,f.target),this.env={uR:{value:new O(1,0,0)},uU:{value:new O(0,1,0)},uSh:{value:new O(-u.x/u.y*.62,0,-u.z/u.y*.62)},uTint:{value:new O(...h.tint)},uFog:{value:new q(h.fog)},uFr:{value:new rt(h.fogN,h.fogF)},uShC:{value:new q("#2c2318")},uTime:{value:0}},this.uPos={value:Array.from({length:10},()=>new rt(99,99))},this.hills=[],this.pools=[];for(let p in e.cells){let[g,A]=p.split(",").map(Number),[m,S]=_e(g,A);e.cells[p]==="h"&&this.hills.push([m,S,p===e.hill?.56:.36]),e.cells[p]==="w"&&this.pools.push([m,S])}this.ground(),this.water(),this.flora(),this.props(),e.siege?this.castle():e.hill&&this.banner(e.hill),this.hexes(),this.fxInit(),this.fire=Zl(48,this.env.uR,this.env.uTime),this.S.add(this.fire.smoke),this.fl=Dd(420,this.env.uTime),this.S.add(this.fl.mesh),this.tf=[],this.fireN=0,e.siege&&(this.fireSpots=[[10.6,.45,-1.4,.62],[12.9,.5,4.6,.7],[8,1,.35,.45],[13.5,.55,1.7,.8],[7.75,.72,5.3,.42],[12.8,.45,-.7,.7],[8.1,1.5,3.035-.75,.55],[8.1,1.5,3.035+.75,.55],[15.4,.75,3,1.1],[8.3,1.35,_e(8,1)[1]-.5,.6],[8.3,1.35,_e(8,6)[1]+.7,.6],[10.4,.45,7.8,.7],[12.6,.5,7.5,.8],[15.2,.5,-1.5,.8],[9.6,.02,1,.42],[9.9,.02,5.2,.42],[7.8,.75,1.3,.4],[15.6,.6,6.3,.9],[11.7,.5,-3,.8],[7.8,.75,6.6,.4],[8,1.75,3.035,.75],[11.2,.02,2.2,.4]],this.burn(1));for(let[p,g]of this.camp||[])this.fire.add(p,this.h(p,g)+.02,g,.2,0,.55);i&&(this.tgt.x=e.siege?3.2:3),this.units={},this.flocks={},this.dead=[],this.tweens=[],this.last=performance.now(),this.controls(),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.loop=this.loop.bind(this),this.raf=requestAnimationFrame(this.loop)}h(t,e){let i=this.o,n=Math.max(-.6-t,0,t-12.1),s=Math.max(-.6-e,0,e-6.7),o=Math.hypot(n,s),a=(hi(t*.55+9,e*.55+3,3)-.44)*.2;if(i.siege&&t>7.2&&o<1&&(a*=.25),o>0){let f=e<-.6?1:0;a+=st(.3,5,o)*(hi(t*.28+2,e*.28+7)*1.5-.35)*(f?1.25:.55),a+=st(4,14,o)*(e<0?3.4:.7)*hi(t*.13+5,e*.13+1),i.siege&&t>12.1&&(a*=.4)}let c=0;for(let[f,u,d]of this.hills){let p=Math.hypot(t-f,e-u)+(Ke(t*3,e*3)-.5)*.12,g=d*(1-st(.3,1.12,p));c=Math.max(c,g)+Math.min(c,g)*.35}let h=0;for(let[f,u]of this.pools){let d=Math.hypot(t-f,e-u)+(Ke(t*2.6+4,e*2.6)-.5)*.3;h=Math.max(h,1-st(.34,.66,d))}return at(a+c,-.13,h)}ground(){let t=this.mob,e=44,i=34,n=t?200:310,s=t?150:240,o=new Be(e,i,n,s);o.rotateX(-Math.PI/2),o.translate(oi,0,Ye-5);let a=o.attributes.position,l=new Float32Array(a.count*3),c=this.M,h=new q(c.dirt),f=new q(c.grass),u=new q(c.rock),d=new q,p=new q("#5f583d"),g=new q("#4d4a33"),A=new q("#B9A478").lerp(h,.35),m=this.o.mood==="snow",S=Object.keys(this.o.cells).filter(w=>this.o.cells[w]==="f").map(w=>_e(...w.split(",").map(Number)));for(let w=0;w<a.count;w++){let b=a.getX(w),x=a.getZ(w),v=this.h(b,x);a.setY(w,v);let M=.12,E=Math.hypot(this.h(b+M,x)-v,this.h(b,x+M)-v)/M,y=hi(b*.8+20,x*.8,4),T=hi(b*3.1,x*3.1+8,3);d.copy(h).lerp(f,st(.62-c.gAmt*.42,.78-c.gAmt*.3,y*.75+T*.3)*.92),d.lerp(A,te(v*1.6,0,.5)*(m?0:1)),d.lerp(u,st(.62,1.25,E+(T-.5)*.35)*.8);for(let[R,D]of S){let L=Math.hypot(b-R,x-D);L<.8&&d.lerp(g,(1-st(.25,.8,L))*.42)}for(let[R,D]of this.pools){let L=Math.hypot(b-R,x-D);L<.95&&d.lerp(p,(1-st(.42,.9,L))*.5)}let B=Math.abs(x-(Ye+Math.sin(b*.5)*.5+(T-.5)*.35));B<.6&&!m&&d.lerp(new q("#b59b6c"),(1-st(.15,.6,B))*.45),this.o.siege&&b>8.6&&b<13.5&&x>-1&&x<7&&d.lerp(new q("#a99a79"),.6);let C=.86+T*.3;l[w*3]=d.r*C,l[w*3+1]=d.g*C,l[w*3+2]=d.b*C}o.setAttribute("color",new ge(l,3)),o.computeVertexNormals();let _=new Ht(o,ql(22,this.o.mood==="snow"?.38:.85));_.receiveShadow=!0,this.S.add(_)}water(){if(!this.pools.length)return;let t=new Be(1.9,1.9,1,1);t.rotateX(-Math.PI/2);let e=this.o.mood==="snow",i={uTime:this.env.uTime,uFog:this.env.uFog,uFr:this.env.uFr,uSky:{value:new q(this.M.sky).lerp(new q("#cfe0ea"),.55)},uL:{value:this.sd},uCam:{value:this.cam.position},uIce:{value:e?1:0},uRain:{value:this.wx.k==="rain"?1:0}},n=new ne({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 vW; varying float vF; varying vec2 vC; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vW=w.xyz; vC=position.xz; vec4 mv=viewMatrix*modelMatrix*w; vF=-mv.z; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform float uTime; uniform vec3 uFog; uniform vec2 uFr; uniform vec3 uSky; uniform vec3 uL; uniform vec3 uCam; uniform float uIce; uniform float uRain; varying vec3 vW; varying float vF; varying vec2 vC; ${Wi}
   void main(){ vec2 p=vW.xz; float e=length(vC)+(n(p*2.6+vec2(4.,0.))-.5)*.22+(n(p*9.)-.5)*.05; float dep=1.-smoothstep(.12,.60,e); float a=smoothstep(.62,.55,e); if(a<.01) discard;
    vec2 g=gr(p*4.+vec2(uTime*.22,uTime*.1))*.6+gr(p*9.-vec2(uTime*.2,-uTime*.26))*.4; if(uRain>.5) g+=gr(p*22.+uTime*6.)*.5; g*=(1.-uIce)*.22; vec3 N=normalize(vec3(-g.x,1.,-g.y)), V=normalize(uCam-vW); vec3 R=reflect(-V,N); float fr=.06+.7*pow(1.-max(dot(N,V),0.),3.); vec3 sky=mix(uSky*.95,uSky*.5,clamp(R.y,0.,1.)); vec3 c=mix(vec3(.17,.17,.085),vec3(.028,.062,.05),dep); c=mix(c,sky,clamp(fr+.12,0.,.8)); float sp=pow(max(dot(normalize(uL*vec3(1.,1.,-1.)*vec3(1.,1.,1.)+V),N),0.),260.); c+=vec3(1.,.9,.7)*sp*.8;
    float ck=smoothstep(.035,.0,abs(n(p*6.)-.5)); c=mix(c,mix(vec3(.42,.56,.64)+.08*n(p*3.),vec3(.86,.93,.97),ck*.6),uIce*.9); c=mix(c,vec3(.62,.66,.6),smoothstep(.50,.57,e)*.22); float f=smoothstep(uFr.x,uFr.y,vF); gl_FragColor=vec4(mix(c,uFog,f),a*mix(.62,.96,dep));
   #include <colorspace_fragment>
   }`}),s=new _i(t,n,this.pools.length);this.pools.forEach(([o,a],l)=>s.setMatrixAt(l,F(o,-.05,a))),s.renderOrder=1,s.frustumCulled=!1,this.S.add(s)}sway(t,e){let i=this.env.uTime;return t.onBeforeCompile=n=>{n.uniforms.uTime=i,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip=vec3(instanceMatrix[3]); float sw=sin(uTime*1.7+ip.x*1.3+ip.z*.9)*.6+sin(uTime*3.1+ip.x*2.7)*.4; transformed.x+=sw*${e}*position.y*position.y; transformed.z+=sw*${e}*.4*position.y;
#endif`)},t}leafTex(t){let e=Ie(t+4);return Iv(128,128,(i,n,s)=>{let o=t?120:150;for(let a=0;a<o;a++){let l=e()*6.28,c=Math.sqrt(e())*(t?50:46),h=64+Math.cos(l)*c,f=64+Math.sin(l)*c*(t?.9:.72),u=120+e()*135|0;if(i.strokeStyle=i.fillStyle=`rgb(${u},0,0)`,t)i.beginPath(),i.ellipse(h,f,4+e()*5,2.4+e()*2.6,e()*3,0,7),i.fill();else{let d=6+e()*8;i.lineWidth=1.5+e()*1.6;for(let p=-2;p<=2;p++)i.beginPath(),i.moveTo(h,f),i.lineTo(h+Math.sin(p*.42)*d,f-Math.cos(p*.42)*d),i.stroke()}}},[255,255,255])}crown(t,e,i){let n=[],s=[],o=[],a=[],l=new $e,c=new ui,h=new O,f=new O,u=new q;for(let[p,g,A,m,S,_,w,b]of t)for(let x=0;x<w;x++){let v=i()*6.28,M=i()*1.7-.7,E=Math.sqrt(Math.max(0,1-M*M)),y=Math.cos(v)*E,T=M,B=Math.sin(v)*E,C=.72+i()*.3;c.set(-.75+(i()-.5)*1,(i()-.5)*1.2,(i()-.5)*1.2),l.setFromEuler(c),u.set(e[i()*e.length|0]).multiplyScalar(.72+.42*(T*.5+.5)+i()*.12),this.o.mood==="snow"&&T>-.15&&u.lerp(new q("#f4f7f8"),te(.3+T*.6,0,.78));let R=b*(.8+i()*.45),D=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[L,U]of D)h.set(L*R,U*R,0).applyQuaternion(l),n.push(p+y*m*C+h.x,g+T*S*C+h.y,A+B*_*C+h.z),f.set(y,T*.9+.75,B).normalize(),s.push(f.x,f.y,f.z),o.push(u.r,u.g,u.b),a.push(L*.5+.5,U*.5+.5)}let d=new ce;return d.setAttribute("position",new It(n,3)),d.setAttribute("normal",new It(s,3)),d.setAttribute("color",new It(o,3)),d.setAttribute("uv",new It(a,2)),d}pine(t){let e=Ie(t),i=.24,n=[[0,0,0],[i*(e()-.5),.3,.03],[i*1.5*(e()-.5),.58,i*(e()-.5)],[i*1.2*(e()-.5),.92,0]].map(c=>new O(...c)),s=new cr(n),o=[{g:new dr(s,9,.028,6),c:"#6b553d"}],a=[],l=6;for(let c=0;c<l;c++){let h=.4+c/(l-1)*.6,f=s.getPoint(Math.min(1,h)),u=c*2.3+e(),d=(1-h*.8)*.34,p=f.x+Math.cos(u)*d,g=f.z+Math.sin(u)*d,A=f.y+.02,m=1.2-h*.6;if(a.push([p,A,g,.2*m,.05*m,.17*m,this.mob?9:15,.105*m]),d>.08){let S=new hr(new O(f.x,f.y-.07,f.z),new O(p,A-.02,g));o.push({g:new dr(S,1,.012,4),c:"#6b553d"})}}return[Gn(o),this.crown(a,["#6d7a57","#596448","#7c8660"],e),0]}broad(t){let e=Ie(t),i=[{g:new Ue(.02,.042,.46,6),c:"#735A3E",m:F(0,.22,0,0,0,.06)}],n=[];for(let s=0;s<6;s++){let o=s*2.4,a=s?.15:0;n.push([Math.cos(o)*a,.56+(e()-.4)*.17,Math.sin(o)*a,.15,.12,.15,this.mob?9:15,.085])}return[Gn(i),this.crown(n,this.sea==="\uAC00\uC744"?["#c0702f","#d19a3a","#a84f2a","#c98a35"]:this.sea==="\uBD04"?["#ecc3c8","#f3dcdb","#dfa7b0","#b7bd84"]:["#8d9760","#7b8752","#9a9f63"],e),1]}flora(){let t=this.rnd,e=this.o,i=this.S,n=e.mood,s=n==="snow",o=()=>{let y=this.sway(new ii({vertexColors:!0}),.018);return s&&(y.color=new q("#dfe6ea")),y},a=[[],[],[],[]],l=(y,T,B,C)=>a[C].push([y,T,B]);this.cellTrees={};for(let y in e.cells)if(e.cells[y]==="f"){let[T,B]=_e(...y.split(",").map(Number)),C=3+(t()<.35?1:0);for(let R=0;R<C;R++){let D=Math.PI*(1+(R+.5)/C)+(t()-.5)*.3+(R===C-1?1.9:0),L=.3+t()*.16,U=t()<.68;l(T+Math.cos(D)*L,B+Math.sin(D)*L*.9,U?.72+t()*.28:.78+t()*.3,U?t()<.5?0:1:t()<.5?2:3)}}let c=this.mob?130:300,h=n==="waste"?.35:n==="forest"?1.5:1;for(let y=0,T=0;y<c*h&&T<4e3;T++){let B=oi+(t()-.5)*36,C=Ye+(t()-.62)*26,R=Math.max(-.9-B,0,B-12.5),D=Math.max(-1-C,0,C-7);if(Math.hypot(R,D)<=.15||C>7&&C<9.5&&Math.abs(B-oi)<5&&t()<.85||e.siege&&B>8&&C>-2.6&&C<9||hi(B*.35+3,C*.35)<.46&&t()<.8)continue;let U=t()<.72;l(B,C,(U?.85:.9)+t()*.55,U?t()<.5?0:1:t()<.5?2:3),y++}let f=this.sea,u=[],d=s?"pineS":"pine",p=s?"winter":f==="\uBD04"?"spring":f==="\uAC00\uC744"?"autumn":"green",g=this.wx.k==="rain"?.82:this.wx.k==="fog"?.92:1.06;a.forEach((y,T)=>y.forEach(([B,C,R])=>u.push([B,this.h(B,C)-.015,C,T<2?d:p,t()*3|0,R*(T<2?.158:.15),g*(s?.86:1)*(.86+t()*.26),t()<.5])));let A={el:this.el,uRt:this.env.uR,uTime:this.env.uTime,uTint:this.env.uTint,uFog:this.env.uFog,uFr:this.env.uFr,uPos:this.uPos};i.add(En(u,{...A,map:Hi("art/n_trees.webp"),sun:this.sd,sway:.012*(this.wx.k==="wind"?3:1)}));let m=[],S=(this.mob?520:1250)*(.35+this.M.gAmt)|0;for(let y=0;y<S*8&&m.length<S;y++){let T=oi+(t()-.5)*24,B=Ye+(t()-.55)*17;if(hi(T*.9+20,B*.9,3)<.4+t()*.18||e.siege&&T>7.5&&T<13&&B>-1&&B<7)continue;let C=this.h(T,B);C<-.04||m.push([T,C-.01,B,"grass",t()<.8?t()<.5?0:1:2,.19+t()*.13,.52+t()*.28,t()<.5])}for(let[y,T]of this.pools)for(let B=0;B<13;B++){let C=t()*6.28,R=.52+t()*.16,D=y+Math.cos(C)*R,L=T+Math.sin(C)*R;m.push([D,Math.max(-.06,this.h(D,L))-.01,L,"grass",3,.24+t()*.14,.58+t()*.24,t()<.5])}let _=new q(this.M.grass).lerp(new q(s?"#a8935e":"#c9b98a"),s?.75:.3),w=1/Math.max(_.r,_.g,_.b);i.add(En(m,{...A,map:Hi("art/n_grassclump.webp"),uTint:{value:new O(_.r*w,_.g*w,_.b*w).multiplyScalar(s?.95:g)},sway:.1}));let b=new Ni(1,1),x=b.attributes.position;for(let y=0;y<x.count;y++){let T=.7+.55*Ke(x.getX(y)*1.8+4,x.getZ(y)*1.8+x.getY(y)*2);x.setXYZ(y,x.getX(y)*T,x.getY(y)*T*.7,x.getZ(y)*T)}b.computeVertexNormals();let v=this.mob?70:150,M=new _i(b,new ii({color:this.M.rock,flatShading:!0}),v);for(let y=0;y<v;y++){let T,B,C;do T=oi+(t()-.5)*26,B=Ye+(t()-.58)*18;while(e.siege&&T>7.4&&T<13&&B>-1&&B<7);C=T>-.5&&T<12&&B>-.5&&B<6.6?.025+t()*.055:t()*t()*.34+.05,M.setMatrixAt(y,F(T,this.h(T,B)-C*.08,B,t(),t()*6,t(),C,C,C))}M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1,i.add(M);function E(y){return y}}props(){let t=this.rnd,e="#5d4a34",i=[],n=(_,w)=>this.h(_,w),s=(_,w)=>{let b=n(_,w);i.push({g:new es(.13,.018,5,14),c:e,m:F(_,b+.05,w,1.25,t()*3,0)});for(let x=0;x<4;x++)i.push({g:new Gt(.25,.014,.014),c:e,m:new jt().multiplyMatrices(F(_,b+.05,w,1.25,.5,0),F(0,0,0,0,0,x*.785))})},o=(_,w)=>{let b=n(_,w),x=.35+t()*.25;i.push({g:new Ue(.007,.009,x,4),c:"#6a5238",m:F(_,b+x*.38,w,(t()-.5)*.9,0,(t()-.5)*.9)})},a=(_,w)=>i.push({g:new Ue(.09,.09,.018,10),c:t()<.5?"#6b3a30":"#4b4a3f",m:F(_,n(_,w)+.03,w,.25,0,.2)}),l=(_,w)=>{let b=n(_,w);i.push({g:new Gt(.5,.04,.28),c:e,m:F(_,b+.13,w,.05,.6,.28)},{g:new Gt(.5,.12,.02),c:"#4f3f2c",m:F(_+.07,b+.19,w+.1,.05,.6,.28)}),s(_+.3,w-.1)},c=()=>{let _,w;do _=-.8+t()*13.4,w=-.9+t()*8;while(this.o.siege&&_>7.3);return[_,w]};for(let _=0;_<14;_++)o(...c());for(let _=0;_<5;_++)a(...c());s(...c()),l(-.95,.2),this.o.siege||l(12.9,5.4),l(3.2,7.25);let h=this.o.color(this.o.aO??1),f=(_,w,b)=>i.push({g:_,c:w,m:b});this.camp=[];let u=(_,w,b,x)=>{let v=n(_,w),M=new Ci(.42*b,.52*b,4,1);M.rotateY(Math.PI/4),f(M,"#dccfae",F(_,v+.42*b,w,0,.15,0,1.2,.9,1)),f(new Gt(.6*b,.24*b,.5*b),"#c4b591",F(_,v+.11*b,w,0,.15,0)),f(new Gt(.61*b,.045*b,.51*b),x,F(_,v+.055*b,w,0,.15,0)),f(new Gt(.16*b,.18*b,.02),"#3a2d22",F(_+.02,v+.08*b,w+.255*b,0,.15,0)),f(new Ue(.008,.01,.3*b,4),"#4a3a26",F(_,v+.74*b,w))},d=(_,w,b)=>{let x=n(_,w);f(new Ue(.012,.018,.42,5),"#6b5236",F(_,x+.13,w,b*.7,0,.75)),f(new Ue(.012,.018,.42,5),"#5d462d",F(_,x+.13,w,-b*.7,0,-.75))},p=(_,w,b,x)=>{let v=Math.ceil(Math.hypot(b-_,x-w)/.24);for(let E=0;E<=v;E++)d(at(_,b,E/v),at(w,x,E/v),(E%2?1:-1)*.4);let M=n((_+b)/2,(w+x)/2);f(new Ue(.014,.014,Math.hypot(b-_,x-w)+.2,5),"#6b5236",new jt().multiplyMatrices(F((_+b)/2,M+.13,(w+x)/2,0,Math.atan2(-(x-w),b-_),0),F(0,0,0,0,0,Math.PI/2)))};for(let[_,w,b]of[[-1.6,1.5,1],[-2.3,2.7,1.15],[-1.7,4,1],[-2.7,.6,.9],[-2.9,4.6,.95],[-2,5.6,.9],[-3.3,1.9,1],[-3.4,3.4,1]])u(_,w,b,h);this.camp.push([-1.25,2.75],[-2,4.85],[-1.35,.75]),p(-1,-.5,-1,.9),p(-1.05,5,-.9,6.4);for(let _=0;_<4;_++)d(-1.2+_*.05,1.9+_*.5,.4);let g=(_,w,b,x,v)=>{let M=n(_,w);f(new Gt(.52*b,.3*b,.4*b),"#a8926a",F(_,M+.13*b,w,0,x)),f(this.roof(.8*b,.66*b,.26*b,v).g,v,F(_,M+.28*b,w,0,x)),f(new Gt(.11*b,.2*b,.02),"#4a3626",new jt().multiplyMatrices(F(_,M+.1*b,w,0,x),F(0,0,.205*b)))},A=(_,w,b)=>f(new Ci(.13*b,.26*b,8),"#c9a555",F(_,n(_,w)+.11*b,w)),m=(_,w,b,x,v)=>{let M=this.sea==="\uACA8\uC6B8"?["#8d8470","#c9c6bb"]:this.sea==="\uAC00\uC744"?["#7d6238","#d3a63f"]:this.sea==="\uBD04"?["#6f5a3a","#8fae55"]:["#5f5233","#6f8f3e"],E=F(_,0,w,0,b),y=Math.round(v/.13);for(let T=0;T<y;T++){let B=(T+.5)/y*v-v/2,C=Math.max(2,Math.round(x/.5));for(let R=0;R<C;R++){let D=(R+.5)/C*x-x/2,L=new O(D,0,B).applyMatrix4(E),U=n(L.x,L.z);f(new Gt(x/C+.02,.05,.115),M[0],F(L.x,U,L.z,0,b)),f(new Gt(x/C-.03,.075,.05),M[1],F(L.x,U+.035,L.z,0,b))}}};if(this.o.siege){g(1.6,-1.8,1,.2,"#6b5b48"),g(2.6,-2.2,1.1,-.15,"#75634c"),g(3.5,-1.75,.9,.35,"#655646"),m(5.2,-2,.05,2,1.1),A(4.05,-1.5,1.2),A(1,-1.5,1);for(let[_,w]of[[-.65,1.2],[-.7,4.9]]){let b=n(_,w);f(new Gt(.34,.05,.9),"#5d4a34",F(_,b+.12,w,0,1.4,0)),f(new Gt(.03,.03,1.5),"#6b5236",F(_,b+.28,w,-.35,1.4,0))}}else{g(3.1,-1.9,1.1,.3,"#6b5b48"),g(4.2,-2.3,1,-.2,"#75634c"),g(5.1,-1.8,.9,.1,"#655646"),g(9.7,-2.1,1,.4,"#6b5b48"),m(6.9,-2.2,.1,2.2,1.1);for(let[_,w,b]of[[13.6,1.5,1],[14.3,2.7,1.1],[13.7,4,1],[14.9,1.1,.9],[15,4.3,.95]])u(_,w,b,this.o.color(this.o.dO));this.camp.push([13.2,2.7]),p(12.8,-.3,12.8,1),p(12.8,5,12.8,6.4)}m(1.8,7.7,.04,2.4,1),m(5.3,7.9,-.05,2.6,1.1),A(3.5,7.6,1.3),A(3.8,7.9,1),this.o.siege||(m(9.2,7.7,.05,2.3,1),g(11.4,7.6,1,.2,"#75634c"));let S=new Ht(Gn(i),new ii({vertexColors:!0,side:Se}));S.castShadow=S.receiveShadow=!0,this.S.add(S)}roof(t,e,i,n){let s=new ce,o=t/2,a=e/2,l=.07,c=[],h=6,f=d=>{let p=1-Math.pow(d,.62)*.92,g=i*d+(d===0?l*.4:0),A=1-(1-p)*.5;return[[-o*p,g,-a*A],[o*p,g,-a*A],[o*p,g,a*A],[-o*p,g,a*A]]};for(let d=0;d<h;d++){let p=f(d/h),g=f((d+1)/h);for(let A=0;A<4;A++){let m=(A+1)%4;c.push(...p[A],...g[A],...p[m],...p[m],...g[A],...g[m])}}let u=f(1);return c.push(...u[0],...u[3],...u[1],...u[1],...u[3],...u[2]),s.setAttribute("position",new It(c,3)),s.computeVertexNormals(),{g:s,c:n}}flagMesh(t,e,i){let n=Ds(128,96,(u,d,p)=>{u.fillStyle=t,u.fillRect(0,0,d,p),u.strokeStyle="rgba(247,241,228,.75)",u.lineWidth=5,u.strokeRect(5,5,d-10,p-10),e&&(u.fillStyle="#f7f1e4",u.font="bold 62px 'Noto Serif KR',serif",u.textAlign="center",u.textBaseline="middle",u.fillText(e,d/2,p/2+4))}),s=new Be(.42*i,.3*i,10,1);s.translate(.21*i,0,0);let o=new ii({map:n,side:Se}),a=this.env.uTime,l=Math.random()*6;o.onBeforeCompile=u=>{u.uniforms.uTime=a,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.z+=sin(position.x*11.-uTime*6.+${l.toFixed(2)})*.05*position.x/${(.42*i).toFixed(2)}; transformed.y+=sin(position.x*7.-uTime*4.)*.015;`)},o.customProgramCacheKey=()=>"flag"+l.toFixed(2)+i;let c=new Re,h=new Ht(s,o);h.position.y=.82*i,h.castShadow=!0;let f=new Ht(new Ue(.009*i,.012*i,1*i,5),new ii({color:"#4a3a26"}));return f.position.y=.5*i,f.castShadow=!0,c.add(f,h),c.cloth=h,c}banner(t){let[e,i]=_e(...t.split(",").map(Number)),n=this.hillFlag=this.flagMesh("#8f8468","\u4E18",1.25);n.position.set(e+.36,this.h(e+.36,i-.22)-.03,i-.22),this.S.add(n)}setHill(t){if(!this.hillFlag||this._hc===t)return;this._hc=t;let e=this.hillFlag.position.clone();this.S.remove(this.hillFlag),this.hillFlag=this.flagMesh(t||"#8f8468","\u4E18",1.25),this.hillFlag.position.copy(e),this.S.add(this.hillFlag)}castle(){let t=this.S,e=Ie(5),i=Ds(256,256,(M,E,y)=>{M.fillStyle="#7b705c",M.fillRect(0,0,E,y);for(let T=0;T<8;T++)for(let B=-1;B<5;B++){let C=.86+e()*.28;M.fillStyle=`rgb(${156*C|0},${143*C|0},${118*C|0})`,M.fillRect(B*64+T%2*32+2,T*32+2,60,28),M.fillStyle="rgba(247,235,205,.18)",M.fillRect(B*64+T%2*32+2,T*32+2,60,4)}for(let T=0;T<60;T++)M.fillStyle=`rgba(70,72,50,${e()*.22})`,M.beginPath(),M.ellipse(e()*E,e()*y,4+e()*16,3+e()*22,0,0,7),M.fill()},1),n=new ii({map:i}),s=8.25,o=this.WH=.62,a=.72,l=(M,E,y,T,B,C)=>{let R=new Gt(M,E,y),D=R.attributes.uv,L=R.attributes.normal;for(let z=0;z<D.count;z++){let k=Math.abs(L.getX(z))>.5?y:M,V=Math.abs(L.getY(z))>.5?y:E;D.setXY(z,D.getX(z)*k*1.1,D.getY(z)*V*1.1)}let U=new Ht(R,n);return U.position.set(T,B,C),U.castShadow=U.receiveShadow=!0,t.add(U),U},c=-5.5,h=11.5,f=2.15,u=3.92;l(a,o+.3,f-c,s,o/2-.15,(c+f)/2),l(a,o+.3,h-u,s,o/2-.15,(u+h)/2);for(let M=c;M<h;M+=.26)M>f-.1&&M<u-.1||l(.1,.15,.15,s-a/2+.05,o+.07,M);l(a+.22,.98,.3,s,.42,f-.02),l(a+.22,.98,.3,s,.42,u+.02),l(a+.22,.24,u-f+.3,s,.94,(f+u)/2);for(let M=f;M<=u;M+=.24)l(.09,.13,.14,s-a/2-.06,1.12,M);let d=[],p="#5a5148",g="#6e3a2c",A=(M,E,y)=>d.push({g:M,c:E,m:y}),m=(f+u)/2;A(new Gt(.5,.36,1.25),"#8a7a5c",F(s,1.24,m));for(let M of[-.6,-.2,.2,.6])A(new Ue(.03,.03,.38,6),g,F(s-.3,1.24,m+M));let S=this.roof(1.05,1.85,.34,p);A(S.g,p,F(s,1.42,m)),A(new Gt(.05,.05,1.05),"#4d3d2e",F(s,1.77,m));for(let M of[_e(8,1)[1]-.55,_e(8,6)[1]+.62])l(a+.3,1,.85,s,.4,M),A(new Gt(.55,.3,.55),"#8a7a5c",F(s,1.05,M)),A(this.roof(1,1,.32,p).g,p,F(s,1.2,M));let _=[[10.6,-1.6,.9],[12.9,-.9,1.1],[13.6,1.6,1.2],[13.4,4.4,1],[12.6,7.6,1.1],[10.4,8,.9],[15.4,2.9,1.7],[15.2,-1.6,1.1],[15.6,6.4,1.2],[11.7,-3.1,1],[11.6,.2,.7],[11.9,6.1,.75],[14.4,-3.2,1.1],[17.2,.6,1.2],[17.4,4.9,1.3],[13.9,9.2,1.1],[9.7,-2.7,.7],[9.6,9,.75],[16.8,8.4,1.1]];for(let[M,E,y]of _){let T=this.h(M,E);A(new Gt(.7*y,.42*y,1*y),"#a08e6c",F(M,T+.2*y,E)),A(new Gt(.72*y,.05*y,1.02*y),g,F(M,T+.4*y,E)),A(this.roof(1.08*y,1.42*y,.34*y,p).g,(M*7|0)%2?"#5d554b":"#66594a",F(M,T+.42*y,E))}let w=new ii({vertexColors:!0,side:Se});w.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <color_fragment>",`#include <color_fragment>
 if(diffuseColor.r<.16&&diffuseColor.g>.06){ float w=.5+.5*sin((abs(vNormal.x)>abs(vNormal.z)?vWp.z:vWp.x)*95.); float hh=.5+.5*sin(vWp.y*120.); diffuseColor.rgb*=.62+.6*w*(.75+.25*hh); }`)};let b=new Ht(Gn(d),w);b.castShadow=b.receiveShadow=!0,t.add(b);let x=Ds(128,128,(M,E,y)=>{M.fillStyle="#5a3a28",M.fillRect(0,0,E,y);for(let T=0;T<6;T++)M.fillStyle="rgba(0,0,0,.28)",M.fillRect(T*22,0,2,y);M.fillStyle="#3b3a34";for(let T of[18,60,102])M.fillRect(0,T,E,9);M.fillStyle="#c6a559";for(let T=10;T<E;T+=22)for(let B of[22,64,106])M.beginPath(),M.arc(T,B,3,0,7),M.fill()});this.doors=[-1,1].map(M=>{let E=new Re,y=(u-f-.28)/2,T=new Ht(new Gt(.09,.8,y),new ii({map:x}));return T.position.set(0,.4,-M*y/2),T.castShadow=T.receiveShadow=!0,E.add(T),E.position.set(s-.12,0,m+M*y),E.s=M,t.add(E),E});let v=M=>{let E=this.flagMesh(this.o.color(this.o.dO),"",1.1);E.position.set(s,1.72,m+M),t.add(E)};v(-.45),v(.45)}burn(t){if(!this.o.siege||!this.fire)return;let e=this.fireSpots,i=this.env.uTime.value;for(let n=0;n<t&&this.fireN<e.length;n++){let[s,o,a,l]=e[this.fireN++];this.fire.add(s,o,a,l,i+n*.16+Math.random()*.2)}this.glow||(this.glow=new Mn("#ff8a3a",0,9,1.4),this.glow.position.set(8.6,1.7,3),this.S.add(this.glow)),this.glowK=Math.min(1,this.fireN/12)}gateHit(){if(this.burn(2),!this.doors)return;let t=this.now;this.tweens.push(e=>{let i=(e-t)/420,n=i<1?Math.sin(i*28)*(1-i)*.05:0;return this.doors.forEach(s=>s.rotation.y=n*s.s),i<1})}gateBreak(){if(this.burn(8),!this.doors)return;let t=this.now;this.tweens.push(e=>{let i=te((e-t)/650,0,1),n=i*i;return this.doors.forEach(s=>{s.rotation.y=-s.s*n*1,s.rotation.z=-n*1.42,s.position.y=.05*n}),i<1})}hexes(){let t=[],e=[],i=[];this.cellV=[];let n=l=>Math.PI/6+l*Math.PI/3,s=1/Math.sqrt(3),o=0;for(let l=0;l<Ld;l++)for(let c=0;c<jl;c++){let[h,f]=_e(c,l),u=this.o.siege&&this.o.cells[c+","+l]==="W",d=o,p=(_,w)=>(u?this.WHv():this.hxY?this.hxY(_,w):this.h(_,w))+.022,g=(_,w)=>(e.push(_,p(_,w),w),o++),A=g(h,f),m=[.45,.86,.86,.95].map(_=>{let w=[];for(let b=0;b<6;b++)for(let x=0;x<3;x++){let v=n(b),M=n(b+1),E=x/3;w.push(g(h+s*_*at(Math.cos(v),Math.cos(M),E),f+s*_*at(Math.sin(v),Math.sin(M),E)))}return w}),S=18;for(let _=0;_<S;_++){let w=(_+1)%S;i.push(A,m[0][w],m[0][_]);for(let[b,x]of[[0,1],[2,3]])i.push(m[b][_],m[b][w],m[x][_],m[b][w],m[x][w],m[x][_])}this.cellV.push({s:d,fill:37,all:o-d})}let a=new ce;a.setAttribute("position",new It(e,3)),this.hc=new ge(new Float32Array(o*4),4),this.hc.setUsage(on),a.setAttribute("color",this.hc),a.setIndex(i),this.hm=new Ht(a,new fi({vertexColors:!0,transparent:!0,depthWrite:!1,side:Se,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.hm.renderOrder=2,this.hm.frustumCulled=!1,this.S.add(this.hm)}WHv(){return .62}paint(t){let e=this.constructor.HL;this.cellV.forEach((i,n)=>{let s=n%jl+","+Math.floor(n/jl),o=this.hlS&&this.HLS[t[s]]||e[t[s]]||e._;for(let a=0;a<i.all;a++){let c=a<i.fill?o[0]:o[1];this.hc.array.set(c,(i.s+a)*4)}}),this.hc.needsUpdate=!0}addUnit(t){let e=this.mob,i=t.type==="cav",n=i?e?4:6:e?8:12,s=i?e?2:3:4,o=Math.ceil(n/s),a=Ie(t.id.charCodeAt(0)*31+t.id.charCodeAt(1)*7+3),l=[];for(let d=0;d<n;d++){let p=d%s,g=Math.floor(d/s),A=Math.min(s,n-g*s);l.push({a:(p-(A-1)/2)*(i?.34:.215)+(a()-.5)*.06,b:(g-(o-1)/2)*(i?.38:.26)*-1+(a()-.5)*.06,ph:a()*10,k:.95+a()*.1,d:a(),alive:!0})}let c=t.oid+t.type;if(!this.flocks[c]){let d=this.flocks[c]=new jh(Pv(t.oid,t.type,this.o.imgUrl),170,{...this.env,team:new q(this.o.color(t.oid)).lerp(new q("#777777"),.3),line:new q(this.o.color(t.oid)).lerp(new q("#0d0a08"),.8)});this.S.add(d.sh,d.body)}let[h,f]=_e(t.x,t.y),u=this.units[t.id]={s:t,key:c,men:l,x:h,z:f,face:t.face,fa:t.face*Math.PI/3,mode:"idle",t0:0,off:[0,0],flag:null,cav:i,size:i?1.3:t.type==="bow"?.95:1.19,foot:i?.094:.05};u.flag=this.flagMesh(this.o.color(t.oid),t.hero?"\u5C07":"",t.hero?1.12:.8),this.S.add(u.flag);{let d=new so(.5,32);d.rotateX(-Math.PI/2);let p=u.base=new Ht(d,new fi({color:this.o.color(t.oid),transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30}));p.renderOrder=2,this.S.add(p);let g=new po(.455,.52,40);g.rotateX(-Math.PI/2);let A=new Ht(g,new fi({color:new q(this.o.color(t.oid)).multiplyScalar(1.25),transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-34}));A.renderOrder=2,A.position.y=.004,p.add(A)}return u}ground0(t,e,i){return this.o.siege&&t>7.86&&t<8.64?Math.abs(e-3.035)>.9?this.WHv():.02:this.h(t,e)}sync(t,e,i){for(let n of t){let s=this.units[n.id];if(!s){if(n.n<=0)continue;s=this.addUnit(n)}if(!s.walking&&n.n>0){let[c,h]=_e(n.x,n.y);Math.hypot(c-s.x,h-s.z)>.01&&(s.rout0!==n.routed&&n.routed?this.glide(s,c,h,520):this.o.phase&&this.o.phase()==="deploy"?this.glide(s,c,h,260):this.glide(s,c,h,420))}s.rout0=n.routed,s.face=n.face;let o=n.n<=0?0:Math.max(1,Math.ceil(s.men.length*n.n/n.n0)),a=s.men.filter(c=>c.alive).length,l=s.men.filter(c=>c.alive).sort((c,h)=>h.b-c.b+(c.d-h.d)*.25);for(;a>o;){let c=l.shift();c.alive=!1,a--,this.fall(s,c)}n.n<=0&&!s.gone&&(s.gone=!0,this.S.remove(s.flag),this.S.remove(s.base)),s.cur=e===n,s.sel=i===n}}glide(t,e,i,n){let s=t.x,o=t.z,a=this.now;t.walking=!0,t.mode="walk",this.tweens.push(l=>{let c=te((l-a)/n,0,1);return t.x=at(s,e,c),t.z=at(o,i,c),c>=1&&(t.walking=!1,t.mode==="walk"&&(t.mode="idle")),c<1})}walk(t,e,i,n){let s=this.units[t.id];if(!s)return n();let o=[[s.x,s.z],...e.map(h=>_e(...h.split(",").map(Number)))],a=this.now,l=i*e.length;s.walking=!0,s.mode="walk";let c=-1;this.tweens.push(h=>{let f=te((h-a)/l,0,1)*(o.length-1),u=Math.min(o.length-2,Math.floor(f)),d=f-u;return s.x=at(o[u][0],o[u+1][0],d),s.z=at(o[u][1],o[u+1][1],d),s.face=(Math.round(Math.atan2(-(o[u+1][1]-o[u][1]),o[u+1][0]-o[u][0])/(Math.PI/3))%6+6)%6,Math.random()<(s.cav?.7:.3)&&this.puff(s.x+(Math.random()-.5)*.6,s.z+(Math.random()-.5)*.4,s.cav?2:1,this.M.dirt,.9),c!==u&&(c=u),f>=o.length-1?(s.walking=!1,s.mode="idle",n(),!1):!0})}fall(t,e){let i=this.manPos(t,e);this.dead.length>(this.mob?60:140)&&this.dead.shift(),this.dead.push({key:t.key,x:i[0]+(Math.random()-.5)*.3,y:i[1],z:i[2]+(Math.random()-.5)*.24,t0:this.now+e.d*260,dir:(t.lastHit||1)*(e.d<.8?1:-1),flip:i[3],size:t.size*e.k,foot:t.foot,fr:7})}clash(t,e,i,n,s){let o=this.units[t.id],a=this.units[e.id];if(!o||!a)return s();let l=Math.hypot(a.x-o.x,a.z-o.z)||1,c=[(a.x-o.x)/l,(a.z-o.z)/l],h=this.now;o.mode="fight",a.mode=a.s.routed?"flee":"fight",o.dir=c,a.dir=[-c[0],-c[1]],a.lastHit=c[0]>=0?-1:1,o.fT=a.fT=h,o.lead=!0,a.lead=!1;let f=o.cav?.62:.42,u=!1;this.tweens.push(d=>{let p=(d-h)/i,g;p<.12?g=-.06*(p/.12):p<.36?g=at(-.06,f,st(.12,.36,p)):p<.74?g=f+Math.sin(p*40)*.015:g=f*(1-st(.74,1,p)),o.off=[c[0]*g,c[1]*g];let A=p>.36?(n?.26:.14)*(1-st(.62,1,p))*st(.36,.44,p):0;if(a.off=[c[0]*A,c[1]*A],p>.34&&!u){u=!0;let m=at(o.x,a.x,.62),S=at(o.z,a.z,.62);this.puff(m,S,n?16:9,this.M.dirt,1.3),this.ink(m,S,c,n?16:9),this.shake(n?.09:.045,n?220:140),s()}if(u&&p<.74&&Math.random()<.25){let m=at(o.x,a.x,.6)+(Math.random()-.5)*.5,S=at(o.z,a.z,.6)+(Math.random()-.5)*.5;Math.random()<.5?this.spark(m,S):this.puff(m,S,1,this.M.dirt,.8)}return p>=1?(o.off=[0,0],a.off=[0,0],o.mode=a.mode="idle",!1):!0})}ram(t,e){let i=this.units[t.id];if(!i)return e();let n=this.now,s=!1;i.mode="fight",i.fT=n,i.dir=[1,0],i.lead=!0,this.tweens.push(o=>{let a=(o-n)/680;return i.off=[a<.25?-.12*a/.25:a<.45?at(-.12,.3,st(.25,.45,a)):.3*(1-st(.55,1,a)),0],a>.45&&!s&&(s=!0,e()),a>=1?(i.off=[0,0],i.mode="idle",!1):!0})}arrows(t,e,i,n){let s=this.units[t.id],o=this.units[e.id];if(!s||!o)return n();s.mode="shoot",s.fT=this.now;let a=s.men.filter(h=>h.alive),l=this.mob?14:this.C?60:28,c=this.now+(this.C?230:150);for(let h=0;h<l;h++){let f=a[h%a.length],u=this.manPos(s,f),d=o.x+(Math.random()-.5)*.85,p=o.z+(Math.random()-.5)*.7;this.arr.push({hot:this.o.siege&&s.s.side!=="R"&&h%3===0,x0:u[0],y0:u[1]+.42,z0:u[2],x1:d,z1:p,y1:this.ground0(d,p)+.02,h:.7+Math.random()*.5+Math.hypot(d-u[0],p-u[2])*.14,t0:c+Math.random()*(this.C?280:150),T:i,stuck:0})}this.arr.length>420&&this.arr.splice(0,this.arr.length-420),setTimeout(()=>{this.dis||(o.lastHit=o.x>=s.x?-1:1,o.off=[0,0],this.puff(o.x,o.z,5,this.M.dirt,.8),this.o.siege&&s.s.side!=="R"&&this.fireN<7&&this.burn(1),n())},(this.C?390:150)+i+110),setTimeout(()=>{s.mode==="shoot"&&(s.mode="idle")},(this.C?390:150)+i+200)}manPos(t,e){let i=t.fa,n=Math.cos(i),s=-Math.sin(i),o=e.b*n-e.a*s,a=e.b*s+e.a*n,l=t.x+o+t.off[0],c=t.z+a*.92+t.off[1],h=this.ground0(l,c);return this.o.siege&&t.s&&this.o.cells[t.s.x+","+t.s.y]==="W"&&!t.walking&&(h=this.WHv()),[l,h,c,Math.cos(t.fa)<-.08?-1:1]}fxInit(){let t=this.fxN=this.mob?260:900,e=Ds(64,64,c=>{let h=c.createRadialGradient(32,32,2,32,32,31);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.5,"rgba(255,255,255,.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=h,c.fillRect(0,0,64,64)}),i=new ce;this.pp=new Float32Array(t*3),this.pc=new Float32Array(t*4),this.ps=new Float32Array(t),i.setAttribute("position",new ge(this.pp,3)),i.setAttribute("aC",new ge(this.pc,4)),i.setAttribute("aS",new ge(this.ps,1)),this.pg=i,this.uPx={value:800};let n=new ne({transparent:!0,depthWrite:!1,uniforms:{map:{value:e},uPx:this.uPx},vertexShader:"attribute vec4 aC; attribute float aS; varying vec4 vC; varying vec2 vS; uniform float uPx; void main(){ vC=aC; vS=vec2(aS,fract(sin(aC.r*91.7+aC.a*0.+float(gl_VertexID)*7.13)*4373.1)); vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=aS*uPx/-mv.z; gl_Position=projectionMatrix*mv; if(aS>.3){ vec4 q=projectionMatrix*vec4(mv.xy,mv.z+min(1.1,aS*1.2),1.); gl_Position.z=q.z/q.w*gl_Position.w; } }",fragmentShader:`uniform sampler2D map; varying vec4 vC; varying vec2 vS; float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y); } float fb(vec2 p){ return n2(p)*.52+n2(p*2.1+3.)*.28+n2(p*4.3+7.)*.20; } void main(){ float a=texture2D(map,gl_PointCoord).r*texture2D(map,gl_PointCoord).a; vec3 k=vC.rgb; float big=smoothstep(.12,.26,vS.x); if(big>0.){ vec2 q=gl_PointCoord*3.2+vS.y*57.; float d=fb(q), e=fb(q+vec2(-.35,-.35)); float r=length(gl_PointCoord-.5)*2.; float s=smoothstep(1.,.25,r+(d-.5)*1.5)*smoothstep(.22,.62,d+.25*(1.-r)); a=mix(a,s*.85*smoothstep(1.,.62,r),big); k*=mix(1.,clamp(.92+(d-e)*2.4+(.5-gl_PointCoord.y)*.35,.55,1.45),big); } gl_FragColor=vec4(k,vC.a*a);
#include <colorspace_fragment>
}`}),s=new to(i,n);if(s.frustumCulled=!1,s.renderOrder=6,this.S.add(s),this.pt=[],this.pi=0,this.wx.k==="rain"){let c=Uv(this)?350:800,h=new Float32Array(c*6),f=.12;for(let p=0;p<c;p++){let g=Math.random()*19-3.5,A=Math.random()*6,m=Math.random()*12-3;h.set([g,A,m,g+f*.35,A+.34,m],p*6)}let u=new ce;u.setAttribute("position",new ge(h,3));let d=new ar({color:"#dfe6e6",transparent:!0,opacity:.34,depthWrite:!1,fog:!1});this.rain=[0,3,6].map(p=>{let g=new $r(u,d);return g.position.y=p,g.frustumCulled=!1,this.S.add(g),g}).slice(0,2)}for(let c=0;c<t;c++)this.pt.push(null);let o=Gn([{g:new Gt(.2,.009,.009),c:"#3a2f22"},{g:new Gt(.045,.035,.004),c:"#d8cdb4",m:F(-.08,0,0)},{g:new Gt(.045,.004,.035),c:"#d8cdb4",m:F(-.08,0,0)},{g:new Ci(.011,.04,4),c:"#55504a",m:F(.11,0,0,0,0,-Math.PI/2)}]);this.arrM=new _i(o,new ii({vertexColors:!0}),440),this.arrM.count=0,this.arrM.frustumCulled=!1,this.S.add(this.arrM),this.arr=[];let a=this.mob?26:60;this.amb=[];let l={dust:["#d9c49a",.05],leaf:["#7a5f35",.07],mist:["#d3d0b4",1.5],snow:["#ffffff",.06],petal:["#f1c9cf",.06]}[this.M.drift];for(let c=0;c<(this.M.drift==="mist"?a*.5:this.M.drift==="snow"?a*3:a);c++)this.amb.push({x:Math.random()*18-3,y:Math.random()*2.6,z:Math.random()*11-2,c:new q(l[0]),s:l[1]*(.6+Math.random()*.8),v:(.25+Math.random()*.5)*(this.wx.k==="wind"?4.5*this.wx.dir:1),p:Math.random()*6})}emit(t){this.pt[this.pi]=t,this.pi=(this.pi+1)%(this.fxN-this.amb.length-2)}puff(t,e,i,n,s){let o=this.ground0(t,e),a=new q(n);for(let l=0;l<i;l++)this.emit({x:t+(Math.random()-.5)*.5,y:o+.05,z:e+(Math.random()-.5)*.35,vx:(Math.random()-.5)*.5,vy:.15+Math.random()*.35,vz:(Math.random()-.5)*.3,g:0,c:a,s:.18*s,gs:.55*s,a:.42,t0:this.now,T:650+Math.random()*450})}ink(t,e,i,n){let s=this.ground0(t,e)+.28;for(let o=0;o<n;o++){let a=new q(o%3?"#4a1f18":"#8c2f24");this.emit({x:t,y:s+(Math.random()-.5)*.25,z:e,vx:i[0]*(.4+Math.random()*1.4)+(Math.random()-.5)*.7,vy:.4+Math.random()*1.1,vz:i[1]*(.4+Math.random())+(Math.random()-.5)*.7,g:4.2,c:a,s:.05+Math.random()*.05,gs:0,a:.9,t0:this.now,T:480})}}spark(t,e){let i=this.ground0(t,e)+.4;for(let n=0;n<3;n++)this.emit({x:t,y:i,z:e,vx:(Math.random()-.5)*2,vy:Math.random()*1.4,vz:(Math.random()-.5)*2,g:5,c:new q("#ffe2a0"),s:.045,gs:0,a:1,t0:this.now,T:230})}shake(t,e){matchMedia("(prefers-reduced-motion:reduce)").matches||(this.shk=t,this.shT=this.now+e,this.shD=e)}resize(){let t=this.host.clientWidth||10,e=this.host.clientHeight||10;this.w=t,this.hh=e,this.R.setSize(t,e,!1),this.cam.aspect=t/e;let i=Math.tan(Rs.degToRad(17.5)),n=this.mob&&t<e*1.2?7.4:13.7,s=6.6*Math.sin(this.el)+1.7;this.d0=Math.max(n/(2*i*this.cam.aspect),s/(2*i))+.9,this.cam.updateProjectionMatrix(),this.uPx.value=e*this.R.getPixelRatio()/(2*i),this.fxN&&this.flocks&&this.cam.matrixWorld&&this.draw()}focus(t,e){if(!this.mob&&!e&&this.zoom<1.15)return;let[i,n]=_e(t.x,t.y),s=[te(i+(this.mob?t.side==="R"?-1.1:t.side==="L"?1.1:0:0),2.6,9.2),te(n*.45+Ye*.55,2,4.2)];this._f=s,this.zg||(this.goal=s)}view(t,e,i,n){this.goal=[e,i],this.zg=n,clearTimeout(this._vz),this._vz=setTimeout(()=>{this.zg=null,this.mob?this._f&&(this.goal=this._f):this.goal=this.zoom<1.15?[oi,Ye+.15]:null},t)}controls(){let t=this.R.domElement;t.style.touchAction="none";let e=new Map,i=0,n=0,s=!1,o=l=>{let c=t.getBoundingClientRect();return[l.clientX-c.left,l.clientY-c.top]};t.addEventListener("pointerdown",l=>{e.set(l.pointerId,o(l)),e.size===1&&(i=0),s=l.button===2;try{t.setPointerCapture(l.pointerId)}catch{}if(e.size===2){let[c,h]=[...e.values()];n=Math.hypot(c[0]-h[0],c[1]-h[1]),i=99}}),t.addEventListener("pointermove",l=>{let c=o(l),h=e.get(l.pointerId);if(!h){if(l.pointerType==="mouse"){let p=this.pick(...c);p!==this.hk&&(this.hk=p,this.o.onHover(p))}return}let f=c[0]-h[0],u=c[1]-h[1];if(i+=Math.abs(f)+Math.abs(u),e.set(l.pointerId,c),i<8)return;if(e.size===2){let[p,g]=[...e.values()],A=Math.hypot(p[0]-g[0],p[1]-g[1]);n&&(this.zoom=te(this.zoom*A/n,.54,2.2)),n=A;return}if(this.goal=null,s){this.az=te(this.az+f*.003,this.az0-.18,this.az0+.18);return}let d=this.d0/this.zoom*Math.tan(Rs.degToRad(17.5))*2/this.hh;this.tgt.x=te(this.tgt.x-f*d,1,10.5),this.tgt.z=te(this.tgt.z-u*d/Math.sin(this.el),.4,6)});let a=l=>{let c=e.get(l.pointerId);if(e.delete(l.pointerId),n=0,c&&i<8&&l.type==="pointerup"&&l.button!==2){let h=this.pick(...c);h&&this.o.onPick(...h.split(",").map(Number))}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("pointerleave",l=>{l.pointerType==="mouse"&&!e.size&&(this.hk=null,this.o.onHover(null))}),t.addEventListener("contextmenu",l=>l.preventDefault()),t.addEventListener("wheel",l=>{l.preventDefault(),this.zoom=te(this.zoom*Math.exp(-l.deltaY*.0011),this.pl?1:.85,this.pl?2.4:1.9)},{passive:!1})}reset(){if(this.az=this.az0,this.mob&&this.w<this.hh*1.2){let t=this.zoom>.7;this.zoom=t?.56:1,this.goal=t?[oi,Ye+.15]:null,t||(this.tgt.x=this.o.siege?3.2:3)}else this.zoom=1,this.goal=[oi,Ye+.15]}pick(t,e){let i=new O(t/this.w*2-1,-(e/this.hh)*2+1,.5).unproject(this.cam).sub(this.cam.position).normalize(),n=this.cam.position,s=0,o,a;for(let d=0;d<6;d++){let p=(s-n.y)/i.y;o=n.x+i.x*p,a=n.z+i.z*p,s=this.ground0(o,a)}let l=null,c=.62;for(let d=0;d<Ld;d++)for(let p=0;p<jl;p++){let[g,A]=_e(p,d),m=Math.hypot(g-o,A-a);m<c&&(c=m,l=p+","+d)}if(l&&(d=>Object.values(this.units).some(p=>p.s.n>0&&p.s.x+","+p.s.y===d))(l))return l;let f=null,u=1e9;for(let d of Object.values(this.units)){if(d.s.n<=0)continue;let p=this.project(d.x,d.z,0),g=this.project(d.x,d.z,d.cav?.78:.6),A=this.pxHex*.36;t>p[0]-A&&t<p[0]+A&&e<p[1]&&e>g[1]&&-p[1]<u&&(u=-p[1],f=d)}return f&&!(l&&this.o.isOpen(l))?f.s.x+","+f.s.y:l}project(t,e,i){let n=new O(t,this.ground0(t,e)+(i||0),e).project(this.cam);return[(n.x+1)/2*this.w,(1-n.y)/2*this.hh]}cell(t,e,i){return this.project(..._e(t,e),i)}loop(t){this.dis||(this.raf=requestAnimationFrame(this.loop),this.step(t))}step(t){let e=t-this.last;!this.low&&!document.hidden&&(this.lag=(this.lag||16)*.93+Math.min(e,300)*.07,this.lagN=(this.lagN||0)+1,this.lagN>45&&this.lag>48&&(this.low=!0,this.R.setPixelRatio(1),this.resize(),this.sun.shadow.autoUpdate=!1));let i=Math.min(60,e)/1e3;this.last=t,this.now=t,this.env.uTime.value=t/1e3;let n=this.tweens;this.tweens=[];for(let x of n)x(t)&&this.tweens.push(x);this.goal&&(this.tgt.x+=(this.goal[0]-this.tgt.x)*Math.min(1,i*4),this.tgt.z+=(this.goal[1]-this.tgt.z)*Math.min(1,i*4)),this.zg?this.zv=(this.zv||1)+(this.zg-(this.zv||1))*Math.min(1,i*7):this.zv=(this.zv||1)+(1-(this.zv||1))*Math.min(1,i*4);let s=this.pl?this.d0:this.d0/(this.zoom*this.zv),o=0,a=0;if(t<this.shT){let x=(this.shT-t)/this.shD;o=Math.sin(t*.09)*this.shk*x,a=Math.cos(t*.12)*this.shk*x*.7}let l=Math.cos(this.el),c=Math.sin(this.el),h=this.pl?this.pl.x:this.tgt.x+o,f=this.pl?this.pl.z:this.tgt.z;this.pl&&(a=0),this.cam.position.set(h+Math.sin(this.az)*l*s,c*s+a,f+Math.cos(this.az)*l*s),this.cam.lookAt(h,.1+a*.5,f),this.cam.updateMatrixWorld(),this.pl&&this.lens(o);let u=this.cam.matrixWorld.elements;this.env.uR.value.set(u[0],0,u[2]).normalize();let d=new O(u[4],u[5],u[6]);this.env.uU.value.set(0,1,0).lerp(d,.62).normalize(),this.S.fog.near=s+(this.M.fogN-13)*.6+1.5,this.S.fog.far=s+(this.M.fogF-20)*.75+2,this.env.uFr.value.set(this.S.fog.near,this.S.fog.far),this.pxHex=this.uPx.value/this.R.getPixelRatio()/s,this.duelOn&&this.duels(t);for(let x in this.flocks)this.flocks[x].begin();this.duelOn&&this.drawCorp(t);for(let x in this.units){let v=this.units[x];if(v.gone)continue;let M=v.face*Math.PI/3-v.fa;for(;M>Math.PI;)M-=2*Math.PI;for(;M<-Math.PI;)M+=2*Math.PI;v.fa+=M*Math.min(1,i*9);let E=this.flocks[v.key],y=v.s,T=v.cav;for(let C of v.men){if(!C.alive)continue;let R=C.gen&&this.flocks["g"+y.oid]||E;if(R.K&&this.duelOn&&!C.ov){this.dress(v,C,t,R,v.s.acted&&!v.cur?.9:1,v.al??1);continue}let[D,L,U,z]=this.manPos(v,C),k=L,V=D,et=U,ot=4,Nt=0,X=v.s.acted&&!v.cur?.9:1,dt=t*.001+C.ph,bt=v.size*C.k,Pt=0;if(y.stun&&y.stun>=this.o.round()&&(X=.7),v.mode==="walk")ot=Math.floor(dt*(T?11:8.5))%4,L+=Math.abs(Math.sin(dt*(T?17:13)))*(T?.045:.02),Pt=T?.08:.03,y.routed&&(z=y.side==="L"?-1:1);else if(v.mode==="fight"){let ut=t-v.fT,Lt=C.d*160;v.dir&&(z=v.dir[0]>=-.05?1:-1);let ye=Math.sin((t+C.ph*300)*.018);ot=v.lead&&ut<260+Lt?T?Math.floor(dt*11)%4:Math.floor(dt*9)%4:ye>-.1?5:T?6:4,D+=(v.dir?v.dir[0]:0)*ye*.05,U+=Math.sin(dt*14)*.02}else if(v.mode==="shoot"){let ut=t-v.fT-C.d*70;ot=ut<140?5:ut<330?6:4}else Nt=Math.sin(dt*1.5)*.012,y.defending&&(ot=T||y.type==="spear"?4:5),y.mo<30&&(D+=Math.sin(dt*9)*.012,X*=.93),y.routed&&(ot=Math.floor(dt*3)%4,X*=.85),T&&Math.sin(dt*.7)>.985&&(ot=6),v.cur&&y.mo>=80&&!T&&Math.sin(dt*3)>.6&&(L+=.02);if(C.ov){let ut=C.ov;(ut.v&&this.flocks["v"+y.oid]||R).add(D,L+(ut.v?.02:-bt*.0746),U,ut.fr,ut.fl,ut.v?.602:bt,.98,(ut.rot||0)*ut.fl,1,ut.ln||0,ut.fb,ut.fl,ut.w||0);continue}R.K&&(L=k+.03,U=et,ot=this.kfr(v,C,t,V,et,R.K),Nt+=(C.d-.5)*.1,ot<116&&(Pt=Math.min(Pt,.03))),R.add(D,L-v.foot,U,ot,z,bt,X*(.93+C.k*.07),Nt*z,v.al??1,Pt)}if(v.men.some(C=>C.alive)){let C=v.men.find(z=>z.alive),R=Math.cos(v.fa)<-.08?1:-1,D=v.x+R*.3+v.off[0],L=v.z-.2+v.off[1],U=this.o.cells[y.x+","+y.y]==="W"&&!v.walking&&this.o.siege?this.WHv():this.ground0(D,L);{let z=v.x+v.off[0],k=v.z+v.off[1],et=this.o.cells[y.x+","+y.y]==="W"&&!v.walking&&this.o.siege?this.WHv():Math.max(this.ground0(z,k),this.ground0(z-.3,k),this.ground0(z+.3,k),this.ground0(z,k-.3));v.base.position.set(z,et+.03,k),v.base.visible&&(v.base.material.opacity=v.cur?.55:this.duelOn?.1:.3)}v.flag.position.set(D,U-(y.routed?.25:0),L),v.flag.rotation.z=y.routed?.45:Math.sin(t*.0016+v.x)*.02,v.flag.cloth.rotation.y=this.wx.k==="wind"&&this.wx.dir<0?Math.PI+.25:-.25}}{let x=0;for(let v in this.units){let M=this.units[v];x<10&&this.uPos.value[x++].set(M.gone?99:M.x,M.gone?99:M.z)}for(;x<10;)this.uPos.value[x++].set(99,99)}this.dead=this.dead.filter(x=>t-x.t0<1700);for(let x of this.dead){let v=te((t-x.t0)/380,0,1);if(t<x.t0){this.flocks[x.key].add(x.x,x.y-x.foot,x.z,x.fr,x.flip,x.size,.95,0,1,0);continue}let M=t-x.t0,E=v*v,y=1-st(800,1650,M);this.flocks[x.key].add(x.x+x.dir*E*.06,x.y-x.foot*(1-E)+.02,x.z,x.fr,x.flip,x.size*(1-.12*E),at(.95,.8,Math.min(1,M/1500)),-x.dir*E*1.5,y,0)}for(let x in this.flocks)this.flocks[x].end();let p=new jt,g=new O,A=new $e,m=new O(1,0,0),S=this.o.crew?(this.arrM.material.emissive.set("#4a3c26"),new O(1,.6,.6)):new O(1.25,1.25,1.25),_=new O,w=this.fl;w.begin();{let x=this.env.uTime.value,v=this.fire.fire.geometry.attributes.iP.array,M=this.fire.fire.geometry.attributes.iT.array;for(let E=0;E<this.fire.n;E++){let y=v[E*4],T=v[E*4+1],B=v[E*4+2],C=v[E*4+3],R=st(0,2.6,x-M[E]);R<=0||(C<.25?w.add(y,T,B,C*1.35,0,1,0,C*1.5,2,E*1.7,1):(w.add(y,T-.02,B,C*1.75*(.45+.55*R),.1,1,0,C*1.55*R,0,E*1.7,1),w.add(y+.05,T-.06,B+.06,C*2*(.35+.65*R),.06,1,0,C*.62*R,1,E*2.3+4,1)))}this.tf=this.tf.filter(E=>t<E.t0+E.T);for(let E of this.tf){let y=t-E.t0;if(y<0)continue;let T=st(0,E.in||260,y)*(1-st(E.T-900,E.T,y));w.add(E.x,E.y,E.z,E.w*(.4+.6*st(0,E.in||260,y)),.05,1,0,E.h*(.25+.75*T),E.row,E.sd,Math.min(1,T*1.6))}}let b=0;this.arr=this.arr.filter(x=>!(x.stuck&&t-x.stuck>(this.o.crew?(x.rk=x.rk??Math.random())<.4?4500:300:9e3)));for(let x of this.arr){let v=te((t-x.t0)/x.T,0,1);if(t<x.t0)continue;let M=B=>[at(x.x0,x.x1,B),at(x.y0,x.y1,B)+x.h*4*B*(1-B),at(x.z0,x.z1,B)],E=M(v),y=M(Math.max(0,Math.min(v,.985)-.015)),T=M(Math.min(v,.985));_.set(T[0]-y[0],T[1]-y[1],T[2]-y[2]).normalize(),A.setFromUnitVectors(m,_),v>=1&&!x.stuck&&(x.stuck=t),g.set(E[0]-_.x*.06*(v>=1?1:0),E[1]-_.y*.06*(v>=1?1:0),E[2]),p.compose(g,A,S),b<440&&this.arrM.setMatrixAt(b++,p),x.hot&&(x.sd=x.sd||Math.random()*9,x.stuck?t-x.stuck<2600&&E[1]>(this.o.crew?.45:0)&&w.add(E[0],E[1]+.02,E[2],.15,0,1,0,.19,2,x.sd,st(0,250,t-x.stuck)*(1-st(1700,2600,t-x.stuck))):(w.add(E[0]+_.x*.12,E[1]+_.y*.12,E[2]+_.z*.12,.125,_.x,_.y,_.z,.42,3,x.sd,1,!0),Math.random()<.1&&this.emit({x:E[0],y:E[1],z:E[2],vx:_.x*.2,vy:.12,vz:_.z*.2,g:.4,c:new q("#ff9a3c"),s:.024,gs:-.01,a:1,t0:this.now,T:420})))}w.end(),this.arrM.count=b,this.arrM.instanceMatrix.needsUpdate=!0;for(let x=0;x<this.fxN;x++){this.ps[x]=0;let v=this.pt[x];if(!v)continue;let M=(t-v.t0)/v.T;if(M>=1){this.pt[x]=null;continue}let E=(t-v.t0)/1e3;this.pp[x*3]=v.x+v.vx*E,this.pp[x*3+1]=Math.max(-.1,v.y+v.vy*E-.5*v.g*E*E),this.pp[x*3+2]=v.z+v.vz*E,this.pc.set([v.c.r,v.c.g,v.c.b,v.a*(1-M)],x*4),this.ps[x]=v.s+v.gs*M}if(this.amb.forEach((x,v)=>{let M=this.fxN-1-v;if(M<0)return;let E=t/1e3,y=this.M.drift==="mist",T=this.M.drift==="snow",B=((x.x+E*x.v*(y?.25:T?.6:1)+3)%18+18)%18-3,C=T?((x.y-E*.5)%2.6+2.6)%2.6:y?.18+x.y*.08:.2+x.y*.55+Math.sin(E*1.3+x.p)*.2;this.pp[M*3]=B,this.pp[M*3+1]=C,this.pp[M*3+2]=x.z+Math.sin(E*.7+x.p)*.3,this.pc.set([x.c.r,x.c.g,x.c.b,y?.13:T?.85:.55],M*4),this.ps[M]=x.s}),this.pg.attributes.position.needsUpdate=this.pg.attributes.aC.needsUpdate=this.pg.attributes.aS.needsUpdate=!0,this.glow&&(this.glow.intensity=this.glowK*(9+Math.sin(t*.013)*1.6+Math.sin(t*.031)*1.2)),this.fireN&&Math.random()<.5){let x=this.fireSpots[Math.random()*this.fireN|0];this.emit({x:x[0]+(Math.random()-.5)*x[3]*.6,y:x[1]+x[3]*.5,z:x[2],vx:.15+Math.random()*.3,vy:.7+Math.random()*.7,vz:(Math.random()-.5)*.2,g:0,c:new q("#ffae4a"),s:.018+Math.random()*.02,gs:0,a:1,t0:this.now,T:900+Math.random()*700})}this.rain&&this.rain.forEach((x,v)=>{x.position.y=((v*6-t*.011)%12+12)%12-6}),this.o.onFrame&&this.o.onFrame(this),this.draw()}draw(){this.R.render(this.S,this.cam)}dusk(){let t=this.now,e=this.sun.intensity,i=new q("#b0663c"),n=this.sun.color.clone(),s=this.S.fog.color.clone(),o=new q("#8a5a48");this.tweens.push(a=>{let l=te((a-t)/1400,0,1);return this.sun.color.copy(n).lerp(i,l),this.sun.intensity=e*(1-.45*l),this.S.fog.color.copy(s).lerp(o,l*.7),this.env.uFog.value.copy(this.S.fog.color),this.env.uTint.value.set(...this.M.tint).multiply(new O(1-.1*l,1-.32*l,1-.38*l)),l<1})}dispose(){this.dis=!0,cancelAnimationFrame(this.raf),this.ro.disconnect(),this.S.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material;e.map&&!Object.values(Sr).includes(e.map)&&e.map.dispose(),e.dispose()}});for(let t in Sr)Sr[t].dispose();this.R.dispose(),this.R.forceContextLoss(),this.R.domElement.remove()}},$t=(r,t)=>{let e=new q(r);return[e.r,e.g,e.b,t]};Qn.HL={_:[$t("#494330",0),$t("#494330",.1)],move:[$t("#6f9a56",.2),$t("#e6edc4",.17)],path:[$t("#d0af4f",.4),$t("#ffe9a8",.95)],attack:[$t("#b0392c",.3),$t("#e0503c",.95)],current:[$t("#e2bd5e",.28),$t("#ffd873",1)],flank:[$t("#d9a83a",.42),$t("#ffd873",1)],rear:[$t("#b0392c",.5),$t("#ff7a5e",1)],facing:[$t("#e2bd5e",.36),$t("#ffe9a8",1)],threat:[$t("#a8382c",.22),$t("#b8483a",.2)],hill:[$t("#c6a559",0),$t("#c6a559",.55)],deploy:[$t("#6f9a56",.17),$t("#e6edc4",.38)]};window.Board3D=Qn;var Nd=.9,Xt=Math.sin(Nd),tc=Math.cos(Nd),ec={".":[.05,.05,"#b3ab6c"],s:[.05,.07,"#98a65f"],d:[.07,.12,"#d6b47a"],f:[.07,.08,"#6f7d47"],j:[.06,.07,"#55703f"],h:[.17,.26,"#a39a62"],m:[.62,.75,"#8b806a"],S:[.8,.85,"#a5a49e"],w:[-.005,.05,"#7d8355"],p:[.03,.01,"#a9b35c"],g:[.24,.36,"#94866a"],x:[.12,.1,"#a89670"],",":[.05,.05,"#aeaa6a"],C:[.04,0,"#b8a878"],b:[.03,.02,"#b0a468"],r:[.04,.04,"#97a35f"],R:[.03,.04,"#98a262"],"~":[-.42,.05,"#a89a6c"]},$h=class{constructor(t,e){this.o=e,this.mob=e.mobile,this.U=e.SZ*Math.sqrt(3),this.sea=e.season,this.wx={k:"clear",dir:1};let i=this.R=new Mr({antialias:!0,alpha:!1});i.setPixelRatio(Math.min(devicePixelRatio||1,this.mob?1.5:1.75)),i.shadowMap.enabled=!0,i.shadowMap.type=nn,i.toneMapping=Bi,t.prepend(i.domElement),i.domElement.id="map3",this.host=t,this.S=new Nn,this.S.background=new q("#7f9a98"),this.cam=new Hn(-5,5,5,-5,-60,120),this.env={uTime:{value:0}},this.uIce={value:0},this.hemi=new Es("#f1eee2","#8a7a5a",2.1);let n=this.sd=new O(-.62,.66,-.42).normalize(),s=this.sun=new Ts("#ffe9c4",2.9);s.castShadow=!0,s.shadow.mapSize.set(this.mob?1024:2048,this.mob?1024:2048),s.shadow.bias=-.0012,s.shadow.normalBias=.03,this.S.add(this.hemi,s,s.target);let o=this.T=e.tiles.map((a,l)=>({i:l,t:a.castle?"C":a.t,x:a.x/this.U,z:a.y/this.U,c:l%e.W,r:Math.floor(l/e.W)}));this.dy=e.SZ*1.5/this.U,this.z0=o[0].z,this.x0=o[0].x,this.links(),this.build(),this.view=[0,0,0,0],this.dirty=!0,this.last=0,this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}at(t,e){let{W:i,H:n}=this.o;return t<0||e<0||t>=i||e>=n?null:this.T[e*i+t]}nb(t){return(t.r&1?[[1,0],[1,-1],[0,-1],[-1,0],[0,1],[1,1]]:[[1,0],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1]]).map(([i,n])=>this.at(t.c+i,t.r+n)).filter(Boolean)}links(){this.seg={};let t=o=>"rRb".includes(o.t),e=o=>o.t==="~",i=new Map,n=this.T.filter(o=>t(o)&&this.nb(o).some(e));for(n.forEach(o=>i.set(o.i,1));n.length;){let o=[];for(let a of n)for(let l of this.nb(a))t(l)&&!i.has(l.i)&&(i.set(l.i,i.get(a.i)+1),o.push(l));n=o}let s=(o,a)=>e(a)||(i.get(a.i)??99)<(i.get(o.i)??99)?1:-1;for(let o of this.T){if(!t(o))continue;let a=this.nb(o),l=a.filter(t),c=l.slice();if(l.length<2){let d=a.filter(e);d.length&&c.push(d[0])}let h=o.t==="R"||o.t==="b"&&a.some(d=>d.t==="R"),f=h?.2:.11,u=[];for(let d of c){let p=d.t==="R"||d.t==="~"||d.t==="b"&&h;u.push([o.x,o.z,(o.x+d.x)/2,(o.z+d.z)/2,f,p?.2:.11,s(o,d)]),e(d)&&u.push([(o.x+d.x)/2,(o.z+d.z)/2,d.x,d.z,.2,.3,1])}c.length||u.push([o.x-.2,o.z,o.x+.2,o.z,f,f,1]),this.seg[o.i]=u}}near(t,e){let i=Math.round((e-this.z0)/this.dy),n=[];for(let s=i-1;s<=i+1;s++){let o=Math.round(t-this.x0-.5*((s%2+2)%2));for(let a=o-1;a<=o+1;a++){let l=this.at(te(a,0,this.o.W-1),te(s,0,this.o.H-1));if(!l)continue;let c=this.x0+a+.5*((s%2+2)%2),h=this.z0+s*this.dy,f=(t-c)**2+(e-h)**2;f<1.4&&n.push([l,f])}}return n}sample(t,e){let i=t+(Ke(t*1.4+3,e*1.4)-.5)*.5+(Ke(t*4.1,e*4.1+2)-.5)*.16,n=e+(Ke(t*1.4,e*1.4+9)-.5)*.46+(Ke(t*4.1+7,e*4.1)-.5)*.16,s=this.near(i,n),o=0,a=0,l=0,c=null,h=0,f={};for(let[b,x]of s){let v=Math.exp(-x*7.5);l+=v;let M=ec[b.t]||ec["."];o+=M[0]*v,a+=M[1]*v,f[b.t]=(f[b.t]||0)+v,v>h&&(h=v,c=b)}if(!l)return{h:-.42,mix:{"~":1},best:null,river:9};o/=l,a/=l;for(let b in f)f[b]/=l;let u=hi(t*2.3+5,e*2.3+1,4),d=1-Math.abs(hi(t*1.5+11,e*1.5+4,4)*2-1),p=o+(a>.3?(d*d-.42)*a*1.25+(u-.5)*a*.5:(u-.47)*a*1.3),g=1-(f["~"]||0);g<.98&&(p=at(-.42,Math.max(p,.02),st(.34,.62,g+(u-.5)*.16)));let A=9,m=0,S=0,_=new Set;for(let[b]of s){if(_.has(b.i))continue;_.add(b.i);let x=this.seg[b.i];if(x)for(let[v,M,E,y,T,B,C]of x){let R=E-v,D=y-M,L=te(((i-v)*R+(n-M)*D)/(R*R+D*D||1),0,1),U=Math.hypot(i-v-R*L,n-M-D*L)-at(T,B,L)*(.85+u*.35);U<A&&(A=U);let z=Math.hypot(R,D)||1,k=Math.exp(-Math.max(0,U+.2)*9)*(C||1)/z;m+=R*k,S+=D*k}}A<.16&&(p=at(-.13,p,st(-.05,.16,A)));for(let[b,x]of s)if(b.t==="C"&&x<.3){let v=(t-b.x)**2+(e-b.z)**2;p=at(.05,p,st(.1,.3,v))}let w=Math.hypot(m,S)||1;return{h:p,mix:f,best:c,river:A,n:u,rd:d,fx:m/Math.max(w,.25),fz:S/Math.max(w,.25)}}build(){let{W:t,H:e}=this.o,i=2.2,n=this.x0-1.2-i,s=this.x0+t+.7+i,o=this.z0-1.2-i,a=this.z0+(e-1)*this.dy+1.2+i,l=this.mob?5.6:9.5,c=Math.round((s-n)*l),h=Math.round((a-o)*l);this.nx=c,this.nz=h,this.gb=[n,s,o,a];let f=new Float32Array((c+1)*(h+1)*3),u=[];this.info=[];let d=0;for(let m=0;m<=h;m++)for(let S=0;S<=c;S++){let _=at(n,s,S/c),w=at(o,a,m/h),b=this.sample(_,w);this.info.push(b),f[d++]=_,f[d++]=b.h,f[d++]=w/Xt}for(let m=0;m<h;m++)for(let S=0;S<c;S++){let _=m*(c+1)+S,w=_+1,b=_+c+1,x=b+1;u.push(_,b,w,w,b,x)}let p=this.g=new ce;p.setAttribute("position",new ge(f,3)),p.setIndex(u),p.computeVertexNormals(),p.setAttribute("color",new ge(new Float32Array(f.length),3));let g=new Float32Array(f.length/3*2);for(let m=0;m<g.length/2;m++)g[m*2]=f[m*3]*.55,g[m*2+1]=f[m*3+2]*.55;p.setAttribute("uv",new ge(g,2));let A=new Ht(p,ql(2.1,.5));A.receiveShadow=A.castShadow=!0,A.frustumCulled=!1,this.S.add(A),this.water(n,s,o,a,c,h),this.castles(),this.paint(),this.trees(),this.life()}water(t,e,i,n,s,o){let a=s+1,l=o+1,c=new Uint16Array(a*l*4),h=Mo.toHalfFloat;this.info.forEach((g,A)=>{c[A*4]=h(-.045-g.h),c[A*4+1]=h(Math.min(g.river,3)),c[A*4+2]=h(g.fx||0),c[A*4+3]=h(g.fz||0)});let f=new Li(c,a,l,ni,We);f.magFilter=f.minFilter=Xe,f.needsUpdate=!0;let u=new Be(e-t+30,(n-i)/Xt+30,1,1);u.rotateX(-Math.PI/2),u.translate((t+e)/2,-.045,(i+n)/2/Xt);let d=new ne({transparent:!0,uniforms:{uTime:this.env.uTime,uIce:this.uIce,uT:{value:f},uB:{value:new me(t,i,e-t,n-i)},uSun:{value:this.sd}},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uTime; uniform float uIce; uniform sampler2D uT; uniform vec4 uB; uniform vec3 uSun; varying vec2 vP; ${Wi}
   void main(){ vec2 uv=vec2((vP.x-uB.x)/uB.z,(vP.y*${Xt.toFixed(5)}-uB.y)/uB.w); vec4 q=texture2D(uT,clamp(uv,0.,1.)); float dep=max(q.r,0.); float rv=1.-smoothstep(.02,.30,q.g); if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))){ dep=.37; rv=0.; } if(q.r<-.004&&dep<=0.) discard; vec2 f=q.ba; f*=min(1.,1./max(length(f),.001));
    float t=uTime; vec2 g1=flow(vP*7.,f*1.9,t*.42)*.75+flow(vP*15.,f*3.2,t*.6)*.45; vec2 g2=gr(vP*vec2(1.7,2.6)+vec2(t*.10,t*.16))*.8+gr(vP*vec2(4.6,6.)-vec2(t*.16,-t*.12))*.5+gr(vP*13.+vec2(-t*.3,t*.2))*.25; vec2 g=mix(g2,g1,rv)*(1.-uIce*rv); vec3 N=normalize(vec3(-g.x*.34,1.,-g.y*.34)); vec3 V=vec3(0.,${Xt.toFixed(4)},${tc.toFixed(4)});
    float d1=1.-exp(-dep*30.), d2=smoothstep(.04,.37,dep); vec3 c=mix(vec3(.19,.27,.19),vec3(.045,.145,.135),d1); c=mix(c,vec3(.022,.095,.135),d2); c+=.028*(wv(vP*.55)-.5)*vec3(.6,1.,1.1);
    vec3 R=reflect(-V,N); float fr=.10+.9*pow(1.-max(dot(N,V),0.),2.6); vec3 sky=mix(vec3(.62,.70,.72),vec3(.20,.36,.47),smoothstep(.35,1.,R.y)); c=mix(c,sky,clamp(fr*.85,0.,.62)); float sp=pow(max(dot(normalize(vec3(-.35,.9,.25)*1.+V),N),0.),180.); c+=vec3(1.,.93,.78)*sp*.30;
    float edge=1.-smoothstep(.0,.03,dep); float nz=wv(vP*9.-f*t*1.4+vec2(0.,t*.12)); float foam=edge*smoothstep(.50,.66,nz+.10*sin(dep*260.-t*1.6))*mix(.75,.42,rv); foam+=rv*smoothstep(.66,.80,wv((vP-f*t*.22)*vec2(13.)))*.22*d1; c=mix(c,vec3(.80,.86,.84),clamp(foam,0.,.8));
    float ic=uIce*rv; float ck=smoothstep(.03,.0,abs(n(vP*5.)-.5))+.5*smoothstep(.02,.0,abs(n(vP*11.)-.5)); c=mix(c,mix(vec3(.38,.52,.60)+.10*wv(vP*2.2),vec3(.88,.95,.98),clamp(ck,0.,1.)*.7),ic); gl_FragColor=vec4(c,mix(clamp(d1*1.05+.30+foam,0.,1.),1.,max(d2,ic)));
   #include <colorspace_fragment>
   }`}),p=new Ht(u,d);p.frustumCulled=!1,p.renderOrder=1,this.S.add(p)}paint(){let t=this.g.attributes.color.array,e=this.g.attributes.position.array,i=this.g.attributes.normal.array,n=this.sea,s={};for(let p in ec)s[p]=new q(ec[p][2]);let o=(p,g,A)=>s[p].lerp(new q(g),A),a=[".",",","s","h","f","j","r","R","b","p","w"];if(n==="\uBD04")for(let p of a)o(p,"#8fa75c",.38);if(n==="\uC5EC\uB984")for(let p of a)o(p,"#6f8a42",.4);if(n==="\uAC00\uC744"){for(let p of[".","s","h","r","R","b"])o(p,"#c29a4a",.5);o("p","#d9b03f",.75),o("f","#a8743a",.45)}if(n==="\uACA8\uC6B8")for(let p of a)o(p,"#a59c80",.5);let l=new q("#eef1f2"),c=new q("#6f6658"),h=new q("#d8c593"),f=new q("#7c7350"),u=new q,d=new q;for(let p=0;p<this.info.length;p++){let g=this.info[p];u.setRGB(0,0,0);for(let E in g.mix)d.copy(s[E]||s["."]),u.r+=d.r*g.mix[E],u.g+=d.g*g.mix[E],u.b+=d.b*g.mix[E];let A=e[p*3],m=g.h,S=e[p*3+2]*Xt,_=i[p*3+1],w=g.n??.5,b=1-_,x=(g.mix.m||0)+(g.mix.S||0)+(g.mix.g||0);if(u.lerp(c,te(st(.1,.42,b)*(.35+x),0,.85)),g.mix["~"]>.02&&u.lerp(h,(1-st(.012,.05,m))*.85),g.river<.24&&u.lerp(f,(1-st(.04,.24,g.river))*.62),m<.022&&m>-.2&&u.multiplyScalar(at(.62,1,st(-.05,.022,m))),g.mix.p>.4){let E=Math.min(Math.abs((A*5.2%1+1)%1-.5),Math.abs((S*6.4%1+1)%1-.5));u.multiplyScalar(E<.07?.66:1.04)}g.mix.w>.4&&u.lerp(d.set("#4f6350"),st(.52,.62,w)*.6);let v=(g.mix.S||0)*st(.45,.95,m+(w-.5)*.5)*1.1+(g.mix.m||0)*st(.85,1.15,m)*.6;if(n==="\uACA8\uC6B8"&&m>-.01){let E=(g.mix.j||0)+(g.mix.d||0)*.6;v=Math.max(v,(.84-E*.62)*st(.18,.5,w+.12)*te(1.25-b*1.6,0,1))}n==="\uBD04"&&(v*=.85),n==="\uC5EC\uB984"&&(v*=.7),u.lerp(l,te(v,0,.95));let M=.74+w*.34;t[p*3]=u.r*M,t[p*3+1]=u.g*M,t[p*3+2]=u.b*M}this.g.attributes.color.needsUpdate=!0,this.uIce.value=n==="\uACA8\uC6B8"?1:0}trees(){this.tm&&this.tm.forEach(g=>{this.S.remove(g),g.dispose&&g.dispose()}),this.tm=[];let t=Ie(21),e=[[],[],[]],i={f:this.mob?7:11,j:this.mob?8:13,h:2.6,s:1.1,".":1.5,m:2.4,x:3,r:1.8,R:1.8,b:1.5,",":.5,p:.35,w:1.6,g:1.2};for(let g of this.T){let A=this.imp&&this.imp[g.i],m=(i[g.t]||0)*(A&&(A.imp||A.b)?A.imp==="farm"||A.b?0:.3:1);m=Math.floor(m)+(t()<m%1?1:0);for(let S=0,_=0;S<m&&_<40;_++){let w=t()*6.28,b=Math.sqrt(t())*(g.t==="f"||g.t==="j"?.52:.5),x=g.x+Math.cos(w)*b,v=g.z+Math.sin(w)*b*.9,M=this.sample(x,v);if(M.h<0||M.river<.05||M.h>.62||M.mix.C>.25){S+=.34;continue}let E=g.t==="j"?2:g.t==="m"||g.t==="x"||t()<(g.t==="f"?.62:.4)?0:1;e[E].push([x,M.h,v/Xt,(E===0?.36:.33)*(.75+t()*.5)]),S++}}let n=this.sea,s=n==="\uACA8\uC6B8",o=[],a=s?"winter":n==="\uBD04"?"spring":n==="\uAC00\uC744"?"autumn":"green";e.forEach((g,A)=>g.forEach(([m,S,_,w])=>o.push([m,S-.006,_,A===0?s&&t()<.6?"pineS":"pine":A===2||n==="\uBD04"&&t()<.45?"green":a,t()*3|0,w*(A===0?.205:.2),(A===2?.82:s?.78:1.04)*(.84+t()*.3),t()<.5]))),this.uRt||(this.uRt={value:new O(1,0,0)});let l=Hi("art/n_trees.webp");(l.cbs=l.cbs||[]).push(()=>this.dirty=!0);let c=En(o,{map:l,el:Math.PI/2-Math.atan2(tc,Xt)*1,uRt:this.uRt,uTime:this.env.uTime,sun:this.sd,sway:.01});c.dispose=()=>{c.geometry.dispose(),c.material.dispose()},this.S.add(c),this.tm.push(c);let h=[],f={r:5,R:5,b:3,w:9,".":2.2,s:3.2,h:2,f:2,j:3,p:.6,",":1.4},u=this.mob?.5:1;for(let g of this.T){let A=(f[g.t]||0)*u;for(let m=0;m<A;m++){let S=t()*6.28,_=Math.sqrt(t())*.52,w=g.x+Math.cos(S)*_,b=g.z+Math.sin(S)*_*.9,x=this.sample(w,b);if(x.h<-.02||x.river<0||x.h>.5||x.mix.C>.3)continue;let v=x.river<.12||g.t==="w";h.push([w,x.h-.004,b/Xt,"grass",v?3:t()<.5?0:1,v?.13+t()*.06:.12+t()*.05,.55+t()*.28,t()<.5])}}let d={\uBD04:[.8,1,.52],\uC5EC\uB984:[.66,.86,.4],\uAC00\uC744:[1.05,.82,.42],\uACA8\uC6B8:[1.1,1.06,.95]}[n]||[1,1,1],p=En(h,{map:Hi("art/n_grassclump.webp"),el:Math.PI/2-Math.atan2(tc,Xt)*1,uRt:this.uRt,uTime:this.env.uTime,uTint:{value:new O(...d)},sway:.1});this.S.add(p),this.tm.push(p)}castles(){let t=Object.create(Qn.prototype),e=[],i=(o,a,l)=>e.push({g:o,c:a,m:l}),n={n:["#b3a68d","#4d4640"],c:["#cfc4a8","#4f5a50"],w:["#a39b8b","#41474e"],s:["#c0a884","#5f4334"],cap:["#cdbb95","#7d5f2a"]};for(let o of this.o.castles){let a=o.x/this.U,l=o.y/this.U/Xt-.04,c=.05,[h,f]=n[o.cap?"cap":o.style]||n.c,u=o.cap?1.22:1,d=.42*u,p=.1*u;i(new Gt(2*d,.02,2*d),"#b5a27a",F(a,c,l));for(let[A,m,S,_]of[[0,-d,2*d,.06],[0,d,2*d,.06],[-d,0,.06,2*d],[d,0,.06,2*d]])i(new Gt(S,p,_),h,F(a+A,c+p/2,l+m));for(let A of[-1,1])for(let m of[-1,1])i(new Gt(.1*u,p*1.45,.1*u),h,F(a+A*d,c+p*.75,l+m*d)),i(t.roof(.17*u,.17*u,.08*u,f).g,f,F(a+A*d,c+p*1.45,l+m*d));i(new Gt(.24*u,p*1.7,.12*u),h,F(a,c+p*.85,l+d)),i(new Gt(.09*u,p*.9,.13*u),"#3a2a20",F(a,c+p*.45,l+d+.002)),i(t.roof(.36*u,.24*u,.12*u,f).g,f,F(a,c+p*1.7,l+d));let g=c;for(let[A,m]of[[.3,.13],[.21,.1],...o.cap?[[.14,.1]]:[]])i(new Gt(A*u,m*u,A*.8*u),"#9b4a35",F(a,g+m*u/2,l-.06*u)),g+=m*u,i(t.roof((A+.13)*u,(A*.8+.13)*u,.085*u,f).g,f,F(a,g,l-.06*u)),g+=.045*u;for(let[A,m]of[[-.27,.2],[.27,.2],[-.28,-.02],[.28,-.02],[-.27,-.26],[.27,-.26],[-.13,.25],[.13,.25]])i(new Gt(.09*u,.06*u,.08*u),"#b59f7a",F(a+A*u,c+.04*u,l+m*u)),i(t.roof(.135*u,.125*u,.055*u,f).g,f,F(a+A*u,c+.065*u,l+m*u))}for(let o of this.T)if(o.t==="b"){let a=0,l=0;for(let[M,E,y,T]of this.seg[o.i]||[]){let B=Math.atan2(T-E,y-M)*2;a+=Math.cos(B),l+=Math.sin(B)}let c=Math.atan2(l,a)/2,h=c+Math.PI/2,f=Math.cos(h),u=Math.sin(h),d=o.x,p=o.z,g=M=>{let E=.14;for(;E<.95;){let y=this.sample(d+f*M*E,p+u*M*E);if(y.h>.028&&y.river>.05)break;E+=.03}return Math.min(.95,E)+.1},A=g(1),m=g(-1),S=m+A,_=12,w=Math.atan2(-u/Xt,f),b=Math.hypot(f,u/Xt),x=M=>{let E=at(-m,A,M);return[d+f*E,.045+.13*Math.sin(Math.PI*M),(p+u*E)/Xt]},v=[-(u/Xt)/b,f/b];for(let M=0;M<_;M++){let E=x(M/_),y=x((M+1)/_),T=Math.hypot(y[0]-E[0],y[2]-E[2]),B=Math.atan2(y[1]-E[1],T),C=new jt().multiplyMatrices(F((E[0]+y[0])/2,(E[1]+y[1])/2,(E[2]+y[2])/2,0,w,0),F(0,0,0,0,0,B));i(new Gt(T*1.06,.03,.26),M%2?"#b98d58":"#a87c49",C);for(let R of[-1,1])i(new Gt(T*1.06,.02,.02),"#8e2f24",new jt().multiplyMatrices(C,F(0,.085,R*.13))),i(new Gt(.022,.1,.022),"#7a271e",new jt().multiplyMatrices(C,F(0,.045,R*.13)))}for(let M of[.3,.7]){let E=x(M);for(let y of[-1,1])i(new Ue(.02,.024,.34,6),"#5d4128",F(E[0]+v[0]*y*.1,E[1]-.17,E[2]+v[1]*y*.1))}for(let M of[0,1]){let E=x(M);i(new Gt(.11,.1,.32),"#bdb29a",F(E[0],E[1]-.03,E[2],0,w,0));for(let y of[-1,1])i(new Gt(.05,.2,.05),"#cfc5ac",F(E[0]+v[0]*y*.155,E[1]+.05,E[2]+v[1]*y*.155))}}let s=new Ht(Gn(e),new ii({vertexColors:!0,side:Se}));s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,this.S.add(s)}life(){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,31);i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64);let n=new xn(t);this.smoke=[];let s=this.mob?3:5;for(let A of this.o.castles)for(let m=0;m<s;m++)this.smoke.push([A.x/this.U+(m%2?.12:-.1),A.y/this.U/Xt-.1,m/s+Math.random()*.1]);let o=new Be(1,1),a=new fi({map:n,transparent:!0,depthWrite:!1,color:"#e9e4d8",opacity:.42});this.sm=new _i(o,a,this.smoke.length),this.sm.frustumCulled=!1,this.sm.renderOrder=5,this.S.add(this.sm);let l=Gn([{g:new Gt(.2,.035,.07),c:"#5b3f28"},{g:new Gt(.05,.05,.075),c:"#5b3f28",m:F(.1,.02,0,0,0,.4)},{g:new Be(.13,.17),c:"#efe6cf",m:F(-.005,.13,0,0,.25,0)}]);this.bm=new _i(l,new ii({vertexColors:!0,side:Se}),14),this.bm.frustumCulled=!1,this.bm.castShadow=!0,this.S.add(this.bm),this.boats=[];let c=this.T.filter(A=>A.t==="R"),h=A=>this.nb(A).filter(m=>m.t==="R");c.forEach((A,m)=>{m%4===0&&this.boats.length<6&&h(A).length&&h(h(A)[0]).length>1&&this.boats.push({a:A,b:h(A)[0],q:0,p:null,v:.09+Math.random()*.05})}),this.way=h;let f=this.T.filter(A=>A.t==="~"&&this.nb(A).length===6&&this.nb(A).every(m=>m.t==="~"));for(let A=0;A<8&&f.length;A++){let m=f[(A*17+5)%f.length];this.boats.push({s:[m.x,m.z],ph:Math.random()*6,R:.8+Math.random()*.6})}let u=new ne({transparent:!0,depthWrite:!1,uniforms:{uTime:this.env.uTime},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uTime; varying vec2 vP; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ vec2 p=vP*.16+vec2(uTime*.02,uTime*.008); float a=n(p)*.6+n(p*2.3)*.3+n(p*5.)*.1; gl_FragColor=vec4(.05,.06,.07,smoothstep(.55,.75,a)*.17); }"}),d=new Be(120,110);d.rotateX(-Math.PI/2),d.translate(24,1.6,22);let p=new Ht(d,u);p.renderOrder=6,p.material.depthTest=!1,this.S.add(p);let g=new ce;g.setAttribute("position",new It([0,0,0,-.09,.03,-.05,-.03,0,.02,0,0,0,.03,0,.02,.09,.03,-.05],3)),this.bd=new _i(g,new fi({color:"#2b2a26",side:Se}),22),this.bd.frustumCulled=!1,this.S.add(this.bd)}alive(t){let e=t/1e3,i=this.sea==="\uACA8\uC6B8",n=new $e,s=new ui,o=new O,a=new O,l=new jt;n.copy(this.cam.quaternion),this.smoke.forEach(([u,d,p],g)=>{let A=(e*.16+p)%1,m=(.07+A*.26)*(A>.8?(1-A)*5:1);l.compose(o.set(u+A*.32+Math.sin(e+p*9)*.02,.3+A*.75,d),n,a.set(m,m,m)),this.sm.setMatrixAt(g,l)}),this.sm.instanceMatrix.needsUpdate=!0;let c=Math.min(.2,e-(this.lt||e));this.lt=e;let h=0;for(let u of this.boats){let d,p,g;if(u.s){let A=e*.05+u.ph;d=u.s[0]+Math.cos(A)*u.R,p=(u.s[1]+Math.sin(A)*u.R*.6)/Xt,g=-A-Math.PI/2}else{if(i)continue;if(u.q+=c*u.v,u.q>=1){let A=this.way(u.b).filter(S=>S!==u.a),m=u.a;u.a=u.b,u.b=A.length?A[Math.floor(Math.random()*A.length)]:m,u.q=0}d=at(u.a.x,u.b.x,u.q),p=at(u.a.z,u.b.z,u.q)/Xt,g=Math.atan2(-(u.b.z-u.a.z)/Xt,u.b.x-u.a.x)}u.r=u.r==null?g:u.r+Math.atan2(Math.sin(g-u.r),Math.cos(g-u.r))*Math.min(1,c*2),this.bm.setMatrixAt(h++,F(d,-.025+Math.sin(e*2+d*5)*.006,p,Math.sin(e*1.4+d)*.06,u.r,0,1.25,1.25,1.25))}this.bm.count=h,this.bm.instanceMatrix.needsUpdate=!0;let f=0;for(let u=0;u<2;u++){let d=(e*.55+u*31)%62-5,p=(u?25:9)+Math.sin(e*.1+u)*2.5;for(let g=0;g<11;g++){let A=g===0?0:(g%2?1:-1)*Math.ceil(g/2);l.compose(o.set(d-Math.abs(A)*.2,1.9,p+A*.17),n.setFromEuler(s.set(0,-Math.PI/2,0)),a.set(1.2,1.2*Math.sin(e*9+g),1.2)),this.bd.setMatrixAt(f++,l)}}this.bd.instanceMatrix.needsUpdate=!0}gy(t,e){let[i,n,s,o]=this.gb,a=this.g.attributes.position.array,l=this.nx+1,c=te((t-i)/(n-i)*this.nx,0,this.nx-1.001),h=te((e-s)/(o-s)*this.nz,0,this.nz-1.001),f=c|0,u=h|0,d=c-f,p=h-u,g=(A,m)=>a[(m*l+A)*3+1];return at(at(g(f,u),g(f+1,u),d),at(g(f,u+1),g(f+1,u+1),d),p)}works(t,e){let i=t.map(M=>(M.imp?M.imp[0]+(M.lv||1):"")+(M.b?"!":"")).join(",")+this.sea,n=e.map(M=>M.join()).join("|");if(this.bk!==n){this.bk=n,this.fire||(this.fire=Zl(60,this.uRt,this.env.uTime,.8),this.S.add(this.fire.smoke,this.fire.fire)),this.fire.clear();for(let[M,E]of e){let y=this.T[M];for(let[T,B,C]of[[-.2,-.1,.3],[.22,.06,.24],[.02,.24,.2],[.05,-.3,.26]].slice(0,E))this.fire.add(y.x+T,.14,y.z/Xt+B,C,0,1.1)}this.dirty=!0}if(this.wk===i)return;let s=!this.wk;this.wk=i,this.imp=t,this.wm&&(this.S.remove(this.wm),this.wm.geometry.dispose());let o=[],a=(M,E,y)=>o.push({g:M,c:E,m:y}),l=Object.create(Qn.prototype),c=this.sea==="\uACA8\uC6B8",h=this.sea==="\uAC00\uC744",f=this.sea==="\uBD04",u=(M,E)=>this.gy(M,E),d=(M,E,y,T,B,C,R,D=0)=>a(new Gt(T,B,C),R,F(M,E,y/Xt,0,D)),p=["#6b5b48","#5f4f3f","#75634c"],g=(M,E,y,T,B)=>{let C=u(M,E);d(M,C+.045*y,E,.17*y,.12*y,.13*y,"#c0a97e",T),a(l.roof(.27*y,.23*y,.1*y,p[B%3]).g,c?"#dfe2e0":p[B%3],F(M,C+.1*y,E/Xt,0,T)),d(M+Math.sin(T)*.066*y,C+.04*y,E+Math.cos(T)*.066*y*Xt,.04*y,.08*y,.01,"#4a3626",T)},A=(M,E,y)=>a(new Ci(.05*y,.11*y,7),c?"#d9d6cc":"#d2ab55",F(M,u(M,E)+.045*y,E/Xt)),m=[],S=(M,E,y,T)=>m.push([M,E,y,T]),_=M=>!M._&&t[M.i].imp==="road";for(let M of this.T)if(_(M)){let E=this.nb(M).filter(B=>_(B)||B.t==="C"||B.t==="b"),y=E.length?E:[{x:M.x+.4,z:M.z,_:1},{x:M.x-.4,z:M.z,_:1}];for(let B of y){let C=_(B)?.5:B.t==="C"?.62:B._?.9:.72,R=[],D=B.x-M.x,L=B.z-M.z,U=Math.hypot(D,L)||1;for(let z=0;z<=9;z++){let k=z/9*C,V=Math.sin(k*Math.PI*2)*.014*(_(B)?M.i<B.i?1:-1:1);R.push([M.x+D*k-L/U*V,M.z+L*k+D/U*V])}S(R,.115,c?"#8b8069":"#7d6140",.01),S(R,.078,c?"#c9c2b0":"#e3c78f",.02);for(let z of[-1,1])S(R.map(([k,V])=>[k-L/U*.022*z,V+D/U*.022*z]),.008,c?"#a59a84":"#b8986a",.028)}let T=u(M.x,M.z);a(new Ue(.085,.085,.004,14),c?"#c9c2b0":"#e3c78f",F(M.x,T+.026,M.z/Xt))}let w=c?"#8f8672":"#6b4f30",b=c?["#cfcabb",.012]:f?["#9bd14f",.022]:h?["#e8b52e",.055]:["#5fa83c",.042],x=[[-.17,-.14,.3,.24],[.19,-.17,.3,.22],[-.19,.17,.3,.24],[.17,.14,.32,.24],[0,.42,.36,.15],[-.02,-.42,.34,.14],[.44,0,.14,.26]];for(let M of this.T){let E=t[M.i];if(E.imp==="farm"){let y=E.lv||1,T=[0,4,6,7][y];for(let B=0;B<T;B++){let[C,R,D,L]=x[B],U=M.x+C,z=M.z+R,k=Math.max(u(U,z),u(U-D/2,z-L/2),u(U+D/2,z+L/2),u(U+D/2,z-L/2),u(U-D/2,z+L/2));d(U,k,z,D+.03,.05,(L+.03)/Xt,c?"#a79d86":"#a8895a"),d(U,k+.012,z,D,.05,L/Xt,w);let V=Math.max(3,Math.round(L/.045));for(let et=0;et<V;et++)d(U,k+.036+b[1]/2,z-L/2+(et+.5)/V*L,D-.03,b[1],.029,b[0])}c||(A(M.x+.36,M.z+.33,1.1),h&&(A(M.x+.42,M.z+.26,1.2),A(M.x+.3,M.z+.38,1))),y>1&&g(M.x-.42,M.z-.04,.95,.3,1),y>2&&(a(new Ue(.06,.065,.13,10),"#c79b56",F(M.x-.4,u(M.x-.4,M.z+.36)+.06,(M.z+.36)/Xt)),a(new Ci(.085,.07,10),"#e0bf74",F(M.x-.4,u(M.x-.4,M.z+.36)+.16,(M.z+.36)/Xt)))}if(E.imp==="tower"){let y=M.x+.02,T=M.z-.02,B=u(y,T);for(let C of[-1,1])for(let R of[-1,1])a(new Ue(.013,.017,.44,5),"#6b4a2c",F(y+C*.075,B+.2,T/Xt+R*.075,R*-.08,0,C*.08));d(y,B+.4,T,.23,.022,.23,"#8a6239");for(let C of[-1,1])d(y+C*.11,B+.45,T,.014,.07,.23,"#7a271e"),a(new Gt(.23,.07,.014),"#7a271e",F(y,B+.45,T/Xt+C*.11));for(let C of[-1,1])for(let R of[-1,1])a(new Ue(.009,.009,.16,4),"#6b4a2c",F(y+C*.09,B+.49,T/Xt+R*.09));a(l.roof(.32,.32,.13,"#4d4640").g,c?"#dfe2e0":"#4d4640",F(y,B+.56,T/Xt)),a(new Ue(.006,.006,.2,4),"#3a2d1f",F(y,B+.76,T/Xt)),d(y+.06,B+.8,T,.11,.07,.006,"#c02f24")}if(E.imp==="mine"){let y=M.x+.05,T=M.z+.1,B=u(y,T);d(y-.09,B+.08,T,.03,.18,.04,"#6b4a2c"),d(y+.09,B+.08,T,.03,.18,.04,"#6b4a2c"),d(y,B+.18,T,.25,.035,.05,"#7d5936"),d(y,B+.07,T-.012,.155,.16,.02,"#15110d");for(let C of[-.03,.03])a(new Gt(.012,.01,.34),"#77716a",F(y+C,u(y,T+.15)+.02,(T+.15)/Xt));d(y,u(y,T+.2)+.06,T+.2,.1,.06,.12,"#5b4a36"),a(new Ni(.045,0),"#d8b14a",F(y,u(y,T+.2)+.1,(T+.2)/Xt)),a(new Ni(.05,0),"#a59b8b",F(y+.2,u(y+.2,T+.16)+.02,(T+.16)/Xt)),a(new Ni(.035,0),"#d8b14a",F(y+.25,u(y+.25,T+.22)+.02,(T+.22)/Xt))}if(E.b){let y=M.x,T=M.z,B=u(y,T);for(let C of[-1,1])for(let R of[-1,1])a(new Ue(.01,.012,.34,5),"#8a6239",F(y+C*.16,B+.15,T/Xt+R*.13));for(let C of[.12,.27])for(let R of[-1,1])a(new Gt(.38,.014,.014),"#a87c49",F(y,B+C,T/Xt+R*.13)),a(new Gt(.014,.014,.3),"#a87c49",F(y+R*.16,B+C,T/Xt));d(y+.32,u(y+.32,T+.1)+.03,T+.1,.2,.05,.09,"#c79b63",.4),d(y-.3,u(y-.3,T+.16)+.02,T+.16,.14,.05,.1,"#9a8f7c",-.3)}if(!E.imp&&!E.b&&M.t!=="C"){let y=(Math.imul(M.i+11,2654435761)>>>0)%1e3/1e3,T=M.t==="."||M.t==="s"||M.t===","||M.t==="p",B=this.nb(M).some(D=>D.t==="C"),C=this.nb(M).some(D=>"rRb~".includes(D.t)),R=Ie(M.i*7+3);if(T&&!B&&y<(C?.1:.15)){let D=3+(R()*3|0);for(let k=0;k<D;k++){let V=k/D*6.28+R()*.8,et=.17+R()*.16,ot=M.x+Math.cos(V)*et,Nt=M.z+Math.sin(V)*et*.8,X=this.sample(ot,Nt);X.h>0&&X.river>.12&&g(ot,Nt,.85+R()*.35,(R()-.5)*1.2,k)}let L=M.x+(R()<.5?-1:1)*.36,U=M.z+.18,z=this.sample(L,U);if(z.h>.01&&z.river>.12){let k=u(L,U);d(L,k+.004,U,.22,.03,.17,w);for(let V=0;V<4;V++)d(L,k+.026,U-.055+V*.036,.19,.02,.014,b[0])}A(M.x+.02,M.z+.3,.9)}else if((M.t==="h"||M.t==="f")&&y<.045){let D=M.x,L=M.z,U=u(D,L);d(D,U+.02,L,.26,.07,.24,"#b9ae98");for(let[z,k]of[[.15,.1],[.12,.08],[.09,.07]])d(D,U+.05+k/2,L,z,k,z,"#9b4a35"),U+=k,a(l.roof(z+.1,z+.1,.05,"#4d4640").g,c?"#dfe2e0":"#4d4640",F(D,U+.05,L/Xt)),U+=.03}else if(M.t==="d"&&y<.09)for(let D=0;D<3;D++){let L=M.x-.2+D*.2,U=M.z+D%2*.12,z=new Ci(.085,.12,4,1);z.rotateY(.78),a(z,["#d8c9a4","#b5533c","#d8c9a4"][D],F(L,u(L,U)+.055,U/Xt))}}}o.length||a(new Gt(.001,.001,.001),"#000",F(0,-5,0));let v=Gn(o);{let M=[],E=[],y=[],T=[];for(let[C,R,D,L]of m){let U=new q(D),z=C.map(([k,V],et)=>{let ot=C[Math.max(0,et-1)],Nt=C[Math.min(C.length-1,et+1)],X=Nt[0]-ot[0],dt=(Nt[1]-ot[1])/Xt,bt=Math.hypot(X,dt)||1,Pt=-dt/bt*R,ut=X/bt*R,Lt=.12/R,ye=Math.max(u(k,V),u(k+Pt*Lt,V+ut*Lt*Xt),u(k-Pt*Lt,V-ut*Lt*Xt)),Jt=(ae,ve)=>[ae,ye+L,ve];return[Jt(k+Pt,V/Xt+ut),Jt(k-Pt,V/Xt-ut)]});for(let k=0;k<z.length-1;k++){let[V,et]=z[k],[ot,Nt]=z[k+1];for(let X of[V,ot,et,et,ot,Nt])M.push(...X),E.push(U.r,U.g,U.b),y.push(0,1,0),T.push(0,0)}}let B=(C,R,D)=>{let L=v.attributes[C].array,U=new Float32Array(L.length+R.length);U.set(L),U.set(R,L.length),v.setAttribute(C,new ge(U,D))};B("position",M,3),B("color",E,3),B("normal",y,3),B("uv",T,2)}this.wm=new Ht(v,this.wmat||(this.wmat=new ii({vertexColors:!0,side:Se}))),this.wm.castShadow=this.wm.receiveShadow=!0,this.wm.frustumCulled=!1,this.S.add(this.wm),this.trees(),this.dirty=!0}season(t){this.sea!==t&&(this.sea=t,this.paint(),this.trees(),this.dirty=!0)}slow(){this.low=!0,this.R.setPixelRatio(1),this.sw=0,this.sun.shadow.mapSize.set(512,512),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.dirty=!0}loop(t){if(this.dis)return;requestAnimationFrame(this.loop);let e=t-(this.pt||t);if(this.pt=t,!this.low&&this.drew&&!document.hidden&&(this.lag=(this.lag||0)*.8+Math.min(e,400)*.2,this.lc=(this.lc||0)+1,this.lc>8&&this.lag>70&&this.slow()),this.drew=!1,document.hidden||this.pause&&this.pause())return;let i=this.o.svg.viewBox.baseVal,n=this.host.clientWidth,s=this.host.clientHeight;if(!n||!s||!i||!i.width)return;let o=[i.x,i.y,i.width,i.height,n,s];o.some((a,l)=>a!==this.view[l])&&(this.view=o,this.dirty=!0,this.o.svg&&this.onView&&this.onView()),!(!this.dirty&&(this.low||t-this.last<(this.mob?90:40)))&&(this.drew=!0,this.last=t,this.dirty=!1,this.draw(t))}draw(t){let[e,i,n,s,o,a]=this.view;(this.sw!==o||this.sh!==a)&&(this.R.setSize(o,a,!1),this.sw=o,this.sh=a),this.env.uTime.value=t/1e3,this.alive(t);let l=Math.min(o/n,a/s),c=this.U,h=(e+n/2)/c,f=(i+s/2)/c/Xt,u=o/l/c/2,d=a/l/c/2,p=this.cam;p.left=-u,p.right=u,p.top=d,p.bottom=-d,p.position.set(h,40*Xt,f+40*tc),p.up.set(0,1,0),p.lookAt(h,0,f),p.updateProjectionMatrix();let g=this.sun,A=this.sd,m=this.zq=Math.max(u,d/Xt)*1.12+1.2;g.target.position.set(h,0,f),g.position.set(h+A.x*30,A.y*30,f+A.z*30);let S=g.shadow.camera;S.left=-m,S.right=m,S.top=m,S.bottom=-m,S.near=5,S.far=60,S.updateProjectionMatrix(),this.R.render(this.S,p)}};window.Map3D=$h;var hs={s:{n:257,i:{walk:[0,24],idle:[24,6],ready:[30,6],run:[36,20],atkA:[56,21],atkB:[77,21],block:[98,9],hit:[107,9],death:[116,15],heave:[131,18],build:[149,20],carry:[169,20],tote:[189,20],raise:[209,20],brace:[229,4],adv:[233,24]}},g:{n:173,i:{walk:[0,24],idle:[24,6],ready:[30,6],run:[36,20],atkA:[56,23],atkB:[79,19],block:[98,9],hit:[107,9],death:[116,15],heave:[131,18],adv:[149,24]}},a:{n:153,i:{walk:[0,24],idle:[24,6],ready:[30,6],run:[36,20],shoot:[56,28],atkA:[84,21],hit:[105,9],death:[114,15],adv:[129,24]}},c:{n:151,i:{walk:[0,24],idle:[24,8],ready:[32,8],run:[40,24],charge:[64,24],atkA:[88,23],hit:[111,21],death:[132,19]}}},Fd={s:.4,g:.46,a:.27,c:.46},Od={s:.096,g:.104,a:.088,c:.2},Nv={atkA:.86,atkB:.8,block:.44,hit:.56},tu={r:12,l:-168,d:-64,e:-112,u:86,v:122},Fv={r:0,l:0,d:1,u:2,e:1,v:2},Ov=57.29578,Hd=(r,t)=>{let e=(r-t)%360;return e>180&&(e-=360),e<-180&&(e+=360),e},kd=(r,t,e)=>r<t?t:r>e?e:r,zd={dSide(r,t,e){let i=this.env.uR.value,n=Math.atan2(t*i.z-e*i.x,t*i.x+e*i.z)*Ov,s=r.sd||"r",o=Math.abs(Hd(n,tu[s]))-9;for(let a in tu){let l=Math.abs(Hd(n,tu[a]));l<o&&(o=l,s=a)}return r.sd=s},dKind(r,t){return t.gen?"g":r.cav?"c":r.s.type==="bow"?"a":"s"},dFr(r,t,e,i){let n=hs[r],s=n.i[t]||n.i.ready,o=s[1],a=kd(Math.floor(e),0,o-1);return[100+n.n*Fv[i]+s[0]+a,i==="e"||i==="v"||i==="l"?2:1]},shock(r,t,e,i){if(!r||!r.men)return;let n=r.x,s=r.z;for(let o of r.men){if(!o.alive||o.px==null)continue;let a=(o.px-n)*t[0]+(o.pz-s)*t[1];if(a>.16||Math.random()>(e>.25?.8:.45))continue;let l=(e>.25?1.5:.8)*(.5+Math.random()*.7)*(a<-.05?1:.6);o.vx+=t[0]*l+(Math.random()-.5)*.5,o.vz+=t[1]*l+(Math.random()-.5)*.5,o.st=(r.cav,"hit"),o.s0=this.now,o.sT=r.cav?900:620}},slay(r,t,e,i){if(!t.alive)return;t.alive=!1;let n=this.dKind(r,t),s=e||[Math.cos(t.h||0),Math.sin(t.h||0)],o=i||.4,a=t.px??r.x,l=t.pz??r.z,c=this.dSide(t,-s[0],-s[1]);if((this.corp=this.corp||[]).push({lf:t.lf,vr:.05+t.ph*.095,k:n,o:r.s.oid,x:a,z:l,y:t.py??0,vx:s[0]*o*(.6+Math.random()*.8),vz:s[1]*o*(.6+Math.random()*.8),t0:this.now,sd:c,sz:r.size*t.k*(t.gen,1),fly:o>1?.16+Math.random()*.2:0,T:n==="c"?1500:820+Math.random()*180,rot:(Math.random()-.5)*.16,wall:!!(r.r&&r.r.wall)}),this.corp.length>170){let h=this.corp.find(f=>!f.out);h&&(h.out=this.now)}},blastMen(r,t,e){this.bz=[r,t,e,this.now];for(let i in this.units){let n=this.units[i];if(!n.gone)for(let s of n.men){if(!s.alive||s.px==null)continue;let o=s.px-r,a=s.pz-t,l=Math.hypot(o,a);if(l<e+.25){let c=1.6*(1-l/(e+.3));s.vx+=o/(l||1)*c,s.vz+=a/(l||1)*c,s.st="hit",s.s0=this.now,s.sT=700}}}},quota(r,t){let e=0;for(let l of r.men)l.alive&&e++;if(r.kq=e-t,r.kq<=0){r.kq=0,r.kT=this.now;return}let i=r.eng&&t>0,n=i?950:120;if(this.now-(r.kT||0)<n)return;r.kT=this.now;let s=r.men.filter(l=>l.alive).sort((l,c)=>(l.gen?9:0)-(c.gen?9:0)),o,a=this.bz&&this.now-this.bz[3]<500?this.bz:null;for(a&&(o=s.map(l=>[l,Math.hypot((l.px??r.x)-a[0],(l.pz??r.z)-a[1])+(l.gen?9:0)]).sort((l,c)=>l[1]-c[1]));r.kq>0&&s.length;){if(a){let l=o.shift()[0];s.splice(s.indexOf(l),1);let c=l.px-a[0],h=l.pz-a[1],f=Math.hypot(c,h)||1;this.slay(r,l,[c/f,h/f],1.7)}else{let l=0;if(i){let f=9;s.forEach((u,d)=>{let p=u.op?Math.hypot(u.op.m.px-u.px,u.op.m.pz-u.pz)+(u.gen?9:0):5+(u.gen?9:0);p<f&&(f=p,l=d)})}else l=Math.floor(Math.random()*Math.max(1,s.length-(s[s.length-1].gen?1:0)));let c=s.splice(l,1)[0],h=r.hd||[Math.cos(r.fa+3.1416),-Math.sin(r.fa+3.1416)];this.slay(r,c,h,.35)}if(r.kq--,i)break}},duels(r){let t=this._dt??r;this._dt=r;let e=kd(r-t,0,160)/1e3,i=Math.max(1,Math.ceil(e/.034)),n=[];for(let s in this.units){let o=this.units[s];if(o.gone)continue;let a=o.r||{};{let f=o.face*Math.PI/3-o.fa;if(f=Math.atan2(Math.sin(f),Math.cos(f)),Math.abs(f)>1.9){o.fa+=Math.PI;for(let u of o.men)u.a=-u.a,u.b=-u.b}}o.fr=!(o.lift>.02||a.climb||a.wall||o.tt>0||o.rm);let l=o.men,c=a.act==="work"&&a.ord&&a.ord.w==="pont",h=0;for(let f of l){if(!f.alive)continue;let u=this.manPos(o,f);f.jb=0,c&&this.pontJob(o,f,h++,u,r),f.bx=u[0],f.by=u[1],f.bz=u[2],f.bf=u[3],(f.px==null||!o.fr||f.ov||Math.hypot(f.px-u[0],f.pz-u[2])>1.3)&&(f.vx=f.vz=0,f.px=u[0],f.pz=u[2],f.h==null&&(f.h=-o.fa))}o.us=(o.us||0)*.8+.2*(o.lx==null||!e?0:Math.min(2,Math.hypot(o.x-o.lx,o.z-o.lz)/e)),o.lx=o.x,o.lz=o.z,n.push(o)}for(let s of n){let o=s.r||{};if(s.foes=[],s.eng=!1,!(!s.fr||o.rout||o.hid)){for(let a of n){let l=a.r||{};if(a.s.side===s.s.side||!a.fr||l.hid)continue;Math.hypot(a.x-s.x,a.z-s.z)<(s.cav||a.cav?1.35:1.15)&&(o.act==="fight"&&o.tgt===a.s.id||l.act==="fight"&&l.tgt===s.s.id)&&s.foes.push(a)}if(s.eng=s.foes.length>0,s.eng){let a=null,l=9;for(let u of s.foes){let d=Math.hypot(u.x-s.x,u.z-s.z);d<l&&(l=d,a=u)}let c=(a.x-s.x)/(l||1),h=(a.z-s.z)/(l||1),f=Math.max(0,(s.cav||a.cav?1.36:1.22)-l)*.5;s.wd=Math.min(1,(s.wd||0)+e*1.2);for(let u of s.men)if(u.alive){let d=u.bx-s.x,p=u.bz-s.z,g=-d*h+p*c;u.bx+=-c*f-h*g*.38*s.wd,u.bz+=-h*f+c*g*.38*s.wd}}else s.wd=Math.max(0,(s.wd||0)-e*.8)}}if(e>0)for(let s=0;s<i;s++)this.dStep(n,e/i,r-(i-1-s)*e/i*1e3)},dStep(r,t,e){let i=[];for(let o of r)if(o.fr)for(let a of o.men)a.alive&&!a.ov&&(a.at=0,a.K=this.dKind(o,a),i.push(a),a.U=o);for(let o of i)o.op&&(!o.op.m.alive||!o.U.eng||!o.U.foes.includes(o.op.u)?o.op=null:o.op.m.at++);for(let o of i){let a=o.U,l=o.K,c=Fd[l];if(o.cd>0&&(o.cd-=t),a.eng&&(!o.op||e>(o.rt||0))){o.rt=e+350+Math.random()*350;let M=null,E=l==="c"?1.25:1;for(let y of a.foes)for(let T of y.men){if(!T.alive||T.px==null)continue;let B=o.op&&o.op.m===T;if(!B&&T.at>=(y.cav?3:2))continue;let C=Math.hypot(T.px-o.px,T.pz-o.pz)+.13*Math.max(0,T.at-(B?1:0))-(B?.07:0);C<E&&(E=C,M={m:T,u:y})}o.op&&o.op.m.at--,o.op=M,M&&M.m.at++}let h=o.bx,f=o.bz,u=0,d=0,p=Math.max(.62,a.us*1.6+.15),g=a.chg>e;g&&(p=1.7);let A=o.op,m=9;if(A){u=A.m.px-o.px,d=A.m.pz-o.pz,m=Math.hypot(u,d)||.01,u/=m,d/=m;let M=A.m.at>3&&!o.st,E=(c+(A.u.cav?.09:0))*(M?1.55:.93),y=.055*Math.sin(e*.0011+o.ph*3);h=A.m.px-u*E-d*y,f=A.m.pz-d*E+u*y;let T=h-o.bx,B=f-o.bz,C=Math.hypot(T,B),R=a.cav?.6:.44;C>R&&(h=o.bx+T/C*R,f=o.bz+B/C*R),p=g?1.7:l==="c"?.75:.52}let S=A||l==="c"?4.2:3.1+o.d*.8,_=(h-o.px)*S,w=(f-o.pz)*S,b=Math.hypot(_,w);b>p&&(_*=p/b,w*=p/b),b<.1&&!A&&(_=w=0);let x=A?8:l==="c"?4.5:5+o.d*2;if(o.st){let M=(e-o.s0)/o.sT;if(o.st==="hit")_=w=0,x=4.5;else if(o.st!=="block"){let E=M>.22&&M<.5?.55:0;_=(o.ax||0)*E,w=(o.az||0)*E,x=12}else _*=.1,w*=.1;(o.st==="atkA"||o.st==="atkB")&&!o.dn&&M>.47&&(o.dn=1,this.dHit(o,e)),M>=1&&((o.st==="atkA"||o.st==="atkB")&&(o.cd=.25+Math.random()*(l==="c"?.9:1.15)),o.st=null)}else A&&o.cd<=0&&m<c*1.22+(A.u.cav?.09:0)?(o.st=l==="a"||l==="c"||Math.random()<.55?"atkA":"atkB",o.s0=e,o.sT=Nv[o.st]*1e3*(l==="c"?1.15:1)*(.92+Math.random()*.2),o.dn=0,o.ax=u,o.az=d):o.cd==null&&(o.cd=Math.random()*.7);let v=Math.min(1,t*x);o.vx+=(_-o.vx)*v,o.vz+=(w-o.vz)*v}let n=new Map,s=.28;for(let o of i){let a=Math.floor(o.px/s)*997+Math.floor(o.pz/s),l=n.get(a);l?l.push(o):n.set(a,[o])}for(let o of i){let a=Math.floor(o.px/s),l=Math.floor(o.pz/s);for(let c=-1;c<2;c++)for(let h=-1;h<2;h++){let f=n.get((a+c)*997+l+h);if(f)for(let u of f){if(u===o||u.uid<=o.uid)continue;let d=u.U.s.side!==o.U.s.side;if(!d&&u.U===o.U&&!o.U.eng&&!o.st)continue;let p=(Od[o.K]+Od[u.K])*(d?1.5:1),g=u.px-o.px,A=u.pz-o.pz,m=Math.hypot(g,A);if(m>=p)continue;let S=(p-m)/(m||.01)*.5*Math.min(1,t*22),_=o.K==="c"&&u.K!=="c"?.3:u.K==="c"&&o.K!=="c"?1.7:1;g*=S,A*=S,o.px-=g*_,o.pz-=A*_,u.px+=g*(2-_),u.pz+=A*(2-_)}}}for(let o of i){let a=o.px+o.vx*t,l=o.pz+o.vz*t;this.openAt&&!this.openAt(a,l)&&(o.U.x<5.7||o.U.x>9.1)?(o.px+=(o.bx-o.px)*Math.min(1,t*6),o.pz+=(o.bz-o.pz)*Math.min(1,t*6),o.vx*=.5,o.vz*=.5):(o.px=a,o.pz=l);let c=o.U,h=Math.hypot(o.vx,o.vz);o.sp=(o.sp||0)*.8+.2*h,o.di=(o.di||0)+h*t*(c.eng&&o.h!=null&&o.vx*Math.cos(o.h)+o.vz*Math.sin(o.h)<-.03?-1:1);let f=-c.fa,u=o.op;if(o.st&&o.ax!=null&&o.st!=="hit"&&u)f=Math.atan2(u.m.pz-o.pz,u.m.px-o.px);else if(u)f=Math.atan2(u.m.pz-o.pz,u.m.px-o.px);else if(c.mode==="shoot"&&c.aim)f=Math.atan2(c.aim[1]-o.pz,c.aim[0]-o.px);else if(o.sp>.1){let d=o.vx/(h||1),p=o.vz/(h||1);if(c.us>.12){let g=Math.cos(c.fa),A=-Math.sin(c.fa);d*g+p*A>.2&&(d+=g*1.3,p+=A*1.3)}f=Math.atan2(p,d)}if(o.st!=="hit"){let d=f-o.h;d=Math.atan2(Math.sin(d),Math.cos(d)),o.h+=d*Math.min(1,t*8)}}},dHit(r,t){let e=r.op;if(!e||!e.m.alive)return;let i=e.m,n=e.u,s=i.px-r.px,o=i.pz-r.pz,a=Math.hypot(s,o)||.01;if(a>Fd[r.K]*1.6+.1)return;s/=a,o/=a;let l=i.px-s*.05,c=i.pz-o*.05;if(n.kq>0&&!(i.gen&&n.men.some(f=>f.alive&&!f.gen))){n.kq--,n.kT=t,this.slay(n,i,[s,o],r.K==="c"?.9:.45),this.onDuel&&this.onDuel("kill",l,c,r.K);return}let h=Math.random();(i.st==="atkA"||i.st==="atkB")&&h<.6||((i.K==="s"||i.K==="g")&&h<.62?(i.st="block",i.s0=t,i.sT=440,i.ax=-s,i.az=-o,i.vx+=s*.12,i.vz+=o*.12,this.onDuel&&this.onDuel("block",l,c,r.K)):(i.K!=="c"||h<.5)&&(i.st="hit",i.s0=t,i.sT=i.K==="c"?900:560,i.vx+=s*(r.K==="c"?.8:.38),i.vz+=o*(r.K==="c"?.8:.38),i.cd=Math.max(i.cd||0,.3),this.onDuel&&this.onDuel("hit",l,c,r.K)))},pontJob(r,t,e,i,n){let s=this.pontZ||.866,o=this.pontP||0,a=5.55+Math.max(0,Math.floor(o*10.2)*.2-.12);if(e<6){t.jb=1;let l=e%3,c=e/3|0;i[0]=Math.min(a,7.4)-c*.24,i[2]=s+(l-1)*.17}else if(e<18){t.jb=2;let l=(n*11e-5+(e-6)/12)%1,c=l<.5,h=c?l*2:2-l*2,f=4.35,u=Math.max(5,a-.45);t.cy=c,i[0]=f+(u-f)*h,i[2]=s+(c?-.11:.13)+(i[0]<5.4?c?-.12:.22:0)}i[1]=this.ground0(i[0],i[2]),i[0]>5.7&&o>0&&(i[1]=Math.max(i[1],.06))},dress(r,t,e,i,n,s){let o=this.dKind(r,t),a=r.r||{},l=r.fr&&!t.ov,c=l?t.px:t.bx,h=l?t.pz:t.bz,f=l?this.ground0(c,h):t.by;t.jb&&c>5.62&&(f=Math.max(f,.075)),t.py=f;let u="idle",d,p=e*.001+t.ph,g=y=>hs[o].i[y][1];if(!l){let y=t._x==null?0:Math.hypot(c-t._x,h-t._z),T=Math.max(8,e-(t._t||e-16));y<.3&&(t.di=(t.di||0)+y),t.sp=(t.sp||0)*.85+.15*Math.min(2,y/T*1e3);let B=r.mode==="shoot"&&r.aim?Math.atan2(r.aim[1]-h,r.aim[0]-c):t.sp>.12&&y>1e-4?Math.atan2(h-t._z,c-t._x):-r.fa;r.rm&&(B=0),t.an&&t.hh!=null&&(t.an[0]!=="wait"||t.sp<.12)&&(B=t.hh);let C=B-(t.h??B);C=Math.atan2(Math.sin(C),Math.cos(C)),t.h=(t.h??B)+C*Math.min(1,T*.008)}t._x=c,t._z=h,t._t=e;let A=t.sp||0,m=r.chg>e||a.chT>0||a.ord&&(a.ord.k==="charge"||a.ord.k==="flank"),S=!l&&t.an,_=(S&&S[0]==="tote"||l&&r.tote&&!r.eng&&t.px>4.7)&&o==="s",w=o==="c"?.13:.11,b=A>(t.mv?w*.62:w*1.15);!!t.mv!==b&&(e-(t.mt||-9e9)<(r.eng?420:160)?b=!!t.mv:t.mt=e),t.mv=b;let x=t.rn=o==="c"?A>(t.rn?.46:.56):A>(t.rn?.58:.7),v=!0;if(l&&t.st)u=t.st,d=(e-t.s0)/t.sT*(g(u)-1),v=!1;else if(_)u="tote",d=(t.di/.37+t.ph)%1*g(u);else if(S&&S[0]==="raise"&&o==="s")u="raise",d=(t.di/.22+e*25e-5+t.ph)%1*g(u);else if(S&&S[0]==="brace"&&o==="s")u="brace",d=e*.004%g(u);else if(S&&S[1]!=null&&hs[o].i[S[0]])u=S[0],u==="ready"?d=p*6.5%g(u):(d=S[1]*(g(u)-1),v=!1);else if(b)o==="c"?(u=m&&x?"charge":x?"run":"walk",d=((t.di/(u==="walk"?.4:.78)+t.ph)%1+1)%1*g(u)):(u=x||a.rout?"run":(r.eng||e-(r.lE||-9e9)<2500)&&!r.tt?"adv":"walk",d=((t.di/(u==="run"?.64:.37)+t.ph)%1+1)%1*g(u));else if(r.mode==="shoot"&&o==="a"){u="shoot";let y=e-r.fT-t.d*200;d=y<230?8+Math.max(0,(y+120)/118):y<480?11+(y-230)/84:y<820?13:Math.min(7.5,(y-820)/105),d*=g(u)/14,v=!1}else r.rm&&(o==="s"||o==="g")?(u="heave",d=((r.rm.ph||0)+t.d*.06)%1*g(u)):a.act==="work"&&o==="s"&&a.ord&&/pont|open/.test(a.ord.w)&&t.jb===1?(u="build",d=p*.95%1*g(u)):a.act==="work"&&o==="s"&&!r.rm&&a.ord&&a.ord.w==="chain"?(u="atkA",d=(p*.9+t.d)%1*(g(u)-1),v=!1):(u=r.eng||a.ord&&a.ord.k==="hold"||r.rm||e-(r.lE||-9e9)<2500?"ready":"idle",d=p*(u==="ready"?6.5:4.5)*(.9+t.d*.2)%g(u));r.eng&&(r.lE=e),t.jb===2&&t.cy&&u==="walk"&&(u="carry",d=d/g("walk")*g("carry"));let M=this.dSide(t,Math.cos(t.h),Math.sin(t.h)),E=this.dMix(t,o,u,d,M,e,v);i.vr=.05+t.ph*.095,i.add(c,f+(o==="c"?.05:.025),h,E[0],E[1],r.size*t.k,n*(.93+t.k*.07),(t.d-.5)*.05,s,0,E[2],E[3],E[4])},dMix(r,t,e,i,n,s,o){let a=(hs[t].i[e]||hs[t].i.ready)[1];i=Math.max(0,i);let l=Math.floor(i),c=i-l,h;o?(l%=a,h=(l+1)%a):(l>=a-1&&(l=a-1,c=0),h=Math.min(a-1,l+1));let f=this.dFr(t,e,l,n),u=this.dFr(t,e,h,n),d=c<.5?f:u,p=e+n;r.xk!==p&&(r.lf&&(r.xf=r.lf,r.xt=s),r.xk=p),r.lf=d;let g=e==="hit"||e==="death"?80:170,A=(s-(r.xt||-9e9))/g;return r.xf&&A<1&&A>=0?[...r.xf,...d,A*A*(3-2*A)]:(r.xf=null,[...f,...u,c])},drawCorp(r){this.corp&&(this.corp=this.corp.filter(t=>{let e=r-t.t0;if(!t.out&&e>t.T+(t.k==="c"?1700:1200)&&(t.out=r),t.out&&r-t.out>900)return!1;if(e<0)return!0;let i=Math.min(1,e/420),n=.42*(1-(1-i)*(1-i))*.5,s=t.x+t.vx*n*1.6,o=t.z+t.vz*n*1.6,a=(t.wall?t.y:Math.max(this.ground0(s,o),t.y>1?t.y:-9))+(t.fly?t.fly*4*i*(1-i):0),l=this.flocks[t.k==="g"?"g"+t.o:t.o+{s:"spear",a:"bow",c:"cav"}[t.k]];if(!l)return!0;let c=hs[t.k].i.death[1],h=this.dMix(t,t.k,"death",e/t.T*(c-1),t.sd,r,!1);return!t.pf&&e>t.T*.8&&(t.pf=1,this.puff&&this.puff(s,o,t.k==="c"?5:2,this.M.dirt,.8)),l.vr=t.vr,l.add(s,a+.02,o,h[0],h[1],t.sz,Hv(.95,.72,Math.min(1,e/6e3)),t.rot*Math.min(1,e/t.T),t.out?1-(r-t.out)/900:1,0,h[2],h[3],h[4]),!0}))}},Hv=(r,t,e)=>r+(t-r)*e;var ic=[-.215,0,.215],Tn=2.1,eu=7.352,kv=.035,nc=-.24,sc=1.75,zv=.251,Cn=Math.PI/2,Gd=.6,Gv=(r,t)=>window.HIT15&&window.HIT15(r,t),Ls=(r,t,e,i=8)=>new Ue(r,t,e,i),Qv=(r,t,e)=>r.map((i,n)=>at(i,t[n],e)),Qd=r=>({lad3(t){this.lad||(this.lad=1,this.ladZ=t,this.ladX=7,this.lads=ic.map((e,i)=>{let n=new r,s=Ie(9+i*7),o=["#a5805a","#b08a63","#9a7450"][i],a=g=>.066-.01*g/Tn;for(let g of[-1,1]){for(let m=0;m<5;m++){let S=Tn*m/5,_=Tn*(m+1)/5,w=(S+_)/2;n.add("wood",Ls(.015-.001*(m+1),.015-.001*m,_-S+.004,9),F((s()-.5)*.004,w,g*a(w)),o)}n.add("wood",Ls(.004,.013,.05,7),F(0,-.018,g*a(0),Math.PI),"#4b4a48"),n.add("wood",Ls(.006,.007,.1,7),F(.042,Tn+.012,g*a(Tn),0,0,-Cn),"#4b4a48"),n.add("wood",Ls(.003,.006,.055,7),F(.09,Tn-.012,g*a(Tn),Math.PI),"#4b4a48"),n.add("wood",Ls(.0165,.0165,.035,9),F(0,Tn-.012,g*a(Tn)),"#55514b")}let l=17;for(let g=0;g<l;g++){let A=.09+(Tn-.2)*g/(l-1),m=a(A);n.add("wood",Ls(.0088,.0088,m*2+.052,7),F(.004,A+(s()-.5)*.006,0,Cn+(s()-.5)*.05),g%3===1?"#8f6b48":"#a37c55");for(let S of[-1,1])n.add("cloth",Ls(.0195,.0195,.02,9),F(0,A,S*m),"#6e5a3c")}let c=new Re,h=new Re;n.build(this.mats,h),c.add(h),this.S.add(c);let f=5.15-i*.1,u=t-.6-i*.185,d=[f,this.ground0(f-1,u)+.03,u,Cn,0],p={g:c,s:h,j:i,P:d,rest:d.slice(),from:d,k:1,mode:"rest"};return this.ladSet(p,d),p}))},ladSet(t,e){t.P=e,t.g.position.set(e[0],e[1],e[2]),t.g.rotation.z=e[3],t.s.rotation.y=e[4]},ladTh(t,e){let i=(t-.45-e*.09)/1.5;if(i<=0)return Cn-.19;if(i<1)return at(Cn-.19,nc,st(0,1.14,i)/st(0,1.14,1));let n=(i-1)*1.5;return nc+.05*Math.exp(-7*n)*Math.abs(Math.sin(13*n))},ladTick(t,e){if(!this.lads)return;let i=this.now,n=Math.min(.1,Math.max(0,(i-(this.ladT||i))/1e3));this.ladT=i;let s=t&&t.tt||0,o=t&&(this.lads[0].mode==="carry"||t.x>4.75&&Math.abs(t.z-this.ladZ)<.42)&&t.x>4.2&&t.x<8.2&&Math.abs(t.z-this.ladZ)<.8,a=e?"up":t&&s>0&&t.tf?"raise":o?"carry":"rest",l=0;for(let c of this.lads){if(c.mode!==a&&!(c.mode==="raise"&&a==="up")){if(a==="rest"){let p=c.mode==="rest"?c.P[0]:te(c.P[0],0,7.3);c.rest=[p,Math.max(.03,this.ground0(p-1,c.P[2]))+.035,c.P[2],Cn,0]}c.from=c.P.slice(),c.k=0}c.mode=a,c.k=Math.min(1,c.k+n/(a==="carry"?.85:a==="rest"?.55:.45));let h;if(a==="rest")h=c.rest;else if(a==="carry"){let p=Math.min(1,Math.max(0,(t.x-4.9)/.7));h=[Math.min(7.52,t.x+.84),.405+.006*Math.sin(i*.013+c.j*2),this.ladZ+(c.j-1)*.165*at(1.25,1,p)+.062,Cn-.012,Cn],c.k>.55&&(l=1)}else h=[eu,kv,this.ladZ+ic[c.j],a==="up"?nc:this.ladTh(s,c.j),0];let f=st(0,1,c.k),u=Qv(c.from,h,f);a==="carry"&&(u[1]+=.1*Math.sin(Math.PI*f)),this.ladSet(c,u);let d=a==="raise"&&s>1.95+c.j*.09;d&&!c.hit?(c.hit=1,Gv("land",.45),this.puff(eu+.5,this.ladZ+ic[c.j],2,"#9b8a6c",.5)):!d&&a!=="up"&&(c.hit=0)}t&&(t.tote=l)},ladMan(t,e,i){let n=t.tt,s=t.tf,o=this.ladZ,a=this.now;t.lst||(t.lst=a||1,t.men.filter(C=>C.alive).forEach((C,R)=>{C.li=R,C.qx=C.px,C.qz=C.pz})),e.li==null&&(e.li=0);let l=e.li%3,c=Math.floor(e.li/3),h=3,f=(s?2.5:.7)+c*Gd+e.d*.07,u=o+ic[l],d=eu-.018;e.ov=null,e.an=null,e.hh=0;let p=(C,R,D,L)=>{let U=Math.floor(C),z=C-U,k=L?(U%D+D)%D:te(U,0,D-1),V=L?(k+1)%D:Math.min(D-1,k+1);e.ov={v:1,fr:R+k,fb:R+V,w:z,fl:1}};if(n<f){let C=(f-n)/Gd,R=.02+.165*Math.min(c+1,C),D=u,L=s?this.ladTh(n,l):nc,U=Cn-L,z=null;if(s&&n<2.25)if(c===0)R=.17,z=n<.35?"tote":"brace";else{let et=.46/Math.tan(te(U,.05,1.5));c<5&&(R=Math.min(R,Math.max(.2,et)+(c-1)*.15)),R=Math.max(R,.2+c*.13);let ot=1-st(.45,1.15,U);D+=(c%2?1:-1)*.088*ot*st(0,.4,n),z=n<.35?"tote":c<5&&n<2.12?"raise":null}let k=d-R,V=st(0,.75,(a-t.lst)/1e3);return e.qx!=null&&V<1&&(k=at(e.qx,k,V),D=at(e.qz,D,V)),z?e.an=[z]:e.an=[s&&n<2.4||V<1?"stay":"wait"],[k,this.ground0(k,D),D,1]}let g=(n-f)/h,A=1.7;if(g<1){let C=A/(.956*zv),R=g*C+e.ph%1,D=.012*Math.sin(R*12.566),L=.05+A*(g+.1*g*(1-g));return p((R%1+1)%1*24,0,24,1),[d+.245*(L-.05)+.006*D,L+D*.35,u+.006*Math.sin(R*6.283),1]}let m=Math.floor(e.li/3),S=e.li%3,_=7.98+.21*S,w=s?this.wFr(n):o-1.32,b=Math.min(o+.22,w+.12+.125*m)+.04*S,x=n-f-h,v=.55,M=s?Math.max(8.7+c*.18,f+h+v+.35):f+h+v+.35,E=n-M;if(x<v){let C=x/v;return p(C*8,24,8,0),[at(d+.245*A,7.93,st(0,1,C)),.05+A+(sc-.05-A)*C+.13*Math.sin(C*Math.PI),u,1]}if(E<0){let C=x-v,R=Math.hypot(_-7.93,b-u),D=st(0,Math.max(.25,R/.62),C),L=s&&this.wf&&this.wf.n>0,U=0;if(D>=1)if(e.hh=-Cn,L&&m<3){let z=a*.00105+e.ph*1.7,k=Math.floor(z),V=z-k,et=((k*7+e.li*13)%10+10)%10;e.an=[et<5?"atkA":et<8?"atkB":"ready",V],U=et<8?st(.24,.48,V)*(1-st(.62,.95,V)):0}else e.an=[L?"ready":"wait"];return[at(7.93,_,D),sc,at(u,b,D)-.06*U,1]}if(E<.5)return[at(_,8.84,st(0,.5,E)),sc,b,1];if(E<1.02){let C=(E-.5)/.52,R=this.ground0(9.28,b);return e.ov={v:1,fr:49,fl:1},[at(8.84,9.28,C),at(sc,R,C*C)+.14*Math.sin(C*Math.PI),b,1]}let y=i(),T=st(1.02,1.02+Math.max(.5,Math.hypot(y[0]-9.28,y[2]-b)/.75),E);if(T>=1&&n>(s?11.6:16.5))return y;let B=[at(9.28,y[0],T),0,at(b,y[2],T),y[3]];return B[1]=this.ground0(B[0],B[2]),B}});var Y=Math.random,Vn=Math.PI*2,Vv=8.36,br=7.845,Jv=1.75,bi=3.031,Wv=(r,t)=>window.HIT15&&window.HIT15(r,t),iu=null,Kv=()=>{if(iu)return iu;let r=256,t=new Uint8Array(r*r*4),e=(o,a)=>{let l=Ie(a),c=new Float32Array(o*o);for(let h=0;h<c.length;h++)c[h]=l();return(h,f)=>{h*=o,f*=o;let u=Math.floor(h),d=Math.floor(f),p=h-u,g=f-d;p=p*p*(3-2*p),g=g*g*(3-2*g);let A=(m,S)=>c[S%o*o+m%o];return(A(u,d)*(1-p)+A(u+1,d)*p)*(1-g)+(A(u,d+1)*(1-p)+A(u+1,d+1)*p)*g}},i=[4,8,16,32,64,128].map((o,a)=>e(o,11+a*7)),n=(o,a,l)=>{let c=0,h=0,f=1;for(let u=o;u<Math.min(6,o+4);u++)c+=i[u](a,l)*f,h+=f,f*=.5;return c/h};for(let o=0;o<r;o++)for(let a=0;a<r;a++){let l=a/r,c=o/r,h=(o*r+a)*4,f=0,u=0,d=1;for(let p=1;p<5;p++)f+=(1-Math.abs(2*i[p](l,c)-1))*d,u+=d,d*=.52;t[h]=n(0,l,c)*255,t[h+1]=n(2,l,c)*255,t[h+2]=n(4,l,c)*255,t[h+3]=f/u*255}let s=new Li(t,r,r,ni);return s.wrapS=s.wrapT=pn,s.magFilter=Xe,s.minFilter=Ji,s.generateMipmaps=!0,s.needsUpdate=!0,iu=s},Jn=class{constructor(t,e,i,n,s,o){this.cap=i,this.i=0,this.at=e;let a=this.g=new yi;a.index=t.index;for(let c in t.attributes)a.setAttribute(c,t.attributes[c]);this.A=e.map(c=>{let h=new ti(new Float32Array(i*4),4);return h.setUsage(on),a.setAttribute(c,h),h});for(let c=0;c<i;c++)this.A[0].array[c*4+3]=-1e4;a.instanceCount=i;let l=this.m=new Ht(a,n);l.frustumCulled=!1,l.renderOrder=o,l.visible=!1,s.add(l),this.end=0}put(t,...e){let i=this.i;this.i=(i+1)%this.cap,e.forEach((n,s)=>{this.A[s].array.set(n,i*4)}),this.d=1,this.end=Math.max(this.end,t)}tick(t){if(this.d){for(let e of this.A)e.needsUpdate=!0;this.d=0}this.m.visible=t<this.end}},an="uniform float uT; uniform sampler2D uN; uniform vec3 uL; ",Xv=an+`attribute vec4 iP; attribute vec4 iV; attribute vec4 iS; attribute vec4 iC; attribute vec4 iK; varying vec2 q; varying float ag; varying vec4 C; varying vec4 K; varying vec3 Lv; varying float gy;
void main(){ float s=uT-iP.w; ag=s/iS.z; if(ag<0.||ag>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; } q=position.xy*2.; C=iC; K=vec4(iK.x,iS.w,iK.z,0.); float dr=max(iV.w,.01); vec3 p=iP.xyz+iV.xyz*(1.-exp(-dr*s))/dr; p.y+=iK.y*s*(1.-.25*ag); float sz=mix(iS.x,iS.y,1.-exp(-2.6*ag)); p.y=max(p.y,iK.w+sz*.20);
 vec4 mv=viewMatrix*vec4(p,1.); if(iK.x<.01) sz=max(iS.y,iS.x)*1.55; mv.xy+=position.xy*sz*2.; gy=(p.y+position.y*sz*1.7-iK.w)/sz; Lv=normalize((viewMatrix*vec4(uL,0.)).xyz); gl_Position=projectionMatrix*mv; vec4 z=projectionMatrix*vec4(mv.xy,mv.z+min(1.0,sz*.75),1.); gl_Position.z=z.z/z.w*gl_Position.w; }`,Yv=an+`uniform sampler2D uPf; varying vec2 q; varying float ag; varying vec4 C; varying vec4 K; varying vec3 Lv; varying float gy;
void main(){ if(K.x<.01){ float ro=(K.y-.5)*.8, f=clamp(32.*pow(ag,.72)-.6,0.,30.99), a0=floor(f); vec2 e=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*q*.5+vec2(.5,.62); if(e.x<0.||e.y<0.||e.x>1.||e.y>1.) discard; e.y=1.-e.y; float va=K.y*7.>3.5?4.:0.; vec2 m=e*.98+.01; vec4 a=texture2D(uPf,vec2((mod(a0,8.)+m.x)/8.,1.-(floor(a0/8.)+va+m.y)/8.),-.5), b=texture2D(uPf,vec2((mod(a0+1.,8.)+m.x)/8.,1.-(floor((a0+1.)/8.)+va+m.y)/8.),-.5); a.rgb*=a.a; b.rgb*=b.a; vec4 c=mix(a,b,f-a0); if(c.a<.004) discard; vec3 k=c.rgb/c.a; k*=k; vec4 n=texture2D(uN,q*.9+K.y*5.); float al=c.a*smoothstep(-.05,.35+.3*ag*K.z,c.a+(n.b-.5)*.8*ag)*(1.-smoothstep(.45,1.,ag))*smoothstep(-.05,.25,gy)*min(1.,C.a*1.15); if(al<.004) discard; gl_FragColor=vec4(C.rgb*k*1.42*(.86+.28*n.b)*al,al);
 #include <colorspace_fragment>
 return; } float r=length(q); if(r>1.) discard; vec2 o=vec2(fract(K.y*7.31),fract(K.y*3.17)); vec2 u=q*.17+o; float ro=(K.y-.5)*1.1*ag; u=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*(u-o)*(1.-.22*ag)+o+vec2(0.,-.05*ag); vec4 a=texture2D(uN,u), b=texture2D(uN,u*2.3+a.rg*.10+vec2(.3,-.06*ag)); float bl=a.a*.62+b.a*.38, er=ag*ag*K.z;
 float d=(1.-r*r)*1.02+(bl-.60)*1.55-er*1.12-.05; vec4 fg=texture2D(uN,u*7.+a.rg*.2); d+=(fg.b-.5)*.34*(1.-K.x*.6); float al=(smoothstep(.0,.62,d)*.80+smoothstep(.55,1.15,d)*.20)*C.a*smoothstep(0.,.05,ag)*(1.-smoothstep(.62,1.,ag))*smoothstep(-.02,.34,gy); if(al<.006) discard;
 float e=.012; vec2 gr=vec2(texture2D(uN,u+vec2(e,0.)).a-a.a,texture2D(uN,u+vec2(0.,e)).a-a.a); vec3 N=normalize(vec3(q*.95-gr*5.2,sqrt(max(.05,1.-r*r))*.95)); float li=clamp(dot(N,Lv)*.62+.38,0.,1.); li*=mix(.66,1.14,bl)*mix(.86,1.12,fg.b); li*=mix(.62,1.,smoothstep(-.9,.5,q.y+.3*a.g)); vec3 c=C.rgb*(vec3(.30,.32,.35)+vec3(1.02,.95,.83)*li*1.18);
 float h=K.x*(1.-smoothstep(.06,.58,ag)); vec3 em=vec3(0.); if(h>.01){ float t=clamp(h*(1.35-r*.75)+(bl-.62)*1.7,0.,1.3); vec3 fc=mix(vec3(.34,.022,.0),vec3(.95,.17,.012),smoothstep(.16,.55,t)); fc=mix(fc,vec3(1.45,.58,.075),smoothstep(.55,1.05,t)); fc*=.70+.55*fg.b; float k=smoothstep(.10,.34,t); em=fc*k; c*=1.-k*.92; }
 gl_FragColor=vec4((c+em)*al,al); 
 #include <colorspace_fragment>
}`,nu=an+`attribute vec4 iP; attribute vec4 iV; attribute vec4 iR; attribute vec4 iC; attribute vec4 iL; varying vec3 n; varying vec3 c; varying vec3 lp; varying float up;
mat3 rm(vec3 a,float t){ float s=sin(t),k=cos(t),o=1.-k; return mat3(o*a.x*a.x+k,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+k,o*a.y*a.z+a.x*s,o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+k); }
void main(){ float s=uT-iP.w; if(s<0.||s>iL.y){ gl_Position=vec4(2.,2.,2.,1.); return; } float tl=iL.x,a=min(s,tl); vec3 p=iP.xyz+iV.xyz*a; p.y-=.5*iL.z*a*a; float b=clamp((s-tl)/.30,0.,1.); p.xz+=iV.xz*.11*(1.-(1.-b)*(1.-b)); p.y+=iL.w*4.*b*(1.-b); float sp=a+min(max(s-tl,0.),.30)*.55; mat3 M=rm(normalize(iR.xyz),iR.w*sp+iR.x*6.); float sc=iV.w*(1.-smoothstep(iL.y-.7,iL.y,s)); vec3 v=M*(position*vec3(1.,1.,1.))*sc; n=M*normal; lp=position*(sc>.03?1.:.6)+iR.xyz*3.; c=iC.rgb; up=iC.a; gl_Position=projectionMatrix*viewMatrix*vec4(p+v,1.); }`,su=an+`varying vec3 n; varying vec3 c; varying vec3 lp; varying float up; void main(){ vec4 g=texture2D(uN,lp.xy*.20+lp.z*.13), g2=texture2D(uN,lp.yz*.55+lp.x*.21); vec3 N=normalize(n+(vec3(g.g,g2.g,g.b)-.5)*1.5); float ao=.62+.75*(g.r*.5+g2.b*.5); float l=max(dot(N,uL),0.); vec3 k=c*ao*(vec3(.24,.27,.31)*(.7+.3*N.y)+vec3(1.32,1.18,.96)*l); gl_FragColor=vec4(k,1.);
 #include <colorspace_fragment>
}`,qv=an+`attribute vec4 iP; attribute vec4 iV; attribute vec4 iC; varying vec3 c; varying vec2 q; varying float ag; vec3 at(float s){ vec3 p=iP.xyz+iV.xyz*(1.-exp(-1.4*s))/1.4; p.y-=.5*iC.w*s*s; return p; }
void main(){ float s=uT-iP.w; ag=s/iV.w; if(ag<0.||ag>1.){ gl_Position=vec4(2.,2.,2.,1.); return; } vec4 A=projectionMatrix*viewMatrix*vec4(at(s),1.), B=projectionMatrix*viewMatrix*vec4(at(max(0.,s-.045)),1.); vec2 d=A.xy/A.w-B.xy/B.w; float l=length(d); d=l>1e-5?d/l:vec2(0.,1.); vec2 nn=vec2(-d.y,d.x); q=position.xy*2.; vec4 P=mix(B,A,position.y+.5); P.xy+=(nn*position.x*.0036+d*position.y*.003)*vec2(1.,1.6)*P.w*(1.-.6*ag); gl_Position=P; c=iC.rgb; }`,Zv=`varying vec3 c; varying vec2 q; varying float ag; void main(){ float a=(1.-smoothstep(.2,1.,abs(q.x)))*smoothstep(-1.,.6,q.y)*(1.-ag*ag); gl_FragColor=vec4(c*a*(1.5-.8*ag),a*.35);
 #include <colorspace_fragment>
}`,jv=an+"attribute vec3 id; uniform vec4 uP; uniform vec4 uQ; varying vec2 q; varying float a; varying vec3 W; varying float sd; void main(){ float s=uT-uP.w; a=s/uQ.z; float t=uv.y,x=uv.x*2.-1.; sd=id.y; float dl=id.z; float T=max(0.,s-dl); float an=id.x; vec4 g=texture2D(uN,vec2(id.y+x*.09,t*.22-T*.25)); float H=uQ.y*(.55+.75*fract(id.y*7.7)), vy=H*3.4, k=1.-exp(-5.2*T); float reach=t*k; float R0=uQ.x*(.34+.50*T); float rr=R0+uQ.x*reach*(.42+.55*fract(id.y*3.3))+T*T*.35*t; float y=H*reach*(1.2-.35*t)-1.55*T*T*(.35+t)*uQ.y; float w=uQ.x*(.20+.34*t)*(1.-.35*t)*(.8+.5*g.g); vec2 d=vec2(cos(an),sin(an)), sdv=vec2(-d.y,d.x); vec3 p=uP.xyz+vec3(d.x*rr+sdv.x*x*w,max(-.05,y+(g.r-.5)*.16*uQ.y*t*(1.-x*x)),d.y*rr+sdv.y*x*w); q=vec2(x,t); W=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",$v=an+`uniform vec3 uC; uniform float uW; varying vec2 q; varying float a; varying vec3 W; varying float sd; void main(){ if(a>=1.) discard; vec4 g=texture2D(uN,vec2(q.x*.16+sd*3.1,q.y*.30-a*.42)), f=texture2D(uN,vec2(q.x*.42+sd,q.y*.75-a*1.1)); float d=g.a*.60+f.b*.36+f.g*.25-.22*q.x*q.x-.34*q.y*q.y-.66*a*a-.24; float al=smoothstep(.0,.10,d)*(1.-smoothstep(.7,1.,a)); if(al<.02) discard; vec3 N=normalize(cross(dFdx(W),dFdy(W))); if(N.y<0.) N=-N; N=normalize(N+vec3(f.g-.5,.2,g.g-.5)*1.5); float l=max(dot(N,uL),0.); vec3 c=uC*(.34+1.0*l)*(.55+.75*f.b); if(uW>.5) c+=vec3(.55,.62,.62)*pow(f.a,5.)*1.3; gl_FragColor=vec4(c*al,al);
 #include <colorspace_fragment>
}`,tx="varying vec2 e; varying vec3 W; attribute vec2 loc; attribute float ok; varying float o; void main(){ e=loc; o=ok; W=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",ex=an+`uniform vec4 uQ; uniform vec3 uC; uniform float uM; uniform float uW; varying vec2 e; varying vec3 W; varying float o; 
vec2 hh(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5); }
// \uAD73\uC740 \uD759\uACFC \uB3CC\uC740 \uAC01\uC9C0\uAC8C \uCABC\uAC1C\uC9C4\uB2E4: \uC870\uAC01 \uACBD\uACC4\uAE4C\uC9C0\uC758 \uAC70\uB9AC(x), \uC870\uAC01\uB9C8\uB2E4 \uB2E4\uB978 \uAC12(y), \uAC00\uC6B4\uB370 \uCABD \uACBD\uACC4\uC778\uAC00(z)
vec4 plate(vec2 x){ vec2 n=floor(x),f=fract(x),mg=vec2(0.),mr=vec2(0.); float md=9.; for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){ vec2 g=vec2(float(i),float(j)); vec2 r=g+hh(n+g)*.86+.07-f; float d=dot(r,r); if(d<md){ md=d; mr=r; mg=g; } } float a=9.; vec2 q=vec2(0.); for(int j=-2;j<3;j++)for(int i=-2;i<3;i++){ vec2 g=mg+vec2(float(i),float(j)); vec2 r=g+hh(n+g)*.86+.07-f; vec2 e=r-mr; if(dot(e,e)>.0001){ float d=dot(.5*(mr+r),normalize(e)); if(d<a){ a=d; q=normalize(e); } } } return vec4(a,fract(sin(dot(n+mg,vec2(41.3,289.1)))*4758.5),q); }
float cr(vec2 p,float fr,float sd){ float r=length(p)/.62; vec4 n1=texture2D(uN,p*.8+sd), n2=texture2D(uN,p*3.1+sd*2.); vec4 v=plate((p+(n2.gb-.5)*.05)*3.6+sd*9.); float w=.075*clamp(1.-r/max(fr,.01),0.,1.)*smoothstep(.40,.62,n1.g+.22*(1.-r))*(.4+1.1*n2.b); return (1.-smoothstep(w*.4,w+.003,v.x))*step(.004,w); }

vec3 vor(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; vec2 id=vec2(0.); for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 g=vec2(float(x),float(y)); vec2 h=fract(sin(vec2(dot(i+g,vec2(127.1,311.7)),dot(i+g,vec2(269.5,183.3))))*43758.5); float d=length(g+h*.8+.1-f); if(d<a){ b=a; a=d; id=i+g; } else if(d<b) b=d; } return vec3(b-a,id); }
float hol(vec2 e,float sd){ vec3 v=vor((e+(texture2D(uN,e*2.4+sd).gb-.5)*.06)*vec2(8.2,9.4)+sd*7.); vec2 c=(v.yz+.5-sd*7.)/vec2(8.2,9.4); float r=length(c)+(fract(sin(dot(v.yz,vec2(41.3,17.9)))*9631.3)-.5)*.09; return smoothstep(.015,.0,r-.185); }
void main(){ if(o<.98) discard; float s=uT-uQ.w; float r=length(e); if(uM>1.5){ if(s<.10) discard; float h0=hol(e,uQ.z), hu=hol(e+vec2(.030,.055),uQ.z), hd=hol(e-vec2(.022,.040),uQ.z); vec4 g=texture2D(uN,e*.9+uQ.z), g2=texture2D(uN,e*2.6); float m=cr(e,uQ.x*(1.-exp(-s*9.)),uQ.z)*(1.-h0); vec3 in_=vec3(.105,.088,.066)*(.35+1.1*g2.g)*(.55+.9*g.a); in_*=.42*mix(.45,1.,hu); in_+=vec3(.16,.13,.088)*(1.-hd)*(.4+.8*g2.b); float rim=clamp(hd-h0,0.,1.)*.55; float al=max(h0,max(m*.80,rim*.5)); if(al<.03) discard; vec3 k=h0>.5?in_:mix(vec3(.24,.20,.145),vec3(.05,.042,.034),step(rim*.5,m*.80)); gl_FragColor=vec4(k*al,al); }
 else if(uM<.5){ float R=uQ.x*(1.-exp(-s*8.)); vec4 g=texture2D(uN,e*.5+uQ.z), g2=texture2D(uN,e*2.3+uQ.z*2.), g3=texture2D(uN,e*6.); vec2 p=e+(vec2(g2.g,g2.b)-.5)*.045; float a=atan(p.y,p.x); float k=r/max(R,.01); if(k>1.) discard;
  // \uAC00\uC6B4\uB370\uB294 \uC798\uAC8C, \uBC14\uAE65\uC740 \uD06C\uAC8C \uCABC\uAC1C\uC9C0\uACE0 \uBC29\uC0AC \uBC29\uD5A5\uC73C\uB85C \uAE38\uCB49\uD558\uB2E4
  float lr=log(max(r,.05)*3.2); vec4 v=plate(vec2(a*2.07+uQ.z*3.,lr*2.3+uQ.z*5.)); vec4 v2=plate(p*8.5+uQ.z*11.);
  float reach=.56+.40*texture2D(uN,vec2(a*.12+uQ.z,.3)).r+.16*(v.y-.5); float in_=1.-smoothstep(reach-.20,reach,k);
  float w=(.075+.05*g2.g)*in_*(.45+.55*(1.-k))*(1.-smoothstep(.45,.85,abs(v.w))*smoothstep(.34,.56,k)); float gap=(1.-smoothstep(w*.35,w+.006,v.x))*step(.01,in_); float w2=.09*(1.-smoothstep(.20,.52,k)); float gp2=(1.-smoothstep(w2*.35,w2+.004,v2.x))*step(.004,w2)*.75; gap=max(gap,gp2);
  // \uC870\uAC01\uB9C8\uB2E4 \uC870\uAE08\uC529 \uAE30\uC6B8\uC5B4 \uBC1D\uAE30\uAC00 \uB2E4\uB974\uACE0, \uD587\uBE5B \uCABD \uBAA8\uC11C\uB9AC\uAC00 \uBC1D\uB2E4
  vec2 ld=normalize(vec2(uL.x,uL.z)); float tilt=(v.y-.5)*.9*in_; vec2 er=vec2(cos(a),sin(a)), et=vec2(-er.y,er.x); vec2 nd=et*v.z+er*v.w; float edge=(1.-smoothstep(w,w+.10,v.x))*in_; float lip=edge*dot(nd,ld);
  vec3 soil=uC*(2.5+1.5*g3.b+1.2*g.r); float sh=.75+tilt*.55+lip*.75; float body=in_*(.62-.42*k)*(.7+.6*g3.g); vec3 c=soil*clamp(sh,.25,1.9); c=mix(c,uC*.62,gap); float al=clamp(max(gap*.93*smoothstep(0.,.12,in_),body),0.,1.); if(al<.02) discard; gl_FragColor=vec4(c*al,al); }
 else { vec4 g=texture2D(uN,e*.24+uQ.z), f=texture2D(uN,e*.8-vec2(0.,uT*.05)); float ed=r+(g.r-.5)*.62+(g.g-.5)*.20, sp=uQ.x*(1.-exp(-s*2.6)), oil=1.-smoothstep(sp-.05,sp,ed); if(oil<.01) discard; float fs=s-uQ.y, ff=fs*1.9; float bt=smoothstep(ed-.10,ed+.05,ff)*step(0.,fs); vec3 c=mix(vec3(.030,.020,.010)+vec3(.35,.30,.20)*pow(g.a,7.),vec3(.012,.010,.009),bt); float em=bt*(1.-smoothstep(2.2,5.6,fs)); float rim=(1.-smoothstep(.0,.16,abs(ed-ff)))*step(0.,fs); float hot=pow(clamp(f.a*1.1,0.,1.),4.)*em; vec3 E=vec3(1.0,.23,.022)*(hot*.80+rim*.62)+vec3(.8,.10,.01)*em*.16*f.g; float al=oil*mix(.84,.86*(1.-smoothstep(sp*.62,sp*1.04,ed)),smoothstep(2.,7.,fs))*(.75+.25*g.g); gl_FragColor=vec4(c*al+E*oil,al); }
 #include <colorspace_fragment>
}`,Vd={earth:{g:[7,7],n:48,h:1.92,as:1,up:1.02,T:2.6,ex:1.55,z:[1.28,.78,.3]},wall:{g:[7,7],n:48,h:1.62,as:352/320,up:2.05,T:2.5,ex:1.5,z:[-.55,.78,.5]},fire:{g:[10,8],n:80,h:1.36,as:600/384,up:.86,T:4.7,ex:1.12,z:[1.28,.7,.25]}},Fo={},Jd=r=>{if(Fo[r])return Fo[r];let t=new en().load("art/hq/fx_"+r+".webp");return t.colorSpace=Oi,t.anisotropy=4,t.minFilter=Ji,Fo[r]=t},ix=an+`attribute vec4 iP; attribute vec4 iS; attribute vec4 iC; uniform vec4 uG; uniform vec4 uD; uniform vec4 uZ; varying vec2 u0,u1; varying float wt,ag,sd; varying vec4 C; varying vec2 q;
void main(){ float s=(uT-iP.w)/iS.y; ag=s/uD.z; if(s<0.||ag>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; } float f=clamp(uG.z*pow(ag,1./uD.w)-.6,0.,uG.z-1.001), a=floor(f); wt=f-a; vec2 e=vec2(position.x+.5,.5-position.y); q=e; vec2 m=e*.992+.004; u0=(vec2(mod(a,uG.x),floor(a/uG.x))+m)/uG.xy; float b=a+1.; u1=(vec2(mod(b,uG.x),floor(b/uG.x))+m)/uG.xy; u0.y=1.-u0.y; u1.y=1.-u1.y; C=iC; sd=iS.z; float x=position.x*2.*uD.x, y=(position.y+.5)*2.*uD.x*uG.w-uD.y; vec4 mv=viewMatrix*vec4(iP.xyz,1.); mv.xy+=vec2(x,y)*iS.x; gl_Position=projectionMatrix*mv; float b2=(y<0.?-y*uZ.x:y*uZ.y)+uZ.z; vec4 z=projectionMatrix*vec4(mv.xy,mv.z+b2*iS.x,1.); gl_Position.z=z.z/z.w*gl_Position.w; }`,nx=an+`uniform sampler2D map; uniform float uE; varying vec2 u0,u1; varying float wt,ag,sd; varying vec4 C; varying vec2 q; void main(){ vec4 a=texture2D(map,u0,-.5), b=texture2D(map,u1,-.5); a.rgb*=a.a; b.rgb*=b.a; vec4 c=mix(a,b,wt); if(c.a<.004) discard; vec3 k=c.rgb/c.a; k*=k; vec4 n=texture2D(uN,q*2.1+sd+vec2(0.,-ag*.12)), n2=texture2D(uN,q*5.3-sd); float g=(n.b*.6+n2.g*.4-.5);
 float al=c.a; al*=smoothstep(-.02,uE>.5?.16:.30+.25*ag,al+g*.55*(.3+ag)*(uE>.5?.35:1.)); al*=1.-smoothstep(uE>.5?.90:.55,1.,ag); k*=1.+g*.55; if(uE>.5){ float h=smoothstep(.30,.80,(k.r-k.b)/(k.r+.002))*smoothstep(.05,.45,k.r); k*=.82+.34*h; k.g*=1.-.16*h; } else k*=C.rgb; al*=C.a; gl_FragColor=vec4(k*al,al);
 #include <colorspace_fragment>
}`,sx="uniform vec3 uP; uniform float uR; varying vec2 q; void main(){ q=position.xy*2.; vec4 mv=viewMatrix*vec4(uP,1.); mv.xy+=position.xy*2.*uR; gl_Position=projectionMatrix*mv; }",rx="uniform vec3 uK; varying vec2 q; void main(){ float r=length(q); if(r>1.) discard; float a=pow(1.-r,1.7); gl_FragColor=vec4(uK*a,1.); }",ox=an+"attribute vec4 iP; attribute vec4 iV; attribute vec4 iL; attribute vec4 iK; uniform vec3 uS; varying vec2 q; varying float al; void main(){ float s=uT-iP.w; if(s<0.||s>iL.y){ gl_Position=vec4(2.,2.,2.,1.); return; } float a=min(s,iL.x); vec3 p=iP.xyz+iV.xyz*a; p.y-=.5*iL.z*a*a; float b=clamp((s-iL.x)/.30,0.,1.); p.xz+=iV.xz*.11*(1.-(1.-b)*(1.-b)); float hh=max(0.,p.y-iK.x); q=position.xz*2.; float r=iV.w*(1.35+hh*.35); al=(.62/(1.+hh*1.3))*(1.-smoothstep(iL.y-.7,iL.y,s)); vec3 w=vec3(p.x+uS.x*hh*.8,iK.x+.022,p.z+uS.z*hh*.8)+vec3(position.x*2.*r*1.35+iV.w*.5,0.,position.z*2.*r); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",ax="varying vec2 q; varying float al; void main(){ float d=1.-dot(q,q); if(d<0.) discard; gl_FragColor=vec4(0.,0.,0.,al*smoothstep(0.,.7,d)); }",No=r=>new ne({transparent:!0,depthWrite:!1,blending:wn,blendEquation:kn,blendSrc:as,blendDst:_n,side:Se,...r}),lx=()=>{let r=new Ni(1,1).toNonIndexed(),t=r.attributes.position,e=(i,n,s)=>{let o=Math.sin(i*12.9+n*78.2+s*37.7)*43758.5;return o-Math.floor(o)};for(let i=0;i<t.count;i++){let n=t.getX(i),s=t.getY(i),o=t.getZ(i),a=.66+.5*e(Math.round(n*50)/50,Math.round(s*50)/50,Math.round(o*50)/50);t.setXYZ(i,n*a,s*a*.78,o*a*.9)}return r.computeVertexNormals(),r},Ii=(r,t=1)=>{let e=new q(r);return[e.r*t,e.g*t,e.b*t]},Wd={vfx(){if(this.V)return this.V;let r=this.env.uSh.value,t={uT:{value:0},uN:{value:Kv()},uL:{value:new O(-r.x,.95,-r.z).normalize()}},e=this.S,i=new Be(1,1),n=l=>({...t,...l});t.uPf={value:Jd("puff")};let s=l=>{let c=Vd[l];return new Jn(i,["iP","iS","iC"],l==="fire"?6:14,No({uniforms:n({map:{value:Jd(l)},uE:{value:l==="fire"?1:0},uG:{value:new me(c.g[0],c.g[1],c.n,c.as)},uD:{value:new me(c.h,c.up,c.T,c.ex)},uZ:{value:new me(...c.z,0)}}),vertexShader:ix,fragmentShader:nx}),e,l==="fire"?6.3:6.1)},o=new Be(1,1);o.rotateX(-Math.PI/2);let a=new Gt(1.5,1.1,1.2,2,2,2);{let l=a.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c),f=l.getY(c),u=l.getZ(c),d=Math.sin(h*9.1+f*17.3+u*5.7);l.setXYZ(c,h*(1+.1*d),f*(1+.12*Math.sin(d*9)),u*(1-.1*d))}a.computeVertexNormals()}this.V={U:t,u:n,t0:this.now,L:[],E:s("earth"),W:s("wall"),F:s("fire"),Q:new Jn(a,["iP","iV","iR","iC","iL"],60,new ne({uniforms:n(),vertexShader:nu,fragmentShader:su}),e,2),H:new Jn(o,["iP","iV","iL","iK"],420,new ne({transparent:!0,depthWrite:!1,uniforms:n({uS:{value:new O(1.05,0,.16)}}),vertexShader:ox,fragmentShader:ax,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}),e,1.2),P:new Jn(i,["iP","iV","iS","iC","iK"],700,No({uniforms:n(),vertexShader:Xv,fragmentShader:Yv}),e,6.2),D:new Jn(lx(),["iP","iV","iR","iC","iL"],420,new ne({uniforms:n(),vertexShader:nu,fragmentShader:su}),e,2),B:new Jn(new Gt(.16,2,.16),["iP","iV","iR","iC","iL"],160,new ne({uniforms:n(),vertexShader:nu,fragmentShader:su}),e,2),S:new Jn(i,["iP","iV","iC"],260,No({uniforms:n(),vertexShader:qv,fragmentShader:Zv}),e,6.4)};for(let l of"PDBSEWFQH")e.remove(this.V[l].m),e.add(this.V[l].m);return this.V},vWarm(){if(this.V&&this.V.keep)return;let r=this.vfx();this.vL=new Mn("#ff8a3a",0,5,1.5),this.vL.position.set(7.15,1,bi),this.S.add(this.vL),this.crDig({x:-60,z:-60,r:.02,d:0,s:1});let t=r.L.length;this.vJet(-60,0,-60,.1,.1,1,[0,0,0]),this.vMark(-60,-60,.1,0,{T:1}),r.keep=r.L.splice(t);for(let e of r.keep)e.m.position.y=-50;for(let e of"PDBSEWFQH")r[e].end=.4;for(let e of["earth","wall","fire","puff"])this.R.initTexture&&Fo[e].image&&this.R.initTexture(Fo[e]);this.R.compile(this.S,this.cam)},vt(r){return(this.now-this.vfx().t0+(r||0))/1e3},vTick(){let r=this.V;if(!r)return;let t=r.U.uT.value=(this.now-r.t0)/1e3;for(let e of"PDBSEWFQH")r[e].tick(t);r.L=r.L.filter(e=>t<e.end?!0:(this.S.remove(e.m),e.m.geometry.dispose(),e.m.material.dispose(),!1))},vPuff(r,t,e,i){let n=this.vfx(),s=this.vt(i.t||0),o=i.T||1.4;n.P.put(s+o,[r,t,e,s],[...i.v||[0,0,0],i.dr??2.6],[i.s0||.1,i.s1||.4,o,Y()],[...i.c,i.a??.8],[i.heat||0,i.up??.12,i.er??.9,i.gy??(this.ground0(r,e)||0)])},vBit(r,t,e,i,n,s,o,a={}){let l=this.vfx(),c=a.g||6.6,h=this.vt(a.t||0),f=.8,u=0;for(let p=0;p<3;p++){let g=t+n[0]*f,A=i+n[2]*f;u=this.wetAt(g,A)>.4&&this.deck(g,A)==null?-.35:this.ground0(g,A),a.wall&&g<Vv&&u>1&&(u=0),u+=s*.45;let m=n[1]*n[1]+2*c*(e-u);f=m>0?(n[1]+Math.sqrt(m))/c:.05}let d=f+(a.T||2.2+Y()*1.6);return s>.018&&u>-.2&&l.H.put(h+d,[t,e,i,h],[...n,s*(r==="B"?.7:1.1)],[f,d,c,0],[u-s*.45,0,0,0]),l[r].put(h+d,[t,e,i,h],[...n,s],[Y()-.5,Y()-.5,Y()-.5,(Y()-.5)*(a.sp||26)],[...o,1],[f,d,c,u<-.2?0:.05+Y()*.06]),f},vFlip(r,t,e,i,n,s,o=1,a=1,l=0){let c=this.vfx(),h=this.vt(l);c[{earth:"E",wall:"W",fire:"F"}[r]].put(h+Vd[r].T*a,[t,e,i,h],[n,a,Y(),0],[...s,o])},vGlow(r,t,e,i,n,s,o=[1,.4,.09]){let a=new ne({transparent:!0,depthWrite:!1,depthTest:!1,blending:wn,blendSrc:sl,blendDst:as,uniforms:{uP:{value:new O(r,t,e)},uR:{value:i},uK:{value:new O}},vertexShader:sx,fragmentShader:rx}),l=new Ht(new Be(1,1),a),c=this.now;this.vMesh(l,n/1e3+.3,5.5),this.tweens.push(h=>{let f=(h-c)/n,u=s(f)*(1+.13*Math.sin(h*.031)+.1*Math.sin(h*.077+1));return a.uniforms.uK.value.set(o[0]*u,o[1]*u,o[2]*u),f<1})},vSpark(r,t,e,i,n,s=.5,o=4,a=0){let l=this.vt(a);this.vfx().S.put(l+s,[r,t,e,l],[...i,s],[...n,o])},vMesh(r,t,e){return r.frustumCulled=!1,r.renderOrder=e,this.S.add(r),t&&this.vfx().L.push({m:r,end:this.vt()+t}),r},vJet(r,t,e,i,n,s,o,a={}){let l=this.vfx(),c=a.n||13,h=7,f=14,u=[],d=[],p=[];for(let A=0;A<c;A++){let m=(A+Y()*.8)/c*Vn,S=Y(),_=Y()*.05,w=u.length/2;if(!(a.half!=null&&Math.cos(m-a.half)<-.1)){for(let b=0;b<=f;b++)for(let x=0;x<=h;x++)if(u.push(x/h,b/f),d.push(m,S,_),x<h&&b<f){let v=w+b*(h+1)+x;p.push(v,v+1,v+h+1,v+1,v+h+2,v+h+1)}}}let g=new ce;g.setAttribute("position",new It(new Float32Array(u.length/2*3),3)),g.setAttribute("uv",new It(u,2)),g.setAttribute("id",new It(d,3)),g.setIndex(p),this.vMesh(new Ht(g,No({uniforms:l.u({uP:{value:new me(r,t,e,this.vt())},uQ:{value:new me(i,n,s,0)},uC:{value:new q(...o)},uW:{value:a.water?1:0}}),vertexShader:jv,fragmentShader:$v})),s,5.8)},vMark(r,t,e,i,n={}){let s=this.vfx(),o=n.wall?2:44,a=[],l=[],c=[],h=[],f=n.wall?n.y:this.ground0(r,t);for(let p=0;p<=o;p++)for(let g=0;g<=o;g++){let A=(g/o*2-1)*e,m=(p/o*2-1)*e;if(n.wall)a.push(br-.012,n.y+m,t+A),l.push(A,m),c.push(1);else{let S=r+A,_=t+m,w=this.ground0(S,_),b=this.deck(S,_)!=null;a.push(S,w+.017,_),l.push(A,m),c.push(Math.abs(w-f)>.34||!b&&this.wetAt(S,_)>.35||n.deck&&!b?0:1)}if(g<o&&p<o){let S=p*(o+1)+g;h.push(S,S+1,S+o+1,S+1,S+o+2,S+o+1)}}let u=new ce;u.setAttribute("position",new It(a,3)),u.setAttribute("loc",new It(l,2)),u.setAttribute("ok",new It(c,1)),u.setIndex(h);let d=No({uniforms:s.u({uQ:{value:new me(i===1?e*.8:e,i&&n.fire||0,Y()*10,this.vt(n.t||0))},uC:{value:new q(...n.c||[.045,.03,.018])},uM:{value:i},uW:{value:n.wall?1:0}}),vertexShader:tx,fragmentShader:ex});return d.polygonOffset=!0,d.polygonOffsetFactor=-4,d.polygonOffsetUnits=-4,this.vMesh(new Ht(u,d),n.T||0,n.wall?2.4:.75)},dirtC(r=1){let t=new q(this.M.dirt),e=(t.r+t.g+t.b)/3;return[at(t.r,e*1.1,.42)*r*.92,at(t.g,e,.42)*r*.92,at(t.b,e*.86,.42)*r*.92]},vEarth(r,t,e,i){let n=i?1:.76,s=this.dirtC(.92),o=this.dirtC(.42);(this.mkP||(this.mkP=[])).some(l=>Math.hypot(l[0]-r,l[1]-e)<.3)||(this.mkP.push([r,e]),this.vMark(r,e,1.15*n,0,{c:this.dirtC(.16)}));let a=this.dirtC(1.65);this.vFlip("earth",r,t+.02,e,.9*n,a,.96,.86),this.vFlip("earth",r+.05,t+.02,e-.04,.5*n,this.dirtC(1.02),.95,.62,30),this.vGlow(r,t+.15,e,.75*n,190,l=>1.5*(1-l));for(let l=0;l<34;l++){let c=Y()*Vn,h=1.2+Y()*2.6;this.vSpark(r,t+.08,e,[Math.cos(c)*h,.6+Y()*2.4,Math.sin(c)*h],[1.5,.72,.2],.16+Y()*.28,6)}for(let l=0;l<14;l++){let c=(l+Y())/14*Vn,h=(2.6+Y()*1.2)*n;this.vPuff(r+Math.cos(c)*.3,t+.04,e+Math.sin(c)*.3,{t:120,v:[Math.cos(c)*h,.06,Math.sin(c)*h],dr:2.9,s0:.1,s1:(.24+Y()*.12)*n,T:1.6+Y()*.9,c:this.dirtC(.95+Y()*.25),a:.5,up:.04,er:1.2})}for(let l=0;l<(i?110:64);l++){let c=Y()*Vn,h=(.5+Y()*2.1)*n,f=(1.7+Y()*3)*n,u=.007+Math.pow(Y(),3.2)*.062*n,d=[Math.cos(c)*h,f,Math.sin(c)*h],p=this.vBit("D",r+Math.cos(c)*.1,t+.08,e+Math.sin(c)*.1,d,u,l%4?this.dirtC(.36+Y()*.25):Ii("#7d786c",.6));if(u>.045)for(let g=1;g<6;g++){let A=g*.075;A<p&&this.vPuff(r+d[0]*A,t+.08+d[1]*A-3.3*A*A,e+d[2]*A,{t:A*1e3,s0:u*.8,s1:u*2.6,T:.55,c:s,a:.42,up:0,er:1})}}},vWall(r,t,e){let i=e?1:.76,n=br-.03,s=Ii("#8f8774",.8),o=Ii("#b5ac98",.8);if(r=Math.min(r,Jv+.1),!this.wallDown){let a=te(r+(Y()-.5)*.36,.75,1.35),l=t+(Y()-.5)*.44;this.vMark(0,l,.8*i,2,{wall:1,y:a,c:[.05,.042,.034]});let c=this.S.children[this.S.children.length-1];(this.wMk=this.wMk||[]).push(c),this.wMk.length>8&&this.S.remove(this.wMk.shift())}this.vFlip("wall",n,r,t,1.05*i,s.map(a=>a*1.18),.94,.9),this.vFlip("wall",n-.02,r-.05,t+.12,.55*i,o,.85,.66,40),this.vGlow(n-.1,r,t,.8*i,170,a=>1.6*(1-a));for(let a=0;a<54;a++){let l=Y()*Vn,c=1.4+Y()*3.8;this.vSpark(n-.06,r,t,[-.8-Y()*3.4,Math.sin(l)*c*.8+.6,Math.cos(l)*c*.8],[1.6,.85+Y()*.35,.28],.22+Y()*.42,5)}for(let a=0;a<14;a++)this.vPuff(n-.08-Y()*.12,r-.15-Y()*.3,t+(Y()-.5)*.8*i,{gy:-.1,t:300+Y()*900,v:[-.12-Y()*.2,-.3-Y()*.5,(Y()-.5)*.25],dr:.5,s0:.07,s1:.2+Y()*.12,T:1.3+Y()*.7,c:o,a:.42,up:-.28,er:1.1});for(let a=0;a<(e?11:6);a++)this.vBit("Q",n-.06,r+(Y()-.5)*.35,t+(Y()-.5)*.4,[-(.5+Y()*1.9)*i,.4+Y()*1.8,(Y()-.5)*2*i],(.04+Y()*.045)*i,Ii(["#a59c8a","#8d8574","#b3a48a"][a%3],.62),{wall:1,sp:13,T:3+Y()*2});for(let a=0;a<(e?84:50);a++){let l=.009+Math.pow(Y(),2.6)*.082*i;this.vBit("D",n-.05,r+(Y()-.5)*.35,t+(Y()-.5)*.35,[-(.5+Y()*2.6)*i,.2+Y()*2.3,(Y()-.5)*2.8*i],l,Ii(["#8f8878","#a79f8c","#6f695c"][a%3],.62),{wall:1})}},vWater(r,t,e){let i=e?1:.8,n=[.3,.36,.34],s=[.62,.7,.68];this.vJet(r,-.12,t,.36*i,1.5*i,1.15,n,{water:1}),this.vJet(r,-.12,t,.18*i,2.3*i,1.25,n,{water:1,n:7});for(let o=0;o<26;o++){let a=Y()*Vn,l=(.3+Y()*1.5)*i;this.vPuff(r+Math.cos(a)*.1,0,t+Math.sin(a)*.1,{gy:-.13,t:Y()*120,v:[Math.cos(a)*l,(.8+Y()*2.4)*i,Math.sin(a)*l],dr:2.8,s0:.07,s1:.26+Y()*.2,T:.9+Y()*.8,c:s,a:.24,up:-.1,er:1.2})}for(let o=0;o<50;o++){let a=Y()*Vn,l=.4+Y()*1.6;this.vSpark(r,-.05,t,[Math.cos(a)*l,1.6+Y()*3.2,Math.sin(a)*l],[.3,.36,.36],.6+Y()*.4,6.4)}},vFall(r){let t=Ii("#8f8774",.84),e=Ii("#a89f8c",.72);(this.wMk||[]).forEach(i=>this.S.remove(i)),this.wMk=[];for(let[i,n,s,o,a]of[[1.35,-.22,1,0,1.1],[.95,.26,1.05,170,1.15],[1.5,.1,1.1,380,1.3],[.6,-.05,.9,620,1.1]])this.vFlip("wall",br-.05,i,r+n,s,o>300?e:t,.92,a,o);this.vFlip("earth",br-.55,0,r,.85,t,.85,1.3,760);for(let i=0;i<26;i++)this.vBit("Q",br-.06,.3+Y()*1.4,r+(Y()-.5)*.8,[-(.4+Y()*2),.3+Y()*1.4,(Y()-.5)*1.4],.045+Y()*.055,Ii(["#a59c8a","#8d8574","#b3a48a"][i%3],.62),{wall:1,sp:11,t:Y()*650,T:3+Y()*2});for(let i=0;i<120;i++){let n=.2+Y()*1.5,s=.01+Math.pow(Y(),2.2)*.085;this.vBit("D",br-.05,n,r+(Y()-.5)*.95,[-(.5+Y()*2.4)*(.5+n*.5),.1+Y()*1.9,(Y()-.5)*1.8],s,Ii(["#8f8878","#a79f8c","#6f695c"][i%3],.6),{wall:1,t:Y()*700})}},vWood(r,t,e,i,n,s=1){for(let o=0;o<i;o++){let a=.018+Math.pow(Y(),1.8)*.085*s;this.vBit("B",r+(Y()-.5)*.12,t+(Y()-.5)*.7,e+(Y()-.5)*1,[n[0]*(.6+Y()*2.4)+(Y()-.5)*.8,.6+Y()*2.5,n[1]*(.6+Y()*2.4)+(Y()-.5)*2.4],a,Ii(["#8a6442","#5a3f2a","#b08a5e"][o%3],.7),{sp:20})}},vGate(){this.vFlip("wall",7.62,.75,bi,.8,Ii("#97886f",.74),.9,.9),this.vFlip("earth",7.62-.25,.07,bi,.55,Ii("#97886f",.7),.85,.8,60);for(let t=0;t<12;t++){let e=Y()*Vn;this.vPuff(7.62,.45+Y()*.6,bi+(Y()-.5)*.9,{gy:.05,v:[-(.8+Y()*2.6),.15+Y()*.9,(Y()-.5)*2.2],dr:2.9,s0:.12,s1:.42+Y()*.3,T:1.8+Y()*1.4,c:Ii(["#8a7860","#97886f"][t%2],.72),a:.58,up:.1})}this.vWood(7.62,.7,bi,64,[-1,0],1.15);for(let t=0;t<26;t++)this.vSpark(7.62,.7+Y()*.5,bi+(Y()-.5),[-1-Y()*3,Y()*2.4,(Y()-.5)*3],[1.5,.8,.3],.3+Y()*.4,5)},vCharge(r,t,e,i=1){let n=this.ground0(r,t),s=[-e[1],e[0]];for(let[o,a,l,c]of[[.34,0,.36,0],[.1,-.42,.29,45],[.1,.42,.29,60],[.66,-.12,.3,120],[.62,.2,.27,150]])this.vFlip("earth",r+e[0]*o+s[0]*a,n+.02,t+e[1]*o+s[1]*a,l*i,this.dirtC(1.7),.66,.62,c);for(let o=0;o<30;o++){let a=o/29*2-1,l=.55-Math.abs(a)*.95,c=(2.6-Math.abs(a)*1.1+Y()*.6)*i;this.vPuff(r+e[0]*l*.5+s[0]*a*.55,n+.05,t+e[1]*l*.5+s[1]*a*.55,{t:Y()*70,v:[e[0]*c+s[0]*a*1.7,.25+Y()*.75*(1-Math.abs(a)),e[1]*c+s[1]*a*1.7],dr:3.2,s0:.09,s1:(.27+Y()*.2)*i,T:1.2+Y()*.9,c:this.dirtC(.75+Y()*.35),a:.66,up:.08,er:1})}for(let o=0;o<40;o++){let a=(Y()-.5)*2.2,l=.8+Y()*2.6,c=[e[0]*Math.cos(a)+s[0]*Math.sin(a),e[1]*Math.cos(a)+s[1]*Math.sin(a)];this.vBit("D",r+s[0]*(Y()-.5)*.9,n+.08,t+s[1]*(Y()-.5)*.9,[c[0]*l,1.2+Y()*2.4,c[1]*l],.012+Math.pow(Y(),2)*.034,this.dirtC(.34+Y()*.2))}for(let o=0;o<13;o++)this.vBit("B",r+s[0]*(Y()-.5)*.9,n+.35,t+s[1]*(Y()-.5)*.9,[e[0]*(.4+Y()*1.6)+(Y()-.5),1.5+Y()*2,e[1]*(.4+Y()*1.6)+(Y()-.5)],.045+Y()*.07,Ii("#8a6846",.75),{sp:18});for(let o=0;o<34;o++){let a=(Y()-.5)*1,l=Y()*Vn,c=1+Y()*2.4;this.vSpark(r+s[0]*a,n+.32+Y()*.15,t+s[1]*a,[e[0]*1.2+Math.cos(l)*c,Y()*2.2,e[1]*1.2+Math.sin(l)*c],[1.6,1,.42],.2+Y()*.3,5,Y()*160)}},vOil(r){let t=this.ground0(r,bi),e=this.now,i=820;for(let s=0;s<170;s++)this.vPuff(7.74,1.93,bi+(s%3-1)*.42+(Y()-.5)*.035,{gy:-9,t:s/170*640,v:[-.62-s%3*.1-Y()*.08,-.15,(Y()-.5)*.05],dr:.15,s0:.045,s1:.052,T:.95,c:[.04,.026,.013],a:1,up:-1.95,er:.35});for(let s=0;s<14;s++)this.vPuff(r+(Y()-.5)*.9,t+.2,bi+(Y()-.5)*1.1,{t:500+Y()*500,v:[0,.3,0],s0:.1,s1:.4,T:1.2,c:[.42,.41,.39],a:.16,up:.5,er:1.1});this.vMark(r,bi,1.15,1,{t:430,fire:(i-430)/1e3,deck:1,T:26});let n=!1;this.tweens.push(s=>{let o=s-e;if(!n&&o>=i){n=!0,Wv("splash",.6),this.shake(.05,260),this.vL==null&&(this.vL=new Mn("#ff8a3a",0,5,1.5),this.vL.position.set(r,1,bi),this.S.add(this.vL)),this.vFlip("fire",r-.08,t+.02,bi,1.18,[1,1,1],1,1),this.vGlow(r-.1,t+.45,bi,2.7,4500,a=>a<.04?a*25*1.35:1.35*Math.pow(1-st(.55,1,a),1.2));for(let a=0;a<60;a++)this.vSpark(r+(Y()-.5)*.9,t+.15,bi+(Y()-.5)*1,[(Y()-.5)*1.4,.9+Y()*2.4,(Y()-.5)*1.4],[1.7,.62,.12],.7+Y()*1,.8,Y()*1800)}return n&&o<4e3&&Y()<.3&&this.vSpark(r+(Y()-.5)*1,t+.2,bi+(Y()-.5)*1.1,[(Y()-.5)*.8,.8+Y()*1.3,(Y()-.5)*.8],[1.7,.62,.12],.9+Y()*1,.3),this.vL&&(this.vL.intensity=n?Math.max(0,3.2*(1-(o-i)/3900))*(.85+.15*Math.sin(s*.03)+.1*Math.sin(s*.071)):0),o<5600})}};var rc={s:{n:771,c:[375,231],s:[4096,3788],d:"yQhfBJ0AJABSAKgAMAMMBZkAJQBVAKcAgw0MBZYAJgBYAKYAyQwMBZYAJQBZAKYAegIMBZgAJgBXAKcAHwlfBJ0AJQBSAKgAgwQMBaIAJQBNAKcAJQUMBaMAJQBMAKcAiQ8MBaMAJgBMAKYAAgC3BaMAJgBMAKYA5w4MBaIAJgBNAKYAvwi3BZ8AJwBQAKUAOw4MBZwAJwBUAKYA3w0MBZgAKABYAKYA7woMBZUAKABcAKYATwsMBZYAKABbAKYA1QIMBZoAKABXAKcAkw4MBZ8AKABQAKYA3QMMBZ8AJwBPAKcAMAQMBZ8AJgBPAKcAyglfBKAAJQBNAKgAXQtfBKEAJABLAKgArAtfBKEAIwBLAKgAdQlfBJ4AIwBRAKgA4QmwA50AIABPAKoA9AFfBJ8AIABNAKkARQJfBJ8AIABNAKkAUAFfBJ4AIQBOAKkAqgBfBJ0AIQBPAKkA/QBfBJ0AIQBPAKkArAnXClwALgC+AJcAAgDXClwALgC+AJgAbgrXClwALwC+AJcA0QpzC1wALwC+AJYAkwtzC1sALwC+AJYAMAvXClsALgC+AJcApAOoDHcAKwC8AJAAHgsODHkAKAC8AJMA0Qo4CnwAJwC7AJkABgOYCX0AJwC8AJwAxgOYCX0AKAC8AJwAhgSYCXwAKAC8AJwAhQHXCnsAKQC7AJgAeQQODHkAKgC8AJUAgw4ODHYAKgC8AJIA3gsODHMAKgC8AJMAxADXCnAAKQC9AJgAHA/3CG8AJwC9AJwAHANUCG8AJQC8AJ4AEQOvB24AJgC9AKAA0gOvB24AKQC9AKAA3ANUCG4AKwC8AJ4AJQuYCW8AKwC8AJsA8gvXCm8ALQC9AJcAJgcODHEALQC9AJQAwQGoDHQALQC8AJEAdA3XClwALgC8AJcANA7XCmYALgC8AJcA9A7XCmoALgC8AJcAuAMODGIAMAC9AJUA5wcODF4AMQC9AJQAqAgODGQAMQC9AJQA2Q1zC3YALwC8AJYA4wjXCpYALADFAJcA0QIODJIALQDjAJUA/QAODJAALQDmAJUA5wEODJAALQDmAJUABAlzC5AALADkAJYA7AlzC5AALADhAJYAKwfXCpAAKwDcAJcACwjXCpEAKwDUAJcALQ84CpQAKgDGAJgAGgI4CpAAKQC9AJoARgWYCX8AKQC8AJwAEQo4CmkALAC8AJkAswzXCl4ALgC9AJcAAgBzC1wALgC8AJcAwgBzC1wALgC8AJcAaQkODGoAMQC8AJQAKA6oDGwAOwC8AIsAwAQ+DV8AQQC8AIYAxQs+DVoARwC8AIAA/gHNDV0ASQC8AH4AsgfNDW4ASAC7AH0AWQ0+DZkARQC+AH8AVADNDZgASADVAH4AdQPNDZYASgDXAH0AUATNDZYASgDXAH0AKwXNDZYASgDVAH0ABAbNDZYASgDUAH0A3AbNDZYASQDSAH0ALQHNDZYARwDNAH4A+go+DZYARQDHAIAA9wY+DZcAQAC7AIUA3AA+DYkAOwC8AIoAwg0ODHAAMwC9AJIAggFzC2AALwC8AJcAQgJzC1wALgC8AJcAVQxzC2gALQC+AJYAwgNzC2YALAC7AJcAgQRzC2IAKwC2AJcAkAs4CmAAKQC0AJkACQU4ClsAJwCxAJoAUQQ4Cl0AJwC0AJoA2wI4CmIAKAC3AJoAAgNzC2YAKwC8AJcAFw1zC2gALQC+AJYAOwVzC1oALQCgAJcASAw4CloALACQAJkA/gY4ClwAKgCDAJoAhQc4Cl0AKQCBAJoAcQyYCVwAKQCDAJsAcgY4CloAKgCIAJoA2gXXClgALAChAJgAcgTXClgALQCyAJgARALXClkALQC4AJgAmQ5zC3gALACqAJYA/gm3BXgAIwCqAKQAfgSwA3gAIQCqAKoAzQOwA3cAJgCtAKoADwYMBXUALgCzAKYAnARUCHQAOQC4AJ4AXwYODGwARADDAJQAlQmYCWUASQDLAJsAQwNhBmUARACfAKMAQw8ODFQAVQCiAJIAXgNQDj0AcgCzAHUAjAZQDjoAeAC2AG8ARgdQDjoAeAC2AG8A0AVQDjgAeAC4AG8AAAhQDjoAeAC2AG8AGw4+DX4ARQB8AH8AAQrNDXoARgCAAHwAOA3NDX0ARwB+AHkASwFQDosARgBwAHcArwvNDYsAQgBuAHoAvwFQDokAQgBwAHcAAgBQDoMAQgB1AHgAzABQDn0AQgB7AHcAhAJQDncAQgB+AHYAFQRQDnEAQwCCAHMA9gRQDmwARACFAHEAughQDmsARgCMAG4A+AlQDnAASwCUAGoACwtQDnIATwCeAGgAXQxQDoAATgCSAGcAkApQDpsATgB3AGkAug3NDZcATAB6AHkAmw4+DYkARwB6AH8A8wM+DZAARwB4AIcAeAM+DZAARgB3AIgAXwI+DZAARQByAIkAAgA+DZAAQwBsAIsAaQ2oDJAAQgBmAIwAwwqoDJAAQQBmAI0ALQuoDJAAQQBmAI0AlwuoDJAAQQBmAI0AWQqoDJAAQABmAI4AcgA+DZAAQwBmAIsAjAg+DZAASgB1AIQA1QrNDZAAUwCFAHsAIQzNDZAAVQCJAHkAjA7NDZAAVgCIAHgAGA/NDZAAVgCIAHgArgzNDZAAVQCGAHkAcQjNDZAAUQCDAH0AhQw+DZAATgCAAIAACwg+DZAASgB9AIQAgAU+DZAASAB6AIYAWAVUCHAAJACIAJ4AAgD3CHAAJgCIAJ0AjgD3CHAAJgCIAJ0AGgH3CHAAJgCIAJ0ApgH3CHAAJgCIAJ0A5QuYCXAAJgCIAJsA5AVUCHAAJgCIAJ4AjwthBnAAJgCIAKIArAq3BXAAJgCIAKQARAkJB3AAJwCIAKEAkwSvB3AAJwCIAKAAGwxhBnAAKACIAKIA0AkJB3AAKACIAKEAHwWvB3AAKACIAKAAqwWvB3AAKACIAKAApgyvB3AAJwCIAJ8AMg2vB3AAJgCIAJ8AcAZUCHAAJQCIAJ4A/AZUCHAAJACIAJ4ABgaYCXAAJACIAJwAEwtUCJ0AJABSAJ4AGQn3CJgAJgBTAJ0AcAn3CJUAJgBTAJ0Axwn3CJcAJgBPAJ0Aqwv3CJwAJgBIAJ0AUgA4CqEAJgBAAJsAQg1UCKAAJgA/AJ4AAQYJB58AJgBBAKIAOwJhBp8AJgBCAKQAQQGvB58AJwBIAKEAOAivB5wAJwBPAKAAxgQJB5cAKABQAKIAKw8JB5UAKABPAKEAiwivB5cAKABPAKAA0AmvB54AKABHAKAAxwFUCJ4AJwBGAJ8AfAFUCJ8AJgBHAJ8AYAxUCJ8AJQBIAJ4ArAxUCJ8AJABIAJ4AtAeYCZ4AJABQAJwA9AFhBp8AKgBDAKQAtwUJB58AKwBGAKIAEQJUCKAALQBGAJ8A+AxUCKAALgBGAJ4AQwz3CJ8ALgBGAJ0A9wv3CJ8ALQBIAJ0AWQiYCZ4ALQBMAJwAvgtUCJ4AKwBOAJ4AGgr3CJ4AKgBOAJ0AbAr3CJ4AKgBMAJ0ASQmYCZ8AKwBIAJwAxAk4Cp4ALABJAJoAtghzC50ALQBKAJcAhwoODJ8ALgBIAJQAdg0ODJ8ALgBIAJMA0woODJ8ALQBHAJQAsgAODJ4ALABHAJYA5A44Cp4AKwBFAJkAjQz3CJ4AKQBFAJ0AGwqvB54AKQBDAKAAGQ8+DYkARQBjAH8AgA8+DYkARABiAH8AvgLNDYkARgBjAH4A+AjNDYkASABjAH0A1gz3CGMAJgC+AJwAAgCYCWQAJwC9AJwARw5UCGUAJwC9AJ0AwwCYCWUAJwC9AJwAhAGYCWQAKAC9AJwARQKYCWQAJwC9AJwAlgA4CmMAJwC+AJoAmA33CGMAJwC+AJwAjQGvB2MAJwC+AKAAzAphBmIAJwC/AKIAgQJhBmIAJwC+AKMARgYJB2MAJwC9AKEAJAuvB2MAKAC9AJ8ABwcJB2MAKAC9AKEAyAcJB2QAKQC9AKEATwKvB2QAKAC+AKAAYgqvB2QAKgC+AJ8A5QuvB2QAKQC9AJ8AWwJUCGQAKAC9AJ4AhQ1UCGMAKAC+AJ0ACA9UCGMAJwC9AJ0AWg73CGMAJwC+AJwAZAqYCWMAJgC9AJsAWAE4CmMAJgC+AJoAggGwA5kAJABaAKsAzgD/ApkAJABaAK0A8Qn/ApoAJQBZAKwA4AGwA5oAIwBZAKsAJg+wA5gAJABbAKkAawhfBJgAIwBaAKgArgsMBZgAIgBbAKYAYAi3BZgAIgBbAKUAAAi3BZcAIgBcAKUAAgCwA5cAIgBcAKsA1QBLApcAIgBcALAAoAaUAZcAIgBcALEANQFLApcAIwBcALAAAAeUAZcAIwBcALEAlQFLApcAJABcALAAggpLApcAIwBdAK4AYgCwA5cAJQBcAKsAIwmwA5cAJABcAKoACwhfBJcAIwBcAKgAHAIMBZgAIwBaAKcADQwMBZgAIwBaAKYAawwMBZgAIgBaAKYAgwmwA5gAIgBaAKoAkwn/ApgAIgBaAKwAwgCwA5YAHgBcAKsAEwj/ApYAHQBcAKwAcwj/ApYAHQBcAKwA0wj/ApYAHQBcAKwAMwn/ApYAHQBcAKwAIgGwA5YAHgBcAKsAZwW3BW8AKQBwAKUA2wW3BW8AKQBwAKUALAkMBW8AKABwAKYAoAkMBW8AKABwAKYATwa3BW8AKABwAKUApwy3BW8AKQBwAKQARweoDIIALQB2AI8ACgg4CoQAKwB2AJoAJg5hBoYAKgB1AKIAsAG3BYcAKwB1AKUAswgMBYcALAB1AKYAKQK3BYcALAB1AKUAvg2vB4YALAB1AJ8A3Aw4CoQALQB2AJkAngwODIIALQB3AJMAzAaoDIAALAB3AI8A3wVzC34AKgB3AJcAXAoJB30AJwB3AKEAUA1fBH0AJQB2AKcAwgawA3wAJQB2AKoADAz/AnwAKQB2AKsAPAewA3wAKgB2AKoANgG3BXwAKgB2AKUANw6vB30AKwB1AJ8AWgZzC30ALQB3AJcAGAWoDIAALQB2AJAAkwO3BXEAKQBxAKUAFA9hBncAKwBvAKIAAgBUCHwALgBrAJ8AJg+vB3YALgBtAJ8ANwavB3IALgBwAKAAsA6vB3IALwByAJ8AKAP3CHsAMQBwAJ0AbQ2YCZYAMwBpAJsA5gNhBpkAOAB9AKMASgxfBJgAOQB/AKcAiQv/ApgAOQB/AKsArAVLApgAOACAAK8AMAZLApkAOAB8AK8AHAyUAZkANwB5ALAAMAGUAZkANQB0ALIAYA5LApoAMwBrAK0AcgAMBZEALwBpAKcAjw0JB4YALQBoAKEAAgAJB3gAKwBuAKIAGw23BXIAKgBvAKQACAS3BXEAKQBxAKUAfQS3BXEAKQBxAKUA+AyYCXgAMwBxAJsA5wCoDH4APABpAJIAVAGoDHkAPQBpAJIABAaoDHkAQABoAJAA7AmoDHkAQgBpAI4AnAE+DXoARgBsAIoA+Ag4CpEASwBpAJoAAgCoDJkAVQBxAJIAwQeoDJgAWAByAI8ANwioDJgAWABxAI8ArAioDJgAWABwAI8AIAmoDJgAWABwAI8AkgWoDJgAVwBuAJAAdwCoDJgAVQBsAJIARw9zC5gAUABoAJYAOQUODJEASgBpAJUAgQKoDIoAQwBoAJEAhAg4CnsANQBwAJoAnw5hBnMALABxAKIA8gS3BXEAKQBxAKUAKA1hBncALgB7AKIAOAu3BXcALAB4AKQAyg1fBHYAKQB2AKcA2QX/AnUAJAB1AKwAOg/YAHEAHAB2ALMAUwWUAXMAHgB1ALEA8QxLAnQAIwB4AK0AxgYMBXYAKgB6AKYApw1hBncALgB7AKIAWQ7/AnYAIQBmAKsAAgD/AnkAHQBiAK0A9QFLAn4AGABaALAAvQeUAYAAFgBYALEAUwJLAn4AFwBaALAACAhLAnoAGgBgAK8Aww7/AnUAIABmAKsAtg6wA3EAIwBsAKkACAZfBHAAJQBuAKgAzQxfBHwAIAB/AKcAwgWwA3wAFwB/AKoASAXYAHwAFAB/ALYA6QQCAHkAGACEALsAwwgCAHQAIACMALoArgTYAG8AJwCWALYADgoCAGgALgCjALkAVgDYAGQAMACqALcAcQUCAGEALQCvALoAWgRLAmAAOACwAK8AvgU4CmAATQCwAJoAZASoDGAAVwCwAJAAAQyoDGAAWwCwAIwAtQyoDGAAWwCwAIwA6A6oDGAAXACwAIsAsQnNDaAASwBMAH0AMwJQDp8ATABNAHcApwlQDp4ATgBNAG4ACwxQDpwATgBOAGgA8wxQDpwASgBNAGcAewBQDpsASgBNAHgAJQPNDZsASQBMAH4AXwnNDZkASQBOAH0AOA7NDZcASQBQAHkABgNQDpQASQBUAHYAmwRQDpEASQBXAHMASglQDpEATABZAG4ArQtQDpUAUgBaAGgARA1QDpcAWABcAGIApA1QDpwAWABZAF8AAQ5QDqMAWABTAF4AfwVQDqgAVgBNAHAAhQrNDaQATwBMAHwAJwM+DZwASgBNAIkA1QI+DZsASgBOAIkADAI+DZoASQBPAIoA0w2oDJgARwBRAIwAlAmoDJUARABUAI8A7QKoDJEAQgBYAJEAGQ0ODJAAQABZAJMAKQoODI8APwBaAJQApgUODI8APgBaAJUAcAaoDJEAQwBYAJAArwk+DZoATwBPAIQAAgDNDZ0AWwBOAH8A/gU+DZ0AXgBPAIYAUQY+DZ0AXwBPAIYApAY+DZ0AXwBPAIYApwo+DZ0AXABPAIMAXgvNDZ0AWABNAHsACQ0+DZ0AUwBMAIAAAgo+DZ0ATwBMAIQAbwQ+DZwATABNAIcAaQvYAIUAGwBaALQAxwfYAIUAHABaALUAdACUAYUAHQBaALMAYAeUAYUAHQBZALEALAH/AoUAHwBZAK0AhQ+wA4UAHwBZAKkAJg0MBYUAHwBZAKYAiQH/AoUAHQBZAK0A0gCUAYUAHQBaALMAMAbYAIUAHABcALYARA8CAIUAGwBfALgA4A4CAIUAHABgALgAywXYAIUAHQBhALYAPQrYAIUAHQBiALQAowdLAoUAHwBhAK8Arwf/AoUAHwBgAKwARwdfBIUAHwBfAKgAqgdfBIUAHQBdAKgA4wpLAoUAHQBbAK4AdgOUAYUAHABaALIAOAOwA5gAJABHAKsAzAP/ApgAJABHAK0A8wr/ApgAJABHAKwAgwOwA5gAIwBGAKsA4gJfBJgAIwBGAKkAtAm3BZgAIwBGAKUAggphBpgAIgBGAKMAxQUMBZgAIwBGAKcAmwtLApgAIgBHAK4AUgNLApgAIgBJALAAAgNLApgAIwBMALAAsQJLApgAJABNALAAbAhLApgAJABOAK8A5gH/ApgAJABPAK0AogFfBJgAJQBOAKkAGwpfBJgAIwBNAKgABwFhBpgAIwBMAKQAaQUJB5gAIwBKAKIAlgJfBJgAIgBIAKkAPgv/ApgAIgBHAKwA1AQMBZgALQBNAKcAVwFhBpkALgBMAKQAUwCvB5kAMABMAKEAEAxUCJkAMQBMAJ4ACAiYCZgAMQBNAJwAvAr3CJgALwBMAJ0AXAv3CJgALQBLAJ0ADAv3CJgAKwBMAJ0AAgA4CpgAKwBMAJsAqQiYCZgAKwBMAJwAfg8JB5gALABNAKEALAFUCJkALQBMAJ8AaQ+YCZkALgBNAJsA2gbXCpkALwBNAJgAEwhzC5gALwBOAJcAYQAODJgALgBNAJYAZQhzC5gALABNAJcA+QiYCZgAKwBMAJwAowCvB5gAKgBMAKEAMgphBpgAKwBMAKMABQk+DZcASgBRAIQAtgc+DZcASQBRAIUAWgk+DZcASgBRAIQAUgo+DZcASwBRAIMAhgz/AnYAJAB1AKsAUgb/AnYAJQB1AKwAywb/AncAJQB1AKwAtgewA3YAJAB2AKoALgRfBHYAJQB1AKgARA5fBHYAJAB1AKcAogK3BXYAIwB1AKUAZwRhBnUAIwB2AKMAtAu3BXUAIwB2AKQAqgiwA3UAIwB1AKoAKgdLAnUAIwB1AK8AmQyUAXUAIwB2ALAAjQ2UAXUAIwB1ALAABg6UAXUAJAB1ALAAsAZLAnUAJQB2AK8A5w1LAnYAJAB1AK0AMAiwA3UAJgB2AKoAbAywA3UAJQB2AKkAvwcMBXUAJQB2AKYA4QRhBnUAJQB2AKMA1woJB3UAJQB1AKEALgy3BXUAJAB1AKQA5gywA3UAIwB1AKkA/wz/AnYAIwB0AKsABAPYAJ4AEwBPALcApw8CAJ4AEwBQALgAAgDYAJ4AEwBQALgAMQsCAJ8AEgBPALkAhAsCAKAAFABOALkAGgzYAKAAFQBOALQAvghLAqAAFQBNAK8ANAqwA6AAFgBMAKoAiwL/Ap8AFQBNAK0A3AL/Ap8AFwBMAK0AaAmUAZ8AFgBLALEAyAiUAZ4AFwBMALEAMgSUAZ0AGABNALIAgwSUAZ0AGQBNALIAGAmUAZ4AGABMALEAtwmUAaAAFwBKALEABQqUAaEAGABKALEApAr/AqAAFwBLAKwAvQpfBJ8AFgBMAKgA5gKwA54AFQBOAKsAOQL/Ap4AFQBOAK0AdQiUAZ0AFABPALEAxwvYAJ0AEwBPALQAkAbYAJ0AEwBPALYAJQjYAJoAFABKALUAcwjYAJoAFABKALUAwQjYAJoAFABKALUADwnYAJoAFABKALUAbAzYAJoAFQBKALQAugzYAJoAFQBKALQA4gb3CKoAMgBhAJ0AFgb3CKoAMgBiAJ0AfAb3CKoAMgBiAJ0ARwf3CKoAMgBhAJ0ALQlUCKgAMgBiAJ4AkwlUCKgAMgBiAJ4ApwRfBKIAIAB1AKgAEw2UAaEAHAB2ALAAFQLYAKAAGQB3ALcAtQoCAJ8AGAB4ALkAmQHYAJ8AGQB4ALcAvg7YAJ8AGgB4ALMAbQ1LAqAAHQB2AK0AOQgMBaAAIAB2AKYAUAsJB6EAIAB0AKEAGwO3BaEAIAB0AKUARAcMBZ4AHwB3AKYAXQX/ApwAHQB4AKwA1ASUAZkAGwB7ALEAPA7YAJYAGwB+ALMAmAuUAZQAHwCAALAAbQxLApQAIACAAK0ALANfBJYAIAB/AKgApwxhBpgAIQB9AKIAMgL3CJ8AIgB3AJ0AWwVhBqMAIgB0AKMACQT3CKgAMgBlAJ0AdAAJB6kALQBpAKIAMQe3BakAKgBmAKUASA+3BacAKwBmAKQAiQdhBqkALABlAKMAjg23BaoAKwBrAKQArwNfBKcAJwB7AKgA0wECAJ4ADQCPAMQAAgACAJYAAQCXANIAnQACAJUABgCXAM4AOAECAJUACwCXAMkAZgICAJUAEgCUAMIAVAQCAJYAGQCRALsABAHYAJYAHQCRALcAqw3YAJgAIACNALMADAuUAZwAIgCIALAA5gtLAp4AJACDAK0ARQawA6MAJgB5AKoARwZhBqoALABoAKMAiAdUCKgAMQBmAJ4AcgT3CKgAMgBlAJ0A2wT3CKgAMgBlAJ0AAgAMBagAKgBsAKcAFAoMBaEALABtAKYA8gdUCJ8ANABmAJ4AQAdzC5gAOwBmAJcAqgdzC5wAOwBlAJcArQL3CKAAMwB3AJ0A0QuwA5kAJgCXAKkAJAYCAJAAFgCkALoAqwMCAI8AFwClALsAzAYCAJAAGACkALoAdAcCAJAAGACkALoAkQwCAJAAGgCkALgACQTYAJEAHAChALYACA3YAJIAHwCfALMADgVLApUAIgCaAK8ALAWwA5gAJgCSAKoA0gT/Ap0AJACHAKwAdw3/AqYAJgBzAKsA8gdhBqoALgBlAKMARAX3CKgAMgBlAJ0AqAGUAZ8AIABwALIABAOUAaIAIABuALIAAgCUAaEAIABuALMAXQnYAJoAIAB0ALQA4A0CAI0AHwB+ALgAYg4CAJIAHgB6ALgA4wbYAJ0AHwBxALUAHAKUAZ8AIABwALIAkAKUAZ8AIABwALIAIAVfBJ4AKgBwAKgAvQ5fBJkALABxAKcAXw2wA5QAMwBvAKkA0g2wA5IANwBuAKkARA6wA5QAMwBuAKkAMg9fBJcALgBxAKcAlAVfBJwAKwBwAKgA/Q23BaIALQBrAKQA4QAJB6UALwBnAKIAOQ0CAJgAHACjALgAHAgCAJgAHACjALoA/gICAJIAHACpALsAVwPYAIwAIACuALYAIwuwA48AKwCqAKkAKAXXCokAPACuAJgAuwPXCoIAOACzAJgAUwqUAX0ALwC1ALAA1gsCAHkALwC3ALgAUwkCAHkALgC3ALkAnwNLAnkAOAC3AK8AFwT/AnkAOwC3AKwAiQgJB3kARgC3AKEAlgM4CnkATQC3AJoAAAPXCnkATwC3AJgAegZfBIoALABjAKgA7g3/AocALQBnAKsAfw6UAYQAKwBsALAAAgBhBpAAKQBfAKQAPQKwA50AJgBRAKsATgr/ApwAJgBSAKwAQgtLApgAJwBVAK4AGQiUAZUAKABYALEA1AOUAZEAKQBaALIABwvYAIwALABeALQAowrYAIkALgBgALQA1QnYAIkALwBkALQAWAfYAIkALgBrALUAkALYAIoAKwBwALcAzw5LApQAKABnAK0AGwevB5kAKABiAKAAxghUCJgAJwBjAJ4Amwe3BZEAKABhAKUACgj3CKQAOQBXAJ0AZQj3CKQAOQBWAJ0AXAeYCaQAOgBUAJwAaQtUCKMAOABRAJ4A3givB6IANgBPAKAAGgUJB6EANABLAKIApwFhBqAAMgBJAKQAogC3BaAAMABGAKYA7AC3BaAAMABGAKYA8wCvB6IANQBKAKEA3wevB6QANgBVAKAASAMJB6UANABcAKIAwQhhBqUAMwBfAKMAIQIJB6UANABfAKIAhAIJB6UANABfAKIA5wIJB6UANABdAKIAqAMJB6UANABcAKIAzA4JB6QANQBbAKEAzwBUCKQANwBZAJ8Avwj3CKUAOQBWAJ0AAgBLApcAGgBmALAAzAWUAZYAGgBnALEA7w6UAZYAGwBnALAAWg+UAZYAHABnALAARAf/ApYAHQBnAKwA3wAMBZYAHQBnAKcAswZhBpYAHQBnAKMASgEMBZcAHABmAKcALQ//ApgAGwBlAKsAGQpLApgAGgBlAK4AbABLApgAGgBlALAANwaUAZgAGgBlALEAOg9LApoAGwBjAK0AaAD/ApsAHABiAK0A4QZfBJsAHQBiAKgAZg4JB5sAHQBiAKEAWwhhBpsAHQBiAKMAtAEMBZkAHABkAKcAlg//ApgAGwBlAKsArwlLApcAGgBmAK4AgwlhBpcAJwBaAKMAJAlhBpYAKABbAKMACAQJB5YAKQBbAKIAZwQJB5YAKgBbAKIA+QlUCJYAKwBbAJ4AZQk4CpYAKgBbAJoAAgAODJYAKgBbAJYAKg44CpcAKgBaAJkArw6YCZgAKwBaAJsArAf3CJgAKwBaAJ0AcQBUCJgAKwBaAJ8AWApUCJgALQBaAJ4ADQ+YCZoALQBYAJsAAQeYCZsALQBXAJwAfwbXCpsALQBXAJgASQOoDJsALQBXAJEABAYODJsAKwBXAJUAiA44CpkAKgBYAJkAtgpUCJgAKABZAJ4AgQevB5cAKABaAKAADQtfBJgAGgBMAKgAbApfBJkAGgBNAKgAOA8MBZkAGwBNAKYAZQBhBpkAGwBNAKQAEwm3BZkAHABNAKUAtgBhBpgAHgBNAKQAUgC3BZgAHgBMAKYA+wtfBJgAHgBLAKgA1AqwA5gAHQBLAKoALAP/ApgAHABMAK0ADwlLApgAGgBMAK8AXwlLApkAGgBMAK8AfAP/ApkAGgBMAK0AhAqwA5kAGwBMAKoAZAm3BZkAHABMAKUAgQmvB5gAHgBLAKAAMQmvB5gAHgBMAKAAAgCvB5gAHgBNAKEA4QlhBpgAHQBNAKMAdQUMBZgAGwBMAKcAAgBfBJcAMQBQAKkAkgKwA5cALwBQAKsAVgBfBJcAMQBQAKkAiQMMBZcAMwBQAKcAHgdhBqUAJwBnAKMA2w63BaMAJwBpAKQAbA63BaEAJwBrAKQAwwa3BaMAJgBqAKUAhQoMBacAJwBmAKYAtwEJB6cAJwBmAKIArQX3CKcAJwBlAJ0AVg04CqYAJwBmAJkA2g2YCaUAJwBnAJsAnAP3CKMAJwBpAJ0AqwavB6AAJwBsAKAAOwwJB54AJwBuAKEAhw9hBp0AKABvAKIA0wVhBp0AKABwAKMAyAsJB54AKABvAKEArQwJB6AAJwBuAKEAHw0JB6IAKABsAKEAkgaYCaMAJwBrAJwA1QZzC6cAJwBnAJcAwA04CqcAJwBmAJkARQ6YCacAJwBmAJsAXAhUCKYAJwBmAJ4A+w0JB6UAJgBnAKEATAEJB6UAJwBnAKIA"},g:{n:519,c:[274,241],s:[4096,2488],d:"TworBFQARgBfAJUAKgHGBFUASABcAJQA6gHGBFUASABbAJQASQLGBFUARwBaAJQAHgTGBFUASABYAJQAegTGBFQASABXAJQA1QTGBFMARwBWAJQAiQXGBFIARwBVAJQAwQPGBFAARwBZAJQAXQnGBE8ASABbAJMA/QjGBE4ASABcAJMAAgDGBE4ASABfAJQAiA8rBE4ASABiAJQAZQDGBE4ASQBfAJQAigHGBFAASQBcAJQApwLGBFEASQBaAJQAzwsrBFEASQBaAJUALwXGBFIASQBWAJQAiwwrBFMASABYAJUAsgorBFMARwBbAJUALQwrBFQARwBaAJUAEQsrBFQARgBbAJUABQPGBFQARgBaAJQAyADGBFUARgBeAJQAxAaNA14AQQBJAJkAvQmNA1sAQQBMAJgAFQmNA1YAQQBRAJgAdgWNA1QAQQBTAJkAzQWNA1YAQQBRAJkAdAaNA1sAQQBMAJkAmwIaB0EATgCnAIwAuQ2IBkIATgCmAI0AYw6IBkIATgCmAI0ARgMaB0EATgCnAIwAnAQaB0EATgCmAIwAkwwaB0EATgCmAIsAyQyrB0AASwCwAIYAgQerB0EASACxAIgA5g0aB0IARwCxAIoA2QaIBkAARwC0AI0AkQeIBkAASAC0AI0ASQiIBkAASAC0AI0AhggaB0EASQCyAIsAkAKrBz4ASgCzAIkAEgarBzsASgC0AIgAygarBzoASQCzAIgARwOrBzkASQCzAIkAAQmIBjkARwCyAI0Afg30BTsARgCwAI4Aeg1eBT0ARgCuAJAAzAX0BT8ASgCsAI8AfAb0BUEASgCqAI8AtwmIBkQASgCnAI0A/gOrB0QATACnAIkAcgA5CEIATQCqAIUAfQ2rB0EATACtAIYAPAkaB0EATgCnAIsAPQ0aB0QATgClAIsArAKIBlkATACaAI4AywPrAloAPgB0AJ0AlAYCAFYAIwBWALkAewUCAFMAHABZAMEAvQQCAFMAGwBbAMMAHAUCAFMAHABbAMIALQ0CAFkAMQBqAK4ArQqNA1gARgCKAJcAPAurB0kAUADIAIYAlAU5CEQAUgDFAIIA/QI5CEIAVADEAIMAUAmrB0IAVAC/AIcA0AGrB0IAVQC8AIkACAyrB0IAVQC9AIYAcwo5CEMAVAC9AIAAXQY5CEQAUwC+AIIAygE5CEcAUQC8AIQAEwqrB0wATwC0AIcANgirB1MATgCnAIgA5wkaB0MATgCnAIsAkgoaB0EATgCnAIsAPQsaB0EATgCnAIsALg6rB0IAUACmAIYAWQLDCD0AWACmAH4AJwXDCDgAXACmAHsAPwjDCDcAYQCmAHYAOwvDCDcAYwCnAHMAvAbDCFEAYACpAHoAcw05CEwAYQC3AIAAHwc5CEwAZAC8AIEANAs5CEwAZQC8AIAAbwDDCEwAZQC8AH8A9As5CEwAZAC8AIAAtAw5CEwAYwC7AIAALwHDCEwAYQC4AH8ALg45CE0AXQCzAIAA3wc5CE0AWQCwAIEAIAE5CFEAUwCmAIUAmw4aB0IATgCnAIoA6AsaB0EATgCnAIsAvQrGBEIASwCmAJIAgAfGBEsASgCaAJMAJQVGAlYAPQBzAKAAgADtAFUAMQBnAKwAmw0CAFEALgBiAK4A5wLtAFAAMgBoAKoAUQYrBFMASAB/AJUA3AbGBEYASgCgAJMAZwvGBEIASwCmAJIAYgqIBjwATgCnAI0ADQuIBjoATgCnAI0A2A5eBTYASwCnAJAAmwNeBTUASgCnAJEAAgD0BTYASwCnAJAAMg70BTgATACnAI4AuAuIBjsATgCnAI0ARgUaBz4ATgCmAIwA8AUaBz8ATgCmAIwASgOIBlIATACKAI4AwwUrBFIAQwCKAJUAtQrrAkwAQQCQAJoAOQfrAkoARQCUAJsAnAbrAkkASwCZAJsA2wErBEYAUwCfAJYALA5eBT8AWwCoAJAA5AJeBTUAXgCzAJEAiw0rBDMAXQCRAJQA2A6rByUAawCTAIYAxwnDCBUAfQCfAHQAaQBHCREAgwCjAG4Azw3DCBIAgQCiAHAAEAFHCREAgwCjAG4AtwFHCRIAgwCiAG4A5gvDCDUAYgCIAHMAdQ7DCDQAYwCJAHAAJgRHCTEAZACNAG0A6QVHCS0AYwCTAGwAXQJHCSsAYACWAG4A6QZHCSoAYACXAGsA9wJHCSoAYACWAG0AtwRHCSoAYACVAGwAUAVHCSoAXwCVAGwA5gdHCSoAYACVAGkAVAlHCSkAYACUAGgA7AlHCSoAYwCUAGUAyAtHCS8AZgCVAGMAXA1HCTYAagCYAGAA+A1HCTsAaQCVAGAAxgxHCT4AaQCSAGEAkQNHCT4AaACRAG0A1gzDCDgAZACMAHIADQ+IBkYASACmAI0A8QMaB0YASQCnAIwAAgAaB0cASQCmAI0ArAAaB0cASACmAI0AYwyIBkYASQCnAI0ADg2IBkYASQCnAI0AWAGIBkYASACmAI4A3Q70BUUASACnAI4AKgf0BUUASACnAI8A8QReBUUASACmAJEAEQzGBEUASACmAJIArQD0BUUASACnAJAA1Qf0BUUASQCnAI8AWAH0BUUASQCnAJAARgReBUYASQCnAJEArgL0BUcASQCmAJAA1gn0BUcASgCmAI8AAwL0BUYASQCnAJAAgAr0BUYASQCmAI8AgAj0BUUASACnAI8AKwn0BUUASACnAI8AAgKIBkUASACmAI4AAgCIBkUARwCnAI4ArQCIBkUARwCnAI4AAgArBFsARwBMAJcADQqNA1sARwBMAJgAXQqNA1sARwBMAJgA4QQrBFsARwBMAJYAjQbGBF0ASABLAJQAlAJeBVwASABMAJIAKw1eBVsARwBLAJEAfQX0BVsARwBLAJAA8gFeBVkARgBNAJIAkAQrBFgARgBNAJYAAgGNA1gARgBNAJoAYgrrAlcARgBPAJsAsACNA1cARwBOAJoAIgaNA1cASABOAJkAXQCNA1YASABPAJoAagmNA1YARwBPAJgA9g6NA1cASABOAJcA5wwrBFcASABPAJUAGArGBFgARwBPAJMAOgbGBFkARgBPAJQAawrGBFoARgBOAJMAQwJeBVsARgBNAJIAOg0rBFsARgBNAJUAUgArBFsARgBMAJcA8gArBGEAQgBKAJcAjgErBF8AQgBJAJcAmg+NA1oAQgBNAJcASA+NA1kAQgBOAJcAogArBFsAQgBMAJcAQAErBF8AQgBKAJcAIQdeBVAATABrAJEAkAdeBVAATABrAJEA/wdeBVAATABrAJEAbgheBVAATABrAJEA3QheBVAASwBrAJEATAleBVAASwBrAJEAAwPDCE8AUABsAH4AywqrB08ATgBtAIcA3gSIBk8ATQBuAI4Ayw3GBE0ATQBxAJIAVQ3GBEwATgByAJIAPAZeBU0ATgBxAJEAgACrB04AUABvAIoAAgA5CFAAUABsAIYAAgo5CE4AUQBtAIEASQTDCE4AUQBsAH0ASwQ5CE4AUABrAIMA8wCrB04ATgBrAIoAEg30BVEATABoAI8AAgBeBVEATABnAJIAbQBeBVEATwBnAJIAVQxeBVEAUQBnAJEA1AEaB1EAUQBnAI0ApwWrB1EAUQBnAIkAKAU5CFEAUgBoAIMAuQTDCFAAUgBqAH0AuwleBVAATABrAJEAsQZeBU8ASgBsAJEAwAxeBVsASABnAJEA4gXGBF4ARQBUAJQA7gYCAFoAIQBOALcAQwMCAFcAEQBSAMcA7AICAFcADABTAMwA2AUCAFgAFwBSAMEAPgQrBFwAQwBOAJYAvwWIBlgATABiAI4AxQM5CFEAVwCCAIMAWAP0BU8AYQB7AJAAmgYaB08AZQB4AIwARg8aB08AZwB6AIoAqQSrB08AaAB7AIkAKAWrB08AaAB7AIkAAgCrB08AZwB6AIoAVgEaB1AAZAB6AI0Abw+rB1IAYAB5AIYAigI5CFgAWABvAIQAYgGrB1cAUQBqAIoARwT0BVEATABrAJAAKgpeBVAATABrAJEAmQpeBVAATABrAJEA4QirB1AAVQBrAIgA6wHDCFAAXgBqAH8AAgDDCFMAXgBpAIAAcwPDCFYAYABnAH4A3gPDCFMAYABnAH4A2AfDCF0AZABjAHoASAbDCFoAbABwAHsAkwg5CFgAcAB3AIEA5Q45CFgAcQB2AIAADgk5CFgAcAB2AIEAiAk5CFgAcAB2AIEAXw85CFgAcAB1AIAA0QXDCFgAbQBzAHsA6QjDCFsAaQBtAHYAaQfDCFsAZABrAHoAugQ5CFcAWwBqAIMAUAWIBlAATwBrAI4ACAteBVAATABrAJEAdQkrBFEASgBpAJUAHgyNA1IASABrAJcAAgCNA1wARQBXAJoASQbrAl0AQwBPAJwADAhGAlwAPgBMAKAApQTrAlsAQQBPAJ0A/QnrAlYAQwBhAJsApgiNA1EARwBrAJgA4gkrBFEASgBpAJUAHgjGBE4ARwBsAJMAGQ8rBE4ARgBrAJQARQcrBE0AQwBsAJUA1AYrBEwAQgBtAJUAtQcrBE0AQwBsAJUAfgIrBE0AQwBsAJYAqQ4rBE4ARgBsAJQAIA/GBE8ASQBrAJIAjw/GBE8ASgBrAJIA2ABeBVUARQBhAJIAnA6NA1UAPABWAJcA5w1GAlUAOwBRAJ8AGgWdAVMAPQBYAKQAtQSdAU8AQgBhAKQAKQydAUoARwBpAKIADAGdAUUATABwAKUAegidAUEATgB3AKMAgQ+dAT8AUAB5AKEAJwiNAz4AWQB7AJgAtQv0BT4AYgB6AI8AFgcaBz4AZQB4AIwAYwSIBj4AYwB3AI4AkgcaBz4AZQB2AIwADAgaBz4AZQB2AIwA1grDCFAAZABhAHQAAgBHCU0AZQBjAG8AfwhHCUkAZgBnAGkA8gpHCUYAZABpAGUAhApHCUQAYABqAGUAAg/DCEMAYwBrAHAAWgnDCEQAYgBpAHYAagrDCEUAYgBoAHQAZg3DCEgAYgBlAHEAcQ/DCEkAYgBkAG8AgAZHCUgAYgBlAGwA6ghHCUkAZABmAGkAXwtHCU4AaQBlAGQAYQxHCVUAawBhAGIAkQ5HCVoAagBeAGAA8w5HCV0AagBcAF8AhAdHCVoAbABeAGoAcgzDCFQAZwBgAHMAjQyNA1QARwBrAJcA/AyNA1QASABrAJcArguNA1QASABsAJcA7gIrBFQARwBsAJYAjgjGBFQASQBrAJMAQA7GBFMASABsAJIAdwteBVQARwBrAJEAMwz0BVMARwBsAI8A1wP0BVMARwBsAJAAJQgrBFMARwBsAJUAMwSNA1MARwBsAJkASQvrAlMARwBsAJoAuQvrAlMARwBsAJoAKQzrAlMASABsAJoAmQzrAlMASABsAJoAaw2NA1QASABrAJcAXgMrBFMASQBsAJYAlQgrBFMASABsAJUAsA7GBFMASABsAJIAtgT0BVMASABrAJAAowz0BVMARwBrAI8A5gteBVMARwBrAJEABQkrBFMARwBsAJUAzgMrBFMARwBsAJYAxQztAFkAPgBbAKYAHQntAFkAPgBcAKcAfQntAFkAPgBcAKcAkQftAFgAPQBeAKgAAgztAFYAQABfAKYA8wftAFUAQABgAKcAVwjtAFUAQABgAKcAZQbtAFQAQABgAKgAHQXtAFQAQABfAKkAAAbtAFIAQQBhAKgAVATtAFEAQQBhAKkAuQTtAFEAQQBgAKkAyQbtAFEAQgBgAKgALQftAFEAQwBgAKgAuwjtAFQAQwBeAKcAZQztAFYAQgBcAKYA3QntAFYAQgBcAKcAoA7tAFgAQgBaAKYAJA3tAFgAQQBbAKYAPQrtAFgAQABbAKcAgw3tAFgAQABbAKYA4g3tAFgAPwBbAKYAnArtAFgAPgBbAKcAQQ7tAFkAPgBbAKYAjw1GAloAQABUAJ8Abg2dAVsAPwBTAKIAQAKdAVoAPwBUAKUA5wGdAVkAQABVAKUAdgWdAVkAQABVAKQAswdGAlkAQABVAKAA2g2NA2EATABdAJcAOw6NA2IATQBdAJcAag/rAmIATQBdAJoAQwTrAmAATABeAJ0A5gXrAl8ATABfAJwAEwWNA18ATABfAJkAgAXtAE4AQgB8AKgA1APtAE4APwB8AKkAUwPtAE4APgB9AKkAagHtAE8APgB8AKoA6wDtAFAAPgB7AKsA3g4CAE8APgB8AK0ArAwCAE0AQAB9AK4AFwoCAEkAQQCBAK8AiAgCAEgAQQCBALAADQkCAEcAQQCBALAAkgkCAEYAQACBALAAnAoCAEcAPgCAAK8ApAsCAEcAPAB/AK8AIAsCAEYAPACAAK8AJwwCAEUAPwCBAK4AWg4CAEcAQACAAK0AXg8CAEoAQAB9AKwAAgDtAE0AQQB6AKwAaQLtAE4AQwB6AKoA6gHtAE4AQgB7AKoA2g3rAl4ATABgAJoAgAGdAVwAQgBjAKUAmQMCAFgAIQBqAMYAzwECAFgADABdANoABwQCAFkAHwBZAMUAqQcCAFoAMABYALQAAQ4CAFwANQBVAK4AZAQCAFwAHgBVAMUAZgACAF0AAQBTAOUAAgACAFkAAQBgAOcABQgCAFIANQB/ALIAmQNGAk8ARQCBAKAAPA5GAk4ARgCBAJ4AxgLrAk4ARgB/AJ0ASQPrAk4ARgB+AJ0AwQ5GAk4ARQB+AJ4AbApGAk4ARAB+AJ8A7gpGAk4ARAB9AJ8AAg+dAVAAQwB7AKEAOwudAVIARAB8AKIAbwtGAlgASAB2AJ8Acg3rAl0ATABkAJoAPg7rAl4ATABgAJoAog7rAl4ATABgAJoAnAVGAlcASgBoAKAACAZGAlEATQBoAKAACQ3rAlAAUwBlAJoAowSNA04AVABsAJkAOwuNA04AVQBvAJcAsgqdAUoATQCFAKIA6gadAUoATgCCAKMAXAhGAkwAUgCAAJ8A4AhGAkwAUgCAAJ8AZAlGAkwAUgCAAJ8A6AlGAkwAUgCAAJ8AHgRGAkwAUQCAAKAA9gedAUwATgCAAKMAiQCdAUwATAB/AKUAggvtAE4ASQB8AKYAygOdAVQARwB3AKQAfgXrAlwATABkAJwABg/rAl4ATABgAJoAAgBGAlcARgBpAKEALgYCAFYAKwBiAL4AMAICAFUAEQBbANoAcgECAFUAEABZANsAvQACAFIAEwBWAN0AFwECAFIAFABXANwAjwICAFQAGgBZANMAQAcCAFYANABlALUAbwBGAlcARgBpAKEAvAnGBGEAUgBYAJMAmAFeBWEAVABWAJIAJQaIBl0AWABWAI4APwIaB1kAWQBYAI0AfwaIBl0AWABWAI4AJQX0BWEAVQBUAJAAPQFeBWEAUwBXAJIAYwPGBGEAUABaAJQAcAsrBGEATwBbAJUAAAKNA2AASwCRAJkAoAHrAlcASwCaAJ0AmAKdAUwATAClAKQAxQ2dAUQATwCsAKEAUwGNA0YAWACpAJkAmwVeBVEAYACdAJEAuwzGBFYAWwCWAJIAMQUrBFwAVQCOAJUAigJGAmQAUQCEAKAAogRGAmkAUQB/AKAAsAONA2sAWAB/AJkApQeNA2wAWQB+AJgAIA4rBGkAXQCFAJQAKgv0BWYAYgCHAI8A2AOIBmUAYwCHAI4AdgnrAjoATACDAJsA+ATrAjwATACCAJwA7gjrAjwATACEAJsAZQjrAjwASgCFAJsAPgLrAjwASACEAJ0AEgNGAj0ASACDAKAAcAedAT0ASACCAKMAAgCdATwASQCDAKUA+wrtADsASgCDAKYA/g7tADkATACFAKUAQQOdATgATQCFAKQAYAadATcATgCGAKMAdQ6dATgATQCJAKEAzwWdATgASgCNAKMA0QfrAjcASACQAJsAEQeNAzgARwCQAJgAlQKNAzoARwCNAJkAJgONAzoASgCGAJkA0gDrAloARQBjAJ4AQw9GAloARQBkAJ4AAgDrAloARQBkAJ4AVAxGAlkARABmAJ8A6QtGAlgARgBnAJ8AdAZGAlcARQBoAKAASQFGAlYARQBoAKEA3ABGAlUARQBpAKEAlgydAVUARQBpAKIAZQmdAVMARQBrAKMA1AmdAVMARQBrAKMAQwqdAVMARQBrAKMARQSdAVIARQBsAKQA9QidAVMARgBsAKMAuwudAVUARgBqAKIAAw2dAVgARQBnAKIAtQFGAlgARgBnAKEA4AZGAlkARgBmAKAAIAJGAlkARQBmAKEASgdGAloARQBlAKAAvgxGAloARQBlAJ8AJw1GAloARQBkAJ8AagDrAloARQBkAJ4AOQHrAloARQBjAJ4A"},a:{n:459,c:[294,253],s:[4096,1804],d:"0AhgBXUASQBSAI8AigxgBXEASwBTAI4AeQhgBW0ASwBTAI8AfAlgBW0ASgBPAI8AzwlgBXAASwBLAI8ANg1gBXQASwBJAI4Azg1gBXkASgBGAI4AagpgBX4ASgBCAI8A5QHJBH4ASgBCAJMAswsuBHwASwBFAJQAHwsuBHsASwBGAJQAAgHJBHgASwBKAJMAGgfJBHMASwBPAJIAWgDJBG8ATABSAJMAPA8uBGwATABVAJMAlQ8uBG0ASwBUAJMAsADJBHEATABOAJMAUQjJBHcATABGAJIA4QjJBHwASwA/AJIApgzJBH0ASwA9AJEAtQRgBXwASgA/AJAAbgRgBXoASQBDAJAAHgpgBXgASQBIAI8A4QxgBXYASABRAI4ArA+QA3YARgBFAJcAGA+QA3UARgBGAJcAYg+QA3UARgBGAJcAAgAuBHYARgBFAJcASwAuBHYARgBFAJcAlAAuBHYARgBFAJcAgQSQA3oARQBbAJkApQ3vAnsARQBaAJoAAw7vAnsARQBaAJoA4ASQA3oARQBbAJkAPwWQA3kARQBbAJkAngWQA3kARQBbAJkAAgOFBnIAUwBNAH4ACwKFBmsAUQBUAIAAIQn0BWUATgBYAIgAKQX0BWMATgBcAIoAxwT0BWEAUABeAIoAiQX0BWMAUABcAIoAugr0BWcAUQBaAIcALQ70BW8AUgBTAIMAYwKFBncAUgBOAIAAbQCFBnoAUQBMAIIAGAv0BXIAUABWAIcA6QX0BW0ATgBcAIoA4A5gBWwATABfAI0AFAhgBWoATQBhAI8ArgdgBWkAUABiAI8AGA5gBWoAUgBgAI0ASQb0BW4AUgBbAIoAywv0BXUAUwBTAIcAhA70BXoAVABKAIMAtQKFBngAVQBJAH8AKAJJAngAQgBQAKEA/gNJAngAQwBQAKAAUgRJAngAQwBQAKAAowNJAnIARABXAKAADQFJAm0AQwBdAKEAbgFJAm4AQwBdAKEAsQ6bAXAAQgBbAKIAfwZJAnAARQBXAJ8A/AybAXUAQQBRAKMAPQWbAXgAPQBXAKgArAvoAHcAOQBWAKwAhQnoAHgAOQCLAKwA0QPoAHoAOQCJAK0AQwPoAHoAOQCKAK0AXgToAHoAOQCGAK0A6AToAHoAOQB+AK0AFAroAHoAOQB1AKwAagXoAHIAOAB1AK0A4wXoAG4AOAB1AK0A1AboAG4AOABzAK0AXAboAG8AOAB0AK0AdgHoAG8AOABzAK4A/gDoAG8AOAB0AK4AfQ4CAGkANwBoAK8ASwfoAGgAOQBoAK0AngKbAWgAPABmAKkAGAqbAXAAQABbAKQAzwFJAnQAQgBVAKEA/QWQA3oARQBbAJkApQIuBHoASgBTAJYAxgvJBHUAUgBLAJEAeA3oAHIAOQBPAKsAywYCAF8ALQBjALcA5gMCAE8AKAByALwAMgMCAFUAJQBrAL8ANAgCAHkALgBHALUAmAhJAnQARABnAJ4AcQLJBG8ATwCfAJIAQQwuBG0ATQCiAJMAFAPJBG0ATgCcAJIAmgguBG4ATACPAJQALQkuBG4ATACIAJQAAAUuBG8ASwCJAJUAQQyQA3IASwCMAJcAsAuQA3YASgCNAJcA3QAuBHkASwCFAJYAZgEuBHsASgByAJYAuwOQA3oARgBiAJkAXAaQA3oARQBbAJkAYQ7vAnEAQwBZAJoAuQfvAmwAQQBYAJwAvQlJAmIAPwBYAJ4AJwPvAl8APwBYAJ0AGQpJAmIAPwBXAJ4AogbvAmcAQQBZAJwA8QnvAm8AQgBYAJsAGw/vAnUARABYAJoAvg7vAncARABZAJoATAr0BV8AUQBqAIcA3AEuBF4ASABrAJYAyQzvAl0ARwBrAJoAOA3vAlsATABpAJoA0QyQA1sAUwByAJcAtgZgBVkAXQB7AI8AxAn0BVIAaACEAIcADQL0BUgAcQCOAIwAPQ7JBEEAbQCRAJAAHA/0BTYAewCXAIIAJweFBiEAigCmAHMAfAiFBhsAjgCnAG8A0QeFBhsAjQCnAHAAJwmFBhoAjwCtAG4A2AmFBhwAjwCrAG4A/gL0BXMATABYAIwAnwL0BXEATQBbAIwAQw9gBW0ATQBfAI0AfA5gBW0ATABgAI0AAgD0BXAATQBcAI0AWgP0BXMATQBYAIwAtgP0BXMATABYAIwAHAH0BXMATABXAI0AvArJBHIATABYAJEA4A4uBHIATABYAJMAJg4uBHIATABZAJMATwXJBHIATABZAJIAdgFgBXIATQBYAJAAkQTJBG8ATQBcAJIALQTJBGwATgBgAJIAmwnJBG0ATQBgAJEA/wnJBHEATgBcAJEAUg/JBHMATgBZAJAAAgBgBXMATQBZAJAAXwBgBXMATABZAJAALQxgBXIATABZAI4AYgD0BXIATABZAI0AvwD0BXIASwBZAI0AawT0BXIASwBYAIsA1QiQA3YATABAAJkAQAzvAnYATABBAJsAhQzvAncATABAAJsAMgOQA3cASwBBAJoAJQuQA3cATABCAJgAcgQuBHYASwBDAJYAnAHJBHUASwBFAJMAFQzJBHQASwBGAJEAuwfJBHMASwBHAJIARgqQA3MASwBIAJgAEAnvAnIASwBJAJwAIAtJAnIASwBJAJ4AbQtJAnIASwBJAJ4ABwxJAnIATABIAJ4AugtJAnIATABJAJ4AOgXvAnIASwBIAJ0A5wKQA3MATABHAJoAkgqQA3MATABGAJgAKgQuBHQASwBEAJYAKwLJBHUASwBCAJMAmwjJBHUASgBCAJIA/AsuBHUASgBBAJQAawuQA3UASgBBAJgAdwOQA3UASgBAAJoAtQCQA20ARQBNAJoABgGQA20ARQBNAJoAVwGQA20ARQBNAJoAqAGQA20ARQBNAJoA+QGQA20ARQBNAJoASgKQA20ARQBNAJoAgAJgBXAASgBSAJAAGAvJBG8ASgBTAJEAbwvJBG8ASgBTAJEA1gJgBXAASgBSAJAALANgBXAASQBSAJAAggNgBXAASQBSAJAAnAOFBnUAVQBEAH0AfQn0BXYAUgBDAIgAXwzJBHYAUQBDAJEAaQsuBHQAUgBGAJQAugcuBHIAUwBIAJUAUAHJBHIAUwBIAJMAdwH0BXMAVABHAI0Axwz0BXcAVgBEAIYACgGFBncAVQBEAIEAUwOFBnYAVABFAH0ADw30BXQAUwBHAIUAwgH0BXQAUQBHAI0ABgjJBHQAUABHAJIA1AouBHQAUQBHAJQAlwMuBHUAVABGAJYABgguBHQAVQBHAJUAJARgBXQAVQBGAJAA+Ab0BXQAVgBGAIoA0g70BXMAVwBGAIMAnQSFBnMAVwBGAHwAwQbJBGQATgBVAJIAZgbJBGIATgBXAJIA8QTJBGAATgBaAJIAaA0uBF8ATgBcAJMAuQkuBGAATQBdAJQAjQUuBGIATQBeAJUAGgouBGQATQBdAJQAUAYuBGUATABaAJUARw2QA2YASwBaAJcAVwvvAnIARwBRAJsAzQpJAnIARABPAJ4A7w5JAnMARAB2AJ0AaQ9JAnQARABxAJ0AAgDvAnMARABwAJ0AdgDvAnMARABqAJ0A5ADvAnQARABiAJ0ASgHvAm8ARABfAJ0ArQHvAmsARABcAJ0ADQLvAmkARABbAJ0AbALvAmkARABaAJ0AhgXvAmkARQBbAJwARAbvAmkARQBaAJwA5QXvAmkARQBbAJwAkwTvAmcARABVAJ0AqArvAmcARgBUAJsAIQSQA2EASQBcAJkA7wUuBF8ATABdAJUAyA0uBGAATQBaAJMA0gFgBXAASgBTAJAAEgT0BWwAUABVAIwAcgv0BWYAVwBVAIcAqgLoAGYAMABTAK4AkQICAGEAGABYAMYAAAECAF0ADgBbANAAowACAF8ADQBZANEAXgDoAGoALgBOAK8AvQCFBnAAWABJAIEAAgCFBnEAVQBnAIIAJAnJBHAAVABzAJEAtAPJBHIAVQB1AJIANQdgBXIAVwB1AI8AOwtgBXIAVwB1AI4AtAtgBXIAVwB1AI4AqAj0BXMAVwB1AIgAuw30BXYAVwBuAIMAWg30BXkAWABdAIQAqAb0BXgAUgBMAIoAJglgBXIATABSAI8AKQJgBXAASgBTAJAASwIuBGoAQgBWAJYAKwiQA2gAPgBWAJkA3wPvAmUAOABWAJ0AdApJAmUANgBVAJ4AOQTvAmUAOABWAJ0ATQrvAmYAOwBXAJsAmAmQA2oAQABVAJgAewouBGwARABVAJQAAgDJBG0ARgBUAJMA/AIuBGMARwBMAJYAhQiQA2IAPgBMAJkAfQmbAWQAOwBLAKUAGAGbAWQAPwBPAKoAvgCbAWEARgBWAKoAXAibAVcATgBkAKUAmQBJAk0AVQBwAKEAGQmQA0UAWgB7AJgAJwebAT8AVwCCAKYAEwhJAj4AXwCBAJ4A5wwuBD4AagB9AJMANgZgBT4AbgB8AI8A0g7JBD4AbQB8AJAArwVgBT4AbgCDAI8AsApgBT4AbwCHAI4AuwaQA2UATABYAJkAdw/vAmYATQBYAJoAAgCQA2YATQBYAJoAFweQA2YATABYAJkApQ2QA2UATQBZAJcArgYuBGUATABZAJUArAXJBGUATABZAJIAvABgBWUATABZAJAAXwrJBGQATABZAJEAAg6QA2QATABZAJcA/wbvAmQASwBZAJwAAwlJAmQASwBZAJ4AygLvAmQATABZAJ0AYAlJAmQATABZAJ4AgwPvAmUATQBYAJ0AXAfvAmUATABZAJwAcweQA2UATQBYAJkAvA6QA2UATQBYAJcACwcuBGQATABZAJUACQbJBGQATABZAJIAGQFgBWQATABZAJAAgw4uBGQASwBZAJMAXw6QA2QASwBZAJcAzweQA2UASwBYAJkAAAvvAmkARABTAJsAFQjvAmoARQBSAJwAawjvAmsARQBQAJwAvwjvAmwARQBNAJwA7ATvAm0ARgBKAJ0AmwKQA24ARQBIAJoA4QMuBG8AQwBFAJYAUQguBG8AQQBFAJUA3AqQA3AAQABFAJgArAvvAnAAPwBGAJsApg5JAnEAPgBFAJ4ARAVJAnEAPgBGAKAATwBJAnEAPgBGAKIA6A2bAXIAPgBEAKMA2AVJAnIAPwBFAKAAKwdJAnEAPwBGAJ8AnwxJAnAAQQBHAJ4ATAMuBG4AQwBHAJYAgw1gBW0ARQBHAI4A2ANgBWsARgBIAJAAbQfJBGoARgBKAJIAaAcuBGkARQBOAJUA8QmQA2gARQBRAJgAXgCQA2gARQBTAJoA6gxJAm4AQABGAJ4ANA1JAm4AQABGAJ4Afg1JAm4AQABGAJ4AyA1JAm4AQABGAJ4AEg5JAm4AQABGAJ4AXA5JAm4AQABGAJ4AeQsCAG8AKwBdALMAigkCAHAAKgBdALQA6wkCAHAAKgBdALQA2gsCAG8AKwBdALMAxggCAG0AKwBeALQAKAkCAG0AKwBeALQA9gRJAmsAPgBKAKAADAibAWoAPABMAKYABgzoAGgAOgBOAKwANAnoAGgAOgBNAK0AawGbAWgAOwBNAKoAjAabAWkAPABMAKcAAgBJAmsAPQBJAKIAUwxJAmwAPgBIAJ4A9gvvAm4APQBGAJsAjgVJAnEAOwBGAKAAnw2bAXMAOABFAKMAFg7oAHQANABEAKsAow0CAHAAMgBHALAA+QwCAG0AMwBJALEAsADoAGsANgBKAK8AvAGbAWsAOQBKAKoA1AqbAW0AOgBIAKQAqQnvAnAAPQBEAJwAuQQuBHEAPwBDAJYAXQnvAm0APwBIAJwAXQSbAXoAMwBJAKkAwQObAXoAMwBKAKkADwSbAXoAMwBKAKkAqgSbAXoAMwBGAKkA9ASbAXkAMwBFAKkACgKbAXgAMgBGAKoAVAKbAXcAMgBGAKoA5QWbAXYANABFAKgAXg7oAHcAMQBDAKsA7g0CAHQAKwBEALAAhQcCAHUAJQBLALYAowECAHkADQBBAM0AXwACAHsABwBAANQAXwECAHwADABAAM8A7QICAHwAFwBBAMQA/QUCAHwAIABBALoAhwYCAHwAIABAALoAQgYCAHwAIABBALoAXAQCAHwAHwBCALsAogQCAHwAHwBCALsALgUCAHwAHwBBALsAcwUCAHwAHwBBALsAuAUCAHwAHwBBALsAoQMCAHwAHABBAL4A6AQCAHwAHwBCALsAfwgCAHwAJgBDALUANg4CAHsALABDALAAyw3oAHoAMQBHAKsAsQoCAGwAKwBgALMA1AcCAHAAKgBcALUAMgcCAHgAKABPALcAAQPoAH8AMQA+AK4ABANJAn8APgA/AKEAfAJJAn8APgBAAKEAwAJJAn8APgBAAKEA6AECAIAAEwBAAM0AAgACAHkAAQBZAOIALAICAHIAHwBhAMcAaAObAW4APgBVAKkAmAWbAWwAPwBJAKgA3AabAWoAQABHAKcAzAmbAWkAQQBIAKUAUQ2bAWgAQwBKAKMApgRJAmcAQwBMAKAA2gZJAmYAQwBNAJ8ARwNJAmcAQABYAKAA6Q4CAGgAMABhAK8ATAoCAGsAKwBhALMAFQsCAGwAKwBgALMARg0CAG8AMQBZALAATg8CAG0AMwBZAK8A7groAGYAOABbAKwAtwfoAGMAOABcAK0ATQvoAGUAOABbAKwA1gjoAGoANgBaAK0AAgDoAG8AMgBYAK8AmwwCAG8ALwBaALEAOwwCAG8ALQBcALIAMA6bAXsASQB9AKIAswubAW8ASQCJAKMAIAubAWoASgCPAKMAdQdJAmQATgCaAJ4AnA3JBGkAWgCdAJAAIgz0BW8AZAChAIYAQgf0BW4AXQCrAIkA5wzJBG8AVgCxAJAA+ARgBXIAVgCzAI8A8Qf0BXIAVgCzAIgAUgGFBnAAXgC1AIAA5AOFBnAAYgC1AHwA5wSFBmwAZwC5AHcApAWFBmgAaAC9AHYAZQaFBmcAawC+AHMAWAzoAHUANABcAKsAFwjoAHUANABcAK0AdwjoAHYANABbAK0A7QHoAHcAMwBbAK4ATALoAHgANQBaAK4AZA/oAHgANQBaAKoAxAibAXgANABZAKUAbw+bAXgANABZAKIAoAybAXkANQBYAKMAIQmbAXkANQBYAKUALgabAXcANQBaAKcABQ/oAHYANABbAKoAuAzoAHUANQBcAKsAjQroAHUANQBdAKwApQ7oAHYANQBcAKoAAgCbAXgANABaAKoAYACbAXkANQBaAKoAdwqbAXkANQBZAKQAIQZJAngANABaAJ8AEA+bAXcANABbAKIAQAybAXYANQBcAKMArQebAXYANABbAKYACAObAXUANABcAKkAGA3oAHUANABcAKsA"},c:{n:453,c:[426,279],s:[4096,4328],d:"NwOCCH4APgDFAMwACwlSCX8APgDDAMsA0glSCX8APgDDAMsAIwghCoAAPgDCAMoA6QghCoEAPgDBAMoAXAchCoEAPQDDAMoAvQHvCoEAPQDEAMgA9ADvCoEAPQDFAMgARwu7C4AAPgDGAMQALwvvCoAAPgDGAMYA0wNMDX8APwDHAMAAngRMDX8APgDGAMAAuwhMDX8APgDEAL8AgwlMDX8APgDDAL8AOgS7C34APgDEAMUAlAYhCn4APgDEAMoAuQquB34APgDEAM0A7gmuB30APQDHAM0AngGCCHwAPQDJAMwAIAmuB3wAPQDKAM0AAgCCCHwAPgDKAMwA0ACCCHwAPgDKAMwAcwdSCX0APwDJAMsAawKCCH0APgDIAMwAkgWCCIEAPADEAMwAWgaCCIEAPADEAMwA6QeCCIIAPADCAMwAdQmCCIIAPADBAMwArwiCCIIAPADCAMwAIgeCCIEAPADDAMwAAASCCIAAPADFAMwAyQSCCIAAPADFAMwAWgNSCXoAPQDOAMsAAgAQDnoAPQDOAL4AhgYQDnoAPQDOALwA1AAQDnoAPQDOAL4AogZSCXsAPQDNAMsALARSCXsAPQDOAMsA/gRSCXsAPQDOAMsA0AVSCXsAPQDOAMsAVAvSDl4ASgDrALAAnwbSDl4ASwDrALMAYwoQDl4ARwDsALoApQqFDF4ARQDsAMEA8ATvCl4AQwDtAMcAPwrvCl8ARgDsAMYAVwq7C18ARQDsAMQA8wCFDF8ARwDsAMMAAgCFDF8ASwDtAMMAgAK7C18ATwDtAMUAAgDvCl4ASgDuAMgA2A2CCF4ARADuAMsA0Q1SCV0AQADvAMoA/QPvClwAPgDvAMcAEwJMDVwAQQDvAMAAWAcQDlsAQADwALsACwLSDlsAQADvALcAMg3SDlsARADvAK8AVwyND1sARwDvAKgA/QI/EFsASgDuAKMACwI/EFsATgDuAKQAGw6ND1wAUQDtAKcA3QiND10ATwDsAKsAVQKND10ATADsAK4AywWND14ATgAEAawASwrSDl4ATgAFAbAAAgDSDl4ASgAGAbcA0g5MDV4ASAAGAb4Aug27C14ARwAHAcMAxQ67C18ASQAGAcMAiQ6FDF8ASQAFAcAAAgBMDV8ASgAFAcAACwFMDV8ATgAEAcAAwwWFDF8AUgACAcIAOQnvCl4ATAACAcYArwohCl4ARgABAckA9w0hCl0AQgAAAcgAfAC7C1wAQAAAAcUAuAdMDVwAQgD/AL8A1wsQDlsAQgD/ALkA/wPSDlsAQgD/ALUAxwOND1sARgD/AK0AAgA/EFsASQD/AKYA9AQ/EFsATAAAAaEA7wM/EFsAUAABAaIABQE/EFwAVAACAaQAUQuND10AUgACAagA1QeND10ATwAEAasA9wyuB3cAPQDRAMwAoQ6uB3gAPQDOAMwAQAhSCXkAPADHAMsAgAwhCnoAPADEAMkA+QvvCncAOgDGAMYAlQuFDHMAOgDIAMEABgNMDXEAOQDJAMAAcQO7C3gAOgDFAMUAyg6CCHkAPgDbAMsAVgm7C3cARgD9AMQAZgQQDnYATQAMAb0AVQMQDnUATQANAb0AdgUQDnUATQAMAb0AsAxMDXQATAANAb4AwQ1MDXMATAANAb4AqgZMDXMASwAKAb8AnQmFDHMASQAEAcEAgAG7C3MARQD8AMUA+w4hCnQAQgDxAMgAxA5SCXUAQADlAMoAAgAhCnUAPwDdAMoAAgBSCXYAPgDVAMsAzA2uB3cAPQDRAMwAKgQhCnkAPQDKAMoAvAEhCnkAPQDMAMoAhwJSCXkAPADPAMsAswFSCXkAPADQAMsAjAIhCnsAPQDLAMoAwwzvCn4APQDAAMYALgkQDngAOgC1ALsASgpMDXEANgCtAL8AyQaFDG4AMwCxAMIAfgeFDG4AMwCtAMIAdQOFDG4AMgCpAMMAIgSFDG4AMgCoAMMAEQy7C24AMQCtAMQAAgW7C24AMACyAMUAwwKFDHEAMgCuAMMApgEQDnkANwCoAL4AaAVMDXsAOwC8AMAAtAshCnoAPwDIAMkAWwMhCnkAPgDLAMoA+AQhCnkAPQDKAMoAxgUhCnkAPQDKAMoA2wBSCW8APADUAMsA4wAhCnAAPQDVAMoA4QXvCnEAPQDYAMcA4wGFDHEAPwDcAMMATAgQDnIAQwDeALsAQwzSDnMASwDrALAADAHSDnQARwD7ALcASg4QDnQARgAKAbcAAgXSDnQASQAZAbQALwGND3YAUAAiAa4AAgCND3gAUAApAa4AfwtMDXoATwAtAb4AnwxSCXwATQAuAcoAqAyCCH4ATAAsAcsA8AeuB34ASgAsAc0AKwKuB38ASQArAc4AfQCuB38ASAArAc8ACg3WBn8ARwArAdAAOQrWBoAARgAqAdEA1gkVBZcAPQB2ANoAfQD5BZYAPQB2ANkAfAX5BZUAPQB3ANgAYgj5BZQAPAB5ANcAXggVBZMAPAB6ANoA1gQVBZMAPAB7ANsA3AgVBZQAPAB6ANoA3wcVBZQAPAB7ANoABQT5BZUAPQB6ANgAgwT5BZYAPQB5ANgAWwn5BZgAPQB3ANcAjw35BZkAPQB1ANYAbgTWBpsAPQByANQAEQbWBpwAPQBwANMAxgnWBp0APQBvANIA1gL5BZ4APABvANkAsgYVBZ4APABvANsAygUVBZ4APABwANsAPgYVBZ4APABwANsAVQUVBZ4APABxANsANAwVBZwAPQBzANoAvAsVBZsAPQB0ANoAygoVBZoAPQB1ANoAQwsVBZkAPQB1ANoADw8VBZcAOwB3ANkAlw0VBZQAOwB6ANkAFQ4VBZMAOwB6ANkAkw4VBZUAOwB4ANkA6QH5BZoAOwB0ANkAIg0VBZ0AOgBxANoAYQL5BZ4AOwBxANkAqwwVBZsAOgBzANoA1gn5BZcAPQBzANcABQyuB5MAPQB2AM0AAAeuB5MAPAB2AM4AfwyuB5YAPQB0AM0AOwv5BZoAPQByANcAsQv5BZsAPQByANcAJwz5BZsAPQByANcAnQz5BZsAPQBxANcAygSND5QATgB9AK0AjgfSDpIATgB/ALMA+wpMDZEASwCAAL8AmQpSCZEASQCAAMsAfAWuB5EASQCAAM4AJAyCCJEASwCAAMwAgQuuB5EASgCAAM0AHQtSCZIATACAAMsAvQbvCpMAUAB/AMcAwgy7C5QAUwB+AMQALwohCpYATQB8AMoArAGuB5cASAB7AM8AhQHWBpgAQwB6ANQAAwLWBpgAQQB6ANQAGAzWBpYAQwB8ANEArgkhCpUAQgB9AMoAig2FDJQAQgB+AMEAEQjSDpQARgB9ALMATgqND5MASQB+AKkA0AqND5QATAB9AKkAzQmND5QAUAB9AKsA0waND5QAUwB9AKwASwWND5UAUQB8AK0AVAeND5QATwB9AKwA/gLSDpQAVAB9ALcA2gwQDpIAVQB/ALgAUwsQDpEAUQCAALoAaQa7C5EATwCAAMUAhQLvCpEATwCAAMgANw7vCpEAUQCAAMYAQAfvCpIAUAB/AMcA7Qa7C5IAUgCAAMUABw2FDJMAVgB/AMEA1AIQDpUAWQB9AL4AcQe7C5YAUgB8AMUAoQtSCZcATAB7AMsA7w7WBpgARwB6ANAAbQ/WBpgARQB6ANAAAAauB5YARgB8AM4AwwfvCpUARQB9AMcAUgIQDpQARQB+AL4AJQ7SDpQASgB9AK8ARQOND5MATQB+AK4Apg7SDpQAUAB9AK8AygnSDpQAVAB9ALEAkgjSDpQAWAB9ALIAHwbSDpUAVwB8ALQAfwPSDpUAVAB8ALYA9wD5BZcAPQB1ANkAAgD5BZUAPAB3ANkAAAX5BZQAOQB4ANgAEg35BZIANgB5ANYAWgkVBZIAMwB4ANoAWwQVBZIAMAB3AN0A3wMVBZEALwB4AN4AUAoVBZQAMwB2ANoA3wj5BZUAPwB4ANcAuw7vCpkAUQB/AMYARAjvCpsAUAB4AMcACQPvCp0ATwB2AMgAwAjvCp4AUAB1AMcAAgC7C58AUQB2AMYAPg/vCp8AUQB3AMYA8Qe7C6AAUgB4AMUAzgSFDJ8AVAB6AMMAgwPvCp8ATwB2AMgAegeuB54ASQByAM4AUAnWBpwARQByANIATQr5BZoAQABzANcA9wX5BZgAPgB0ANgAcAH5BZcAPQB1ANkA/gLWBpYAPgB3ANQAgQLWBpUAPgB5ANQABQHWBpQAPgB8ANQAAgDWBpMAPgB+ANQAhADWBpIAPgB9ANQA4wf5BZAAOwB7ANcAXQ0QDo4ANwB3ALgA5wkQDosAMAB4ALsADA6FDIsAKwB5AMEAsAiFDIwAKgB1AMIATAWFDI4AKQBzAMMARA27C48AKAByAMQAbQi7C5AAJwBxAMUA4gi7C5EAJwBwAMUAKQmFDJIAKQBwAMIA2A0QDpYAMwBuALgAmAzWBpkAOQBuANEAxAr5BZoAPgBzANcAgw75BZkAPgB1ANUA9APWBpcAPgB2ANQAeQPWBpYAPgB3ANQACA75BZYAPAB3ANUAlAXWBpUAPQB5ANMAIAxSCZUAQAB7AMsALwiFDJYARgB9AMIAKAZMDZgATQB+AMAAgAauB50ASQB8AM4AAgCuB6AARwB3ANAAnAuCCJ4ASwCEAMwAYQyFDJYAVgCiAMEAEwnSDo4AZgCzALEASg2ND4gAbwDNAKgA+AU/EIgAdgDfAKEAkAs/EIoAewDqAJwAfgw/EI0AfADtAJsAnwo/EI0AewDtAJwArgk/EI0AegDtAJ0AzAc/EI0AeQDtAJ4AvQg/EI0AeQDtAJ4A2wY/EI0AeADtAJ8AtgECAJcABACGABMBQAICAJgABACFABMByQICAJkABACEABMBpAACAJoAAwCCABQBUQMCAJoABACDABMBIgsCAJoAAwCDABAB1QgaAZkAAwCEAAgB4AsaAZkAAgCEAAMBrQoaAZkAAwCFAAUBSwgaAZgAAwCGAAgB5gUaAZcABACHAAkBCAQaAZUABACJAAsBIwEaAZQABACJAA0BlAoCAJMABACKABABhgQCAJEABACMABIBFgUCAJEAAwCLABIBAgAaAZAABACNAA0BKgcaAZAAAwCNAAgBuwcaAZEAAwCMAAgB6gIaAZEAAgCMAAsBkwAaAZIAAwCMAA0B7gwCAJMAAwCLAA8BxAYCAJQABACKABEBKgECAJYABACIABMBbQgCAJYAAgCHABEBgwkCAJkAAgCFABEBDAoCAJoAAgCEABEB+AgCAJcAAgCHABEBUgcCAJMAAgCKABEBNQYCAJEAAgCLABEBpQUCAJAAAgCMABEB4AcCAJMAAgCJABEBvQAVBZcANQCXAOAA5AwsBJcANQCWAOEAKgssBJUANACYAOIA+wksBJYAMwCXAOMAXQksBJQAMgCaAOMAAgAsBJEAMACdAOUAHAgsBJAAMQCeAOMAvggsBJMAMgCbAOMAywYrAosAEACeAPwAOwkrAokAEAChAPoA9AwrAogADACjAPkANgsaAYYACQCmAAMBKQ4CAIUACACnAA0BfQ0CAIUACgCoAA0BqQsCAIQACACpAA8B1A4CAIUACgCnAA0BOwUaAYUADgCnAAkBXQkaAYUAEQCnAAYBsAEaAYYADAClAAsBlQQaAYcABgCiAAoBCAoaAYgAAgChAAUBQwIrAooAAQCdAP8AXwIwA4sABQCbAPYALQEwA4wABACaAPcAmw0rAowABQCZAPkAbQcrAowACQCZAPwAWwUrAowADQCZAP0A5AIrAowAEACZAP8ApgErAo0AFACZAAABgQMrAo4AFwCYAP8AHQQrAo0AFQCaAP4AuwQrAowAEgCcAP0AOQ7WBosAPACyANAAFASuB4kAPAC0AM4AWgOuB4gANwC2AM4Abwb5BYYANQC4ANcACQ4sBIUANQC6AOAAZAIVBYUAOAC6AN8Axw4sBIQANwC6AOAAIgMVBYUAOQC5AN4ASQP5BYUAPwC4ANgA/A75BYUAQwC4ANQAJQcVBYYAPQC2ANoAKwf5BYcAOQC0ANcAhQbWBogANQCyANIAOgqCCIoANACvAMwAuAW7C4sANgCtAMUAhw3vCowANQCsAMYASA0hCo0ANQCrAMkA7QqCCI0AOQCrAMwAzASuB4wAPACsAM4AZwvWBowAPgCtANEAoQjWBo4AQgCrANIA5ATWBo4AQwCsANMA7wfWBo0AQQCuANIAOwfWBowAPQCwANIATgYsBJYAMgCXAOQAhAcsBJgAMgCUAOQAlgosBJgAMwCQAOMAxgssBJcANACNAOIAfg0sBJcANACHAOEAWAEVBZcANACDAOAA3wEVBZcANACBAOAAVwwsBJYAMwCJAOIAxQ4wA5UAMQCgAOUAoQMsBJUAMQCzAOQAdwowA5YALwC6AOUANQswA5cALwC5AOUA8gswA5cALwC5AOUAKgIsBJYAMAC5AOQAbAEsBJUAMAC6AOQArwwwA5QAMAC5AOUA5wIsBJQAMQC2AOQAWAQsBJQAMQCxAOQAbA0wA5MAMQCsAOUAHA4wA5QAMQClAOUADQUsBJQAMgCfAOQAsAUsBJUAMgCaAOQA6QYsBJYAMgCXAOQADgsrApUAFwCSAPoAmAAwA5cAFgCRAPgA5AQwA5cAFQCTAPMAeQcwA5YAFACUAPEAqQgwA5cAFwCQAO8APQkwA5UAGgCNAO8AewUwA5EAHACPAPMAywEwA4sAHQCQAPcAaA8rAocAHQCPAPkA1A4rAoUAHgCQAPkApAsrAoQAHQCRAPoA4AkrAoEAHQCTAPoAdworAoAAHACTAPoAowgrAn8AHACUAPsACggrAoEAHACVAPsAOA4rAoYAHACYAPkASQQwA4sAGgCXAPQA4AYwA5AAGQCVAPEAEQgwA5IAGACUAPAA/gIwA5QAGACTAPUAAgAwA5UAFwCSAPgAegMaAZUACgCKAAsBWQIaAZUACQCNAAsBVgwCAJQABQCUAA8BAgACAJMAAwCeABQB2AMCAJIABQCqABIBcQYaAZIADwC1AAgBOQwrApMAHgC3APkAlQMwA5UAIgCwAPQAzgkwA5cAJgClAOsAAgAVBZAAKwC3AOAAowAsBIoAKADFAOQADgYwA4UAHgDOAPIA+AUrAoMAFADPAPwAOg0aAYIAEADOAAEBDA4aAYIAEADOAAEBaAwaAYIADwDOAAIB3g4aAYIAEADOAAEBAgArAoIAEADOAAEB1AArAoIAEADOAAEB"}};var Er={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ki=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cx=new Hn(-1,1,1,-1,0,1),ru=class extends ce{constructor(){super(),this.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new It([0,2,0,0,2,0],2))}},hx=new ru,us=class{constructor(t){this._mesh=new Ht(hx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Tr=class extends ki{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ps.clone(t.uniforms),this.material=new ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new us(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oo=class extends ki{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},oc=class extends ki{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ac=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new rt);this._width=i.width,this._height=i.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:We}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tr(Er),this.copyPass.material.blending=sn,this.timer=new xo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Oo!==void 0&&(o instanceof Oo?i=!0:o instanceof oc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var lc=class extends ki{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new q}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var Kd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Cr=class r extends ki{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(s,o,{type:We,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Je(s,o,{type:We,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Je(s,o,{type:We,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}let a=Kd;this.highPassUniforms=Ps.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ne({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ps.clone(Er.uniforms),this.blendMaterial=new ne({uniforms:this.copyUniforms,vertexShader:Er.vertexShader,fragmentShader:Er.fragmentShader,premultipliedAlpha:!0,blending:wo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new q,this._oldClearAlpha=1,this._basic=new fi,this._fsQuad=new us(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new rt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],s=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),s.push(c)}return new ne({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Cr.BlurDirectionX=new rt(1,0);Cr.BlurDirectionY=new rt(0,1);var ux=0,Ei=(r,t=!0,e=!0)=>{let i=Hi("art/hq/"+r+".webp",e,t);return i.anisotropy=8,i},cu=[],dc=0,fx=r=>{if(typeof createImageBitmap>"u"||/^((?!chrome).)*safari/i.test(navigator.userAgent))return Ei(r,!1);let t=new ci;return dc++,t.colorSpace=ke,t.anisotropy=8,t.flipY=!1,new vo().setOptions({imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}).load("art/hq/"+r+".webp",e=>{t.image=e,cu.push(t)},void 0,()=>{dc--,console.warn("\uADF8\uB9BC \uC77D\uAE30 \uC2E4\uD328",r)}),t},Pe=8.36,Ne=1,Mi=1.75,cc=2.06,oe=3.031,Wn=.7,hc=.72,Xd={plain:{sun:"#F6DDB4",sky:"#c9d3d6",gnd:"#5c5340",fog:"#B2BAB2",dirt:[1,1,1],grass:[1,1,.96],g:.92},forest:{sun:"#F0D6A4",sky:"#bccac4",gnd:"#4d4c38",fog:"#A9B4A6",dirt:[.92,.94,.9],grass:[.9,1,.92],g:1},hill:{sun:"#F4D8AC",sky:"#c6d0d4",gnd:"#5a5548",fog:"#B6BAB4",dirt:[1,.99,.98],grass:[1,1,1.02],g:.7},marsh:{sun:"#E8D8A8",sky:"#b7c4b4",gnd:"#454a36",fog:"#A9B29C",dirt:[.8,.84,.78],grass:[.92,.98,.86],g:.9},snow:{sun:"#F6E4CC",sky:"#cfdae6",gnd:"#8e96a0",fog:"#C9D2DA",dirt:[1.5,1.75,2.3],grass:[2,2.05,4.2],g:.34},waste:{sun:"#FFD08E",sky:"#d9ccb4",gnd:"#8a6a44",fog:"#D8C09A",dirt:[1.38,1.26,1.08],grass:[1.5,1.2,1.3],g:.12}},ko={},fc=(r,t)=>{let e=({spear:"f",bow:"b",cav:"c"}[t]||t)+r;if(ko[e])return ko[e];let i=/^t[sgacvw]/.test(e)?fx(e):Ei(e,!1);return i.generateMipmaps=!0,ko[e]=i},dx=`
attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; attribute vec3 iC; uniform vec3 uR; uniform vec3 uU; uniform vec3 uSh; uniform float uShadow; uniform float uFoot; uniform float uAs; uniform vec3 uG; uniform highp sampler2D uTb; uniform vec4 uCl;
varying vec2 vUv; varying vec2 vUb; varying vec4 vRa; varying vec4 vRb; varying float vW; varying float vT; varying float vAl; varying float vF; varying float vH; varying float vV;
void pk(float fr,float fl,out vec2 p,out vec4 r){ float ix=floor(fr+.5)+(fl<0.?uG.z:0.); vec4 a=texelFetch(uTb,ivec2(int(ix),0),0), b=texelFetch(uTb,ivec2(int(ix),1),0); p=vec2(fl>1.5?1.-uv.x:uv.x,1.-uv.y)*uCl.xy-a.zw+a.xy; r=vec4(a.xy-uCl.w,a.xy+b.xy+uCl.w); }
void main(){ float a=iB.x; vec2 p=vec2(position.x*uAs,position.y-uFoot); p.x+=p.y*iB.z; vec2 q=vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a))*iA.z; vec3 w;
 if(uShadow>.5) w=iPos+vec3(uR.x,0.,uR.z)*q.x*.8+uSh*max(q.y,-.02)+vec3(0.,.022,0.); else w=iPos+uR*q.x+uU*q.y;
 pk(iA.x,iA.y,vUv,vRa); if(iC.z>.001) pk(iC.x,iC.y,vUb,vRb); else { vUb=vUv; vRb=vRa; } vW=iC.z; vT=iA.w; vAl=iB.y; vH=uv.y; vV=iB.w; vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,px=`
uniform sampler2D map; uniform vec2 uAt; uniform float uKr; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uShadow; varying vec2 vUv; varying vec2 vUb; varying vec4 vRa; varying vec4 vRb; varying float vW; varying float vT; varying float vAl; varying float vF; varying float vH; varying float vV;
float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
vec4 smp(vec2 p,vec4 r){ vec4 c=texture2D(map,vec2(p.x*uAt.x,1.-p.y*uAt.y),-.6); vec2 s=step(r.xy,p)*step(p,r.zw); c.a*=s.x*s.y; return c; }
float shp(float a){ return clamp((a-.45)/max(fwidth(a),.05)+.5,0.,1.); }
void main(){ vec4 cA=smp(vUv,vRa), cB=smp(vUb,vRb), c=vec4(0.); float sA=shp(cA.a), sB=shp(cB.a); c.a=mix(cA.a,cB.a,vW); c.rgb=mix(cA.rgb*cA.a,cB.rgb*cB.a,vW)/max(c.a,.001); float f=smoothstep(uFr.x,uFr.y,vF)*.75; if(uShadow<.5&&uKr<.5&&vAl<.99&&dz(gl_FragCoord.xy)>vAl) discard;
 if(uShadow>.5){ if(c.a<.1) discard; gl_FragColor=vec4(.022,.022,.018,.62*c.a*vAl*(1.-f)*(1.-vH*.45)); }
 else { float a=clamp(mix(sA,sB,vW)*(1.+2.*vW*(1.-vW)),0.,1.)*mix(1.,vAl,uKr); if(a<.04) discard; vec3 k=c.rgb; if(uKr>.5&&vV>0.){ float mx=max(k.r,max(k.g,k.b)), sat=smoothstep(.35,.65,(mx-min(k.r,min(k.g,k.b)))/(mx+.02)), a1=fract(vV*7.31), a2=fract(vV*13.7), a3=fract(vV*29.3), l=dot(k,vec3(.4,.45,.15)); k=mix(k,vec3(l)*vec3(1.75,1.05,.72),sat*.42*a2*a2); k*=mix(vec3(mix(.72,1.22,a3))*mix(vec3(.86,.94,1.06),vec3(1.16,1.02,.82),a1),vec3(mix(.60,1.16,a1)),sat); } { float rd=clamp((k.r-max(k.g,k.b))*2.2,0.,1.); k=mix(k,k*mix(vec3(.34,.42,.46),vec3(.47,.48,.50),uKr),min(1.,rd*1.8)); k*=1.+.28*uKr; } k=k*uTint*vT*(.40+.95*vH); k=mix(vec3(dot(k,vec3(.33))),k,mix(1.12,.98,uKr)); gl_FragColor=vec4(mix(k,uFog,f),a); }
 #include <colorspace_fragment>
}`,ou={},Ax=(r,t)=>{let e=r||t.join();if(ou[e])return ou[e];let i=r?rc[r].n:t[0]*t[1],n=new Float32Array(i*8),s,o;if(r){let l=rc[r],c=atob(l.d),h=new Uint16Array(c.length/2);for(let f=0;f<h.length;f++)h[f]=c.charCodeAt(f*2)|c.charCodeAt(f*2+1)<<8;for(let f=0;f<i;f++){for(let u=0;u<4;u++)n[f*4+u]=h[f*6+u];n[(i+f)*4]=h[f*6+4],n[(i+f)*4+1]=h[f*6+5]}s=[...l.c,0,2],o=[1/l.s[0],1/l.s[1]]}else{for(let l=0;l<i;l++)n[l*4]=l%t[0],n[l*4+1]=Math.floor(l/t[0]),n[(i+l)*4]=n[(i+l)*4+1]=1;s=[1,1,0,0],o=[1/t[0],1/t[1]]}let a=new Li(n,i,2,ni,Si);return a.needsUpdate=!0,ou[e]={t:a,cl:new me(...s),at:new rt(...o)}},au=.251,Yd=[-.285,-.095,.095,.285],uc=.602,ln=0,zi=(r,t)=>window.HIT15&&window.HIT15(r,t),mx={v:{cell:2.4,foot:.0917,g:[16,7,56]},w:{cell:1.6909,foot:.1301,g:[16,10,80]},s:{cell:2.4078,as:1.6234,foot:.1869,g:[1,1,257]},g:{cell:3.0866,as:1.1369,foot:.1458,g:[1,1,173]},a:{cell:2.637,as:1.1621,foot:.1706,g:[1,1,153]},c:{cell:3.3986,as:1.5269,foot:.1324,g:[1,1,151]}},ip=0,qd={s:.71,g:.71,a:.56,c:.8,v:2.4,w:2.4},gx={s:.247,g:.298,a:.247,c:.238,v:1,w:1},Zd={0:".20,.145,.07",1:".34,.05,.035",2:".36,.22,.04",3:".05,.16,.28"},lu=(r,t,e,i)=>{let n=mx[t],s=new Br(fc(r,"t"+t),e,i,n.foot,n.g,rc[t]&&t);s.K=t,s.uKr.value=1,s.uAs.value=n.as||1;{let o=s.gh.material=s.gh.material.clone();o.uniforms=s.body.material.uniforms;let a=o.fragmentShader,l=a.lastIndexOf(" if(mod(");o.fragmentShader=a.slice(0,l)+(" gl_FragColor=vec4("+(Zd[r]||Zd[0])+",.22*min(1.,vAl)*step(.5,a0)); }"),o.fragmentShader=o.fragmentShader.replace("float a=clamp(","float a=0.; a0=c.a; a=clamp(").replace("void main(){","float a0; void main(){"),o.transparent=!1,o.blending=wn,o.blendSrc=_o,o.blendDst=_n,o.alphaToCoverage=!1,o.stencilWrite=!0,o.stencilRef=1,o.stencilFunc=Mh,o.stencilZPass=xh,o.needsUpdate=!0}return s.ks=gx[t]*n.cell/qd[t],s.con.material.uniforms.uFoot={value:t==="c"?.13:.07},s.con.material.uniforms.uCs={value:(t==="c"?1:t==="v"||t==="w"?.6:.84)/(s.ks*qd[t])},s},jd={spear:"s",bow:"a",cav:"c",w:"w",v:"v"},$d=(r,t,e)=>{if(r==="v"||r==="w")return t;if(t>=100)return t-100;let i=hs[r].i;return t<4?i.walk[0]+Math.floor(t/4*i.walk[1]):t===7?i.hit[0]+2:i.idle[0]+Math.floor(ip*3.2+e*2.7)%i.idle[1]},hu=class extends ki{constructor(t,e){super(),this.S=t,this.cam=e,this.needsSwap=!1,this.rt=new Je(4,4,{type:We,samples:4,stencilBuffer:!0}),this.m=new ne({uniforms:{t:{value:this.rt.texture}},depthTest:!1,depthWrite:!1,blending:sn,vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D t; varying vec2 u; void main(){ gl_FragColor=texture2D(t,u); }"}),this.q=new us(this.m)}setSize(t,e){this.rt.setSize(t,e)}render(t,e,i){let n=t.autoClear;t.autoClear=!1,t.setRenderTarget(this.rt),t.clear(!0,!0,!0),t.render(this.S,this.cam),t.setRenderTarget(i),this.q.render(t),t.autoClear=n}dispose(){this.rt.dispose(),this.m.dispose(),this.q.dispose()}},Br=class{constructor(t,e,i,n,s,o){let a=Ax(o,s||[8,2,8]),l=h=>{let f=new ti(new Float32Array(e*h),h);return f.setUsage(on),f};this.ft=n,this.P=l(3),this.A=l(4),this.Bb=l(4),this.C=l(3),this.cap=e,this.n=0;let c=h=>{let f=new yi;f.setAttribute("position",new ge(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),f.setAttribute("uv",new ge(new Float32Array([0,0,1,0,1,1,0,1]),2)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("iPos",this.P),f.setAttribute("iA",this.A),f.setAttribute("iB",this.Bb),f.setAttribute("iC",this.C);let u=new ne({vertexShader:dx,fragmentShader:px,uniforms:{map:{value:t},uTb:{value:a.t},uCl:{value:a.cl},uAt:{value:a.at},uKr:this.uKr=this.uKr||{value:0},uAs:this.uAs=this.uAs||{value:1},uR:i.uR,uU:i.uU,uSh:i.uSh,uTint:i.uTint,uFog:i.uFog,uFr:i.uFr,uFoot:{value:n},uG:{value:new O(...s||[8,2,8])},uShadow:{value:h?1:0}},transparent:h,depthWrite:!h,side:Se,alphaToCoverage:!h});h&&(u.polygonOffset=!0,u.polygonOffsetFactor=-3,u.polygonOffsetUnits=-3);let d=new Ht(f,u);return d.frustumCulled=!1,d.renderOrder=h?3:4,d};this.body=c(!1),this.sh=c(!0);{let h=this.body.material.clone();h.uniforms=this.body.material.uniforms,h.alphaToCoverage=!1,h.depthWrite=!1,h.depthFunc=js;let f=h.fragmentShader,u=f.lastIndexOf("}");h.fragmentShader=f.slice(0,u)+" if(mod(floor(gl_FragCoord.x*.5)+floor(gl_FragCoord.y*.5),2.)>.5) discard; gl_FragColor.rgb=gl_FragColor.rgb*.55+vec3(.42,.33,.20)*.55; }";let d=this.gh=new Ht(this.body.geometry,h);d.frustumCulled=!1,d.renderOrder=3.5,d.visible=!1,this.body.add(d)}{let h=new yi;h.setAttribute("position",new ge(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),h.setIndex([0,2,1,0,3,2]),h.setAttribute("iPos",this.P),h.setAttribute("iA",this.A),h.setAttribute("iB",this.Bb);let f=new ne({uniforms:{uFoot:{value:n},uCs:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; uniform float uFoot; uniform float uCs; varying vec2 q; varying float a; void main(){ q=position.xz; a=iB.y; vec3 w=iPos+vec3(q.x*(uFoot>.12?.20:.115),uFoot*.0+.016,q.y*.075)*iA.z*1.15*uCs; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying vec2 q; varying float a; void main(){ float d=dot(q,q); if(d>1.) discard; gl_FragColor=vec4(.02,.02,.015,.46*(1.-d)*a); }",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),u=new Ht(h,f);u.frustumCulled=!1,u.renderOrder=3,this.con=u,this.sh.add(u)}}begin(){this.n=0,this.vr=0,ln=0}add(t,e,i,n,s,o,a,l,c,h,f,u,d){let p=this.n;p>=this.cap||(this.K&&(d&&(f=$d(this.K,f,p)),n=$d(this.K,n,p),s<0&&this.K!=="v"&&this.K!=="w"&&(s=2),o*=this.ks),this.P.array.set([t,e,i],p*3),this.A.array.set([n,s,o,a],p*4),this.C.array.set([d?f:0,d?u:1,d||0],p*3),this.Bb.array.set([l,c,(h||0)*s+ln*s,this.vr||0],p*4),ln=0,this.n++)}end(){this.P.needsUpdate=this.C.needsUpdate=this.A.needsUpdate=this.Bb.needsUpdate=!0,this.body.geometry.instanceCount=this.sh.geometry.instanceCount=this.con.geometry.instanceCount=this.n}},Ti=class{constructor(){this.b={}}add(t,e,i,n){let s=e.index?e.toNonIndexed():e.clone();return i&&s.applyMatrix4(i),(this.b[t]=this.b[t]||[]).push([s,n?new q(n):null]),this}build(t,e){for(let i in this.b){let n=0;for(let[u]of this.b[i])n+=u.attributes.position.count;let s=new Float32Array(n*3),o=new Float32Array(n*3),a=new Float32Array(n*2),l=new Float32Array(n*3).fill(1),c=0;for(let[u,d]of this.b[i]){let p=u.attributes.position.count;s.set(u.attributes.position.array,c*3),o.set(u.attributes.normal.array,c*3),u.attributes.uv&&a.set(u.attributes.uv.array,c*2);let g=u.attributes.color;for(let A=0;A<p;A++){let m=g?g.getX(A):1;l[(c+A)*3]=(d?d.r:1)*m,l[(c+A)*3+1]=(d?d.g:1)*m,l[(c+A)*3+2]=(d?d.b:1)*m}c+=p,u.dispose()}let h=new ce;h.setAttribute("position",new ge(s,3)),h.setAttribute("normal",new ge(o,3)),h.setAttribute("uv",new ge(a,2)),h.setAttribute("color",new ge(l,3));let f=new Ht(h,t[i]);f.castShadow=f.receiveShadow=!0,e.add(f)}this.b={}}},pt=(r,t,e,i=1,n=1)=>{let s=new Gt(r,t,e),o=s.attributes.uv,a=s.attributes.normal;for(let l=0;l<o.count;l++){let c=Math.abs(a.getX(l))>.5?e:r,h=Math.abs(a.getY(l))>.5?e:t;o.setXY(l,o.getX(l)*c*i,o.getY(l)*h*n)}return s},qt=(r,t,e,i=8)=>new Ue(r,t,e,i),ft=(r,t)=>new jt().multiplyMatrices(r,t);function vx(r,t,e,i={}){let n=r/2,s=t/2,o=i.ridge??Math.max(.02,s-n*.75),a=i.p||.062,l=i.lift??.1*Math.min(1.6,r),c=[],h=[],f=[],u=i.rows||7,d=new O,p=new O,g=new O,A=[[-.5,0],[-.3,0],[-.22,.62],[0,1],[.22,.62],[.3,0]];for(let w=0;w<4;w++){let b=w<2?s:n,x=w%2?-1:1,v=Math.max(4,Math.round(2*b/a)),M=2*b/v,E=[];for(let T=0;T<v;T++)for(let[B,C]of A)E.push([(T+.5+B)*M-b,C*M*.3]);E.push([b,0]);let y=(T,B,C)=>{let[R,D]=E[T],L=w<2?s+(o-s)*B:n*(1-B);R=te(R,-L,L);let U=Math.abs(E[T][0])/b,z=w<2?n*(1-B):s+(o-s)*B,k=e*(B*.66+.34*B*B)+l*Math.pow(Math.min(1,Math.abs(R)/b),4)*(1-B)*(1-B)+D+C;return w<2?[x*z,k,R*x*-1]:[R*x,k,x*z]};for(let T=0;T<u;T++){let B=T/u,C=(T+1)/u;for(let R=0;R<E.length-1;R++){let D=y(R,B,.014),L=y(R+1,B,.014),U=y(R+1,C,0),z=y(R,C,0);if(Math.abs(D[0]-L[0])+Math.abs(D[2]-L[2])<1e-5&&Math.abs(U[0]-z[0])+Math.abs(U[2]-z[2])<1e-5)continue;let k=.62+.38*E[R][1]/(M*.3)*1,V=.62+.38*E[R+1][1]/(M*.3);for(let et of[[D,k],[L,V],[U,V*1.12],[D,k],[U,V*1.12],[z,k*1.12]]){c.push(...et[0]);let ot=et[1]*(.92+.16*((T*7+R*3)%5)/5);f.push(ot,ot,ot)}}}}let m=new ce;m.setAttribute("position",new It(c,3)),m.setAttribute("color",new It(f,3)),m.computeVertexNormals();let S=m.attributes.normal,_=m.attributes.position;for(let w=0;w<_.count;w+=3)if(S.getY(w)<0)for(let b=0;b<3;b++)S.setXYZ(w+b,-S.getX(w+b),-S.getY(w+b),-S.getZ(w+b));return{g:m,rl:o,lift:l}}function Kn(r,t,e,i,n,s={}){let o=vx(e,i,n,s);r.add("tile",o.g,t);let a=(l,c,h,f="tile")=>{let u=new O(...l),d=new O(...c),p=u.distanceTo(d),g=pt(h*1.5,h*2,p),A=new jt().lookAt(u,d,new O(0,1,0));A.setPosition(u.clone().add(d).multiplyScalar(.5)),r.add(f,g,ft(t,A),"#d8dad6")};a([0,n+.02,-o.rl-.03],[0,n+.02,o.rl+.03],.036);for(let l of[-1,1]){r.add("tile",pt(.05,.1,.05),ft(t,F(0,n+.07,l*(o.rl+.03))),"#d8dad6");for(let c of[-1,1]){let f=null;for(let u=0;u<=5;u++){let d=u/5,p=[c*(e/2)*(1-d),n*(d*.66+.34*d*d)+o.lift*(1-d)**2+.03,l*(i/2+(o.rl-i/2)*d)];f&&a(f,p,.024),f=p}}}return r.add("wood",pt(e-.1,.035,i-.1),ft(t,F(0,-.012,0)),"#8a6a54"),o}function tp(r,t,e,i,n,s){let o=new ys;o.moveTo(-.13,0),o.lineTo(.09,0),o.quadraticCurveTo(.25,.2,.1,.4),o.quadraticCurveTo(-.02,.5,-.14,.41),o.quadraticCurveTo(-.15,.33,-.07,.33),o.quadraticCurveTo(.02,.3,-.01,.18),o.quadraticCurveTo(-.03,.08,-.13,.07),o.closePath();let a=new fr(o,{depth:.11,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:8});a.translate(0,0,-.055),r.add("clay",a,ft(t,F(0,i,e,0,-Math.PI/2*n,0,s,s,s)),"#8d8a80")}function xx(r,t,e){let i=[],n=[],s=[],l=(h,f)=>{let u=h/12,d=f/28*Math.PI*2,p=2.6,g=Math.cos(d),A=Math.sin(d),m=1/Math.pow(Math.pow(Math.abs(g),p)+Math.pow(Math.abs(A),p),1/p),S=Math.pow(1-u,.62),_=t*.5-r*.4,w=g*m*r/2*S,b=A*m*(_*Math.min(1,.55+S*.6)*0+t/2*(.36+.64*S)*1)*(u>=1?.36/.36:1);return[w,e*(1-Math.pow(1-u,1.35))+0,b]};for(let h=0;h<12;h++)for(let f=0;f<28;f++){let u=l(h,f),d=l(h,f+1),p=l(h+1,f+1),g=l(h+1,f),A=f/28*(r+t)*1.6,m=(f+1)/28*(r+t)*1.6,S=h/12*.9,_=(h+1)/12*.9;for(let[w,b,x]of[[u,A,S],[p,m,_],[d,m,S],[u,A,S],[g,A,_],[p,m,_]]){i.push(...w),n.push(b,x);let v=.62+.5*x;s.push(v,v,v)}}for(let h=0;h<28;h++){let f=l(0,h),u=l(0,h+1),d=-.055;[[f,0],[u,0],[u,d],[f,0],[u,d],[f,d]].forEach(([g,A],m)=>{i.push(g[0]*(A?.95:1),g[1]+A,g[2]*(A?.95:1)),n.push(m%2*.3+h*.3,A?0:.1),s.push(.55,.55,.55)})}let c=new ce;return c.setAttribute("position",new It(i,3)),c.setAttribute("uv",new It(n,2)),c.setAttribute("color",new It(s,3)),c.computeVertexNormals(),c}function fs(r,t,e,i,n,s,o){for(let[a,l,c]of[[s,e,F(0,i/2,n/2)],[s,e,F(0,i/2,-n/2,0,Math.PI)],[o,n,F(e/2,i/2,0,0,Math.PI/2)],[o,n,F(-e/2,i/2,0,0,-Math.PI/2)]])r.add(a,new Be(l,i),ft(t,c))}function Ho(r,t,e,i,n,s,o,a){let l=ft(F(t,e,i,0,n),F(0,0,0,0,0,0,s,s,s)),c=.92,h=.62,f=.44;r.add("stone",pt(c+.1,.1,h+.1,1.1,1.1),ft(l,F(0,0,0))),fs(r,ft(l,F(0,.03,0)),c,f,h,"hf","hs");let u=ft(l,F(0,f+.05,0,0,Math.PI/2));if(o==="flat"){r.add("stone",pt(c+.06,.07,h+.06,1.2,1.2),ft(l,F(0,f+.05,0)),"#e8cfa4");for(let d of[-1,1])r.add("stone",pt(.05,.09,h+.06,1.2,1.2),ft(l,F(d*(c/2+.01),f+.12,0)),"#e8cfa4");for(let d of[-1,1])r.add("stone",pt(c+.06,.09,.05,1.2,1.2),ft(l,F(0,f+.12,d*(h/2+.01))),"#e8cfa4")}else o==="thatch"?r.add("thatch",xx(h+.4,c+.36,.36),u):Kn(r,u,h+.36,c+.34,.31,{ridge:(c+.34)/2*.74});if(r.add("wood",pt(.3,.03,.12),ft(l,F(0,.03,h/2+.1)),"#a08a74"),a()<.7)for(let d=0;d<3;d++)r.add("wood",pt(.1,.09,.1),ft(l,F(c/2+.1+d%2*.11,.05+(d>1?.09:0),-.1+d*.05,0,a())),"#c9a37a");if(a()<.6)for(let d=0;d<2;d++)r.add("clay",new On(.05,10,8),ft(l,F(-c/2-.09,.05,.12+d*.11,0,0,0,1,1.15,1)))}var ep={moat:{az:-.42,el:38,gate:2,B:[-17,-12.6,-8.4,-4.6,-1.25,7.2,11.2]},river:{az:-.18,el:40,gate:1,B:[-15,-10,-5.4,-1.4,7.4,12]},mount:{az:-.6,el:36,gate:0,B:[-14,-9.6,-6.2,-3.4,-1,7,9.4,12]},snow:{az:-.52,el:39,gate:1,B:[-13,-8,-3.2,7.6,11.6]},harbor:{az:-.3,el:42,gate:2,B:[-16,-11,-6.6,-1.8,7.6,11.6]},desert:{az:-.05,el:39,gate:3,B:[-15,-10.5,-6.2,-1.9,7.1,10.8]},plain:{az:-.7,el:37,gate:4,B:[-18,-12,-6.8,-1.6,7.6,12.6]}},Rr=class extends Qn{get arch(){return ep[this.o.mood==="snow"&&this.terr==="mount"?"snow":this.terr]||ep.plain}constructor(t,e){if(e.pmood&&(e={...e,mood:e.pmood,season:e.pseason,seed:7}),super(t,e),this.R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.siege){let i=this.arch;this.elH=i.el,this.fire.clear(),this.fireN=0,this.glowK=0,this.fireSpots=this.fs14;for(let[n,s]of this.camp)this.fire.add(n,this.h(n,s)+.02,s,.16,0,.55);this.az=this.az0=this.arch.az,this.tgt.x=oi-.05}else this.elH=31,this.az=this.az0=-.36,this.tgt.x=oi,this.tgt.z=Ye+.05;this.el=Rs.degToRad(this.elH||38),this.resize(),e.plate&&this.setPlate(e.plate)}get wait(){return dc}get terr(){return this.o.terr||"plain"}WHv(){return Mi}riverX(t){return this.terr==="moat"?6.83:5.45+Math.sin(t*.55+.6)*.1}fordK(t){let e=0;for(let i of this.fords||[])e=Math.max(e,1-st(.45,.95,Math.abs(t-i)));return e}wetAt(t,e){let i=0,n=this.terr;if(n==="moat"){let s=5.92+(Ke(t*1.3+3,e*1.3)-.5)*.34+Math.sin(e*.7)*.05;i=st(0,.34,t-s)*(1-st(7.95,8.05,t))}if(n==="river"){let s=Math.abs(t-this.riverX(e))+(Ke(t*2.2+3,e*2.2)-.5)*.22;i=1-st(.62,1.02,s),i=Math.min(i,1-this.fordK(e)*.62)}if(n==="harbor"){let s=e-(4.86+Math.sin(t*.8)*.12+(t<4.4?(4.4-t)*.55:0))+(Ke(t*2,e*2)-.5)*.2;i=Math.max(i,st(0,.7,s)*(t>7.9?1-st(7.9,8,t):1))}return i}h(t,e){return this.h16(t,e)+(this.pit?this.crH(t,e):0)}h16(t,e){let i=super.h(t,e),n=this.terr;if(!this.o.siege&&this.H15){let s=0;for(let[a,l,c]of this.H15){let h=Math.hypot(t-a,(e-l)*1.08)+(Ke(t*1.1+a,e*1.1)-.5)*.42,f=(c>.5?.74:.44)*(1-st(.32,c>.5?2.05:1.45,h));s=Math.max(s,f)+Math.min(s,f)*.25}i+=s;let o=Math.max(-2.2-t,t-13.8,-1.4-e,0);o>0&&(i+=st(0,7,o)*(1.1*hi(t*.16+3,e*.16+5)+.25*hi(t*.6,e*.6)))}if(this.o.siege&&(i=at(i,hc+i*.35,st(8.75,9.55,t))),n==="river"||n==="harbor"||n==="moat"){let s=this.wetAt(t,e);i=at(i*(1-st(0,.5,s)*.8),-.4,s)}if(n==="mount"){i-=.5*(1-st(2.6,7.3,t));for(let o of[_e(6,1),_e(6,6)]){let a=Math.hypot(t-o[0],(e-o[1])*1.05)+(Ke(t*2.6,e*2.6)-.5)*.18;i=Math.max(i,at(i,.62+o[1]*0,1-st(.55,1.12,a)))}let s=e<-.35?-.35-e:e>6.6?e-6.6:0;s>0&&(i+=st(2.4,4.6,t)*(1-st(7.3,7.9,t))*st(0,1.1,s)*(1.1+Ke(t*1.2,e*1.2)*1.5)),t>13&&(i+=st(13,19,t)*2.6*hi(t*.3,e*.3))}if(n==="desert"&&(t<-1||e<-1.2||e>7.4)){let s=Math.max(-1-t,-1.2-e,e-7.4);i+=st(0,4,s)*(.55+.55*Math.sin(t*.7+e*.45+Math.sin(e*.4)*1.4))}return t>8.9||n!=="moat"||(i*=.6),i}deck(t,e){if(this.terr==="moat"){if(this.brK>.98&&Math.abs(e-oe)<.92&&t>5.62&&t<7.95)return .075;if(this.pont&&Math.abs(e-this.pont[1])<.4&&t>5.7&&t<8)return .05;if(this.rub&&Math.abs(e-this.rub[1])<.52&&t>5.7&&t<9.2)return this.rubY(t)}return this.terr==="harbor"&&Math.abs(e-_e(5,6)[1])<.44&&t>4.4&&t<7.85?.09:null}rubY(t){return .06+.62*st(6.6,8.1,t)+.05*Math.sin(t*9)}ground0(t,e){let i=this.deck(t,e);return i??(this.o.siege&&t>Pe-Ne/2-.02&&t<Pe+Ne/2+.02?Math.abs(e-oe)<Wn+.12||this.terr==="harbor"&&Math.abs(e-_e(8,6)[1])<.4?Math.max(.03,this.h(t,e)):Mi:this.h(t,e))}ground(){this.o.siege||(this.H15=this.hills.map(x=>[...x]),this.hills.length=0);let t=this.o,e=this.sea,i=this.wx.k,n=t.mood,s={...Xd[n]||Xd.plain};this.P=s;let o=n==="waste";this.wet=i==="rain"?1:i==="fog"?.5:i==="snow"||n==="snow"?.25:o?0:.34,this.terr==="river"&&(this.fords=[_e(6,1)[1],oe,_e(6,6)[1]]),this.brK=0,e==="\uAC00\uC744"&&n!=="snow"&&(s.grass=[1.45,1.02,.75],s.sun="#F8CC90"),e==="\uBD04"&&n!=="snow"&&(s.grass=[1.06,1.1,1.02]),e==="\uACA8\uC6B8"&&n!=="snow"&&!o&&(s.grass=[1.3,1.12,1.5],s.g*=.7);let a=new q(s.sun),l=i==="rain"||i==="fog"||i==="snow",c=this.S,h=this.sun,f=this.sd=new O(-.8,l?.62:.5,-.4).normalize();h.position.set(oi+f.x*20,f.y*20,Ye+f.z*20),h.color.copy(a).lerp(new q("#dfe6ea"),l?.65:0),h.intensity=l?1.75:4.3;let u=h.shadow;u.mapSize.set(4096,4096),Object.assign(u.camera,{left:-14,right:14,top:11.5,bottom:-10.5,near:2,far:46}),u.bias=-4e-4,u.normalBias=.02,u.radius=2.2,this.R.shadowMap.type=nn,c.children.filter(x=>x.isHemisphereLight).forEach(x=>{x.color.set(s.sky),x.groundColor.set(s.gnd),x.intensity=l?2.2:1.35});let d=new q(s.fog).lerp(new q("#8f9a9c"),l?.45:0);c.fog.color.copy(d),c.background=d.clone(),this.env.uFog.value.copy(d),this.env.uSh.value.set(-f.x/f.y*.74,0,-f.z/f.y*.74);let p=l?[.46,.5,.54]:[.56,.52,.46];this.env.uTint.value.set(...p);{let x=new Nn,v=new On(10,32,16),M=new ne({side:di,uniforms:{a:{value:new q(s.sky)},b:{value:d},c:{value:new q(s.gnd)},s:{value:a},d:{value:f}},vertexShader:"varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 a,b,c,s,d; varying vec3 v; void main(){ vec3 n=normalize(v); vec3 k=n.y>0.?mix(b*1.15,a*.85,pow(n.y,.5)):mix(b*.8,c*.5,pow(-n.y,.4)); k+=s*pow(max(dot(n,d),0.),60.)*${l?"1.":"7."}+s*pow(max(dot(n,d),0.),6.)*${l?".12":".5"}; gl_FragColor=vec4(k,1.); }`});x.add(new Ht(v,M));let E=new xr(this.R);this.envT=E.fromScene(x,.02).texture,c.environment=this.envT,c.environmentIntensity=l?.55:.42,E.dispose(),v.dispose(),M.dispose()}let g=x=>new Vi({vertexColors:!0,roughness:.9,metalness:0,...x}),A=this.wet,m=n==="snow",S=(x,v)=>(m&&(x.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vNw=normalize(mat3(modelMatrix)*objectNormal);`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.92),smoothstep(.35,.8,vNw.y)*${v});`)}),x),_=x=>{let v=x.onBeforeCompile;return x.onBeforeCompile=M=>{v&&v(M),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.)).xyz;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; `+Wi.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")).replace("#include <map_fragment>",`#include <map_fragment>
 { float l=dot(diffuseColor.rgb,vec3(.33,.45,.22)); diffuseColor.rgb=mix(vec3(l)*vec3(1.05,1.02,.94),diffuseColor.rgb,.30)*1.05; vec2 q=vec2(vQ.z+vQ.x*.7,vQ.y); float st=nN(vec2(q.x*2.3,q.y*.5))*.6+nN(q*vec2(7.,1.6))*.4; diffuseColor.rgb*=.72+.46*st; float mo=smoothstep(.50,.78,nN(q*vec2(1.6,1.1)+4.)*.6+nN(q*6.)*.4+(.55-vQ.y)*.20); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.075,.022)*(.7+nN(q*30.)*.8),mo*${o||m?".1":".62"}); diffuseColor.rgb*=smoothstep(-.5,.5,vQ.y)*.35+.65; }`)},x.customProgramCacheKey=()=>"moss"+m+o,x},w=Ei("stone");this.K=new Ti;let b=o;this.mats={stone:S(g({map:w,bumpMap:w,bumpScale:3,roughness:.92-.3*A,color:b?"#e9c79a":"#cfd2cc"}),.85),tile:S(g({color:"#4b504e",roughness:.62-.22*A,metalness:.05,side:Se}),.9),wood:S(g({map:Ds(128,128,(x,v,M)=>{let E=Ie(3);x.fillStyle="#74614c",x.fillRect(0,0,v,M);for(let y=0;y<220;y++){let T=50+E()*90|0;x.fillStyle=`rgba(${T+18},${T+2},${T*.78|0},.30)`,x.fillRect(0,E()*M,v,1+E()*2)}},1),roughness:.86-.25*A}),.5),hf:g({map:Ei("house_f",!1),roughness:.95}),hs:g({map:Ei("house_s",!1),roughness:.95}),pav:g({map:Ei("pavil",!1),roughness:.75}),gate:g({map:Ei("gate",!1),roughness:.7}),thatch:S(g({map:Ei("thatch"),bumpMap:Ei("thatch"),bumpScale:2,roughness:1,color:"#e6dcc6"}),.9),cloth:g({roughness:1,side:Se}),clay:g({color:"#6b4634",roughness:.5}),rock:S(g({map:Ei("dirt"),bumpMap:Ei("dirt"),bumpScale:3,color:b?"#c9a274":"#8f8d84",roughness:.95-.3*A}),.9)},this.mats.stone=_(this.mats.stone),this.terrain()}terrain(){let s=new Be(52,40,400,300);s.rotateX(-Math.PI/2),s.translate(oi+1,0,Ye-6);let o=s.attributes.position,a=new Float32Array(o.count*4),l=this.o,c=this.terr,h=this.P,f=Object.keys(l.cells).filter(g=>l.cells[g]==="f").map(g=>_e(...g.split(",").map(Number)));for(let g=0;g<o.count;g++){let A=o.getX(g),m=o.getZ(g),S=this.h(A,m);o.setY(g,S);let _=.14,w=Math.hypot(this.h(A+_,m)-S,this.h(A,m+_)-S)/_,b=hi(A*.55+20,m*.55,4),x=hi(A*1.9,m*1.9+8,3),v=st(.66-h.g*.46,.8-h.g*.3,b*.8+x*.32),M=Math.abs(m-(Ye+Math.sin(A*.42)*.55+(x-.5)*.5)),E=(1-st(.1,.62,M))*.8;if(l.siege&&A>9.4){let R=1-st(.3,.95,Math.abs(A-11.55-Math.sin(m*.5)*.5+(x-.5)*.7));E=Math.max(E,R)}for(let[R,D]of f){let L=Math.hypot(A-R,m-D);L<1&&(v=Math.max(v,(1-st(.4,1,L))*.8))}v*=1-E*.85;let y=this.wetAt(A,m),T=st(0,.25,y);v*=1-T;let B=st(.75,1.5,w+(x-.5)*.5);c==="mount"&&(B=Math.max(B,st(.25,.5,S-.1)*.9*(A<8?1:0)));let C=A<-.4?1-st(.5,2.4,Math.abs(A+1.8)):0;v*=1-C*.55,l.siege&&A>8.6&&A<17&&(v*=.62);for(let[R,D]of this.pools){let L=Math.hypot(A-R,m-D);y=Math.max(y,(1-st(.36,.82,L))*.9)}a.set([v,y,E,B],g*4)}s.setAttribute("aS",new ge(a,4)),s.computeVertexNormals();let u=this.wet,d=new Vi({map:Ei("dirt"),roughness:1,metalness:0});d.onBeforeCompile=g=>{Object.assign(g.uniforms,{tG:{value:Ei("grass")},tR:{value:Ei("stone")},cD:{value:new O(...h.dirt)},cG:{value:new O(...h.grass)},uWet:{value:u}}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS; varying vec4 vS; varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=aS; vP=position;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tR; uniform vec3 cD; uniform vec3 cG; uniform float uWet; varying vec4 vS; varying vec3 vP; float gWet; ${Wi.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")}`).replace("#include <map_fragment>",`vec2 q=vP.xz*.36; mat2 r=mat2(.8,.6,-.6,.8); vec3 d=texture2D(map,q).rgb, d2=texture2D(map,r*q*.31).rgb; d=d*(d2/vec3(.245,.153,.071)*.55+.45); d=mix(vec3(dot(d,vec3(.35,.5,.15))),d,.66)*cD*.92; vec3 gg=texture2D(tG,q*1.05).rgb, g2=texture2D(tG,r*q*.29).rgb; gg=gg*(g2/vec3(.109,.107,.026)*.5+.5)*cG; gg=mix(vec3(dot(gg,vec3(.33))),gg,.74)*vec3(1.02,.98,1.0);
    float lum=dot(gg,vec3(.33)); float nz=wvN(vP.xz*1.7)*.6+wvN(vP.xz*5.3)*.4; float ga=smoothstep(.36,.64,vS.x+(nz-.5)*.75+(lum-.09)*1.6); vec3 k=mix(d,gg,ga); k*=mix(1.,1.16,vS.z*(1.-ga)); vec3 rk=mix(vec3(dot(d,vec3(.4))),d,.35)*1.15; k=mix(k,rk,vS.w*smoothstep(.3,.6,nz+vS.w*.4));
    float pud=smoothstep(.62,.70,wvN(vP.xz*.83+11.)*.75+wvN(vP.xz*2.9)*.25+(uWet-.6)*.11+vS.z*.045-vS.w)*(1.-ga)*step(.2,uWet); float damp=clamp(uWet*.55*(1.-ga*.5)+smoothstep(.02,.35,vS.y)*.9,0.,1.); gWet=max(damp*.62,pud*.97); k*=mix(1.,.52,max(damp*.8,pud)); diffuseColor.rgb=k;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.97,.06,smoothstep(.55,.97,gWet)); roughnessFactor=min(roughnessFactor,1.-gWet*.45);").replace("#include <normal_fragment_maps>","{ float e=.02; float a=nN(vP.xz*26.)+nN(vP.xz*61.)*.5; float bx=nN((vP.xz+vec2(e,0.))*26.)+nN((vP.xz+vec2(e,0.))*61.)*.5-a, bz=nN((vP.xz+vec2(0.,e))*26.)+nN((vP.xz+vec2(0.,e))*61.)*.5-a; vec3 nw=vec3(-bx,0.,-bz)*.55*(1.-smoothstep(.6,.95,gWet)); normal=normalize(normal+(viewMatrix*vec4(nw,0.)).xyz); }")};let p=this.terM=new Ht(s,d);p.receiveShadow=!0,this.S.add(p)}water(){let t=this.terr,e=[];if(t==="river"||t==="moat"){let l=new Be(t==="moat"?2.5:3,44,1,1);l.rotateX(-Math.PI/2),l.translate(t==="moat"?6.85:5.45,0,-5),e.push([l,-.13])}if(t==="harbor"){let l=new Be(46,16,1,1);l.rotateX(-Math.PI/2),l.translate(6,0,12),e.push([l,-.1])}for(let[l,c]of this.pools){let h=new Be(1.7,1.7);h.rotateX(-Math.PI/2),h.translate(l,0,c),e.push([h,-.045])}if(!e.length)return;let i=this.sea==="\uACA8\uC6B8"||this.o.mood==="snow",n=t==="river"||t==="moat"?1:0,s=new Vi({color:i?"#b9cdd6":t==="marsh"?"#39412c":"#2f4642",roughness:i?.28:.09,metalness:0,transparent:!0,opacity:i?.94:.84}),o=this.env.uTime,a=this.wx.k==="rain"?1:0;s.onBeforeCompile=l=>{l.uniforms.uTime=o,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vP; ${Wi.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")}`).replace("#include <normal_fragment_maps>",`{ vec2 q=vP.xz; vec2 f=vec2(${t==="moat"?"uTime*.03,-uTime*.10":n?"uTime*.05,-uTime*.55":"uTime*.12,uTime*.10"}); float e=.03; vec2 a=q*vec2(3.4,${n?"1.7":"3.4"})+f*2., b=q*8.5+f*4.; float h0=nN(a)+nN(b)*.4${a?"+nN(q*24.+uTime*7.)*.35":""}; float h1=nN(a+vec2(e*3.4,0.))+nN(b+vec2(e*8.5,0.))*.4${a?"+nN((q+vec2(e,0.))*24.+uTime*7.)*.35":""}; float h2=nN(a+vec2(0.,e*3.))+nN(b+vec2(0.,e*8.5))*.4${a?"+nN((q+vec2(0.,e))*24.+uTime*7.)*.35":""}; vec3 n=vec3(h0-h1,0.,h0-h2)*${i?".25":"1.35"}; normal=normalize(normal+(viewMatrix*vec4(n,0.)).xyz); }`).replace("#include <color_fragment>",`#include <color_fragment>
 { vec2 q=vP.xz; float fo=nN(q*vec2(5.,${n?"1.6":"5."})+vec2(0.,-uTime*${n?"1.5":".2"})); diffuseColor.rgb+=vec3(.22,.25,.24)*smoothstep(.86,.99,fo)*${i?"0.":t==="river"?".8":".12"}; ${i?"float ck=smoothstep(.03,.0,abs(nN(q*4.)-.5)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.93,.97),ck*.5);":""} }`)};for(let[l,c]of e){let h=new Ht(l,s);h.position.y=c,h.renderOrder=1,h.receiveShadow=!0,this.S.add(h)}}flora(){let t=this.rnd,e=this.o,i=e.mood,n=i==="snow",s=this.terr,o=this.sea,a=i==="waste",l=n?"pineS":"pine",c=n?"winter":o==="\uBD04"?"spring":o==="\uAC00\uC744"?"autumn":o==="\uACA8\uC6B8"?"winter":"green",h=[],f=this.wx.k==="rain"?.8:.98;this.cellTrees={};let u=(E,y,T,B)=>!e.siege&&E>-3.6&&E<16&&y>-2.6&&y<10||h.push([E,this.h(E,y)-.02,y,B?l:c,t()*3|0,T*(B?.185:.172),f*(.86+t()*.24),t()<.5]);for(let E in e.cells)if(e.cells[E]==="f"){let[y,T]=_e(...E.split(",").map(Number));if(e.siege)for(let B=0;B<3;B++){let C=B*2.1+t();u(y+Math.cos(C)*.27,T+Math.sin(C)*.25,.52+t()*.18,t()<.35)}else for(let B=0;B<5;B++){let C=Math.PI*(1.02+B*.24)+(t()-.5)*.12;u(y+Math.cos(C)*.46,T+Math.sin(C)*.44,.62+t()*.24,t()<.4)}}let d=a?60:i==="forest"?620:i==="hill"||s==="mount"?430:360;for(let E=0,y=0;E<d&&y<6e3;y++){let T=oi+(t()-.5)*42,B=Ye+(t()-.66)*32;Math.hypot(Math.max(-3.4-T,0,T-12.4),Math.max(-1-B,0,B-7.3))<.1||B>8.6&&t()<.75||e.siege&&T>7.4&&T<9.8||e.siege&&T>9.8&&T<21&&t()<.72||T>-5.4&&T<5.4&&B>-7.4&&B<0&&t()<.88||T<-.8&&T>-4.8&&B>-.8&&B<7.4||this.wetAt(T,B)>.1||hi(T*.33+3,B*.33)<.45&&t()<.86||(u(T,B,.62+t()*.38,t()<(i==="hill"||s==="mount"?.75:.3)),E++)}let p={el:this.el,uRt:this.env.uR,uTime:this.env.uTime,uFog:this.env.uFog,uFr:this.env.uFr,uPos:this.uPos},g=this.wx.k!=="clear"&&this.wx.k!=="wind",A=n?[.98,1.02,1.08]:g?[.8,.86,.86]:[1.04,.98,.84];this.S.add(En(h,{...p,uTint:{value:new O(...A)},map:Hi("art/n_trees.webp"),sun:this.sd,sway:.012*(this.wx.k==="wind"?3:1)}));let m=[],S=[],_=a?160:n?700:3e3;for(let E=0;E<_*7&&S.length<_;E++){let y=oi+(t()-.45)*27,T=Ye+(t()-.55)*19;hi(y*.55+20,T*.55,4)<.52-this.P.g*.22+t()*.16||Math.abs(T-Ye-Math.sin(y*.42)*.55)<.5&&t()<.8||e.siege&&y>7.6&&y<8.95||this.deck(y,T)!=null||this.wetAt(y,T)>.12||S.push([y,this.h(y,T)-.012,T,"grass",t()<.85?t()<.5?0:1:2,.06+t()*.08,.42+t()*.3,t()<.5])}if(s==="river"||s==="marsh"||s==="harbor"||s==="moat")for(let E=0;E<900;E++){let y,T;if(s==="moat"){if(T=-16+t()*27,y=5.98+t()*.3-t()*t()*.5,Math.abs(T-oe)<1)continue}else if(s==="river"){if(T=-9+t()*20,y=this.riverX(T)+(t()<.5?-1:1)*(.84+t()*.2),this.fordK(T)>.3)continue}else{let C=this.pools[t()*this.pools.length|0];if(!C||E>420)break;let R=t()*6.3;y=C[0]+Math.cos(R)*(.5+t()*.14),T=C[1]+Math.sin(R)*(.5+t()*.14)}let B=t()<.45;S.push([y,Math.max(-.12,this.h(y,T))-.02,T,"grass",B?3:t()<.5?0:1,(B?.15:.1)+t()*.12,.42+t()*.34,t()<.5])}if(s==="moat"||s==="river")for(let E=0;E<46;E++){let y=-15+t()*26;if(Math.abs(y-oe)<1.3||this.fordK(y)>.1)continue;let T=(s==="moat"?5.62:this.riverX(y)-1.15)-t()*.35;y>-.4&&y<6.6&&t()<.7||m.push([T,this.h(T,y)-.03,y,"green",t()*3|0,(.24+t()*.22)*.1152,f*(.8+t()*.2),t()<.5])}if(e.siege&&!a)for(let E=0;E<260;E++){let y=-6+t()*17;Math.abs(y-oe)<Wn+.3||S.push([Pe-Ne/2-.06-t()*.08,s==="moat"?-.14:0,y,"grass",t()*3|0,.12+t()*.16,.44+t()*.25,t()<.5])}let w=n?[1.5,1.35,1.9]:o==="\uAC00\uC744"?[1.5,1.06,.75]:o==="\uACA8\uC6B8"?[1.45,1.2,1.05]:a?[1.5,1.2,.8]:[.74,.74,.5];this.S.add(En(S,{...p,map:Hi("art/n_grassclump.webp"),uTint:{value:new O(...w).multiplyScalar(f*.92)},sway:.09})),m.length&&this.S.add(En(m,{...p,uTint:{value:new O(...A)},map:Hi("art/n_trees.webp"),sun:this.sd,sway:.02}));let b=E=>{let y=new Ni(1,2),T=y.attributes.position;for(let C=0;C<T.count;C++){let R=T.getX(C),D=T.getY(C),L=T.getZ(C),U=.72+.5*Ke(R*1.5+E,L*1.5+D*1.7)+.12*Ke(R*5+E,L*5+D*4);T.setXYZ(C,R*U,D*U*.72,L*U)}y.computeVertexNormals();let B=y.attributes.uv;for(let C=0;C<B.count;C++)B.setXY(C,T.getX(C)*.5+T.getZ(C)*.3,T.getY(C)*.6+T.getZ(C)*.3);return y},x=[b(3),b(9),b(17)];this.rocks=x;let v=this.K,M=(E,y,T,B)=>v.add("rock",x[t()*3|0],F(E,this.h(E,y)+T*.12,y,0,t()*6,0,T,T*(B||1),T*(.8+t()*.4)));for(let E=0;E<110;E++){let y=oi+(t()-.5)*26,T=Ye+(t()-.6)*18,B=y>-.6&&y<12&&T>-.6&&T<6.6;this.deck(y,T)!=null||this.wetAt(y,T)>.1||e.siege&&y>5.5&&y<9.4&&s==="moat"||e.siege&&y>7.4&&y<9||M(y,T,B?.02+t()*.03:.03+t()*t()*.24)}if(s==="river")for(let E of this.fords)for(let y=0;y<13;y++)M(4.7+y*.125+(t()-.5)*.12,E+(t()-.5)*.6,.05+t()*.05,.7);if(s==="mount")for(let E=0;E<120;E++){let y=4.6+t()*3,T=-1.6+t()*9.6,B=Math.min(...[_e(6,1),_e(6,6)].map(C=>Math.hypot(y-C[0],T-C[1])));B<.68||T>1.75&&T<4.4||B>1.25&&T>-.3&&T<6.5||M(y,T,.09+t()*.16,1.1+t()*.8)}}props(){let t=this.K,e=this.rnd,i=this.o,n=(m,S)=>this.h(m,S),o="#"+new q(i.color(i.aO??1)).clone().lerp(new q("#5a4636"),.25).getHexString(),a="#"+new q(i.color(i.dO)).lerp(new q("#5a4636"),.3).getHexString();this.camp=[],this.cf=[];let l=(m,S,_,w)=>{let b=n(m,S),x=F(m,b,S,0,e()*.8-.4,0,_,_,_),v=16,M=(E,y,T,B,C)=>{let R=[],D=[],L=[];for(let z=0;z<v*2;z++){let k=z/(v*2)*6.2832,V=(z+1)/(v*2)*6.2832,et=X=>1+(X%2?.035:-.015),ot=(X,dt,bt)=>[Math.cos(X)*at(E,y,bt)*et(dt),B+T*(bt-(C?Math.sin(bt*Math.PI)*.1:0)),Math.sin(X)*at(E,y,bt)*et(dt)],Nt=4;for(let X=0;X<Nt;X++){let dt=ot(k,z,X/Nt),bt=ot(V,z+1,X/Nt),Pt=ot(V,z+1,(X+1)/Nt),ut=ot(k,z,(X+1)/Nt);for(let ye of[dt,Pt,bt,dt,ut,Pt])R.push(...ye);let Lt=z%2?.95:.8;for(let ye=0;ye<6;ye++)L.push(Lt,Lt,Lt)}}let U=new ce;return U.setAttribute("position",new It(R,3)),U.setAttribute("color",new It(L,3)),U.computeVertexNormals(),U};t.add("cloth",M(.4,.4,.22,0),x,"#c8b893"),t.add("cloth",M(.47,.03,.4,.2,1),x,"#dccfae"),t.add("cloth",M(.475,.455,.045,.185),x,w),t.add("cloth",M(.415,.405,.05,0),x,w),t.add("wood",qt(.012,.015,.8),ft(x,F(0,.4,0))),t.add("cloth",new Be(.18,.21),ft(x,F(0,.105,.412)),"#2a211a");for(let E=0;E<8;E++){let y=E*.785+.3;t.add("wood",qt(.003,.003,.42,4),ft(x,F(Math.cos(y)*.53,.12,Math.sin(y)*.53,Math.sin(y)*-.9,0,Math.cos(y)*.9)),"#d8cbb0")}},c=(m,S,_)=>{let w=F(m,n(m,S),S,0,_,0,.72,.72,.72);t.add("wood",pt(.5,.02,.02),ft(w,F(0,.22,0)));for(let b of[-1,1])t.add("wood",qt(.013,.016,.3),ft(w,F(b*.23,.13,0)));for(let b=0;b<6;b++)t.add("wood",qt(.006,.007,.62,5),ft(w,F(-.2+b*.08,.3,.03,-.14,0,(e()-.5)*.08)),"#a5825c"),t.add("clay",new Ci(.013,.06,5),ft(w,F(-.2+b*.08,.62,-.015,-.14)),"#b9bdbb")},h=(m,S,_)=>t.add("wood",pt(.13*_,.12*_,.13*_),F(m,n(m,S)+.055*_,S,0,e()*2),"#b8906a"),f=(m,S)=>t.add("wood",qt(.05,.045,.13,12),F(m,n(m,S)+.06,S),"#8a674a"),u=(m,S,_,w)=>{let b=Math.ceil(Math.hypot(_-m,w-S)/.16),x=-Math.atan2(w-S,_-m);for(let v=0;v<=b;v++){let M=at(m,_,v/b),E=at(S,w,v/b);t.add("wood",qt(.013,.017,.3+e()*.05,6),F(M,n(M,E)+.12,E,(e()-.5)*.1,0,(e()-.5)*.1),"#9a785a")}for(let v of[.1,.21])t.add("wood",pt(Math.hypot(_-m,w-S),.018,.018),F((m+_)/2,n((m+_)/2,(S+w)/2)+v,(S+w)/2,0,x),"#8d6c50")},d=(m,S,_)=>{let w=F(m,n(m,S)+.13,S,0,_);t.add("wood",qt(.02,.02,.8,7),ft(w,F(0,0,0,0,0,Math.PI/2)),"#8a6a4e");for(let b=0;b<7;b++)for(let x of[-1,1])t.add("wood",qt(.004,.011,.42,6),ft(w,F(-.33+b*.11,0,0,x*.8)),"#a07c5a")},p=(m,S,_)=>{let w=F(m,n(m,S),S,0,_);for(let b of[-1,1]){t.add("wood",pt(.72,.04,.04),ft(w,F(0,.08,b*.115))),t.add("wood",pt(.04,.46,.04),ft(w,F(.12,.28,b*.115,0,0,.42))),t.add("wood",pt(.04,.46,.04),ft(w,F(-.06,.28,b*.115,0,0,-.42)));for(let x of[-.28,.28])t.add("wood",qt(.09,.09,.03,14),ft(w,F(x,.08,b*.21,Math.PI/2)))}t.add("wood",qt(.018,.018,.42,8),ft(w,F(.03,.47,0,Math.PI/2))),t.add("wood",pt(.95,.03,.03),ft(w,F(-.16,.4,0,0,0,.42)),"#a5815f"),t.add("rock",this.rocks[1],ft(w,F(.27,.5,0,0,0,0,.09,.09,.09)))},g=i.siege;if([[-3.6,.2,.72],[-4.5,1.2,.75],[-3.7,3,.72],[-4.6,3.9,.78],[-3.5,5.7,.75],[-4.4,6.4,.72],[-5.3,2.4,.7],[-5.6,.2,.7],[-5.5,5.1,.72],[-6.4,3.6,.72],[-5.2,-2,.7],[-6.2,-3.2,.7],[-5,-4.4,.68],[-6.6,-.9,.7]].forEach(([m,S,_])=>{g&&this.wetAt(m,S)<.1&&l(m,S,_,o)}),g&&(this.cf.push([-2.9,2],[-3,4.6]),c(-2.5,2.7,1.3),c(-2.6,5.4,1.4)),g)for(let m=0;m<22;m++)(e()<.6?h:f)(-2.6-e()*2.6,-1+e()*7,.55+e()*.4);g&&this.engines(t),this.flags=[[-2.7,1.2],[-2.8,4]],!g&&this.terr==="plain"&&(((S,_,w,b)=>{for(let x=0;x<b/.11;x++)for(let v=0;v<w/.5;v++){let M=S+(v+.5)*.5-w/2,E=_+x*.11-b/2;t.add("cloth",pt(.48,.05,.05),F(M,n(M,E)+.02,E),this.sea==="\uAC00\uC744"?"#b8923c":this.sea==="\uACA8\uC6B8"?"#8d846c":"#5f7038")}})(3.6,-2.9,2.6,1.1),Ho(t,1.2,n(1.2,-3.3),-3.3,.3,.95,"thatch",e),Ho(t,5.7,n(5.7,-3.5),-3.5,-.25,.7,"thatch",e));for(let[m,S]of this.cf){let _=n(m,S);for(let w=0;w<5;w++)t.add("wood",qt(.014,.018,.2,6),F(m+Math.cos(w*1.25)*.05,_+.05,S+Math.sin(w*1.25)*.05,Math.sin(w*1.25)*.9,0,-Math.cos(w*1.25)*.9),"#4a3626");for(let w=0;w<8;w++)t.add("rock",this.rocks[0],F(m+Math.cos(w*.785)*.13,_+.02,S+Math.sin(w*.785)*.13,0,w,0,.035,.03,.035));this.camp.push([m,S])}this.terr==="harbor"&&this.dock(),g&&this.spots(t,h,f,d),g||(this.K.build(this.mats,this.S),this.flagsUp(),this.crowdField())}spots(t,e,i,n){let s=this.terr,o=(a,l)=>this.h(a,l);if(s==="river"){Ho(t,7.15,o(7.15,-.35),-.35,.1,.62,"thatch",()=>.9),Ho(t,7.2,o(7.2,-1.25),-1.25,-.1,.62,"tile",()=>.9);for(let a=0;a<9;a++)(a%2?e:i)(6.75+a%3*.115,.18+(a/3|0)*.13,.8)}if(s==="desert")for(let[a,l]of[[5,1],[6,6]]){let[c,h]=_e(a,l),f=h-.44,u=o(c,f),d=14;for(let p=0;p<3;p++)for(let g=0;g<d;g++){let A=(g+p*.5)/d*6.283;t.add("stone",pt(.105,.07,.08,.9,.9),F(c+Math.cos(A)*.23,u+.03+p*.07,f+Math.sin(A)*.23,0,-A+Math.PI/2))}t.add("clay",qt(.19,.19,.02,16),F(c,u+.12,f),"#1c2c30");for(let p of[-1,1])t.add("wood",qt(.018,.02,.52,6),F(c+p*.24,u+.26,f));t.add("wood",qt(.02,.02,.56,8),F(c,u+.46,f,0,0,Math.PI/2)),t.add("wood",qt(.045,.036,.08,10),F(c+.06,u+.3,f))}if(s==="plain")for(let[a,l]of[[7,1],[7,4],[7,6]]){let[c,h]=_e(a,l);n(c-.52,h-.34,1.2),n(c-.52,h+.34,1.9)}}engines(t){let e=(s,o)=>this.h(s,o),i="wood",n=(s,o,a,l)=>{let c=F(s,e(s,o),o,0,a,0,l,l,l),h=2.3;for(let f of[-1,1])for(let u of[-1,1])t.add(i,qt(.035,.045,h,6),ft(c,F(f*.34,h/2+.12,u*.34,u*.055*-1,0,f*.055)),"#a07a58");for(let f=0;f<4;f++){let u=.24+f*.56,d=.8-f*.075;t.add(i,pt(d+.06,.05,d+.06),ft(c,F(0,u,0)),"#9a7554");for(let p of[-1,1])t.add(i,pt(.04,.4,d-.04),ft(c,F(p*(d/2-.02),u+.24,0)),"#7e5d42"),t.add(i,pt(d-.04,.4,.04),ft(c,F(0,u+.24,p*(d/2-.02))),"#74553c"),t.add(i,pt(d*1.12,.035,.02),ft(c,F(0,u+.26,p*(d/2+.02),0,0,.5*p)),"#b08a66"),t.add(i,pt(.02,.035,d*1.12),ft(c,F(p*(d/2+.02),u+.26,0,.5*p)),"#b08a66")}t.add("cloth",pt(.92,.03,.92),ft(c,F(0,h+.42,0)),"#6d5a40"),t.add(i,pt(.74,.05,.74),ft(c,F(0,h+.14,0)),"#9a7554");for(let f of[-1,1])for(let u of[-1,1])t.add(i,qt(.02,.02,.3,5),ft(c,F(f*.32,h+.28,u*.32)),"#80604a");for(let f of[-.3,0,.3])for(let u of[-1,1])t.add(i,qt(.13,.13,.06,16),ft(c,F(f,.12,u*.42,Math.PI/2)),"#6d4f38");t.add(i,pt(.5,.03,.5),ft(c,F(.52,h-.16,0,0,0,-.9)),"#8d6b4e")};n(-1.55,-1.7,.12,.8),n(1.1,-3.3,.18,.8),this.arms=[],this.treb(-.35,1.15,.05,.86),this.treb(-.45,4.65,-.05,.86),this.terr==="moat"&&(this.foeT=this.treb(12.9,2.7,Math.PI-.08,.74,1))}treb(t,e,i,n,s){let o="wood",a=this.h(t,e),l=new Re,c=new Ti;for(let m of[-1,1])c.add(o,pt(1.5,.06,.07),F(0,.1,m*.26),"#d8bd9a"),c.add(o,pt(.06,1.02,.06),F(.21,.56,m*.24,0,0,.4),"#e0c7a4"),c.add(o,pt(.06,1.02,.06),F(-.21,.56,m*.24,0,0,-.4),"#e0c7a4"),c.add(o,pt(.6,.045,.04),F(0,.45,m*.26),"#c0a484");for(let m of[-.62,0,.62])c.add(o,pt(.06,.06,.62),F(m,.1,0),"#c0a484");c.add(o,qt(.03,.03,.62,8),F(0,1,0,Math.PI/2),"#8a6a4e");for(let m=0;m<8;m++)c.add("rock",this.rocks[m%3],F(-.98+m%3*.16,.07+(m>5?.11:0),.46+(m>>1)%3*.12,0,m,0,.085,.08,.085));c.build(this.mats,l);let h=new Re;{let m=new Ti;m.add(o,qt(.07,.07,.42,14),F(0,0,0,Math.PI/2),"#a5815f"),m.add(o,qt(.026,.026,.8,10),F(0,0,0,Math.PI/2),"#8a6a4e");for(let S of[-1,1])for(let _=0;_<4;_++)m.add(o,qt(.011,.011,.34,6),F(0,0,S*.36,0,0,_*Math.PI/4),"#8a6a4e");m.build(this.mats,h),h.position.set(-.55,.22,0),l.add(h)}let f=new Re,u=new Ti;u.add(o,qt(.028,.05,1.75,8),F(-.42,0,0,0,0,Math.PI/2),"#e8d0ae"),u.add(o,pt(.3,.34,.34),F(.46,-.26,0),"#a5866a"),u.add("clay",pt(.31,.04,.35),F(.46,-.2,0),"#565858"),u.add("clay",pt(.31,.04,.35),F(.46,-.34,0),"#565858"),u.add("cloth",pt(.18,.03,.14),F(-1.28,-.05,0),"#4a3a28"),u.build(this.mats,f);let d=this.o.crew?this.boulder():new Ht(this.rocks[0],this.mats.rock.clone());this.o.crew||(d.material.vertexColors=!1),d.position.set(-1.28,.07,0),d.visible=!1,d.castShadow=!0,f.add(d),f.position.set(0,1,0),f.rotation.z=-1.15,l.add(f),l.position.set(t,a,e),l.rotation.y=i,l.scale.setScalar(n),this.S.add(l);let p=new Ht(new Ue(.011,.011,1,5),new Vi({color:"#8a6f48",roughness:1}));p.visible=!1,l.add(p);let g=new Ht(d.geometry,d.material);g.visible=!1,g.castShadow=!0,l.add(g);let A={G:l,g:f,b:d,dr:h,rp:p,cs:g,x:t,y:a,z:e,a:i,s:n,foe:s,l:0,t:null};return s||this.arms.push(A),(this.trebs=this.trebs||[]).push(A),A}setLoad(t,e){for(let i of this.trebs||[])if(!!i.foe==!!e&&i.l!==t){let n=i.g.rotation.z,s=[-1.15,-.18,.6,.66][t],o=this.now,a=t>i.l?2200:400;i.l=t;let l=i.t={};t<2&&(i.b.visible=!1),this.tweens.push(c=>{if(i.t!==l)return!1;let h=te((c-o)/a,0,1),f=Math.floor(h*6)/6,u=at(f,h,.35);return i.g.rotation.z=at(n,s,u),h<1&&Math.random()<.1&&this.puff(i.x-.4*Math.cos(i.a),i.z,1,"#a5977c",.5),h>=1&&t>=2&&(i.b.visible=!0,i.b.scale.setScalar(t>=3?.185:.125),this.puff(i.x-1*Math.cos(i.a)*i.s,i.z,4,"#a5977c",.6)),h<1}),i.pull=[o,o+a]}}loader(t,e,i,n){for(let s of this.arms||[]){let o=e*.58;if(!n){s.cy=null,s.lo=null,s.rp.visible=!1,s.cs.visible=!1;continue}s.t={},s.l=2;let a=te(t/o,0,1),l=at(a,st(0,1,a),.45),c=at(-1.15,.62,l);s.g.rotation.z=c+(a>=1?.012*Math.exp(-(t-o)*5)*Math.sin((t-o)*26):0);let h=4;s.dr.rotation.z=l*h*Math.PI+Math.PI/8;let f=Math.floor(l*h*4);s.ck!==f&&(s.ck=f,a<1&&f&&s===this.arms[0]&&zi("chain",.07)),s.lo=a<1?{c:l*h}:null;let u=-1.02*Math.cos(c),d=1-1.02*Math.sin(c),p=u+.55,g=d-.24,A=Math.hypot(p,g);s.rp.visible=!0,s.rp.scale.set(1,A,1),s.rp.position.set(-.55+p/2,.24+g/2,0),s.rp.rotation.z=Math.atan2(-p,g);let m=(t-o)/(e-o),S=(t-e)/(i-e),_=m>=1,w=_?S:m;if(s.b.visible=m>=.86,s.b.scale.setScalar(at(.125,.185,st(.84,.92,S))),w>0&&w<1){let b=-1.28*Math.cos(c)-.07*Math.sin(c),x=1-1.28*Math.sin(c)+.07*Math.cos(c),v=[-.86,.1,.6],M=[-.9,.28,.6],E=[b+.02,.28,.1],y=[b,x+.02,0],T=(C,R,D)=>C.map((L,U)=>at(L,R[U],D)),B=w<.24?T(v,M,st(.1,.24,w)):w<.7?T(M,E,st(-.04,1.04,(w-.24)/.46)):T(E,y,st(.7,.82,w));w>=.7&&w<.84&&(B[1]+=.05*Math.sin((w-.7)/.14*Math.PI)),s.cs.visible=w<.9,s.cs.position.set(...B),s.cs.scale.setScalar(_?.15:.125),s.cy={u:w,S:B,C:E,dt:_?i-e:e-o}}else s.cy=null,s.cs.visible=!1}}crewMan(t,e){let i=t.R,n=t.i,s=t[0],o=t[4],a=e*.001+t[6],l,c,h=76,f=1,u=i.cy,d=(_,w)=>(Math.floor(_*w)%w+w)%w,p=1.24*au/i.s;if(n<4){let _=n%2?1:-1,w=n<2?-1:1;l=-.55+_*.1152,c=w*.36,f=-_;let b=i.lo?i.lo.c+(w>0?.5:0):i.hc||0;i.lo&&(i.hc=0);let x=i.lo?d(b,24):0;h=i.lo?_<0?x:23-x:76+(Math.sin(a*1.1)>0?1:0),i.lo||(l+=_*.05)}else if(n<6){let _=n===4?-1:1,w=n===4?-1.24:-.58,b=n===4?.7:.86;if(u){let{u:x,S:v}=u,M=v[0]+_*.18,E=v[2]+(_>0?.07:.03),y=-.86+_*.18,T=.6+(_>0?.07:.03),B=u.C[0]+_*.18,C=u.C[2]+(_>0?.07:.03);f=-_;let R=(D,L,U,z)=>Math.hypot(U-D,z-L);if(x<.08){let D=st(0,.08,x);l=at(w,y,D),c=at(b,T,D),h=60+d(D*R(w,b,y,T)/p+.1,16)}else if(x<.24){l=M,c=E;let D=st(.1,.24,x);h=x<.1?40+Math.round(11*(1-st(.08,.1,x))):40+Math.min(11,Math.round(D*11))}else if(x<.7){l=M,c=E;let D=R(y,T,M,E)/p*1.15;h=24+d(_>0?D:1-D,16)}else if(x<.84)l=B,c=C,h=52+Math.min(7,Math.floor((x-.7)/.14*8));else{let D=st(.84,1,x),L=R(B,C,w,b)/p;l=at(B,w,D),c=at(C,b,D),f=w>B?1:-1,D>.97&&(f=-_),h=D>=.99?76:60+d(D*L+.1,16)}}else l=w,c=b,f=-_,h=76+(Math.sin(a*1.2)>0?1:0)}else l=n===6?-1.12:-.28,c=n===6?1.02:-.74,h=76+(Math.sin(a*1)>0?1:0);i.foe&&(f=-f);let g=Math.cos(i.a),A=Math.sin(i.a),m=i.x+(l*g+c*A)*i.s,S=i.z+(-l*A+c*g)*i.s;s.add(m,this.ground0(m,S)+.028,S,h,f,o,.97,0,1,0)}ladPos(t,e,i){if(this.lads)return this.ladMan(t,e,i);let n=t.tt,s=t.tf,o=this.ladZ,a=this.now;e.li==null&&(t.men.filter(C=>C.alive).sort((C,R)=>R.b-C.b||C.a-R.a).forEach((C,R)=>C.li=R),e.li==null&&(e.li=0));let l=e.li%4,c=Math.floor(e.li/4),h=s?4:2.9,f=(s?1.7+c*.92:.35+c*.6)+e.d*.16,u=o+Yd[l];ln=0,e.ov=null;let d=(C,R)=>(Math.floor(C*R)%R+R)%R,p=7.335,g=1.24*au;if(n<f){let C=i(Math.min(7,this.ladX||7),o),R=st(f-.75,f-.05,n),D=C[0],L=C[2],U=Math.min(.3,Math.max(0,n-1.2)*.05);return C[0]=at(Math.min(7.12,D+(s?U:U*2)),p,R),C[2]=at(L,u,R),C[1]=this.ground0(C[0],C[2]),C[3]=1,e.ov={v:0,fr:R>0&&R<1?Math.floor(a*.0085+e.ph*4)%4:4,fl:1},C}let A=(n-f)/h,m=1.7;if(A<1){let C=m/(.956*au),R=A*C+e.ph%1,D=.012*Math.sin(R*12.566),L=.05+m*A;return e.ov={v:1,fr:d(R,24),fl:1},[p+.245*(L-.05)+.006*D,L+D*.35,u+.006*Math.sin(R*6.283),1]}let S=Math.floor(e.li/3),_=7.98+.21*(e.li%3),w=s?this.wFr(n):o-1.32,b=Math.min(o+.22,w+.12+.125*S)+.04*(e.li%3),x=n-f-h,v=.55,M=s?Math.max(11.2+c*.22,f+h+v+.55):f+h+v+.35,E=n-M;if(x<v){let C=x/v;return e.ov={v:1,fr:24+Math.min(7,Math.floor(C*8)),fl:1},[at(p+.245*m,7.93,st(0,1,C)),.05+m+(Mi-.05-m)*C+.13*Math.sin(C*Math.PI),u,1]}if(E<0){let C=x-v,R=Math.hypot(_-7.93,b-u),D=st(0,Math.max(.25,R/.62),C),L=s&&this.wf&&this.wf.n>0,U=S<3,z=a*95e-5+e.ph*1.7,k=z-Math.floor(z),V=L&&U?st(.36,.52,k)*(1-st(.66,.95,k)):0;return e.ov=D<1?{v:0,fr:Math.floor(a*.0085+e.ph*4)%4,fl:s&&L&&b<u?-1:1}:{v:1,fr:L&&U?32+d(k,16):48,fl:s&&L?-1:1,ln:L&&!U?.03*Math.sin(a*.003+e.ph):0},[at(7.93,_,D),Mi,at(u,b,D)-.075*V,1]}if(E<.5)return e.ov={v:0,fr:Math.floor(a*.0085+e.ph*4)%4,fl:1},[at(_,8.84,st(0,.5,E)),Mi,b,1];if(E<1.02){let C=(E-.5)/.52,R=this.ground0(9.28,b);return e.ov={v:1,fr:49,fl:1},[at(8.84,9.28,C),at(Mi,R,C*C)+.14*Math.sin(C*Math.PI),b,1]}let y=i(),T=st(1.02,1.02+Math.max(.5,Math.hypot(y[0]-9.28,y[2]-b)/.75),E);if(T>=1&&n>16.5)return y;let B=[at(9.28,y[0],T),0,at(b,y[2],T),y[3]];return B[1]=this.ground0(B[0],B[2]),e.ov={v:0,fr:T<1?Math.floor(a*.0085+e.ph*4)%4:4,fl:1},B}wFr(t){return this.ladZ-.1-1.22*st(6.3,9.7,t)}wallFight(t){let e=this.wf||(this.wf={n:0,L:this.wm.filter(s=>s[3]>this.ladZ-1.75&&s[3]<this.ladZ+.45&&!s[9]).sort((s,o)=>o[3]-s[3])});e.T=t;let i=Math.max(1,e.L.length);e.L.forEach((s,o)=>{s.w=6.5+o/i*3.2});let n=0;for(let s of e.L)s[9]||(s.rk=n++);if(e.n=n,t>6&&n&&Math.random()<.14){let s=this.wFr(t)-.02;for(let o=0;o<4;o++)this.emit({x:8+Math.random()*.5,y:Mi+.42,z:s,vx:(Math.random()-.5)*1.2,vy:.5+Math.random()*.8,vz:(Math.random()-.5)*1.2,g:3.2,c:new q("#ffd89a"),s:.02,gs:-.01,a:1,t0:this.now,T:300})}}wallMan(t,e){let i=this.wf.T,n=this.crV,s=st(3.4,5.6,i),o=8+.24*(t.rk%2)+.06,a=Math.max(this.ladZ-1.9,this.wFr(i)-.13-.13*Math.floor(t.rk/2));t.lz=t.lz==null?t[3]:t.lz+(a-t.lz)*.1;let l=at(t[1],o,s),c=at(t[3],t.lz,s);if(i>=t.w){t[9]=1,this.dead.push({key:"v"+this.o.dO,x:l,y:Mi,z:c,t0:this.now,dir:1,flip:1,size:uc,foot:uc*.0917,fr:50});return}let h=e*9e-4+t[6]*1.7,f=h-Math.floor(h),u=s>.8&&t.rk<4,d=u?st(.36,.52,f)*(1-st(.66,.95,f)):0;n.add(l,Mi+.02,c+.065*d,u?32+Math.floor(f*16)%16:48,1,uc,.95,0,1,u?0:.03*Math.sin(e*.003+t[6]),u?32+(Math.floor(f*16)+1)%16:48,1,u?f*16%1:0)}sling(t,e,i,n,s,o,a){let l=o?[this.foeT].filter(Boolean):this.arms||[],c=this.now;l.forEach((h,f)=>{let u=f*150,d=h.t={},p=h.g.rotation.z,g=u+330,A=1050,m=h.b.clone();m.material=h.b.material,m.visible=!1;let S=(a?.185:.125)*h.s;m.scale.setScalar(S);let _=!1,w=!1,b=new O;h.l=0,this.tweens.push(x=>{let v=x-c-u,M=te(v/430,0,1);h.t===d&&(h.g.rotation.z=v<430?at(p,-1.62,M*M*M*(M*(6*M-15)+10)):-1.15-.47*Math.exp(-(v-430)/500)*Math.cos((v-430)/170));let E=te((x-c-g)/A,0,1);if(x-c>g&&!_&&(_=!0,h.b.visible=!1,h.g.updateWorldMatrix(!0,!1),b.set(-1.28,.1,0).applyMatrix4(h.g.matrixWorld),this.S.add(m),m.visible=!0,this.puff(h.x-.9*Math.cos(h.a)*h.s,h.z,5,this.o.crew?"#6f5a3e":"#a5977c",this.o.crew?.6:1.1)),_&&!w){let y=f?Math.random()*0+.1:0;if(m.position.set(at(b.x,e+y,E),at(b.y,i,E)+7.2*E*(1-E),at(b.z,n+(f?.22:0),E)),m.rotation.set(v*.008,v*.006,0),Math.random()<.6&&this.emit({x:m.position.x,y:m.position.y,z:m.position.z,vx:0,vy:0,vz:0,g:0,c:new q("#8d8674"),s:.1,gs:.22,a:.32,t0:this.now,T:460}),E>=1){w=!0;let T=e+y,B=n+(f?.22:0);this.land(m,T,i,B,a)||this.S.remove(m),f===0&&s&&s()}}return v<2600})}),l.length||s&&s()}crH(t,e){let i=0;for(let n of this.pit){let s=Math.hypot(t-n.x,e-n.z);s<n.r*1.9&&(i+=this.crK(n,t,e,s))}return i}crK(t,e,i,n){let s=Math.atan2(i-t.z,e-t.x),o=n/(t.r*(1+.1*Math.sin(s*3+t.s)+.07*Math.sin(s*5+t.s*2.3)+.04*Math.sin(s*11+t.s))),a=-t.d*(1-st(.12,.98,o)),l=t.d*.42*Math.exp(-Math.pow((o-1.1)/.2,2))*(1+.35*Math.sin(s*7+t.s*1.7));return a+l}land(t,e,i,n,s){if(!this.o.crew)return this.land0(t,e,i,n,s);let o=this.h16(e,n),a=this.deck(e,n),l=i>o+.45||e>Pe-Ne/2-.15&&e<Pe+Ne/2+.15;this.mute=1;let c=this.land0(t,e,i,n,s);return this.mute=0,l?this.vWall(i,n,s):a!=null?(this.vEarth(e,a,n,!1),this.vWood(e,a+.1,n,30,[0,0],1)):this.wetAt(e,n)>.3?this.vWater(e,n,s):this.vEarth(e,o,n,s),c}land0(t,e,i,n,s){let o=this.h16(e,n),a=this.deck(e,n);if(i>o+.45||this.o.siege&&e>Pe-Ne/2-.15&&e<Pe+Ne/2+.15)return this.boom(e,i,n,s?44:24),this.cloud(Math.min(e,Pe-Ne/2),i,n,s?40:30,{k:s?1.25:1,w:.3,h:.6,d:.6,sp:1.35,T:1400,up:.45}),this.cloud(Pe-.25,Mi+.05,n,s?26:18,{k:s?1.2:.95,w:.5,h:.25,d:.6,sp:.35,T:2300,up:.8,t:160}),!1;if(a!=null)return this.boom(e,i,n,s?44:24),this.splinter(e,a+.05,n,24),!1;if(this.wetAt(e,n)>.3){this.stop(70),this.shake(6*.016,300),zi("splash");for(let u=0;u<110;u++){let d=Math.random()*6.283,p=Math.random(),g=u%3,A=new q(["#c2d0cd","#93a9a6","#dbe5e2"][g]);this.emit({x:e+Math.cos(d)*.12,y:-.05,z:n+Math.sin(d)*.12,vx:Math.cos(d)*(.2+p*.9),vy:1.6+Math.random()*(g?2.2:3.2),vz:Math.sin(d)*(.2+p*.9),g:5.4,c:A,s:g?.12+Math.random()*.12:.03,gs:g?.32:.01,a:g?.36:.8,t0:this.now+Math.random()*50,T:750+Math.random()*450})}return!1}if((this.pit||[]).some(u=>Math.hypot(u.x-e,u.z-n)<u.r*.8))return this.boom(e,o+.05,n,s?52:30),this.burst(e,n,10,this.M.dirt,.9),t.position.set(e+.05,this.h(e,n)+t.scale.y*.4,n+.04),t.rotation.set(.4,1.9,.8),!0;let l={x:e,z:n,r:s?.4:.29,d:s?.17:.12,s:Math.random()*6.28};(this.pit=this.pit||[]).push(l),this.crDig(l),this.boom(e,o+.05,n,s?52:30);let c=new q(this.M.dirt).multiplyScalar(.62),h=new q(this.M.dirt).multiplyScalar(.9);for(let u=0;u<(s?90:55);u++){let d=Math.random()*6.283,p=.25+Math.random()*1.25;this.emit({x:e+Math.cos(d)*l.r*.5,y:o+.05,z:n+Math.sin(d)*l.r*.5,vx:Math.cos(d)*p,vy:1.5+Math.random()*(s?3.4:2.4),vz:Math.sin(d)*p,g:6.4,c:u%3?c:h,s:.035+Math.random()*.065,gs:0,a:1,t0:this.now,T:800+Math.random()*600})}this.burst(e,n,s?26:16,"#"+h.getHexString(),s?1.25:.95),t.position.set(e+.03,o-l.d*.72+t.scale.y*.42,n-.02),t.rotation.set(1.1,l.s,.6),t.castShadow=!0;let f=t.material;for(let u=0;u<(s?15:9);u++){let d=new Ht(t.geometry,f),p=Math.random()*6.283,g=l.r*(1+Math.random()*1.5),A=e+Math.cos(p)*g,m=n+Math.sin(p)*g;if(this.wetAt(A,m)>.2)continue;let S=t.scale.y*(.12+Math.random()*.24);d.scale.set(S,S*.8,S*1.1),d.position.set(A,this.h(A,m)+S*.3,m),d.rotation.set(p,p*2,p*3),d.castShadow=!0,this.S.add(d)}return this.rehex(),!0}crDig(t){let e=this.terM,i=t.r*2.6;if(e&&this.pl){let p=e.geometry.attributes.position;for(let g=0;g<p.count;g++){let A=Math.hypot(p.getX(g)-t.x,p.getZ(g)-t.z);A<t.r*1.75&&p.setY(g,p.getY(g)-(t.d*1.35+.05)*(1-st(t.r*1.15,t.r*1.75,A)))}p.needsUpdate=!0}let n=56,s=new Float32Array((n+1)*(n+1)*3),o=[];for(let p=0;p<=n;p++)for(let g=0;g<=n;g++){let A=t.x+(g/n*2-1)*i,m=t.z+(p/n*2-1)*i,S=(p*(n+1)+g)*3;if(s[S]=A,s[S+1]=this.h(A,m)+.012,s[S+2]=m,g<n&&p<n){let _=p*(n+1)+g;o.push(_,_+n+1,_+1,_+1,_+n+1,_+n+2)}}let a=new ce;a.setAttribute("position",new ge(s,3)),a.setIndex(o),a.computeVertexNormals();let l=this.env.uSh.value,c=new O(-l.x,.95,-l.z).normalize(),h=this.gp?this.gp.uniforms.uW.value:new O(1,1,1),f=this.pm0&&this.pm0.uniforms,u=new ne({transparent:!0,depthWrite:!0,uniforms:{C:{value:new me(t.x,t.z,t.r,t.s)},L:{value:c},W:{value:h},D:{value:new q(this.M.dirt)},map:{value:this.plT||null},VP:{value:f?f.VP.value:new jt},wet:{value:this.wx.k==="rain"?.78:1},sn:{value:this.hlS?1:0}},vertexShader:"varying vec3 p; varying vec3 nn; void main(){ p=position; nn=normal; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:`uniform vec4 C; uniform vec3 L; uniform vec3 W; uniform vec3 D; uniform sampler2D map; uniform mat4 VP; uniform float wet; uniform float sn; varying vec3 p; varying vec3 nn; ${Wi}
   void main(){ vec2 e=p.xz-C.xy; float r=length(e)/C.z, a=atan(e.y,e.x); float w=1.+.10*sin(a*3.+C.w)+.07*sin(a*5.+C.w*2.3)+.04*sin(a*11.+C.w); float q=r/w;
    float f1=n(p.xz*22.), f2=n(p.xz*58.+4.), f3=n(p.xz*9.+7.); vec3 N=normalize(nn+vec3(n(p.xz*30.+1.)-.5,0.,n(p.xz*30.+9.)-.5)*.75+vec3(n(p.xz*80.+3.)-.5,0.,n(p.xz*80.+5.)-.5)*.5);
    float li=max(dot(N,L),0.); vec4 v=VP*vec4(p,1.); vec3 base=texture2D(map,clamp(v.xy/v.w*.5+.5,vec2(.002),vec2(.998))).rgb; vec3 soil=mix(D*vec3(.62,.54,.46),D*vec3(.92,.84,.74),f1*.6+f2*.4)*wet; float in_=1.-smoothstep(.55,1.02,q); soil*=mix(1.,.62,in_); vec3 y=soil*(.34+1.25*li); y*=mix(1.,.72,1.-smoothstep(0.,.55,q));
    float ray=smoothstep(.42,.80,n(vec2(a*4.2+C.w*3.,r*.7))+.30*(f1-.5)); float al=1.-smoothstep(1.18,1.42,q+(f3-.5)*.5+(f1-.5)*.35); float ej=ray*(1.-smoothstep(1.2,2.45,r))*.72+smoothstep(.70,.80,f2+f1*.12)*(1.-smoothstep(1.3,2.4,r))*.75; al=max(al,clamp(ej,0.,.85)); if(al<.03) discard;
    float out_=smoothstep(1.0,1.5,q); y=mix(y,mix(y,base*.8,.25),out_); y=min(y,.94); vec3 A=2.51-2.43*y,B=.03-.59*y,E=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*E,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),al); }`}),d=new Ht(a,u);d.frustumCulled=!1,d.renderOrder=.6,this.S.add(d),(this.pitM=this.pitM||[]).push(d)}boom(t,e,i,n=26){if(this.o.crew){let s=this.now;this.tweens.push(o=>o-s<55?!0:(this.stop(n>30?110:80),!1))}else this.stop(n>30?110:80);this.shake((n>30?9:6)*.016,350),zi("stone",n>30?1:.7),this.dustRing(t,i,null,14);for(let s in this.units){let o=this.units[s],a=Math.hypot(o.x-t,o.z-i);if(!o.gone&&a<.7){let l=[(o.x-t)/(a||1)||1,(o.z-i)/(a||1)||0];this.hitAt(o,l,.25,420),o.hd=[l[0],l[1],.35],setTimeout(()=>{o.hd=null},900)}}for(let s=0;s<n;s++)this.emit({x:t+(Math.random()-.5)*.4,y:e+Math.random()*.2,z:i+(Math.random()-.5)*.4,vx:(Math.random()-.6)*2.6,vy:.8+Math.random()*2.6,vz:(Math.random()-.5)*2.4,g:6,c:new q(Math.random()<.5?"#6f695c":"#4d4840"),s:.04+Math.random()*.07,gs:0,a:1,t0:this.now,T:700+Math.random()*600});this.puff(t,i,14,"#877c66",1.7)}bridge(){let t=this.br=new Re,e=new Ti,i=Ie(8),n=2.02,s=1.72;t.position.set(7.6,.02,oe);for(let a=0;a<19;a++)e.add("wood",pt(n/19-.008,.07,s+(i()-.5)*.03),F(-n*(a+.5)/19,0,(i()-.5)*.02),["#e0c7a4","#cdb18e","#b89d7e","#d6bc98"][a*7%4]);for(let a of[-.72,-.25,.25,.72])e.add("wood",pt(n,.09,.09),F(-n/2,-.07,a),"#6b4e38");for(let a of[.12,.7,1.32,1.92])e.add("clay",pt(.07,.085,s+.05),F(-a,.004,0),"#5a5c5c");for(let a of[-1,1]){e.add("wood",pt(n,.1,.07),F(-n/2,.07,a*(s/2-.02)),"#b0957a");for(let l=0;l<9;l++)e.add("wood",qt(.022,.024,.17,6),F(-.12-l*.225,.1,a*(s/2-.02)),"#5f4632");e.add("clay",new es(.07,.018,6,14),F(-1.55,.13,a*(s/2-.02)),"#4c4f50")}e.build(this.mats,t),this.S.add(t);let o=new es(.036,.0125,5,8);o.scale(1.45,1,1),this.ch=new _i(o,new Vi({color:"#5d6162",roughness:.45,metalness:.6}),88),this.ch.castShadow=!0,this.ch.frustumCulled=!1,this.S.add(this.ch),this.setBr(0)}setBr(t){this.brK=t;let e=(1-t)*1.5;this.br.rotation.z=-e;let i=new jt,n=new O(1,0,0),s=new $e,o=new $e,a=new O,l=new O(1,1,1),c=0;for(let h of[-1,1]){let f=oe+h*.84,u=new O(7.64,1.88,f),d=new O(7.6-Math.cos(e)*1.55+Math.sin(e)*-.13,.02+Math.sin(e)*1.55+Math.cos(e)*.13,f),p=this.cut?1:0,g=44,A=u.distanceTo(d),m=Math.min(g,Math.max(4,Math.round(A/.078)));for(let S=0;S<m;S++){let _=b=>{let x=u.clone().lerp(d,b);return x.y-=Math.sin(b*Math.PI)*(.05+.1*t),x},w=_((S+.5)/m);a.copy(_((S+1)/m)).sub(_(S/m)).normalize(),s.setFromUnitVectors(n,a),o.setFromAxisAngle(n,S%2?0:Math.PI/2),s.multiply(o),i.compose(w,s,l),this.ch.setMatrixAt(c++,i)}}this.ch.count=c,this.ch.instanceMatrix.needsUpdate=!0}dropBr(t){if(!this.br||this.brK>.98)return t&&t();let e=this.now,i=!1,n=!1;this.punch(6.5,oe,1.13,450,1250,700),this.tweens.push(s=>{let o=s-e;if(!n){n=!0,zi("chain"),this.shake(2.4*.016,160);for(let l of[oe-.84,oe+.84])for(let c=0;c<4;c++)this.emit({x:7.55,y:1.75+Math.random()*.2,z:l,vx:-1.2*Math.random(),vy:Math.random()*1.4,vz:(Math.random()-.5)*1.6,g:6,c:new q("#ffd890"),s:.05,gs:0,a:1,t0:this.now,T:320})}let a;if(o<350)a=.05*st(0,350,o)+Math.sin(o*.07)*.006;else if(o<1100){let l=(o-350)/750;a=.05+.95*Math.pow(l,2.7)}else{let l=o-1100;if(a=1-.026*Math.exp(-l/130)*Math.abs(Math.sin(l*.0135)),!i){i=!0,a=1,this.stop(90),this.shake(9.5*.016,500),zi("bridge"),this.dustRing(5.65,oe,[-1,0],26);for(let c=0;c<12;c++)this.puff(5.5+Math.random()*.2,oe+(Math.random()-.5)*1.8,1,"#8a7a5a",1.5);for(let c=0;c<150;c++){let h=Math.random()<.5?-1:1,f=c%3,u=new q(["#c2d0cd","#93a9a6","#dbe5e2"][c%3]);f?this.emit({x:5.95+Math.random()*1.7,y:-.05,z:oe+h*(.86+Math.random()*.14),vx:(Math.random()-.5)*.4,vy:1.1+Math.random()*1.9,vz:h*(.25+Math.random()*.9),g:5.2,c:u,s:.09+Math.random()*.1,gs:.3,a:.34,t0:this.now+Math.random()*60,T:620+Math.random()*380}):this.emit({x:5.95+Math.random()*1.7,y:-.02,z:oe+h*(.84+Math.random()*.1),vx:(Math.random()-.5)*.8,vy:1.6+Math.random()*2.2,vz:h*(.5+Math.random()*1.3),g:6,c:u,s:.022+Math.random()*.03,gs:.01,a:.8,t0:this.now,T:700+Math.random()*350})}this.burst(5.55,oe,24,this.M.dirt,1.15);for(let c in this.units){let h=this.units[c];!h.gone&&Math.hypot(h.x-5.4,h.z-oe)<1.6&&this.hitAt(h,[-1,0],.1,200)}this.rehex()}if(l>620)return this.setBr(1),t&&t(),!1}return this.setBr(Math.min(1,a)),!0})}raiseBr(t){if(!this.br||this.brK<.02)return t&&t();let e=this.now;this.tweens.push(i=>{let n=te((i-e)/1500,0,1);return this.setBr(1-st(0,1,n)),n>=1&&(this.rehex(),t&&t()),n<1})}rehex(){let t=this.hm;t&&(this.S.remove(t),t.geometry.dispose(),t.material.dispose(),this.hexes(),this._pm&&this.paint(this._pm))}paint(t){this._pm=t,super.paint(t)}hxY(t,e){return this.deck(t,e)??this.h(t,e)}chunks(){if(this.ck)return this.ck;let t=this.wb.z,e=Ie(33),i=[],n=3,s=8,o=6;for(let f=0;f<n;f++)for(let u=0;u<s;u++)for(let d=0;d<o;d++){let p=Ne/n,g=(Mi+.26)/s,A=.88/o,m=u%2*.5*A;i.push({p:[Pe-Ne/2+(f+.5)*p,(u+.5)*g,t-.44+(d+.5)*A+(m-A*.25)*.6],s:[p*(.94+e()*.05),g*.95,A*(.93+e()*.05)],v:[0,0,0],r:[0,0,0],w:[0,0,0],i:f,j:u,k:d,on:!1,rest:!1,dl:0})}let a=pt(1,1,1,1,1);{let f=a.attributes.uv;for(let u=0;u<f.count;u++)f.setXY(u,f.getX(u)*.28,f.getY(u)*.2)}let l=this.mats.stone.clone();l.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 { float l=dot(diffuseColor.rgb,vec3(.33,.45,.22)); diffuseColor.rgb=mix(vec3(l)*vec3(1.16,1.0,.78),diffuseColor.rgb,.30)*.62; }`)},l.customProgramCacheKey=()=>"chunk",l.vertexColors=!1,l.bumpScale=1.2,l.color.set("#ffffff");let c=this.pl?this.ckPl(i):new _i(a,l,i.length);c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c.visible=!1,this.S.add(c);let h=new q;return i.forEach((f,u)=>c.setColorAt(u,h.setScalar(.62+e()*.5))),this.ck={L:i,M:c},this.ckDraw(),this.ck}ckPl(t){let e=new Gt(1,1,1,3,3,3),i=t.length,n=new Float32Array(i*3),s=new Float32Array(i*3);t.forEach((c,h)=>{n.set(c.p,h*3),s.set(c.s,h*3)}),e.setAttribute("iP",new ti(n,3)),e.setAttribute("iS",new ti(s,3));let o=this.pm0.uniforms,a=this.env.uSh.value,l=new ne({uniforms:{map:o.map,VP:o.VP,W:o.W,st:{value:this.krT||this.mats.stone.map},L:{value:new O(-a.x,.95,-a.z).normalize()}},vertexShader:`attribute vec3 iP; attribute vec3 iS; uniform mat4 VP; varying vec4 q; varying vec3 vP; varying vec3 vO; varying float mv;
   float h3(vec3 p){ return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55); }
   void main(){ vec3 r=iP+position*iS; q=VP*vec4(r,1.); vec3 c=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; mv=smoothstep(.02,.22,length(c-iP)); vec3 p=position; float e=step(.49,abs(p.x))+step(.49,abs(p.y))+step(.49,abs(p.z)); p*=mix(1.,(e>2.5?${this.krT?".58":".66"}:e>1.5?${this.krT?".80":".84"}:1.02)+.30*(h3(floor(p*3.1+.5)+iP*7.)-.5),mv); vO=p*iS+iP; vec4 w=instanceMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D map; uniform sampler2D st; uniform vec3 W; uniform vec3 L; varying vec4 q; varying vec3 vP; varying vec3 vO; varying float mv; void main(){ vec3 y=texture2D(map,clamp(q.xy/q.w*.5+.5,vec2(.002),vec2(.998))).rgb; if(mv>.001){ vec3 N=normalize(cross(dFdx(vP),dFdy(vP))); float li=max(dot(N,L),0.); vec2 t=vO.xy*.9+vO.zz*vec2(.8,.3); vec3 s=texture2D(st,t).rgb; float l=dot(s,vec3(.33,.45,.22)); vec3 b0=texture2D(map,clamp(q.xy/q.w*.5+.5,vec2(.002),vec2(.998)),4.5).rgb; vec3 k=mix(vec3(.20,.145,.085),b0,.55)*(.40+1.5*l)*(.42+1.1*li); ${this.krT?"k=texture2D(st,vO.xy*.55+vO.zz*vec2(.5,.3)).rgb*(.55+.75*li);":""} y=mix(y,k,mv); } y=min(y,.95); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),1.); }`});return new _i(e,l,i)}ckDraw(){let{L:t,M:e}=this.ck,i=new jt,n=new $e,s=new ui,o=new O,a=new O;t.forEach((l,c)=>{s.set(...l.r),n.setFromEuler(s),o.set(...l.p),a.set(...l.s),l.hide&&a.setScalar(0),i.compose(o,n,a),e.setMatrixAt(c,i)}),e.instanceMatrix.needsUpdate=!0}ckRun(t,e){let{L:i}=this.ck,n=this.now,s=n,o=this.ckT={};this.tweens.push(a=>{let l=Math.min(.04,(a-s)/1e3);s=a;let c=a-n;for(let h of i){if(!h.on||h.rest||c<h.dl)continue;h.go||(h.go=1),h.v[1]-=9.5*l;for(let d=0;d<3;d++)h.p[d]+=h.v[d]*l,h.r[d]+=h.w[d]*l;let f=h.p[0],u=this.wallDown?f>5.7&&f<9.2?Math.max(this.rubY(f)-.1,-.1):this.h(f,h.p[2]):-.13;if(h.p[1]<u+h.s[1]*.4){if(!this.wallDown||f<6){if(!h.sp){h.sp=1;for(let d=0;d<5;d++)this.emit({x:f,y:-.05,z:h.p[2],vx:(Math.random()-.5)*.8,vy:.8+Math.random()*1.4,vz:(Math.random()-.5)*.8,g:5,c:new q("#c9d6d4"),s:.05+Math.random()*.05,gs:0,a:.8,t0:this.now,T:560})}h.p[1]<-.55&&(h.rest=!0,h.hide=!0);continue}h.p[1]=u+h.s[1]*.4,Math.abs(h.v[1])<.7?h.rest=!0:(h.v[1]*=-.22,h.v[0]*=.5,h.v[2]*=.5,h.w=h.w.map(d=>d*.4),Math.random()<.4&&this.puff(f,h.p[2],1,"#a59b86",.9))}}return this.ckDraw(),c>=t?(e&&e(),!1):!0})}crack(){if(!this.wb)return;let t=this.chunks(),e=this.wb.z;if(this.wallDown=!1,t.M.visible=!0,!this.crk){let o=Ds(256,384,(l,c,h)=>{let f=Ie(12);l.clearRect(0,0,c,h);let u=(d,p,g,A,m)=>{let S=d,_=p;for(let w=0;w<A;w++){let b=S+Math.cos(g)*13,x=_+Math.sin(g)*13;l.strokeStyle=`rgba(24,18,12,${.72-.45*w/A})`,l.lineWidth=m*(1-w/A*.7),l.lineCap="round",l.beginPath(),l.moveTo(S,_),l.lineTo(b,x),l.stroke(),S=b,_=x,g+=(f()-.5)*1.1,f()<.2&&m>3&&u(S,_,g+(f()<.5?-1:1)*.9,A*.45|0,m*.6)}};for(let d=0;d<11;d++)u(c*.5+(f()-.5)*70,h*.42+(f()-.5)*130,d*.698+f()*.7,11+f()*13|0,1.6+f()*3)}),a=new Ht(new Be(1,1.62),new fi({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));a.rotation.y=-Math.PI/2,a.position.set(Pe-Ne/2-.02,.98,e),a.renderOrder=2,this.S.add(a),this.crk=a}let i=0;for(let o of t.L)o.hide=!0,o.i===0&&o.j>=4&&o.j<=7&&Math.abs(o.k-2.5)<2&&i<9&&(o.j*5+o.k*3)%3===0&&(i++,o.hide=!1,o.on=!0,o.p[0]-=.18,o.v=[-1.2-Math.random()*1.4,.6+Math.random()*1.3,(Math.random()-.5)*1.4],o.w=[Math.random()*8-4,Math.random()*8-4,Math.random()*8-4],o.s=o.s.map(a=>a*.72));this.puff(Pe-.7,e,16,"#877c66",1.4);let n=this.now,s=this.wb.g;this.tweens.push(o=>{let a=(o-n)/600;return s.position.z=a<1?Math.sin(a*46)*.02*(1-a):0,a<1}),this.ckRun(1700)}cloud(t,e,i,n,s={}){if(this.o.crew){if(this.mute)return;let l=s.k||1,c=s.sp||1;for(let h=0,f=Math.max(1,Math.round(n*.62));h<f;h++){let u=Math.random()*6.283,d=Math.random(),p=new q((s.col||["#8b7d66"])[0]).lerp(new q((s.col||[0,"#c0b298"])[1]),Math.random());this.vPuff(t+(Math.random()-.5)*(s.w||.4)-.12,e+(Math.random()-.5)*(s.h||.4),i+(Math.random()-.5)*(s.d||.5),{gy:0,t:s.t?Math.random()*s.t:0,v:[(-.6-d*1.6)*c+Math.cos(u)*.5,(.2+Math.random()*.9)*c,Math.sin(u)*1.2*c],dr:2.4,s0:(.12+Math.random()*.1)*l,s1:(.36+Math.random()*.28)*l,T:(s.T||1500)*(.8+Math.random()*.7)/1e3,c:[p.r*.62,p.g*.6,p.b*.57],a:(s.a||.86)*.6,up:(s.up||0)*.45+.02,er:.9})}return}let o=s.k||1,a=s.sp||1;for(let l=0;l<n;l++){let c=Math.random()*6.283,h=Math.random(),f=.4+Math.random()*.34,u=new q((s.col||["#6e604a"])[0]).lerp(new q((s.col||[0,"#a3937a"])[1]),f);this.emit({x:t+(Math.random()-.5)*(s.w||.4)-.12,y:e+(Math.random()-.5)*(s.h||.4),z:i+(Math.random()-.5)*(s.d||.5),vx:(-.35-h*.75)*a+Math.cos(c)*.25,vy:(.12+Math.random()*.55)*a+(s.up||0)*(.55+Math.random()*.75),vz:Math.sin(c)*.62*a,g:-.05,c:u,s:(.34+Math.random()*.3)*o,gs:(.55+Math.random()*.55)*o,a:s.a||.86,t0:this.now+(s.t?Math.random()*s.t:0),T:(s.T||1500)*(.7+Math.random()*.6)})}}breach(t){if(!this.wb)return t&&t();let e=this.wb.z,i=Pe-Ne/2,n=this.now;zi("wall"),this.shake(10.5*.016,1100),this.punch(7.6,e,1.07,200,1700,700),this.cloud(i,.95,e,46,{k:1.05,w:.35,h:1.5,d:.9,sp:.8,T:1500,up:.35}),this.cloud(Pe-.1,Mi+.1,e,44,{k:1.45,w:.8,h:.3,d:.95,sp:.35,T:3e3,up:.95,t:420});let s=!1;this.tweens.push(o=>{let a=o-n;return!s&&a>300&&(s=!0,this.o.crew&&this.vFall(e),this.breach2(t)),a<1250&&Math.random()<.75&&this.cloud(i+.1+Math.random()*.5,.3+Math.random()*1.2,e,2,{k:1.15,w:.6,h:.8,d:.95,sp:.55,T:1900,up:.5}),a<1500&&Math.random()<.6&&this.cloud(Pe-.1,1.5,e,2,{k:1.5,w:.9,h:.6,d:1,sp:.3,T:2900,up:.85}),a<1500})}breach2(t){let e=this.wb.z;this.ck&&this.S.remove(this.ck.M),this.ck=null;let i=this.chunks();this.wb.g.visible=!1,this.uBk&&(this.uBk.value=1),this.crk&&(this.crk.visible=!1),this.wallDown=!0,i.M.visible=!0;for(let s of i.L){s.on=!0;let o=s.j/8;s.dl=60+Math.abs(s.j-4)*70+s.i*90+Math.random()*120,s.v=[-(1+Math.random()*1.5)*(.35+o)-(s.i===0?.7:0),(s.j<5?.1:.5)*Math.random(),(Math.random()-.5)*.9],s.w=[Math.random()*6-3,Math.random()*4-2,Math.random()*7-1]}this.wbR.visible=!0,this.wbR.position.y=-.95;let n=this.now;this.tweens.push(s=>{let o=te((s-n-350)/1100,0,1);return this.wbR.position.y=-.95*(1-st(0,1,o)),s-n<1500&&Math.random()<.55&&this.puff(Pe-.9+Math.random()*1.2-o*.8,e+(Math.random()-.5)*1.1,2,Math.random()<.5?"#8f836b":"#6f6653",2.3),o<1});for(let[s,o]of[[0,.9],[260,1.4],[620,.5]])setTimeout(()=>!this.dis&&this.dustRing(Pe-.6,e,[-1,0],10),s);this.ckRun(2100,()=>{this.rub=[Pe,e],this.rehex(),t&&t()})}pontoon(t,e){let i=new Re,n=new Ti,s=Ie(4);for(let a=0;a<5;a++){let l=new On(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2);n.add("wood",l,F(6.05+a*.4,.05,t,0,0,0,.15,.15,.52),"#6b4e38")}for(let a=0;a<21;a++)n.add("wood",pt(.098,.035,.62+(s()-.5)*.05),F(5.78+a*.103,.045,t+(s()-.5)*.02),["#b48c68","#9a7656"][a%2]);n.build(this.mats,i),this.S.add(i);let o=this.o.crew?this.now-900:this.now;this.pontOff&&this.pontOff(),this.tweens.push(a=>{let l=te((a-o)/800,0,1);return i.position.x=-1.9*(1-st(0,1,l)),l>=1&&(this.pont=[6.8,t],this.rehex(),e&&e()),l<1})}ladders(t){if(this.o.crew)return this.lad3(t);if(this.lad)return;this.lad=1,this.ladZ=t;let e=new Ti,i=new Re;for(let s of Yd){for(let l of[-.052,.052])e.add("wood",qt(.012,.014,2.08,6),F(7.6,.98,t+s+l,0,0,-.24),"#b48c68");for(let l=0;l<17;l++){let c=(l+.5)/17-.5;e.add("wood",qt(.008,.008,.11,5),F(7.6+Math.sin(.24)*c*2.08,.98+Math.cos(.24)*c*2.08,t+s,Math.PI/2),"#8d6b4e")}}e.build(this.mats,i);let n=new Re;n.position.x=7.36,i.position.x=-7.36,n.add(i),this.ladG=n,this.S.add(n)}dock(){let t=this.K,e=_e(5,6)[1],i=this.rnd;for(let s=0;s<32;s++)t.add("wood",pt(.1,.035,.88),F(4.42+s*.108,.07,e,0,(i()-.5)*.03),s%3?"#a88663":"#8d6e54");for(let s=0;s<8;s++)for(let o of[-.42,.42])t.add("wood",qt(.03,.035,.62,8),F(4.5+s*.46,-.1,e+o),"#6b5240");let n=(s,o,a,l)=>{let c=F(s,-.08,o,0,a,0,l,l,l),h=[],f=10,u=(p,g)=>{let A=p/f*2-1,m=.24*(1-Math.pow(Math.abs(A),2.6)*.85),S=.2+.2*A*A*(A>0?1.1:.8),_=[[0,-.1],[.62,-.02],[1,S]][g];return[A*.95,_[1],m*_[0]]};for(let p of[1,-1])for(let g=0;g<f;g++)for(let A=0;A<2;A++){let m=x=>[x[0],x[1],x[2]*p],S=m(u(g,A)),_=m(u(g+1,A)),w=m(u(g+1,A+1)),b=m(u(g,A+1));for(let x of[S,_,w,S,w,b])h.push(...x)}let d=new ce;d.setAttribute("position",new It(h,3)),d.computeVertexNormals(),t.add("cloth",d,c,"#5e4330"),t.add("wood",pt(1.5,.02,.36),ft(c,F(0,.12,0)),"#a98560"),t.add("wood",qt(.018,.024,1.15,8),ft(c,F(.05,.66,0)),"#7c5f45"),t.add("cloth",pt(.018,.72,.7),ft(c,F(.09,.72,0)),"#cdbb94");for(let p=0;p<5;p++)t.add("wood",qt(.008,.008,.74,5),ft(c,F(.105,.42+p*.15,0,Math.PI/2)),"#6b5240");t.add("wood",pt(.34,.16,.26),ft(c,F(-.55,.2,0)),"#8a5a42"),t.add("thatch",pt(.42,.05,.34),ft(c,F(-.55,.3,0)))};n(3.4,6.9,.25,1.2),n(6.6,6.85,-.12,1.1),n(1.2,8.6,.5,1.3)}castle(){let t=this.K,e=Ie(5),i=this.terr,n=this.o,s=this.S,o=Pe,a=Mi,l=.92,c="stone",h=this.KR=!!n.kr||/_kr/.test(n.plate||"");this.men0=[];let f=i==="harbor"?_e(8,6)[1]:null,u=i==="moat"?_e(8,6)[1]:null,d=this.arch,p=(x,v,M,E)=>{let y=M-v,T=(v+M)/2;if(x.add(c,pt(Ne,a+.75,y,l,l),F(o,a/2-.375,T)),x.add(c,pt(Ne+.14,.3,y,l,l),F(o,-.05,T)),x.add(c,pt(.09,.14,y,l,l),F(o-Ne/2+.045,a+.07,T)),x.add(c,pt(.07,.08,y,l,l),F(o+Ne/2-.035,a+.04,T)),h){let B=Math.max(1,Math.round(y/.4));for(let C=0;C<B;C++){let R=v+y*(C+.5)/B;x.add(c,pt(.18,.17,.25,l,l),F(o-Ne/2+.09,a+.22,R)),x.add(c,pt(.13,.1,.25,l,l),F(o+Ne/2-.065,a+.1,R))}}else{let B=Math.max(1,Math.round(y/.21));for(let C=0;C<B;C++)x.add(c,pt(.1,.11,.125,l,l),F(o-Ne/2+.05,a+.195,v+y*(C+.5)/B))}if(!E)for(let B=v+.2;B<M-.1;B+=.17)this.men0.push([o-.22+(e()-.5)*.06,a,B+(e()-.5)*.05])},g=x=>{let v=a+.24,M=Ne+.42,E=1;if(h){let T=o-.14;t.add(c,qt(.7,.86,v+.6,40),F(T,v/2-.3,x)),t.add(c,qt(.75,.75,.1,40),F(T,v-.03,x));let B=F(T+.06,v+.02,x);for(let L of[-1,1])for(let U of[-1,1])t.add("wood",qt(.04,.052,.42,12),ft(B,F(L*.35,.21,U*.37)),"#a23f31");fs(t,B,.52,.4,.56,"hs","hs");for(let L of[-1,1])t.add("wood",pt(.8,.06,.05),ft(B,F(0,.41,L*.37)),"#3f6b54"),t.add("wood",pt(.05,.06,.8),ft(B,F(L*.35,.41,0)),"#3f6b54");let C=.46,R=.36,D=.34;Kn(t,ft(B,F(0,C,0)),1.14,1.24,R,{ridge:D,lift:.1,p:.075,rows:5});for(let L of[-1,1])tp(t,B,L*D,C+R+.02,L,.42);return}t.add(c,pt(M,v+.75,E,l,l),F(o-.06,v/2-.375,x)),t.add(c,pt(M+.14,.34,E+.14,l,l),F(o-.06,-.04,x));let y=F(o,v,x);if(d.gate===3){t.add(c,pt(.86,.62,.8,l,l),ft(y,F(0,.31,0)));for(let T=0;T<4;T++)for(let B of[-1,1])t.add(c,pt(.12,.12,.12,l,l),ft(y,F(-.36+T*.24,.68,B*.34))),t.add(c,pt(.12,.12,.12,l,l),ft(y,F(B*.37,.68,-.34+T*.227)));return}if(d.gate===4){for(let T=0;T<5;T++)for(let B of[-1,1])t.add(c,pt(.12,.12,.13,l,l),ft(y,F(-.56+T*.28,.06,B*.43)));t.add("wood",qt(.03,.035,.9,8),ft(y,F(.2,.45,0)),"#7a5a40"),t.add("clay",qt(.1,.07,.12,10),ft(y,F(.2,.92,0)),"#4c4f50");return}for(let T of[-1,1])for(let B of[-1,1])t.add("wood",qt(.026,.028,.4,8),ft(y,F(T*.36,.2,B*.36)),"#8d3f34");fs(t,y,.54,.4,.54,"hs","hs");for(let T of[-1,1])t.add("wood",pt(.76,.03,.025),ft(y,F(0,.13,T*.36)),"#7a3a30"),t.add("wood",pt(.025,.03,.76),ft(y,F(T*.36,.13,0)),"#7a3a30");Kn(t,ft(y,F(0,.44,0)),1.02,1.02,.34,{ridge:.12,lift:.1,p:.075,rows:5})},A=d.B,m=oe-1.05,S=oe+1.05,_=[[-22,-22]];for(let x of A)_.push([x-.5,x+.5]);_.push([m,S],[15,15]),_.sort((x,v)=>x[0]-v[0]);for(let x of A)g(x);for(let x=0;x<_.length-1;x++){let v=_[x][1],M=_[x+1][0],E=u??f;if(E!=null&&v<E&&M>E)if(p(t,v,E-.44),M-(E+.44)>.05&&p(t,E+.44,M),u!=null){let T=new Re,B=new Ti;p(B,E-.44,E+.44,1),B.build(this.mats,T),s.add(T),this.wb={g:T,z:E};let C=new Re,R=new Ti,D=Ie(21);if(h){let L=this.krT=new en().load("art/plate/moat_kr_stone.webp");L.wrapS=L.wrapT=$s,L.colorSpace=ke,L.anisotropy=4,this.mats.krk=new Vi({map:L,vertexColors:!0,roughness:.96,metalness:0});let U=["#ffffff","#e9e2d4","#d8d2c4","#f4ecdc","#cfcab8"];for(let z=0;z<330;z++){let k=5.75+D()*3.3,V=E+(D()+D()-1)*.64,et=D()<.22,ot=et?.15+D()*.09:.06+D()*.09;R.add("krk",this.rocks[z%3],F(k,this.rubY(k)-.12-Math.abs(V-E)*.25+D()*.05,V,D()*3,D()*3,D()*3,ot*1.1,ot*.95,ot),U[z%5])}}for(let L=0;L<(h?0:210);L++){let U=5.75+D()*3.3,z=E+(D()+D()-1)*.62,k=.07+D()*.13;R.add(D()<.55?"rock":c,D()<.55?this.rocks[L%3]:pt(1.5,1,1.3,.3,.3),F(U,this.rubY(U)-.1-Math.abs(z-E)*.25+D()*.05,z,D()*3,D()*3,D()*3,k,k*.85,k))}for(let L=0;L<(h?0:60);L++){let U=5.8+D()*3.1;R.add(c,pt(1.6,1,1.3,.3,.3),F(U,this.rubY(U)-.055,E+(D()-.5)*.8,D()*.3,D()*3,D()*.3,.17,.1,.15))}R.build(this.mats,C),C.visible=!1,s.add(C),this.wbR=C}else t.add(c,pt(Ne,a-.7,.88,l,l),F(o,(a+.7)/2,E)),t.add("gate",new Be(.8,.74),F(o-.12,.35,E,0,-Math.PI/2)),t.add(c,pt(.09,.14,.88,l,l),F(o-Ne/2+.045,a+.07,E));else p(t,v,M)}{let x=new ys,v=1.05;x.moveTo(-v,-.6),x.lineTo(v,-.6),x.lineTo(v,cc),x.lineTo(-v,cc),x.closePath();let M=new _s;M.moveTo(-Wn,-.5),M.lineTo(-Wn,.52),M.absarc(0,.52,Wn,Math.PI,0,!0),M.lineTo(Wn,-.5),M.closePath(),x.holes.push(M);let E=Ne+.36,y=new fr(x,{depth:E,bevelEnabled:!1,curveSegments:18}),T=y.attributes.uv;for(let L=0;L<T.count;L++)T.setXY(L,T.getX(L)*l,T.getY(L)*l);t.add(c,y,F(o-E/2,0,oe,0,Math.PI/2));let B=o-E/2;for(let L=0;L<13;L++){let U=Math.PI*(L+.5)/13;t.add(c,pt(.07,.15,.155,1.1,1.1),new jt().multiplyMatrices(F(B-.015,.52+Math.sin(U)*(Wn+.06),oe+Math.cos(U)*(Wn+.06)),F(0,0,0,Math.PI/2-U)),"#e6e2d8")}t.add(c,pt(.1,.1,2.1,l,l),F(B,cc-.12,oe));for(let L of[-1,1])t.add("clay",pt(.12,.12,.1),F(B-.03,1.88,oe+L*.84),"#3f4243");let C=cc,R=F(o,C,oe),D=d.gate;if(h){t.add(c,pt(E+.06,.08,2.16,l,l),ft(R,F(0,0,0))),fs(t,ft(R,F(.06,.04,0)),.66,.56,1.62,"hs","pav");for(let k of[-1,1])for(let V=0;V<4;V++){let et=-.92+V*.6133;t.add("wood",qt(.055,.072,.6,14),ft(R,F(k*.54,.34,et)),"#a23f31"),t.add(c,qt(.095,.1,.05,14),ft(R,F(k*.54,.065,et)))}for(let k of[-1,1])t.add("wood",pt(.07,.1,2.02),ft(R,F(k*.54,.62,0)),"#3f6b54"),t.add("wood",pt(.05,.04,2.04),ft(R,F(k*.54,.54,0)),"#a23f31");for(let k of[-1,1])t.add("wood",pt(1.12,.1,.07),ft(R,F(0,.62,k*.92)),"#3f6b54");let L=.7,U=.66,z=.8;Kn(t,ft(R,F(0,L,0)),1.72,2.66,U,{ridge:z,lift:.17,rows:9}),t.add("tile",pt(.12,.12,z*2+.1),ft(R,F(0,L+U+.04,0)),"#d8dad6");for(let k of[-1,1])tp(t,R,k*(z+.02),L+U+.03,k,.92)}else if(D===3){for(let L of[-1,1]){t.add(c,pt(1.2,1,.62,l,l),ft(R,F(0,.5,L*.74)));for(let U=0;U<4;U++)for(let z of[-1,1])t.add(c,pt(.14,.14,.12,l,l),ft(R,F(-.48+U*.32,1.06,L*.74+z*.25)))}t.add(c,pt(1.1,.34,.9,l,l),ft(R,F(0,.17,0)));for(let L=0;L<4;L++)t.add(c,pt(.12,.13,.13,l,l),ft(R,F(-.48,.4,-.33+L*.22)))}else if(D===0){for(let L=0;L<9;L++)t.add(c,pt(.12,.15,.15,l,l),ft(R,F(-.6,.075,-.94+L*.235)));t.add("wood",pt(.9,.05,1.5),ft(R,F(.05,.03,0)),"#8a6a54");for(let L of[-1,1])for(let U=0;U<4;U++)t.add("wood",qt(.035,.04,.62,8),ft(R,F(.05+L*.38,.31,-.66+U*.44)),"#7c5b42");for(let L of[-1,1])t.add("wood",pt(.05,.24,1.4),ft(R,F(.05+L*.4,.16,0)),"#9a7656");Kn(t,ft(R,F(.05,.62,0)),1.16,1.86,.42,{ridge:.62,lift:.09})}else if(D===1){t.add("wood",pt(E-.04,.05,2.06),ft(R,F(0,.02,0)),"#8a6a54"),fs(t,ft(R,F(.05,.04,0)),.7,.5,1.56,"hs","pav");for(let L of[-1,1])for(let U=0;U<6;U++)t.add("wood",qt(.028,.03,.54,9),ft(R,F(L*.56,.3,-.93+U*.372)),"#a8453a");Kn(t,ft(R,F(0,.58,0)),1.52,2.34,.52,{ridge:.78,lift:.16,rows:8})}else if(D===4){t.add("wood",pt(E-.04,.05,2.06),ft(R,F(0,.02,0)),"#8a6a54");for(let[L,U,z,k]of[[.74,1.62,.04,.36],[.58,1.26,.6,.28],[.42,.9,1.08,.26]]){fs(t,ft(R,F(.02,z,0)),L,k,U,"hs","pav");for(let V of[-1,1])for(let et=0;et<5;et++)t.add("wood",qt(.02,.022,k,8),ft(R,F(.02+V*(L/2+.06),z+k/2,-U/2+et*U/4)),"#a8453a");Kn(t,ft(R,F(.02,z+k+.02,0)),L+.52,U+.52,z>1?.36:.18,{ridge:(U+.52)*.3,rows:z>1?7:4,lift:.12})}}else{t.add("wood",pt(E-.04,.05,2.06),ft(R,F(0,.02,0)),"#8a6a54"),fs(t,ft(R,F(.12,.04,0)),.62,.44,1.5,"hs","pav");for(let L of[-1,1])for(let U=0;U<6;U++)t.add("wood",qt(.026,.028,.46,9),ft(R,F(L*.56,.26,-.93+U*.372)),"#a8453a");for(let L of[-1,1])t.add("wood",pt(.025,.1,1.9),ft(R,F(L*.57,.12,0)),"#8d3f34");t.add("wood",qt(.11,.11,.72,14),ft(R,F(-.4,.19,0,Math.PI/2)),"#a5815f");for(let L of[-.25,-.1,.1,.25])t.add("clay",qt(.125,.125,.05,14),ft(R,F(-.4,.19,L,Math.PI/2)),"#4c4f50");Kn(t,ft(R,F(0,.49,0)),1.52,2.34,.2,{ridge:.8,rows:4,lift:.13}),fs(t,ft(R,F(0,.58,0)),.56,.34,1.28,"hs","pav");for(let L of[-1,1])for(let U=0;U<5;U++)t.add("wood",qt(.02,.022,.34,8),ft(R,F(L*.36,.75,-.68+U*.34)),"#a8453a");Kn(t,ft(R,F(0,.93,0)),1.14,1.86,.4,{ridge:.56,lift:.14})}}for(let x=0;x<9;x++)t.add(c,pt(.13,(a-hc)*(1-x/9),.4,l,l),F(o+Ne/2+.06+x*.125,hc+(a-hc)*(1-x/9)/2-.02,-.35));let w=0,b=this.houses=[];for(let x=0;x<900&&w<64;x++){let v=10+e()*13,M=-17+e()*26,E=.6+e()*.26;v<12.3&&M>-.6&&M<6.7||i==="harbor"&&M>5||b.some(T=>Math.hypot(T[0]-v,T[1]-M)<.8*(E+T[2]))||(b.push([v,M,E]),Ho(t,v,this.h(v,M),M,(e()-.5)*.4+(e()<.3?1.57:0),E,i==="desert"?"flat":e()<(i==="plain"?.55:.3)?"thatch":"tile",e),w++)}for(let x=0;x<14;x++){let v=12.4+e()*8,M=-6+e()*14;for(let E=0;E<5;E++)t.add("wood",qt(.008,.01,.17,5),F(v+E*.09,this.h(v,M)+.07,M,(e()-.5)*.12),"#8d6c50");t.add("wood",pt(.42,.012,.012),F(v+.18,this.h(v,M)+.11,M),"#8d6c50")}i==="moat"&&this.bridge(),t.build(this.mats,s),this.doors=[-1,1].map(x=>{let v=new Re,M=Wn,E=this.mats.gate.clone();E.vertexColors=!1;let y=new Gt(.07,1.2,M);{let B=y.attributes.uv;for(let C=0;C<B.count;C++)B.setX(C,B.getX(C)*.5+(x<0?0:.5))}let T=new Ht(y,E);return T.position.set(0,.6,-x*M/2),T.castShadow=T.receiveShadow=!0,v.add(T),v.position.set(o-.18,0,oe+x*M),v.s=x,s.add(v),v});for(let x of[-10.4,-6.4,-2.9,.55,5.75,9.2])this.flags.push([o+.3,x,a,1]);this.flagsUp(),this.crowd(),this.fs14=b.filter(x=>x[0]>10.4&&x[0]<18&&x[1]>-5.5&&x[1]<8).sort((x,v)=>Math.hypot(x[0]-13,x[1]-1.5)-Math.hypot(v[0]-13,v[1]-1.5)).slice(0,12).filter((x,v)=>v%2===0||v>5).flatMap((x,v)=>{let M=this.h(x[0],x[1])+.52*x[2];return v%3===2?[[x[0]+.06,M,x[1]+.12,.8*x[2]]]:[[x[0]-.1,M+.02,x[1]+.1,.92*x[2]],[x[0]+.2,M-.1,x[1]+.24,.6*x[2]]]})}crowd(){let t=this.o.aO??1,e=this.o.dO,i=Ie(77),n=(h,f,u,d)=>{let p=this.o.crew?lu(h,jd[f],u,this.env):new Br(fc(h,f),u,this.env,d,{w:[16,10,80],v:[16,7,56]}[f]);return this.S.add(p.sh,p.body),p};this.cr=[];let s=[n(t,"spear",1300,.0746),n(t,"bow",700,.0957),n(t,"cav",200,.1486)],o=n(e,"bow",420,.0957),a=n(e,"spear",300,.0746),l=(h,f,u,d,p)=>{if(this.wetAt(h+.4,f)>.05||Math.abs(this.h(h+.4,f)-this.h(h-.4,f))+Math.abs(this.h(h,f+.4)-this.h(h,f-.4))>.3)return;let g=this.o.crew;g&&(d=u===2?4:6,p=u===2?3:4);for(let m=0;m<d;m++)for(let S=0;S<p;S++){let _=u===2,w=h+(S-(p-1)/2)*(g?_?.42:.19:_?.27:.135)+(i()-.5)*.04,b=f+(m-(d-1)/2)*(g?_?.19:.145:_?.17:.1)+(i()-.5)*.02;this.cr.push([s[u],w,this.h(w,b),b,_?.92:u===1?.6:.76,1,i()*10,i()])}let A=this.flagMesh(this.o.color(t),"",.62);A.position.set(h-.1,this.h(h,f),f-d/2*(u===2?.17:.1)-.05),this.S.add(A)},c=this.o.crew?[n(t,"w",40,.0917),n(e,"w",20,.0917)]:null;if(this.o.crew){this.crV=n(e,"v",80,.0917),this.vF={};for(let h of[t,e])this.vF["v"+h]=n(h,"v",160,.0917);for(let h of[t,e]){let f=this.vF["g"+h]=lu(h,"g",8,this.env);this.S.add(f.sh,f.body)}}for(let h of this.trebs||[])for(let f=0;f<8;f++){let u=f%2?-1:1,d=-.72-(f>>1)*.13,p=u*(.4+f%3*.05),g=Math.cos(h.a),A=Math.sin(h.a),m=h.x+(d*g+p*A)*h.s,S=h.z+(-d*A+p*g)*h.s,_=[h.foe?a:s[0],m,this.h(m,S),S,.76,h.foe?-1:1,i()*10,i()];_.R=h,_.i=f,this.o.crew&&(_[0]=h.foe?c[1]:c[0],_[4]=uc),this.cr.push(_)}this.terr,[-1.15,-2.15,-3.2,-4.3,-5.5,-6.8].forEach((f,u)=>{for(let d=0;d<5;d++){let p=-.6+d*1.28+u%2*.5;p>(this.o.crew?3.55:5)||u<4&&Math.abs(p+1.55)<.9&&Math.abs(f+1.7)<.8||Math.abs(p-1.1)<.9&&Math.abs(f+3.3)<.8||l(p,f,(d+u)%4===3?2:(d+u)%3===1?1:0,(d+u)%4===3?4:8,(d+u)%4===3?4:6)}});for(let[f,u,d]of[[-1.9,2.3,0],[-1.95,3.4,1],[-1.9,6,0]])l(f,u,d,d===2?4:8,d===2?4:6);this.wm=[];for(let[h,f,u]of this.men0){let d=[i()<.62?o:a,h,f,u,0,-1,i()*10,i()];d[4]=d[0]===o?.6:.76,this.cr.push(d),this.wm.push(d)}this.crF=[...s,o,a,...c||[],...this.crV?[this.crV]:[]]}crowdField(){let t=this.o.aO??1,e=this.o.dO,i=Ie(77),n=(c,h,f,u)=>{let d=new Br(fc(c,h),f,this.env,u);return this.S.add(d.sh,d.body),d};this.cr=[];let s=c=>[n(c,"spear",900,.0746),n(c,"bow",600,.0957),n(c,"cav",160,.1486)],o=s(t),a=s(e),l=(c,h,f,u,d,p)=>{let g=p===2,A=g?4:8,m=g?4:6;for(let _=0;_<A;_++)for(let w=0;w<m;w++){let b=u+(w-(m-1)/2)*(g?.27:.135)+(i()-.5)*.03,x=d+(_-(A-1)/2)*(g?.17:.1)+(i()-.5)*.02;this.cr.push([c[p],b,this.h(b,x),x,g?.92:p===1?.6:.76,f===1?1:-1,i()*10,i(),0,0,1])}let S=this.flagMesh(this.o.color(h),"",.62);S.position.set(u,this.h(u,d),d-A/2*(g?.17:.1)-.05),this.S.add(S)};for(let c=0;c<7;c++)for(let h=0;h<2;h++){let f=-1.6+c*1.22,u=(h+c)%4===3?2:(h+c)%3===1?1:0;l(o,t,1,-1.15-h*1.35-c%2*.3,f,u),l(a,e,-1,12.75+h*1.35+c%2*.3,f,u)}this.crF=[...o,...a]}hitAt(t,e,i,n){if(this.o.crew){this.shock(t,e,i);return}(t.kb=(t.kb||[]).filter(s=>this.now-s.t0<1500)).push({t0:this.now,dir:e,a:i,h:n||360})}emit(t){this.mute||super.emit(t)}puff(t,e,i,n,s){if(!this.o.crew)return super.puff(t,e,i,n,s);if(this.mute)return;let o=this.ground0(t,e),a=new q(n);for(let l=0,c=Math.max(1,Math.round(i*.7));l<c;l++)this.vPuff(t+(Math.random()-.5)*.4,o+.04,e+(Math.random()-.5)*.3,{v:[(Math.random()-.5)*.6,.12+Math.random()*.3,(Math.random()-.5)*.4],dr:2,s0:.05*s,s1:(.17+Math.random()*.1)*s,T:.9+Math.random()*.6,c:[a.r*.95,a.g*.95,a.b*.95],a:.38,up:.08,er:1.1})}after15(){if(this._inv&&this.fl&&(this.fl.m.uniforms.uInv.value=1,this._inv=0),this.fire&&this.fire.n&&Math.random()<.3){let t=this.fire.fire.geometry.attributes.iP.array,e=(Math.random()*this.fire.n|0)*4,i=t[e+3];for(let n=0;n<2;n++)this.emit({x:t[e]+(Math.random()-.5)*i*.7,y:t[e+1]+i*(.3+Math.random()*.9),z:t[e+2]+(Math.random()-.5)*i*.3,vx:.1+Math.random()*.25,vy:.45+Math.random()*.7,vz:(Math.random()-.5)*.2,g:-.1,c:new q(["#ffb04a","#ff7a22","#ffd98a"][Math.random()*3|0]),s:.016+Math.random()*.016,gs:-.006,a:1,t0:this.now,T:900+Math.random()*900})}if(this.ramO&&this.ramO.fade){let t=te((this.now-this.ramO.fade)/500,0,1);this.ramO.G.position.y=-t*.9,t>=1&&(this.ramO.G.visible=!1,this.ramO.fade=0)}}fall(t,e){let i=this.dead.length,n=this.manPos(t,e);ln=0,super.fall(t,e);let s=this.dead[this.dead.length-1];if(!s||!t.hd)return;let[o,a,l]=t.hd,c=e.d<(l>.2?.16:.05);e.gen&&(s.key="g"+t.s.oid),s.t0=this.now+e.d*(l>.2?240:620),s.f={x:n[0],y:n[1],z:n[2],dx:o*(c?.45+e.k*.35:.1+l*.5)+(e.d-.5)*.18,dz:a*(c?.45+e.k*.35:.1+l*.5)+(e.ph%1-.5)*.18,h:c?.26+l*.4:.02,T:c?520:300}}clash(t,e,i,n,s){let o=this.units[t.id],a=this.units[e.id];if(!o||!a)return s();let l=Math.hypot(a.x-o.x,a.z-o.z)||1,c=[(a.x-o.x)/l,(a.z-o.z)/l],h=o.cav,f=h?400:220,u=h?300:200,d=f+u,p=h?.35:n?.24:.12,g=this.now;o.mode="fight",o.lead=!0,o.fT=g+d-300,o.dir=c,a.dir=[-c[0],-c[1]],o.off=[0,0],a.off=[0,0],a.lastHit=c[0]>=0?-1:1,o.cl={t0:g,W:f,R:u,T:i,dir:c,reach:(h?.72:.5)*Math.min(1.15,l)};let A=at(o.x,a.x,.6),m=at(o.z,a.z,.6);this.punch(A,m,h||n?1.17:1.09,d,i-d-200,420),h&&zi("gallop");let S=!1,_=0,w=[d+300,d+560];this.tweens.push(b=>{let x=b-g;if(h&&x<d&&Math.random()<.6&&this.puff(o.x+c[0]*.4*x/d-c[0]*.3,o.z+(Math.random()-.5)*.5,1,this.M.dirt,.9),x>=d&&!S){S=!0,a.mode=a.s.routed?"flee":"fight",a.fT=b,a.lead=!1,this.stop(h||n?100:65),this.shake((h||n?5:2.4)*.016,h||n?280:150),zi(h?"cav":n?"heavy":"melee"),this.hitAt(a,c,p,h?520:380),a.hd=[c[0],c[1],p],this.dustRing(A,m,c,h?20:n?14:8);for(let v=0;v<(h||n?5:3);v++)this.spark(A+(Math.random()-.5)*.3,m+(Math.random()-.5)*.5);this.ink(A,m,c,h||n?14:7),s()}return S&&_<2&&x>w[_]&&i-w[_]>380&&(_++,this.hitAt(a,c,p*.45,220),this.hitAt(o,[-c[0],-c[1]],.05,160),this.shake(1.6*.016,120),zi("melee",.5),this.spark(A+(Math.random()-.5)*.4,m+(Math.random()-.5)*.5),this.puff(A,m,3,this.M.dirt,.9)),x>=i?(o.cl=null,o.mode=a.mode="idle",a.hd=null,!1):!0})}dustRing(t,e,i,n){if(this.o.crew){if(this.mute)return;let a=this.ground0(t,e);for(let l=0;l<n;l++){let c=(l+Math.random())/n*6.283,h=1.2+Math.random()*1;this.vPuff(t+Math.cos(c)*.15,a+.05,e+Math.sin(c)*.15,{v:[Math.cos(c)*h+(i?i[0]*.8:0),.15,Math.sin(c)*h+(i?i[1]*.8:0)],dr:3,s0:.08,s1:.24+Math.random()*.12,T:1+Math.random()*.6,c:this.dirtC(.9+Math.random()*.25),a:.45,up:.05,er:1.1})}return}let s=new q(this.M.dirt).lerp(new q("#8a6f52"),.5),o=this.ground0(t,e);for(let a=0;a<n;a++){let l=Math.random()*6.283,c=.5+Math.random()*.9;this.emit({x:t+(Math.random()-.5)*.35,y:o+.04+Math.random()*.1,z:e+(Math.random()-.5)*.35,vx:Math.cos(l)*c*.8+(i?i[0]*.5:0),vy:.1+Math.random()*.3,vz:Math.sin(l)*c*.55+(i?i[1]*.4:0),g:0,c:s,s:.16+Math.random()*.12,gs:.55+Math.random()*.35,a:.3,t0:this.now,T:700+Math.random()*600})}}boulder(){if(!this.bdG){let t=Ie(23),e=[];for(let o=0;o<19;o++){let a=t()*2-1,l=t()*6.283,c=Math.sqrt(1-a*a);e.push([c*Math.cos(l),a,c*Math.sin(l),.66+t()*.22])}let i=new On(1,64,46),n=i.attributes.position,s=new Float32Array(n.count*3);for(let o=0;o<n.count;o++){let a=n.getX(o),l=n.getY(o),c=n.getZ(o);o%65===64&&(a=n.getX(o-64)||a);let h=1.02;for(let _ of e){let w=a*_[0]+l*_[1]+c*_[2];if(w>.05){let b=_[3]/w;h=h<b-.05?h:b<h-.05?b:Math.min(h,b)-.012}}let f=1/Math.hypot(a,l,c);a*=f,l*=f,c*=f;let u=Ke(a*2.1+3,c*2.1+l*2.4),d=Ke(a*6+9,c*6+l*5.3),p=Ke(a*17+1,c*17+l*15),g=Math.max(0,1-Math.abs(Ke(a*3.1+20,c*3.1+l*2.7)-.5)*22),A=h*(1+.05*(u-.5)+.055*(d-.5)+.03*(p-.5)-.035*g);n.setXYZ(o,a*A*1.06,l*A*.86,c*A*.98);let m=te((-l-.05+(d-.5)*.7)*1.6,0,1)*.75,S=(.5+.34*(u-.5)+.55*(d-.5)+.5*(p-.5))*(1-.55*g)*.125;s.set([at(S*1.02,.03,m),at(S*.95,.021,m),at(S*.83,.013,m)],o*3)}i.setAttribute("color",new ge(s,3)),i.computeVertexNormals();{let o=i.attributes.normal;for(let a=0;a<=46;a++){let l=a*65,c=l+64,h=o.getX(l)+o.getX(c),f=o.getY(l)+o.getY(c),u=o.getZ(l)+o.getZ(c),d=Math.hypot(h,f,u)||1;o.setXYZ(l,h/d,f/d,u/d),o.setXYZ(c,h/d,f/d,u/d)}}this.bdG=i}return new Ht(this.bdG,new Vi({vertexColors:!0,roughness:.97,envMapIntensity:.3}))}pontK(t,e){if(!this.pB){let n=new Re,s=Ie(4),o=[];for(let a=0;a<10;a++){let l=new Ti,c=new Re;a%2===0&&l.add("wood",new On(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),F(6.05+a*.2,.05,t,0,0,0,.15,.15,.52),"#6b4e38");for(let h=0;h<2+(a===9?1:0);h++){let f=a*2+h;l.add("wood",pt(.098,.035,.62+(s()-.5)*.05),F(5.78+f*.103,.045,t+(s()-.5)*.02),["#b48c68","#9a7656"][f%2])}l.build(this.mats,c),c.visible=!1,c.t0=0,n.add(c),o.push(c)}this.pB={g:n,L:o},this.S.add(n)}let i=e>=1?10:Math.floor(e*10.2);return this.pB.L.forEach((n,s)=>{let o=s<i;if(o&&!n.visible?(n.visible=!0,n.t0=this.now,this.burst&&this.puff(5.9+s*.2,t+.3,1,"#a8bdb9",.5)):o||(n.visible=!1),o){let a=te((this.now-n.t0)/420,0,1);n.position.y=.16*(1-a)*(1-a)-(a<1,0),n.position.x=-.18*(1-a)}}),i}pontOff(){this.pB&&(this.S.remove(this.pB.g),this.pB=null)}mkRam(){if(this.ramO)return this.ramO;let t=new Re,e=new Re,i=new Ti,n=i,s="wood";{let o=this.o.crew?new Ti:n;o.add(s,qt(.085,.095,1.05,12),F(-.05,.3,0,0,0,Math.PI/2),"#d8b890");for(let a of[-.4,-.05,.28])o.add("clay",qt(.1,.1,.05,12),F(a,.3,0,0,0,Math.PI/2),"#55595a");if(o.add("clay",new Ci(.115,.2,10),F(.56,.3,0,0,0,-Math.PI/2),"#4a4e50"),o.add("clay",qt(.115,.115,.08,12),F(.44,.3,0,0,0,Math.PI/2),"#5d6162"),this.o.crew){for(let a of[-.36,.18])for(let l of[-.09,.09])o.add(s,qt(.008,.008,.34,5),F(a,.48,l*.6),"#c9b48c");o.build(this.mats,e),t.add(e)}}for(let o of[-.42,.22])for(let a of[-1,1])i.add(s,pt(.045,.66,.045),F(o,.36,a*.13,a*-.18),"#a5815f"),i.add(s,qt(.1,.1,.04,14),F(o,.1,a*.19,Math.PI/2),"#8a6a4e");i.add(s,pt(.86,.05,.05),F(-.1,.68,0),"#a5815f");for(let o of[-1,1])i.add("cloth",pt(.92,.025,.24),F(-.1,.62,o*.105,o*.62),"#7a6548");i.build(this.mats,t);{let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d"),l=Ie(9);a.fillStyle="#5b4432",a.fillRect(0,0,256,256);for(let f=0;f<70;f++)a.fillStyle=["rgba(38,26,18,.35)","rgba(122,94,66,.28)","rgba(84,60,42,.4)"][f%3],a.beginPath(),a.ellipse(l()*256,l()*256,14+l()*40,10+l()*26,l()*3,0,7),a.fill();a.strokeStyle="rgba(20,12,8,.75)",a.lineWidth=3;for(let f of[64,128,192]){a.beginPath(),a.moveTo(f+l()*8,0);for(let u=0;u<=256;u+=32)a.lineTo(f+(l()-.5)*14,u);a.stroke()}a.fillStyle="#1d1510";for(let f=0;f<9;f++)for(let u of[12,244])a.beginPath(),a.arc(14+f*28,u,4,0,7),a.fill();let c=new xn(o);c.colorSpace=ke;let h=new Vi({map:c,roughness:.62,envMapIntensity:.5});for(let f of[-1,1]){let u=new Ht(new Gt(.96,.035,.27),h);u.position.set(-.1,.635,f*.108),u.rotation.x=f*.62,u.castShadow=!0,t.add(u)}}return t.visible=!1,this.S.add(t),this.ramO={G:t,L:e,x:6.8}}ram(t,e){let i=this.units[t.id];if(!i)return e();if(Math.abs(i.x-7.25)>.9)return super.ram(t,e);let n=this.mkRam(),s=this.now,o=7.56;n.fade=0,n.G.position.set(0,0,0),n.G.visible=!0;let a=c=>{n.x=c,n.G.position.set(c,Math.max(0,this.ground0(c,oe)),oe)};a(6.75),i.rm={k:0,ln:0},i.mode="walk",this.punch(7.2,oe,1.2,560,1150,520);let l=!1;zi("creak"),this.tweens.push(c=>{let h=c-s;if(h<380)i.rm.k=st(0,380,h),a(6.75),n.G.position.y-=.5*(1-i.rm.k);else if(h<1030){let f=st(0,1,(h-380)/650);i.rm.k=1,i.rm.ln=-.16*f,a(at(6.75,6.42,f))}else if(h<1190){let f=(h-1030)/160;i.rm.ln=.3,a(at(6.42,o,f*f))}else{if(!l){l=!0,i.mode="fight",i.dir=[1,0],i.fT=c-9999,this.stop(130),this.shake(9*.016,380),zi("ram"),this.splinter(8.02,.42,oe,26),this.burst(7.55,oe,16,"#8a6f52",1);for(let u=0;u<16;u++)this.emit({x:7.72-Math.random()*.1,y:1.1+Math.random()*.9,z:oe+(Math.random()-.5)*1.7,vx:-.1-Math.random()*.2,vy:-.1,vz:0,g:3.2,c:new q("#9b907a"),s:.03+Math.random()*.03,gs:.03,a:.8,t0:this.now+Math.random()*180,T:800});e()}let f=h-1190;if(a(o-.15*(1-Math.exp(-f/70))*(1-.4*st(200,600,f))-.5*st(620,900,f)),i.rm.ln=-.2*Math.exp(-f/140),i.rm.k=1-st(560,900,f),f>900)return i.rm=null,i.mode="idle",n.fade=c,!1}return!0})}burst(t,e,i,n,s){if(this.o.crew){if(this.mute)return;let l=Math.max(this.ground0(t,e),0),c=new q(n);for(let h=0;h<i*.7;h++){let f=Math.random()*6.283,u=.5+Math.random()*1.8;this.vPuff(t+(Math.random()-.5)*.3,l+.1+Math.random()*.4,e+(Math.random()-.5)*.8,{v:[Math.cos(f)*u-.6,.4+Math.random()*1.2,Math.sin(f)*u],dr:2.8,s0:.1*s,s1:(.32+Math.random()*.22)*s,T:1.2+Math.random()*.9,c:[c.r,c.g,c.b],a:.7,up:.1})}return}let o=Math.max(this.ground0(t,e),0),a=new q(n);for(let l=0;l<i;l++){let c=Math.random()*6.283,h=.3+Math.random()*1.1;this.emit({x:t+(Math.random()-.5)*.3,y:o+.05+Math.random()*.4,z:e+(Math.random()-.5)*.9,vx:Math.cos(c)*h-.45,vy:.35+Math.random()*.85,vz:Math.sin(c)*h,g:.5,c:a,s:(.22+Math.random()*.2)*s,gs:(.8+Math.random()*.6)*s,a:.5,t0:this.now+Math.random()*50,T:900+Math.random()*700})}}splinter(t,e,i,n){if(this.o.crew){this.mute||this.vWood(Math.min(t,7.66),e,i,Math.round(n*.9),[-1,0],1);return}t=Math.min(t,7.66);for(let s=0;s<n*1.5;s++)this.emit({x:t+(Math.random()-.5)*.1,y:e+(Math.random()-.5)*.6,z:i+(Math.random()-.5)*1,vx:-.9-Math.random()*2.6,vy:.7+Math.random()*2.3,vz:(Math.random()-.5)*2.8,g:6.5,c:new q(["#8a6442","#5a3f2a","#b08a5e"][s%3]),s:.045+Math.random()*.075,gs:0,a:1,t0:this.now,T:600+Math.random()*500})}gateHit(){if(this.burn(1),!this.doors)return;let t=this.now;this.splinter(8,.6,oe,14),this.tweens.push(e=>{let i=e-t,n=i/620,s=n<1?Math.exp(-i/110)*.115*Math.cos(i*.045):0;return this.doors.forEach(o=>{o.rotation.y=-s*o.s,o.position.x=(o.x0??(o.x0=o.position.x))+(n<1?.05*Math.exp(-i/90):0)}),n<1})}arrowRain(){}kfr(t,e,i,n,s,o){let a=e._x==null?0:Math.hypot(n-e._x,s-e._z),l=Math.max(1,i-(e._t||i-16));a<.35&&(e._d=(e._d||0)+a),e._v=(e._v||0)*.86+.14*Math.min(2,a/l*1e3),e._x=n,e._z=s,e._t=i;let c=i*.001+e.ph,h=t.r||{},f=o==="c",u=h.act;if(t.mode==="walk"&&e._v>.05||e._v>.3)return 100+Math.floor((e._d/(f?.66:.31)+e.ph)*16)%16;if(t.rm&&u==="work")return 138+Math.floor(c*1.6)%2;if(t.kb&&e.d<.4&&o!=="c"&&t.kb.some(d=>i-d.t0>0&&i-d.t0<260))return 140+Math.min(3,Math.floor((i-t.kb[t.kb.length-1].t0)/75));if(t.mode==="shoot"&&o==="a"){let d=i-t.fT-e.d*220,p=d<230?10+Math.max(0,Math.min(2,(d+80)/110)):d<470?13+(d-230)/80:d<800?15:Math.min(10,(d-800)/90);return 124+Math.max(0,Math.min(15,Math.floor(p)))}if(t.mode==="fight"){if(o==="a")return 124+Math.floor(c*.55%1*16);let d=e.b>-.02||f,p=(d?1.05:2.1)+e.d*.6,g=(c+e.d*7)/p%1,A=d?.88:.45;return g<A?124+Math.min(13,Math.floor(g/A*14)):f?124:138}return t.s.defending&&(o==="s"||o==="g")?138+Math.floor(c*.8)%2:116+Math.floor(c*3.2)%8}get duelOn(){return!!this.o.crew}drawCrowd(t){if(ip=t*.001,!this.cr)return;for(let n of this.crF)n.begin();let e=t*.001,i=[];for(let n in this.units){let s=this.units[n];!s.gone&&this.o.cells[s.s.x+","+s.s.y]==="W"&&i.push(s.z)}for(let n of this.cr){let[s,o,a,l,c,h,f,u]=n;if(n[9])continue;if(n.R&&this.o.crew){this.crewMan(n,t);continue}if(n.w&&this.wf&&this.wf.T>2){this.wallMan(n,t);continue}if(n.R){let p=n.R.pull,g=p&&t<p[1],A=e*3+f;s.add(o-(g?(.03+Math.sin(t*.008+u)*.03)*h:0),a-c*s.ft,l,g?Math.floor(t*.005+u*4)%4:4,g?-h:h,c,.95,g?.1*h:Math.sin(A*.4)*.01,1,0);continue}if(h<0&&!n[10]&&(i.some(p=>Math.abs(p-l)<.52)||this.rub&&Math.abs(this.rub[1]-l)<.5))continue;let d=e+f;s.add(o+Math.sin(d*.8)*.006,a-c*s.ft,l,4,h,c*(.95+u*.1),.92+u*.12,Math.sin(d*1.3)*.012*h,1,0)}for(let n of this.crF)n.end()}flagsUp(){for(let[t,e,i,n]of this.flags||[]){let s=this.flagMesh(n?"#"+new q(this.o.color(this.o.dO)).getHexString():this.o.color(this.o.aO??1),"",n?.9:.95);s.position.set(t,i??this.h(t,e),e),this.S.add(s)}this.lights14()}lights14(){for(let[t,e]of this.camp){let i=new Mn("#ff9a4a",1.6,3.2,1.6);i.position.set(t,this.h(t,e)+.28,e),this.S.add(i),(this.fl14=this.fl14||[]).push(i)}this.comp()}comp(){let t=this.R,e=new Je(4,4,{type:We,samples:this.o.crew?0:4}),i=this.C=new ac(t,e);this.fl?this.fl.m.uniforms.uInv.value=1:this._inv=1,i.addPass(this.o.crew?new hu(this.S,this.cam):new lc(this.S,this.cam)),this.bl=new Cr(new rt(256,256),.16,.6,.92),i.addPass(this.bl);let n=this.wx.k==="clear"||this.wx.k==="wind";this.gp=new Tr({uniforms:{tDiffuse:{value:null},uR:{value:new rt(1,1)},uPl:{value:0},uW:{value:new O(...n?[1.03,1,.955]:[.97,1,1.02])}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uR; uniform vec3 uW; uniform float uPl; varying vec2 v; vec3 tm(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
   void main(){ vec3 c=texture2D(tDiffuse,v).rgb; vec2 e=1./uR; vec3 b=(texture2D(tDiffuse,v+vec2(e.x,0.)).rgb+texture2D(tDiffuse,v-vec2(e.x,0.)).rgb+texture2D(tDiffuse,v+vec2(0.,e.y)).rgb+texture2D(tDiffuse,v-vec2(0.,e.y)).rgb)*.25; c=max(c+clamp((c-b)*.55*(1.-uPl),-.12,.12),0.); c=tm(c*.92*uW); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,mix(1.10,1.,uPl)); vec2 q=v-.5; c*=1.-dot(q,q)*mix(.55,.15,uPl); gl_FragColor=vec4(c,1.); 
   #include <colorspace_fragment>
   }`}),i.addPass(this.gp)}resize(){if(super.resize(),this.d0*=this.o.siege?1.16:1.05,this.pl){let t=this.w/this.hh,e=Math.tan(17.5*Math.PI/180);this.cam.fov=2*Math.atan(t>this.pl.A?e*this.pl.A/t:e)*180/Math.PI,this.d0=this.pl.d,this.cam.updateProjectionMatrix()}if(this.C){let t=this.R.getPixelRatio();this.C.setPixelRatio(t),this.C.setSize(this.w,this.hh),this.o.crew&&this.bl.setSize(this.w*t*.45,this.hh*t*.45),this.bl.resolution.set(this.w/2,this.hh/2),this.gp.uniforms.uR.value.set(this.w*t,this.hh*t)}}draw(){this.haze(),this.drawCrowd(this.now||0),this.C&&!this.plain?this.C.render():this.R.render(this.S,this.cam)}addUnit(t){let e=t.oid+t.type,i=t.type==="cav";if(!this.flocks[e]){let u=this.flocks[e]=this.o.crew?lu(t.oid,jd[t.type],620,this.env):new Br(fc(t.oid,t.type),620,this.env,i?.1486:t.type==="bow"?.0957:.0746);this.S.add(u.sh,u.body)}this.vF&&Object.assign(this.flocks,this.vF);let n=super.addUnit(t),s=Ie(t.id.charCodeAt(0)*31+t.id.charCodeAt(1)*7+3),o=this.o.crew,a=o?i?10:24:i?16:42,l=o?i?5:6:i?5:7,c=o?i?.185:.143:i?.125:.088,h=o?i?-.4:-.192:i?-.165:-.102,f=Math.ceil(a/l);n.men.length=0;for(let u=0;u<a;u++){let d=u%l,p=Math.floor(u/l),g=Math.min(l,a-p*l);n.men.push({a:(d-(g-1)/2)*c+(o?(p%2-.5)*c*.2:0)+(s()-.5)*(o?.022:.012),b:(p-(f-1)/2)*h+(o?(d%2-.5)*h*.5:0)+(s()-.5)*(o?.03:.02),ph:s()*10,k:.96+s()*.08,d:s(),alive:!0,uid:ux++})}return o&&t.hero&&!i&&n.men[2]&&(n.men[2].gen=!0),n.size=i?.8:t.type==="bow"?.56:.71,n.foot=0,n.flag.visible=!1,n.base.material.opacity=0,n.base.visible=!1,n}manPos(t,e){if(t.s&&this.o.siege&&this.o.cells[t.s.x+","+t.s.y]==="W"&&!t.walking){let[s,o]=_e(t.s.x,t.s.y),a=Math.round(e.b*9.5),l=o<oe?-1:1;return[Pe-.26+-e.b*.55+.04,Mi,o+l*.1+e.a*.8,-1]}let i=super.manPos(t,e);i[2]+=.11;let n=this.now;if(ln=0,t.cl){let s=t.cl,o=n-s.t0-e.d*70,a=te(e.b/.3,-1,1),l;if(o<s.W){let c=st(0,s.W,o);l=-(t.cav?.17:.11)*c,ln=-.13*c}else if(o<s.W+s.R){let c=(o-s.W)/s.R;l=at(t.cav?-.17:-.11,s.reach+a*.07+(e.d-.5)*.2,c*c),ln=.1+.24*c}else{let c=1-st(s.T-420,s.T-40,o);l=(s.reach+a*.07+(e.d-.5)*.2+Math.sin(n*.015+e.ph*5)*.035)*c,ln=(.1+Math.sin(n*.015+e.ph*5)*.12)*c}i[0]+=s.dir[0]*l,i[2]+=s.dir[1]*l}if(t.kb)for(let s of t.kb){let o=te(.5-e.b/.6,0,1),a=n-s.t0-o*130;if(a<0)continue;let l=s.a*(1-Math.exp(-a/65))*(1-st(s.h,s.h+520,a))*(1.15-o*.45+(e.d-.5)*.5);i[0]+=s.dir[0]*l+s.dir[1]*l*(e.d-.5)*.5,i[2]+=s.dir[1]*l-s.dir[0]*l*(e.d-.5)*.5,ln-=.42*Math.exp(-a/170)*(s.a>.2?1:.6)}if(t.rm){let s=this.ramO,o=t.men.indexOf(e),a=o%2?-1:1,l=(o>>1)%2,c=t.rm.k,h=s.x-.62+(o>>2)%10*.115,f=oe+a*(.15+l*.105);i[0]=at(i[0],h,c),i[2]=at(i[2],f,c),i[1]=this.ground0(i[0],i[2]),i[3]=1,ln=t.rm.ln*c}return t.lift&&(i[1]=Math.max(i[1],0)+(i[0]<Pe-Ne/2?t.lift:0)),i}trees15(){let t=this.o.mood,e={plain:[0,1,0,2,1],forest:[4,5,2,4,4],hill:[2,6,2,1],marsh:[3,7,3,1],snow:[2,2,7,2],waste:[7]}[t]||[0,1],i=Ie(41),n=[],s=[.484,.486,.499,.5,.499,.461,.426,.402],o=.352,a=-.936,l=.936,c=.352,h=(m,S,_,w)=>n.push([m,this.h(m,S)-.03,S,_,w,i()<.45?-1:1,.88+i()*.2]),f=()=>e[i()*e.length|0];for(let m in this.o.cells)if(this.o.cells[m]==="f"){let[S,_]=_e(...m.split(",").map(Number)),w=f();for(let b=0;b<3;b++){let x=(b-1)*.4+(i()-.5)*.1,v=.34+(b===1?.12:0)+i()*.08;h(S+l*x+o*v,_+c*x+a*v,(b===1?1.22:.92)+i()*.34,b===1?w:f())}}if(t!=="waste")for(let m=0,S=0;m<900&&S<(t==="forest"?34:t==="snow"||t==="hill"?14:15);m++){let _=-4+i()*20,w=-2.7+i()*13;_>-3.4&&_<15.4&&w>-1&&w<7.6||w>7.4&&_>1.2&&_<12&&i()<.9||n.some(b=>Math.hypot(b[0]-_,b[2]-w)<.55)||w<0&&this.wetAt(_,w)>.1||(h(_,w,(w>7?1.5:1.15)+i()*.6,f()),S++)}let u=n.length,d=new Float32Array(u*4),p=new Float32Array(u*4);n.sort((m,S)=>m[0]*o+m[2]*a-(S[0]*o+S[2]*a)),n.forEach((m,S)=>{d.set([m[0],m[1],m[2],m[3]],S*4),p.set([m[4],m[5],m[6],s[m[4]]],S*4)});let g=Ei("trees",!1),A=m=>{let S=new yi;S.setAttribute("position",new ge(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),S.setIndex([0,1,2,0,2,3]),S.setAttribute("iP",new ti(d,4)),S.setAttribute("iQ",new ti(p,4)),S.instanceCount=u;let _=new ne({uniforms:{map:{value:g},uR:this.env.uR,uU:this.env.uU,uSh:this.env.uSh,uTime:this.env.uTime,uPos:this.uPos,W:{value:this.gp?this.gp.uniforms.uW.value:new O(1,1,1)},uSn:{value:t==="snow"?1:0},uD:{value:this.wx.k==="rain"||this.wx.k==="fog"?.78:1}},transparent:m,depthWrite:!m,side:Se,alphaToCoverage:!m,vertexShader:`attribute vec4 iP; attribute vec4 iQ; uniform vec3 uR,uU,uSh; uniform float uTime; uniform vec2 uPos[10]; varying vec2 u; varying float d; varying float fa; varying float yy; void main(){ float X=(position.x-iQ.w)*iQ.y*iP.w, Y=position.y*iP.w; X+=sin(uTime*1.1+iP.x*2.)*.012*Y; vec3 w=${m?"iP.xyz+vec3(uR.x,0.,uR.z)*X*.85+uSh*Y*.92+vec3(0.,.03,0.)":"iP.xyz+uR*X+normalize(mix(vec3(0.,1.,0.),uU,.35))*Y"}; fa=1.; ${m?"":"for(int i=0;i<10;i++){ vec2 e=uPos[i]-iP.xz; float s=dot(e,vec2(.352,-.936)), q=abs(dot(e,vec2(.936,.352))); if(s>.05&&s<1.5&&q<.80) fa=min(fa,.36); }"} u=vec2((position.x+mod(iQ.x,4.))/4.,(position.y+1.-floor(iQ.x/4.))/2.); d=iQ.z; yy=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform sampler2D map; uniform vec3 W; uniform float uSn; uniform float uD; varying vec2 u; varying float d; varying float fa; varying float yy; float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); } void main(){ vec4 c=texture2D(map,u,-.4); ${m?"if(c.a<.08) discard; gl_FragColor=vec4(.018,.02,.014,.50*c.a*(1.-yy*.35));":"float a=clamp((c.a-.45)/max(fwidth(c.a),.06)+.5,0.,1.); if(a<.05) discard; a*=fa; vec3 y=c.rgb/max(c.a,.6); float l=dot(y,vec3(.3,.6,.1)); y=mix(y,vec3(.42,.48,.56)*(.5+l*3.),uSn*smoothstep(.03,.16,l)*.75); { float w=smoothstep(1.2,1.7,y.r/max(y.g,.02)); y*=mix(vec3(1.),vec3(.80,.84,.62),w); } y=min(y*d*uD*(.66+.34*yy),.94); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),a);"} }`});m&&(_.polygonOffset=!0,_.polygonOffsetFactor=-2,_.polygonOffsetUnits=-2);let w=new Ht(S,_);return w.frustumCulled=!1,w.renderOrder=m?1.5:2.5,this.S.add(w),w};this.tr15=[A(!0),A(!1)]}setPlate(t){let e=1.7768331562167907,i=Math.tan(17.5*Math.PI/180),n=Math.max(13.7/(2*i*e),(6.6*Math.sin(this.el)+1.7)/(2*i))+.9;this.pl={x:this.tgt.x,z:this.tgt.z,A:e,d:n*(this.o.siege?1.16:1.05)};let s=Math.cos(this.el),o=Math.sin(this.el),a=new li(35,e,.5,80);a.position.set(this.pl.x+Math.sin(this.az0)*s*this.pl.d,o*this.pl.d,this.pl.z+Math.cos(this.az0)*s*this.pl.d),a.lookAt(this.pl.x,.1,this.pl.z),a.updateMatrixWorld(),a.updateProjectionMatrix();let l=new jt().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);/snow/.test(t)&&(this.hlS=1),this.M=Object.assign({},this.M,{dirt:/snow/.test(t)?"#aab4c0":/desert|waste/.test(t)?"#94765a":"#6d5740"});let c=new en().load(t);c.colorSpace=ke,c.anisotropy=8,this.plT=c;let h=this.gp.uniforms.uW.value;if(this.krT&&this.wbR){let g=this.env.uSh.value,A=new ne({vertexColors:!0,uniforms:{t:{value:this.krT},W:{value:h},L:{value:new O(-g.x,.95,-g.z).normalize()}},vertexShader:"varying vec2 u; varying vec3 n,c; varying float y; void main(){ u=uv; n=normalize(mat3(modelMatrix)*normal); c=color; vec4 p=modelMatrix*vec4(position,1.); y=p.y; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"uniform sampler2D t; uniform vec3 W,L; varying vec2 u; varying vec3 n,c; varying float y; void main(){ float li=max(dot(normalize(n),L),0.); vec3 k=texture2D(t,u*.8).rgb*mix(vec3(.72),c,.8)*(.50+.72*li)*mix(vec3(.55,.60,.55),vec3(1.),smoothstep(-.06,.16,y)); k=min(k,.95); vec3 A=2.51-2.43*k,B=.03-.59*k,C=.14*k; gl_FragColor=vec4((-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A)/(.92*W),1.); }"});this.wbR.traverse(m=>{m.material===this.mats.krk&&(m.material=A)})}let f=g=>new ne({uniforms:{map:{value:c},VP:{value:l},W:{value:h},uTime:this.env.uTime,uBk:this.uBk=this.uBk||{value:0},uC:{value:a.position.clone()}},side:Se,vertexShader:"uniform mat4 VP; varying vec4 q; varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; q=VP*p; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`uniform sampler2D map; uniform vec3 W; uniform float uTime; uniform float uBk; uniform vec3 uC; uniform mat4 VP; varying vec4 q; varying vec3 vP; ${Wi}
   vec2 pj(vec3 p){ vec4 a=VP*vec4(p,1.); return a.xy/a.w*.5+.5; }
   void main(){ vec2 u=q.xy/q.w*.5+.5; float sh=1.; if(uBk>.5){ vec3 lo=vec3(${(Pe-Ne/2-.1).toFixed(2)},-.6,${(this.wb?this.wb.z-.35:0).toFixed(3)}), hi=vec3(${(Pe+Ne/2+.05).toFixed(2)},${(Mi+.34).toFixed(2)},${(this.wb?this.wb.z+.43:0).toFixed(3)}); vec3 d=vP-uC, a=(lo-uC)/d, b=(hi-uC)/d; vec3 mn=min(a,b), mx=max(a,b); float t0=max(max(mn.x,mn.y),mn.z), t1=min(min(mx.x,mx.y),mx.z); if(t0<t1&&t0<.995){ if(vP.x<hi.x+.02&&vP.y>.05){ u=pj(vec3(lo.x+.1,vP.y,${(this.wb?this.wb.z+.95:0).toFixed(3)}+(vP.x-${Pe.toFixed(2)})*.7)); sh=.62; } else { u=pj(vec3(10.9+(vP.x-8.8)*.45,.72,5.3+(vP.z-5.2)*.5)); sh=.9; } } } ${g?"{ float a=n(vP.xz*vec2(5.,3.)+vec2(0.,uTime*.5))-.5, b=n(vP.xz*vec2(9.,6.)-vec2(uTime*.4,uTime*.3))-.5; u+=vec2(a*.5+b*.5,a+b*.6)*vec2(.0022,.0058); }":""} vec3 y=min(texture2D(map,clamp(u,vec2(.002,.006),vec2(.998,.996))).rgb,.96); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W)*sh,1.); }`}),u=this.pm0=f(!1),d=f(!0),p=new Set([...this.tr15||[],this.br,this.ch,this.hm,this.arrM,this.fl&&this.fl.mesh,this.fire.smoke,this.wbR,...(this.trebs||[]).map(g=>g.G),...this.doors||[]].filter(Boolean));this.S.children.forEach(g=>{if(!(p.has(g)||g.cloth||g.isPoints||g.isLight||g.isLineSegments)&&!(g.material&&g.material.uniforms&&g.material.uniforms.uShadow)){if(g.isMesh&&g.material&&g.material.isShaderMaterial||!this.o.siege&&g!==this.terM&&g.renderOrder!==1){g.visible=!1;return}g.traverse(A=>{A.isMesh&&(A._m=A.material,A.material=A.renderOrder===1&&A.material.transparent?d:u,A.castShadow=!1,A.matrixAutoUpdate=!1,A.updateMatrix())})}});{let g=this.sun.shadow;g.mapSize.set(2048,2048),g.map&&g.map.dispose(),g.map=null}(this.doors||[]).forEach(g=>g.traverse(A=>{A.isMesh&&(A._m=A.material,A.material=u)})),this.gp.uniforms.uPl.value=1,this.o.siege||this.fire.clear();{let g=this.fire.smoke.material;g.fragmentShader=g.fragmentShader.replace("vec4(c,","vec4(c*c*1.3,"),g.needsUpdate=!0,this.arrM.material.color.set("#6b6152"),this.wbR&&this.wbR.traverse(A=>{A.isMesh&&A.material.color&&(A.material=A.material.clone(),A.material.color.set("#787164"),A.material.envMapIntensity=.4)})}this.env.uTint.value.set(.52,.42,.31),this.o.siege?this.env.uSh.value.set(1.05,0,.16):this.env.uSh.value.set(1.04,0,.68),this.o.siege||this.trees15(),this.sun.intensity=5.2,this.sun.color.set("#ffd9a0"),this.S.environmentIntensity=.95,this.S.children.forEach(g=>{g.isHemisphereLight&&(g.intensity=2.3)}),this.az=this.az0,this.resize()}stop(t){this.stopU=Math.max(this.stopU||0,(this.rl??performance.now())+t)}shake(t,e){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;let i=Math.min(11,t/.016),n=this.rl??performance.now(),s=this.sk,o=s&&n<s.t0+s.ms?s.px*(1-(n-s.t0)/s.ms):0;i<o||(this.sk={px:i,ms:Math.max(120,e),t0:n})}punch(t,e,i,n,s,o){this.pn={x:t,z:e,k:i-1,t0:this.rl??performance.now(),a:n,b:s,c:o}}lens(t){let e=this.rl||0,i=0,n=0,s=0;if(this.pn){let g=this.pn,A=e-g.t0;i=A<g.a?st(0,g.a,A):A<g.a+g.b?1:1-st(0,g.c,A-g.a-g.b),A>g.a+g.b+g.c&&(this.pn=null)}if(this.sk){let g=this.sk,A=e-g.t0;if(A>g.ms||A<0)this.sk=null;else{let m=Math.pow(1-A/g.ms,1.6)*g.px*this.hh/1080*1.25;n=(Math.sin(A*.115)*.7+Math.sin(A*.071+2)*.5)*m*.6,s=Math.cos(A*.098)*m}}t=0;let o=this.cam,a=Math.max(1,this.zoom*(this.zv||1)*(this.pn?1+this.pn.k*i:1));o.clearViewOffset();let l=new O(this.pn?at(this.tgt.x,this.pn.x,i*.8):this.tgt.x,0,this.pn?at(this.tgt.z,this.pn.z,i*.8):this.tgt.z).project(o),c=1-1/a,h=this.freeX&&this.pl&&this.w/this.hh<this.pl.A?this.pl.A/(this.w/this.hh)-1/a:c,f=te(l.x,-h,h)+t*.02,u=te(l.y,-c,c)+t*.02,d=this.w,p=this.hh;o.setViewOffset(d*a,p*a,(d*a-d)/2+f*d*a/2,(p*a-p)/2-u*p*a/2,d,p),(n||s)&&(o.view.offsetX+=n,o.view.offsetY+=s,o.updateProjectionMatrix()),this.uPx.value=p*this.R.getPixelRatio()/(2*Math.tan(o.fov*Math.PI/360))*a}at15(t,e){let[i,n]=_e(t,e);return[i,this.ground0(i,n)+.12,n]}oil(t,e={}){if(this.o.crew&&!e.c)return this.vOil(e.x||7.15);let i=e.x||7.15,n=new q(e.c||"#1b120a");for(let a=0;a<150;a++){let l=oe+(a%3-1)*.42+(Math.random()-.5)*.16;this.emit({x:7.74-Math.random()*.08,y:1.92+Math.random()*.06,z:l,vx:-.42-Math.random()*.55,vy:-.25-Math.random()*.4,vz:(Math.random()-.5)*.14,g:5.2,c:a%7===0?new q("#6a4a22"):n,s:.045+Math.random()*.055,gs:-.01,a:1.9,t0:this.now+Math.random()*620,T:760})}this.cloud(7.62,1.75,oe,10,{k:.55,w:.2,h:.2,d:1.1,sp:.4,T:1300,up:.7,a:.4,col:["#d9d6cc","#f1eee6"]});let s=this.now,o=!1;this.tweens.push(a=>{let l=a-s;if(!o&&l>820){o=!0,zi("splash",.6),this.shake(.05,260),[[0,-.42,1,.62],[-.3,.05,1.3,.8],[.1,.48,.95,.58],[-.62,-.34,.85,.48],[-.55,.5,.8,.46],[-.12,-.12,.9,.7]].forEach(([c,h,f,u],d)=>this.tf.push({x:i+c,y:this.ground0(i+c,oe+h)+.02,z:oe+h,w:f,h:u,row:1,sd:d*3.1+Math.random(),t0:a+d*70,T:4200-d*260,in:240}));for(let c=0;c<34;c++)this.emit({x:i+(Math.random()-.5)*1.1,y:.12,z:oe+(Math.random()-.5)*1.1,vx:(Math.random()-.5)*1.2,vy:.7+Math.random()*1.6,vz:(Math.random()-.5)*1,g:3.4,c:new q(["#ffb347","#ff7a1f"][c%2]),s:.03,gs:-.01,a:1,t0:a,T:700})}return o&&l<4600&&Math.random()<.5&&this.cloud(i+(Math.random()-.5)*.8,.45,oe+(Math.random()-.5)*.7,1,{k:.85,w:.2,h:.2,d:.2,sp:.25,T:2200,up:.95,a:.62,col:["#15110e","#2c2621"]}),l<4600})}arrowsTo(t,e,i,n){let s=this.units[t.id];if(!s)return n();s.mode="shoot",s.fT=this.now;let o=s.men.filter(l=>l.alive),a=this.now+150;for(let l=0;l<34;l++){let c=this.manPos(s,o[l%o.length]),h=e[l%e.length];this.arr.push({hot:l%4===0,x0:c[0],y0:c[1]+.3,z0:c[2],x1:h[0]+(Math.random()-.5)*.25,y1:h[1]+(Math.random()-.5)*.5,z1:h[2]+(Math.random()-.5)*.25,h:.9+Math.random()*.5,t0:a+Math.random()*180,T:i+120,stuck:0})}setTimeout(()=>{this.dis||n()},150+i+260),setTimeout(()=>{s.mode==="shoot"&&(s.mode="idle")},500+i)}climb(t,e,i){let n=this.units[t.id];if(!n)return i();let[s,o]=_e(...e),a=n.x,l=n.z,c=this.now;n.walking=!0,n.mode="walk";let h=this.manPos.bind(this);n.lift=0,this.tweens.push(f=>{let u=te((f-c)/1900,0,1);return u<.55?(n.x=at(a,Pe-.35,u/.55),n.lift=st(.05,.5,u)*Mi):(n.x=at(Pe-.35,s,(u-.55)/.45),n.z=at(l,o,(u-.55)/.45),n.lift=0),u>=1&&(n.lift=0,n.walking=!1,n.mode="idle",i()),u<1})}objFlags(){this.o.objs&&(this.of=this.o.objs.map(([t,e,i])=>{let[n,s]=_e(...t.split(",").map(Number));return{k:t,mk:a=>{let l=this.flagMesh(a,i,1.35);return l.position.set(n+.3,this.ground0(n+.3,s-.3),s-.3),this.S.add(l),l},f:null,h:-1}}))}setObjs(t){this.of||this.objFlags(),(this.of||[]).forEach((e,i)=>{e.h!==t[i]&&(e.h=t[i],e.f&&this.S.remove(e.f),e.f=e.mk(t[i]==="L"?this.o.color(this.o.aO??1):t[i]==="R"?this.o.color(this.o.dO):"#8f8468"),this.now&&t[i]==="L"&&this.puff(e.f.position.x,e.f.position.z,10,"#d9c79a",1.2))})}haze(){if(this.pl){this.S.fog.near=60,this.S.fog.far=120,this.env.uFr.value.set(22,46);return}let t=this.d0/(this.zoom*(this.zv||1));this.S.fog.near=t+1.5,this.S.fog.far=t+19,this.env.uFr.value.set(this.S.fog.near,this.S.fog.far+3)}step(t){if(cu.length){let n=cu.shift();dc--,n.needsUpdate=!0,n.ready=!0,this.R.initTexture(n)}let e=this.rl?t-this.rl:0;this.rl&&this.stopU>this.rl&&(this.lost=(this.lost||0)+Math.min(e,this.stopU-this.rl)),this.rl=t;let i=t-(this.lost||0);for(let n of this.dead)if(n.f){let s=te((i-n.t0)/n.f.T,0,1);if(i>n.t0){let o=1-(1-s)*(1-s);n.x=n.f.x+n.f.dx*o,n.z=n.f.z+n.f.dz*o,n.y=Math.max(n.f.y+n.f.h*4*s*(1-s),s>=1?this.ground0(n.x,n.z):-9)}}super.step(i),this.after15(i),this.vTick(),this.fl14&&this.fl14.forEach((n,s)=>n.intensity=1.5+Math.sin(t*.011+s*2)*.35+Math.sin(t*.027+s)*.25)}openNow(t){this.setBr(1),this.rehex(),t&&this.doors&&(this.doors.forEach(e=>{e.rotation.y=-e.s,e.rotation.z=-1.42,e.position.y=.05,e.traverse(i=>{i._m&&(i.material=i._m)})}),this.pl&&!this.dk&&(this.dk=new Ht(new Be(1.36,1.2),new fi({color:"#0b0a08"})),this.dk.rotation.y=-Math.PI/2,this.dk.position.set(Pe+.1,.6,oe),this.S.add(this.dk)))}gateBreak(){if(super.gateBreak(),!!this.doors){this.o.crew&&this.vGate(),this.stop(150),this.shake(10*.016,520),zi("gate"),this.splinter(8,.6,oe,70),this.burst(7.55,oe,34,"#84694d",1.35),this.doors.forEach(t=>t.traverse(e=>{e._m&&(e.material=e._m)})),this.pl&&!this.dk&&(this.dk=new Ht(new Be(1.36,1.2),new fi({color:"#0b0a08"})),this.dk.rotation.y=-Math.PI/2,this.dk.position.set(Pe+.1,.6,oe),this.S.add(this.dk));for(let t=0;t<26;t++)this.emit({x:7.75,y:.2+Math.random()*.6,z:3+(Math.random()-.5)*1.2,vx:-.4-Math.random()*1.8,vy:.8+Math.random()*1.8,vz:(Math.random()-.5)*1.6,g:5,c:new q(Math.random()<.5?"#6b4a34":"#3a2a20"),s:.05+Math.random()*.06,gs:0,a:1,t0:this.now,T:700+Math.random()*500})}}dispose(){super.dispose(),this.C&&this.C.dispose&&this.C.dispose(),this.envT&&this.envT.dispose();for(let t in ko)ko[t].dispose()}},Mx={move:[$t("#5a6f86",.05),$t("#3d5166",.34)],deploy:[$t("#5a6f86",.1),$t("#3d5166",.42)]};Rr.HL={_:[$t("#000",0),$t("#efe6c8",0)],move:[$t("#e6e2b4",.012),$t("#f6f0d0",.085)],path:[$t("#e2c266",.34),$t("#ffe9a8",.95)],attack:[$t("#b0392c",.26),$t("#ff6a50",.95)],current:[$t("#ffd873",.18),$t("#ffe08a",.95)],flank:[$t("#d9a83a",.4),$t("#ffd873",1)],rear:[$t("#b0392c",.48),$t("#ff7a5e",1)],facing:[$t("#e2bd5e",.34),$t("#ffe9a8",1)],threat:[$t("#a8382c",.2),$t("#b8483a",.22)],hill:[$t("#c6a559",.06),$t("#ffe19a",.55)],deploy:[$t("#e6e2b4",.07),$t("#f6f0d0",.16)]};Rr.prototype.HLS=Mx;window.BoardHQ=Rr;Object.assign(Rr.prototype,zd,Qd(Ti),Wd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
