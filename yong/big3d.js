(()=>{var mf=0,rh=1,gf=2;var rn=1,vf=2,Mr=3,cs=0,mi=1,_e=2,on=0,ls=1,Eo=2,oh=3,ah=4,Sn=5;var Vn=100,xf=101,wf=102,Mf=103,yf=104,_f=200,hs=201,Sf=202,Ef=203,bo=204,En=205,bf=206,Tf=207,hc=208,Cf=209,Bf=210,Rf=211,If=212,Pf=213,Df=214,Ba=0,Ra=1,Ia=2,er=3,Pa=4,Da=5,ir=6,La=7,uc=0,Lf=1,Uf=2,Di=0,ch=1,lh=2,hh=3,uh=4,fh=5,dh=6,ph=7;var Ah=300,Jn=301,us=302,To=303,Co=304,gn=1e3,An=1001,nr=1002,Qe=1003,fc=1004;var mh=1005;var ke=1006,Ff=1007;var Yi=1008;var _i=1009,gh=1010,vh=1011,yr=1012,dc=1013,an=1014,Ti=1015,Ye=1016,pc=1017,Ac=1018,Is=1020,xh=35902,wh=35899,Mh=1021,yh=1022,si=1023,vn=1026,bn=1027,_r=1028,mc=1029,fs=1030,gc=1031;var vc=1033,Bo=33776,Ro=33777,Io=33778,Po=33779,xc=35840,wc=35841,Mc=35842,yc=35843,_c=36196,Sc=37492,Ec=37496,bc=37488,Tc=37489,Do=37490,Cc=37491,Bc=37808,Rc=37809,Ic=37810,Pc=37811,Dc=37812,Lc=37813,Uc=37814,Fc=37815,Nc=37816,Oc=37817,kc=37818,Hc=37819,zc=37820,Qc=37821,Gc=36492,Vc=36494,Jc=36495,Wc=36283,Kc=36284,Lo=36285,Yc=36286;var Xr=2300,Ua=2301,Ta=2302,Kl=2303,Yl=2400,Xl=2401,ql=2402;var Nf=3200;var Uo=0,Of=1,Ci="",Oe="srgb",qr="srgb-linear",Zr="linear",Ce="srgb";var Ca=7680,_h=7681;var Sh=517;var kf=519,Hf=512,zf=513,Qf=514,Eh=515,Gf=516,Vf=517,bh=518,Th=519,Jf=35044,cn=35048;var Ch="300 es",Ji=2e3,sr=2001;function wp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Mp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mp.Float16Array=Float16Array);function yp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function rr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Wf(){let r=rr("canvas");return r.style.display="block",r}var Tu={},or=null;function Bh(...r){let t="THREE."+r.shift();or?or("log",t,...r):console.log(t,...r)}function Kf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Vt(...r){r=Kf(r);let t="THREE."+r.shift();if(or)or("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Yt(...r){r=Kf(r);let t="THREE."+r.shift();if(or)or("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function mn(...r){let t=r.join(" ");t in Tu||(Tu[t]=!0,Vt(...r))}function Yf(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Xf={[Ba]:Ba,[Ia]:ir,[Pa]:Pa,[er]:Da,[Ra]:Ra,[ir]:Ia,[La]:La,[Da]:er},xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cu=1234567,Jr=Math.PI/180,ar=180/Math.PI;function Ps(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[r&255]+xi[r>>8&255]+xi[r>>16&255]+xi[r>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[e&63|128]+xi[e>>8&255]+"-"+xi[e>>16&255]+xi[e>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function he(r,t,e){return Math.max(t,Math.min(e,r))}function Rh(r,t){return(r%t+t)%t}function _p(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function Sp(r,t,e){return r!==t?(e-r)/(t-r):0}function Wr(r,t,e){return(1-e)*r+e*t}function Ep(r,t,e,i){return Wr(r,t,1-Math.exp(-e*i))}function bp(r,t=1){return t-Math.abs(Rh(r,t*2)-t)}function Tp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Cp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Bp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Rp(r,t){return r+Math.random()*(t-r)}function Ip(r){return r*(.5-Math.random())}function Pp(r){r!==void 0&&(Cu=r);let t=Cu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dp(r){return r*Jr}function Lp(r){return r*ar}function Up(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Fp(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Fo(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Np(r,t,e,i,n){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),h=o((t+i)/2),f=s((t-i)/2),u=o((t-i)/2),d=s((i-t)/2),p=o((i-t)/2);switch(n){case"XYX":r.set(a*h,c*f,c*u,a*l);break;case"YZY":r.set(c*u,a*h,c*f,a*l);break;case"ZXZ":r.set(c*f,c*u,a*h,a*l);break;case"XZX":r.set(a*h,c*p,c*d,a*l);break;case"YXY":r.set(c*d,a*h,c*p,a*l);break;case"ZYZ":r.set(c*p,c*d,a*h,a*l);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ih(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qf(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Zf(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Ds={DEG2RAD:Jr,RAD2DEG:ar,generateUUID:Ps,clamp:he,euclideanModulo:Rh,mapLinear:_p,inverseLerp:Sp,lerp:Wr,damp:Ep,pingpong:bp,smoothstep:Tp,smootherstep:Cp,randInt:Bp,randFloat:Rp,randFloatSpread:Ip,seededRandom:Pp,degToRad:Dp,radToDeg:Lp,isPowerOfTwo:Up,ceilPowerOfTwo:Fp,floorPowerOfTwo:Fo,setQuaternionFromProperEuler:Np,normalize:Zf,denormalize:qf},Nh=class Nh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nh.prototype.isVector2=!0;var rt=Nh,$e=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],f=i[n+3],u=s[o+0],d=s[o+1],p=s[o+2],x=s[o+3];if(f!==x||c!==u||l!==d||h!==p){let A=c*u+l*d+h*p+f*x;A<0&&(u=-u,d=-d,p=-p,x=-x,A=-A);let m=1-a;if(A<.9995){let _=Math.acos(A),w=Math.sin(_);m=Math.sin(m*_)/w,a=Math.sin(a*_)/w,c=c*m+u*a,l=l*m+d*a,h=h*m+p*a,f=f*m+x*a}else{c=c*m+u*a,l=l*m+d*a,h=h*m+p*a,f=f*m+x*a;let _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],f=s[o],u=s[o+1],d=s[o+2],p=s[o+3];return t[e]=a*p+h*f+c*d-l*u,t[e+1]=c*p+h*u+l*f-a*d,t[e+2]=l*p+h*d+a*u-c*f,t[e+3]=h*p-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),f=a(s/2),u=c(i/2),d=c(n/2),p=c(s/2);switch(o){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-n)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(s+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(s-l)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-n)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-s*c,this._y=n*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-s*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oh=class Oh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-s*n),f=2*(s*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-s*f,this.z=n+c*f+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-s*a,this.y=s*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wl.copy(this).projectOnVector(t),this.sub(wl)}reflect(t){return this.sub(wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oh.prototype.isVector3=!0;var F=Oh,wl=new F,Bu=new $e,kh=class kh{constructor(t,e,i,n,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,c,l)}set(t,e,i,n,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],x=n[0],A=n[3],m=n[6],_=n[1],w=n[4],M=n[7],E=n[2],g=n[5],v=n[8];return s[0]=o*x+a*_+c*E,s[3]=o*A+a*w+c*g,s[6]=o*m+a*M+c*v,s[1]=l*x+h*_+f*E,s[4]=l*A+h*w+f*g,s[7]=l*m+h*M+f*v,s[2]=u*x+d*_+p*E,s[5]=u*A+d*w+p*g,s[8]=u*m+d*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+n*s*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*s,d=l*s-o*c,p=e*f+i*u+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(n*l-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=u*x,t[4]=(h*e-n*c)*x,t[5]=(n*s-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kh.prototype.isMatrix3=!0;var ie=kh,Ml=new ie,Ru=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let r={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ce&&(n.r=On(n.r),n.g=On(n.g),n.b=On(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(n.r=tr(n.r),n.g=tr(n.g),n.b=tr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ci?Zr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[qr]:{primaries:t,whitePoint:i,transfer:Zr,toXYZ:Ru,fromXYZ:Iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:Ru,fromXYZ:Iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),r}var we=Op();function On(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function tr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ks,Fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=rr("canvas")),ks.width=t.width,ks.height=t.height;let n=ks.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=On(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(On(e[i]/255)*255):e[i]=On(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kp=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(yl(n[o].image)):s.push(yl(n[o]))}else s=yl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function yl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Fa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Hp=0,_l=new F,ui=class r extends xn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=An,n=An,s=ke,o=Yi,a=si,c=_i,l=r.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ps(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gn:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case nr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gn:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case nr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=Ah;ui.DEFAULT_ANISOTROPY=1;var Hh=class Hh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],x=c[2],A=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-A)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+A)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,M=(d+1)/2,E=(m+1)/2,g=(h+u)/4,v=(f+x)/4,y=(p+A)/4;return w>M&&w>E?w<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(w),n=g/i,s=v/i):M>E?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=g/n,s=y/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=v/s,n=y/s),this.set(i,n,s,e),this}let _=Math.sqrt((A-p)*(A-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(A-p)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hh.prototype.isVector4=!0;var ce=Hh,Na=class extends xn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new ui({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends Na{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},jr=class extends ui{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends ui{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var lc=class lc{constructor(t,e,i,n,s,o,a,c,l,h,f,u,d,p,x,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,c,l,h,f,u,d,p,x,A)}set(t,e,i,n,s,o,a,c,l,h,f,u,d,p,x,A){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Hs.setFromMatrixColumn(t,0).length(),s=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,p=l*h,x=l*f;e[0]=u+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,p=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=c*h,e[4]=p*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,Qp)}lookAt(t,e,i){let n=this.elements;return Ui.subVectors(t,e),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),jn.crossVectors(i,Ui),jn.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),jn.crossVectors(i,Ui)),jn.normalize(),Xo.crossVectors(Ui,jn),n[0]=jn.x,n[4]=Xo.x,n[8]=Ui.x,n[1]=jn.y,n[5]=Xo.y,n[9]=Ui.y,n[2]=jn.z,n[6]=Xo.z,n[10]=Ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],x=i[6],A=i[10],m=i[14],_=i[3],w=i[7],M=i[11],E=i[15],g=n[0],v=n[4],y=n[8],T=n[12],S=n[1],b=n[5],B=n[9],C=n[13],R=n[2],D=n[6],L=n[10],U=n[14],z=n[3],H=n[7],W=n[11],it=n[15];return s[0]=o*g+a*S+c*R+l*z,s[4]=o*v+a*b+c*D+l*H,s[8]=o*y+a*B+c*L+l*W,s[12]=o*T+a*C+c*U+l*it,s[1]=h*g+f*S+u*R+d*z,s[5]=h*v+f*b+u*D+d*H,s[9]=h*y+f*B+u*L+d*W,s[13]=h*T+f*C+u*U+d*it,s[2]=p*g+x*S+A*R+m*z,s[6]=p*v+x*b+A*D+m*H,s[10]=p*y+x*B+A*L+m*W,s[14]=p*T+x*C+A*U+m*it,s[3]=_*g+w*S+M*R+E*z,s[7]=_*v+w*b+M*D+E*H,s[11]=_*y+w*B+M*L+E*W,s[15]=_*T+w*C+M*U+E*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],A=t[11],m=t[15],_=c*d-l*u,w=a*d-l*f,M=a*u-c*f,E=o*d-l*h,g=o*u-c*h,v=o*f-a*h;return e*(x*_-A*w+m*M)-i*(p*_-A*E+m*g)+n*(p*w-x*E+m*v)-s*(p*M-x*g+A*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(s*h-a*c)+n*(s*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],A=t[14],m=t[15],_=e*a-i*o,w=e*c-n*o,M=e*l-s*o,E=i*c-n*a,g=i*l-s*a,v=n*l-s*c,y=h*x-f*p,T=h*A-u*p,S=h*m-d*p,b=f*A-u*x,B=f*m-d*x,C=u*m-d*A,R=_*C-w*B+M*b+E*S-g*T+v*y;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/R;return t[0]=(a*C-c*B+l*b)*D,t[1]=(n*B-i*C-s*b)*D,t[2]=(x*v-A*g+m*E)*D,t[3]=(u*g-f*v-d*E)*D,t[4]=(c*S-o*C-l*T)*D,t[5]=(e*C-n*S+s*T)*D,t[6]=(A*M-p*v-m*w)*D,t[7]=(h*v-u*M+d*w)*D,t[8]=(o*B-a*S+l*y)*D,t[9]=(i*S-e*B-s*y)*D,t[10]=(p*g-x*M+m*_)*D,t[11]=(f*M-h*g-d*_)*D,t[12]=(a*T-o*b-c*y)*D,t[13]=(e*b-i*T+n*y)*D,t[14]=(x*w-p*E-A*_)*D,t[15]=(h*E-f*w+u*_)*D,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,f=a+a,u=s*l,d=s*h,p=s*f,x=o*h,A=o*f,m=a*f,_=c*l,w=c*h,M=c*f,E=i.x,g=i.y,v=i.z;return n[0]=(1-(x+m))*E,n[1]=(d+M)*E,n[2]=(p-w)*E,n[3]=0,n[4]=(d-M)*g,n[5]=(1-(u+m))*g,n[6]=(A+_)*g,n[7]=0,n[8]=(p+w)*v,n[9]=(A-_)*v,n[10]=(1-(u+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=Hs.set(n[0],n[1],n[2]).length(),a=Hs.set(n[4],n[5],n[6]).length(),c=Hs.set(n[8],n[9],n[10]).length();s<0&&(o=-o),Zi.copy(this);let l=1/o,h=1/a,f=1/c;return Zi.elements[0]*=l,Zi.elements[1]*=l,Zi.elements[2]*=l,Zi.elements[4]*=h,Zi.elements[5]*=h,Zi.elements[6]*=h,Zi.elements[8]*=f,Zi.elements[9]*=f,Zi.elements[10]*=f,e.setFromRotationMatrix(Zi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,n,s,o,a=Ji,c=!1){let l=this.elements,h=2*s/(e-t),f=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),p,x;if(c)p=s/(o-s),x=o*s/(o-s);else if(a===Ji)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===sr)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=Ji,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n),p,x;if(c)p=1/(o-s),x=o/(o-s);else if(a===Ji)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===sr)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};lc.prototype.isMatrix4=!0;var jt=lc,Hs=new F,Zi=new jt,zp=new F(0,0,0),Qp=new F(1,1,1),jn=new F,Xo=new F,Ui=new F,Pu=new jt,Du=new $e,pi=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,Lu=new F,zs=new $e,Pn=new jt,qo=new F,Nr=new F,Vp=new F,Jp=new $e,Uu=new F(1,0,0),Fu=new F(0,1,0),Nu=new F(0,0,1),Ou={type:"added"},Wp={type:"removed"},Qs={type:"childadded",child:null},Sl={type:"childremoved",child:null},El=!0,bl=!0,Mi=class r extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new F,e=new pi,i=new $e,n=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new ie}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=El,this.matrixWorldAutoUpdate=bl,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Fu,t)}rotateZ(t){return this.rotateOnAxis(Nu,t)}translateOnAxis(t,e){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Fu,t)}translateZ(t){return this.translateOnAxis(Nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qo.copy(t):qo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Nr,qo,this.up):Pn.lookAt(qo,Nr,this.up),this.quaternion.setFromRotationMatrix(Pn),n&&(Pn.extractRotation(n.matrixWorld),zs.setFromRotationMatrix(Pn),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ou),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),Sl.child=t,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ou),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl=t}};Mi.DEFAULT_UP=new F(0,1,0);var Te=class extends Mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let A=e.getJointPose(x,i),m=this._getHandJoint(l,x);A!==null&&(m.matrix.fromArray(A.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=A.radius),m.visible=A!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Tl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var X=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=we.workingColorSpace){if(t=Rh(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Tl(o,s,t+1/3),this.g=Tl(o,s,t),this.b=Tl(o,s,t-1/3)}return we.colorSpaceToWorking(this,n),this}setStyle(t,e=Oe){function i(s){s!==void 0&&parseFloat(s)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=jf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return we.workingToColorSpace(wi.copy(this),t),Math.round(he(wi.r*255,0,255))*65536+Math.round(he(wi.g*255,0,255))*256+Math.round(he(wi.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(wi.copy(this),e);let i=wi.r,n=wi.g,s=wi.b,o=Math.max(i,n,s),a=Math.min(i,n,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(n-s)/f+(n<s?6:0);break;case n:c=(s-i)/f+2;break;case s:c=(i-n)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(wi.copy(this),e),t.r=wi.r,t.g=wi.g,t.b=wi.b,t}getStyle(t=Oe){we.workingToColorSpace(wi.copy(this),t);let e=wi.r,i=wi.g,n=wi.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(xs),ji.s===0&&(ji.h=xs.h),xs.s===0&&(xs.h=ji.h);let i=Wr(ji.h,xs.h,e),n=Wr(ji.s,xs.s,e),s=Wr(ji.l,xs.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new X;X.NAMES=jf;var to=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new X(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kn=class extends Mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new F,Dn=new F,Cl=new F,Ln=new F,Gs=new F,Vs=new F,ku=new F,Bl=new F,Rl=new F,Il=new F,Pl=new ce,Dl=new ce,Ll=new ce,eo=class r{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),$i.subVectors(t,e),n.cross($i);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){$i.subVectors(n,e),Dn.subVectors(i,e),Cl.subVectors(t,e);let o=$i.dot($i),a=$i.dot(Dn),c=$i.dot(Cl),l=Dn.dot(Dn),h=Dn.dot(Cl),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,p=(o*h-a*c)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,i,n,s,o,a,c){return this.getBarycoord(t,e,i,n,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ln.x),c.addScaledVector(o,Ln.y),c.addScaledVector(a,Ln.z),c)}static getInterpolatedAttribute(t,e,i,n,s,o){return Pl.setScalar(0),Dl.setScalar(0),Ll.setScalar(0),Pl.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,i),Ll.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Pl,s.x),o.addScaledVector(Dl,s.y),o.addScaledVector(Ll,s.z),o}static isFrontFacing(t,e,i,n){return $i.subVectors(i,e),Dn.subVectors(t,e),$i.cross(Dn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),$i.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;Gs.subVectors(n,i),Vs.subVectors(s,i),Bl.subVectors(t,i);let c=Gs.dot(Bl),l=Vs.dot(Bl);if(c<=0&&l<=0)return e.copy(i);Rl.subVectors(t,n);let h=Gs.dot(Rl),f=Vs.dot(Rl);if(h>=0&&f<=h)return e.copy(n);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(Gs,o);Il.subVectors(t,s);let d=Gs.dot(Il),p=Vs.dot(Il);if(p>=0&&d<=p)return e.copy(s);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(Vs,a);let A=h*p-d*f;if(A<=0&&f-h>=0&&d-p>=0)return ku.subVectors(s,n),a=(f-h)/(f-h+(d-p)),e.copy(n).addScaledVector(ku,a);let m=1/(A+x+u);return o=x*m,a=u*m,e.copy(i).addScaledVector(Gs,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,tn):tn.fromBufferAttribute(s,o),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Or),jo.subVectors(this.max,Or),Js.subVectors(t.a,Or),Ws.subVectors(t.b,Or),Ks.subVectors(t.c,Or),!Ul(Yp,Js,Ws,Ks,jo)))return!1;$n.subVectors(Ws,Js),ts.subVectors(Ks,Ws),ws.subVectors(Js,Ks);let e=[0,-$n.z,$n.y,0,-ts.z,ts.y,0,-ws.z,ws.y,$n.z,0,-$n.x,ts.z,0,-ts.x,ws.z,0,-ws.x,-$n.y,$n.x,0,-ts.y,ts.x,0,-ws.y,ws.x,0];return Ul(e,Js,Ws,Ks,jo)?($o.crossVectors($n,ts),e=[$o.x,$o.y,$o.z],Ul(e,Js,Ws,Ks,jo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new F,new F,new F,new F,new F,new F,new F,new F],tn=new F,Zo=new wn,Js=new F,Ws=new F,Ks=new F,$n=new F,ts=new F,ws=new F,Or=new F,jo=new F,$o=new F,Ms=new F,Yp=[1,0,0,0,1,0,0,0,1];function Ul(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){Ms.fromArray(r,s);let a=n.x*Math.abs(Ms.x)+n.y*Math.abs(Ms.y)+n.z*Math.abs(Ms.z),c=t.dot(Ms),l=e.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var je=new F,ta=new rt,Xp=0,Me=class extends xn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jf,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?Ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zf(t,this.array)}};var io=class extends Me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var no=class extends Me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var It=class extends Me{constructor(t,e,i){super(new Float32Array(t),e,i)}},qp=new wn,kr=new F,Fl=new F,Mn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(kr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(Fl)),this.expandByPoint(kr.copy(t.center).sub(Fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zp=0,Vi=new jt,Nl=new Mi,Ys=new F,Fi=new wn,Hr=new wn,dn=new F,ea=new F,ia=new F,ue=class r extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wp(t)?no:io)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ie().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,i){return Vi.makeTranslation(t,e,i),this.applyMatrix4(Vi),this}scale(t,e,i){return Vi.makeScale(t,e,i),this.applyMatrix4(Vi),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Fi.setFromBufferAttribute(s),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,Fi.min),ia.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(ea),this.boundingBox.expandByPoint(ia)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(ea.addVectors(Fi.min,Hr.min),ia.addVectors(Fi.max,Hr.max),Fi.expandByPoint(ea),Fi.expandByPoint(ia)):(Fi.expandByPoint(Hr.min),Fi.expandByPoint(Hr.max))}Fi.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)dn.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(dn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)dn.fromBufferAttribute(a,l),c&&(Ys.fromBufferAttribute(t,l),dn.add(Ys)),n=Math.max(n,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Me(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new F,c[T]=new F;let h=new F,f=new F,u=new F,d=new rt,p=new rt,x=new rt,A=new F,m=new F;function _(T,S,b){l[T]=l[S]=l[b]=1,h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,S),x.fromBufferAttribute(s,b),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(A.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(B),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(B),a[T].add(A),a[S].add(A),a[b].add(A),c[T].add(m),c[S].add(m),c[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,S=w.length;T<S;++T){let b=w[T],B=b.start,C=b.count;for(let R=B,D=Math.min(t.count,B+C);R<D;R+=3)_(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let M=new F,E=new F,g=new F,v=new F;function y(T){g.fromBufferAttribute(n,T),v.copy(g);let S=a[T];M.copy(S),M.sub(g.multiplyScalar(g.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),E.crossVectors(v,S);let B=E.dot(c[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,B)}for(let T=0,S=i.count;T<S;++T)l[T]&&y(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let n=new F,s=new F,o=new F,a=new F,c=new F,l=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),A=t.getX(u+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,A),h.subVectors(o,s),f.subVectors(n,s),h.cross(f),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,A),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(A,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),f.subVectors(n,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let x=0,A=c.length;x<A;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)u[p++]=l[d++]}return new Me(u,h,f)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],f=s[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ol=new F,jp=new F,$p=new ie,en=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ol.subVectors(i,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$p.getNormalMatrix(t),n=this.coplanarPoint(Ol).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tA=0,nn=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tA++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=ls,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=En,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new X().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new en().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fn=new F,kl=new F,na=new F,sa=new F,hr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){kl.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(kl);let s=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=sa.dot(this.direction),c=-sa.dot(na),l=sa.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*c-a,u=o*a-c,p=s*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-s,-c),s),d=u*(u+2*c)+l):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+l);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(kl).addScaledVector(na,u),d}intersectSphere(t,e){if(t.radius<0)return null;Fn.subVectors(t.center,this.origin);let i=Fn.dot(this.direction),n=Fn.dot(Fn)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,n=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,n=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,i,n,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,A=e.z-o.z,m=i.x-o.x,_=i.y-o.y,w=i.z-o.z,M=Math.abs(c),E=Math.abs(l),g=Math.abs(h),v,y,T,S,b,B,C,R,D,L,U,z;if(M>=E&&M>=g?(T=c,B=f,D=p,z=m,c>=0?(v=l,y=h,S=u,b=d,C=x,R=A,L=_,U=w):(v=h,y=l,S=d,b=u,C=A,R=x,L=w,U=_)):E>=g?(T=l,B=u,D=x,z=_,l>=0?(v=h,y=c,S=d,b=f,C=A,R=p,L=w,U=m):(v=c,y=h,S=f,b=d,C=p,R=A,L=m,U=w)):(T=h,B=d,D=A,z=w,h>=0?(v=c,y=l,S=f,b=u,C=p,R=x,L=m,U=_):(v=l,y=c,S=u,b=f,C=x,R=p,L=_,U=m)),T===0)return null;let H=v/T,W=y/T,it=1/T,ot=S-H*B,Nt=b-W*B,Y=C-H*D,ft=R-W*D,gt=L-H*z,Pt=U-W*z,ct=gt*ft-Pt*Y,Lt=ot*Pt-Nt*gt,me=Y*Nt-ft*ot;if(n){if(ct<0||Lt<0||me<0)return null}else if((ct<0||Lt<0||me<0)&&(ct>0||Lt>0||me>0))return null;let Qt=ct+Lt+me;if(Qt===0)return null;let re=it*(ct*B+Lt*D+me*z);return(Qt>0?re<0:re>0)?null:this.at(re/Qt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hu=new jt,ys=new hr,ra=new Mn,zu=new F,oa=new F,aa=new F,ca=new F,Qu=new F,Gu=new F,Vu=new F,la=new rt,ha=new rt,ua=new rt,Hl=new ce,fa=new ce,Ju=new F,da=new F,Ut=class extends Mi{constructor(t=new ue,e=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){fa.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(Hl.fromBufferAttribute(o[l],e),a?fa.addScaledVector(Hl,f):fa.addScaledVector(Hl.sub(i),f))}i.add(fa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),ys.copy(t.ray).recast(t.near),!(ra.containsPoint(ys.origin)===!1&&(ys.intersectSphere(ra,zu)===null||ys.origin.distanceToSquared(zu)>(t.far-t.near)**2))&&(Hu.copy(s).invert(),ys.copy(t.ray).applyMatrix4(Hu),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let A=u[p],m=o[A.materialIndex],_=Math.max(A.start,d.start),w=Math.min(a.count,Math.min(A.start+A.count,d.start+d.count));for(let M=_,E=w;M<E;M+=3){let g=a.getX(M),v=a.getX(M+1),y=a.getX(M+2);n=pa(this,m,t,i,l,h,f,g,v,y),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=A.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let A=p,m=x;A<m;A+=3){let _=a.getX(A),w=a.getX(A+1),M=a.getX(A+2);n=pa(this,o,t,i,l,h,f,_,w,M),n&&(n.faceIndex=Math.floor(A/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let A=u[p],m=o[A.materialIndex],_=Math.max(A.start,d.start),w=Math.min(c.count,Math.min(A.start+A.count,d.start+d.count));for(let M=_,E=w;M<E;M+=3){let g=M,v=M+1,y=M+2;n=pa(this,m,t,i,l,h,f,g,v,y),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=A.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let A=p,m=x;A<m;A+=3){let _=A,w=A+1,M=A+2;n=pa(this,o,t,i,l,h,f,_,w,M),n&&(n.faceIndex=Math.floor(A/3),e.push(n))}}}};function eA(r,t,e,i,n,s,o,a){let c;if(t.side===mi?c=i.intersectTriangle(o,s,n,!0,a):c=i.intersectTriangle(n,s,o,t.side===cs,a),c===null)return null;da.copy(a),da.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(da);return l<e.near||l>e.far?null:{distance:l,point:da.clone(),object:r}}function pa(r,t,e,i,n,s,o,a,c,l){r.getVertexAttribute("position",a,oa),r.getVertexAttribute("position",c,aa),r.getVertexAttribute("position",l,ca);let h=eA(r,t,e,i,oa,aa,ca,Ju);if(h){let f=new F;eo.getBarycoord(Ju,oa,aa,ca,f),n&&(r.getVertexAttribute("uv",a,la),r.getVertexAttribute("uv",c,ha),r.getVertexAttribute("uv",l,ua),h.uv=new rt().addScaledVector(la,f.x).addScaledVector(ha,f.y).addScaledVector(ua,f.z)),s&&(r.getVertexAttribute("uv1",a,la),r.getVertexAttribute("uv1",c,ha),r.getVertexAttribute("uv1",l,ua),h.uv1=new rt().addScaledVector(la,f.x).addScaledVector(ha,f.y).addScaledVector(ua,f.z)),o&&(r.getVertexAttribute("normal",a,Qu),r.getVertexAttribute("normal",c,Gu),r.getVertexAttribute("normal",l,Vu),h.normal=new F().addScaledVector(Qu,f.x).addScaledVector(Gu,f.y).addScaledVector(Vu,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new F,materialIndex:0};eo.getNormal(oa,aa,ca,u.normal),h.face=u,h.barycoord=f}return h}var Pi=class extends ui{constructor(t=null,e=1,i=1,n,s,o,a,c,l=Qe,h=Qe,f,u){super(null,o,a,c,l,h,n,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ge=class extends Me{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new jt,Wu=new jt,Aa=[],Ku=new wn,iA=new jt,zr=new Ut,Qr=new Mn,Ni=class extends Ut{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ge(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,iA)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xs),Ku.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xs),Qr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),t.ray.intersectsSphere(Qr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Xs),Wu.multiplyMatrices(i,Xs),zr.matrixWorld=Wu,zr.raycast(t,Aa);for(let o=0,a=Aa.length;o<a;o++){let c=Aa[o];c.instanceId=s,c.object=this,e.push(c)}Aa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ge(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pi(new Float32Array(n*this.count),n,this.count,_r,Ti));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Mn,nA=new rt(.5,.5),ma=new F,ns=class{constructor(t=new en,e=new en,i=new en,n=new en,s=new en,o=new en){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ji,i=!1){let n=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],u=s[6],d=s[7],p=s[8],x=s[9],A=s[10],m=s[11],_=s[12],w=s[13],M=s[14],E=s[15];if(n[0].setComponents(l-o,d-h,m-p,E-_).normalize(),n[1].setComponents(l+o,d+h,m+p,E+_).normalize(),n[2].setComponents(l+a,d+f,m+x,E+w).normalize(),n[3].setComponents(l-a,d-f,m-x,E-w).normalize(),i)n[4].setComponents(c,u,A,M).normalize(),n[5].setComponents(l-c,d-u,m-A,E-M).normalize();else if(n[4].setComponents(l-c,d-u,m-A,E-M).normalize(),e===Ji)n[5].setComponents(l+c,d+u,m+A,E+M).normalize();else if(e===sr)n[5].setComponents(c,u,A,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=nA.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ma.x=n.normal.x>0?t.max.x:t.min.x,ma.y=n.normal.y>0?t.max.y:t.min.y,ma.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yu=new jt,ka=class r{constructor(){this.coordinateSystem=Ji,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];Yu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new ns),i[n].setFromProjectionMatrix(Yu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ns),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var ur=class extends nn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new X(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ha=new F,za=new F,Xu=new jt,Gr=new hr,ga=new Mn,zl=new F,qu=new F,Qa=class extends Mi{constructor(t=new ue,e=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Ha.fromBufferAttribute(e,n-1),za.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ha.distanceTo(za);t.setAttribute("lineDistance",new It(i,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(n),ga.radius+=s,t.ray.intersectsSphere(ga)===!1)return;Xu.copy(n).invert(),Gr.copy(t.ray).applyMatrix4(Xu);let a=s/n.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,A=p-1;x<A;x+=l){let m=h.getX(x),_=h.getX(x+1),w=va(this,t,Gr,c,m,_,x);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(p-1),A=h.getX(d),m=va(this,t,Gr,c,x,A,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,A=p-1;x<A;x+=l){let m=va(this,t,Gr,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=va(this,t,Gr,c,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function va(r,t,e,i,n,s,o){let a=r.geometry.attributes.position;if(Ha.fromBufferAttribute(a,n),za.fromBufferAttribute(a,s),e.distanceSqToSegment(Ha,za,zl,qu)>i)return;zl.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(zl);if(!(l<t.near||l>t.far))return{distance:l,point:qu.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Zu=new F,ju=new F,so=class extends Qa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)Zu.fromBufferAttribute(e,n),ju.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Zu.distanceTo(ju);t.setAttribute("lineDistance",new It(i,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ga=class extends nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new X(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$u=new jt,Zl=new hr,xa=new Mn,wa=new F,ro=class extends Mi{constructor(t=new ue,e=new Ga){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(n),xa.radius+=s,t.ray.intersectsSphere(xa)===!1)return;$u.copy(n).invert(),Zl.copy(t.ray).applyMatrix4($u);let a=s/n.getMaxScaleOnAxis(),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=u,x=d;p<x;p++){let A=l.getX(p);wa.fromBufferAttribute(f,A),tf(wa,A,c,n,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,x=d;p<x;p++)wa.fromBufferAttribute(f,p),tf(wa,p,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function tf(r,t,e,i,n,s,o){let a=Zl.distanceSqToPoint(r);if(a<e){let c=new F;Zl.closestPointToPoint(r,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var oo=class extends ui{constructor(t=[],e=Jn,i,n,s,o,a,c,l,h){super(t,e,i,n,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yn=class extends ui{constructor(t,e,i,n,s,o,a,c,l){super(t,e,i,n,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hn=class extends ui{constructor(t,e,i=an,n,s,o,a=Qe,c=Qe,l,h=vn,f=1){if(h!==vn&&h!==bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,n,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ao=class extends Hn{constructor(t,e=an,i=Jn,n,s,o=Qe,a=Qe,c,l=vn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,s,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends ui{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ne=class r extends ue{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(f,2));function p(x,A,m,_,w,M,E,g,v,y,T){let S=M/v,b=E/y,B=M/2,C=E/2,R=g/2,D=v+1,L=y+1,U=0,z=0,H=new F;for(let W=0;W<L;W++){let it=W*b-C;for(let ot=0;ot<D;ot++){let Nt=ot*S-B;H[x]=Nt*_,H[A]=it*w,H[m]=R,l.push(H.x,H.y,H.z),H[x]=0,H[A]=0,H[m]=g>0?1:-1,h.push(H.x,H.y,H.z),f.push(ot/v),f.push(1-W/y),U+=1}}for(let W=0;W<y;W++)for(let it=0;it<v;it++){let ot=u+it+D*W,Nt=u+it+D*(W+1),Y=u+(it+1)+D*(W+1),ft=u+(it+1)+D*W;c.push(ot,Nt,ft),c.push(Nt,Y,ft),z+=6}a.addGroup(d,z,T),d+=z,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var lo=class r extends ue{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new F,h=new rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*n;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(a,3)),this.setAttribute("uv",new It(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ke=class r extends ue{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),s=Math.floor(s);let h=[],f=[],u=[],d=[],p=0,x=[],A=i/2,m=0;_(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new It(f,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function _(){let M=new F,E=new F,g=0,v=(e-t)/i;for(let y=0;y<=s;y++){let T=[],S=y/s,b=S*(e-t)+t;for(let B=0;B<=n;B++){let C=B/n,R=C*c+a,D=Math.sin(R),L=Math.cos(R);E.x=b*D,E.y=-S*i+A,E.z=b*L,f.push(E.x,E.y,E.z),M.set(D,v,L).normalize(),u.push(M.x,M.y,M.z),d.push(C,1-S),T.push(p++)}x.push(T)}for(let y=0;y<n;y++)for(let T=0;T<s;T++){let S=x[T][y],b=x[T+1][y],B=x[T+1][y+1],C=x[T][y+1];(t>0||T!==0)&&(h.push(S,b,C),g+=3),(e>0||T!==s-1)&&(h.push(b,B,C),g+=3)}l.addGroup(m,g,0),m+=g}function w(M){let E=p,g=new rt,v=new F,y=0,T=M===!0?t:e,S=M===!0?1:-1;for(let B=1;B<=n;B++)f.push(0,A*S,0),u.push(0,S,0),d.push(.5,.5),p++;let b=p;for(let B=0;B<=n;B++){let R=B/n*c+a,D=Math.cos(R),L=Math.sin(R);v.x=T*L,v.y=A*S,v.z=T*D,f.push(v.x,v.y,v.z),u.push(0,S,0),g.x=D*.5+.5,g.y=L*.5*S+.5,d.push(g.x,g.y),p++}for(let B=0;B<n;B++){let C=E+B,R=b+B;M===!0?h.push(R,R+1,C):h.push(R+1,R,C),y+=3}l.addGroup(m,y,M===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wi=class r extends Ke{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Va=class r extends ue{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];a(n),l(i),h(),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(s.slice(),3)),this.setAttribute("uv",new It(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new F,M=new F,E=new F;for(let g=0;g<e.length;g+=3)d(e[g+0],w),d(e[g+1],M),d(e[g+2],E),c(w,M,E,_)}function c(_,w,M,E){let g=E+1,v=[];for(let y=0;y<=g;y++){v[y]=[];let T=_.clone().lerp(M,y/g),S=w.clone().lerp(M,y/g),b=g-y;for(let B=0;B<=b;B++)B===0&&y===g?v[y][B]=T:v[y][B]=T.clone().lerp(S,B/b)}for(let y=0;y<g;y++)for(let T=0;T<2*(g-y)-1;T++){let S=Math.floor(T/2);T%2===0?(u(v[y][S+1]),u(v[y+1][S]),u(v[y][S])):(u(v[y][S+1]),u(v[y+1][S+1]),u(v[y+1][S]))}}function l(_){let w=new F;for(let M=0;M<s.length;M+=3)w.x=s[M+0],w.y=s[M+1],w.z=s[M+2],w.normalize().multiplyScalar(_),s[M+0]=w.x,s[M+1]=w.y,s[M+2]=w.z}function h(){let _=new F;for(let w=0;w<s.length;w+=3){_.x=s[w+0],_.y=s[w+1],_.z=s[w+2];let M=A(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;o.push(M,1-E)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let w=o[_+0],M=o[_+2],E=o[_+4],g=Math.max(w,M,E),v=Math.min(w,M,E);g>.9&&v<.1&&(w<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function d(_,w){let M=_*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function p(){let _=new F,w=new F,M=new F,E=new F,g=new rt,v=new rt,y=new rt;for(let T=0,S=0;T<s.length;T+=9,S+=6){_.set(s[T+0],s[T+1],s[T+2]),w.set(s[T+3],s[T+4],s[T+5]),M.set(s[T+6],s[T+7],s[T+8]),g.set(o[S+0],o[S+1]),v.set(o[S+2],o[S+3]),y.set(o[S+4],o[S+5]),E.copy(_).add(w).add(M).divideScalar(3);let b=A(E);x(g,S+0,_,b),x(v,S+2,w,b),x(y,S+4,M,b)}}function x(_,w,M,E){E<0&&_.x===1&&(o[w]=_.x-1),M.x===0&&M.z===0&&(o[w]=E/2/Math.PI+.5)}function A(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-o,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===o)return n/(s-1);let h=i[n],u=i[n+1]-h,d=(o-h)/u;return(n+d)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),c=e||(o.isVector2?new rt:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,n=[],s=[],o=[],a=new F,c=new jt;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),f=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(he(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(n[d],s[d])}if(e===!0){let d=Math.acos(he(s[0].dot(s[t]),-1,1));d/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(n[p],d*p)),o[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends Oi{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new rt){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ja=class extends fr{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ph(){let r=0,t=0,e=0,i=0;function n(s,o,a,c){r=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){n(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let u=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,n(o,a,u,d)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+i*a}}}var ef=new F,nf=new F,Ql=new Ph,Gl=new Ph,Vl=new Ph,dr=class extends Oi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new F){let i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=n[(a-1)%s]:(nf.subVectors(n[0],n[1]).add(n[0]),l=nf);let f=n[a%s],u=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(ef.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=ef),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),A=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),A<1e-4&&(A=x),Ql.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,x,A),Gl.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,x,A),Vl.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,x,A)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Gl.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Vl.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set(Ql.calc(c),Gl.calc(c),Vl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new F().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sf(r,t,e,i,n){let s=(i-t)*.5,o=(n-e)*.5,a=r*r,c=r*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*r+e}function sA(r,t){let e=1-r;return e*e*t}function rA(r,t){return 2*(1-r)*r*t}function oA(r,t){return r*r*t}function Kr(r,t,e,i){return sA(r,t)+rA(r,e)+oA(r,i)}function aA(r,t){let e=1-r;return e*e*e*t}function cA(r,t){let e=1-r;return 3*e*e*r*t}function lA(r,t){return 3*(1-r)*r*r*t}function hA(r,t){return r*r*r*t}function Yr(r,t,e,i,n){return aA(r,t)+cA(r,e)+lA(r,i)+hA(r,n)}var ho=class extends Oi{constructor(t=new rt,e=new rt,i=new rt,n=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new rt){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Yr(t,n.x,s.x,o.x,a.x),Yr(t,n.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends Oi{constructor(t=new F,e=new F,i=new F,n=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new F){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Yr(t,n.x,s.x,o.x,a.x),Yr(t,n.y,s.y,o.y,a.y),Yr(t,n.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends Oi{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pr=class extends Oi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Oi{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Kr(t,n.x,s.x,o.x),Kr(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Oi{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Kr(t,n.x,s.x,o.x),Kr(t,n.y,s.y,o.y),Kr(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),a=s-o,c=n[o===0?o:o-1],l=n[o],h=n[o>n.length-2?n.length-1:o+1],f=n[o>n.length-3?n.length-1:o+2];return i.set(sf(a,c.x,l.x,h.x,f.x),sf(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new rt().fromArray(n))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:dr,CubicBezierCurve:ho,CubicBezierCurve3:Wa,EllipseCurve:fr,LineCurve:uo,LineCurve3:pr,QuadraticBezierCurve:fo,QuadraticBezierCurve3:po,SplineCurve:Ao}),Ya=class extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Ka[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Es=class extends Ya{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new uo(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new fo(this.currentPoint.clone(),new rt(t,e),new rt(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){let a=new ho(this.currentPoint.clone(),new rt(t,e),new rt(i,n),new rt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ao(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,s,o,a,c),this}absellipse(t,e,i,n,s,o,a,c){let l=new fr(t,e,i,n,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bs=class extends Es{constructor(t){super(t),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Es().fromJSON(n))}return this}};function uA(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=$f(r,0,n,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=mA(r,t,s,e)),r.length>80*e){a=r[0],c=r[1];let h=a,f=c;for(let u=e;u<n;u+=e){let d=r[u],p=r[u+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return mo(s,o,e,a,c,l,0),o}function $f(r,t,e,i,n){let s;if(n===TA(r,t,e,i)>0)for(let o=t;o<e;o+=i)s=rf(o/i|0,r[o],r[o+1],s);else for(let o=e-i;o>=t;o-=i)s=rf(o/i|0,r[o],r[o+1],s);return s&&Ar(s,s.next)&&(vo(s),s=s.next),s}function Ts(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(Ar(e,e.next)||ze(e.prev,e,e.next)===0)){if(vo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function mo(r,t,e,i,n,s,o){if(!r)return;!o&&s&&MA(r,i,n,s);let a=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?dA(r,i,n,s):fA(r)){t.push(c.i,r.i,l.i),vo(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=pA(Ts(r),t),mo(r,t,e,i,n,s,2)):o===2&&AA(r,t,e,i,n,s):mo(Ts(r),t,e,i,n,s,1);break}}}function fA(r){let t=r.prev,e=r,i=r.next;if(ze(t,e,i)>=0)return!1;let n=t.x,s=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(n,s,o),f=Math.min(a,c,l),u=Math.max(n,s,o),d=Math.max(a,c,l),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Vr(n,a,s,c,o,l,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dA(r,t,e,i){let n=r.prev,s=r,o=r.next;if(ze(n,s,o)>=0)return!1;let a=n.x,c=s.x,l=o.x,h=n.y,f=s.y,u=o.y,d=Math.min(a,c,l),p=Math.min(h,f,u),x=Math.max(a,c,l),A=Math.max(h,f,u),m=jl(d,p,t,e,i),_=jl(x,A,t,e,i),w=r.prevZ,M=r.nextZ;for(;w&&w.z>=m&&M&&M.z<=_;){if(w.x>=d&&w.x<=x&&w.y>=p&&w.y<=A&&w!==n&&w!==o&&Vr(a,h,c,f,l,u,w.x,w.y)&&ze(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=A&&M!==n&&M!==o&&Vr(a,h,c,f,l,u,M.x,M.y)&&ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=x&&w.y>=p&&w.y<=A&&w!==n&&w!==o&&Vr(a,h,c,f,l,u,w.x,w.y)&&ze(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=A&&M!==n&&M!==o&&Vr(a,h,c,f,l,u,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function pA(r,t){let e=r;do{let i=e.prev,n=e.next.next;!Ar(i,n)&&ed(i,e,e.next,n)&&go(i,n)&&go(n,i)&&(t.push(i.i,e.i,n.i),vo(e),vo(e.next),e=r=n),e=e.next}while(e!==r);return Ts(e)}function AA(r,t,e,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&SA(o,a)){let c=id(o,a);o=Ts(o,o.next),c=Ts(c,c.next),mo(o,t,e,i,n,s,0),mo(c,t,e,i,n,s,0);return}a=a.next}o=o.next}while(o!==r)}function mA(r,t,e,i){let n=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,c=s<o-1?t[s+1]*i:r.length,l=$f(r,a,c,i,!1);l===l.next&&(l.steiner=!0),n.push(_A(l))}n.sort(gA);for(let s=0;s<n.length;s++)e=vA(n[s],e);return e}function gA(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function vA(r,t){let e=xA(r,t);if(!e)return t;let i=id(e,r);return Ts(i,i.next),Ts(e,e.next)}function xA(r,t){let e=t,i=r.x,n=r.y,s=-1/0,o;if(Ar(r,e))return e;do{if(Ar(r,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let f=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&td(n<l?i:s,n,c,l,n<l?s:i,n,e.x,e.y)){let f=Math.abs(n-e.y)/(i-e.x);go(e,r)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&wA(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function wA(r,t){return ze(r.prev,r,t.prev)<0&&ze(t.next,r,r.next)<0}function MA(r,t,e,i){let n=r;do n.z===0&&(n.z=jl(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,yA(n)}function yA(r){let t,e=1;do{let i=r,n;r=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,c--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=o}s.nextZ=null,e*=2}while(t>1);return r}function jl(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function _A(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function td(r,t,e,i,n,s,o,a){return(n-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(n-o)*(i-a)}function Vr(r,t,e,i,n,s,o,a){return!(r===o&&t===a)&&td(r,t,e,i,n,s,o,a)}function SA(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!EA(r,t)&&(go(r,t)&&go(t,r)&&bA(r,t)&&(ze(r.prev,r,t.prev)||ze(r,t.prev,t))||Ar(r,t)&&ze(r.prev,r,r.next)>0&&ze(t.prev,t,t.next)>0)}function ze(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Ar(r,t){return r.x===t.x&&r.y===t.y}function ed(r,t,e,i){let n=ya(ze(r,t,e)),s=ya(ze(r,t,i)),o=ya(ze(e,i,r)),a=ya(ze(e,i,t));return!!(n!==s&&o!==a||n===0&&Ma(r,e,t)||s===0&&Ma(r,i,t)||o===0&&Ma(e,r,i)||a===0&&Ma(e,t,i))}function Ma(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ya(r){return r>0?1:r<0?-1:0}function EA(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&ed(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function go(r,t){return ze(r.prev,r,r.next)<0?ze(r,t,r.next)>=0&&ze(r,r.prev,t)>=0:ze(r,t,r.prev)<0||ze(r,r.next,t)<0}function bA(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function id(r,t){let e=$l(r.i,r.x,r.y),i=$l(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function rf(r,t,e,i){let n=$l(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function vo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function $l(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function TA(r,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}var th=class{static triangulate(t,e,i=2){return uA(t,e,i)}},Ss=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];of(t),af(i,t);let o=t.length;e.forEach(of);for(let c=0;c<e.length;c++)n.push(o),o+=e[c].length,af(i,e[c]);let a=th.triangulate(i,n);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function of(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function af(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var mr=class r extends ue{constructor(t=new bs([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new It(n,3)),this.setAttribute("uv",new It(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,A=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:CA,w,M=!1,E,g,v,y;if(m){w=m.getSpacedPoints(h),M=!0,u=!1;let st=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,st),g=new F,v=new F,y=new F}u||(A=0,d=0,p=0,x=0);let T=a.extractPoints(l),S=T.shape,b=T.holes;!Ss.isClockWise(S)&&(S=S.reverse());for(let st=0,wt=b.length;st<wt;st++){let mt=b[st];Ss.isClockWise(mt)&&(b[st]=mt.reverse())}function C(st){let mt=10000000000000001e-36,Dt=st[0];for(let Et=1;Et<=st.length;Et++){let oe=Et%st.length,Gt=st[oe],de=Gt.x-Dt.x,ve=Gt.y-Dt.y,Ee=de*de+ve*ve,G=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Dt.x),Math.abs(Dt.y)),qe=mt*G*G;if(Ee<=qe){st.splice(oe,1),Et--;continue}Dt=Gt}}C(S),b.forEach(C);let R=b.length,D=S;for(let st=0;st<R;st++){let wt=b[st];S=S.concat(wt)}function L(st,wt,mt){return wt||Yt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(wt,mt)}let U=S.length;function z(st,wt,mt){let Dt,Et,oe,Gt=st.x-wt.x,de=st.y-wt.y,ve=mt.x-st.x,Ee=mt.y-st.y,G=Gt*Gt+de*de,qe=Gt*Ee-de*ve;if(Math.abs(qe)>Number.EPSILON){let pe=Math.sqrt(G),Pe=Math.sqrt(ve*ve+Ee*Ee),vt=wt.x-de/pe,Ve=wt.y+Gt/pe,Kt=mt.x-Ee/Pe,ee=mt.y+ve/Pe,N=((Kt-vt)*Ee-(ee-Ve)*ve)/(Gt*Ee-de*ve);Dt=vt+Gt*N-st.x,Et=Ve+de*N-st.y;let I=Dt*Dt+Et*Et;if(I<=2)return new rt(Dt,Et);oe=Math.sqrt(I/2)}else{let pe=!1;Gt>Number.EPSILON?ve>Number.EPSILON&&(pe=!0):Gt<-Number.EPSILON?ve<-Number.EPSILON&&(pe=!0):Math.sign(de)===Math.sign(Ee)&&(pe=!0),pe?(Dt=-de,Et=Gt,oe=Math.sqrt(G)):(Dt=Gt,Et=de,oe=Math.sqrt(G/2))}return new rt(Dt/oe,Et/oe)}let H=[];for(let st=0,wt=D.length,mt=wt-1,Dt=st+1;st<wt;st++,mt++,Dt++)mt===wt&&(mt=0),Dt===wt&&(Dt=0),H[st]=z(D[st],D[mt],D[Dt]);let W=[],it,ot=H.concat();for(let st=0,wt=R;st<wt;st++){let mt=b[st];it=[];for(let Dt=0,Et=mt.length,oe=Et-1,Gt=Dt+1;Dt<Et;Dt++,oe++,Gt++)oe===Et&&(oe=0),Gt===Et&&(Gt=0),it[Dt]=z(mt[Dt],mt[oe],mt[Gt]);W.push(it),ot=ot.concat(it)}let Nt;if(A===0)Nt=Ss.triangulateShape(D,b);else{let st=[],wt=[];for(let mt=0;mt<A;mt++){let Dt=mt/A,Et=d*Math.cos(Dt*Math.PI/2),oe=p*Math.sin(Dt*Math.PI/2)+x;for(let Gt=0,de=D.length;Gt<de;Gt++){let ve=L(D[Gt],H[Gt],oe);Lt(ve.x,ve.y,-Et),Dt===0&&st.push(ve)}for(let Gt=0,de=R;Gt<de;Gt++){let ve=b[Gt];it=W[Gt];let Ee=[];for(let G=0,qe=ve.length;G<qe;G++){let pe=L(ve[G],it[G],oe);Lt(pe.x,pe.y,-Et),Dt===0&&Ee.push(pe)}Dt===0&&wt.push(Ee)}}Nt=Ss.triangulateShape(st,wt)}let Y=Nt.length,ft=p+x;for(let st=0;st<U;st++){let wt=u?L(S[st],ot[st],ft):S[st];M?(v.copy(E.normals[0]).multiplyScalar(wt.x),g.copy(E.binormals[0]).multiplyScalar(wt.y),y.copy(w[0]).add(v).add(g),Lt(y.x,y.y,y.z)):Lt(wt.x,wt.y,0)}for(let st=1;st<=h;st++)for(let wt=0;wt<U;wt++){let mt=u?L(S[wt],ot[wt],ft):S[wt];M?(v.copy(E.normals[st]).multiplyScalar(mt.x),g.copy(E.binormals[st]).multiplyScalar(mt.y),y.copy(w[st]).add(v).add(g),Lt(y.x,y.y,y.z)):Lt(mt.x,mt.y,f/h*st)}for(let st=A-1;st>=0;st--){let wt=st/A,mt=d*Math.cos(wt*Math.PI/2),Dt=p*Math.sin(wt*Math.PI/2)+x;for(let Et=0,oe=D.length;Et<oe;Et++){let Gt=L(D[Et],H[Et],Dt);Lt(Gt.x,Gt.y,f+mt)}for(let Et=0,oe=b.length;Et<oe;Et++){let Gt=b[Et];it=W[Et];for(let de=0,ve=Gt.length;de<ve;de++){let Ee=L(Gt[de],it[de],Dt);M?Lt(Ee.x,Ee.y+w[h-1].y,w[h-1].x+mt):Lt(Ee.x,Ee.y,f+mt)}}}gt(),Pt();function gt(){let st=n.length/3;if(u){let wt=0,mt=U*wt;for(let Dt=0;Dt<Y;Dt++){let Et=Nt[Dt];me(Et[2]+mt,Et[1]+mt,Et[0]+mt)}wt=h+A*2,mt=U*wt;for(let Dt=0;Dt<Y;Dt++){let Et=Nt[Dt];me(Et[0]+mt,Et[1]+mt,Et[2]+mt)}}else{for(let wt=0;wt<Y;wt++){let mt=Nt[wt];me(mt[2],mt[1],mt[0])}for(let wt=0;wt<Y;wt++){let mt=Nt[wt];me(mt[0]+U*h,mt[1]+U*h,mt[2]+U*h)}}i.addGroup(st,n.length/3-st,0)}function Pt(){let st=n.length/3,wt=0;ct(D,wt),wt+=D.length;for(let mt=0,Dt=b.length;mt<Dt;mt++){let Et=b[mt];ct(Et,wt),wt+=Et.length}i.addGroup(st,n.length/3-st,1)}function ct(st,wt){let mt=st.length;for(;--mt>=0;){let Dt=mt,Et=mt-1;Et<0&&(Et=st.length-1);for(let oe=0,Gt=h+A*2;oe<Gt;oe++){let de=U*oe,ve=U*(oe+1),Ee=wt+Dt+de,G=wt+Et+de,qe=wt+Et+ve,pe=wt+Dt+ve;Qt(Ee,G,qe,pe)}}}function Lt(st,wt,mt){c.push(st),c.push(wt),c.push(mt)}function me(st,wt,mt){re(st),re(wt),re(mt);let Dt=n.length/3,Et=_.generateTopUV(i,n,Dt-3,Dt-2,Dt-1);ge(Et[0]),ge(Et[1]),ge(Et[2])}function Qt(st,wt,mt,Dt){re(st),re(wt),re(Dt),re(wt),re(mt),re(Dt);let Et=n.length/3,oe=_.generateSideWallUV(i,n,Et-6,Et-3,Et-2,Et-1);ge(oe[0]),ge(oe[1]),ge(oe[3]),ge(oe[1]),ge(oe[2]),ge(oe[3])}function re(st){n.push(c[st*3+0]),n.push(c[st*3+1]),n.push(c[st*3+2])}function ge(st){s.push(st.x),s.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return BA(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Ka[n.type]().fromJSON(n)),new r(i,t.options)}},CA={generateTopUV:function(r,t,e,i,n){let s=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[n*3],h=t[n*3+1];return[new rt(s,o),new rt(a,c),new rt(l,h)]},generateSideWallUV:function(r,t,e,i,n,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[n*3],d=t[n*3+1],p=t[n*3+2],x=t[s*3],A=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new rt(o,1-c),new rt(l,1-f),new rt(u,1-p),new rt(x,1-m)]:[new rt(a,1-c),new rt(h,1-f),new rt(d,1-p),new rt(A,1-m)]}};function BA(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zn=class r extends Va{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Be=class r extends ue{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,f=t/a,u=e/c,d=[],p=[],x=[],A=[];for(let m=0;m<h;m++){let _=m*u-o;for(let w=0;w<l;w++){let M=w*f-s;p.push(M,-_,0),x.push(0,0,1),A.push(w/a),A.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let w=_+l*m,M=_+l*(m+1),E=_+1+l*(m+1),g=_+1+l*m;d.push(w,M,g),d.push(M,E,g)}this.setIndex(d),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},xo=class r extends ue{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],c=[],l=[],h=[],f=t,u=(e-t)/n,d=new F,p=new rt;for(let x=0;x<=n;x++){for(let A=0;A<=i;A++){let m=s+A/i*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<n;x++){let A=x*(i+1);for(let m=0;m<i;m++){let _=m+A,w=_,M=_+i+1,E=_+i+2,g=_+1;a.push(w,M,g),a.push(M,E,g)}}this.setIndex(a),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qn=class r extends ue{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new F,u=new F,d=[],p=[],x=[],A=[];for(let m=0;m<=i;m++){let _=[],w=m/i,M=o+w*a,E=t*Math.cos(M),g=Math.sqrt(t*t-E*E),v=0;m===0&&o===0?v=.5/e:m===i&&c===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){let T=y/e,S=n+T*s;f.x=-g*Math.cos(S),f.y=E,f.z=g*Math.sin(S),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),A.push(T+v,1-w),_.push(l++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let w=h[m][_+1],M=h[m][_],E=h[m+1][_],g=h[m+1][_+1];(m!==0||o>0)&&d.push(w,M,g),(m!==i-1||c<Math.PI)&&d.push(M,E,g)}this.setIndex(d),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ss=class r extends ue{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],h=[],f=[],u=new F,d=new F,p=new F;for(let x=0;x<=i;x++){let A=o+x/i*a;for(let m=0;m<=n;m++){let _=m/n*s;d.x=(t+e*Math.cos(A))*Math.cos(_),d.y=(t+e*Math.cos(A))*Math.sin(_),d.z=e*Math.sin(A),l.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/n),f.push(x/i)}}for(let x=1;x<=i;x++)for(let A=1;A<=n;A++){let m=(n+1)*x+A-1,_=(n+1)*(x-1)+A-1,w=(n+1)*(x-1)+A,M=(n+1)*x+A;c.push(m,_,M),c.push(_,w,M)}this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var gr=class r extends ue{constructor(t=new po(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new rt,h=new F,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new It(f,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function x(){for(let w=0;w<e;w++)A(w);A(s===!1?e:0),_(),m()}function A(w){h=t.getPointAt(w/e,h);let M=o.normals[w],E=o.binormals[w];for(let g=0;g<=n;g++){let v=g/n*Math.PI*2,y=Math.sin(v),T=-Math.cos(v);c.x=T*M.x+y*E.x,c.y=T*M.y+y*E.y,c.z=T*M.z+y*E.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let M=1;M<=n;M++){let E=(n+1)*(w-1)+(M-1),g=(n+1)*w+(M-1),v=(n+1)*w+M,y=(n+1)*(w-1)+M;p.push(E,g,y),p.push(g,v,y)}}function _(){for(let w=0;w<=e;w++)for(let M=0;M<=n;M++)l.x=w/e,l.y=M/n,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ls(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(cf(n))n.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(cf(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Si(r){let t={};for(let e=0;e<r.length;e++){let i=Ls(r[e]);for(let n in i)t[n]=i[n]}return t}function cf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function RA(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Dh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Us={clone:Ls,merge:Si},IA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IA,this.fragmentShader=PA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=RA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new X().setHex(n.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new F().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ce().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xa=class extends Xt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ki=class extends nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new X(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ti=class extends nn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qa=class extends nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function _a(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var rs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends rs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xl:s=t,a=2*e-i;break;case ql:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Xl:o=t,c=2*i-e;break;case ql:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),x=p*p,A=x*p,m=-u*A+2*u*x-u*p,_=(1+u)*A+(-1.5-2*u)*x+(-.5+u)*p+1,w=(-1-d)*A+(1.5+d)*x+.5*p,M=d*A-d*x;for(let E=0;E!==a;++E)s[E]=m*o[h+E]+_*o[l+E]+w*o[c+E]+M*o[f+E];return s}},$a=class extends rs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*f+o[c+u]*h;return s}},tc=class extends rs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ec=class extends rs{interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(n-e),x=1-p;for(let A=0;A!==a;++A)s[A]=o[l+A]*x+o[c+A]*p;return s}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[l+p],A=o[c+p],m=d*u+p*2,_=f[m],w=f[m+1],M=t*u+p*2,E=h[M],g=h[M+1],v=LA(i,e,_,E,n);s[p]=nd(v,x,w,g,A)}return s}};function nd(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function DA(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function LA(r,t,e,i,n){let s=(r-t)/(n-t);for(let o=0;o<8;o++){let a=nd(s,t,e,i,n)-r;if(Math.abs(a)<1e-10)break;let c=DA(s,t,e,i,n);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var ki=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),_a(t.settings)&&(i.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ec(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case Ua:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break;case Kl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;_a(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;_a(this.settings)&&(hf(this.settings.inTangents,t),hf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Yt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Yt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&yp(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){Yt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ta,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,_a(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lf(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function hf(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=Ua;var os=class extends ki{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Xr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends ki{constructor(t,e,i,n){super(t,e,i,n)}};ic.prototype.ValueTypeName="color";var nc=class extends ki{constructor(t,e,i,n){super(t,e,i,n)}};nc.prototype.ValueTypeName="number";var sc=class extends rs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)$e.slerpFlat(s,0,o,l-a,o,l,c);return s}},wo=class extends ki{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends ki{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Xr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends ki{constructor(t,e,i,n){super(t,e,i,n)}};rc.prototype.ValueTypeName="vector";var is={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(uf(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!uf(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function uf(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var oc=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sd=new oc,Cs=class{constructor(t){this.manager=t!==void 0?t:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=new WeakMap,ac=class extends Cs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=is.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=Zs.get(o);f===void 0&&(f=[],Zs.set(o,f)),f.push({onLoad:e,onError:n})}return o}let a=rr("img");function c(){h(),e&&e(this);let f=Zs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Zs.delete(this),s.manager.itemEnd(t)}function l(f){h(),n&&n(f),is.remove(`image:${t}`);let u=Zs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Zs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),is.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var sn=class extends Cs{constructor(t){super(t)}load(t,e,i,n){let s=new ui,o=new ac(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},vr=class extends Mi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new X(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Bs=class extends vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jl=new jt,ff=new F,df=new F,Mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ff.setFromMatrixPosition(t.matrixWorld),e.position.copy(ff),df.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(df),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Jl,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=n?n.z/s.x:1,a=n?n.w/s.y:1,c=n?n.x/s.x:0,l=n?n.y/s.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sa=new F,Ea=new $e,pn=new F,yo=class extends Mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,Ea,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ea,pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Sa,Ea,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ea,pn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},es=new F,pf=new rt,Af=new rt,hi=class extends yo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,pf,Af),e.subVectors(Af,pf)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var eh=class extends Mo{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0}},_n=class extends vr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Gn=class extends yo{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ih=class extends Mo{constructor(){super(new Gn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mi.DEFAULT_UP),this.updateMatrix(),this.target=new Mi,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ai=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Wl=new WeakMap,_o=class extends Cs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Vt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Vt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=is.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{Wl.has(o)===!0?(n&&n(Wl.get(o)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(l),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return is.add(`image-bitmap:${t}`,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){n&&n(l),Wl.set(c,l),is.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});is.add(`image-bitmap:${t}`,c),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var js=-90,$s=1,xr=class extends Mi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new hi(js,$s,t,e);n.layers=this.layers,this.add(n);let s=new hi(js,$s,t,e);s.layers=this.layers,this.add(s);let o=new hi(js,$s,t,e);o.layers=this.layers,this.add(o);let a=new hi(js,$s,t,e);a.layers=this.layers,this.add(a);let c=new hi(js,$s,t,e);c.layers=this.layers,this.add(c);let l=new hi(js,$s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let A=!1;t.isWebGLRenderer===!0?A=t.state.buffers.depth.getReversed():A=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},cc=class extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},So=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=UA.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function UA(){this._document.hidden===!1&&this.reset()}var Lh="\\[\\]\\.:\\/",FA=new RegExp("["+Lh+"]","g"),Uh="[^"+Lh+"]",NA="[^"+Lh.replace("\\.","")+"]",OA=/((?:WC+[\/:])*)/.source.replace("WC",Uh),kA=/(WCOD+)?/.source.replace("WCOD",NA),HA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),zA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),QA=new RegExp("^"+OA+kA+HA+zA+"$"),GA=["material","materials","bones","map"],ba=["__proto__","constructor","prototype"],nh=class{constructor(t,e,i){let n=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(FA,"")}static parseTrackName(t){let e=QA.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);GA.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ba.includes(i)||ba.includes(e.objectIndex)||ba.includes(n)||ba.includes(s)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=nh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hx=new Float32Array(1);var zh=class zh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};zh.prototype.isMatrix2=!0;var sh=zh;var Nn=VA();function VA(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,n[c]=24,n[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,n[c]=-l-1,n[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,n[c]=13,n[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,n[c]=24,n[c|256]=24):(i[c]=31744,i[c|256]=64512,n[c]=13,n[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:o,offsetTable:a}}function JA(r){Math.abs(r)>65504&&Vt("DataUtils.toHalfFloat(): Value out of range."),r=he(r,-65504,65504),Nn.floatView[0]=r;let t=Nn.uint32View[0],e=t>>23&511;return Nn.baseTable[e]+((t&8388607)>>Nn.shiftTable[e])}function WA(r){let t=r>>10;return Nn.uint32View[0]=Nn.mantissaTable[Nn.offsetTable[t]+(r&1023)]+Nn.exponentTable[t],Nn.floatView[0]}var wr=class{static toHalfFloat(t){return JA(t)}static fromHalfFloat(t){return WA(t)}};function Fh(r,t,e,i){let n=KA(i);switch(e){case Mh:return r*t;case _r:return r*t/n.components*n.byteLength;case mc:return r*t/n.components*n.byteLength;case fs:return r*t*2/n.components*n.byteLength;case gc:return r*t*2/n.components*n.byteLength;case yh:return r*t*3/n.components*n.byteLength;case si:return r*t*4/n.components*n.byteLength;case vc:return r*t*4/n.components*n.byteLength;case Bo:case Ro:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Io:case Po:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case wc:case yc:return Math.max(r,16)*Math.max(t,8)/4;case xc:case Mc:return Math.max(r,8)*Math.max(t,8)/2;case _c:case Sc:case bc:case Tc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ec:case Do:case Cc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Vc:case Jc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Wc:case Kc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Lo:case Yc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function KA(r){switch(r){case _i:case gh:return{byteLength:1,components:1};case yr:case vh:case Ye:return{byteLength:2,components:1};case pc:case Ac:return{byteLength:2,components:4};case an:case dc:case Ti:return{byteLength:4,components:1};case xh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bd(){let r=null,t=!1,e=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function XA(r){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,h){let f=l.array,u=l.updateRanges;if(r.bindBuffer(h,c),u.length===0)r.bufferSubData(h,0,f);else{u.sort(n);let d=0;for(let p=1;p<u.length;p++){let x=u[d],A=u[p];A.start<=x.start+x.count+1?x.count=Math.max(x.count,A.start+A.count-x.start):(++d,u[d]=A)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let A=u[p];r.bufferSubData(h,A.start*f.BYTES_PER_ELEMENT,f,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(r.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:s,remove:o,update:a}}var qA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZA=`#ifdef USE_ALPHAHASH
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
#endif`,jA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$A=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zm=`#ifdef USE_ANISOTROPY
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
#endif`,Qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wm=`PhysicalMaterial material;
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
#endif`,Km=`uniform sampler2D dfgLUT;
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
}`,Ym=`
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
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
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L0=`float getShadowMask() {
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform float backgroundBlurriness;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,ng=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,mg=`#define NORMAL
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
}`,gg=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,xg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,yg=`#define TOON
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
}`,_g=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,bg=`uniform vec3 color;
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
}`,Tg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:qA,alphahash_pars_fragment:ZA,alphamap_fragment:jA,alphamap_pars_fragment:$A,alphatest_fragment:tm,alphatest_pars_fragment:em,aomap_fragment:im,aomap_pars_fragment:nm,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:om,beginnormal_vertex:am,bsdfs:cm,iridescence_fragment:lm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:pm,color_fragment:Am,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:vm,common:xm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Mm,displacementmap_vertex:ym,emissivemap_fragment:_m,emissivemap_pars_fragment:Sm,colorspace_fragment:Em,colorspace_pars_fragment:bm,envmap_fragment:Tm,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Bm,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:zm,envmap_vertex:Im,fog_vertex:Pm,fog_pars_vertex:Dm,fog_fragment:Lm,fog_pars_fragment:Um,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:km,lights_pars_begin:Hm,lights_toon_fragment:Qm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Vm,lights_phong_pars_fragment:Jm,lights_physical_fragment:Wm,lights_physical_pars_fragment:Km,lights_fragment_begin:Ym,lights_fragment_maps:Xm,lights_fragment_end:qm,lightprobes_pars_fragment:Zm,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:i0,map_pars_fragment:n0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:c0,morphcolor_vertex:l0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:f0,normal_fragment_begin:d0,normal_fragment_maps:p0,normal_pars_fragment:A0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:y0,opaque_fragment:_0,packing:S0,premultiplied_alpha_fragment:E0,project_vertex:b0,dithering_fragment:T0,dithering_pars_fragment:C0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:P0,shadowmap_vertex:D0,shadowmask_pars_fragment:L0,skinbase_vertex:U0,skinning_pars_vertex:F0,skinning_vertex:N0,skinnormal_vertex:O0,specularmap_fragment:k0,specularmap_pars_fragment:H0,tonemapping_fragment:z0,tonemapping_pars_fragment:Q0,transmission_fragment:G0,transmission_pars_fragment:V0,uv_pars_fragment:J0,uv_pars_vertex:W0,uv_vertex:K0,worldpos_vertex:Y0,background_vert:X0,background_frag:q0,backgroundCube_vert:Z0,backgroundCube_frag:j0,cube_vert:$0,cube_frag:tg,depth_vert:eg,depth_frag:ig,distance_vert:ng,distance_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:cg,meshbasic_vert:lg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:fg,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:Ag,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:vg,meshphysical_vert:xg,meshphysical_frag:wg,meshtoon_vert:Mg,meshtoon_frag:yg,points_vert:_g,points_frag:Sg,shadow_vert:Eg,shadow_frag:bg,sprite_vert:Tg,sprite_frag:Cg},ko=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new oo(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ne(5,5,5),s=new Xt({name:"CubemapFromEquirect",uniforms:Ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mi,blending:on});s.uniforms.tEquirect.value=e;let o=new Ut(n,s),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=ke),new xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Zc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Ut(new ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Jn||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=od(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jc(r,t,e){return new ko(r,{minFilter:Yi,generateMipmaps:t,type:Ye,colorSpace:qr,depthBuffer:e})}function Tr(r,t,e){return new Xt({name:r,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:mi,blending:on,depthTest:!1,depthWrite:!1})}function rd(r){return Tr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function od(r){return Tr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bg=256,ad=256,Rg=512,Vh=class{constructor(t){this._cubeMapGenerator=new Zc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(Fo(6/s),16),Bg),a=Math.min(2*o,ad),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=jc(o,!1,!1),i.texture.minFilter=ke);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ig());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Jn||t.mapping===us?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Fo(n),ad),Rg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jc(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ig(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Bt={common:{diffuse:{value:new X(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new X(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new X(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Cn={basic:{uniforms:Si([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Si([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Si([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Si([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Si([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new X(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Si([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Si([Bt.points,Bt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Si([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Si([Bt.common,Bt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Si([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Si([Bt.sprite,Bt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Si([Bt.common,Bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Si([Bt.lights,Bt.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Cn.physical={uniforms:Si([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Xc={r:0,b:0,g:0},Pg=new jt,Td=new ie;Td.set(-1,0,0,0,1,0,0,0,1);function Dg(r,t,e,i,n,s){let o=new X(0),a=n===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,p=null;function x(E){let g=E.isScene===!0?E.background:null;if(g&&g.isTexture){let v=g.mapping;(v===Jn||v===us||v===To||v===Co)&&E.backgroundBlurriness>0&&g.isPMREMTexture===!1?g=A(E):g=t.get(g)}return g}function A(E){let g=E.background,v=d.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(E,v));let y=E.backgroundBlurriness;if(v.texture!==g||v.version!==g.pmremVersion||v.blurriness!==y){let T=g.image;if(!(T&&(g.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new Vh(r)),v.renderTarget=p.fromTexture(g,y,v.renderTarget),v.texture!==g&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),g.addEventListener("dispose",v.onTextureDispose),v.texture=g),v.version=g.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function m(E){let g=!1,v=x(E);v===null?w(o,a):v&&v.isColor&&(w(v,1),g=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||g)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(E,g){let v=x(g);v&&v.isCubeTexture?(l===void 0&&(l=new Ut(new ne(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Ls(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(g.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Td),l.material.toneMapped=we.getTransfer(v.colorSpace)!==Ce,(h!==v||f!==v.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ut(new Be(2,2),new Xt({name:"BackgroundMaterial",uniforms:Ls(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=we.getTransfer(v.colorSpace)!==Ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function w(E,g){E.getRGB(Xc,Dh(r)),e.buffers.color.setClear(Xc.r,Xc.g,Xc.b,g,s)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,g=1){o.set(E),a=g,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:m,addToRenderList:_,dispose:M}}function Lg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,o=!1;function a(b,B,C,R,D){let L=!1,U=f(b,R,C,B);s!==U&&(s=U,l(s.object)),L=d(b,R,C,D),L&&p(b,R,C,D),D!==null&&t.update(D,r.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,M(b,B,C,R),D!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return r.createVertexArray()}function l(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function f(b,B,C,R){let D=R.wireframe===!0,L=i[B.id];L===void 0&&(L={},i[B.id]=L);let U=b.isInstancedMesh===!0?b.id:0,z=L[U];z===void 0&&(z={},L[U]=z);let H=z[C.id];H===void 0&&(H={},z[C.id]=H);let W=H[D];return W===void 0&&(W=u(c()),H[D]=W),W}function u(b){let B=[],C=[],R=[];for(let D=0;D<e;D++)B[D]=0,C[D]=0,R[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:C,attributeDivisors:R,object:b,attributes:{},index:null}}function d(b,B,C,R){let D=s.attributes,L=B.attributes,U=0,z=C.getAttributes();for(let H in z)if(z[H].location>=0){let it=D[H],ot=L[H];if(ot===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),it===void 0||it.attribute!==ot||ot&&it.data!==ot.data)return!0;U++}return s.attributesNum!==U||s.index!==R}function p(b,B,C,R){let D={},L=B.attributes,U=0,z=C.getAttributes();for(let H in z)if(z[H].location>=0){let it=L[H];it===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(it=b.instanceColor));let ot={};ot.attribute=it,it&&it.data&&(ot.data=it.data),D[H]=ot,U++}s.attributes=D,s.attributesNum=U,s.index=R}function x(){let b=s.newAttributes;for(let B=0,C=b.length;B<C;B++)b[B]=0}function A(b){m(b,0)}function m(b,B){let C=s.newAttributes,R=s.enabledAttributes,D=s.attributeDivisors;C[b]=1,R[b]===0&&(r.enableVertexAttribArray(b),R[b]=1),D[b]!==B&&(r.vertexAttribDivisor(b,B),D[b]=B)}function _(){let b=s.newAttributes,B=s.enabledAttributes;for(let C=0,R=B.length;C<R;C++)B[C]!==b[C]&&(r.disableVertexAttribArray(C),B[C]=0)}function w(b,B,C,R,D,L,U){U===!0?r.vertexAttribIPointer(b,B,C,D,L):r.vertexAttribPointer(b,B,C,R,D,L)}function M(b,B,C,R){x();let D=R.attributes,L=C.getAttributes(),U=B.defaultAttributeValues;for(let z in L){let H=L[z];if(H.location>=0){let W=D[z];if(W===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),W!==void 0){let it=W.normalized,ot=W.itemSize,Nt=t.get(W);if(Nt===void 0)continue;let Y=Nt.buffer,ft=Nt.type,gt=Nt.bytesPerElement,Pt=ft===r.INT||ft===r.UNSIGNED_INT||W.gpuType===dc;if(W.isInterleavedBufferAttribute){let ct=W.data,Lt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,me=W.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Qt=0;Qt<H.locationSize;Qt++)m(H.location+Qt,ct.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Qt=0;Qt<H.locationSize;Qt++)A(H.location+Qt);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Qt=0;Qt<H.locationSize;Qt++)w(H.location+Qt,ot/H.locationSize,ft,it,Lt*gt,(me+ot/H.locationSize*Qt)*gt,Pt)}else{if(W.isInstancedBufferAttribute){for(let ct=0;ct<H.locationSize;ct++)m(H.location+ct,W.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ct=0;ct<H.locationSize;ct++)A(H.location+ct);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let ct=0;ct<H.locationSize;ct++)w(H.location+ct,ot/H.locationSize,ft,it,ot*gt,ot/H.locationSize*ct*gt,Pt)}}else if(U!==void 0){let it=U[z];if(it!==void 0)switch(it.length){case 2:r.vertexAttrib2fv(H.location,it);break;case 3:r.vertexAttrib3fv(H.location,it);break;case 4:r.vertexAttrib4fv(H.location,it);break;default:r.vertexAttrib1fv(H.location,it)}}}}_()}function E(){T();for(let b in i){let B=i[b];for(let C in B){let R=B[C];for(let D in R){let L=R[D];for(let U in L)h(L[U].object),delete L[U];delete R[D]}}delete i[b]}}function g(b){if(i[b.id]===void 0)return;let B=i[b.id];for(let C in B){let R=B[C];for(let D in R){let L=R[D];for(let U in L)h(L[U].object),delete L[U];delete R[D]}}delete i[b.id]}function v(b){for(let B in i){let C=i[B];for(let R in C){let D=C[R];if(D[b.id]===void 0)continue;let L=D[b.id];for(let U in L)h(L[U].object),delete L[U];delete D[b.id]}}}function y(b){for(let B in i){let C=i[B],R=b.isInstancedMesh===!0?b.id:0,D=C[R];if(D!==void 0){for(let L in D){let U=D[L];for(let z in U)h(U[z].object),delete U[z];delete D[L]}delete C[R],Object.keys(C).length===0&&delete i[B]}}}function T(){S(),o=!0,s!==n&&(s=n,l(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:g,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:A,disableUnusedAttributes:_}}function Ug(r,t,e){let i;function n(c){i=c}function s(c,l){r.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(r.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Fg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(v){return!(v!==si&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let y=v===Ye&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==_i&&v!==Ti&&!y&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Vt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),A=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),g=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:A,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:E,samples:g}}function Ng(r){let t=this,e=null,i=0,n=!1,s=!1,o=new en,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,A=f.clipShadows,m=r.get(f);if(!n||p===null||p.length===0||s&&!A)s?h(null):l();else{let _=s?0:i,w=_*4,M=m.clippingState||null;c.value=M,M=h(p,u,w,d);for(let E=0;E!==w;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,A=null;if(x!==0){if(A=c.value,p!==!0||A===null){let m=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(A===null||A.length<m)&&(A=new Float32Array(m));for(let w=0,M=d;w!==x;++w,M+=4)o.copy(f[w]).applyMatrix4(_,a),o.normal.toArray(A,M),A[M+3]=o.constant}c.value=A,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,A}}var cd=256,Og=3,kg=20,Cd=256,Bd=16,Hg=3,zg=new F,Qg=new X,Er=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:o=256,position:a=zg}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Qg));let A=new xr(i,n,h);return A.position.copy(a),A.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cd,Fo(t))}_fromTexture(t,e){t.mapping===Jn||t.mapping===us?this._setSize(t.image.length===0?cd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=jc(t,!1,!1),i=Math.log2(t)-Og;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gg(),this._integrationMaterial=Vg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Bd);for(let o=0;o<=i;o++){let a=r.lodToRoughness(o,i);if(o>i-Hg)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Cd*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jg());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function Gg(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cd}u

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
	`)}function Vg(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bd}},`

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
	`)}function Jg(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kg}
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
	`)}function Wg(r){let t=new WeakMap,e=new WeakMap,i=null;function n(u,d=!1){return u==null?null:d?o(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===To||d===Co)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ko(p.height);return x.fromEquirectangularTexture(r,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===To||d===Co,x=d===Jn||d===us;if(p||x){let A=e.get(u),m=A!==void 0?A.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Er(r)),A=p?i.fromEquirectangular(u,A):i.fromCubemap(u,A),A.texture.pmremVersion=u.pmremVersion,e.set(u,A),A.texture;if(A!==void 0)return A.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&c(_)?(i===null&&(i=new Er(r)),A=p?i.fromEquirectangular(u):i.fromCubemap(u),A.texture.pmremVersion=u.pmremVersion,e.set(u,A),u.addEventListener("dispose",h),A.texture):null}}}return u}function a(u,d){return d===To?u.mapping=Jn:d===Co&&(u.mapping=us),u}function c(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function l(u){let d=u.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function Kg(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&mn("WebGLRenderer: "+i+" extension not supported."),n}}}function Yg(r,t,e,i){let n={},s=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let A in p.attributes)t.remove(p.attributes[A]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",a),n[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let A in x)t.update(x[A],r.ARRAY_BUFFER)}function f(p){let x=p.index,A=p.attributes.position,m=0;if(A===void 0)return;let _=x!==null?x.count:A.count-1,w=A.count>=65535?no:io,M=new w(Math.ceil(_/3)*6,1),E=M.array;if(x!==null){let v=x.array;m=x.version;for(let y=0,T=0;y<_;y+=3){let S=v[y+0],b=v[y+1],B=v[y+2];E[T++]=S,E[T++]=b,E[T++]=b,E[T++]=B,E[T++]=B,E[T++]=S}}else{m=A.version;for(let v=0,y=0;v<_;v+=3){let T=v+0,S=v+1,b=v+2;E[y++]=T,E[y++]=S,E[y++]=S,E[y++]=b,E[y++]=b,E[y++]=T}}M.version=m;let g=s.get(p);g&&t.remove(g),s.set(p,M)}function u(p){let x=s.get(p);if(x){let A=p.index;A!==null&&x.version<A.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in n){let x=n[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function Xg(r,t,e){let i;function n(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,u){r.drawElements(i,u,s,f*o),e.update(u,i,1)}function l(f,u,d){d!==0&&(r.drawElementsInstanced(i,u,s,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,d);let x=0;for(let A=0;A<d;A++)x+=u[A];e.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function qg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Zg(r,t,e){let i=new WeakMap,n=new ce;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let T=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,A=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let M=a.attributes.position.count*w,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let g=new Float32Array(M*E*4*f),v=new jr(g,M,E,f);v.type=Ti,v.needsUpdate=!0;let y=w*4;for(let S=0;S<f;S++){let b=A[S],B=m[S],C=_[S],R=M*E*4*S;for(let D=0;D<b.count;D++){let L=D*y;d===!0&&(n.fromBufferAttribute(b,D),g[R+L+0]=n.x,g[R+L+1]=n.y,g[R+L+2]=n.z,g[R+L+3]=0),p===!0&&(n.fromBufferAttribute(B,D),g[R+L+4]=n.x,g[R+L+5]=n.y,g[R+L+6]=n.z,g[R+L+7]=0),x===!0&&(n.fromBufferAttribute(C,D),g[R+L+8]=n.x,g[R+L+9]=n.y,g[R+L+10]=n.z,g[R+L+11]=C.itemSize===4?n.w:1)}}u={count:f,texture:v,size:new rt(M,E)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",p),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function jg(r,t,e,i,n){let s=new WeakMap;function o(l){let h=n.render.frame,f=l.geometry,u=t.get(l,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var $g={[ch]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function t1(r,t,e,i,n,s){let o=new We(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ue;h.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new It([0,2,0,0,2,0],2));let f=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ut(h,f),d=new Gn(-1,1,1,-1,0,1),p=null,x=null,A=!1,m,_=null,w=[],M=!1,E=performance.now();this.setSize=function(g,v){o.setSize(g,v),a!==null&&a.setSize(g,v),c!==null&&c.setSize(g,v);for(let y=0;y<w.length;y++){let T=w[y];T.setSize&&T.setSize(g,v)}},this.setEffects=function(g){w=g,M=w.length>0&&w[0].isRenderPass===!0;let v=o.width,y=o.height;w.length>0&&a===null&&(a=new We(v,y,{type:Ye,depthBuffer:!1,stencilBuffer:!1}),c=new We(v,y,{type:Ye,depthBuffer:!1,stencilBuffer:!1}));let T=n===!0&&w.some(S=>S.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new Hn(v,y),s===!0&&(l.format=bn,l.type=Is)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let S=0;S<w.length;S++){let b=w[S];b.setSize&&b.setSize(v,y),T&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(g,v){if(A||g.toneMapping===Di&&w.length===0)return!1;if(_=v,v!==null){let y=v.width,T=v.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return M===!1&&g.setRenderTarget(o),m=g.toneMapping,g.toneMapping=Di,!0},this.hasRenderPass=function(){return M},this.end=function(g){g.toneMapping=m,A=!0;let v=performance.now(),y=(v-E)/1e3;E=v;let T=o,S=a;for(let b=0;b<w.length;b++){let B=w[b];B.enabled!==!1&&(B.render(g,S,T,y),B.needsSwap!==!1&&(T=S,S=S===a?c:a))}if(p!==g.outputColorSpace||x!==g.toneMapping){p=g.outputColorSpace,x=g.toneMapping,f.defines={},we.getTransfer(p)===Ce&&(f.defines.SRGB_TRANSFER="");let b=$g[x];b&&(f.defines[b]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,g.setRenderTarget(_),g.render(u,d),_=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Rd=new ui,Id=new Hn(1,1),Pd=new ao(1),Dd=new jr,Ld=new Oa,Ud=new oo,ld=[],hd=[],ud=new Float32Array(16),fd=new Float32Array(9),dd=new Float32Array(4);function Cr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=ld[n];if(s===void 0&&(s=new Float32Array(n),ld[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function ri(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function oi(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function $c(r,t){let e=hd[t];e===void 0&&(e=new Int32Array(t),hd[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function e1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function i1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;r.uniform2fv(this.addr,t),oi(e,t)}}function n1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ri(e,t))return;r.uniform3fv(this.addr,t),oi(e,t)}}function s1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;r.uniform4fv(this.addr,t),oi(e,t)}}function r1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),oi(e,t)}else{if(ri(e,i))return;dd.set(i),r.uniformMatrix2fv(this.addr,!1,dd),oi(e,i)}}function o1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),oi(e,t)}else{if(ri(e,i))return;fd.set(i),r.uniformMatrix3fv(this.addr,!1,fd),oi(e,i)}}function a1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),oi(e,t)}else{if(ri(e,i))return;ud.set(i),r.uniformMatrix4fv(this.addr,!1,ud),oi(e,i)}}function c1(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function l1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;r.uniform2iv(this.addr,t),oi(e,t)}}function h1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ri(e,t))return;r.uniform3iv(this.addr,t),oi(e,t)}}function u1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;r.uniform4iv(this.addr,t),oi(e,t)}}function f1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function d1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;r.uniform2uiv(this.addr,t),oi(e,t)}}function p1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ri(e,t))return;r.uniform3uiv(this.addr,t),oi(e,t)}}function A1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;r.uniform4uiv(this.addr,t),oi(e,t)}}function tl(r){return r.version===0&&(r.compareFunction=Th,r.needsUpdate=!0),r}function m1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=tl(Id):s=Rd,e.setTexture2D(t||s,n)}function g1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ld,n)}function v1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=tl(Pd):s=Ud,e.setTextureCube(t||s,n)}function x1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Dd,n)}function w1(r){switch(r){case 5126:return e1;case 35664:return i1;case 35665:return n1;case 35666:return s1;case 35674:return r1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return c1;case 35667:case 35671:return l1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return d1;case 36295:return p1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return x1}}function M1(r,t){r.uniform1fv(this.addr,t)}function y1(r,t){let e=Cr(t,this.size,2);r.uniform2fv(this.addr,e)}function _1(r,t){let e=Cr(t,this.size,3);r.uniform3fv(this.addr,e)}function S1(r,t){let e=Cr(t,this.size,4);r.uniform4fv(this.addr,e)}function E1(r,t){let e=Cr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function b1(r,t){let e=Cr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function T1(r,t){let e=Cr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function C1(r,t){r.uniform1iv(this.addr,t)}function B1(r,t){r.uniform2iv(this.addr,t)}function R1(r,t){r.uniform3iv(this.addr,t)}function I1(r,t){r.uniform4iv(this.addr,t)}function P1(r,t){r.uniform1uiv(this.addr,t)}function D1(r,t){r.uniform2uiv(this.addr,t)}function L1(r,t){r.uniform3uiv(this.addr,t)}function U1(r,t){r.uniform4uiv(this.addr,t)}function F1(r,t,e){let i=this.cache,n=t.length,s=$c(e,n);ri(i,s)||(r.uniform1iv(this.addr,s),oi(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=tl(Id):o=Rd;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,s[a])}function N1(r,t,e){let i=this.cache,n=t.length,s=$c(e,n);ri(i,s)||(r.uniform1iv(this.addr,s),oi(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Ld,s[o])}function O1(r,t,e){let i=this.cache,n=t.length,s=$c(e,n);ri(i,s)||(r.uniform1iv(this.addr,s),oi(i,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=tl(Pd):o=Ud;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,s[a])}function k1(r,t,e){let i=this.cache,n=t.length,s=$c(e,n);ri(i,s)||(r.uniform1iv(this.addr,s),oi(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Dd,s[o])}function H1(r){switch(r){case 5126:return M1;case 35664:return y1;case 35665:return _1;case 35666:return S1;case 35674:return E1;case 35675:return b1;case 35676:return T1;case 5124:case 35670:return C1;case 35667:case 35671:return B1;case 35668:case 35672:return R1;case 35669:case 35673:return I1;case 5125:return P1;case 36294:return D1;case 36295:return L1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return k1}}var Jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=w1(e.type)}},Wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H1(e.type)}},Kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function pd(r,t){r.seq.push(t),r.map[t.id]=t}function z1(r,t,e){let i=r.name,n=i.length;for(Qh.lastIndex=0;;){let s=Qh.exec(i),o=Qh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){pd(e,l===void 0?new Jh(a,r,t):new Wh(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new Kh(a),pd(e,f)),e=f}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);z1(a,c,this)}let n=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Ad(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Q1=37297,G1=0;function V1(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var md=new ie;function J1(r){we._getMatrix(md,we.workingColorSpace,r);let t=`mat3( ${md.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(r)){case Zr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function gd(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+V1(r.getShaderSource(t),a)}else return s}function W1(r,t){let e=J1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K1={[ch]:"Linear",[lh]:"Reinhard",[hh]:"Cineon",[uh]:"ACESFilmic",[dh]:"AgX",[ph]:"Neutral",[fh]:"Custom"};function Y1(r,t){let e=K1[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qc=new F;function X1(){we.getLuminanceCoefficients(qc);let r=qc.x.toFixed(4),t=qc.y.toFixed(4),e=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function Z1(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function j1(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Oo(r){return r!==""}function vd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(r){return r.replace($1,tv)}function tv(r,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yh(e)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(r){return r.replace(ev,iv)}function iv(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Md(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var nv={[rn]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function sv(r){return nv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rv={[us]:"ENVMAP_MODE_REFRACTION"};function ov(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var av={[uc]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function cv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":av[r.combine]||"ENVMAP_BLENDING_NONE"}function lv(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=sv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ov(e),f=cv(e),u=q1(e),d=Z1(s),p=n.createProgram(),x,A,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oo).join(`
`),x.length>0&&(x+=`
`),A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oo).join(`
`),A.length>0&&(A+=`
`)):(x=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),A=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?fe.tonemapping_pars_fragment:"",e.toneMapping!==Di?Y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,W1("linearToOutputTexel",e.outputColorSpace),X1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),o=Yh(o),o=vd(o,e),o=xd(o,e),a=Yh(a),a=vd(a,e),a=xd(a,e),o=wd(o),a=wd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,A=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let _=m+x+o,w=m+A+a,M=Ad(n,n.VERTEX_SHADER,_),E=Ad(n,n.FRAGMENT_SHADER,w);n.attachShader(p,M),n.attachShader(p,E),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function g(S){if(r.debug.checkShaderErrors){let b=n.getProgramInfoLog(p)||"",B=n.getShaderInfoLog(M)||"",C=n.getShaderInfoLog(E)||"",R=b.trim(),D=B.trim(),L=C.trim(),U=!0,z=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,M,E);else{let H=gd(n,M,"vertex"),W=gd(n,E,"fragment");Yt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+R+`
`+H+`
`+W)}else R!==""?Vt("WebGLProgram: Program Info Log:",R):(D===""||L==="")&&(z=!1);z&&(S.diagnostics={runnable:U,programLog:R,vertexShader:{log:D,prefix:x},fragmentShader:{log:L,prefix:A}})}n.deleteShader(M),n.deleteShader(E),v=new Sr(n,p),y=j1(n,p)}let v;this.getUniforms=function(){return v===void 0&&g(this),v};let y;this.getAttributes=function(){return y===void 0&&g(this),y};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(p,Q1)),T},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var hv=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qh(t),e.set(t,i)),i}},qh=class{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}};function uv(r){return r===fs||r===Do||r===Lo}function fv(r,t,e,i,n,s){let o=new $r,a=new Xh,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,y,T,S,b,B){let C=S.fog,R=b.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?S.environment:null,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=t.get(v.envMap||D,L),z=u[v.type],H=i.precision;v.precision!==null&&(H=i.getMaxPrecision(v.precision),H!==v.precision&&Vt("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let W=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,it=W!==void 0?W.length:0,ot=0;R.morphAttributes.position!==void 0&&(ot=1),R.morphAttributes.normal!==void 0&&(ot=2),R.morphAttributes.color!==void 0&&(ot=3);let Nt,Y,ft,gt;if(z){let Ct=Cn[z];Nt=Ct.vertexShader,Y=Ct.fragmentShader}else{Nt=v.vertexShader,Y=v.fragmentShader;let Ct=a.getVertexShaderStage(v),le=a.getFragmentShaderStage(v);a.update(v,Ct,le),ft=Ct.id,gt=le.id}let Pt=r.getRenderTarget(),ct=r.state.buffers.depth.getReversed(),Lt=b.isInstancedMesh===!0,me=b.isBatchedMesh===!0,Qt=!!v.map,re=!!v.matcap,ge=!!U,st=ge&&U.isPMREMTexture===!0,wt=!!v.aoMap,mt=!!v.lightMap,Dt=!!v.bumpMap&&v.wireframe===!1,Et=!!v.normalMap,oe=!!v.displacementMap,Gt=!!v.emissiveMap,de=!!v.metalnessMap,ve=!!v.roughnessMap,Ee=v.anisotropy>0,G=v.clearcoat>0,qe=v.diffuseRoughness>0,pe=v.dispersion>0,Pe=v.retroreflectivity>0,vt=v.iridescence>0,Ve=v.sheen>0,Kt=v.transmission>0,ee=Ee&&!!v.anisotropyMap,N=G&&!!v.clearcoatMap,I=G&&!!v.clearcoatNormalMap,V=G&&!!v.clearcoatRoughnessMap,lt=qe&&!!v.diffuseRoughnessMap,et=vt&&!!v.iridescenceMap,xt=vt&&!!v.iridescenceThicknessMap,yt=Ve&&!!v.sheenColorMap,$=Ve&&!!v.sheenRoughnessMap,tt=!!v.specularMap,Mt=!!v.specularColorMap,Ft=!!v.specularIntensityMap,k=Kt&&!!v.transmissionMap,j=Kt&&!!v.thicknessMap,ht=!!v.gradientMap,At=!!v.alphaMap,bt=v.alphaTest>0,Tt=!!v.alphaHash,Zt=!!v.extensions,ut=Di;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ut=r.toneMapping);let ae=st?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,zt={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:Nt,fragmentShader:Y,defines:v.defines,customVertexShaderID:ft,customFragmentShaderID:gt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:me,batchingColor:me&&b._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&b.instanceColor!==null,instancingMorph:Lt&&b.morphTexture!==null,outputColorSpace:Pt===null?r.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Qt,matcap:re,envMap:ge,envMapMode:ge&&U.mapping,envMapPMREM:st,envMapMaxLod:st?ae.length-1:null,envMapSize:st?ae[0].width:null,aoMap:wt,lightMap:mt,bumpMap:Dt,normalMap:Et,displacementMap:oe,emissiveMap:Gt,normalMapObjectSpace:Et&&v.normalMapType===Of,normalMapTangentSpace:Et&&v.normalMapType===Uo,packedNormalMap:Et&&v.normalMapType===Uo&&uv(v.normalMap.format),metalnessMap:de,roughnessMap:ve,anisotropy:Ee,anisotropyMap:ee,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:I,clearcoatRoughnessMap:V,diffuseRoughness:qe,diffuseRoughnessMap:lt,dispersion:pe,retroreflection:Pe,iridescence:vt,iridescenceMap:et,iridescenceThicknessMap:xt,sheen:Ve,sheenColorMap:yt,sheenRoughnessMap:$,specularMap:tt,specularColorMap:Mt,specularIntensityMap:Ft,transmission:Kt,transmissionMap:k,thicknessMap:j,gradientMap:ht,opaque:v.transparent===!1&&v.blending===ls&&v.alphaToCoverage===!1,alphaMap:At,alphaTest:bt,alphaHash:Tt,combine:v.combine,mapUv:Qt&&d(v.map.channel),aoMapUv:wt&&d(v.aoMap.channel),lightMapUv:mt&&d(v.lightMap.channel),bumpMapUv:Dt&&d(v.bumpMap.channel),normalMapUv:Et&&d(v.normalMap.channel),displacementMapUv:oe&&d(v.displacementMap.channel),emissiveMapUv:Gt&&d(v.emissiveMap.channel),metalnessMapUv:de&&d(v.metalnessMap.channel),roughnessMapUv:ve&&d(v.roughnessMap.channel),anisotropyMapUv:ee&&d(v.anisotropyMap.channel),clearcoatMapUv:N&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(v.sheenRoughnessMap.channel),specularMapUv:tt&&d(v.specularMap.channel),specularColorMapUv:Mt&&d(v.specularColorMap.channel),specularIntensityMapUv:Ft&&d(v.specularIntensityMap.channel),transmissionMapUv:k&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:At&&d(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Et||Ee),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!R.attributes.uv&&(Qt||At),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&Et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ot,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&T.length>0,shadowMapType:r.shadowMap.type,toneMapping:ut,decodeVideoTexture:Qt&&v.map.isVideoTexture===!0&&we.getTransfer(v.map.colorSpace)===Ce,decodeVideoTextureEmissive:Gt&&v.emissiveMap.isVideoTexture===!0&&we.getTransfer(v.emissiveMap.colorSpace)===Ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_e,flipSided:v.side===mi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function x(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)y.push(T),y.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(A(y,v),m(y,v)),y.push(v.customProgramCacheKey),y.join()}function A(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let y=u[v.type],T;if(y){let S=Cn[y];T=Us.clone(S.uniforms)}else T=v.uniforms;return T}function w(v,y){let T=h.get(y);return T!==void 0?++T.usedTimes:(T=new lv(r,y,v,n),l.push(T),h.set(y,T)),T}function M(v){if(--v.usedTimes===0){let y=l.indexOf(v);l[y]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function g(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:l,dispose:g}}function dv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function pv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function yd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function _d(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,x,A,m){let _=r[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:A,group:m},r[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=A,_.group=m),t++,_}function c(u,d,p,x,A,m,_){_.reversedDepth===!0&&(A=-A);let w=a(u,d,p,x,A,m);p.transmission>0?i.push(w):p.transparent===!0?n.push(w):e.push(w)}function l(u,d,p,x,A,m){let _=a(u,d,p,x,A,m);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||pv),i.length>1&&i.sort(d||yd),n.length>1&&n.sort(d||yd)}function f(){for(let u=t,d=r.length;u<d;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:c,unshift:l,finish:f,sort:h}}function Av(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new _d,r.set(i,[o])):n>=s.length?(o=new _d,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function mv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new X};break;case"SpotLight":e={position:new F,direction:new F,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new X,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new X,groundColor:new X};break;case"RectAreaLight":e={color:new X,position:new F,halfWidth:new F,halfHeight:new F};break}return r[t.id]=e,e}}}function gv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var vv=0;function xv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function wv(r){let t=new mv,e=gv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new F,s=new jt,o=new jt;function a(l){let h=0,f=0,u=0,d=0,p=0,x=0,A=0,m=0,_=0,w=0,M=0,E=0,g=0,v=0,y=0,T=0;l.sort(xv);for(let b=0,B=l.length;b<B;b++){let C=l[b],R=C.color,D=C.intensity,L=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===fs?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=R.r*D,f+=R.g*D,u+=R.b*D;else if(C.isSunLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,W=e.get(C);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=U;let it=H.getViewportCount();for(let ot=0;ot<it;ot++)i.sunShadowMatrix[x+ot]=H.getMatrix(ot),i.sunShadowCascade[x+ot]=H._cascadeData[ot];x+=it,p++}i.sun[d]=z,d++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,W=e.get(C);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,i.directionalShadow[A]=W,i.directionalShadowMap[A]=U,i.directionalShadowMatrix[A]=C.shadow.matrix,E++}i.directional[A]=z,A++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(R).multiplyScalar(D),z.distance=L,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[_]=z;let H=C.shadow;if(C.map&&(i.spotLightMap[y]=C.map,y++,H.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[_]=H.matrix,C.castShadow){let W=e.get(C);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=U,v++}_++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(R).multiplyScalar(D),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[w]=z,w++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let H=C.shadow,W=e.get(C);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=C.shadow.matrix,g++}i.point[m]=z,m++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(D),z.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[M]=z,M++}}w>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let S=i.hash;(S.sunLength!==d||S.directionalLength!==A||S.pointLength!==m||S.spotLength!==_||S.rectAreaLength!==w||S.hemiLength!==M||S.numSunShadows!==p||S.numDirectionalShadows!==E||S.numPointShadows!==g||S.numSpotShadows!==v||S.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=A,i.spot.length=_,i.rectArea.length=w,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=g,i.pointShadowMap.length=g,i.pointShadowMatrix.length=g,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,S.sunLength=d,S.directionalLength=A,S.pointLength=m,S.spotLength=_,S.rectAreaLength=w,S.hemiLength=M,S.numSunShadows=p,S.numDirectionalShadows=E,S.numPointShadows=g,S.numSpotShadows=v,S.numSpotMaps=y,i.version=vv++)}function c(l,h){let f=0,u=0,d=0,p=0,x=0,A=0,m=h.matrixWorldInverse;for(let _=0,w=l.length;_<w;_++){let M=l[_];if(M.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),u++}else if(M.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let E=i.hemi[A];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),A++}}}return{setup:a,setupView:c,state:i}}function Sd(r){let t=new wv(r),e=[],i=[],n=[];function s(f){h.camera=f,e.length=0,i.length=0,n.length=0}function o(f){f.isLightProbeGrid?n.push(f):e.push(f)}function a(f){i.push(f)}function c(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Mv(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new Sd(r),t.set(n,[a])):s>=o.length?(a=new Sd(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`,Sv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Ev=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ed=new jt,No=new F,Gh=new F;function bv(r,t,e){let i=new ns,n=new rt,s=new rt,o=new ce,a=new qa,c=new Za,l={},h=e.maxTextureSize,f={[cs]:mi,[mi]:cs,[_e]:_e},u=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:yv,fragmentShader:_v}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ue;p.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ut(p,u),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rn;let m=this.type;this.render=function(g,v,y){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||g.length===0)return;this.type===vf&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rn);let T=r.getRenderTarget(),S=r.getActiveCubeFace(),b=r.getActiveMipmapLevel(),B=r.state;B.setBlending(on),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let C=m!==this.type;C&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(D=>D.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,D=g.length;R<D;R++){let L=g[R],U=L.shadow;if(U===void 0){Vt("WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let z=U.getFrameExtents();n.multiply(z),s.copy(U.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/z.x),n.x=s.x*z.x,U.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/z.y),n.y=s.y*z.y,U.mapSize.y=s.y));let H=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Mr){if(L.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new We(n.x,n.y,{format:fs,type:Ye,minFilter:ke,magFilter:ke,generateMipmaps:!1}),U.map.texture.name=L.name+".shadowMap",U.map.depthTexture=new Hn(n.x,n.y,Ti),U.map.depthTexture.name=L.name+".shadowMapDepth",U.map.depthTexture.format=vn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qe,U.map.depthTexture.magFilter=Qe}else L.isPointLight?(U.map=new ko(n.x),U.map.depthTexture=new ao(n.x,an)):(U.map=new We(n.x,n.y),U.map.depthTexture=new Hn(n.x,n.y,an)),U.map.depthTexture.name=L.name+".shadowMap",U.map.depthTexture.format=vn,this.type===rn?(U.map.depthTexture.compareFunction=H?bh:Eh,U.map.depthTexture.minFilter=ke,U.map.depthTexture.magFilter=ke):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qe,U.map.depthTexture.magFilter=Qe);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);let W=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();L.isPointLight!==!0&&U.updateMatrices(L,y);let it=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let ot=0;ot<W;ot++){let Nt=U.getCamera(ot);if(L.isPointLight){let Y=U.camera,ft=U.matrix,gt=L.distance||Y.far;gt!==Y.far&&(Y.far=gt,Y.updateProjectionMatrix()),No.setFromMatrixPosition(L.matrixWorld),Y.position.copy(No),Gh.copy(Y.position),Gh.add(Sv[ot]),Y.up.copy(Ev[ot]),Y.lookAt(Gh),Y.updateMatrixWorld(),ft.makeTranslation(-No.x,-No.y,-No.z),Ed.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Ed,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,ot),r.clear();else{ot===0&&(r.setRenderTarget(U.map),r.clear());let Y=U.getViewport(ot);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),B.viewport(o)}i=U.getFrustum(ot),M(v,y,Nt,L,it,this.type)}U.isPointLightShadow!==!0&&this.type===Mr&&_(U,y),U.needsUpdate=!1}m=this.type,A.needsUpdate=!1,r.setRenderTarget(T,S,b)};function _(g,v){let y=t.update(x);u.defines.VSM_SAMPLES!==g.blurSamples&&(u.defines.VSM_SAMPLES=g.blurSamples,d.defines.VSM_SAMPLES=g.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),g.mapPass===null?g.mapPass=new We(n.x,n.y,{format:fs,type:Ye}):(g.mapPass.width!==g.map.width||g.mapPass.height!==g.map.height)&&g.mapPass.setSize(g.map.width,g.map.height),u.uniforms.shadow_pass.value=g.map.depthTexture,u.uniforms.resolution.value.set(g.map.width,g.map.height),u.uniforms.radius.value=g.radius,r.setRenderTarget(g.mapPass),r.clear(),r.renderBufferDirect(v,null,y,u,x,null),d.uniforms.shadow_pass.value=g.mapPass.texture,d.uniforms.resolution.value.set(g.map.width,g.map.height),d.uniforms.radius.value=g.radius,r.setRenderTarget(g.map),r.clear(),r.renderBufferDirect(v,null,y,d,x,null)}function w(g,v,y,T){let S=null,b=y.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(b!==void 0)S=b;else if(S=y.isPointLight===!0?c:a,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=S.uuid,C=v.uuid,R=l[B];R===void 0&&(R={},l[B]=R);let D=R[C];D===void 0&&(D=S.clone(),R[C]=D,v.addEventListener("dispose",E)),S=D}if(S.visible=v.visible,S.wireframe=v.wireframe,T===Mr?S.side=v.shadowSide!==null?v.shadowSide:v.side:S.side=v.shadowSide!==null?v.shadowSide:f[v.side],S.alphaMap=v.alphaMap,S.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,S.map=v.map,S.clipShadows=v.clipShadows,S.clippingPlanes=v.clippingPlanes,S.clipIntersection=v.clipIntersection,S.displacementMap=v.displacementMap,S.displacementScale=v.displacementScale,S.displacementBias=v.displacementBias,S.wireframeLinewidth=v.wireframeLinewidth,S.linewidth=v.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let B=r.properties.get(S);B.light=y}return S}function M(g,v,y,T,S,b){if(g.visible===!1)return;if(g.layers.test(S)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&b===Mr)&&(!g.frustumCulled||g.intersectsFrustum(i))){g.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,g.matrixWorld);let R=t.update(g),D=g.material;if(Array.isArray(D)){let L=R.groups;for(let U=0,z=L.length;U<z;U++){let H=L[U],W=D[H.materialIndex];if(W&&W.visible){let it=w(g,W,T,b);g.onBeforeShadow(r,g,v,y,R,it,H),r.renderBufferDirect(y,null,R,it,g,H),g.onAfterShadow(r,g,v,y,R,it,H)}}}else if(D.visible){let L=w(g,D,T,b);g.onBeforeShadow(r,g,v,y,R,L,null),r.renderBufferDirect(y,null,R,L,g,null),g.onAfterShadow(r,g,v,y,R,L,null)}}let C=g.children;for(let R=0,D=C.length;R<D;R++)M(C[R],v,y,T,S,b)}function E(g){g.target.removeEventListener("dispose",E);for(let y in l){let T=l[y],S=g.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function Tv(r,t){function e(){let k=!1,j=new ce,ht=null,At=new ce(0,0,0,0);return{setMask:function(bt){ht!==bt&&!k&&(r.colorMask(bt,bt,bt,bt),ht=bt)},setLocked:function(bt){k=bt},setClear:function(bt,Tt,Zt,ut,ae){ae===!0&&(bt*=ut,Tt*=ut,Zt*=ut),j.set(bt,Tt,Zt,ut),At.equals(j)===!1&&(r.clearColor(bt,Tt,Zt,ut),At.copy(j))},reset:function(){k=!1,ht=null,At.set(-1,0,0,0)}}}function i(){let k=!1,j=!1,ht=null,At=null,bt=null;return{setReversed:function(Tt){if(j!==Tt){let Zt=t.get("EXT_clip_control");Tt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),j=Tt;let ut=bt;bt=null,this.setClear(ut)}},getReversed:function(){return j},setTest:function(Tt){Tt?ct(r.DEPTH_TEST):Lt(r.DEPTH_TEST)},setMask:function(Tt){ht!==Tt&&!k&&(r.depthMask(Tt),ht=Tt)},setFunc:function(Tt){if(j&&(Tt=Xf[Tt]),At!==Tt){switch(Tt){case Ba:r.depthFunc(r.NEVER);break;case Ra:r.depthFunc(r.ALWAYS);break;case Ia:r.depthFunc(r.LESS);break;case er:r.depthFunc(r.LEQUAL);break;case Pa:r.depthFunc(r.EQUAL);break;case Da:r.depthFunc(r.GEQUAL);break;case ir:r.depthFunc(r.GREATER);break;case La:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}At=Tt}},setLocked:function(Tt){k=Tt},setClear:function(Tt){bt!==Tt&&(bt=Tt,j&&(Tt=1-Tt),r.clearDepth(Tt))},reset:function(){k=!1,ht=null,At=null,bt=null,j=!1}}}function n(){let k=!1,j=null,ht=null,At=null,bt=null,Tt=null,Zt=null,ut=null,ae=null;return{setTest:function(zt){k||(zt?ct(r.STENCIL_TEST):Lt(r.STENCIL_TEST))},setMask:function(zt){j!==zt&&!k&&(r.stencilMask(zt),j=zt)},setFunc:function(zt,Ct,le){(ht!==zt||At!==Ct||bt!==le)&&(r.stencilFunc(zt,Ct,le),ht=zt,At=Ct,bt=le)},setOp:function(zt,Ct,le){(Tt!==zt||Zt!==Ct||ut!==le)&&(r.stencilOp(zt,Ct,le),Tt=zt,Zt=Ct,ut=le)},setLocked:function(zt){k=zt},setClear:function(zt){ae!==zt&&(r.clearStencil(zt),ae=zt)},reset:function(){k=!1,j=null,ht=null,At=null,bt=null,Tt=null,Zt=null,ut=null,ae=null}}}let s=new e,o=new i,a=new n,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,A=!1,m=null,_=null,w=null,M=null,E=null,g=null,v=null,y=new X(0,0,0),T=0,S=!1,b=null,B=null,C=null,R=null,D=null,L=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=z>=2);let W=null,it={},ot=r.getParameter(r.SCISSOR_BOX),Nt=r.getParameter(r.VIEWPORT),Y=new ce().fromArray(ot),ft=new ce().fromArray(Nt);function gt(k,j,ht,At){let bt=new Uint8Array(4),Tt=r.createTexture();r.bindTexture(k,Tt),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Zt=0;Zt<ht;Zt++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,At,0,r.RGBA,r.UNSIGNED_BYTE,bt):r.texImage2D(j+Zt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,bt);return Tt}let Pt={};Pt[r.TEXTURE_2D]=gt(r.TEXTURE_2D,r.TEXTURE_2D,1),Pt[r.TEXTURE_CUBE_MAP]=gt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[r.TEXTURE_2D_ARRAY]=gt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Pt[r.TEXTURE_3D]=gt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(r.DEPTH_TEST),o.setFunc(er),Et(!1),oe(rh),ct(r.CULL_FACE),mt(on);function ct(k){h[k]!==!0&&(r.enable(k),h[k]=!0)}function Lt(k){h[k]!==!1&&(r.disable(k),h[k]=!1)}function me(k,j){return k===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===j&&u[r.READ_FRAMEBUFFER]===j?!1:(r.bindFramebuffer(r.FRAMEBUFFER,j),u[r.DRAW_FRAMEBUFFER]=j,u[r.READ_FRAMEBUFFER]=j,!0):u[k]===j?!1:(r.bindFramebuffer(k,j),u[k]=j,!0)}function Qt(k){return k===r.FRAMEBUFFER&&(k=r.DRAW_FRAMEBUFFER),u[k]||null}function re(k,j){let ht=p,At=!1;if(k){ht=d.get(j),ht===void 0&&(ht=[],d.set(j,ht));let bt=k.textures;if(ht.length!==bt.length||ht[0]!==r.COLOR_ATTACHMENT0){for(let Tt=0,Zt=bt.length;Tt<Zt;Tt++)ht[Tt]=r.COLOR_ATTACHMENT0+Tt;ht.length=bt.length,At=!0}}else ht[0]!==r.BACK&&(ht[0]=r.BACK,At=!0);At&&r.drawBuffers(ht)}function ge(k){return x!==k?(r.useProgram(k),x=k,!0):!1}let st={[Vn]:r.FUNC_ADD,[xf]:r.FUNC_SUBTRACT,[wf]:r.FUNC_REVERSE_SUBTRACT};st[Mf]=r.MIN,st[yf]=r.MAX;let wt={[_f]:r.ZERO,[hs]:r.ONE,[Sf]:r.SRC_COLOR,[bo]:r.SRC_ALPHA,[Bf]:r.SRC_ALPHA_SATURATE,[hc]:r.DST_COLOR,[bf]:r.DST_ALPHA,[Ef]:r.ONE_MINUS_SRC_COLOR,[En]:r.ONE_MINUS_SRC_ALPHA,[Cf]:r.ONE_MINUS_DST_COLOR,[Tf]:r.ONE_MINUS_DST_ALPHA,[Rf]:r.CONSTANT_COLOR,[If]:r.ONE_MINUS_CONSTANT_COLOR,[Pf]:r.CONSTANT_ALPHA,[Df]:r.ONE_MINUS_CONSTANT_ALPHA};function mt(k,j,ht,At,bt,Tt,Zt,ut,ae,zt){if(k===on){A===!0&&(Lt(r.BLEND),A=!1);return}if(A===!1&&(ct(r.BLEND),A=!0),k!==Sn){if(k!==m||zt!==S){if((_!==Vn||E!==Vn)&&(r.blendEquation(r.FUNC_ADD),_=Vn,E=Vn),zt)switch(k){case ls:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Eo:r.blendFunc(r.ONE,r.ONE);break;case oh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ah:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Yt("WebGLState: Invalid blending: ",k);break}else switch(k){case ls:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Eo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case oh:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",k);break}w=null,M=null,g=null,v=null,y.set(0,0,0),T=0,m=k,S=zt}return}bt=bt||j,Tt=Tt||ht,Zt=Zt||At,(j!==_||bt!==E)&&(r.blendEquationSeparate(st[j],st[bt]),_=j,E=bt),(ht!==w||At!==M||Tt!==g||Zt!==v)&&(r.blendFuncSeparate(wt[ht],wt[At],wt[Tt],wt[Zt]),w=ht,M=At,g=Tt,v=Zt),(ut.equals(y)===!1||ae!==T)&&(r.blendColor(ut.r,ut.g,ut.b,ae),y.copy(ut),T=ae),m=k,S=!1}function Dt(k,j){k.side===_e?Lt(r.CULL_FACE):ct(r.CULL_FACE);let ht=k.side===mi;j&&(ht=!ht),Et(ht),k.blending===ls&&k.transparent===!1?mt(on):mt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let At=k.stencilWrite;a.setTest(At),At&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),de(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):Lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Et(k){b!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),b=k)}function oe(k){k!==mf?(ct(r.CULL_FACE),k!==B&&(k===rh?r.cullFace(r.BACK):k===gf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Lt(r.CULL_FACE),B=k}function Gt(k){k!==C&&(U&&r.lineWidth(k),C=k)}function de(k,j,ht){k?(ct(r.POLYGON_OFFSET_FILL),(R!==j||D!==ht)&&(R=j,D=ht,o.getReversed()&&(j=-j,ht=-ht),r.polygonOffset(j,ht))):Lt(r.POLYGON_OFFSET_FILL)}function ve(k){k?ct(r.SCISSOR_TEST):Lt(r.SCISSOR_TEST)}function Ee(k){k===void 0&&(k=r.TEXTURE0+L-1),W!==k&&(r.activeTexture(k),W=k)}function G(k,j,ht){ht===void 0&&(W===null?ht=r.TEXTURE0+L-1:ht=W);let At=it[ht];At===void 0&&(At={type:void 0,texture:void 0},it[ht]=At),(At.type!==k||At.texture!==j)&&(W!==ht&&(r.activeTexture(ht),W=ht),r.bindTexture(k,j||Pt[k]),At.type=k,At.texture=j)}function qe(){let k=it[W];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function pe(){try{r.compressedTexImage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function Pe(){try{r.compressedTexImage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function vt(){try{r.texSubImage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function Ve(){try{r.texSubImage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function Kt(){try{r.compressedTexSubImage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function ee(){try{r.compressedTexSubImage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function N(){try{r.texStorage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function I(){try{r.texStorage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function V(){try{r.texImage2D(...arguments)}catch(k){Yt("WebGLState:",k)}}function lt(){try{r.texImage3D(...arguments)}catch(k){Yt("WebGLState:",k)}}function et(k){return f[k]!==void 0?f[k]:r.getParameter(k)}function xt(k,j){f[k]!==j&&(r.pixelStorei(k,j),f[k]=j)}function yt(k){Y.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),Y.copy(k))}function $(k){ft.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),ft.copy(k))}function tt(k,j){let ht=l.get(j);ht===void 0&&(ht=new WeakMap,l.set(j,ht));let At=ht.get(k);At===void 0&&(At=r.getUniformBlockIndex(j,k.name),r.uniformBlockBinding(j,At,At),ht.set(k,At))}function Mt(k,j,ht){let bt=l.get(j).get(k);c[bt]!==ht&&(r.bindBufferBase(r.UNIFORM_BUFFER,bt,ht),c[bt]=ht)}function Ft(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,it={},u={},c={},d=new WeakMap,p=[],x=null,A=!1,m=null,_=null,w=null,M=null,E=null,g=null,v=null,y=new X(0,0,0),T=0,S=!1,b=null,B=null,C=null,R=null,D=null,Y.set(0,0,r.canvas.width,r.canvas.height),ft.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ct,disable:Lt,bindFramebuffer:me,getBoundFramebuffer:Qt,drawBuffers:re,useProgram:ge,setBlending:mt,setMaterial:Dt,setFlipSided:Et,setCullFace:oe,setLineWidth:Gt,setPolygonOffset:de,setScissorTest:ve,activeTexture:Ee,bindTexture:G,unbindTexture:qe,compressedTexImage2D:pe,compressedTexImage3D:Pe,texImage2D:V,texImage3D:lt,pixelStorei:xt,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:Mt,texStorage2D:N,texStorage3D:I,texSubImage2D:vt,texSubImage3D:Ve,compressedTexSubImage2D:Kt,compressedTexSubImage3D:ee,scissor:yt,viewport:$,reset:Ft}}function Cv(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,I){return A?new OffscreenCanvas(N,I):rr("canvas")}function _(N,I,V){let lt=1,et=ee(N);if((et.width>V||et.height>V)&&(lt=V/Math.max(et.width,et.height)),lt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let xt=Math.floor(lt*et.width),yt=Math.floor(lt*et.height);u===void 0&&(u=m(xt,yt));let $=I?m(xt,yt):u;return $.width=xt,$.height=yt,$.getContext("2d").drawImage(N,0,0,xt,yt),Vt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+xt+"x"+yt+")."),$}else return"data"in N&&Vt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),N;return N}function w(N){return N.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){r.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function g(N,I,V,lt,et,xt=!1){if(N!==null){if(r[N]!==void 0)return r[N];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let yt;lt&&(yt=t.get("EXT_texture_norm16"),yt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=I;if(I===r.RED&&(V===r.FLOAT&&($=r.R32F),V===r.HALF_FLOAT&&($=r.R16F),V===r.UNSIGNED_BYTE&&($=r.R8),V===r.UNSIGNED_SHORT&&yt&&($=yt.R16_EXT),V===r.SHORT&&yt&&($=yt.R16_SNORM_EXT)),I===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.R8UI),V===r.UNSIGNED_SHORT&&($=r.R16UI),V===r.UNSIGNED_INT&&($=r.R32UI),V===r.BYTE&&($=r.R8I),V===r.SHORT&&($=r.R16I),V===r.INT&&($=r.R32I)),I===r.RG&&(V===r.FLOAT&&($=r.RG32F),V===r.HALF_FLOAT&&($=r.RG16F),V===r.UNSIGNED_BYTE&&($=r.RG8),V===r.UNSIGNED_SHORT&&yt&&($=yt.RG16_EXT),V===r.SHORT&&yt&&($=yt.RG16_SNORM_EXT)),I===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RG8UI),V===r.UNSIGNED_SHORT&&($=r.RG16UI),V===r.UNSIGNED_INT&&($=r.RG32UI),V===r.BYTE&&($=r.RG8I),V===r.SHORT&&($=r.RG16I),V===r.INT&&($=r.RG32I)),I===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RGB8UI),V===r.UNSIGNED_SHORT&&($=r.RGB16UI),V===r.UNSIGNED_INT&&($=r.RGB32UI),V===r.BYTE&&($=r.RGB8I),V===r.SHORT&&($=r.RGB16I),V===r.INT&&($=r.RGB32I)),I===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RGBA8UI),V===r.UNSIGNED_SHORT&&($=r.RGBA16UI),V===r.UNSIGNED_INT&&($=r.RGBA32UI),V===r.BYTE&&($=r.RGBA8I),V===r.SHORT&&($=r.RGBA16I),V===r.INT&&($=r.RGBA32I)),I===r.RGB&&(V===r.UNSIGNED_SHORT&&yt&&($=yt.RGB16_EXT),V===r.SHORT&&yt&&($=yt.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),I===r.RGBA){let tt=xt?Zr:we.getTransfer(et);V===r.FLOAT&&($=r.RGBA32F),V===r.HALF_FLOAT&&($=r.RGBA16F),V===r.UNSIGNED_BYTE&&($=tt===Ce?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&yt&&($=yt.RGBA16_EXT),V===r.SHORT&&yt&&($=yt.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(N,I){let V;return N?I===null||I===an||I===Is?V=r.DEPTH24_STENCIL8:I===Ti?V=r.DEPTH32F_STENCIL8:I===yr&&(V=r.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===an||I===Is?V=r.DEPTH_COMPONENT24:I===Ti?V=r.DEPTH_COMPONENT32F:I===yr&&(V=r.DEPTH_COMPONENT16),V}function y(N,I){return w(N)===!0||N.isFramebufferTexture&&N.minFilter!==Qe&&N.minFilter!==ke?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function T(N){let I=new WeakRef(N);i.get(N).__ref=I,p.add(I),x.register(N,I,I)}function S(N){let I=i.get(N).__ref;I!==void 0&&(p.delete(I),x.unregister(I))}function b(N){C(N.target)}function B(N){R(N.target)}function C(N){N.removeEventListener("dispose",b),S(N),L(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function R(N){N.removeEventListener("dispose",B),S(N),z(N)}function D(){for(let N of p){let I=N.deref();I!==void 0&&(I.isRenderTarget===!0?R(I):C(I))}p.clear(),f.clear()}function L(N){let I=i.get(N);if(I.__webglInit===void 0)return;let V=N.source,lt=d.get(V);if(lt){let et=lt[I.__cacheKey];et.usedTimes--,et.usedTimes===0&&U(N),Object.keys(lt).length===0&&d.delete(V)}i.remove(N)}function U(N){let I=i.get(N);r.deleteTexture(I.__webglTexture);let V=N.source,lt=d.get(V);delete lt[I.__cacheKey],o.memory.textures--}function z(N){let I=i.get(N);I.__depthDisposeCallback&&I.__depthDisposeCallback();let V=N.depthTexture;if(V&&V.renderTarget===N&&C(V),N.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(I.__webglFramebuffer[et]))for(let xt=0;xt<I.__webglFramebuffer[et].length;xt++)r.deleteFramebuffer(I.__webglFramebuffer[et][xt]);else r.deleteFramebuffer(I.__webglFramebuffer[et]);I.__webglDepthbuffer&&r.deleteRenderbuffer(I.__webglDepthbuffer[et])}else{if(Array.isArray(I.__webglFramebuffer))for(let et=0;et<I.__webglFramebuffer.length;et++)r.deleteFramebuffer(I.__webglFramebuffer[et]);else r.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&r.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&r.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let et=0;et<I.__webglColorRenderbuffer.length;et++)I.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(I.__webglColorRenderbuffer[et]);I.__webglDepthRenderbuffer&&r.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let lt=N.textures;for(let et=0,xt=lt.length;et<xt;et++){let yt=i.get(lt[et]);yt.__webglTexture&&(r.deleteTexture(yt.__webglTexture),o.memory.textures--),i.remove(lt[et])}i.remove(N)}let H=0;function W(){H=0}function it(){return H}function ot(N){H=N}function Nt(){let N=H;return N>=n.maxTextures&&Vt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+n.maxTextures),H+=1,N}function Y(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.mipmapsAutoUpdate),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function ft(N,I){let V=i.get(N);if(N.isVideoTexture&&Ve(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&V.__version!==N.version){let lt=N.image;if(lt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(V,N,I);return}}else N.isExternalTexture&&(V.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+I)}function gt(N,I){let V=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){mt(V,N,I);return}else N.isExternalTexture&&(V.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+I)}function Pt(N,I){let V=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){mt(V,N,I);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+I)}function ct(N,I){let V=i.get(N);if(N.version>0&&V.__version!==N.version){Dt(V,N,I);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+I)}let Lt={[gn]:r.REPEAT,[An]:r.CLAMP_TO_EDGE,[nr]:r.MIRRORED_REPEAT},me={[Qe]:r.NEAREST,[fc]:r.NEAREST_MIPMAP_NEAREST,[mh]:r.NEAREST_MIPMAP_LINEAR,[ke]:r.LINEAR,[Ff]:r.LINEAR_MIPMAP_NEAREST,[Yi]:r.LINEAR_MIPMAP_LINEAR},Qt={[Hf]:r.NEVER,[Th]:r.ALWAYS,[zf]:r.LESS,[Eh]:r.LEQUAL,[Qf]:r.EQUAL,[bh]:r.GEQUAL,[Gf]:r.GREATER,[Vf]:r.NOTEQUAL};function re(N,I){let V=I.magFilter,lt=I.minFilter;if(I.type===Ti&&I.format!==vn&&I.format!==bn&&t.has("OES_texture_float_linear")===!1&&((V!==Qe||lt!==Qe&&lt!==fc)&&mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Qe,lt=lt!==Qe&&lt!==ke&&I.mipmaps.length>0?fc:Qe),r.texParameteri(N,r.TEXTURE_WRAP_S,Lt[I.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,Lt[I.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,Lt[I.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,me[V]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,me[lt]),I.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,Qt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Qe||I.minFilter!==mh&&I.minFilter!==Yi||I.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");r.texParameterf(N,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,n.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function ge(N,I){let V=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",b),T(I));let lt=I.source,et=d.get(lt);et===void 0&&(et={},d.set(lt,et));let xt=Y(I);if(xt!==N.__cacheKey){et[xt]===void 0&&(et[xt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[xt].usedTimes++;let yt=et[N.__cacheKey];yt!==void 0&&(et[N.__cacheKey].usedTimes--,yt.usedTimes===0&&U(I)),N.__cacheKey=xt,N.__webglTexture=et[xt].texture}return V}function st(N,I,V){return Math.floor(Math.floor(N/V)/I)}function wt(N,I,V,lt){let xt=N.updateRanges;if(xt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,I.width,I.height,V,lt,I.data);else{xt.sort((Ft,k)=>Ft.start-k.start);let yt=0;for(let Ft=1;Ft<xt.length;Ft++){let k=xt[yt],j=xt[Ft],ht=k.start+k.count,At=st(j.start,I.width,4),bt=st(k.start,I.width,4);j.start<=ht+1&&At===bt&&st(j.start+j.count-1,I.width,4)===At?k.count=Math.max(k.count,j.start+j.count-k.start):(++yt,xt[yt]=j)}xt.length=yt+1;let $=e.getParameter(r.UNPACK_ROW_LENGTH),tt=e.getParameter(r.UNPACK_SKIP_PIXELS),Mt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,I.width);for(let Ft=0,k=xt.length;Ft<k;Ft++){let j=xt[Ft],ht=Math.floor(j.start/4),At=Math.ceil(j.count/4),bt=ht%I.width,Tt=Math.floor(ht/I.width),Zt=At,ut=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(r.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(r.TEXTURE_2D,0,bt,Tt,Zt,ut,V,lt,I.data)}N.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,$),e.pixelStorei(r.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(r.UNPACK_SKIP_ROWS,Mt)}}function mt(N,I,V){let lt=r.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(lt=r.TEXTURE_2D_ARRAY),I.isData3DTexture&&(lt=r.TEXTURE_3D);let et=ge(N,I),xt=I.source;e.bindTexture(lt,N.__webglTexture,r.TEXTURE0+V);let yt=i.get(xt);if(xt.version!==yt.__version||et===!0){if(e.activeTexture(r.TEXTURE0+V),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let ut=we.getPrimaries(we.workingColorSpace),ae=I.colorSpace===Ci?null:we.getPrimaries(I.colorSpace),zt=I.colorSpace===Ci||ut===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(r.UNPACK_ALIGNMENT,I.unpackAlignment);let tt=_(I.image,!1,n.maxTextureSize);tt=Kt(I,tt);let Mt=s.convert(I.format,I.colorSpace),Ft=s.convert(I.type),k=g(I.internalFormat,Mt,Ft,I.normalized,I.colorSpace,I.isVideoTexture);re(lt,I);let j,ht=I.mipmaps,At=I.isVideoTexture!==!0,bt=yt.__version===void 0||et===!0,Tt=xt.dataReady,Zt=y(I,tt);if(I.isDepthTexture)k=v(I.format===bn,I.type),bt&&(At?e.texStorage2D(r.TEXTURE_2D,1,k,tt.width,tt.height):e.texImage2D(r.TEXTURE_2D,0,k,tt.width,tt.height,0,Mt,Ft,null));else if(I.isDataTexture)if(ht.length>0){At&&bt&&e.texStorage2D(r.TEXTURE_2D,Zt,k,ht[0].width,ht[0].height);for(let ut=0,ae=ht.length;ut<ae;ut++)j=ht[ut],At?Tt&&e.texSubImage2D(r.TEXTURE_2D,ut,0,0,j.width,j.height,Mt,Ft,j.data):e.texImage2D(r.TEXTURE_2D,ut,k,j.width,j.height,0,Mt,Ft,j.data);I.generateMipmaps=!1}else At?(bt&&e.texStorage2D(r.TEXTURE_2D,Zt,k,tt.width,tt.height),Tt&&wt(I,tt,Mt,Ft)):e.texImage2D(r.TEXTURE_2D,0,k,tt.width,tt.height,0,Mt,Ft,tt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){At&&bt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Zt,k,ht[0].width,ht[0].height,tt.depth);for(let ut=0,ae=ht.length;ut<ae;ut++)if(j=ht[ut],I.format!==si)if(Mt!==null)if(At){if(Tt)if(I.layerUpdates.size>0){let zt=Fh(j.width,j.height,I.format,I.type);for(let Ct of I.layerUpdates){let le=j.data.subarray(Ct*zt/j.data.BYTES_PER_ELEMENT,(Ct+1)*zt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ut,0,0,Ct,j.width,j.height,1,Mt,le)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,tt.depth,Mt,j.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ut,k,j.width,j.height,tt.depth,0,j.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Tt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,tt.depth,Mt,Ft,j.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ut,k,j.width,j.height,tt.depth,0,Mt,Ft,j.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{At&&bt&&e.texStorage2D(r.TEXTURE_2D,Zt,k,ht[0].width,ht[0].height);for(let ut=0,ae=ht.length;ut<ae;ut++)j=ht[ut],I.format!==si?Mt!==null?At?Tt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ut,0,0,j.width,j.height,Mt,j.data):e.compressedTexImage2D(r.TEXTURE_2D,ut,k,j.width,j.height,0,j.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Tt&&e.texSubImage2D(r.TEXTURE_2D,ut,0,0,j.width,j.height,Mt,Ft,j.data):e.texImage2D(r.TEXTURE_2D,ut,k,j.width,j.height,0,Mt,Ft,j.data)}else if(I.isDataArrayTexture)if(At){if(bt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Zt,k,tt.width,tt.height,tt.depth),Tt)if(I.layerUpdates.size>0){let ut=Fh(tt.width,tt.height,I.format,I.type);for(let ae of I.layerUpdates){let zt=tt.data.subarray(ae*ut/tt.data.BYTES_PER_ELEMENT,(ae+1)*ut/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ae,tt.width,tt.height,1,Mt,Ft,zt)}I.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,Mt,Ft,tt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,k,tt.width,tt.height,tt.depth,0,Mt,Ft,tt.data);else if(I.isData3DTexture)At?(bt&&e.texStorage3D(r.TEXTURE_3D,Zt,k,tt.width,tt.height,tt.depth),Tt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,Mt,Ft,tt.data)):e.texImage3D(r.TEXTURE_3D,0,k,tt.width,tt.height,tt.depth,0,Mt,Ft,tt.data);else if(I.isFramebufferTexture){if(bt)if(At)e.texStorage2D(r.TEXTURE_2D,Zt,k,tt.width,tt.height);else{let ut=tt.width,ae=tt.height;for(let zt=0;zt<Zt;zt++)e.texImage2D(r.TEXTURE_2D,zt,k,ut,ae,0,Mt,Ft,null),ut>>=1,ae>>=1}}else if(I.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ut=r.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ut){ut.appendChild(tt),f.add(I),ut.onpaint=le=>{let Ze=le.changedElements;for(let Xi of f)Ze.includes(Xi.image)&&(Xi.needsUpdate=!0)},ut.requestPaint();return}let ae;try{ae=ut.getElementImageDefaultSize(tt)}catch(le){if(le.name!=="InvalidStateError")throw le;ut.requestPaint();return}let zt=Math.ceil(ae.width),Ct=Math.ceil(ae.height);if(zt===0||Ct===0)return;(bt||N.__width!==zt||N.__height!==Ct)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,zt,Ct,0,r.RGBA,r.UNSIGNED_BYTE,null),N.__width=zt,N.__height=Ct),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,tt,{width:zt,height:Ct}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ht.length>0){if(At&&bt){let ut=ee(ht[0]);e.texStorage2D(r.TEXTURE_2D,Zt,k,ut.width,ut.height)}for(let ut=0,ae=ht.length;ut<ae;ut++)j=ht[ut],At?Tt&&e.texSubImage2D(r.TEXTURE_2D,ut,0,0,Mt,Ft,j):e.texImage2D(r.TEXTURE_2D,ut,k,Mt,Ft,j);I.generateMipmaps=!1}else if(At){if(bt){let ut=ee(tt);e.texStorage2D(r.TEXTURE_2D,Zt,k,ut.width,ut.height)}Tt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Ft,tt)}else e.texImage2D(r.TEXTURE_2D,0,k,Mt,Ft,tt);w(I)&&I.mipmapsAutoUpdate===!0&&M(lt),yt.__version=xt.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function Dt(N,I,V){if(I.image.length!==6)return;let lt=ge(N,I),et=I.source;e.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+V);let xt=i.get(et);if(et.version!==xt.__version||lt===!0){e.activeTexture(r.TEXTURE0+V);let yt=we.getPrimaries(we.workingColorSpace),$=I.colorSpace===Ci?null:we.getPrimaries(I.colorSpace),tt=I.colorSpace===Ci||yt===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Mt=I.isCompressedTexture||I.image[0].isCompressedTexture,Ft=I.image[0]&&I.image[0].isDataTexture,k=[];for(let Ct=0;Ct<6;Ct++)!Mt&&!Ft?k[Ct]=_(I.image[Ct],!0,n.maxCubemapSize):k[Ct]=Ft?I.image[Ct].image:I.image[Ct],k[Ct]=Kt(I,k[Ct]);let j=k[0],ht=s.convert(I.format,I.colorSpace),At=s.convert(I.type),bt=g(I.internalFormat,ht,At,I.normalized,I.colorSpace),Tt=I.isVideoTexture!==!0,Zt=xt.__version===void 0||lt===!0,ut=et.dataReady,ae=y(I,j);re(r.TEXTURE_CUBE_MAP,I);let zt;if(I.isDepthTexture){if(bt=v(I.format===bn,I.type),Zt)if(Tt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,bt,j.width,j.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,bt,j.width,j.height,0,ht,At,null)}else if(Mt){Tt&&Zt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ae,bt,j.width,j.height);for(let Ct=0;Ct<6;Ct++){zt=k[Ct].mipmaps;for(let le=0;le<zt.length;le++){let Ze=zt[le];I.format!==si?ht!==null?Tt?ut&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,0,0,Ze.width,Ze.height,ht,Ze.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,bt,Ze.width,Ze.height,0,Ze.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,0,0,Ze.width,Ze.height,ht,At,Ze.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,bt,Ze.width,Ze.height,0,ht,At,Ze.data)}}}else{if(zt=I.mipmaps,Tt&&Zt){zt.length>0&&ae++;let Ct=ee(k[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ae,bt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ft){Tt?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,k[Ct].width,k[Ct].height,ht,At,k[Ct].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,bt,k[Ct].width,k[Ct].height,0,ht,At,k[Ct].data);for(let le=0;le<zt.length;le++){let Xi=zt[le].image[Ct].image;Tt?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,0,0,Xi.width,Xi.height,ht,At,Xi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,bt,Xi.width,Xi.height,0,ht,At,Xi.data)}}else{Tt?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ht,At,k[Ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,bt,ht,At,k[Ct]);for(let le=0;le<zt.length;le++){let Ze=zt[le];Tt?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,0,0,ht,At,Ze.image[Ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,bt,ht,At,Ze.image[Ct])}}}w(I)&&I.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),xt.__version=et.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function Et(N,I,V,lt,et,xt){let yt=s.convert(V.format,V.colorSpace),$=s.convert(V.type),tt=g(V.internalFormat,yt,$,V.normalized,V.colorSpace),Mt=i.get(I),Ft=i.get(V);if(Ft.__renderTarget=I,!Mt.__hasExternalTextures){let k=Math.max(1,I.width>>xt),j=Math.max(1,I.height>>xt);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,xt,tt,k,j,I.depth,0,yt,$,null):e.texImage2D(et,xt,tt,k,j,0,yt,$,null)}e.bindFramebuffer(r.FRAMEBUFFER,N),vt(I)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,lt,et,Ft.__webglTexture,0,Pe(I)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,lt,et,Ft.__webglTexture,xt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function oe(N,I,V){if(r.bindRenderbuffer(r.RENDERBUFFER,N),I.depthBuffer){let lt=I.depthTexture,et=lt&&lt.isDepthTexture?lt.type:null,xt=v(I.stencilBuffer,et),yt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;vt(I)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe(I),xt,I.width,I.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe(I),xt,I.width,I.height):r.renderbufferStorage(r.RENDERBUFFER,xt,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,yt,r.RENDERBUFFER,N)}else{let lt=I.textures;for(let et=0;et<lt.length;et++){let xt=lt[et],yt=s.convert(xt.format,xt.colorSpace),$=s.convert(xt.type),tt=g(xt.internalFormat,yt,$,xt.normalized,xt.colorSpace);vt(I)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe(I),tt,I.width,I.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe(I),tt,I.width,I.height):r.renderbufferStorage(r.RENDERBUFFER,tt,I.width,I.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Gt(N,I,V){let lt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(I.depthTexture);et.__renderTarget=I;let xt=lt?I.depthTexture.image[0]:I.depthTexture.image;(!et.__webglTexture||xt.width!==I.width||xt.height!==I.height)&&(xt.width=I.width,xt.height=I.height,I.depthTexture.needsUpdate=!0),lt?ct(I.depthTexture,0):ft(I.depthTexture,0);let yt=et.__webglTexture,$=Pe(I),tt=lt?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,Mt=I.depthTexture.format===bn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(I.depthTexture.format===vn)vt(I)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,tt,yt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,Mt,tt,yt,0);else if(I.depthTexture.format===bn)vt(I)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,tt,yt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,Mt,tt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(N){let I=i.get(N),V=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let lt=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),lt){let et=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,lt.removeEventListener("dispose",et)};lt.addEventListener("dispose",et),I.__depthDisposeCallback=et}I.__boundDepthTexture=lt}if(N.depthTexture&&!I.__autoAllocateDepthBuffer)if(V)for(let lt=0;lt<6;lt++)Gt(I.__webglFramebuffer[lt],N,lt);else N.texture.mipmaps.length>0?Gt(I.__webglFramebuffer[0],N,0):Gt(I.__webglFramebuffer,N,0);else if(V){I.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(r.FRAMEBUFFER,I.__webglFramebuffer[lt]),I.__webglDepthbuffer[lt]===void 0)I.__webglDepthbuffer[lt]=r.createRenderbuffer(),oe(I.__webglDepthbuffer[lt],N,!1);else{let et=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xt=I.__webglDepthbuffer[lt];r.bindRenderbuffer(r.RENDERBUFFER,xt),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,xt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=r.createRenderbuffer(),oe(I.__webglDepthbuffer,N,!1);else{let et=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xt=I.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,xt),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,xt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ve(N,I,V){let lt=i.get(N);I!==void 0&&Et(lt.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&de(N)}function Ee(N){let I=N.texture,V=i.get(N),lt=i.get(I);N.addEventListener("dispose",B),T(N);let et=N.textures,xt=N.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(lt.__webglTexture===void 0&&(lt.__webglTexture=r.createTexture()),lt.__version=I.version,o.memory.textures++),xt){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(I.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let tt=0;tt<I.mipmaps.length;tt++)V.__webglFramebuffer[$][tt]=r.createFramebuffer()}else V.__webglFramebuffer[$]=r.createFramebuffer()}else{if(I.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<I.mipmaps.length;$++)V.__webglFramebuffer[$]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(yt)for(let $=0,tt=et.length;$<tt;$++){let Mt=i.get(et[$]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=r.createTexture(),o.memory.textures++)}if(N.samples>0&&vt(N)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<et.length;$++){let tt=et[$];V.__webglColorRenderbuffer[$]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let Mt=s.convert(tt.format,tt.colorSpace),Ft=s.convert(tt.type),k=g(tt.internalFormat,Mt,Ft,tt.normalized,tt.colorSpace,N.isXRRenderTarget===!0),j=Pe(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,j,k,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,V.__webglColorRenderbuffer[$])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),oe(V.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(xt){e.bindTexture(r.TEXTURE_CUBE_MAP,lt.__webglTexture),re(r.TEXTURE_CUBE_MAP,I);for(let $=0;$<6;$++)if(I.mipmaps.length>0)for(let tt=0;tt<I.mipmaps.length;tt++)Et(V.__webglFramebuffer[$][tt],N,I,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,tt);else Et(V.__webglFramebuffer[$],N,I,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(I)?M(r.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let $=0,tt=et.length;$<tt;$++){let Mt=et[$],Ft=i.get(Mt),k=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(k=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(k,Ft.__webglTexture),re(k,Mt),Et(V.__webglFramebuffer,N,Mt,r.COLOR_ATTACHMENT0+$,k,0),w(Mt)&&M(k)}e.unbindTexture()}else{let $=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&($=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture($,lt.__webglTexture),re($,I),I.mipmaps.length>0)for(let tt=0;tt<I.mipmaps.length;tt++)Et(V.__webglFramebuffer[tt],N,I,r.COLOR_ATTACHMENT0,$,tt);else Et(V.__webglFramebuffer,N,I,r.COLOR_ATTACHMENT0,$,0);w(I)?M($):I.mipmaps.length>0&&r.texParameteri($,r.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&de(N)}function G(N){let I=N.textures;for(let V=0,lt=I.length;V<lt;V++){let et=I[V];if(w(et)&&et.mipmapsAutoUpdate===!0){let xt=E(N),yt=i.get(et).__webglTexture;e.bindTexture(xt,yt),M(xt),e.unbindTexture()}}}let qe=[];function pe(N){if(N.samples>0){if(vt(N)===!1){let I=N.textures,V=N.width,lt=N.height,et=r.COLOR_BUFFER_BIT,xt=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=i.get(N),$=I.length>1;if($)for(let Mt=0;Mt<I.length;Mt++)e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Mt=0;Mt<I.length;Mt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),$){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[Mt]);let Ft=i.get(I[Mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ft,0)}r.blitFramebuffer(0,0,V,lt,0,0,V,lt,et,r.NEAREST),c===!0&&(qe.length=0,qe.push(r.COLOR_ATTACHMENT0+Mt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&qe.push(xt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),$)for(let Mt=0;Mt<I.length;Mt++){e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,yt.__webglColorRenderbuffer[Mt]);let Ft=i.get(I[Mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,Ft,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let I=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[I])}}}function Pe(N){return Math.min(n.maxSamples,N.samples)}function vt(N){let I=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Ve(N){let I=o.render.frame;h.get(N)!==I&&(h.set(N,I),N.update())}function Kt(N,I){let V=N.colorSpace,lt=N.format,et=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||V!==qr&&V!==Ci&&(we.getTransfer(V)===Ce?(lt!==si||et!==_i)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",V)),I}function ee(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=Nt,this.resetTextureUnits=W,this.getTextureUnits=it,this.setTextureUnits=ot,this.setTexture2D=ft,this.setTexture2DArray=gt,this.setTexture3D=Pt,this.setTextureCube=ct,this.rebindTextures=ve,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=vt,this.dispose=D}function Bv(r,t){function e(i,n=Ci){let s,o=we.getTransfer(n);if(i===_i)return r.UNSIGNED_BYTE;if(i===pc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return r.UNSIGNED_SHORT_5_5_5_1;if(i===xh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===wh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===gh)return r.BYTE;if(i===vh)return r.SHORT;if(i===yr)return r.UNSIGNED_SHORT;if(i===dc)return r.INT;if(i===an)return r.UNSIGNED_INT;if(i===Ti)return r.FLOAT;if(i===Ye)return r.HALF_FLOAT;if(i===Mh)return r.ALPHA;if(i===yh)return r.RGB;if(i===si)return r.RGBA;if(i===vn)return r.DEPTH_COMPONENT;if(i===bn)return r.DEPTH_STENCIL;if(i===_r)return r.RED;if(i===mc)return r.RED_INTEGER;if(i===fs)return r.RG;if(i===gc)return r.RG_INTEGER;if(i===vc)return r.RGBA_INTEGER;if(i===Bo||i===Ro||i===Io||i===Po)if(o===Ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Bo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Bo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ro)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xc||i===wc||i===Mc||i===yc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===Sc||i===Ec||i===bc||i===Tc||i===Do||i===Cc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===_c||i===Sc)return o===Ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ec)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===bc)return s.COMPRESSED_R11_EAC;if(i===Tc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Do)return s.COMPRESSED_RG11_EAC;if(i===Cc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bc||i===Rc||i===Ic||i===Pc||i===Dc||i===Lc||i===Uc||i===Fc||i===Nc||i===Oc||i===kc||i===Hc||i===zc||i===Qc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ic)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qc)return o===Ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Vc||i===Jc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Gc)return o===Ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wc||i===Kc||i===Lo||i===Yc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Wc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xt({vertexShader:Rv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new Be(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends xn{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",A=new Zh,m={},_=e.getContextAttributes(),w=null,M=null,E=[],g=[],v=new rt,y=null,T=null,S=new hi;S.viewport=new ce;let b=new hi;b.viewport=new ce;let B=[S,b],C=new cc,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ft=E[Y];return ft===void 0&&(ft=new lr,E[Y]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Y){let ft=E[Y];return ft===void 0&&(ft=new lr,E[Y]=ft),ft.getGripSpace()},this.getHand=function(Y){let ft=E[Y];return ft===void 0&&(ft=new lr,E[Y]=ft),ft.getHandSpace()};function L(Y){let ft=g.indexOf(Y.inputSource);if(ft===-1)return;let gt=E[ft];gt!==void 0&&(gt.update(Y.inputSource,Y.frame,l||o),gt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",z);for(let Y=0;Y<E.length;Y++){let ft=g[Y];ft!==null&&(g[Y]=null,E[Y].disconnect(ft))}R=null,D=null,A.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(w),d=null,u=null,f=null,n=null,M=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),T!==null){let Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",U),n.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Pt=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=_.stencil?bn:vn,Pt=_.stencil?Is:an);let Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Lt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new We(u.textureWidth,u.textureHeight,{format:si,type:_i,depthTexture:new Hn(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,gt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new We(d.framebufferWidth,d.framebufferHeight,{format:si,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),Nt.setContext(n),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function z(Y){for(let ft=0;ft<Y.removed.length;ft++){let gt=Y.removed[ft],Pt=g.indexOf(gt);Pt>=0&&(g[Pt]=null,E[Pt].disconnect(gt))}for(let ft=0;ft<Y.added.length;ft++){let gt=Y.added[ft],Pt=g.indexOf(gt);if(Pt===-1){for(let Lt=0;Lt<E.length;Lt++)if(Lt>=g.length){g.push(gt),Pt=Lt;break}else if(g[Lt]===null){g[Lt]=gt,Pt=Lt;break}if(Pt===-1)break}let ct=E[Pt];ct&&ct.connect(gt)}}function H(Y,ft){ft===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ft.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let ft=Y.near,gt=Y.far;A.texture!==null&&(A.depthNear>0&&(ft=A.depthNear),A.depthFar>0&&(gt=A.depthFar)),C.near=b.near=S.near=ft,C.far=b.far=S.far=gt,(R!==C.near||D!==C.far)&&(n.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,D=C.far),C.layers.mask=Y.layers.mask|6,S.layers.mask=C.layers.mask&-5,b.layers.mask=C.layers.mask&-3;let Pt=Y.parent,ct=C.cameras;H(C,Pt);for(let Lt=0;Lt<ct.length;Lt++)H(ct[Lt],Pt);C.projectionMatrix.copy(S.projectionMatrix),C.projectionMatrixInverse.copy(S.projectionMatrixInverse),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,C,Pt)};function W(Y,ft,gt){gt===null?Y.matrix.copy(ft.matrixWorld):(Y.matrix.copy(gt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ft.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ft.projectionMatrix),Y.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ar*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(C)},this.getCameraTexture=function(Y){return m[Y]};let it=null;function ot(Y,ft){if(h=ft.getViewerPose(l||o),p=ft,h!==null){let gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Pt=!1;gt.length!==C.cameras.length&&(C.cameras.length=0,Pt=!0);for(let Qt=0;Qt<gt.length;Qt++){let re=gt[Qt],ge=null;if(d!==null)ge=d.getViewport(re);else{let wt=f.getViewSubImage(u,re);ge=wt.viewport,Qt===0&&(t.setRenderTargetTextures(M,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(M))}let st=B[Qt];st===void 0&&(st=new hi,st.layers.enable(Qt),st.viewport=new ce,B[Qt]=st),st.matrix.fromArray(re.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(re.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ge.x,ge.y,ge.width,ge.height),Qt===0&&(C.matrix.copy(st.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Pt===!0&&C.cameras.push(st)}let ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Qt=f.getDepthInformation(gt[0]);Qt&&Qt.isValid&&Qt.texture&&A.init(Qt,n.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Qt=0;Qt<gt.length;Qt++){let re=gt[Qt].camera;if(re){let ge=m[re];ge||(ge=new co,m[re]=ge);let st=f.getCameraImage(re);ge.sourceTexture=st}}}}for(let gt=0;gt<E.length;gt++){let Pt=g[gt],ct=E[gt];Pt!==null&&ct!==void 0&&ct.update(Pt,ft,l||o)}it&&it(Y,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Nt=new bd;Nt.setAnimationLoop(ot),this.setAnimationLoop=function(Y){it=Y},this.dispose=function(){}}},Pv=new jt,Fd=new ie;Fd.set(-1,0,0,0,1,0,0,0,1);function Dv(r,t){function e(A,m){A.matrixAutoUpdate===!0&&A.updateMatrix(),m.value.copy(A.matrix)}function i(A,m){m.color.getRGB(A.fogColor.value,Dh(r)),m.isFog?(A.fogNear.value=m.near,A.fogFar.value=m.far):m.isFogExp2&&(A.fogDensity.value=m.density)}function n(A,m,_,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(A,m):m.isMeshLambertMaterial?(s(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(A,m),f(A,m)):m.isMeshPhongMaterial?(s(A,m),h(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(A,m),u(A,m),m.isMeshPhysicalMaterial&&d(A,m,M)):m.isMeshMatcapMaterial?(s(A,m),p(A,m)):m.isMeshDepthMaterial?s(A,m):m.isMeshDistanceMaterial?(s(A,m),x(A,m)):m.isMeshNormalMaterial?s(A,m):m.isLineBasicMaterial?(o(A,m),m.isLineDashedMaterial&&a(A,m)):m.isPointsMaterial?c(A,m,_,w):m.isSpriteMaterial?l(A,m):m.isShadowMaterial?(A.color.value.copy(m.color),A.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(A,m){A.opacity.value=m.opacity,m.color&&A.diffuse.value.copy(m.color),m.emissive&&A.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(A.map.value=m.map,e(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.bumpMap&&(A.bumpMap.value=m.bumpMap,e(m.bumpMap,A.bumpMapTransform),A.bumpScale.value=m.bumpScale,m.side===mi&&(A.bumpScale.value*=-1)),m.normalMap&&(A.normalMap.value=m.normalMap,e(m.normalMap,A.normalMapTransform),A.normalScale.value.copy(m.normalScale),m.side===mi&&A.normalScale.value.negate()),m.displacementMap&&(A.displacementMap.value=m.displacementMap,e(m.displacementMap,A.displacementMapTransform),A.displacementScale.value=m.displacementScale,A.displacementBias.value=m.displacementBias),m.emissiveMap&&(A.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,A.emissiveMapTransform)),m.specularMap&&(A.specularMap.value=m.specularMap,e(m.specularMap,A.specularMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest);let _=t.get(m),w=_.envMap,M=_.envMapRotation;w&&(A.envMap.value=w,A.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(Fd),A.reflectivity.value=m.reflectivity,A.ior.value=m.ior,A.refractionRatio.value=m.refractionRatio),m.lightMap&&(A.lightMap.value=m.lightMap,A.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,A.lightMapTransform)),m.aoMap&&(A.aoMap.value=m.aoMap,A.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,A.aoMapTransform))}function o(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,m.map&&(A.map.value=m.map,e(m.map,A.mapTransform))}function a(A,m){A.dashSize.value=m.dashSize,A.totalSize.value=m.dashSize+m.gapSize,A.scale.value=m.scale}function c(A,m,_,w){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.size.value=m.size*_,A.scale.value=w*.5,m.map&&(A.map.value=m.map,e(m.map,A.uvTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function l(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.rotation.value=m.rotation,m.map&&(A.map.value=m.map,e(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,e(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function h(A,m){A.specular.value.copy(m.specular),A.shininess.value=Math.max(m.shininess,1e-4)}function f(A,m){m.gradientMap&&(A.gradientMap.value=m.gradientMap)}function u(A,m){A.metalness.value=m.metalness,m.metalnessMap&&(A.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,A.metalnessMapTransform)),A.roughness.value=m.roughness,m.roughnessMap&&(A.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,A.roughnessMapTransform)),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)}function d(A,m,_){A.ior.value=m.ior,m.diffuseRoughness>0&&(A.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),m.sheen>0&&(A.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),A.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(A.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,A.sheenColorMapTransform)),m.sheenRoughnessMap&&(A.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,A.sheenRoughnessMapTransform))),m.clearcoat>0&&(A.clearcoat.value=m.clearcoat,A.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(A.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,A.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(A.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mi&&A.clearcoatNormalScale.value.negate())),m.dispersion>0&&(A.dispersion.value=m.dispersion),m.retroreflectivity>0&&(A.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(A.iridescence.value=m.iridescence,A.iridescenceIOR.value=m.iridescenceIOR,A.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(A.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,A.iridescenceMapTransform)),m.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),m.transmission>0&&(A.transmission.value=m.transmission,A.transmissionSamplerMap.value=_.texture,A.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(A.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,A.transmissionMapTransform)),A.thickness.value=m.thickness,m.thicknessMap&&(A.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=m.attenuationDistance,A.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(A.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(A.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=m.specularIntensity,A.specularColor.value.copy(m.specularColor),m.specularColorMap&&(A.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,A.specularColorMapTransform)),m.specularIntensityMap&&(A.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,A.specularIntensityMapTransform))}function p(A,m){m.matcap&&(A.matcap.value=m.matcap)}function x(A,m){let _=t.get(m).light;A.referencePosition.value.setFromMatrixPosition(_.matrixWorld),A.nearDistance.value=_.shadow.camera.near,A.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Lv(r,t,e,i){let n={},s={};function o(_,w){let M=w.program;i.uniformBlockBinding(_,M,n[_.id])}function a(_,w){let M=n[_.id];M===void 0&&(p(_),M=c(_),n[_.id]=M,_.addEventListener("dispose",A));let E=w.program;i.updateUBOMapping(_,E);let g=t.render.frame;s[_.id]!==g&&(l(_),s[_.id]=g)}function c(_){let w=r.createBuffer(),M=_.__size,E=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,M,E),r.bindBuffer(r.UNIFORM_BUFFER,null),w}function l(_){let w=n[_.id],M=_.uniforms,E=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let g=0,v=M.length;g<v;g++){let y=M[g];if(Array.isArray(y))for(let T=0,S=y.length;T<S;T++)h(y[T],g,T,E);else h(y,g,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,w,M,E){if(u(_,w,M,E)===!0){let g=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let T=0;T<v.length;T++){let S=v[T],b=x(S,!0);f(S,_.__data,y),y+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,g,_.__data)}}function f(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function u(_,w,M,E){let g=_.value,v=w+"_"+M;if(Array.isArray(g)){E[v]===void 0&&(E[v]=[]);let y=E[v],T=!1;for(let S=0;S<g.length;S++)d(g[S],y,S)===!0&&(T=!0);return T}return d(g,E,v)}function d(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{let E=w[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let w=_.uniforms,M=0,E=16;for(let v=0,y=w.length;v<y;v++){let T=Array.isArray(w[v])?w[v]:[w[v]];for(let S=0,b=T.length;S<b;S++){let B=T[S],C=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(w[v])||Array.isArray(B.value),D=M;for(let U=0,z=C.length;U<z;U++){let H=C[U],W=x(H,R),it=M%E,ot=it%W.boundary,Nt=it+ot;M+=ot,Nt!==0&&E-Nt<W.storage&&(M+=E-Nt),U===0&&(D=M),M+=W.storage}let L=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new L((M-D)/Float32Array.BYTES_PER_ELEMENT),B.__offset=D}}let g=M%E;return g>0&&(M+=E-g),_.__size=M,_.__cache={},this}function x(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function A(_){let w=_.target;w.removeEventListener("dispose",A),r.deleteBuffer(n[w.id]),delete n[w.id],delete s[w.id]}function m(){for(let _ in n)r.deleteBuffer(n[_]);n={},s={}}return{bind:o,update:a,dispose:m}}var Uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function Fv(){return Tn===null&&(Tn=new Pi(Uv,16,16,fs,Ye),Tn.name="DFG_LUT",Tn.minFilter=ke,Tn.magFilter=ke,Tn.wrapS=An,Tn.wrapT=An,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var br=class{constructor(t={}){let{canvas:e=Wf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=_i}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,A=new Set([vc,gc,mc]),m=new Set([_i,an,yr,Is,pc,Ac]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,g=null,v=[],y=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,b=!1,B=null,C=null,R=null,D=null;this._outputColorSpace=Oe;let L=0,U=0,z=null,H=-1,W=null,it=new ce,ot=new ce,Nt=null,Y=new X(0),ft=0,gt=e.width,Pt=e.height,ct=1,Lt=null,me=null,Qt=new ce(0,0,gt,Pt),re=new ce(0,0,gt,Pt),ge=!1,st=new ns,wt=new ka,mt=!1,Dt=!1,Et=new jt,oe=new F,Gt=new ce,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Ee(){return z===null?ct:1}let G=i;function qe(P,Q){return e.getContext(P,Q)}let pe,Pe,vt,Ve,Kt,ee,N,I,V,lt,et,xt,yt,$,tt,Mt,Ft,k,j,ht,At,bt,Tt;try{let P={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),G===null){let Q="webgl2";if(G=qe(Q,P),G===null)throw qe(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(P){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Yt("WebGLRenderer: "+P.message),P}function Zt(){pe=new Kg(G),pe.init(),At=new Bv(G,pe),Pe=new Fg(G,pe,t,At),vt=new Tv(G,pe),Pe.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),C=G.createFramebuffer(),R=G.createFramebuffer(),D=G.createFramebuffer(),Ve=new qg(G),Kt=new dv,ee=new Cv(G,pe,vt,Kt,Pe,At,Ve),N=new Wg(S),I=new XA(G),bt=new Lg(G,I),V=new Yg(G,I,Ve,bt),lt=new jg(G,V,I,bt,Ve),k=new Zg(G,Pe,ee),tt=new Ng(Kt),et=new fv(S,N,pe,Pe,bt,tt),xt=new Dv(S,Kt),yt=new Av,$=new Mv(pe),Ft=new Dg(S,N,vt,lt,p,c),Mt=new bv(S,lt,Pe),Tt=new Lv(G,Ve,Pe,vt),j=new Ug(G,pe,Ve),ht=new Xg(G,pe,Ve),Ve.programs=et.programs,S.capabilities=Pe,S.extensions=pe,S.properties=Kt,S.renderLists=yt,S.shadowMap=Mt,S.state=vt,S.info=Ve}x!==_i&&(T=new t1(x,e.width,e.height,a,n,s));let ut=new jh(S,G);this.xr=ut,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=pe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=pe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(P){P===void 0||P===ct||(ct=P,this.setSize(gt,Pt,!1))},this.getSize=function(P){return P.set(gt,Pt)},this.setSize=function(P,Q,Z=!0){if(ut.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=P,Pt=Q,e.width=Math.floor(P*ct),e.height=Math.floor(Q*ct),Z===!0&&(e.style.width=P+"px",e.style.height=Q+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,P,Q)},this.getDrawingBufferSize=function(P){return P.set(gt*ct,Pt*ct).floor()},this.setDrawingBufferSize=function(P,Q,Z){gt=P,Pt=Q,ct=Z,e.width=Math.floor(P*Z),e.height=Math.floor(Q*Z),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,P,Q)},this.setEffects=function(P){if(x===_i){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Q=0;Q<P.length;Q++)if(P[Q].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(it)},this.getViewport=function(P){return P.copy(Qt)},this.setViewport=function(P,Q,Z,J){P.isVector4?Qt.set(P.x,P.y,P.z,P.w):Qt.set(P,Q,Z,J),vt.viewport(it.copy(Qt).multiplyScalar(Ee()).round())},this.getScissor=function(P){return P.copy(re)},this.setScissor=function(P,Q,Z,J){P.isVector4?re.set(P.x,P.y,P.z,P.w):re.set(P,Q,Z,J),vt.scissor(ot.copy(re).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(P){vt.setScissorTest(ge=P)},this.setOpaqueSort=function(P){Lt=P},this.setTransparentSort=function(P){me=P},this.getClearColor=function(P){return P.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(P=!0,Q=!0,Z=!0){let J=0;if(P){let K=!1;if(z!==null){let _t=z.texture.format;K=A.has(_t)}if(K){let _t=z.texture.type,Ot=m.has(_t),St=Ft.getClearColor(),Rt=Ft.getClearAlpha(),Jt=St.r,te=St.g,xe=St.b;Ot?(_[0]=Jt,_[1]=te,_[2]=xe,_[3]=Rt,G.clearBufferuiv(G.COLOR,0,_)):(w[0]=Jt,w[1]=te,w[2]=xe,w[3]=Rt,G.clearBufferiv(G.COLOR,0,w))}else J|=G.COLOR_BUFFER_BIT}Q&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),B=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),T!==null&&T.dispose(),Ft.dispose(),yt.dispose(),$.dispose(),ee.dispose(),Kt.dispose(),N.dispose(),lt.dispose(),V.dispose(),bt.dispose(),Tt.dispose(),et.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",gu),ut.removeEventListener("sessionend",vu),ms.stop()};function ae(P){P.preventDefault(),Bh("WebGLRenderer: Context Lost."),b=!0}function zt(){Bh("WebGLRenderer: Context Restored."),b=!1;let P=Ve.autoReset,Q=Mt.enabled,Z=Mt.autoUpdate,J=Mt.needsUpdate,K=Mt.type;Zt(),Ve.autoReset=P,Mt.enabled=Q,Mt.autoUpdate=Z,Mt.needsUpdate=J,Mt.type=K}function Ct(P){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function le(P){let Q=P.target;Q.removeEventListener("dispose",le),Ze(Q)}function Ze(P){Xi(P),Kt.remove(P)}function Xi(P){let Q=Kt.get(P).programs;Q!==void 0&&(Q.forEach(function(Z){et.releaseProgram(Z)}),(P.isShaderMaterial||P.isNodeMaterial)&&et.releaseShaderCache(P))}this.renderBufferDirect=function(P,Q,Z,J,K,_t){Q===null&&(Q=de);let Ot=K.isMesh&&K.matrixWorld.determinantAffine()<0,St=gp(P,Q,Z,J,K);vt.setMaterial(J,Ot);let Rt=Z.index,Jt=1;if(J.wireframe===!0){if(Rt=V.getWireframeAttribute(Z),Rt===void 0)return;Jt=2}let te=Z.drawRange,xe=Z.attributes.position,Ht=te.start*Jt,Ae=(te.start+te.count)*Jt;_t!==null&&(Ht=Math.max(Ht,_t.start*Jt),Ae=Math.min(Ae,(_t.start+_t.count)*Jt)),Rt!==null?(Ht=Math.max(Ht,0),Ae=Math.min(Ae,Rt.count)):xe!=null&&(Ht=Math.max(Ht,0),Ae=Math.min(Ae,xe.count));let Je=Ae-Ht;if(Je<0||Je===1/0)return;bt.setup(K,J,St,Z,Rt);let Ue,De=j;if(Rt!==null&&(Ue=I.get(Rt),De=ht,De.setIndex(Ue)),K.isMesh)J.wireframe===!0?(vt.setLineWidth(J.wireframeLinewidth*Ee()),De.setMode(G.LINES)):De.setMode(G.TRIANGLES);else if(K.isLine){let gi=J.linewidth;gi===void 0&&(gi=1),vt.setLineWidth(gi*Ee()),K.isLineSegments?De.setMode(G.LINES):K.isLineLoop?De.setMode(G.LINE_LOOP):De.setMode(G.LINE_STRIP)}else K.isPoints?De.setMode(G.POINTS):K.isSprite&&De.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))De.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let gi=K._multiDrawStarts,kt=K._multiDrawCounts,bi=K._multiDrawCount,be=Rt?I.get(Rt).bytesPerElement:1,gs=Kt.get(J).currentProgram.getUniforms();for(let vi=0;vi<bi;vi++)gs.setValue(G,"_gl_DrawID",vi),De.render(gi[vi]/be,kt[vi])}else if(K.isInstancedMesh)De.renderInstances(Ht,Je,K.count);else if(Z.isInstancedBufferGeometry){let gi=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,kt=Math.min(Z.instanceCount,gi);De.renderInstances(Ht,Je,kt)}else De.render(Ht,Je)};function mu(P,Q,Z,J){B!==null&&P.isNodeMaterial&&B.setObject(J,P),mt===!0&&tt.setState(P,Z,!1),P.transparent===!0&&P.side===_e&&P.forceSinglePass===!1?(P.side=mi,P.needsUpdate=!0,Fr(P,Q,J),P.side=cs,P.needsUpdate=!0,Fr(P,Q,J),P.side=_e):Fr(P,Q,J)}this.compile=function(P,Q,Z=null){Z===null&&(Z=P),B!==null&&B.renderStart(P,Q,Z),g=$.get(Z),g.init(Q),y.push(g),Z.traverseVisible(function(K){K.isLight&&K.layers.test(Q.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),P!==Z&&P.traverseVisible(function(K){K.isLight&&K.layers.test(Q.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights(),B!==null&&B.updateLights(g.state.lightsArray),Dt=this.localClippingEnabled,mt=tt.init(this.clippingPlanes,Dt),mt===!0&&tt.setGlobalState(this.clippingPlanes,Q),B!==null&&Mt.render(g.state.shadowsArray,Z,Q);let J=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let _t=K.material;if(_t)if(Array.isArray(_t))for(let Ot=0;Ot<_t.length;Ot++){let St=_t[Ot];mu(St,Z,Q,K),J.add(St)}else mu(_t,Z,Q,K),J.add(_t)}),g=y.pop(),B!==null&&B.renderEnd(),J},this.compileAsync=function(P,Q,Z=null){let J=this.compile(P,Q,Z);return new Promise(K=>{function _t(){if(J.forEach(function(Ot){let Rt=Kt.get(Ot).currentProgram;(Rt===void 0||Rt.isReady())&&J.delete(Ot)}),J.size===0){K(P);return}setTimeout(_t,10)}pe.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let vl=null;function Ap(P){vl&&vl(P)}function gu(){ms.stop()}function vu(){ms.start()}let ms=new bd;ms.setAnimationLoop(Ap),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(P){vl=P,ut.setAnimationLoop(P),P===null?ms.stop():ms.start()},ut.addEventListener("sessionstart",gu),ut.addEventListener("sessionend",vu),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;B!==null&&B.renderStart(P,Q);let Z=ut.enabled===!0&&ut.isPresenting===!0,J=T!==null&&(z===null||Z)&&T.begin(S,z);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Q),Q=ut.getCamera()),P.isScene===!0&&P.onBeforeRender(S,P,Q,z),g=$.get(P,y.length),g.init(Q),g.state.textureUnits=ee.getTextureUnits(),y.push(g),Et.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?wt.setFromArrayCamera(Q):st.setFromProjectionMatrix(Et,Ji,Q.reversedDepth),Dt=this.localClippingEnabled,mt=tt.init(this.clippingPlanes,Dt),E=yt.get(P,v.length),E.init(),v.push(E),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ot=S.xr.getDepthSensingMesh();Ot!==null&&xl(Ot,Q,-1/0,S.sortObjects)}xl(P,Q,0,S.sortObjects),E.finish(),B!==null&&B.updateLights(g.state.lightsArray),S.sortObjects===!0&&E.sort(Lt,me),ve=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ve&&Ft.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),mt===!0&&tt.beginShadows();let K=g.state.shadowsArray;if(Mt.render(K,P,Q),mt===!0&&tt.endShadows(),(J&&T.hasRenderPass())===!1){let Ot=E.opaque,St=E.transmissive;if(g.setupLights(),Q.isArrayCamera){let Rt=Q.cameras;if(St.length>0)for(let Jt=0,te=Rt.length;Jt<te;Jt++){let xe=Rt[Jt];wu(Ot,St,P,xe)}ve&&Ft.render(P);for(let Jt=0,te=Rt.length;Jt<te;Jt++){let xe=Rt[Jt];xu(E,P,xe,xe.viewport)}}else St.length>0&&wu(Ot,St,P,Q),ve&&Ft.render(P),xu(E,P,Q)}z!==null&&U===0&&(ee.updateMultisampleRenderTarget(z),ee.updateRenderTargetMipmap(z)),J&&T.end(S),P.isScene===!0&&P.onAfterRender(S,P,Q),bt.resetDefaultState(),H=-1,W=null,y.pop(),y.length>0?(g=y[y.length-1],ee.setTextureUnits(g.state.textureUnits),mt===!0&&tt.setGlobalState(S.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,B!==null&&B.renderEnd()};function xl(P,Q,Z,J){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){let Ot=Q.isArrayCamera?wt:st;if(!P.frustumCulled||P.intersectsFrustum(Ot)){J&&Gt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Et);let St=lt.update(P),Rt=P.material;Rt.visible&&E.push(P,St,Rt,Z,Gt.z,null,Q)}}else if(P.isMesh||P.isLine||P.isPoints){let Ot=Q.isArrayCamera?wt:st;if(!P.frustumCulled||P.intersectsFrustum(Ot)){let St=lt.update(P),Rt=P.material;if(J&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Gt.copy(P.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Gt.copy(St.boundingSphere.center)),Gt.applyMatrix4(P.matrixWorld).applyMatrix4(Et)),Array.isArray(Rt)){let Jt=St.groups;for(let te=0,xe=Jt.length;te<xe;te++){let Ht=Jt[te],Ae=Rt[Ht.materialIndex];Ae&&Ae.visible&&E.push(P,St,Ae,Z,Gt.z,Ht,Q)}}else Rt.visible&&E.push(P,St,Rt,Z,Gt.z,null,Q)}}}let _t=P.children;for(let Ot=0,St=_t.length;Ot<St;Ot++)xl(_t[Ot],Q,Z,J)}function xu(P,Q,Z,J){let{opaque:K,transmissive:_t,transparent:Ot}=P;g.setupLightsView(Z),mt===!0&&tt.setGlobalState(S.clippingPlanes,Z),J&&vt.viewport(it.copy(J)),K.length>0&&Ko(K,Q,Z),_t.length>0&&Ko(_t,Q,Z),Ot.length>0&&Ko(Ot,Q,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function wu(P,Q,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[J.id]===void 0){let Ht=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");g.state.transmissionRenderTarget[J.id]=new We(1,1,{generateMipmaps:!0,type:Ht?Ye:_i,minFilter:Yi,samples:Math.max(4,Pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let _t=g.state.transmissionRenderTarget[J.id],Ot=J.viewport||it;_t.setSize(Ot.z*S.transmissionResolutionScale,Ot.w*S.transmissionResolutionScale);let St=S.getRenderTarget(),Rt=S.getActiveCubeFace(),Jt=S.getActiveMipmapLevel();S.setRenderTarget(_t),S.getClearColor(Y),ft=S.getClearAlpha(),ft<1&&S.setClearColor(16777215,.5),S.clear(),ve&&Ft.render(Z);let te=S.toneMapping;S.toneMapping=Di;let xe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),g.setupLightsView(J),mt===!0&&tt.setGlobalState(S.clippingPlanes,J),Ko(P,Z,J),ee.updateMultisampleRenderTarget(_t),ee.updateRenderTargetMipmap(_t),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Ae=0,Je=Q.length;Ae<Je;Ae++){let Ue=Q[Ae],{object:De,geometry:gi,material:kt,group:bi}=Ue;if(kt.side===_e&&De.layers.test(J.layers)){let be=kt.side;kt.side=mi,kt.needsUpdate=!0,Mu(De,Z,J,gi,kt,bi),kt.side=be,kt.needsUpdate=!0,Ht=!0}}Ht===!0&&(ee.updateMultisampleRenderTarget(_t),ee.updateRenderTargetMipmap(_t))}S.setRenderTarget(St,Rt,Jt),S.setClearColor(Y,ft),xe!==void 0&&(J.viewport=xe),S.toneMapping=te}function Ko(P,Q,Z){let J=Q.isScene===!0?Q.overrideMaterial:null;for(let K=0,_t=P.length;K<_t;K++){let Ot=P[K],{object:St,geometry:Rt,group:Jt}=Ot,te=Ot.material;te.allowOverride===!0&&J!==null&&(te=J),St.layers.test(Z.layers)&&Mu(St,Q,Z,Rt,te,Jt)}}function Mu(P,Q,Z,J,K,_t){B!==null&&K.isNodeMaterial&&B.setObject(P,K),P.onBeforeRender(S,Q,Z,J,K,_t),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(S,Q,Z,J,P,_t),K.transparent===!0&&K.side===_e&&K.forceSinglePass===!1?(K.side=mi,K.needsUpdate=!0,S.renderBufferDirect(Z,Q,J,K,P,_t),K.side=cs,K.needsUpdate=!0,S.renderBufferDirect(Z,Q,J,K,P,_t),K.side=_e):S.renderBufferDirect(Z,Q,J,K,P,_t),P.onAfterRender(S,Q,Z,J,K,_t)}function yu(P){let Q=0;for(let Z of P)Z.texture!==null&&Q++;return Q}function Fr(P,Q,Z){Q.isScene!==!0&&(Q=de);let J=Kt.get(P),K=g.state.lights,_t=g.state.shadowsArray,Ot=K.state.version,St=et.getParameters(P,K.state,_t,Q,Z,g.state.lightProbeGridArray),Rt=et.getProgramCacheKey(St),Jt=J.programs;J.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Q.environment:null,J.fog=Q.fog;let te=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;J.envMap=N.get(P.envMap||J.environment,te),J.envMapRotation=J.environment!==null&&P.envMap===null?Q.environmentRotation:P.envMapRotation,Jt===void 0&&(P.addEventListener("dispose",le),Jt=new Map,J.programs=Jt,J.programVariants=new Map);let xe=Jt.get(Rt);if(xe!==void 0){if(J.currentProgram===xe&&J.lightsStateVersion===Ot)return Su(P,St),xe}else St.uniforms=et.getUniforms(P),B!==null&&P.isNodeMaterial&&B.build(P,Z,St),P.onBeforeCompile(St,S),xe=et.acquireProgram(St,Rt),Jt.set(Rt,xe),J.uniforms=St.uniforms;let Ht=J.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ht.clippingPlanes=tt.uniform),Su(P,St),J.needsLights=xp(P),J.lightsStateVersion=Ot,J.needsLights&&(Ht.ambientLightColor.value=K.state.ambient,Ht.sunLights.value=K.state.sun,Ht.sunLightShadows.value=K.state.sunShadow,Ht.directionalLights.value=K.state.directional,Ht.directionalLightShadows.value=K.state.directionalShadow,Ht.spotLights.value=K.state.spot,Ht.spotLightShadows.value=K.state.spotShadow,Ht.rectAreaLights.value=K.state.rectArea,Ht.ltc_1.value=K.state.rectAreaLTC1,Ht.ltc_2.value=K.state.rectAreaLTC2,Ht.pointLights.value=K.state.point,Ht.pointLightShadows.value=K.state.pointShadow,Ht.hemisphereLights.value=K.state.hemi,Ht.sunShadowMatrix.value=K.state.sunShadowMatrix,Ht.sunShadowCascade.value=K.state.sunShadowCascade,Ht.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ht.spotLightMatrix.value=K.state.spotLightMatrix,Ht.spotLightMap.value=K.state.spotLightMap,Ht.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=yu(g.state.lightProbeGridArray),J.currentProgram=xe,J.uniformsList=null,xe}function mp(P,Q,Z,J,K){let _t=Kt.get(P),Ot=_t.currentProgram.id+","+J+","+K,St=_t.programVariants.get(Ot);return St===void 0?(St=Fr(P,Q,Z),_t.programVariants.set(Ot,St)):(_t.currentProgram=St,_t.uniformsList=null,_t.outputColorSpace=J,_t.toneMapping=K),St}function _u(P){if(P.uniformsList===null){let Q=P.currentProgram.getUniforms();P.uniformsList=Sr.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function Su(P,Q){let Z=Kt.get(P);Z.outputColorSpace=Q.outputColorSpace,Z.batching=Q.batching,Z.batchingColor=Q.batchingColor,Z.instancing=Q.instancing,Z.instancingColor=Q.instancingColor,Z.instancingMorph=Q.instancingMorph,Z.skinning=Q.skinning,Z.morphTargets=Q.morphTargets,Z.morphNormals=Q.morphNormals,Z.morphColors=Q.morphColors,Z.morphTargetsCount=Q.morphTargetsCount,Z.numClippingPlanes=Q.numClippingPlanes,Z.numIntersection=Q.numClipIntersection,Z.vertexAlphas=Q.vertexAlphas,Z.vertexTangents=Q.vertexTangents,Z.toneMapping=Q.toneMapping}function gp(P,Q,Z,J,K){Q.isScene!==!0&&(Q=de),ee.resetTextureUnits();let _t=Q.fog,Ot=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?Q.environment:null,St=z===null?S.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:we.workingColorSpace,Rt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Jt=N.get(J.envMap||Ot,Rt),te=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,xe=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ht=!!Z.morphAttributes.position,Ae=!!Z.morphAttributes.normal,Je=!!Z.morphAttributes.color,Ue=Di;J.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ue=S.toneMapping);let De=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gi=De!==void 0?De.length:0,kt=Kt.get(J),bi=g.state.lights;if(mt===!0&&(Dt===!0||P!==W)){let Fe=P===W&&J.id===H;tt.setState(J,P,Fe)}let be=!1,gs=!1;J.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==bi.state.version||K.isBatchedMesh&&kt.batching===!1||!K.isBatchedMesh&&kt.batching===!0||K.isBatchedMesh&&kt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&kt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&kt.instancing===!1||!K.isInstancedMesh&&kt.instancing===!0||K.isSkinnedMesh&&kt.skinning===!1||!K.isSkinnedMesh&&kt.skinning===!0||K.isInstancedMesh&&kt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&kt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&kt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&kt.instancingMorph===!1&&K.morphTexture!==null||kt.envMap!==Jt||J.fog===!0&&kt.fog!==_t||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==tt.numPlanes||kt.numIntersection!==tt.numIntersection)||kt.vertexAlphas!==te||kt.vertexTangents!==xe||kt.morphTargets!==Ht||kt.morphNormals!==Ae||kt.morphColors!==Je||kt.morphTargetsCount!==gi||kt.numLightProbeGrids!==yu(g.state.lightProbeGridArray)?be=!0:(kt.outputColorSpace!==St||kt.toneMapping!==Ue)&&(gs=!0):(be=!0,kt.__version=J.version);let vi=kt.currentProgram;(be===!0||gs===!0)&&(vi=gs===!0?mp(J,Q,K,St,Ue):Fr(J,Q,K),B&&J.isNodeMaterial&&B.onUpdateProgram(J,vi,kt));let Yo=!1,Zn=!1,vs=!1,Se=vi.getUniforms(),li=kt.uniforms;if(vt.useProgram(vi.program)&&(Yo=!0,Zn=!0,vs=!0),J.id!==H&&(H=J.id,Zn=!0),Yo||W!==P){vt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Se.setValue(G,"projectionMatrix",P.projectionMatrix),Se.setValue(G,"viewMatrix",P.matrixWorldInverse);let ni=Se.map.cameraPosition;ni!==void 0&&ni.setValue(G,oe.setFromMatrixPosition(P.matrixWorld)),Pe.logarithmicDepthBuffer&&Se.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Se.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),W!==P&&(W=P,Zn=!0,vs=!0)}if(kt.needsLights&&(bi.state.sunShadowMap.length>0&&Se.setValue(G,"sunShadowMap",bi.state.sunShadowMap,ee),bi.state.directionalShadowMap.length>0&&Se.setValue(G,"directionalShadowMap",bi.state.directionalShadowMap,ee),bi.state.spotShadowMap.length>0&&Se.setValue(G,"spotShadowMap",bi.state.spotShadowMap,ee),bi.state.pointShadowMap.length>0&&Se.setValue(G,"pointShadowMap",bi.state.pointShadowMap,ee)),K.isSkinnedMesh){Se.setOptional(G,K,"bindMatrix"),Se.setOptional(G,K,"bindMatrixInverse");let Fe=K.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Se.setValue(G,"boneTexture",Fe.boneTexture,ee))}K.isBatchedMesh&&(Se.setOptional(G,K,"batchingTexture"),Se.setValue(G,"batchingTexture",K._matricesTexture,ee),Se.setOptional(G,K,"batchingIdTexture"),Se.setValue(G,"batchingIdTexture",K._indirectTexture,ee),Se.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&Se.setValue(G,"batchingColorTexture",K._colorsTexture,ee));let qi=Z.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&k.update(K,Z,vi),(Zn||kt.receiveShadow!==K.receiveShadow)&&(kt.receiveShadow=K.receiveShadow,Se.setValue(G,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&Q.environment!==null&&(li.envMapIntensity.value=Q.environmentIntensity),li.dfgLUT!==void 0&&(li.dfgLUT.value=Fv()),Zn){if(Se.setValue(G,"toneMappingExposure",S.toneMappingExposure),kt.needsLights&&vp(li,vs),_t&&J.fog===!0&&xt.refreshFogUniforms(li,_t),xt.refreshMaterialUniforms(li,J,ct,Pt,g.state.transmissionRenderTarget[P.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Fe=M,ni=0;for(let fn of g.state.lightProbeGridArray)fn.texture!==null&&(Fe.textures[ni]=fn.texture,Fe.min[ni]=fn.boundingBox.min,Fe.max[ni]=fn.boundingBox.max,Fe.resolution[ni]=fn.resolution,Fe.intensity[ni]=fn.intensity,ni++);for(let fn in Fe)Fe[fn].length=ni;li.probesSH.value=Fe.textures,li.probesMin.value=Fe.min,li.probesMax.value=Fe.max,li.probesResolution.value=Fe.resolution,li.probesIntensity.value=Fe.intensity}Sr.upload(G,_u(kt),li,ee)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Sr.upload(G,_u(kt),li,ee),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Se.setValue(G,"center",K.center),Se.setValue(G,"modelViewMatrix",K.modelViewMatrix),Se.setValue(G,"normalMatrix",K.normalMatrix),Se.setValue(G,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Fe=J.uniformsGroups;for(let ni=0,fn=Fe.length;ni<fn;ni++){let bu=Fe[ni];Tt.update(bu,vi),Tt.bind(bu,vi)}}return vi}function vp(P,Q){P.ambientLightColor.needsUpdate=Q,P.sunLights.needsUpdate=Q,P.sunLightShadows.needsUpdate=Q,P.directionalLights.needsUpdate=Q,P.directionalLightShadows.needsUpdate=Q,P.pointLights.needsUpdate=Q,P.pointLightShadows.needsUpdate=Q,P.spotLights.needsUpdate=Q,P.spotLightShadows.needsUpdate=Q,P.rectAreaLights.needsUpdate=Q,P.hemisphereLights.needsUpdate=Q}function xp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(P,Q,Z){let J=Kt.get(P);J.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Kt.get(P.texture).__webglTexture=Q,Kt.get(P.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Q){let Z=Kt.get(P);Z.__webglFramebuffer=Q,Z.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(P,Q=0,Z=0){z=P,L=Q,U=Z;let J=null,K=!1,_t=!1;if(P){let St=Kt.get(P);if(St.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(G.FRAMEBUFFER,St.__webglFramebuffer),it.copy(P.viewport),ot.copy(P.scissor),Nt=P.scissorTest,vt.viewport(it),vt.scissor(ot),vt.setScissorTest(Nt),H=-1;return}else if(St.__webglFramebuffer===void 0)ee.setupRenderTarget(P);else if(St.__hasExternalTextures)ee.rebindTextures(P,Kt.get(P.texture).__webglTexture,Kt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let te=P.depthTexture;if(St.__boundDepthTexture!==te){if(te!==null&&Kt.has(te)&&(P.width!==te.image.width||P.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(P)}}let Rt=P.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(_t=!0);let Jt=Kt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Jt[Q])?J=Jt[Q][Z]:J=Jt[Q],K=!0):P.samples>0&&ee.useMultisampledRTT(P)===!1?J=Kt.get(P).__webglMultisampledFramebuffer:Array.isArray(Jt)?J=Jt[Z]:J=Jt,it.copy(P.viewport),ot.copy(P.scissor),Nt=P.scissorTest}else it.copy(Qt).multiplyScalar(ct).round(),ot.copy(re).multiplyScalar(ct).round(),Nt=ge;if(Z!==0&&(J=C),vt.bindFramebuffer(G.FRAMEBUFFER,J)&&vt.drawBuffers(P,J),vt.viewport(it),vt.scissor(ot),vt.setScissorTest(Nt),K){let St=Kt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St.__webglTexture,Z)}else if(_t){let St=Q;for(let Rt=0;Rt<P.textures.length;Rt++){let Jt=Kt.get(P.textures[Rt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Rt,Jt.__webglTexture,Z,St)}}else if(P!==null&&Z!==0){let St=Kt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,St.__webglTexture,Z)}H=-1};function Eu(P){let Q=Kt.get(P);return(Q.__readFormat!==P.format||Q.__readType!==P.type)&&(Q.__readFormat=P.format,Q.__readType=P.type,Q.__formatReadable=Pe.textureFormatReadable(P.format),Q.__typeReadable=Pe.textureTypeReadable(P.type)),Q}this.readRenderTargetPixels=function(P,Q,Z,J,K,_t,Ot,St=0){if(!(P&&P.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Kt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ot!==void 0&&(Rt=Rt[Ot]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Jt=vt.getBoundFramebuffer(G.READ_FRAMEBUFFER);vt.bindFramebuffer(G.READ_FRAMEBUFFER,Rt);try{let te=P.textures[St],xe=te.format,Ht=te.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+St);let Ae=Eu(te);if(Ae.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=P.width-J&&Z>=0&&Z<=P.height-K&&G.readPixels(Q,Z,J,K,At.convert(xe),At.convert(Ht),_t)}finally{vt.bindFramebuffer(G.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(P,Q,Z,J,K,_t,Ot,St=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Kt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ot!==void 0&&(Rt=Rt[Ot]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(Q>=0&&Q<=P.width-J&&Z>=0&&Z<=P.height-K){let Jt=vt.getBoundFramebuffer(G.READ_FRAMEBUFFER);vt.bindFramebuffer(G.READ_FRAMEBUFFER,Rt);let te=P.textures[St],xe=te.format,Ht=te.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+St);let Ae=Eu(te);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Je),G.bufferData(G.PIXEL_PACK_BUFFER,_t.byteLength,G.STREAM_READ),G.readPixels(Q,Z,J,K,At.convert(xe),At.convert(Ht),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(G.READ_FRAMEBUFFER,Jt);let Ue=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Yf(G,Ue,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Je),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,_t),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Je),G.deleteSync(Ue),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Q=null,Z=0){let J=Math.pow(2,-Z),K=Math.floor(P.image.width*J),_t=Math.floor(P.image.height*J),Ot=Q!==null?Q.x:0,St=Q!==null?Q.y:0;ee.setTexture2D(P,0),vt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,Ot,St,K,_t),vt.unbindTexture()},this.copyTextureToTexture=function(P,Q,Z=null,J=null,K=0,_t=0){let Ot,St,Rt,Jt,te,xe,Ht,Ae,Je,Ue=P.isCompressedTexture?P.mipmaps[_t]:P.image;if(Z!==null)Ot=Z.max.x-Z.min.x,St=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Jt=Z.min.x,te=Z.min.y,xe=Z.isBox3?Z.min.z:0;else{let Se=Math.pow(2,-K);Ot=Math.floor(P.width*Se),St=Math.floor(P.height*Se),P.isDataArrayTexture?Rt=Ue.depth:P.isData3DTexture?Rt=Math.floor(Ue.depth*Se):Rt=1,Jt=0,te=0,xe=0}J!==null?(Ht=J.x,Ae=J.y,Je=J.z):(Ht=0,Ae=0,Je=0);let De=At.convert(Q.format),gi=At.convert(Q.type),kt;Q.isData3DTexture?(ee.setTexture3D(Q,0),kt=G.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(ee.setTexture2DArray(Q,0),kt=G.TEXTURE_2D_ARRAY):(ee.setTexture2D(Q,0),kt=G.TEXTURE_2D),vt.activeTexture(G.TEXTURE0),vt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Q.flipY),vt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),vt.pixelStorei(G.UNPACK_ALIGNMENT,Q.unpackAlignment);let bi=vt.getParameter(G.UNPACK_ROW_LENGTH),be=vt.getParameter(G.UNPACK_IMAGE_HEIGHT),gs=vt.getParameter(G.UNPACK_SKIP_PIXELS),vi=vt.getParameter(G.UNPACK_SKIP_ROWS),Yo=vt.getParameter(G.UNPACK_SKIP_IMAGES);vt.pixelStorei(G.UNPACK_ROW_LENGTH,Ue.width),vt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ue.height),vt.pixelStorei(G.UNPACK_SKIP_PIXELS,Jt),vt.pixelStorei(G.UNPACK_SKIP_ROWS,te),vt.pixelStorei(G.UNPACK_SKIP_IMAGES,xe);let Zn=P.isDataArrayTexture||P.isData3DTexture,vs=Q.isDataArrayTexture||Q.isData3DTexture;if(P.isDepthTexture){let Se=Kt.get(P),li=Kt.get(Q),qi=Kt.get(Se.__renderTarget),Fe=Kt.get(li.__renderTarget);vt.bindFramebuffer(G.READ_FRAMEBUFFER,qi.__webglFramebuffer),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let ni=0;ni<Rt;ni++)Zn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Kt.get(P).__webglTexture,K,xe+ni),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Kt.get(Q).__webglTexture,_t,Je+ni)),G.blitFramebuffer(Jt,te,Jt+Ot,te+St,Ht,Ae,Ht+Ot,Ae+St,G.DEPTH_BUFFER_BIT,G.NEAREST);vt.bindFramebuffer(G.READ_FRAMEBUFFER,null),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||Kt.has(P)){let Se=Kt.get(P),li=Kt.get(Q);vt.bindFramebuffer(G.READ_FRAMEBUFFER,R),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let qi=0;qi<Rt;qi++)Zn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Se.__webglTexture,K,xe+qi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Se.__webglTexture,K),vs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,li.__webglTexture,_t,Je+qi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,li.__webglTexture,_t),K!==0?G.blitFramebuffer(Jt,te,Jt+Ot,te+St,Ht,Ae,Ht+Ot,Ae+St,G.COLOR_BUFFER_BIT,G.NEAREST):vs?G.copyTexSubImage3D(kt,_t,Ht,Ae,Je+qi,Jt,te,Ot,St):G.copyTexSubImage2D(kt,_t,Ht,Ae,Jt,te,Ot,St);vt.bindFramebuffer(G.READ_FRAMEBUFFER,null),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else vs?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(kt,_t,Ht,Ae,Je,Ot,St,Rt,De,gi,Ue.data):Q.isCompressedArrayTexture?G.compressedTexSubImage3D(kt,_t,Ht,Ae,Je,Ue.width,Ue.height,Rt,De,Ue.data):G.texSubImage3D(kt,_t,Ht,Ae,Je,Ot,St,Rt,De,gi,Ue):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,_t,Ht,Ae,Ot,St,De,gi,Ue.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,_t,Ht,Ae,Ue.width,Ue.height,De,Ue.data):G.texSubImage2D(G.TEXTURE_2D,_t,Ht,Ae,Ot,St,De,gi,Ue);vt.pixelStorei(G.UNPACK_ROW_LENGTH,bi),vt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,be),vt.pixelStorei(G.UNPACK_SKIP_PIXELS,gs),vt.pixelStorei(G.UNPACK_SKIP_ROWS,vi),vt.pixelStorei(G.UNPACK_SKIP_IMAGES,Yo),_t===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&G.generateMipmap(kt),vt.unbindTexture()},this.initRenderTarget=function(P){Kt.get(P).__webglFramebuffer===void 0&&ee.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ee.setTextureCube(P,0):P.isData3DTexture?ee.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ee.setTexture2DArray(P,0):ee.setTexture2D(P,0),vt.unbindTexture()},this.resetState=function(){L=0,U=0,z=null,vt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var $h={pine:[{w:4.004,h:4.805,ax:1.05,ay:.26},{w:3.995,h:4.793,ax:1.719,ay:.291},{w:4.607,h:5.528,ax:2.685,ay:.201}],pineS:[{w:4.004,h:4.805,ax:1.05,ay:.26},{w:3.995,h:4.793,ax:1.719,ay:.291},{w:4.607,h:5.528,ax:2.685,ay:.201}],green:[{w:5.318,h:6.381,ax:1.479,ay:1.445},{w:7.177,h:8.613,ax:3.001,ay:1.964},{w:6.467,h:7.76,ax:3.035,ay:1.597}],spring:[{w:5.354,h:6.425,ax:1.865,ay:2.157},{w:5.644,h:6.773,ax:1.993,ay:1.156},{w:6.467,h:7.76,ax:3.035,ay:1.597}],autumn:[{w:5.318,h:6.381,ax:1.479,ay:1.445},{w:7.177,h:8.613,ax:3.001,ay:1.964},{w:6.467,h:7.76,ax:3.035,ay:1.597}],winter:[{w:5.056,h:6.068,ax:1.323,ay:1.312},{w:6.918,h:8.302,ax:2.851,ay:1.862},{w:6.138,h:7.365,ax:2.869,ay:1.433}],grass:[{w:1.032,h:.688,ax:.58,ay:.185},{w:1.184,h:.789,ax:.648,ay:.302},{w:1.183,h:.789,ax:.634,ay:.131},{w:1.565,h:1.044,ax:.759,ay:.135}]};var Ov=["pine","pineS","green","spring","autumn","winter"],tu={};function ai(r,t=!0,e=!1){if(tu[r])return tu[r];let i=new sn().load(r,()=>{i.ready=!0,(i.cbs||[]).forEach(n=>n())});return i.colorSpace=t?Oe:Ci,i.anisotropy=8,e&&(i.wrapS=i.wrapT=gn),tu[r]=i}var kv=(r,t)=>{let e=Ov.indexOf(r),i=$h[r][t];return[t/3,1-(e+1)/6,1/3,1/6,i.w,i.h,i.ax,i.ay]},Hv=r=>{let t=$h.grass[r];return[r/4,0,1/4,1,t.w,t.h,t.ax,t.ay]},Nd=r=>`
attribute vec3 iPos; attribute vec4 iUv; attribute vec4 iBox; attribute vec4 iS; // iS: \uD06C\uAE30, \uB4A4\uC9D1\uAE30, \uBC1D\uAE30, \uD754\uB4E4\uB9BC
uniform vec3 uRt; uniform vec2 uEl; uniform float uTime; uniform vec2 uPos[10]; varying vec2 vUv; varying float vT; varying float vF; varying float vFd; varying float vH;
void main(){ float row=position.y; float y01=row<.5?0.:row<1.5?iBox.w/iBox.y:1.; vUv=iUv.xy+vec2(position.x,y01)*iUv.zw; float qx=(position.x*iBox.x-iBox.z)*iS.y*iS.x, qy=(y01*iBox.y-iBox.w)*iS.x; vH=y01;
 float sw=sin(uTime*1.5+iPos.x*1.3+iPos.z*.9)*.6+sin(uTime*2.9+iPos.x*2.7)*.4; bool ft=iS.w<-5.; if(!ft) qx+=sw*iS.w*max(qy,0.); 
 vec3 w=iPos+uRt*qx; if(ft) w.z-=qy/uEl.y; else if(qy>=0.) w.y+=qy/uEl.x; else { w.y+=.012; w.z-=qy/uEl.y; }
 vT=iS.z; vFd=0.; ${r?"":"for(int i=0;i<10;i++){ vec2 d=iPos.xz-uPos[i]; if(abs(d.x)<.8&&d.y>-.12&&d.y<1.35) vFd=1.; }"}
 vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,zv=`
uniform sampler2D map; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; varying vec2 vUv; varying float vT; varying float vF; varying float vFd; varying float vH;
void main(){ vec4 c=texture2D(map,vUv,-.8); float a=clamp((c.a-.38)/max(fwidth(c.a),.02)+.5,0.,1.); if(a<.05) discard; if(vFd>.5) discard;
 float f=smoothstep(uFr.x,uFr.y,vF); gl_FragColor=vec4(mix(c.rgb*uTint*vT,uFog,f),a);
 #include <colorspace_fragment>
}`,Qv=`#include <packing>
uniform sampler2D map; varying vec2 vUv; void main(){ if(texture2D(map,vUv).a<.42) discard; gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }`;function Hi(r,t){let e=r.length,i=new Ai;i.setAttribute("position",new It([0,0,0,1,0,0,0,1,0,1,1,0,0,2,0,1,2,0],3)),i.setIndex([0,1,3,0,3,2,2,3,5,2,5,4]);let n=new Float32Array(e*3),s=new Float32Array(e*4),o=new Float32Array(e*4),a=new Float32Array(e*4);r=r.slice().sort((d,p)=>p[2]-d[2]),r.forEach(([d,p,x,A,m,_,w,M],E)=>{let g=Array.isArray(A)?A:A==="grass"?Hv(m):kv(A,m);n.set([d,p,x],E*3),s.set(g.slice(0,4),E*4),o.set(g.slice(4),E*4),a.set([_,M?-1:1,w,t.flat?-9:t.sway||0],E*4)});let c=(d,p,x)=>i.setAttribute(d,new Ge(p,x));c("iPos",n,3),c("iUv",s,4),c("iBox",o,4),c("iS",a,4),i.instanceCount=e;let l={value:t.map},h={map:l,uRt:t.uRt,uEl:{value:new rt(Math.cos(t.el),Math.sin(t.el))},uTime:t.uTime,uPos:t.uPos||{value:Array.from({length:10},()=>new rt(999,999))},uTint:t.uTint||{value:new F(1,1,1)},uFog:t.uFog||{value:new X("#000")},uFr:t.uFr||{value:new rt(1e5,1e6)}},f=new Xt({vertexShader:Nd(!1),fragmentShader:zv,uniforms:h,side:_e,alphaToCoverage:!0}),u=new Ut(i,f);if(u.frustumCulled=!1,t.sun){u.castShadow=!0;let d=new F(0,1,0).cross(t.sun).normalize();u.customDepthMaterial=new Xt({vertexShader:Nd(!0),fragmentShader:Qv,uniforms:{...h,uRt:{value:d}},side:_e})}return u}function Od(r,t){let e=ai("art/n_grass.webp",!0,!0),i=ai("art/n_dirt.webp",!0,!0),n=new ti({vertexColors:!0,map:i});return n.onBeforeCompile=s=>{s.uniforms.tG={value:e},s.uniforms.tD={value:i},s.uniforms.uRep={value:r},s.uniforms.uK={value:t??1},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tD; uniform float uRep; uniform float uK;`).replace("#include <map_fragment>",`
  { vec2 q=vMapUv*uRep; mat2 r=mat2(.8,.6,-.6,.8); vec3 g=texture2D(tG,q).rgb/vec3(0.2915,0.3208,0.1263), g2=texture2D(tG,r*q*.37).rgb/vec3(0.2915,0.3208,0.1263); vec3 d=texture2D(tD,q*.9).rgb/vec3(0.8659,0.8659,0.8659), d2=texture2D(tD,r*q*.31).rgb/vec3(0.8659,0.8659,0.8659);
   g=mix(vec3(dot(g,vec3(.333))),g,.45)*mix(vec3(1.),g2,.45); d=mix(vec3(1.),d,1.25)*mix(vec3(1.),d2,.6); vec3 vc=vColor.rgb; float gr=smoothstep(-.10,.035,vc.g-vc.r)*smoothstep(.0,.03,vc.g-vc.b); vec3 k=mix(d,g,gr); diffuseColor.rgb*=mix(vec3(1.),clamp(k,.15,2.4),uK); }`)},n}var Li=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float wv(vec2 p){ return n(p)*.55+n(p*2.13+7.)*.3+n(p*4.7+3.)*.15; }
vec2 gr(vec2 p){ float e=.12; float a=wv(p); return vec2(wv(p+vec2(e,0.))-a,wv(p+vec2(0.,e))-a)/e; }
vec2 flow(vec2 p,vec2 v,float t){ float a=fract(t),b=fract(t+.5); vec2 g=gr(p-v*(a-.5)), k=gr(p+17.3-v*(b-.5)); return mix(g,k,abs(a*2.-1.)); }`;function kd(r,t){let e=new Ai;e.setAttribute("position",new It([0,0,0,1,0,0,1,1,0,0,1,0],3)),e.setIndex([0,1,2,0,2,3]);let i=(f,u)=>{let d=new Ge(new Float32Array(r*u),u);return d.setUsage(cn),e.setAttribute(f,d),d},n=i("iP",4),s=i("iD",4),o=i("iK",4);e.instanceCount=0;let a=new sn().load("art/hq/flames.webp");a.colorSpace=Oe,a.anisotropy=4;let c=new Xt({transparent:!0,depthWrite:!1,side:_e,blending:Sn,blendSrc:hs,blendDst:En,uniforms:{map:{value:a},uTime:t,uInv:{value:0},uDim:{value:1}},vertexShader:"attribute vec4 iP; attribute vec4 iD; attribute vec4 iK; varying vec2 vU; varying vec4 vK; void main(){ vU=position.xy; vK=iK; vec3 v=normalize(cameraPosition-iP.xyz), d=normalize(iD.xyz), s=normalize(cross(iK.w>.5?d:vec3(0.,1.,0.),v)); vec3 w=iK.w>.5?iP.xyz+d*(position.x-.93)*iD.w+s*(position.y-.5)*iP.w:iP.xyz+d*(position.y-.04)*iD.w+s*(position.x-.5)*iP.w; vec4 mv=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mv; vec4 q=projectionMatrix*vec4(mv.xy,mv.z+.7,1.); gl_Position.z=q.z/q.w*gl_Position.w; }",fragmentShader:`uniform sampler2D map; uniform float uTime; uniform float uInv; uniform float uDim; varying vec2 vU; varying vec4 vK; ${Li}
   vec3 cel(float c,vec2 u){ c=mod(c,vK.w>.5?2.:4.); u=clamp(u,.012,.988); return texture2D(map,vec2((c+u.x)*.25,1.-(vK.x+1.-u.y)*.25)).rgb; }
   void main(){ float sd=floor(vK.y*64.+.5)/64., t=uTime*(vK.w>.5?3.2:1.)+sd*7.; vec2 u=vU; float y=vK.w>.5?1.-u.x:u.y; float a1=n(vec2(u.x*3.+sd*9.,y*2.6-t*2.1)), a2=n(vec2(u.x*7.-sd*5.,y*5.5-t*3.6)); vec2 wv2=vec2((a1-.5)*.20+(a2-.5)*.075,(a2-.5)*.10)*smoothstep(.02,.65,y); if(vK.w>.5) u+=wv2.yx*vec2(.4,.9); else { u+=wv2; u.y/=(.90+.16*n(vec2(t*1.3,sd*3.))); }
    float f=t*1.9+sd*4., c=floor(f), k=smoothstep(.25,.75,fract(f)); vec3 A=mix(cel(c+floor(sd*4.),u),cel(c+1.+floor(sd*4.),u),k); if(vK.w<.5) A*=.84+.30*n(vec2(t*4.,sd*11.)); A*=vK.z; if(u.y<0.||u.y>1.||u.x<0.||u.x>1.) A*=0.; float l=max(A.r,A.g); float al=smoothstep(.015,.42,l); if(al<.01) discard; vec3 o=min(A*uDim,.94); if(uInv>.5){ vec3 a=2.51-2.43*o,b=.03-.59*o,e=.14*o; o=(-b+sqrt(max(b*b+4.*a*e,0.)))/(2.*a); } gl_FragColor=vec4(o,al*.62);
   #include <colorspace_fragment>
   }`}),l=new Ut(e,c);l.frustumCulled=!1,l.renderOrder=6;let h=0;return{mesh:l,m:c,begin(){h=0},add(f,u,d,p,x,A,m,_,w,M,E,g){h>=r||(n.array.set([f,u,d,p],h*4),s.array.set([x,A,m,_],h*4),o.array.set([w,M,E,g?1:0],h*4),h++)},end(){n.needsUpdate=s.needsUpdate=o.needsUpdate=!0,e.instanceCount=h}}}function el(r,t,e,i=1){let n=c=>{let l=new Ai;l.setAttribute("position",new It([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]);let h=new Ge(new Float32Array(r*4),4),f=new Ge(new Float32Array(r),1);h.setUsage(cn),l.setAttribute("iP",h),l.setAttribute("iT",f),l.instanceCount=0;let u=new Xt({transparent:!0,depthWrite:!1,side:_e,blending:c?ls:Sn,blendSrc:hs,blendDst:En,uniforms:{uRt:t,uTime:e,uK:{value:i}},vertexShader:`attribute vec4 iP; attribute float iT; uniform vec3 uRt; uniform float uTime; varying vec2 vU; varying float vS; varying float vA; void main(){ vU=vec2(position.x+.5,position.y); vS=iP.x*7.3+iP.z*3.1; vA=clamp((uTime-iT)*1.4,0.,1.); float s=iP.w*vA; ${c?"vec3 w=iP.xyz+uRt*(position.x*s*(1.5+position.y*2.2)+position.y*position.y*s*.9)+vec3(0.,s*(.45+position.y*3.4),0.);":"vec3 w=iP.xyz+uRt*position.x*s*1.75+vec3(0.,position.y*s*1.95-.05*s,0.);"} vec4 mv=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mv; vec4 q=projectionMatrix*vec4(mv.xy,mv.z+.9,1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,fragmentShader:`uniform float uTime; uniform float uK; varying vec2 vU; varying float vS; varying float vA; ${Li}
   void main(){ float t=uTime+vS; vec2 u=vU; ${c?"float n1=wv(vec2(u.x*2.6+vS,u.y*3.4-t*.55)); float n2=wv(vec2(u.x*5.+vS,u.y*6.-t*.9)); float d=abs(u.x-.5)*2.; float a=smoothstep(.26,.66,n1*.7+n2*.35)*(1.-smoothstep(.35,1.,d))*smoothstep(0.,.12,u.y)*(1.-smoothstep(.45,1.,u.y)); vec3 c=mix(vec3(.10,.085,.075),vec3(.30,.28,.26),u.y+n2*.3); gl_FragColor=vec4(c,a*.88*vA*uK);":`float sd=floor(vS*32.+.5)/32.; float y=u.y*1.18-.10; float x=(u.x-.5)*1.9; float w1=wv(vec2(x*2.2+vS,y*2.4-t*1.5)); x+=(w1-.5)*.55*smoothstep(0.,.7,y); y+=(wv(vec2(x*3.+vS*2.,y*3.-t*1.2))-.5)*.10;
    float H=0.; for(int i=0;i<38;i++){ float k=float(i); float h1=h(vec2(k,sd)), h2=h(vec2(k+31.,sd)), h3=h(vec2(k+67.,sd)); float cy=t*(.62+.50*h1)+h2; float ph=fract(cy); float h4=h(vec2(k,floor(cy)+sd)); float px=(h4-.5)*1.15*(1.-.62*ph)+sin(cy*5.+k)*.05*ph; float py=ph*(.30+.80*h3*h3+.18*h3)*(1.15-abs(h4-.5)*.9); float r=mix(.115,.020,ph)*(.70+.6*h1); vec2 d=vec2(x-px,(y-py)*.52); H+=(1.-ph)*(1.-ph*.35)*smoothstep(0.,.10,ph)*exp(-dot(d,d)/(r*r)); }
    float e1=wv(vec2(x*5.+vS,y*3.6-t*3.0)), e2=wv(vec2(x*12.-vS,y*8.-t*5.0)); float f=H*(.52+.62*e1+.26*e2)-.10-.16*(1.-e2)*smoothstep(.1,.6,y);
    float a=smoothstep(.03,.75,f)*(1.-.35*smoothstep(.45,1.,y)); vec3 c=mix(vec3(.42,.11,.02),vec3(.86,.27,.03),smoothstep(.05,.5,f)); c=mix(c,vec3(1.,.42,.05),smoothstep(.32,.95,f)); c=mix(c,vec3(1.,.70,.22),smoothstep(.85,1.7,f)); c=mix(c,vec3(1.,.90,.60),smoothstep(1.9,3.2,f)); a*=vA; gl_FragColor=vec4(c*a*1.15,a*.72);`}
   #include <colorspace_fragment>
   }`}),d=new Ut(l,u);return d.frustumCulled=!1,d.renderOrder=c?7:6,d},s=n(!1),o=n(!0),a=0;return{fire:s,smoke:o,get n(){return a},clear(){a=0,s.geometry.instanceCount=o.geometry.instanceCount=0},add(c,l,h,f,u,d=1){if(!(a>=r)){s.geometry.attributes.iP.array.set([c,l,h,f],a*4),o.geometry.attributes.iP.array.set([c,l,h,f*d],a*4),s.geometry.attributes.iT.array[a]=o.geometry.attributes.iT.array[a]=u,a++;for(let p of[s,o])p.geometry.attributes.iP.needsUpdate=!0,p.geometry.attributes.iT.needsUpdate=!0,p.geometry.instanceCount=a}}}}var il=12,Hd=8,zd=.866,ye=(r,t)=>[r+.5*(t&1),t*zd],ci=5.75,Xe=3.5*zd,Wt=(r,t,e)=>r<t?t:r>e?e:r,at=(r,t,e)=>r+(t-r)*e,nt=(r,t,e)=>{let i=Wt((e-r)/(t-r),0,1);return i*i*(3-2*i)};function Re(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function nl(r,t){let e=Math.imul(r|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function He(r,t){let e=Math.floor(r),i=Math.floor(t),n=r-e,s=t-i,o=n*n*(3-2*n),a=s*s*(3-2*s);return at(at(nl(e,i),nl(e+1,i),o),at(nl(e,i+1),nl(e+1,i+1),o),a)}function fi(r,t,e=4){let i=0,n=.5,s=1;for(let o=0;o<e;o++)i+=n*He(r*s,t*s),n*=.5,s*=2.03;return i}var eu={plain:{sky:"#B8A987",fog:"#CBB994",sun:"#F4C98A",sunI:2.5,amb:1.25,dirt:"#CDB78B",grass:"#8E966A",rock:"#827C6C",gAmt:.5,fogN:15,fogF:34,drift:"dust",tint:[1.03,.98,.9]},forest:{sky:"#A3A48F",fog:"#B3B39B",sun:"#EFD3A0",sunI:2,amb:1.35,dirt:"#A6946C",grass:"#76825A",rock:"#77756A",gAmt:.75,fogN:12,fogF:28,drift:"leaf",tint:[.95,.99,.92]},hill:{sky:"#A5A79F",fog:"#B9B6A6",sun:"#EBCB98",sunI:2.3,amb:1.25,dirt:"#B9A478",grass:"#8A8E69",rock:"#7D776A",gAmt:.35,fogN:13,fogF:30,drift:"dust",tint:[.98,.98,.96]},marsh:{sky:"#A9A47F",fog:"#B5B08E",sun:"#E8CC94",sunI:1.7,amb:1.45,dirt:"#94885F",grass:"#737F55",rock:"#6C6C5E",gAmt:.8,fogN:9,fogF:25,drift:"mist",tint:[.94,.97,.88]},snow:{sky:"#B9C0C6",fog:"#CDD3D6",sun:"#F2E3CC",sunI:1.9,amb:1.6,dirt:"#DADDDB",grass:"#C3C6BB",rock:"#8B8C8A",gAmt:.3,fogN:11,fogF:27,drift:"snow",tint:[.95,.99,1.06]},waste:{sky:"#C79F6E",fog:"#D2AC7C",sun:"#FFC27A",sunI:2.7,amb:1.15,dirt:"#CFA873",grass:"#A79A64",rock:"#8A7458",gAmt:.15,fogN:13,fogF:30,drift:"dust",tint:[1.08,.97,.84]}};function Ns(r,t,e,i){let n=document.createElement("canvas");n.width=r,n.height=t,e(n.getContext("2d"),r,t);let s=new yn(n);return s.colorSpace=Oe,i&&(s.wrapS=s.wrapT=gn,s.repeat.set(i,i)),s.anisotropy=4,s}function Gv(r,t,e,i){let n=document.createElement("canvas");n.width=r,n.height=t;let s=n.getContext("2d");e(s,r,t);let o=s.getImageData(0,0,r,t).data,a=new Uint8Array(r*t*4);for(let l=0;l<t;l++)for(let h=0;h<r;h++){let f=(l*r+h)*4,u=((t-1-l)*r+h)*4,d=o[f+3]>40?o[f]/200:.95;a[u]=Math.min(255,i[0]*d),a[u+1]=Math.min(255,i[1]*d),a[u+2]=Math.min(255,i[2]*d),a[u+3]=o[f+3]}let c=new Pi(a,r,t,si);return c.colorSpace=Oe,c.magFilter=ke,c.minFilter=Yi,c.generateMipmaps=!0,c.needsUpdate=!0,c}var Br={};function Vv(r,t,e){let i=r+t;if(Br[i])return Br[i];let n=document.createElement("canvas");n.width=2048,n.height=256;let s=n.getContext("2d"),o=new yn(n);o.colorSpace=Oe,o.generateMipmaps=!0,o.anisotropy=4,o.premultiplyAlpha=!1;for(let a=0;a<8;a++){let c=new Image;c.onload=()=>{s.clearRect(a*256,0,256,256),s.save(),s.beginPath(),s.rect(a*256+3,3,250,250),s.clip(),s.drawImage(c,a*256,0,256,256),s.restore(),o.needsUpdate=!0},c.src=e(r,t,a)}return Br[i]=o}var Jv=`
attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; // iA: frame, flip, size, tint / iB: rot, alpha, lean, 0
uniform vec3 uR; uniform vec3 uU; uniform vec3 uSh; uniform float uShadow;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
void main(){ float a=iB.x; vec2 p=vec2(position.x*iA.y,position.y); p.x+=p.y*iB.z; vec2 q=vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a))*iA.z; vec3 w;
 if(uShadow>.5) w=iPos+vec3(uR.x,0.,uR.z)*q.x*.9+uSh*q.y+vec3(0.,.018,0.); else w=iPos+uR*q.x+uU*q.y;
 vUv=vec2((uv.x+iA.x)/8.,uv.y); vT=iA.w; vAl=iB.y; vH=uv.y; vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Wv=`
uniform sampler2D map; uniform vec3 uTeam; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uShadow; uniform vec3 uShC; uniform vec3 uLine;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec4 c=texture2D(map,vUv); float f=smoothstep(uFr.x,uFr.y,vF)*.3; if(uShadow<.5&&vAl<.99&&dz(gl_FragCoord.xy)>vAl) discard;
 if(uShadow>.5){ if(c.a<.2) discard; gl_FragColor=vec4(uShC,.42*c.a*vAl*(1.-f)*(1.-vH*.45)); }
 else { if(c.a<.42){ vec2 e=vec2(clamp(fwidth(vUv.x)*1.05,.0006,.0022),clamp(fwidth(vUv.y)*1.05,.005,.018)); float cx=floor(vUv.x*8.); float m=0.; for(int i=0;i<8;i++){ float g=float(i)*.7854; vec2 q=vUv+vec2(cos(g),sin(g))*e; if(floor(q.x*8.)==cx&&q.y>0.&&q.y<1.) m=max(m,texture2D(map,q).a); } if(m<.42) discard; gl_FragColor=vec4(mix(uLine,uFog,f),1.); 
 #include <colorspace_fragment>
 return; } vec3 g=vec3(dot(c.rgb,vec3(.3,.59,.11))); vec3 k=mix(g,c.rgb,1.28); k=max(k,0.); k=k*mix(vec3(1.),uTint,.5)*vT*(.86+.34*vH)*1.08; k=k*k*.62+k*.56; gl_FragColor=vec4(mix(k,uFog,f),1.); }
 #include <colorspace_fragment>
}`,iu=class{constructor(t,e,i){let n=o=>{let a=new Ai;a.setAttribute("position",new Me(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),a.setAttribute("uv",new Me(new Float32Array([0,0,1,0,1,1,0,1]),2)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iPos",this.P),a.setAttribute("iA",this.A),a.setAttribute("iB",this.Bb);let c=new Xt({vertexShader:Jv,fragmentShader:Wv,uniforms:{map:{value:t},uR:i.uR,uU:i.uU,uSh:i.uSh,uTint:i.uTint,uFog:i.uFog,uFr:i.uFr,uShC:i.uShC,uTeam:{value:i.team},uLine:{value:i.line},uShadow:{value:o?1:0}},transparent:o,depthWrite:!o,side:_e});o&&(c.polygonOffset=!0,c.polygonOffsetFactor=-2,c.polygonOffsetUnits=-2);let l=new Ut(a,c);return l.frustumCulled=!1,l.renderOrder=o?3:4,l},s=o=>{let a=new Ge(new Float32Array(e*o),o);return a.setUsage(cn),a};this.P=s(3),this.A=s(4),this.Bb=s(4),this.cap=e,this.body=n(!1),this.sh=n(!0),this.n=0}begin(){this.n=0}add(t,e,i,n,s,o,a,c,l,h){let f=this.n;f>=this.cap||(this.P.array.set([t,e,i],f*3),this.A.array.set([n,s,o,a],f*4),this.Bb.array.set([c,l,h||0,0],f*4),this.n++)}end(){this.P.needsUpdate=this.A.needsUpdate=this.Bb.needsUpdate=!0,this.body.geometry.instanceCount=this.sh.geometry.instanceCount=this.n}};function Wn(r){let t=0,e=[],i=[],n=[],s=[];for(let{g:a,c,m:l}of r){let h=(a.index?a.toNonIndexed():a).clone();l&&h.applyMatrix4(l),e.push(...h.attributes.position.array),i.push(...h.attributes.normal.array),h.attributes.uv?s.push(...h.attributes.uv.array):s.push(...new Array(h.attributes.position.count*2).fill(0));let f=new X(c);for(let u=0;u<h.attributes.position.count;u++)n.push(f.r,f.g,f.b)}let o=new ue;return o.setAttribute("position",new It(e,3)),o.setAttribute("normal",new It(i,3)),o.setAttribute("color",new It(n,3)),o.setAttribute("uv",new It(s,2)),o}var O=(r,t,e,i=0,n=0,s=0,o=1,a=1,c=1)=>new jt().compose(new F(r,t,e),new $e().setFromEuler(new pi(i,n,s)),new F(o,a,c)),Kv=r=>r.mob,Kn=class{constructor(t,e){this.o=e,this.host=t;let i=this.mob=e.mobile,n=e.season||"\uC5EC\uB984",s=e.wx||{k:"clear",dir:1};this.wx=s;let o={...eu[e.mood]||eu.plain},a=(p,x,A)=>"#"+new X(p).lerp(new X(x),A).getHexString();if(n==="\uACA8\uC6B8"&&e.mood!=="waste"){let p=eu.snow;Object.assign(o,p,{fogN:Math.min(p.fogN,o.fogN),fogF:Math.min(p.fogF,o.fogF),drift:s.k==="snow"?"snow":"dust"}),e.mood="snow"}else n==="\uAC00\uC744"?(o.grass=a(o.grass,"#b08a45",.55),o.sun=a(o.sun,"#ffb36b",.35),o.tint=[o.tint[0]*1.03,o.tint[1]*.98,o.tint[2]*.93],o.drift="leaf"):n==="\uBD04"?(o.grass=a(o.grass,"#9db070",.5),o.gAmt=Math.min(1,o.gAmt+.15),o.drift="petal"):(o.grass=a(o.grass,"#6d8048",.45),o.gAmt=Math.min(1,o.gAmt+.22));s.k==="rain"&&(o.sunI*=.45,o.amb*=.88,o.sky=a(o.sky,"#6f7a7c",.65),o.fog=a(o.fog,"#7e8886",.6),o.fogN-=2,o.fogF-=5,o.dirt=a(o.dirt,"#6b5a3e",.35),o.tint=o.tint.map((p,x)=>p*[.84,.89,.94][x])),s.k==="fog"&&(o.sunI*=.6,o.fog=a(o.fog,"#d9d8cc",.5),o.fogN=12.5,o.fogF=28,o.drift="mist"),s.k==="snow"&&(o.sunI*=.75,o.fogF-=3,o.drift="snow"),this.sea=n,this.M=o,this.rnd=Re(e.seed||7);let c=this.R=new br({antialias:!0,powerPreference:"high-performance"});c.setPixelRatio(Math.min(window.devicePixelRatio||1,i?1.75:2)),c.shadowMap.enabled=!0,c.shadowMap.type=rn,c.toneMapping=Di,t.append(c.domElement),c.domElement.className="bt-canvas";let l=this.S=new kn,h=this.M;l.background=new X(h.sky),l.fog=new to(h.fog,h.fogN,h.fogF),this.cam=new hi(35,1,.5,80),this.az=e.siege?-.1:.09,this.az0=this.az,this.el=Ds.degToRad(i?52:47),this.zoom=1,this.tgt=new F(ci,0,Xe+.15),this.goal=null,this.shk=0,this.shT=0,l.add(new Bs(new X("#e9e6da").lerp(new X(h.sky),.3),"#8a7a5a",h.amb*1.75));let f=this.sun=new Rs(new X(h.sun).lerp(new X("#ffffff"),.35),h.sunI*1.25),u=new F(-.75,.62,-.52).normalize();this.sd=u,f.position.set(ci+u.x*18,u.y*18,Xe+u.z*18),f.target.position.set(ci,0,Xe),f.castShadow=!0;let d=f.shadow;d.mapSize.set(i?1024:2048,i?1024:2048),Object.assign(d.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:40}),d.bias=-8e-4,d.normalBias=.03,d.radius=3,l.add(f,f.target),this.env={uR:{value:new F(1,0,0)},uU:{value:new F(0,1,0)},uSh:{value:new F(-u.x/u.y*.62,0,-u.z/u.y*.62)},uTint:{value:new F(...h.tint)},uFog:{value:new X(h.fog)},uFr:{value:new rt(h.fogN,h.fogF)},uShC:{value:new X("#2c2318")},uTime:{value:0}},this.uPos={value:Array.from({length:10},()=>new rt(99,99))},this.hills=[],this.pools=[];for(let p in e.cells){let[x,A]=p.split(",").map(Number),[m,_]=ye(x,A);e.cells[p]==="h"&&this.hills.push([m,_,p===e.hill?.56:.36]),e.cells[p]==="w"&&this.pools.push([m,_])}this.ground(),this.water(),this.flora(),this.props(),e.siege?this.castle():e.hill&&this.banner(e.hill),this.hexes(),this.fxInit(),this.fire=el(48,this.env.uR,this.env.uTime),this.S.add(this.fire.smoke),this.fl=kd(420,this.env.uTime),this.S.add(this.fl.mesh),this.tf=[],this.fireN=0,e.siege&&(this.fireSpots=[[10.6,.45,-1.4,.62],[12.9,.5,4.6,.7],[8,1,.35,.45],[13.5,.55,1.7,.8],[7.75,.72,5.3,.42],[12.8,.45,-.7,.7],[8.1,1.5,3.035-.75,.55],[8.1,1.5,3.035+.75,.55],[15.4,.75,3,1.1],[8.3,1.35,ye(8,1)[1]-.5,.6],[8.3,1.35,ye(8,6)[1]+.7,.6],[10.4,.45,7.8,.7],[12.6,.5,7.5,.8],[15.2,.5,-1.5,.8],[9.6,.02,1,.42],[9.9,.02,5.2,.42],[7.8,.75,1.3,.4],[15.6,.6,6.3,.9],[11.7,.5,-3,.8],[7.8,.75,6.6,.4],[8,1.75,3.035,.75],[11.2,.02,2.2,.4]],this.burn(1));for(let[p,x]of this.camp||[])this.fire.add(p,this.h(p,x)+.02,x,.2,0,.55);i&&(this.tgt.x=e.siege?3.2:3),this.units={},this.flocks={},this.dead=[],this.tweens=[],this.last=performance.now(),this.controls(),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.loop=this.loop.bind(this),this.raf=requestAnimationFrame(this.loop)}h(t,e){let i=this.o,n=Math.max(-.6-t,0,t-12.1),s=Math.max(-.6-e,0,e-6.7),o=Math.hypot(n,s),a=(fi(t*.55+9,e*.55+3,3)-.44)*.2;if(i.siege&&t>7.2&&o<1&&(a*=.25),o>0){let f=e<-.6?1:0;a+=nt(.3,5,o)*(fi(t*.28+2,e*.28+7)*1.5-.35)*(f?1.25:.55),a+=nt(4,14,o)*(e<0?3.4:.7)*fi(t*.13+5,e*.13+1),i.siege&&t>12.1&&(a*=.4)}let l=0;for(let[f,u,d]of this.hills){let p=Math.hypot(t-f,e-u)+(He(t*3,e*3)-.5)*.12,x=d*(1-nt(.3,1.12,p));l=Math.max(l,x)+Math.min(l,x)*.35}let h=0;for(let[f,u]of this.pools){let d=Math.hypot(t-f,e-u)+(He(t*2.6+4,e*2.6)-.5)*.3;h=Math.max(h,1-nt(.34,.66,d))}return at(a+l,-.13,h)}ground(){let t=this.mob,e=44,i=34,n=t?200:310,s=t?150:240,o=new Be(e,i,n,s);o.rotateX(-Math.PI/2),o.translate(ci,0,Xe-5);let a=o.attributes.position,c=new Float32Array(a.count*3),l=this.M,h=new X(l.dirt),f=new X(l.grass),u=new X(l.rock),d=new X,p=new X("#5f583d"),x=new X("#4d4a33"),A=new X("#B9A478").lerp(h,.35),m=this.o.mood==="snow",_=Object.keys(this.o.cells).filter(M=>this.o.cells[M]==="f").map(M=>ye(...M.split(",").map(Number)));for(let M=0;M<a.count;M++){let E=a.getX(M),g=a.getZ(M),v=this.h(E,g);a.setY(M,v);let y=.12,T=Math.hypot(this.h(E+y,g)-v,this.h(E,g+y)-v)/y,S=fi(E*.8+20,g*.8,4),b=fi(E*3.1,g*3.1+8,3);d.copy(h).lerp(f,nt(.62-l.gAmt*.42,.78-l.gAmt*.3,S*.75+b*.3)*.92),d.lerp(A,Wt(v*1.6,0,.5)*(m?0:1)),d.lerp(u,nt(.62,1.25,T+(b-.5)*.35)*.8);for(let[R,D]of _){let L=Math.hypot(E-R,g-D);L<.8&&d.lerp(x,(1-nt(.25,.8,L))*.42)}for(let[R,D]of this.pools){let L=Math.hypot(E-R,g-D);L<.95&&d.lerp(p,(1-nt(.42,.9,L))*.5)}let B=Math.abs(g-(Xe+Math.sin(E*.5)*.5+(b-.5)*.35));B<.6&&!m&&d.lerp(new X("#b59b6c"),(1-nt(.15,.6,B))*.45),this.o.siege&&E>8.6&&E<13.5&&g>-1&&g<7&&d.lerp(new X("#a99a79"),.6);let C=.86+b*.3;c[M*3]=d.r*C,c[M*3+1]=d.g*C,c[M*3+2]=d.b*C}o.setAttribute("color",new Me(c,3)),o.computeVertexNormals();let w=new Ut(o,Od(22,this.o.mood==="snow"?.38:.85));w.receiveShadow=!0,this.S.add(w)}water(){if(!this.pools.length)return;let t=new Be(1.9,1.9,1,1);t.rotateX(-Math.PI/2);let e=this.o.mood==="snow",i={uTime:this.env.uTime,uFog:this.env.uFog,uFr:this.env.uFr,uSky:{value:new X(this.M.sky).lerp(new X("#cfe0ea"),.55)},uL:{value:this.sd},uCam:{value:this.cam.position},uIce:{value:e?1:0},uRain:{value:this.wx.k==="rain"?1:0}},n=new Xt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 vW; varying float vF; varying vec2 vC; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vW=w.xyz; vC=position.xz; vec4 mv=viewMatrix*modelMatrix*w; vF=-mv.z; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform float uTime; uniform vec3 uFog; uniform vec2 uFr; uniform vec3 uSky; uniform vec3 uL; uniform vec3 uCam; uniform float uIce; uniform float uRain; varying vec3 vW; varying float vF; varying vec2 vC; ${Li}
   void main(){ vec2 p=vW.xz; float e=length(vC)+(n(p*2.6+vec2(4.,0.))-.5)*.22+(n(p*9.)-.5)*.05; float dep=1.-smoothstep(.12,.60,e); float a=smoothstep(.62,.55,e); if(a<.01) discard;
    vec2 g=gr(p*4.+vec2(uTime*.22,uTime*.1))*.6+gr(p*9.-vec2(uTime*.2,-uTime*.26))*.4; if(uRain>.5) g+=gr(p*22.+uTime*6.)*.5; g*=(1.-uIce)*.22; vec3 N=normalize(vec3(-g.x,1.,-g.y)), V=normalize(uCam-vW); vec3 R=reflect(-V,N); float fr=.06+.7*pow(1.-max(dot(N,V),0.),3.); vec3 sky=mix(uSky*.95,uSky*.5,clamp(R.y,0.,1.)); vec3 c=mix(vec3(.17,.17,.085),vec3(.028,.062,.05),dep); c=mix(c,sky,clamp(fr+.12,0.,.8)); float sp=pow(max(dot(normalize(uL*vec3(1.,1.,-1.)*vec3(1.,1.,1.)+V),N),0.),260.); c+=vec3(1.,.9,.7)*sp*.8;
    float ck=smoothstep(.035,.0,abs(n(p*6.)-.5)); c=mix(c,mix(vec3(.42,.56,.64)+.08*n(p*3.),vec3(.86,.93,.97),ck*.6),uIce*.9); c=mix(c,vec3(.62,.66,.6),smoothstep(.50,.57,e)*.22); float f=smoothstep(uFr.x,uFr.y,vF); gl_FragColor=vec4(mix(c,uFog,f),a*mix(.62,.96,dep));
   #include <colorspace_fragment>
   }`}),s=new Ni(t,n,this.pools.length);this.pools.forEach(([o,a],c)=>s.setMatrixAt(c,O(o,-.05,a))),s.renderOrder=1,s.frustumCulled=!1,this.S.add(s)}sway(t,e){let i=this.env.uTime;return t.onBeforeCompile=n=>{n.uniforms.uTime=i,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip=vec3(instanceMatrix[3]); float sw=sin(uTime*1.7+ip.x*1.3+ip.z*.9)*.6+sin(uTime*3.1+ip.x*2.7)*.4; transformed.x+=sw*${e}*position.y*position.y; transformed.z+=sw*${e}*.4*position.y;
#endif`)},t}leafTex(t){let e=Re(t+4);return Gv(128,128,(i,n,s)=>{let o=t?120:150;for(let a=0;a<o;a++){let c=e()*6.28,l=Math.sqrt(e())*(t?50:46),h=64+Math.cos(c)*l,f=64+Math.sin(c)*l*(t?.9:.72),u=120+e()*135|0;if(i.strokeStyle=i.fillStyle=`rgb(${u},0,0)`,t)i.beginPath(),i.ellipse(h,f,4+e()*5,2.4+e()*2.6,e()*3,0,7),i.fill();else{let d=6+e()*8;i.lineWidth=1.5+e()*1.6;for(let p=-2;p<=2;p++)i.beginPath(),i.moveTo(h,f),i.lineTo(h+Math.sin(p*.42)*d,f-Math.cos(p*.42)*d),i.stroke()}}},[255,255,255])}crown(t,e,i){let n=[],s=[],o=[],a=[],c=new $e,l=new pi,h=new F,f=new F,u=new X;for(let[p,x,A,m,_,w,M,E]of t)for(let g=0;g<M;g++){let v=i()*6.28,y=i()*1.7-.7,T=Math.sqrt(Math.max(0,1-y*y)),S=Math.cos(v)*T,b=y,B=Math.sin(v)*T,C=.72+i()*.3;l.set(-.75+(i()-.5)*1,(i()-.5)*1.2,(i()-.5)*1.2),c.setFromEuler(l),u.set(e[i()*e.length|0]).multiplyScalar(.72+.42*(b*.5+.5)+i()*.12),this.o.mood==="snow"&&b>-.15&&u.lerp(new X("#f4f7f8"),Wt(.3+b*.6,0,.78));let R=E*(.8+i()*.45),D=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[L,U]of D)h.set(L*R,U*R,0).applyQuaternion(c),n.push(p+S*m*C+h.x,x+b*_*C+h.y,A+B*w*C+h.z),f.set(S,b*.9+.75,B).normalize(),s.push(f.x,f.y,f.z),o.push(u.r,u.g,u.b),a.push(L*.5+.5,U*.5+.5)}let d=new ue;return d.setAttribute("position",new It(n,3)),d.setAttribute("normal",new It(s,3)),d.setAttribute("color",new It(o,3)),d.setAttribute("uv",new It(a,2)),d}pine(t){let e=Re(t),i=.24,n=[[0,0,0],[i*(e()-.5),.3,.03],[i*1.5*(e()-.5),.58,i*(e()-.5)],[i*1.2*(e()-.5),.92,0]].map(l=>new F(...l)),s=new dr(n),o=[{g:new gr(s,9,.028,6),c:"#6b553d"}],a=[],c=6;for(let l=0;l<c;l++){let h=.4+l/(c-1)*.6,f=s.getPoint(Math.min(1,h)),u=l*2.3+e(),d=(1-h*.8)*.34,p=f.x+Math.cos(u)*d,x=f.z+Math.sin(u)*d,A=f.y+.02,m=1.2-h*.6;if(a.push([p,A,x,.2*m,.05*m,.17*m,this.mob?9:15,.105*m]),d>.08){let _=new pr(new F(f.x,f.y-.07,f.z),new F(p,A-.02,x));o.push({g:new gr(_,1,.012,4),c:"#6b553d"})}}return[Wn(o),this.crown(a,["#6d7a57","#596448","#7c8660"],e),0]}broad(t){let e=Re(t),i=[{g:new Ke(.02,.042,.46,6),c:"#735A3E",m:O(0,.22,0,0,0,.06)}],n=[];for(let s=0;s<6;s++){let o=s*2.4,a=s?.15:0;n.push([Math.cos(o)*a,.56+(e()-.4)*.17,Math.sin(o)*a,.15,.12,.15,this.mob?9:15,.085])}return[Wn(i),this.crown(n,this.sea==="\uAC00\uC744"?["#c0702f","#d19a3a","#a84f2a","#c98a35"]:this.sea==="\uBD04"?["#ecc3c8","#f3dcdb","#dfa7b0","#b7bd84"]:["#8d9760","#7b8752","#9a9f63"],e),1]}flora(){let t=this.rnd,e=this.o,i=this.S,n=e.mood,s=n==="snow",o=()=>{let S=this.sway(new ti({vertexColors:!0}),.018);return s&&(S.color=new X("#dfe6ea")),S},a=[[],[],[],[]],c=(S,b,B,C)=>a[C].push([S,b,B]);this.cellTrees={};for(let S in e.cells)if(e.cells[S]==="f"){let[b,B]=ye(...S.split(",").map(Number)),C=3+(t()<.35?1:0);for(let R=0;R<C;R++){let D=Math.PI*(1+(R+.5)/C)+(t()-.5)*.3+(R===C-1?1.9:0),L=.3+t()*.16,U=t()<.68;c(b+Math.cos(D)*L,B+Math.sin(D)*L*.9,U?.72+t()*.28:.78+t()*.3,U?t()<.5?0:1:t()<.5?2:3)}}let l=this.mob?130:300,h=n==="waste"?.35:n==="forest"?1.5:1;for(let S=0,b=0;S<l*h&&b<4e3;b++){let B=ci+(t()-.5)*36,C=Xe+(t()-.62)*26,R=Math.max(-.9-B,0,B-12.5),D=Math.max(-1-C,0,C-7);if(Math.hypot(R,D)<=.15||C>7&&C<9.5&&Math.abs(B-ci)<5&&t()<.85||e.siege&&B>8&&C>-2.6&&C<9||fi(B*.35+3,C*.35)<.46&&t()<.8)continue;let U=t()<.72;c(B,C,(U?.85:.9)+t()*.55,U?t()<.5?0:1:t()<.5?2:3),S++}let f=this.sea,u=[],d=s?"pineS":"pine",p=s?"winter":n==="waste"?"green":f==="\uBD04"?"spring":f==="\uAC00\uC744"?"autumn":"green",x=this.wx.k==="rain"?.82:this.wx.k==="fog"?.92:1.06;a.forEach((S,b)=>S.forEach(([B,C,R])=>u.push([B,this.h(B,C)-.015,C,b<2?d:p,t()*3|0,R*(b<2?.158:.15),x*(s?.86:1)*(.86+t()*.26),t()<.5])));let A={el:this.el,uRt:this.env.uR,uTime:this.env.uTime,uTint:this.env.uTint,uFog:this.env.uFog,uFr:this.env.uFr,uPos:this.uPos};i.add(Hi(u,{...A,map:ai("art/n_trees.webp"),sun:this.sd,sway:.012*(this.wx.k==="wind"?3:1)}));let m=[],_=(this.mob?520:1250)*(.35+this.M.gAmt)|0;for(let S=0;S<_*8&&m.length<_;S++){let b=ci+(t()-.5)*24,B=Xe+(t()-.55)*17;if(fi(b*.9+20,B*.9,3)<.4+t()*.18||e.siege&&b>7.5&&b<13&&B>-1&&B<7)continue;let C=this.h(b,B);C<-.04||m.push([b,C-.01,B,"grass",t()<.8?t()<.5?0:1:2,.19+t()*.13,.52+t()*.28,t()<.5])}for(let[S,b]of this.pools)for(let B=0;B<13;B++){let C=t()*6.28,R=.52+t()*.16,D=S+Math.cos(C)*R,L=b+Math.sin(C)*R;m.push([D,Math.max(-.06,this.h(D,L))-.01,L,"grass",3,.24+t()*.14,.58+t()*.24,t()<.5])}let w=new X(this.M.grass).lerp(new X(s?"#a8935e":"#c9b98a"),s?.75:.3),M=1/Math.max(w.r,w.g,w.b);i.add(Hi(m,{...A,map:ai("art/n_grassclump.webp"),uTint:{value:new F(w.r*M,w.g*M,w.b*M).multiplyScalar(s?.95:x)},sway:.1}));let E=new zn(1,1),g=E.attributes.position;for(let S=0;S<g.count;S++){let b=.7+.55*He(g.getX(S)*1.8+4,g.getZ(S)*1.8+g.getY(S)*2);g.setXYZ(S,g.getX(S)*b,g.getY(S)*b*.7,g.getZ(S)*b)}E.computeVertexNormals();let v=this.mob?70:150,y=new Ni(E,new ti({color:this.M.rock,flatShading:!0}),v);for(let S=0;S<v;S++){let b,B,C;do b=ci+(t()-.5)*26,B=Xe+(t()-.58)*18;while(e.siege&&b>7.4&&b<13&&B>-1&&B<7);C=b>-.5&&b<12&&B>-.5&&B<6.6?.025+t()*.055:t()*t()*.34+.05,y.setMatrixAt(S,O(b,this.h(b,B)-C*.08,B,t(),t()*6,t(),C,C,C))}y.castShadow=y.receiveShadow=!0,y.frustumCulled=!1,i.add(y);function T(S){return S}}props(){let t=this.rnd,e="#5d4a34",i=[],n=(w,M)=>this.h(w,M),s=(w,M)=>{let E=n(w,M);i.push({g:new ss(.13,.018,5,14),c:e,m:O(w,E+.05,M,1.25,t()*3,0)});for(let g=0;g<4;g++)i.push({g:new ne(.25,.014,.014),c:e,m:new jt().multiplyMatrices(O(w,E+.05,M,1.25,.5,0),O(0,0,0,0,0,g*.785))})},o=(w,M)=>{let E=n(w,M),g=.35+t()*.25;i.push({g:new Ke(.007,.009,g,4),c:"#6a5238",m:O(w,E+g*.38,M,(t()-.5)*.9,0,(t()-.5)*.9)})},a=(w,M)=>i.push({g:new Ke(.09,.09,.018,10),c:t()<.5?"#6b3a30":"#4b4a3f",m:O(w,n(w,M)+.03,M,.25,0,.2)}),c=(w,M)=>{let E=n(w,M);i.push({g:new ne(.5,.04,.28),c:e,m:O(w,E+.13,M,.05,.6,.28)},{g:new ne(.5,.12,.02),c:"#4f3f2c",m:O(w+.07,E+.19,M+.1,.05,.6,.28)}),s(w+.3,M-.1)},l=()=>{let w,M;do w=-.8+t()*13.4,M=-.9+t()*8;while(this.o.siege&&w>7.3);return[w,M]};for(let w=0;w<14;w++)o(...l());for(let w=0;w<5;w++)a(...l());s(...l()),c(-.95,.2),this.o.siege||c(12.9,5.4),c(3.2,7.25);let h=this.o.color(this.o.aO??1),f=(w,M,E)=>i.push({g:w,c:M,m:E});this.camp=[];let u=(w,M,E,g)=>{let v=n(w,M),y=new Wi(.42*E,.52*E,4,1);y.rotateY(Math.PI/4),f(y,"#dccfae",O(w,v+.42*E,M,0,.15,0,1.2,.9,1)),f(new ne(.6*E,.24*E,.5*E),"#c4b591",O(w,v+.11*E,M,0,.15,0)),f(new ne(.61*E,.045*E,.51*E),g,O(w,v+.055*E,M,0,.15,0)),f(new ne(.16*E,.18*E,.02),"#3a2d22",O(w+.02,v+.08*E,M+.255*E,0,.15,0)),f(new Ke(.008,.01,.3*E,4),"#4a3a26",O(w,v+.74*E,M))},d=(w,M,E)=>{let g=n(w,M);f(new Ke(.012,.018,.42,5),"#6b5236",O(w,g+.13,M,E*.7,0,.75)),f(new Ke(.012,.018,.42,5),"#5d462d",O(w,g+.13,M,-E*.7,0,-.75))},p=(w,M,E,g)=>{let v=Math.ceil(Math.hypot(E-w,g-M)/.24);for(let T=0;T<=v;T++)d(at(w,E,T/v),at(M,g,T/v),(T%2?1:-1)*.4);let y=n((w+E)/2,(M+g)/2);f(new Ke(.014,.014,Math.hypot(E-w,g-M)+.2,5),"#6b5236",new jt().multiplyMatrices(O((w+E)/2,y+.13,(M+g)/2,0,Math.atan2(-(g-M),E-w),0),O(0,0,0,0,0,Math.PI/2)))};for(let[w,M,E]of[[-1.6,1.5,1],[-2.3,2.7,1.15],[-1.7,4,1],[-2.7,.6,.9],[-2.9,4.6,.95],[-2,5.6,.9],[-3.3,1.9,1],[-3.4,3.4,1]])u(w,M,E,h);this.camp.push([-1.25,2.75],[-2,4.85],[-1.35,.75]),p(-1,-.5,-1,.9),p(-1.05,5,-.9,6.4);for(let w=0;w<4;w++)d(-1.2+w*.05,1.9+w*.5,.4);let x=(w,M,E,g,v)=>{let y=n(w,M);f(new ne(.52*E,.3*E,.4*E),"#a8926a",O(w,y+.13*E,M,0,g)),f(this.roof(.8*E,.66*E,.26*E,v).g,v,O(w,y+.28*E,M,0,g)),f(new ne(.11*E,.2*E,.02),"#4a3626",new jt().multiplyMatrices(O(w,y+.1*E,M,0,g),O(0,0,.205*E)))},A=(w,M,E)=>f(new Wi(.13*E,.26*E,8),"#c9a555",O(w,n(w,M)+.11*E,M)),m=(w,M,E,g,v)=>{let y=this.sea==="\uACA8\uC6B8"?["#8d8470","#c9c6bb"]:this.sea==="\uAC00\uC744"?["#7d6238","#d3a63f"]:this.sea==="\uBD04"?["#6f5a3a","#8fae55"]:["#5f5233","#6f8f3e"],T=O(w,0,M,0,E),S=Math.round(v/.13);for(let b=0;b<S;b++){let B=(b+.5)/S*v-v/2,C=Math.max(2,Math.round(g/.5));for(let R=0;R<C;R++){let D=(R+.5)/C*g-g/2,L=new F(D,0,B).applyMatrix4(T),U=n(L.x,L.z);f(new ne(g/C+.02,.05,.115),y[0],O(L.x,U,L.z,0,E)),f(new ne(g/C-.03,.075,.05),y[1],O(L.x,U+.035,L.z,0,E))}}};if(this.o.siege){x(1.6,-1.8,1,.2,"#6b5b48"),x(2.6,-2.2,1.1,-.15,"#75634c"),x(3.5,-1.75,.9,.35,"#655646"),m(5.2,-2,.05,2,1.1),A(4.05,-1.5,1.2),A(1,-1.5,1);for(let[w,M]of[[-.65,1.2],[-.7,4.9]]){let E=n(w,M);f(new ne(.34,.05,.9),"#5d4a34",O(w,E+.12,M,0,1.4,0)),f(new ne(.03,.03,1.5),"#6b5236",O(w,E+.28,M,-.35,1.4,0))}}else{x(3.1,-1.9,1.1,.3,"#6b5b48"),x(4.2,-2.3,1,-.2,"#75634c"),x(5.1,-1.8,.9,.1,"#655646"),x(9.7,-2.1,1,.4,"#6b5b48"),m(6.9,-2.2,.1,2.2,1.1);for(let[w,M,E]of[[13.6,1.5,1],[14.3,2.7,1.1],[13.7,4,1],[14.9,1.1,.9],[15,4.3,.95]])u(w,M,E,this.o.color(this.o.dO));this.camp.push([13.2,2.7]),p(12.8,-.3,12.8,1),p(12.8,5,12.8,6.4)}m(1.8,7.7,.04,2.4,1),m(5.3,7.9,-.05,2.6,1.1),A(3.5,7.6,1.3),A(3.8,7.9,1),this.o.siege||(m(9.2,7.7,.05,2.3,1),x(11.4,7.6,1,.2,"#75634c"));let _=new Ut(Wn(i),new ti({vertexColors:!0,side:_e}));_.castShadow=_.receiveShadow=!0,this.S.add(_)}roof(t,e,i,n){let s=new ue,o=t/2,a=e/2,c=.07,l=[],h=6,f=d=>{let p=1-Math.pow(d,.62)*.92,x=i*d+(d===0?c*.4:0),A=1-(1-p)*.5;return[[-o*p,x,-a*A],[o*p,x,-a*A],[o*p,x,a*A],[-o*p,x,a*A]]};for(let d=0;d<h;d++){let p=f(d/h),x=f((d+1)/h);for(let A=0;A<4;A++){let m=(A+1)%4;l.push(...p[A],...x[A],...p[m],...p[m],...x[A],...x[m])}}let u=f(1);return l.push(...u[0],...u[3],...u[1],...u[1],...u[3],...u[2]),s.setAttribute("position",new It(l,3)),s.computeVertexNormals(),{g:s,c:n}}flagMesh(t,e,i){let n=Ns(128,96,(u,d,p)=>{u.fillStyle=t,u.fillRect(0,0,d,p),u.strokeStyle="rgba(247,241,228,.75)",u.lineWidth=5,u.strokeRect(5,5,d-10,p-10),e&&(u.fillStyle="#f7f1e4",u.font="bold 62px 'Noto Serif KR',serif",u.textAlign="center",u.textBaseline="middle",u.fillText(e,d/2,p/2+4))}),s=new Be(.42*i,.3*i,10,1);s.translate(.21*i,0,0);let o=new ti({map:n,side:_e}),a=this.env.uTime,c=Math.random()*6;o.onBeforeCompile=u=>{u.uniforms.uTime=a,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.z+=sin(position.x*11.-uTime*6.+${c.toFixed(2)})*.05*position.x/${(.42*i).toFixed(2)}; transformed.y+=sin(position.x*7.-uTime*4.)*.015;`)},o.customProgramCacheKey=()=>"flag"+c.toFixed(2)+i;let l=new Te,h=new Ut(s,o);h.position.y=.82*i,h.castShadow=!0;let f=new Ut(new Ke(.009*i,.012*i,1*i,5),new ti({color:"#4a3a26"}));return f.position.y=.5*i,f.castShadow=!0,l.add(f,h),l.cloth=h,l}banner(t){let[e,i]=ye(...t.split(",").map(Number)),n=this.hillFlag=this.flagMesh("#8f8468","\u4E18",1.25);n.position.set(e+.36,this.h(e+.36,i-.22)-.03,i-.22),this.S.add(n)}setHill(t){if(!this.hillFlag||this._hc===t)return;this._hc=t;let e=this.hillFlag.position.clone();this.S.remove(this.hillFlag),this.hillFlag=this.flagMesh(t||"#8f8468","\u4E18",1.25),this.hillFlag.position.copy(e),this.S.add(this.hillFlag)}castle(){let t=this.S,e=Re(5),i=Ns(256,256,(y,T,S)=>{y.fillStyle="#7b705c",y.fillRect(0,0,T,S);for(let b=0;b<8;b++)for(let B=-1;B<5;B++){let C=.86+e()*.28;y.fillStyle=`rgb(${156*C|0},${143*C|0},${118*C|0})`,y.fillRect(B*64+b%2*32+2,b*32+2,60,28),y.fillStyle="rgba(247,235,205,.18)",y.fillRect(B*64+b%2*32+2,b*32+2,60,4)}for(let b=0;b<60;b++)y.fillStyle=`rgba(70,72,50,${e()*.22})`,y.beginPath(),y.ellipse(e()*T,e()*S,4+e()*16,3+e()*22,0,0,7),y.fill()},1),n=new ti({map:i}),s=8.25,o=this.WH=.62,a=.72,c=(y,T,S,b,B,C)=>{let R=new ne(y,T,S),D=R.attributes.uv,L=R.attributes.normal;for(let z=0;z<D.count;z++){let H=Math.abs(L.getX(z))>.5?S:y,W=Math.abs(L.getY(z))>.5?S:T;D.setXY(z,D.getX(z)*H*1.1,D.getY(z)*W*1.1)}let U=new Ut(R,n);return U.position.set(b,B,C),U.castShadow=U.receiveShadow=!0,t.add(U),U},l=-5.5,h=11.5,f=2.15,u=3.92;c(a,o+.3,f-l,s,o/2-.15,(l+f)/2),c(a,o+.3,h-u,s,o/2-.15,(u+h)/2);for(let y=l;y<h;y+=.26)y>f-.1&&y<u-.1||c(.1,.15,.15,s-a/2+.05,o+.07,y);c(a+.22,.98,.3,s,.42,f-.02),c(a+.22,.98,.3,s,.42,u+.02),c(a+.22,.24,u-f+.3,s,.94,(f+u)/2);for(let y=f;y<=u;y+=.24)c(.09,.13,.14,s-a/2-.06,1.12,y);let d=[],p="#5a5148",x="#6e3a2c",A=(y,T,S)=>d.push({g:y,c:T,m:S}),m=(f+u)/2;A(new ne(.5,.36,1.25),"#8a7a5c",O(s,1.24,m));for(let y of[-.6,-.2,.2,.6])A(new Ke(.03,.03,.38,6),x,O(s-.3,1.24,m+y));let _=this.roof(1.05,1.85,.34,p);A(_.g,p,O(s,1.42,m)),A(new ne(.05,.05,1.05),"#4d3d2e",O(s,1.77,m));for(let y of[ye(8,1)[1]-.55,ye(8,6)[1]+.62])c(a+.3,1,.85,s,.4,y),A(new ne(.55,.3,.55),"#8a7a5c",O(s,1.05,y)),A(this.roof(1,1,.32,p).g,p,O(s,1.2,y));let w=[[10.6,-1.6,.9],[12.9,-.9,1.1],[13.6,1.6,1.2],[13.4,4.4,1],[12.6,7.6,1.1],[10.4,8,.9],[15.4,2.9,1.7],[15.2,-1.6,1.1],[15.6,6.4,1.2],[11.7,-3.1,1],[11.6,.2,.7],[11.9,6.1,.75],[14.4,-3.2,1.1],[17.2,.6,1.2],[17.4,4.9,1.3],[13.9,9.2,1.1],[9.7,-2.7,.7],[9.6,9,.75],[16.8,8.4,1.1]];for(let[y,T,S]of w){let b=this.h(y,T);A(new ne(.7*S,.42*S,1*S),"#a08e6c",O(y,b+.2*S,T)),A(new ne(.72*S,.05*S,1.02*S),x,O(y,b+.4*S,T)),A(this.roof(1.08*S,1.42*S,.34*S,p).g,(y*7|0)%2?"#5d554b":"#66594a",O(y,b+.42*S,T))}let M=new ti({vertexColors:!0,side:_e});M.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <color_fragment>",`#include <color_fragment>
 if(diffuseColor.r<.16&&diffuseColor.g>.06){ float w=.5+.5*sin((abs(vNormal.x)>abs(vNormal.z)?vWp.z:vWp.x)*95.); float hh=.5+.5*sin(vWp.y*120.); diffuseColor.rgb*=.62+.6*w*(.75+.25*hh); }`)};let E=new Ut(Wn(d),M);E.castShadow=E.receiveShadow=!0,t.add(E);let g=Ns(128,128,(y,T,S)=>{y.fillStyle="#5a3a28",y.fillRect(0,0,T,S);for(let b=0;b<6;b++)y.fillStyle="rgba(0,0,0,.28)",y.fillRect(b*22,0,2,S);y.fillStyle="#3b3a34";for(let b of[18,60,102])y.fillRect(0,b,T,9);y.fillStyle="#c6a559";for(let b=10;b<T;b+=22)for(let B of[22,64,106])y.beginPath(),y.arc(b,B,3,0,7),y.fill()});this.doors=[-1,1].map(y=>{let T=new Te,S=(u-f-.28)/2,b=new Ut(new ne(.09,.8,S),new ti({map:g}));return b.position.set(0,.4,-y*S/2),b.castShadow=b.receiveShadow=!0,T.add(b),T.position.set(s-.12,0,m+y*S),T.s=y,t.add(T),T});let v=y=>{let T=this.flagMesh(this.o.color(this.o.dO),"",1.1);T.position.set(s,1.72,m+y),t.add(T)};v(-.45),v(.45)}burn(t){if(!this.o.siege||!this.fire)return;let e=this.fireSpots,i=this.env.uTime.value;for(let n=0;n<t&&this.fireN<e.length;n++){let[s,o,a,c]=e[this.fireN++];this.fire.add(s,o,a,c,i+n*.16+Math.random()*.2)}this.glow||(this.glow=new _n("#ff8a3a",0,9,1.4),this.glow.position.set(8.6,1.7,3),this.S.add(this.glow)),this.glowK=Math.min(1,this.fireN/12)}gateHit(){if(this.burn(2),!this.doors)return;let t=this.now;this.tweens.push(e=>{let i=(e-t)/420,n=i<1?Math.sin(i*28)*(1-i)*.05:0;return this.doors.forEach(s=>s.rotation.y=n*s.s),i<1})}gateBreak(){if(this.burn(8),!this.doors)return;let t=this.now;this.tweens.push(e=>{let i=Wt((e-t)/650,0,1),n=i*i;return this.doors.forEach(s=>{s.rotation.y=-s.s*n*1,s.rotation.z=-n*1.42,s.position.y=.05*n}),i<1})}hexes(){let t=[],e=[],i=[];this.cellV=[];let n=c=>Math.PI/6+c*Math.PI/3,s=1/Math.sqrt(3),o=0;for(let c=0;c<Hd;c++)for(let l=0;l<il;l++){let[h,f]=ye(l,c),u=this.o.siege&&this.o.cells[l+","+c]==="W",d=o,p=(w,M)=>(u?this.WHv():this.hxY?this.hxY(w,M):this.h(w,M))+.022,x=(w,M)=>(e.push(w,p(w,M),M),o++),A=x(h,f),m=[.45,.86,.86,.95].map(w=>{let M=[];for(let E=0;E<6;E++)for(let g=0;g<3;g++){let v=n(E),y=n(E+1),T=g/3;M.push(x(h+s*w*at(Math.cos(v),Math.cos(y),T),f+s*w*at(Math.sin(v),Math.sin(y),T)))}return M}),_=18;for(let w=0;w<_;w++){let M=(w+1)%_;i.push(A,m[0][M],m[0][w]);for(let[E,g]of[[0,1],[2,3]])i.push(m[E][w],m[E][M],m[g][w],m[E][M],m[g][M],m[g][w])}this.cellV.push({s:d,fill:37,all:o-d})}let a=new ue;a.setAttribute("position",new It(e,3)),this.hc=new Me(new Float32Array(o*4),4),this.hc.setUsage(cn),a.setAttribute("color",this.hc),a.setIndex(i),this.hm=new Ut(a,new yi({vertexColors:!0,transparent:!0,depthWrite:!1,side:_e,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.hm.renderOrder=2,this.hm.frustumCulled=!1,this.S.add(this.hm)}WHv(){return .62}paint(t){let e=this.constructor.HL;this.cellV.forEach((i,n)=>{let s=n%il+","+Math.floor(n/il),o=this.hlS&&this.HLS[t[s]]||e[t[s]]||e._;for(let a=0;a<i.all;a++){let l=a<i.fill?o[0]:o[1];this.hc.array.set(l,(i.s+a)*4)}}),this.hc.needsUpdate=!0}addUnit(t){let e=this.mob,i=t.type==="cav",n=i?e?4:6:e?8:12,s=i?e?2:3:4,o=Math.ceil(n/s),a=Re(t.id.charCodeAt(0)*31+t.id.charCodeAt(1)*7+3),c=[];for(let d=0;d<n;d++){let p=d%s,x=Math.floor(d/s),A=Math.min(s,n-x*s);c.push({a:(p-(A-1)/2)*(i?.34:.215)+(a()-.5)*.06,b:(x-(o-1)/2)*(i?.38:.26)*-1+(a()-.5)*.06,ph:a()*10,k:.95+a()*.1,d:a(),alive:!0})}let l=t.oid+t.type;if(!this.flocks[l]){let d=this.flocks[l]=new iu(Vv(t.oid,t.type,this.o.imgUrl),170,{...this.env,team:new X(this.o.color(t.oid)).lerp(new X("#777777"),.3),line:new X(this.o.color(t.oid)).lerp(new X("#0d0a08"),.8)});this.S.add(d.sh,d.body)}let[h,f]=ye(t.x,t.y),u=this.units[t.id]={s:t,key:l,men:c,x:h,z:f,face:t.face,fa:t.face*Math.PI/3,mode:"idle",t0:0,off:[0,0],flag:null,cav:i,size:i?1.3:t.type==="bow"?.95:1.19,foot:i?.094:.05};u.flag=this.flagMesh(this.o.color(t.oid),t.hero?"\u5C07":"",t.hero?1.12:.8),this.S.add(u.flag);{let d=new lo(.5,32);d.rotateX(-Math.PI/2);let p=u.base=new Ut(d,new yi({color:this.o.color(t.oid),transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30}));p.renderOrder=2,this.S.add(p);let x=new xo(.455,.52,40);x.rotateX(-Math.PI/2);let A=new Ut(x,new yi({color:new X(this.o.color(t.oid)).multiplyScalar(1.25),transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-34}));A.renderOrder=2,A.position.y=.004,p.add(A)}return u}ground0(t,e,i){return this.o.siege&&t>7.86&&t<8.64?Math.abs(e-3.035)>.9?this.WHv():.02:this.h(t,e)}sync(t,e,i){for(let n of t){let s=this.units[n.id];if(!s){if(n.n<=0)continue;s=this.addUnit(n)}if(!s.walking&&n.n>0){let[l,h]=ye(n.x,n.y);Math.hypot(l-s.x,h-s.z)>.01&&(s.rout0!==n.routed&&n.routed?this.glide(s,l,h,520):this.o.phase&&this.o.phase()==="deploy"?this.glide(s,l,h,260):this.glide(s,l,h,420))}s.rout0=n.routed,s.face=n.face;let o=n.n<=0?0:Math.max(1,Math.ceil(s.men.length*n.n/n.n0)),a=s.men.filter(l=>l.alive).length,c=s.men.filter(l=>l.alive).sort((l,h)=>h.b-l.b+(l.d-h.d)*.25);for(;a>o;){let l=c.shift();l.alive=!1,a--,this.fall(s,l)}n.n<=0&&!s.gone&&(s.gone=!0,this.S.remove(s.flag),this.S.remove(s.base)),s.cur=e===n,s.sel=i===n}}glide(t,e,i,n){let s=t.x,o=t.z,a=this.now;t.walking=!0,t.mode="walk",this.tweens.push(c=>{let l=Wt((c-a)/n,0,1);return t.x=at(s,e,l),t.z=at(o,i,l),l>=1&&(t.walking=!1,t.mode==="walk"&&(t.mode="idle")),l<1})}walk(t,e,i,n){let s=this.units[t.id];if(!s)return n();let o=[[s.x,s.z],...e.map(h=>ye(...h.split(",").map(Number)))],a=this.now,c=i*e.length;s.walking=!0,s.mode="walk";let l=-1;this.tweens.push(h=>{let f=Wt((h-a)/c,0,1)*(o.length-1),u=Math.min(o.length-2,Math.floor(f)),d=f-u;return s.x=at(o[u][0],o[u+1][0],d),s.z=at(o[u][1],o[u+1][1],d),s.face=(Math.round(Math.atan2(-(o[u+1][1]-o[u][1]),o[u+1][0]-o[u][0])/(Math.PI/3))%6+6)%6,Math.random()<(s.cav?.7:.3)&&this.puff(s.x+(Math.random()-.5)*.6,s.z+(Math.random()-.5)*.4,s.cav?2:1,this.M.dirt,.9),l!==u&&(l=u),f>=o.length-1?(s.walking=!1,s.mode="idle",n(),!1):!0})}fall(t,e){let i=this.manPos(t,e);this.dead.length>(this.mob?60:140)&&this.dead.shift(),this.dead.push({key:t.key,x:i[0]+(Math.random()-.5)*.3,y:i[1],z:i[2]+(Math.random()-.5)*.24,t0:this.now+e.d*260,dir:(t.lastHit||1)*(e.d<.8?1:-1),flip:i[3],size:t.size*e.k,foot:t.foot,fr:7})}clash(t,e,i,n,s){let o=this.units[t.id],a=this.units[e.id];if(!o||!a)return s();let c=Math.hypot(a.x-o.x,a.z-o.z)||1,l=[(a.x-o.x)/c,(a.z-o.z)/c],h=this.now;o.mode="fight",a.mode=a.s.routed?"flee":"fight",o.dir=l,a.dir=[-l[0],-l[1]],a.lastHit=l[0]>=0?-1:1,o.fT=a.fT=h,o.lead=!0,a.lead=!1;let f=o.cav?.62:.42,u=!1;this.tweens.push(d=>{let p=(d-h)/i,x;p<.12?x=-.06*(p/.12):p<.36?x=at(-.06,f,nt(.12,.36,p)):p<.74?x=f+Math.sin(p*40)*.015:x=f*(1-nt(.74,1,p)),o.off=[l[0]*x,l[1]*x];let A=p>.36?(n?.26:.14)*(1-nt(.62,1,p))*nt(.36,.44,p):0;if(a.off=[l[0]*A,l[1]*A],p>.34&&!u){u=!0;let m=at(o.x,a.x,.62),_=at(o.z,a.z,.62);this.puff(m,_,n?16:9,this.M.dirt,1.3),this.ink(m,_,l,n?16:9),this.shake(n?.09:.045,n?220:140),s()}if(u&&p<.74&&Math.random()<.25){let m=at(o.x,a.x,.6)+(Math.random()-.5)*.5,_=at(o.z,a.z,.6)+(Math.random()-.5)*.5;Math.random()<.5?this.spark(m,_):this.puff(m,_,1,this.M.dirt,.8)}return p>=1?(o.off=[0,0],a.off=[0,0],o.mode=a.mode="idle",!1):!0})}ram(t,e){let i=this.units[t.id];if(!i)return e();let n=this.now,s=!1;i.mode="fight",i.fT=n,i.dir=[1,0],i.lead=!0,this.tweens.push(o=>{let a=(o-n)/680;return i.off=[a<.25?-.12*a/.25:a<.45?at(-.12,.3,nt(.25,.45,a)):.3*(1-nt(.55,1,a)),0],a>.45&&!s&&(s=!0,e()),a>=1?(i.off=[0,0],i.mode="idle",!1):!0})}arrows(t,e,i,n){let s=this.units[t.id],o=this.units[e.id];if(!s||!o)return n();s.mode="shoot",s.fT=this.now;let a=s.men.filter(h=>h.alive),c=this.mob?14:this.C?60:28,l=this.now+(this.C?230:150);for(let h=0;h<c;h++){let f=a[h%a.length],u=this.manPos(s,f),d=o.x+(Math.random()-.5)*.85,p=o.z+(Math.random()-.5)*.7;this.arr.push({hot:this.o.siege&&s.s.side!=="R"&&h%3===0,x0:u[0],y0:u[1]+.42,z0:u[2],x1:d,z1:p,y1:this.ground0(d,p)+.02,h:.7+Math.random()*.5+Math.hypot(d-u[0],p-u[2])*.14,t0:l+Math.random()*(this.C?280:150),T:i,stuck:0})}this.arr.length>420&&this.arr.splice(0,this.arr.length-420),setTimeout(()=>{this.dis||(o.lastHit=o.x>=s.x?-1:1,o.off=[0,0],this.puff(o.x,o.z,5,this.M.dirt,.8),this.o.siege&&s.s.side!=="R"&&this.fireN<7&&this.burn(1),n())},(this.C?390:150)+i+110),setTimeout(()=>{s.mode==="shoot"&&(s.mode="idle")},(this.C?390:150)+i+200)}manPos(t,e){let i=t.fa,n=Math.cos(i),s=-Math.sin(i),o=e.b*n-e.a*s,a=e.b*s+e.a*n,c=t.x+o+t.off[0],l=t.z+a*.92+t.off[1],h=this.ground0(c,l);return this.o.siege&&t.s&&this.o.cells[t.s.x+","+t.s.y]==="W"&&!t.walking&&(h=this.WHv()),[c,h,l,Math.cos(t.fa)<-.08?-1:1]}fxInit(){let t=this.fxN=this.mob?260:900,e=Ns(64,64,l=>{let h=l.createRadialGradient(32,32,2,32,32,31);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.5,"rgba(255,255,255,.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=h,l.fillRect(0,0,64,64)}),i=new ue;this.pp=new Float32Array(t*3),this.pc=new Float32Array(t*4),this.ps=new Float32Array(t),i.setAttribute("position",new Me(this.pp,3)),i.setAttribute("aC",new Me(this.pc,4)),i.setAttribute("aS",new Me(this.ps,1)),this.pg=i,this.uPx={value:800};let n=new Xt({transparent:!0,depthWrite:!1,uniforms:{map:{value:e},uPx:this.uPx},vertexShader:"attribute vec4 aC; attribute float aS; varying vec4 vC; varying vec2 vS; uniform float uPx; void main(){ vC=aC; vS=vec2(aS,fract(sin(aC.r*91.7+aC.a*0.+float(gl_VertexID)*7.13)*4373.1)); vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=aS*uPx/-mv.z; gl_Position=projectionMatrix*mv; if(aS>.3){ vec4 q=projectionMatrix*vec4(mv.xy,mv.z+min(1.1,aS*1.2),1.); gl_Position.z=q.z/q.w*gl_Position.w; } }",fragmentShader:`uniform sampler2D map; varying vec4 vC; varying vec2 vS; float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y); } float fb(vec2 p){ return n2(p)*.52+n2(p*2.1+3.)*.28+n2(p*4.3+7.)*.20; } void main(){ float a=texture2D(map,gl_PointCoord).r*texture2D(map,gl_PointCoord).a; vec3 k=vC.rgb; float big=smoothstep(.12,.26,vS.x); if(big>0.){ vec2 q=gl_PointCoord*3.2+vS.y*57.; float d=fb(q), e=fb(q+vec2(-.35,-.35)); float r=length(gl_PointCoord-.5)*2.; float s=smoothstep(1.,.25,r+(d-.5)*1.5)*smoothstep(.22,.62,d+.25*(1.-r)); a=mix(a,s*.85*smoothstep(1.,.62,r),big); k*=mix(1.,clamp(.92+(d-e)*2.4+(.5-gl_PointCoord.y)*.35,.55,1.45),big); } gl_FragColor=vec4(k,vC.a*a);
#include <colorspace_fragment>
}`}),s=new ro(i,n);if(s.frustumCulled=!1,s.renderOrder=6,this.S.add(s),this.pt=[],this.pi=0,this.wx.k==="rain"){let l=Kv(this)?350:800,h=new Float32Array(l*6),f=.12;for(let p=0;p<l;p++){let x=Math.random()*19-3.5,A=Math.random()*6,m=Math.random()*12-3;h.set([x,A,m,x+f*.35,A+.34,m],p*6)}let u=new ue;u.setAttribute("position",new Me(h,3));let d=new ur({color:"#dfe6e6",transparent:!0,opacity:.34,depthWrite:!1,fog:!1});this.rain=[0,3,6].map(p=>{let x=new so(u,d);return x.position.y=p,x.frustumCulled=!1,this.S.add(x),x}).slice(0,2)}for(let l=0;l<t;l++)this.pt.push(null);let o=Wn([{g:new ne(.2,.009,.009),c:"#3a2f22"},{g:new ne(.045,.035,.004),c:"#d8cdb4",m:O(-.08,0,0)},{g:new ne(.045,.004,.035),c:"#d8cdb4",m:O(-.08,0,0)},{g:new Wi(.011,.04,4),c:"#55504a",m:O(.11,0,0,0,0,-Math.PI/2)}]);this.arrM=new Ni(o,new ti({vertexColors:!0}),440),this.arrM.count=0,this.arrM.frustumCulled=!1,this.S.add(this.arrM),this.arr=[];let a=this.mob?26:60;this.amb=[];let c={dust:["#d9c49a",.05],leaf:["#7a5f35",.07],mist:["#d3d0b4",1.5],snow:["#ffffff",.06],petal:["#f1c9cf",.06]}[this.M.drift];for(let l=0;l<(this.M.drift==="mist"?a*.5:this.M.drift==="snow"?a*3:a);l++)this.amb.push({x:Math.random()*18-3,y:Math.random()*2.6,z:Math.random()*11-2,c:new X(c[0]),s:c[1]*(.6+Math.random()*.8),v:(.25+Math.random()*.5)*(this.wx.k==="wind"?4.5*this.wx.dir:1),p:Math.random()*6})}emit(t){this.pt[this.pi]=t,this.pi=(this.pi+1)%(this.fxN-this.amb.length-2)}puff(t,e,i,n,s){let o=this.ground0(t,e),a=new X(n);for(let c=0;c<i;c++)this.emit({x:t+(Math.random()-.5)*.5,y:o+.05,z:e+(Math.random()-.5)*.35,vx:(Math.random()-.5)*.5,vy:.15+Math.random()*.35,vz:(Math.random()-.5)*.3,g:0,c:a,s:.18*s,gs:.55*s,a:.42,t0:this.now,T:650+Math.random()*450})}ink(t,e,i,n){let s=this.ground0(t,e)+.28;for(let o=0;o<n;o++){let a=new X(o%3?"#4a1f18":"#8c2f24");this.emit({x:t,y:s+(Math.random()-.5)*.25,z:e,vx:i[0]*(.4+Math.random()*1.4)+(Math.random()-.5)*.7,vy:.4+Math.random()*1.1,vz:i[1]*(.4+Math.random())+(Math.random()-.5)*.7,g:4.2,c:a,s:.05+Math.random()*.05,gs:0,a:.9,t0:this.now,T:480})}}spark(t,e){let i=this.ground0(t,e)+.4;for(let n=0;n<3;n++)this.emit({x:t,y:i,z:e,vx:(Math.random()-.5)*2,vy:Math.random()*1.4,vz:(Math.random()-.5)*2,g:5,c:new X("#ffe2a0"),s:.045,gs:0,a:1,t0:this.now,T:230})}shake(t,e){matchMedia("(prefers-reduced-motion:reduce)").matches||(this.shk=t,this.shT=this.now+e,this.shD=e)}resize(){let t=this.host.clientWidth||10,e=this.host.clientHeight||10;this.w=t,this.hh=e,this.R.setSize(t,e,!1),this.cam.aspect=t/e;let i=Math.tan(Ds.degToRad(17.5)),n=this.mob&&t<e*1.2?7.4:13.7,s=6.6*Math.sin(this.el)+1.7;this.d0=Math.max(n/(2*i*this.cam.aspect),s/(2*i))+.9,this.cam.updateProjectionMatrix(),this.uPx.value=e*this.R.getPixelRatio()/(2*i),this.fxN&&this.flocks&&this.cam.matrixWorld&&this.draw()}focus(t,e){if(!this.mob&&!e&&this.zoom<1.15)return;let[i,n]=ye(t.x,t.y),s=[Wt(i+(this.mob?t.side==="R"?-1.1:t.side==="L"?1.1:0:0),2.6,9.2),Wt(n*.45+Xe*.55,2,4.2)];this._f=s,this.zg||(this.goal=s)}view(t,e,i,n){this.goal=[e,i],this.zg=n,clearTimeout(this._vz),this._vz=setTimeout(()=>{this.zg=null,this.mob?this._f&&(this.goal=this._f):this.goal=this.zoom<1.15?[ci,Xe+.15]:null},t)}controls(){let t=this.R.domElement;t.style.touchAction="none";let e=new Map,i=0,n=0,s=!1,o=c=>{let l=t.getBoundingClientRect();return[c.clientX-l.left,c.clientY-l.top]};t.addEventListener("pointerdown",c=>{e.set(c.pointerId,o(c)),e.size===1&&(i=0),s=c.button===2;try{t.setPointerCapture(c.pointerId)}catch{}if(e.size===2){let[l,h]=[...e.values()];n=Math.hypot(l[0]-h[0],l[1]-h[1]),i=99}}),t.addEventListener("pointermove",c=>{let l=o(c),h=e.get(c.pointerId);if(!h){if(c.pointerType==="mouse"){let p=this.pick(...l);p!==this.hk&&(this.hk=p,this.o.onHover(p))}return}let f=l[0]-h[0],u=l[1]-h[1];if(i+=Math.abs(f)+Math.abs(u),e.set(c.pointerId,l),i<8)return;if(e.size===2){let[p,x]=[...e.values()],A=Math.hypot(p[0]-x[0],p[1]-x[1]);n&&(this.zoom=Wt(this.zoom*A/n,.54,2.2)),n=A;return}if(this.goal=null,s){this.az=Wt(this.az+f*.003,this.az0-.18,this.az0+.18);return}let d=this.d0/this.zoom*Math.tan(Ds.degToRad(17.5))*2/this.hh;this.tgt.x=Wt(this.tgt.x-f*d,1,10.5),this.tgt.z=Wt(this.tgt.z-u*d/Math.sin(this.el),.4,6)});let a=c=>{let l=e.get(c.pointerId);if(e.delete(c.pointerId),n=0,l&&i<8&&c.type==="pointerup"&&c.button!==2){let h=this.pick(...l);h&&this.o.onPick(...h.split(",").map(Number))}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("pointerleave",c=>{c.pointerType==="mouse"&&!e.size&&(this.hk=null,this.o.onHover(null))}),t.addEventListener("contextmenu",c=>c.preventDefault()),t.addEventListener("wheel",c=>{c.preventDefault(),this.zoom=Wt(this.zoom*Math.exp(-c.deltaY*.0011),this.pl?1:.85,this.pl?2.4:1.9)},{passive:!1})}reset(){if(this.az=this.az0,this.mob&&this.w<this.hh*1.2){let t=this.zoom>.7;this.zoom=t?.56:1,this.goal=t?[ci,Xe+.15]:null,t||(this.tgt.x=this.o.siege?3.2:3)}else this.zoom=1,this.goal=[ci,Xe+.15]}pick(t,e){let i=new F(t/this.w*2-1,-(e/this.hh)*2+1,.5).unproject(this.cam).sub(this.cam.position).normalize(),n=this.cam.position,s=0,o,a;for(let d=0;d<6;d++){let p=(s-n.y)/i.y;o=n.x+i.x*p,a=n.z+i.z*p,s=this.ground0(o,a)}let c=null,l=.62;for(let d=0;d<Hd;d++)for(let p=0;p<il;p++){let[x,A]=ye(p,d),m=Math.hypot(x-o,A-a);m<l&&(l=m,c=p+","+d)}if(c&&(d=>Object.values(this.units).some(p=>p.s.n>0&&p.s.x+","+p.s.y===d))(c))return c;let f=null,u=1e9;for(let d of Object.values(this.units)){if(d.s.n<=0)continue;let p=this.project(d.x,d.z,0),x=this.project(d.x,d.z,d.cav?.78:.6),A=this.pxHex*.36;t>p[0]-A&&t<p[0]+A&&e<p[1]&&e>x[1]&&-p[1]<u&&(u=-p[1],f=d)}return f&&!(c&&this.o.isOpen(c))?f.s.x+","+f.s.y:c}project(t,e,i){let n=new F(t,this.ground0(t,e)+(i||0),e).project(this.cam);return[(n.x+1)/2*this.w,(1-n.y)/2*this.hh]}cell(t,e,i){return this.project(...ye(t,e),i)}loop(t){this.dis||(this.raf=requestAnimationFrame(this.loop),this.step(t))}step(t){let e=t-this.last;!this.low&&!document.hidden&&(this.lag=(this.lag||16)*.93+Math.min(e,300)*.07,this.lagN=(this.lagN||0)+1,this.lagN>45&&this.lag>48&&(this.low=!0,this.R.setPixelRatio(1),this.resize(),this.sun.shadow.autoUpdate=!1));let i=Math.min(60,e)/1e3;this.last=t,this.now=t,this.env.uTime.value=t/1e3;let n=this.tweens;this.tweens=[];for(let g of n)g(t)&&this.tweens.push(g);this.goal&&(this.tgt.x+=(this.goal[0]-this.tgt.x)*Math.min(1,i*4),this.tgt.z+=(this.goal[1]-this.tgt.z)*Math.min(1,i*4)),this.zg?this.zv=(this.zv||1)+(this.zg-(this.zv||1))*Math.min(1,i*7):this.zv=(this.zv||1)+(1-(this.zv||1))*Math.min(1,i*4);let s=this.pl?this.d0:this.d0/(this.zoom*this.zv),o=0,a=0;if(t<this.shT){let g=(this.shT-t)/this.shD;o=Math.sin(t*.09)*this.shk*g,a=Math.cos(t*.12)*this.shk*g*.7}let c=Math.cos(this.el),l=Math.sin(this.el),h=this.pl?this.pl.x:this.tgt.x+o,f=this.pl?this.pl.z:this.tgt.z;this.pl&&(a=0),this.cam.position.set(h+Math.sin(this.az)*c*s,l*s+a,f+Math.cos(this.az)*c*s),this.cam.lookAt(h,.1+a*.5,f),this.cam.updateMatrixWorld(),this.pl&&this.lens(o);let u=this.cam.matrixWorld.elements;this.env.uR.value.set(u[0],0,u[2]).normalize();let d=new F(u[4],u[5],u[6]);this.env.uU.value.set(0,1,0).lerp(d,.62).normalize(),this.S.fog.near=s+(this.M.fogN-13)*.6+1.5,this.S.fog.far=s+(this.M.fogF-20)*.75+2,this.env.uFr.value.set(this.S.fog.near,this.S.fog.far),this.pxHex=this.uPx.value/this.R.getPixelRatio()/s,this.duelOn&&this.duels(t);for(let g in this.flocks)this.flocks[g].begin();this.duelOn&&this.drawCorp(t);for(let g in this.units){let v=this.units[g];if(v.gone)continue;let y=v.face*Math.PI/3-v.fa;for(;y>Math.PI;)y-=2*Math.PI;for(;y<-Math.PI;)y+=2*Math.PI;v.fa+=y*Math.min(1,i*9);let T=this.flocks[v.key],S=v.s,b=v.cav;for(let C of v.men){if(!C.alive)continue;let R=C.gen&&this.flocks["g"+S.oid]||T;if(R.K&&this.duelOn&&!C.ov){this.dress(v,C,t,R,v.s.acted&&!v.cur?.9:1,v.al??1);continue}let[D,L,U,z]=this.manPos(v,C),H=L,W=D,it=U,ot=4,Nt=0,Y=v.s.acted&&!v.cur?.9:1,ft=t*.001+C.ph,gt=v.size*C.k,Pt=0;if(S.stun&&S.stun>=this.o.round()&&(Y=.7),v.mode==="walk")ot=Math.floor(ft*(b?11:8.5))%4,L+=Math.abs(Math.sin(ft*(b?17:13)))*(b?.045:.02),Pt=b?.08:.03,S.routed&&(z=S.side==="L"?-1:1);else if(v.mode==="fight"){let ct=t-v.fT,Lt=C.d*160;v.dir&&(z=v.dir[0]>=-.05?1:-1);let me=Math.sin((t+C.ph*300)*.018);ot=v.lead&&ct<260+Lt?b?Math.floor(ft*11)%4:Math.floor(ft*9)%4:me>-.1?5:b?6:4,D+=(v.dir?v.dir[0]:0)*me*.05,U+=Math.sin(ft*14)*.02}else if(v.mode==="shoot"){let ct=t-v.fT-C.d*70;ot=ct<140?5:ct<330?6:4}else Nt=Math.sin(ft*1.5)*.012,S.defending&&(ot=b||S.type==="spear"?4:5),S.mo<30&&(D+=Math.sin(ft*9)*.012,Y*=.93),S.routed&&(ot=Math.floor(ft*3)%4,Y*=.85),b&&Math.sin(ft*.7)>.985&&(ot=6),v.cur&&S.mo>=80&&!b&&Math.sin(ft*3)>.6&&(L+=.02);if(C.ov){let ct=C.ov;(ct.v&&this.flocks["v"+S.oid]||R).add(D,L+(ct.v?.02:-gt*.0746),U,ct.fr,ct.fl,ct.v?.602:gt,.98,(ct.rot||0)*ct.fl,1,ct.ln||0,ct.fb,ct.fl,ct.w||0);continue}R.K&&(L=H+.03,U=it,ot=this.kfr(v,C,t,W,it,R.K),Nt+=(C.d-.5)*.1,ot<116&&(Pt=Math.min(Pt,.03))),R.add(D,L-v.foot,U,ot,z,gt,Y*(.93+C.k*.07),Nt*z,v.al??1,Pt)}if(v.men.some(C=>C.alive)){let C=v.men.find(z=>z.alive),R=Math.cos(v.fa)<-.08?1:-1,D=v.x+R*.3+v.off[0],L=v.z-.2+v.off[1],U=this.o.cells[S.x+","+S.y]==="W"&&!v.walking&&this.o.siege?this.WHv():this.ground0(D,L);{let z=v.x+v.off[0],H=v.z+v.off[1],it=this.o.cells[S.x+","+S.y]==="W"&&!v.walking&&this.o.siege?this.WHv():Math.max(this.ground0(z,H),this.ground0(z-.3,H),this.ground0(z+.3,H),this.ground0(z,H-.3));v.base.position.set(z,it+.03,H),v.base.visible&&(v.base.material.opacity=v.cur?.55:this.duelOn?.1:.3)}v.flag.position.set(D,U-(S.routed?.25:0),L),v.flag.rotation.z=S.routed?.45:Math.sin(t*.0016+v.x)*.02,v.flag.cloth.rotation.y=this.wx.k==="wind"&&this.wx.dir<0?Math.PI+.25:-.25}}{let g=0;for(let v in this.units){let y=this.units[v];g<10&&this.uPos.value[g++].set(y.gone?99:y.x,y.gone?99:y.z)}for(;g<10;)this.uPos.value[g++].set(99,99)}this.dead=this.dead.filter(g=>t-g.t0<1700);for(let g of this.dead){let v=Wt((t-g.t0)/380,0,1);if(t<g.t0){this.flocks[g.key].add(g.x,g.y-g.foot,g.z,g.fr,g.flip,g.size,.95,0,1,0);continue}let y=t-g.t0,T=v*v,S=1-nt(800,1650,y);this.flocks[g.key].add(g.x+g.dir*T*.06,g.y-g.foot*(1-T)+.02,g.z,g.fr,g.flip,g.size*(1-.12*T),at(.95,.8,Math.min(1,y/1500)),-g.dir*T*1.5,S,0)}for(let g in this.flocks)this.flocks[g].end();let p=new jt,x=new F,A=new $e,m=new F(1,0,0),_=this.o.crew?(this.arrM.material.emissive.set("#4a3c26"),new F(1,.6,.6)):new F(1.25,1.25,1.25),w=new F,M=this.fl;M.begin();{let g=this.env.uTime.value,v=this.fire.fire.geometry.attributes.iP.array,y=this.fire.fire.geometry.attributes.iT.array;for(let T=0;T<this.fire.n;T++){let S=v[T*4],b=v[T*4+1],B=v[T*4+2],C=v[T*4+3],R=nt(0,2.6,g-y[T]);R<=0||(C<.25?M.add(S,b,B,C*1.35,0,1,0,C*1.5,2,T*1.7,1):(M.add(S,b-.02,B,C*1.75*(.45+.55*R),.1,1,0,C*1.55*R,0,T*1.7,1),M.add(S+.05,b-.06,B+.06,C*2*(.35+.65*R),.06,1,0,C*.62*R,1,T*2.3+4,1)))}this.tf=this.tf.filter(T=>t<T.t0+T.T);for(let T of this.tf){let S=t-T.t0;if(S<0)continue;let b=nt(0,T.in||260,S)*(1-nt(T.T-900,T.T,S));M.add(T.x,T.y,T.z,T.w*(.4+.6*nt(0,T.in||260,S)),.05,1,0,T.h*(.25+.75*b),T.row,T.sd,Math.min(1,b*1.6))}}let E=0;this.arr=this.arr.filter(g=>!(g.stuck&&t-g.stuck>(this.o.crew?(g.rk=g.rk??Math.random())<.4?4500:300:9e3)));for(let g of this.arr){let v=Wt((t-g.t0)/g.T,0,1);if(t<g.t0)continue;let y=B=>[at(g.x0,g.x1,B),at(g.y0,g.y1,B)+g.h*4*B*(1-B),at(g.z0,g.z1,B)],T=y(v),S=y(Math.max(0,Math.min(v,.985)-.015)),b=y(Math.min(v,.985));w.set(b[0]-S[0],b[1]-S[1],b[2]-S[2]).normalize(),A.setFromUnitVectors(m,w),v>=1&&!g.stuck&&(g.stuck=t),x.set(T[0]-w.x*.06*(v>=1?1:0),T[1]-w.y*.06*(v>=1?1:0),T[2]),p.compose(x,A,_),E<440&&this.arrM.setMatrixAt(E++,p),g.hot&&(g.sd=g.sd||Math.random()*9,g.stuck?t-g.stuck<2600&&T[1]>(this.o.crew?.45:0)&&M.add(T[0],T[1]+.02,T[2],.15,0,1,0,.19,2,g.sd,nt(0,250,t-g.stuck)*(1-nt(1700,2600,t-g.stuck))):(M.add(T[0]+w.x*.12,T[1]+w.y*.12,T[2]+w.z*.12,.125,w.x,w.y,w.z,.42,3,g.sd,1,!0),Math.random()<.1&&this.emit({x:T[0],y:T[1],z:T[2],vx:w.x*.2,vy:.12,vz:w.z*.2,g:.4,c:new X("#ff9a3c"),s:.024,gs:-.01,a:1,t0:this.now,T:420})))}M.end(),this.arrM.count=E,this.arrM.instanceMatrix.needsUpdate=!0;for(let g=0;g<this.fxN;g++){this.ps[g]=0;let v=this.pt[g];if(!v)continue;let y=(t-v.t0)/v.T;if(y>=1){this.pt[g]=null;continue}let T=(t-v.t0)/1e3;this.pp[g*3]=v.x+v.vx*T,this.pp[g*3+1]=Math.max(-.1,v.y+v.vy*T-.5*v.g*T*T),this.pp[g*3+2]=v.z+v.vz*T,this.pc.set([v.c.r,v.c.g,v.c.b,v.a*(1-y)],g*4),this.ps[g]=v.s+v.gs*y}if(this.amb.forEach((g,v)=>{let y=this.fxN-1-v;if(y<0)return;let T=t/1e3,S=this.M.drift==="mist",b=this.M.drift==="snow",B=((g.x+T*g.v*(S?.25:b?.6:1)+3)%18+18)%18-3,C=b?((g.y-T*.5)%2.6+2.6)%2.6:S?.18+g.y*.08:.2+g.y*.55+Math.sin(T*1.3+g.p)*.2;this.pp[y*3]=B,this.pp[y*3+1]=C,this.pp[y*3+2]=g.z+Math.sin(T*.7+g.p)*.3,this.pc.set([g.c.r,g.c.g,g.c.b,S?.13:b?.85:.55],y*4),this.ps[y]=g.s}),this.pg.attributes.position.needsUpdate=this.pg.attributes.aC.needsUpdate=this.pg.attributes.aS.needsUpdate=!0,this.glow&&(this.glow.intensity=this.glowK*(9+Math.sin(t*.013)*1.6+Math.sin(t*.031)*1.2)),this.fireN&&Math.random()<.5){let g=this.fireSpots[Math.random()*this.fireN|0];this.emit({x:g[0]+(Math.random()-.5)*g[3]*.6,y:g[1]+g[3]*.5,z:g[2],vx:.15+Math.random()*.3,vy:.7+Math.random()*.7,vz:(Math.random()-.5)*.2,g:0,c:new X("#ffae4a"),s:.018+Math.random()*.02,gs:0,a:1,t0:this.now,T:900+Math.random()*700})}this.rain&&this.rain.forEach((g,v)=>{g.position.y=((v*6-t*.011)%12+12)%12-6}),this.o.onFrame&&this.o.onFrame(this),this.draw()}draw(){this.R.render(this.S,this.cam)}dusk(){let t=this.now,e=this.sun.intensity,i=new X("#b0663c"),n=this.sun.color.clone(),s=this.S.fog.color.clone(),o=new X("#8a5a48");this.tweens.push(a=>{let c=Wt((a-t)/1400,0,1);return this.sun.color.copy(n).lerp(i,c),this.sun.intensity=e*(1-.45*c),this.S.fog.color.copy(s).lerp(o,c*.7),this.env.uFog.value.copy(this.S.fog.color),this.env.uTint.value.set(...this.M.tint).multiply(new F(1-.1*c,1-.32*c,1-.38*c)),c<1})}dispose(){this.dis=!0,cancelAnimationFrame(this.raf),this.ro.disconnect(),this.S.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material;e.map&&!Object.values(Br).includes(e.map)&&e.map.dispose(),e.dispose()}});for(let t in Br)Br[t].dispose();this.R.dispose(),this.R.forceContextLoss(),this.R.domElement.remove()}},$t=(r,t)=>{let e=new X(r);return[e.r,e.g,e.b,t]};Kn.HL={_:[$t("#494330",0),$t("#494330",.1)],move:[$t("#6f9a56",.2),$t("#e6edc4",.17)],path:[$t("#d0af4f",.4),$t("#ffe9a8",.95)],attack:[$t("#b0392c",.3),$t("#e0503c",.95)],current:[$t("#e2bd5e",.28),$t("#ffd873",1)],flank:[$t("#d9a83a",.42),$t("#ffd873",1)],rear:[$t("#b0392c",.5),$t("#ff7a5e",1)],facing:[$t("#e2bd5e",.36),$t("#ffe9a8",1)],threat:[$t("#a8382c",.22),$t("#b8483a",.2)],hill:[$t("#c6a559",0),$t("#c6a559",.55)],deploy:[$t("#6f9a56",.17),$t("#e6edc4",.38)]};window.Board3D=Kn;var Qd=[[6,6,423,327],[441,6,432,328],[885,6,432,407],[1329,6,443,322],[6,425,544,391],[562,425,339,289],[913,425,341,233],[1266,425,350,252],[1628,425,355,206],[6,828,350,199],[368,828,311,173],[691,828,277,185],[980,828,325,191],[1317,828,339,234],[1668,828,357,225],[6,1074,360,304],[378,1074,383,282],[773,1074,362,268],[1147,1074,256,409],[1415,1074,375,323],[6,1495,359,364],[377,1495,410,345]];var Gd=[[6,6,354,296],[372,6,346,239],[730,6,345,310],[1087,6,343,269],[1442,6,351,196],[6,328,350,283],[368,328,370,240],[750,328,356,281],[1118,328,360,254],[1490,328,366,256],[6,623,364,279],[382,623,359,275]];var Ho=9,sl=class{constructor(t,e,i,n){let s=new Ai,o=12,a=[],c=[];for(let p=0;p<2;p++)for(let x=0;x<=o;x++)a.push(x/o-.5,0,p-.5);for(let p=0;p<o;p++){let x=p,A=p+1,m=p+o+1,_=m+1;c.push(x,m,A,A,m,_)}s.setAttribute("position",new It(a,3)),s.setIndex(c),this.A=new Float32Array(Ho*4),this.B=new Float32Array(Ho*2);for(let p=0;p<Ho;p++)this.B[p*2]=p*1.7;s.setAttribute("iA",this.a=new Ge(this.A,4)),s.setAttribute("iB",this.b=new Ge(this.B,2)),s.instanceCount=Ho;let l=ai("art/map/goose.webp");(l.cbs=l.cbs||[]).push(n);let h=[-e.x/e.y,-e.z/e.y],f=p=>`attribute vec4 iA; attribute vec2 iB; uniform float uTime; varying vec2 vUv; varying float vL;
   void main(){ vUv=vec2(position.x+.5,.5-position.z); float s=sign(position.x), d=max(0.,abs(position.x)-.055), ph=uTime*7.5+iB.x, am=iB.y; float w1=(.14+.52*sin(ph))*am+.10, w2=w1+(.42*sin(ph-1.0)-.06)*am; float r=.21, d1=min(d,r), d2=max(0.,d-r); float x=min(abs(position.x),.055)+d1*cos(w1)+d2*cos(w2), y=d1*sin(w1)+d2*sin(w2)-.045*sin(ph)*am; float sw=(d2*.35)*(1.-cos(w2))+max(0.,-sin(ph))*d2*.18*am; vec3 q=vec3(s*x,y,position.z+sw)*.46; vL=.86+.30*clamp(s*-sin(w1)*.8+.4,0.,1.);
    float c=cos(iA.w), n=sin(iA.w); vec3 w=vec3(q.x*c-q.z*n,q.y,q.x*n+q.z*c)+iA.xyz; ${p?`w.xz+=vec2(${h[0].toFixed(3)},${h[1].toFixed(3)})*w.y; w.y=.10;`:""} gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,u=p=>`uniform sampler2D map; varying vec2 vUv; varying float vL; void main(){ vec4 c=texture2D(map,vUv${p?",1.5":",-.7"}); if(c.a<.25) discard; gl_FragColor=${p?"vec4(.03,.03,.02,.26*c.a)":"vec4(c.rgb*vec3(1.42,1.30,1.12)*vL,smoothstep(.3,.6,c.a))"};
   #include <colorspace_fragment>
   }`,d=(p,x)=>{let A=new Ut(s,new Xt({transparent:!0,depthWrite:!1,depthTest:!!p,side:_e,uniforms:{map:{value:l},uTime:i},vertexShader:f(p),fragmentShader:u(p)}));return A.frustumCulled=!1,A.renderOrder=x,t.add(A),A};this.m=[d(!0,4),d(!1,7)],this.wait=1.5,this.on=!1,this.show(!1)}show(t){this.m.forEach(e=>e.visible=t)}start(t){let[e,i,n,s]=t,o=Math.random()<.5?1:-1,a=(Math.random()-.5)*.7;this.vx=o*Math.cos(a),this.vz=Math.sin(a)*.9;let c=n-e,l=s-i;this.x=o>0?e-1.6:n+1.6,this.z=i+l*(.3+Math.random()*.45)-this.vz*c*.35,this.on=!0,this.age=0,this.life=(c+5)/.95,this.show(!0)}step(t,e,i){if(!this.on){this.wait-=e,this.wait<=0&&i[2]-i[0]<34&&this.start(i);return}if(this.age+=e,this.x+=this.vx*e*.95,this.z+=this.vz*e*.95,this.age>this.life||this.x<i[0]-9||this.x>i[2]+9){this.on=!1,this.wait=9+Math.random()*12,this.show(!1);return}let n=Math.atan2(this.vx,-this.vz),s=Math.hypot(this.vx,this.vz),o=this.vx/s,a=this.vz/s;for(let c=0;c<Ho;c++){let l=c===0?0:(c%2?1:-1)*Math.ceil(c/2),h=Math.abs(l)*.36+Math.sin(t*.7+c*2.1)*.035,f=l*.31+Math.sin(t*.5+c*1.3)*.03;this.A.set([this.x-o*h-a*f,1.55+Math.sin(t*.9+c)*.03,this.z-a*h+o*f,n+Math.sin(t*.6+c)*.05],c*4);let u=Math.sin(t*.55+c*.35);this.B[c*2+1]=u>.72?Math.max(.06,1-(u-.72)*9):1}this.a.needsUpdate=!0,this.b.needsUpdate=!0}};var ii=.66,Vd=Math.sqrt(1-ii*ii),ei=1,zo={".":[.05,.05,"#b3ab6c"],s:[.05,.07,"#98a65f"],d:[.07,.12,"#d6b47a"],f:[.07,.08,"#6f7d47"],j:[.06,.07,"#55703f"],h:[.1,.13,"#a39a62"],m:[.17,.16,"#8b806a"],S:[.2,.18,"#a5a49e"],w:[-.005,.05,"#7d8355"],p:[.03,.01,"#a9b35c"],g:[.12,.16,"#94866a"],x:[.12,.1,"#a89670"],",":[.05,.05,"#aeaa6a"],C:[.04,0,"#b8a878"],b:[.03,.02,"#b0a468"],r:[.04,.04,"#97a35f"],R:[.03,.04,"#98a262"],"~":[-.42,.05,"#a89a6c"]},di=(r,t=.02)=>{let[e,i,n,s]=Qd[r],o=s/n;return[e/2048,1-(i+s)/2048,n/2048,s/2048,1,o,.5,t*o]},Yv=r=>{let[t,e,i,n]=Gd[r],s=n/i;return[t/2048,1-(e+n)/1024,i/2048,n/1024,1,s,.5,.02*s]},Xv=["mine","gran","beacon","shrine","cart","hermit","tomb","den","ferry","ranch","spring","field"],Jd=[1,.92,.9,.88,.52,.82,1.1,1,.92,1.04,.86,.74],Kd=Object.keys(zo),qv=Object.fromEntries(Kd.map((r,t)=>[r,t])),Zv={h:-.42,mix:{"~":1},best:null,river:9,n:.5,rd:0,fx:0,fz:0},jv=r=>[r%4/4+.002,1-(Math.floor(r/4)+1)/2+.003,.246,.494,1,1,.5,.02],Wd={n:[0,1.34],c:[1,1.34],w:[2,1.3],s:[3,1.34],cap:[4,1.72],f:[5,1.1]},nu=class{constructor(t,e){this.o=e,this.mob=e.mobile,this.U=e.SZ*Math.sqrt(3),this.sea=e.season,this.wx={k:"clear",dir:1};let i=this.R=new br({antialias:!0,alpha:!1});i.setPixelRatio(Math.min(devicePixelRatio||1,this.mob?1.5:1.75)),i.shadowMap.enabled=!0,i.shadowMap.type=rn,i.toneMapping=Di,t.prepend(i.domElement),i.domElement.id="map3",this.host=t,this.S=new kn,this.S.background=new X("#7f9a98"),this.cam=new Gn(-5,5,5,-5,-60,120),this.env={uTime:{value:0}},this.uIce={value:0},this.hemi=new Bs("#dfe3da","#6a5c42",1.75);let n=this.sd=new F(-.74,.52,-.34).normalize(),s=this.sun=new Rs("#ffd8a0",3);s.castShadow=!0,s.shadow.mapSize.set(this.mob?1024:2048,this.mob?1024:2048),s.shadow.bias=-.0012,s.shadow.normalBias=.03,this.S.add(this.hemi,s,s.target);let o=this.T=e.tiles.map((a,c)=>({i:c,t:a.castle?"C":a.t,x:a.x/this.U,z:a.y/this.U/ii,c:c%e.W,r:Math.floor(c/e.W)}));this.dy=e.SZ*1.5/this.U,this.z0=o[0].z,this.x0=o[0].x,this.links(),this.build(),this.view=[0,0,0,0],this.dirty=!0,this.last=0,this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}at(t,e){let{W:i,H:n}=this.o;return t<0||e<0||t>=i||e>=n?null:this.T[e*i+t]}nb(t){return(t.r&1?[[1,0],[1,-1],[0,-1],[-1,0],[0,1],[1,1]]:[[1,0],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1]]).map(([i,n])=>this.at(t.c+i,t.r+n)).filter(Boolean)}links(){this.seg={};let t=o=>"rRb".includes(o.t),e=o=>o.t==="~",i=new Map,n=this.T.filter(o=>t(o)&&this.nb(o).some(e));for(n.forEach(o=>i.set(o.i,1));n.length;){let o=[];for(let a of n)for(let c of this.nb(a))t(c)&&!i.has(c.i)&&(i.set(c.i,i.get(a.i)+1),o.push(c));n=o}let s=(o,a)=>e(a)||(i.get(a.i)??99)<(i.get(o.i)??99)?1:-1;for(let o of this.T){if(!t(o))continue;let a=this.nb(o),c=a.filter(t),l=c.slice();if(c.length<2){let d=a.filter(e);d.length&&l.push(d[0])}let h=o.t==="R"||o.t==="b"&&a.some(d=>d.t==="R"),f=h?.2:.11,u=[];for(let d of l){let p=d.t==="R"||d.t==="~"||d.t==="b"&&h;u.push([o.x,o.z,(o.x+d.x)/2,(o.z+d.z)/2,f,p?.2:.11,s(o,d)]),e(d)&&u.push([(o.x+d.x)/2,(o.z+d.z)/2,d.x,d.z,.2,.3,1])}l.length||u.push([o.x-.2,o.z,o.x+.2,o.z,f,f,1]),this.seg[o.i]=u}}near(t,e){let i=Math.round((e-this.z0)/this.dy),n=[];for(let s=i-1;s<=i+1;s++){let o=Math.round(t-this.x0-.5*((s%2+2)%2));for(let a=o-1;a<=o+1;a++){let c=this.at(Wt(a,0,this.o.W-1),Wt(s,0,this.o.H-1));if(!c)continue;let l=this.x0+a+.5*((s%2+2)%2),h=this.z0+s*this.dy,f=(t-l)**2+(e-h)**2;f<1.4&&n.push([c,f])}}return n}sample(t,e){{let E=Math.round((e-this.z0)/this.dy),g=Math.round(t-this.x0-.25),v=E*this.o.W+g;if(E<0||g<0||E>=this.o.H||g>=this.o.W||this.deep[v])return Zv}let i=t+(He(t*1.4+3,e*1.4)-.5)*.5+(He(t*4.1,e*4.1+2)-.5)*.16,n=e+(He(t*1.4,e*1.4+9)-.5)*.46+(He(t*4.1+7,e*4.1)-.5)*.16,s=this.near(i,n),o=0,a=0,c=0,l=null,h=0,f={};for(let[E,g]of s){let v=Math.exp(-g*7.5);c+=v;let y=zo[E.t]||zo["."];o+=y[0]*v,a+=y[1]*v,f[E.t]=(f[E.t]||0)+v,v>h&&(h=v,l=E)}if(!c)return{h:-.42,mix:{"~":1},best:null,river:9};o/=c,a/=c;for(let E in f)f[E]/=c;let u=fi(t*2.3+5,e*2.3+1,4),d=1-Math.abs(fi(t*1.5+11,e*1.5+4,4)*2-1),p=o+(a>.3?(d*d-.42)*a*1.25+(u-.5)*a*.5:(u-.47)*a*1.3),x=1-(f["~"]||0);x<.98&&(p=at(-.42,Math.max(p,.02),nt(.34,.62,x+(u-.5)*.16)));let A=9,m=0,_=0,w=new Set;for(let[E]of s){if(w.has(E.i))continue;w.add(E.i);let g=this.seg[E.i];if(g)for(let[v,y,T,S,b,B,C]of g){let R=T-v,D=S-y,L=Wt(((i-v)*R+(n-y)*D)/(R*R+D*D||1),0,1),U=Math.hypot(i-v-R*L,n-y-D*L)-at(b,B,L)*(.85+u*.35);U<A&&(A=U);let z=Math.hypot(R,D)||1,H=Math.exp(-Math.max(0,U+.2)*9)*(C||1)/z;m+=R*H,_+=D*H}}A<.16&&(p=at(-.13,p,nt(-.05,.16,A)));for(let[E,g]of s)if(E.t==="C"&&g<.3){let v=(t-E.x)**2+(e-E.z)**2;p=at(.05,p,nt(.1,.3,v))}let M=Math.hypot(m,_)||1;return{h:p,mix:f,best:l,river:A,n:u,rd:d,fx:m/Math.max(M,.25),fz:_/Math.max(M,.25)}}build(){let{W:t,H:e}=this.o,i=2.2,n=this.x0-1.2-i,s=this.x0+t+.7+i,o=this.z0-1.2-i,a=this.z0+(e-1)*this.dy+1.2+i,c=this.mob?5.6:9.5,l=Math.round((s-n)*c),h=Math.round((a-o)*c);this.nx=l,this.nz=h,this.gb=[n,s,o,a],this.HT=new Float32Array((l+1)*(h+1)).fill(-9),this.deep=new Uint8Array(t*e);for(let m of this.T){if(m.t!=="~")continue;let _=1;for(let w of this.nb(m)){if(w.t!=="~"){_=0;break}for(let M of this.nb(w))if(M.t!=="~"){_=0;break}if(!_)break}this.deep[m.i]=_}this.rs={};let f=this.o.road,u=m=>f.has(m.i)&&m.t!=="b";for(let m of this.T)if(u(m)){let _=[];for(let w of this.nb(m))if(f.has(w.i)||w.t==="C"){let M=w.t==="C"?.62:w.t==="b"?.78:.5;_.push([m.x,m.z,m.x+(w.x-m.x)*M,m.z+(w.z-m.z)*M])}this.rs[m.i]=_}this.lm=$v(),this.CS=12,this.ch=[];let d=Math.ceil(t/12),p=Math.ceil(e/12);this.cw=d;let x=m=>m<=0?0:m>=t?l:Math.round((this.x0+m-.25-n)/(s-n)*l),A=m=>m<=0?0:m>=e?h:Math.round((this.z0+(m-.5)*this.dy-o)/(a-o)*h);for(let m=0;m<p;m++)for(let _=0;_<d;_++){let w=new Te;w.visible=!1,this.S.add(w);let M=[];for(let T=m*12;T<Math.min(e,m*12+12);T++)for(let S=_*12;S<Math.min(t,_*12+12);S++)M.push(this.at(S,T));let E=x(_*12),g=x(_*12+12),v=A(m*12),y=A(m*12+12);this.ch.push({id:m*d+_,a:_,b:m,g:w,T:M,i0:E,i1:g,j0:v,j1:y,x0:at(n,s,E/l),x1:at(n,s,g/l),z0:at(o,a,v/h),z1:at(o,a,y/h),on:!1,ok:!1,wk:"",old:0,vil:[],fld:[],tm:[]})}this.water(n,s,o,a,l,h),this.castles(),this.life(),this.fogInit()}ground(t){let[e,i,n,s]=this.gb,{nx:o,nz:a,HT:c,wd:l}=this,{i0:h,i1:f,j0:u,j1:d}=t,p=f-h+1,x=d-u+1,A=p*x,m=wr.toHalfFloat,_=(i-e)/o,w=(s-n)/a,M=p+2,E=new Float32Array(M*(x+2)),g=new Float32Array(A*3),v=new Float32Array(A*3),y=new Float32Array(A*2),T=new Uint16Array((p-1)*(x-1)*6);t.mt=new Uint8Array(A*4),t.mw=new Float32Array(A*4),t.in=new Float32Array(A*2),t.rd=new Float32Array(A);for(let R=-1;R<=x;R++)for(let D=-1;D<=p;D++){let L=e+(h+D)*_,U=n+(u+R)*w,z=this.sample(L,U);if(E[(R+1)*M+D+1]=z.h,D<0||R<0||D>=p||R>=x)continue;let H=R*p+D,W=(u+R)*(o+1)+h+D;g[H*3]=L,g[H*3+1]=z.h,g[H*3+2]=U,y[H*2]=L*.55,y[H*2+1]=U*.55,c[W]=z.h,t.in[H*2]=z.river,t.in[H*2+1]=z.n??.5;{let ot=9,Nt=L+(He(L*2.3+1,U*2.3)-.5)*.13,Y=U+(He(L*2.3,U*2.3+5)-.5)*.13;for(let[ft]of this.near(L,U)){let gt=this.rs[ft.i];if(gt)for(let[Pt,ct,Lt,me]of gt){let Qt=Lt-Pt,re=me-ct,ge=Wt(((Nt-Pt)*Qt+(Y-ct)*re)/(Qt*Qt+re*re||1),0,1);ot=Math.min(ot,Math.hypot(Nt-Pt-Qt*ge,(Y-ct-re*ge)*.9))}}t.rd[H]=ot}let it=0;for(let ot of Object.entries(z.mix).sort((Nt,Y)=>Y[1]-Nt[1])){if(it>3)break;t.mt[H*4+it]=qv[ot[0]]??0,t.mw[H*4+it]=ot[1],it++}l[W*4]=m(-.045-z.h),l[W*4+1]=m(Math.min(z.river,3)),l[W*4+2]=m(z.fx||0),l[W*4+3]=m(z.fz||0)}let S=0;for(let R=0;R<x;R++)for(let D=0;D<p;D++){let L=(R+1)*M+D+1,U=(E[L+1]-E[L-1])/(2*_),z=(E[L+M]-E[L-M])/(2*w),H=1/Math.hypot(U,1,z);v[S++]=-U*H,v[S++]=H,v[S++]=-z*H}S=0;for(let R=0;R<x-1;R++)for(let D=0;D<p-1;D++){let L=R*p+D,U=L+1,z=L+p,H=z+1;T[S++]=L,T[S++]=z,T[S++]=U,T[S++]=U,T[S++]=z,T[S++]=H}let b=t.geo=new ue,B=(R,D,L)=>b.setAttribute(R,new Me(D,L));B("position",g,3),B("normal",v,3),B("uv",y,2),B("color",new Float32Array(A*3),3),b.setIndex(new Me(T,1));let C=new Ut(b,this.lm);C.receiveShadow=C.castShadow=!0,C.frustumCulled=!1,t.g.add(C),this.wT.needsUpdate=!0,t.ok=!0}make(t){t.ok||this.ground(t),this.worksCh(t),this.paint(t),this.trees(t),t.old=0,t.shown||(t.shown=1,this.fz=1),this.dirty=!0}inv(t,e){let[i,n,s,o,a,c]=this.view,l=this.U;if(a){let h=Math.min(a/s,c/o),f=a/h,u=c/h;i+=(s-f)/2,n+=(o-u)/2,s=f,o=u}return t.x1>i/l-e&&t.x0<(i+s)/l+e&&t.z1>n/l/ii-e*1.3&&t.z0<(n+o)/l/ii+e*1.3}serve(t){let e=0,i=performance.now();for(let n of this.ch){let s=n.on&&this.inv(n,2.4);n.g.visible=s&&n.ok,s&&(!n.ok||n.old)&&this.inv(n,.3)&&(!this.started||performance.now()-i<10)&&(this.make(n),n.g.visible=!0,e++)}if(!e){let n=this.ch.find(s=>s.on&&(!s.ok||s.old));n&&t-(this.it||0)>(this.inv(n,3)?16:160)&&(this.it=t,this.make(n),n.g.visible=this.inv(n,2.4))}this.started=!0}fogInit(){let{W:t,H:e}=this.o,i=2*t+1;this.fa=new Uint8Array(i*e),this.fg=new Uint8Array(i*e);let n=this.fT=new Pi(this.fa,i,e,_r,_i);n.magFilter=n.minFilter=ke,n.needsUpdate=!0;let s=new Be(t+60,e*this.dy+60);s.rotateX(-Math.PI/2),s.translate(this.x0+t/2,0,this.z0+e*this.dy/2);let o=new Xt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:this.env.uTime,uT:{value:n},uG:{value:new ce(this.x0,this.z0,this.dy,e)},uW:{value:i}},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uTime,uW; uniform sampler2D uT; uniform vec4 uG; varying vec2 vP; ${Li}
   void main(){ vec2 w=vP+(vec2(wv(vP*1.7+uTime*.03),wv(vP*1.7+9.-uTime*.025))-.5)*.9; vec2 uv=vec2(((w.x-uG.x)*2.+1.)/uW,((w.y-uG.y)/uG.z+.5)/uG.w); float s=texture2D(uT,uv).r; if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.) s=0.; float a=1.-smoothstep(.30,.80,s); if(a<.004) discard; float c=wv(vP*.42+vec2(uTime*.012,0.))*.6+wv(vP*1.1-vec2(uTime*.02,uTime*.01))*.4; float r=smoothstep(.32,.72,c); vec3 k=mix(vec3(.022,.029,.034),vec3(.092,.104,.106),r); k+=vec3(.16,.13,.085)*(1.-smoothstep(.0,.5,abs(a-.5)))*.55*r; gl_FragColor=vec4(k,a);
   #include <colorspace_fragment>
   }`}),a=new Ut(s,o);a.frustumCulled=!1,a.renderOrder=9,this.S.add(a)}fog(t,e){let{W:i,H:n}=this.o,s=2*i+1;e&&(this.fg.fill(0),this.ch.forEach(o=>o.on=!1));for(let o=0;o<n;o++)for(let a=0;a<i;a++)if(t[o*i+a]){let c=o*s+2*a+(o&1);this.fg[c]=this.fg[c+1]=255;for(let[l,h]of[[-2,-2],[2,-2],[-2,2],[2,2]])this.ch[(Wt(o+h,0,n-1)/12|0)*this.cw+(Wt(a+l,0,i-1)/12|0)].on=!0}e&&(this.fa.fill(0),this.fT.needsUpdate=!0,this.fnow=!0),this.fz=1,this.dirty=!0}fogTick(t){if(!this.fz)return;let e=Math.min(80,t-(this.ft||t));this.ft=t;let i=0,n=this.fa,s=this.fg,o=2*this.o.W+1,a=this.o.W,c=Math.max(3,e*.42)|0;for(let l=0;l<n.length;l++)if(n[l]!==s[l]){let h=l/o|0,f=Math.min(a-1,l%o>>1),u=this.ch[(h/12|0)*this.cw+(f/12|0)];if(s[l]&&!u.shown)continue;n[l]=this.fnow&&s[l]?255:s[l]>n[l]?Math.min(255,n[l]+c):s[l],i=1}i?(this.fT.needsUpdate=!0,this.dirty=!0):((!this.fnow||this.ch.every(l=>!l.on||l.shown))&&(this.fnow=!1),this.ch.every(l=>!l.on||l.shown)&&(this.fz=0))}sites(t){let e=t.map(s=>s.join()).join("|");if(this.sk===e)return;this.sk=e,this.st&&(this.S.remove(this.st),this.st.geometry.dispose(),this.st.material.dispose());let i=[];for(let[s,o,a]of t){let c=this.T[s],l=Xv.indexOf(o);i.push([c.x,.045,c.z+.36*Jd[l],Yv(l),0,Jd[l],a?.62:1.1,!1])}let n=ai("art/map/sites.webp");(n.cbs=n.cbs||[]).push(()=>this.dirty=!0),this.st=Hi(i,{map:n,el:Math.asin(ii),uRt:this.uRt,uTime:this.env.uTime,sun:this.sd,uTint:this.cT}),this.S.add(this.st),this.dirty=!0}water(t,e,i,n,s,o){let a=s+1,c=o+1,l=this.wd=new Uint16Array(a*c*4),h=wr.toHalfFloat,f=h(.375),u=h(3);for(let m=0;m<a*c;m++)l[m*4]=f,l[m*4+1]=u;let d=this.wT=new Pi(l,a,c,si,Ye);d.magFilter=d.minFilter=ke,d.needsUpdate=!0;let p=new Be(e-t+30,(n-i)/ei+30,1,1);p.rotateX(-Math.PI/2),p.translate((t+e)/2,-.045,(i+n)/2/ei);let x=new Xt({transparent:!0,uniforms:{uTime:this.env.uTime,uIce:this.uIce,uT:{value:d},uB:{value:new ce(t,i,e-t,n-i)},uSun:{value:this.sd}},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uTime; uniform float uIce; uniform sampler2D uT; uniform vec4 uB;  uniform vec3 uSun; varying vec2 vP; ${Li}
   void main(){ vec2 uv=vec2((vP.x-uB.x)/uB.z,(vP.y*${ei.toFixed(5)}-uB.y)/uB.w); vec4 q=texture2D(uT,clamp(uv,0.,1.)); float dep=max(q.r,0.); float rv=1.-smoothstep(.02,.30,q.g); if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))){ dep=.37; rv=0.; } if(q.r<-.004&&dep<=0.) discard; vec2 f=q.ba; f*=min(1.,1./max(length(f),.001));
    float t=uTime; vec2 g1=flow(vP*7.,f*1.9,t*.42)*.75+flow(vP*15.,f*3.2,t*.6)*.45; vec2 g2=gr(vP*vec2(1.7,2.6)+vec2(t*.10,t*.16))*.8+gr(vP*vec2(4.6,6.)-vec2(t*.16,-t*.12))*.5+gr(vP*13.+vec2(-t*.3,t*.2))*.25; vec2 g=mix(g2,g1,rv)*(1.-uIce*rv); vec3 N=normalize(vec3(-g.x*.34,1.,-g.y*.34)); vec3 V=vec3(0.,${ii.toFixed(4)},${Vd.toFixed(4)});
    float d1=1.-exp(-dep*30.), d2=smoothstep(.04,.37,dep); vec3 c=mix(vec3(.10,.13,.09),vec3(.018,.062,.066),d1); c=mix(c,vec3(.010,.045,.066),d2); c+=.028*(wv(vP*.55)-.5)*vec3(.6,1.,1.1);
    vec3 R=reflect(-V,N); float fr=.10+.9*pow(1.-max(dot(N,V),0.),2.6); vec3 sky=mix(vec3(.60,.55,.44),vec3(.10,.19,.24),smoothstep(.35,1.,R.y)); c=mix(c,sky,clamp(fr*.62,0.,.45)); float sp=pow(max(dot(normalize(vec3(-.35,.9,.25)*1.+V),N),0.),180.); c+=vec3(1.,.93,.78)*sp*.30;
    float edge=1.-smoothstep(.0,.03,dep); float nz=wv(vP*9.-f*t*1.4+vec2(0.,t*.12)); float foam=edge*smoothstep(.50,.66,nz+.10*sin(dep*260.-t*1.6))*mix(.75,.42,rv); foam+=rv*smoothstep(.66,.80,wv((vP-f*t*.22)*vec2(13.)))*.22*d1; c=mix(c,vec3(.52,.56,.50),clamp(foam*.55,0.,.6));
    float ic=uIce*rv; float ck=smoothstep(.03,.0,abs(n(vP*5.)-.5))+.5*smoothstep(.02,.0,abs(n(vP*11.)-.5)); c=mix(c,mix(vec3(.38,.52,.60)+.10*wv(vP*2.2),vec3(.88,.95,.98),clamp(ck,0.,1.)*.7),ic); gl_FragColor=vec4(c,mix(clamp(d1*1.05+.30+foam,0.,1.),1.,max(d2,ic)));
   #include <colorspace_fragment>
   }`}),A=new Ut(p,x);A.frustumCulled=!1,A.renderOrder=1,this.S.add(A)}paint(t){let e=t.geo.attributes,i=e.color.array,n=e.position.array,s=e.normal.array,o=this.sea,a={};for(let A in zo)a[A]=new X(zo[A][2]);let c=(A,m,_)=>a[A].lerp(new X(m),_),l=[".",",","s","h","f","j","r","R","b","p","w"];if(o==="\uBD04")for(let A of l)c(A,"#8fa75c",.38);if(o==="\uC5EC\uB984")for(let A of l)c(A,"#6f8a42",.4);if(o==="\uAC00\uC744"){for(let A of[".","s","h","r","R","b"])c(A,"#c29a4a",.5);c("p","#d9b03f",.75),c("f","#a8743a",.45)}if(o==="\uACA8\uC6B8")for(let A of l)c(A,"#a59c80",.5);let h=new X("#eef1f2"),f=new X("#6f6658"),u=new X("#d8c593"),d=new X("#7c7350"),p=new X,x=new X;for(let A=0;A<n.length/3;A++){let m={h:n[A*3+1],river:t.in[A*2],n:t.in[A*2+1],mix:{}};for(let C=0;C<4;C++)t.mw[A*4+C]>0&&(m.mix[Kd[t.mt[A*4+C]]]=t.mw[A*4+C]);p.setRGB(0,0,0);for(let C in m.mix)x.copy(a[C]||a["."]),p.r+=x.r*m.mix[C],p.g+=x.g*m.mix[C],p.b+=x.b*m.mix[C];let _=n[A*3],w=m.h,M=n[A*3+2]*ei,E=s[A*3+1],g=m.n??.5,v=1-E,y=(m.mix.m||0)+(m.mix.S||0)+(m.mix.g||0);if(p.lerp(f,Wt(nt(.1,.42,v)*(.35+y),0,.85)),m.mix["~"]>.02&&p.lerp(u,(1-nt(.012,.05,w))*.85),m.river<.24&&p.lerp(d,(1-nt(.04,.24,m.river))*.62),w<.022&&w>-.2&&p.multiplyScalar(at(.62,1,nt(-.05,.022,w))),m.mix.p>.4){let C=Math.min(Math.abs((_*5.2%1+1)%1-.5),Math.abs((M*6.4%1+1)%1-.5));p.multiplyScalar(C<.07?.66:1.04)}m.mix.w>.4&&p.lerp(x.set("#4f6350"),nt(.52,.62,g)*.6);let T=1-nt(.1,.185,t.rd[A]),S=nt(.26,.18,t.rd[A]);S>0&&p.lerp(x.set("#6d5a38"),S*.45),T>0&&p.lerp(x.set("#cdae78"),T*.96);let b=(m.mix.S||0)*nt(.45,.95,w+(g-.5)*.5)*1.1+(m.mix.m||0)*nt(.85,1.15,w)*.6;if(o==="\uACA8\uC6B8"&&w>-.01){let C=(m.mix.j||0)+(m.mix.d||0)*.6;b=Math.max(b,(.97-C*.62)*nt(.1,.4,g+.14)*Wt(1.25-v*1.6,0,1))}o==="\uBD04"&&(b*=.85),o==="\uC5EC\uB984"&&(b*=.7),p.lerp(h,Wt(b*(1-T*.45),0,.95));let B=at(.74+g*.34,1.06+(g-.5)*.2,T);i[A*3]=p.r*B,i[A*3+1]=p.g*B,i[A*3+2]=p.b*B}e.color.needsUpdate=!0,this.uIce.value=o==="\uACA8\uC6B8"?1:0}trees(t){t.tm.forEach(g=>{t.g.remove(g),g.dispose&&g.dispose()}),t.tm=[];let e=Re(21+t.id*131),i=this.sea,n=i==="\uACA8\uC6B8",s=this.mob,o=[],a=[],c=[],l=(g,v,y=.04,T=.6)=>{let S=this.sample(g,v);return S.h>0&&S.h<T&&S.river>y&&!(S.mix.C>.22)&&!(S.mix["~"]>.25)?S:null},h=(g,v)=>g.t==="j"?v<.6?1:0:g.t==="m"||g.t==="x"||g.t==="S"||v<.24?2:i==="\uBD04"?v>.955?6:v>.6?1:0:i==="\uAC00\uC744"?v>.82?5:v>.55?4:v>.4?1:0:v>.93?3:v>.6?1:0,f=(g,v,y,T)=>{let S=l(v,y,.05);if(!S)return;let b=n&&g.t!=="j"&&e()<.55?7:h(g,e());o.push([v,S.h-.008,y,jv(b),0,T*(b===2?1.12:1),(.8+e()*.22)*(n?1.12:1),e()<.5])},u=new Set;for(let g of t.T){let v=this.imp&&this.imp[g.i],y=v&&(v.imp||v.b||v.site),T=this.nb(g).some(S=>S.t==="C");if(g.t!=="C"){if(g.t==="m"||g.t==="S"){let S=g.t==="S"||n&&e()<.75,b=1+(e()<.55?1:0);for(let B=0;B<b;B++){let C=g.x+(e()-.5)*(B?.8:.24),R=g.z+(B?.18+e()*.3:-.08),D=(B?.72:1.18)+e()*.34;a.push([C,.05,R+.24,di(S?17:e()<.55?15:14,.03),0,D,.92+e()*.12,e()<.5])}continue}if(!y){if(g.t==="g"){a.push([g.x,.05,g.z+.2,di(14,.03),0,.95,1,e()<.5]);continue}if(g.t==="h"){if(e()<.62){let b=g.x+(e()-.5)*.55,B=g.z+(e()-.5)*.4;a.push([b,.04,B+.18,di(e()<.55?14:16,.03),0,.6+e()*.62,.9+e()*.14,e()<.5]),e()<.35&&a.push([b+(e()<.5?-.42:.42),.04,B+.34,di(e()<.5?11:14,.03),0,.24+e()*.26,.95,e()<.5]),e()<.5&&f(g,b+(e()<.5?-.5:.5),B+.26,.3+e()*.12)}else{let b=2+(e()*3|0),B=g.x+(e()-.5)*.4,C=g.z+(e()-.5)*.4;for(let R=0;R<b;R++)f(g,B+(e()-.5)*.55,C+(e()-.5)*.4,.3+e()*.15);e()<.6&&a.push([B+(e()-.5)*.6,.04,C+.2,di(11,.04),0,.2+e()*.2,1,e()<.5])}continue}if(g.t==="x"){for(let S of[-1,1])a.push([g.x+S*.4,.05,g.z+.1+e()*.2,di(15,.03),0,.55+e()*.15,.95,S>0]);continue}if(g.t==="f"||g.t==="j"){let S=g.t==="f"&&e()<.42;S&&a.push([g.x+(e()-.5)*.1,.03,g.z+.24,di(16,.03),0,1.02+e()*.16,.95+e()*.08,e()<.5]);let b=S?3:s?6:9;for(let B=0;B<b;B++){let C=B/b*6.28+e()*.7,R=S?.44+e()*.1:.14+Math.sqrt(e())*.4;f(g,g.x+Math.cos(C)*R,g.z+Math.sin(C)*R,.34+e()*.14)}continue}if("s.,rRbw".includes(g.t)){let S=e(),b=g.t==="s"?.46:g.t===","?.18:.4;if(S<b){let B=e()*6.28,C=g.x+Math.cos(B)*(T?.1:.26),R=g.z+Math.sin(B)*.26,D=1+(e()*3.2|0);for(let L=0;L<D;L++)f(g,C+(e()-.5)*.44,R+(e()-.5)*.3,.32+e()*.15)}if(e()<.2){let B=g.x+(e()-.5)*.8,C=g.z+(e()-.5)*.8,R=l(B,C,.06);R&&a.push([B,R.h-.01,C,di(e()<.5?11:12,.04),0,.17+e()*.12,1,e()<.5])}}}}}for(let g of t.T)if("rRb".includes(g.t))for(let v=0,y=s?10:26;v<y;v++){let T=g.x+(e()-.5)*1.05,S=g.z+(e()-.5)*1.05,b=this.sample(T,S);if(b.mix.C>.2||b.river<-.015||b.river>.085)continue;let B=e()<.62;g.t==="b"&&b.mix.b>.8||a.push([T,Math.max(b.h-.012,-.05),S,di(B?e()<.7?10:11:12,.05),0,B?.13+e()*.13:.15+e()*.1,B?.9:1,e()<.5])}for(let g of t.vil)a.push(g);for(let g of t.fld)c.push(g);let d=Math.asin(ii),p=ai("art/hq/trees.webp");(p.cbs=p.cbs||[]).push(()=>this.dirty=!0);let x=n?new F(1.12,1.14,1.2):i==="\uC5EC\uB984"?new F(1.12,1.28,.92):new F(1.3,1.36,1.02);this.cT.value.set(...n?[1.04,1.06,1.12]:[1,1,1]);let A=(g,v)=>{if(!g.length)return;let y=Hi(g,{el:d,uRt:this.uRt,uTime:this.env.uTime,...v});y.dispose=()=>{y.geometry.dispose(),y.material.dispose()},t.g.add(y),t.tm.push(y)};A(c,{map:this.pT,flat:!0,uTint:{value:n?new F(1.1,1.12,1.2):new F(1,1,1)}}),A(a,{map:this.pT,sun:this.sd,uTint:{value:n?new F(1.05,1.08,1.15):new F(1,1,1)}}),A(o,{map:p,sun:this.sd,sway:.01,uTint:{value:x}});let m=[],_={r:4,R:4,b:2,w:9,".":1.6,s:2.2,h:1,f:1,j:2,p:.6,",":1},w=this.mob?.5:1;for(let g of t.T){let v=(_[g.t]||0)*w;for(let y=0;y<v;y++){let T=e()*6.28,S=Math.sqrt(e())*.52,b=g.x+Math.cos(T)*S,B=g.z+Math.sin(T)*S*.9,C=this.sample(b,B);if(C.h<-.02||C.river<0||C.h>.5||C.mix.C>.3)continue;let R=C.river<.12||g.t==="w";m.push([b,C.h-.004,B/ei,"grass",R?3:e()<.5?0:1,R?.13+e()*.06:.12+e()*.05,.55+e()*.28,e()<.5])}}let M={\uBD04:[.6,.7,.36],\uC5EC\uB984:[.5,.64,.3],\uAC00\uC744:[.86,.66,.34],\uACA8\uC6B8:[1.1,1.06,.95]}[i]||[1,1,1],E=Hi(m,{map:ai("art/n_grassclump.webp"),el:Math.asin(ii),uRt:this.uRt,uTime:this.env.uTime,uTint:{value:new F(...M)},sway:.1});E.dispose=()=>{E.geometry.dispose(),E.material.dispose()},t.g.add(E),t.tm.push(E)}castles(){let t=Object.create(Kn.prototype),e=[],i=[],n=[],s=(c,l,h)=>e.push({g:c,c:l,m:h});for(let c of this.o.castles){let[l,h]=Wd[c.cap?"cap":c.style]||Wd.c,f=c.x/this.U,u=c.y/this.U/ii,d=di(l,0),p=h*d[5],x=.36*p/ii;c.front=x,n.push([f,.035,u+x,d,0,h,1,!1]);let A=h*.42,m=p*.42/ii,_=.17*h,w=(M,E,g,v,y)=>i.push({g:new ne(g,v,y),c:"#000",m:O(f+M,.04+v/2,u+E)});w(0,-m,2*A,_,.08),w(0,m,2*A,_,.08),w(-A,0,.08,_,2*m),w(A,0,.08,_,2*m);for(let M of[-1,1])for(let E of[-1,1])w(M*A,E*m,.17*h,_*1.5,.17*h);w(0,m*.72,.36*h,_*2.1,.2)}{let c=new Ut(Wn(i),new ti({colorWrite:!1,depthWrite:!1}));c.castShadow=!0,c.frustumCulled=!1,this.S.add(c)}this.uRt={value:new F(1,0,0)};let o=this.pT=ai("art/map/props.webp");(o.cbs=o.cbs||[]).push(()=>this.dirty=!0),this.cT={value:new F(1,1,1)},this.S.add(Hi(n,{map:o,el:Math.asin(ii),uRt:this.uRt,uTime:this.env.uTime,uTint:this.cT}));for(let c of this.T)if(c.t==="b"){let l=0,h=0;for(let[S,b,B,C]of this.seg[c.i]||[]){let R=Math.atan2(C-b,B-S)*2;l+=Math.cos(R),h+=Math.sin(R)}let f=Math.atan2(h,l)/2,u=f+Math.PI/2,d=Math.cos(u),p=Math.sin(u),x=c.x,A=c.z,m=S=>{let b=.14;for(;b<.95;){let B=this.sample(x+d*S*b,A+p*S*b);if(B.h>.028&&B.river>.05)break;b+=.03}return Math.min(.95,b)+.1},_=m(1),w=m(-1),M=w+_,E=12,g=Math.atan2(-p/ei,d),v=Math.hypot(d,p/ei),y=S=>{let b=at(-w,_,S);return[x+d*b,.045+.13*Math.sin(Math.PI*S),(A+p*b)/ei]},T=[-(p/ei)/v,d/v];for(let S=0;S<E;S++){let b=y(S/E),B=y((S+1)/E),C=Math.hypot(B[0]-b[0],B[2]-b[2]),R=Math.atan2(B[1]-b[1],C),D=new jt().multiplyMatrices(O((b[0]+B[0])/2,(b[1]+B[1])/2,(b[2]+B[2])/2,0,g,0),O(0,0,0,0,0,R));s(new ne(C*1.06,.03,.26),S%2?"#b98d58":"#a87c49",D);for(let L of[-1,1])s(new ne(C*1.06,.02,.02),"#8e2f24",new jt().multiplyMatrices(D,O(0,.085,L*.13))),s(new ne(.022,.1,.022),"#7a271e",new jt().multiplyMatrices(D,O(0,.045,L*.13)))}for(let S of[.3,.7]){let b=y(S);for(let B of[-1,1])s(new Ke(.02,.024,.34,6),"#5d4128",O(b[0]+T[0]*B*.1,b[1]-.17,b[2]+T[1]*B*.1))}for(let S of[0,1]){let b=y(S);s(new ne(.11,.1,.32),"#bdb29a",O(b[0],b[1]-.03,b[2],0,g,0));for(let B of[-1,1])s(new ne(.05,.2,.05),"#cfc5ac",O(b[0]+T[0]*B*.155,b[1]+.05,b[2]+T[1]*B*.155))}}let a=new Ut(Wn(e),new ti({vertexColors:!0,side:_e}));a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,this.S.add(a)}life(){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,31);i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64);let n=new yn(t);this.smoke=[];let s=this.mob?3:5;for(let p of this.o.castles)for(let x=0;x<s;x++)this.smoke.push([p.x/this.U+(x%2?.12:-.1),p.y/this.U/ii-.1,x/s+Math.random()*.1]);let o=new Be(1,1),a=new yi({map:n,transparent:!0,depthWrite:!1,color:"#e9e4d8",opacity:.42});this.sm=new Ni(o,a,this.smoke.length),this.sm.frustumCulled=!1,this.sm.renderOrder=5,this.S.add(this.sm),this.boats=[],this.bm=null;let c=this.T.filter(p=>p.t==="R"),l=p=>this.nb(p).filter(x=>x.t==="R");c.forEach((p,x)=>{x%4===0&&this.boats.length<6&&l(p).length&&l(l(p)[0]).length>1&&this.boats.push({a:p,b:l(p)[0],q:0,p:null,v:.09+Math.random()*.05})}),this.way=l;let h=this.T.filter(p=>p.t==="~"&&this.nb(p).length===6&&this.nb(p).every(x=>x.t==="~"));for(let p=0;p<8&&h.length;p++){let x=h[(p*17+5)%h.length];this.boats.push({s:[x.x,x.z],ph:Math.random()*6,R:.8+Math.random()*.6})}let f=new Xt({transparent:!0,depthWrite:!1,uniforms:{uTime:this.env.uTime},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uTime; varying vec2 vP; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ vec2 p=vP*.16+vec2(uTime*.02,uTime*.008); float a=n(p)*.6+n(p*2.3)*.3+n(p*5.)*.1; gl_FragColor=vec4(.05,.06,.07,smoothstep(.55,.75,a)*.17); }"}),u=new Be(190,170);u.rotateX(-Math.PI/2),u.translate(54,1.6,32);let d=new Ut(u,f);d.renderOrder=6,d.material.depthTest=!1,this.S.add(d),this.flock=new sl(this.S,this.sd,this.env.uTime,()=>this.dirty=!0)}alive(t){let e=t/1e3,i=this.sea==="\uACA8\uC6B8",n=new $e,s=new pi,o=new F,a=new F,c=new jt;n.copy(this.cam.quaternion),this.smoke.forEach(([u,d,p],x)=>{let A=(e*.16+p)%1,m=(.07+A*.26)*(A>.8?(1-A)*5:1);c.compose(o.set(u+A*.32+Math.sin(e+p*9)*.02,.3+A*.75,d),n,a.set(m,m,m)),this.sm.setMatrixAt(x,c)}),this.sm.instanceMatrix.needsUpdate=!0;let l=Math.min(.2,e-(this.lt||e));this.lt=e,this.bm||(this.bm=Hi(this.boats.map(()=>[0,0,0,di(21,.05),0,.62,1,!1]),{map:this.pT,el:Math.asin(ii),uRt:this.uRt,uTime:this.env.uTime,uTint:this.cT}),this.bm.renderOrder=2,this.S.add(this.bm));let h=this.bm.geometry.attributes.iPos,f=this.bm.geometry.attributes.iS;this.boats.forEach((u,d)=>{let p,x,A;if(u.s){let m=e*.045+u.ph;p=u.s[0]+Math.cos(m)*u.R*1.6,x=u.s[1]+Math.sin(m*.7)*u.R*.5,A=-Math.sin(m)}else{if(i){h.setXYZ(d,0,-9,0);return}if(u.q+=l*u.v,u.q>=1){let m=this.way(u.b).filter(w=>w!==u.a),_=u.a;u.a=u.b,u.b=m.length?m[Math.floor(Math.random()*m.length)]:_,u.q=0}p=at(u.a.x,u.b.x,u.q),x=at(u.a.z,u.b.z,u.q),A=u.b.x-u.a.x}Math.abs(A)>.12&&(u.d=A<0?-1:1),h.setXYZ(d,p,-.035+Math.sin(e*1.5+d*2)*.006,x+.06),f.setX(d,u.s?.62:.44),f.setY(d,u.d||1)}),h.needsUpdate=f.needsUpdate=!0;{let[u,d,p,x,A,m]=this.view,_=this.U;if(A){let w=Math.min(A/p,m/x);u+=(p-A/w)/2,d+=(x-m/w)/2,p=A/w,x=m/w,this.flock.step(e,l,[u/_,d/_/ii,(u+p)/_,(d+x)/_/ii])}}}gy(t,e){let[i,n,s,o]=this.gb,a=this.HT,c=this.nx+1,l=Wt((t-i)/(n-i)*this.nx,0,this.nx-1.001),h=Wt((e-s)/(o-s)*this.nz,0,this.nz-1.001),f=l|0,u=h|0,d=l-f,p=h-u,x=(A,m)=>a[m*c+A];return x(f,u)<-8||x(f+1,u)<-8||x(f,u+1)<-8||x(f+1,u+1)<-8?this.sample(t,e).h:at(at(x(f,u),x(f+1,u),d),at(x(f,u+1),x(f+1,u+1),d),p)}works(t,e){let i=this.ch.map(()=>"");t.forEach((s,o)=>{(s.imp||s.b||s.site)&&(i[((o/this.o.W|0)/12|0)*this.cw+(o%this.o.W/12|0)]+=o+(s.imp?s.imp[0]+(s.lv||1):"")+(s.b?"!":"")+(s.site?"s":"")+",")}),this.imp=t,this.ch.forEach((s,o)=>{s.wk!==i[o]&&(s.wk=i[o],s.old=1)});let n=e.map(s=>s.join()).join("|");if(this.bk!==n){this.bk=n,this.fire||(this.fire=el(60,this.uRt,this.env.uTime,.8),this.S.add(this.fire.smoke,this.fire.fire)),this.fire.clear();for(let[s,o]of e){let a=this.T[s];for(let[c,l,h]of[[-.2,-.1,.3],[.22,.06,.24],[.02,.24,.2],[.05,-.3,.26]].slice(0,o))this.fire.add(a.x+c,.14,a.z/ei+l,h,0,1.1)}this.dirty=!0}}worksCh(t){let e=this.imp||[];t.wm&&(t.g.remove(t.wm),t.wm.geometry.dispose());let i=[],n=(g,v,y)=>i.push({g,c:v,m:y}),s=Object.create(Kn.prototype),o=this.sea==="\uACA8\uC6B8",a=this.sea==="\uAC00\uC744",c=this.sea==="\uBD04",l=(g,v)=>this.gy(g,v),h=(g,v,y,T,S,b,B,C=0)=>n(new ne(T,S,b),B,O(g,v,y/ei,0,C)),f=["#6b5b48","#5f4f3f","#75634c"],u=(g,v,y,T,S)=>{let b=l(g,v);h(g,b+.045*y,v,.17*y,.12*y,.13*y,"#c0a97e",T),n(s.roof(.27*y,.23*y,.1*y,f[S%3]).g,o?"#dfe2e0":f[S%3],O(g,b+.1*y,v/ei,0,T)),h(g+Math.sin(T)*.066*y,b+.04*y,v+Math.cos(T)*.066*y*ei,.04*y,.08*y,.01,"#4a3626",T)},d=(g,v,y)=>n(new Wi(.05*y,.11*y,7),o?"#d9d6cc":"#d2ab55",O(g,l(g,v)+.045*y,v/ei));t.vil=[],t.fld=[];let p=[],x=(g,v,y,T)=>p.push([g,v,y,T]),A=g=>!g._&&(e[g.i]||{}).imp==="road"&&!this.o.road.has(g.i);for(let g of t.T)if(A(g)){let v=this.nb(g).filter(S=>A(S)||S.t==="C"||S.t==="b"),y=v.length?v:[{x:g.x+.4,z:g.z,_:1},{x:g.x-.4,z:g.z,_:1}];for(let S of y){let b=A(S)?.5:S.t==="C"?.62:S._?.9:.72,B=[],C=S.x-g.x,R=S.z-g.z,D=Math.hypot(C,R)||1;for(let L=0;L<=9;L++){let U=L/9*b,z=Math.sin(U*Math.PI*2)*.014*(A(S)?g.i<S.i?1:-1:1);B.push([g.x+C*U-R/D*z,g.z+R*U+C/D*z])}x(B,.15,o?"#8b8069":"#7d6140",.01),x(B,.108,o?"#c9c2b0":"#e3c78f",.02);for(let L of[-1,1])x(B.map(([U,z])=>[U-R/D*.034*L,z+C/D*.034*L]),.008,o?"#a59a84":"#b8986a",.028)}let T=l(g.x,g.z);n(new Ke(.115,.115,.004,14),o?"#c9c2b0":"#e3c78f",O(g.x,T+.026,g.z/ei))}let m=o?"#8f8672":"#6b4f30",_=o?["#cfcabb",.012]:c?["#9bd14f",.022]:a?["#e8b52e",.055]:["#5fa83c",.042],w=[[-.17,-.14,.3,.24],[.19,-.17,.3,.22],[-.19,.17,.3,.24],[.17,.14,.32,.24],[0,.42,.36,.15],[-.02,-.42,.34,.14],[.44,0,.14,.26]];for(let g of t.T){let v=e[g.i]||{};if(v.imp==="farm"){let y=v.lv||1,T=[[-.2,.02,8],[.24,-.06,9],[-.16,.4,9],[.28,.36,8]];for(let S=0;S<(y>1?4:2);S++){let[b,B,C]=T[S];t.fld.push([g.x+b,.085,g.z+B,di(c||o?8:C,0),0,.46,1,S%2>0])}y>2&&t.vil.push([g.x+.02,.05,g.z-.16,di(6,.03),0,.6,1,!1])}if(v.imp==="tower"&&t.vil.push([g.x,.05,g.z+.14,di(18,.02),0,.4,1,!1]),v.imp==="mine"&&t.vil.push([g.x,.05,g.z+.3,di(19,.02),0,.72,1,!1]),v.b&&t.vil.push([g.x,.05,g.z+.22,di(20,.02),0,.66,1,!1]),!v.imp&&!v.b&&!v.site&&g.t!=="C"){let y=(Math.imul(g.i+11,2654435761)>>>0)%1e3/1e3,T=g.t==="."||g.t==="s"||g.t===","||g.t==="p",S=this.nb(g).some(C=>C.t==="C"),b=this.nb(g).some(C=>"rRb~".includes(C.t)),B=Re(g.i*7+3);if(T&&!S&&y<(b?.02:.035)&&(this.sample(g.x,g.z).river>.2||!b)){let R=B()<.5?-1:1;t.vil.push([g.x+R*.16,.05,g.z+.16,di(6+(B()<.5?0:1),.03),0,.84+B()*.12,1,B()<.5]);let D=g.x-R*.52,L=g.z+.14+B()*.14,U=this.sample(D,L);U.river>.16&&U.h>0&&t.fld.push([D,.075,L+.1,di(o||B()<.6?8:9,0),0,.52,1,B()<.5])}}}i.length||n(new ne(.001,.001,.001),"#000",O(0,-5,0));let M=Wn(i);{let g=[],v=[],y=[],T=[];for(let[b,B,C,R]of p){let D=new X(C),L=b.map(([U,z],H)=>{let W=b[Math.max(0,H-1)],it=b[Math.min(b.length-1,H+1)],ot=it[0]-W[0],Nt=(it[1]-W[1])/ei,Y=Math.hypot(ot,Nt)||1,ft=-Nt/Y*B,gt=ot/Y*B,Pt=.12/B,ct=Math.max(l(U,z),l(U+ft*Pt,z+gt*Pt*ei),l(U-ft*Pt,z-gt*Pt*ei)),Lt=(me,Qt)=>[me,ct+R,Qt];return[Lt(U+ft,z/ei+gt),Lt(U-ft,z/ei-gt)]});for(let U=0;U<L.length-1;U++){let[z,H]=L[U],[W,it]=L[U+1];for(let ot of[z,W,H,H,W,it])g.push(...ot),v.push(D.r,D.g,D.b),y.push(0,1,0),T.push(0,0)}}let S=(b,B,C)=>{let R=M.attributes[b].array,D=new Float32Array(R.length+B.length);D.set(R),D.set(B,R.length),M.setAttribute(b,new Me(D,C))};S("position",g,3),S("color",v,3),S("normal",y,3),S("uv",T,2)}let E=t.wm=new Ut(M,this.wmat||(this.wmat=new ti({vertexColors:!0,side:_e})));E.castShadow=E.receiveShadow=!0,E.frustumCulled=!1,t.g.add(E)}season(t){this.sea!==t&&(this.sea=t,this.ch.forEach(e=>e.old=1),this.dirty=!0)}slow(){this.low=!0,this.R.setPixelRatio(1),this.sw=0,this.sun.shadow.mapSize.set(512,512),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.dirty=!0}loop(t){if(this.dis)return;requestAnimationFrame(this.loop);let e=t-(this.pt||t);if(this.pt=t,this.t00??(this.t00=t),!this.low&&this.drew&&!document.hidden&&t-this.t00>7e3&&e<900&&(this.lag=(this.lag||0)*.8+Math.min(e,400)*.2,this.lc=(this.lc||0)+1,this.lc>45&&this.lag>70&&this.slow()),this.drew=!1,document.hidden||this.pause&&this.pause())return;let i=this.o.svg.viewBox.baseVal,n=this.host.clientWidth,s=this.host.clientHeight;if(!n||!s||!i||!i.width)return;let o=[i.x,i.y,i.width,i.height,n,s];o.some((a,c)=>a!==this.view[c])&&(this.view=o,this.dirty=!0,this.o.svg&&this.onView&&this.onView()),this.serve(t),!(!this.dirty&&(this.low||t-this.last<(this.mob?90:40)))&&(this.drew=!0,this.last=t,this.dirty=!1,this.draw(t))}draw(t){let[e,i,n,s,o,a]=this.view;(this.sw!==o||this.sh!==a)&&(this.R.setSize(o,a,!1),this.sw=o,this.sh=a),this.env.uTime.value=t/1e3,this.alive(t),this.fogTick(t);let c=Math.min(o/n,a/s),l=this.U,h=(e+n/2)/l,f=(i+s/2)/l/ii,u=o/c/l/2,d=a/c/l/2,p=this.cam;p.left=-u,p.right=u,p.top=d,p.bottom=-d,p.position.set(h,40*ii,f+40*Vd),p.up.set(0,1,0),p.lookAt(h,0,f),p.updateProjectionMatrix();let x=this.sun,A=this.sd,m=this.zq=Math.max(u,d/ii)*1.12+1.2;x.target.position.set(h,0,f),x.position.set(h+A.x*30,A.y*30,f+A.z*30);let _=x.shadow.camera;_.left=-m,_.right=m,_.top=m,_.bottom=-m,_.near=5,_.far=60,_.updateProjectionMatrix(),this.R.render(this.S,p)}};function $v(){let r=ai("art/hq/grass.webp",!0,!0),t=ai("art/hq/dirt.webp",!0,!0),e=new ti({vertexColors:!0,map:t});return e.onBeforeCompile=i=>{i.uniforms.tG={value:r},i.uniforms.tD={value:t},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tD; ${Li}`).replace("#include <map_fragment>","{ vec2 q=vMapUv*1.25; mat2 r=mat2(.8,.6,-.6,.8); vec3 g0=vec3(.1143,.1110,.0288), d0=vec3(.2336,.1481,.0713); vec3 g=texture2D(tG,q).rgb*mix(vec3(1.),texture2D(tG,r*q*.31).rgb/g0,.55), d=texture2D(tD,q*1.1).rgb*mix(vec3(1.),texture2D(tD,r*q*.37).rgb/d0,.5); vec3 vc=vColor.rgb; float gr=smoothstep(-.05,.05,vc.g-vc.r)*smoothstep(.0,.05,vc.g-vc.b); vec2 w=vMapUv/.55; float bare=smoothstep(.56,.70,wv(w*1.15+3.)+.16*(wv(w*6.)-.5)); gr*=1.-bare*.62; float lm=dot(vc,vec3(.3,.6,.1)); vec3 kg=g/g0*mix(vec3(lm)*vec3(.92,.94,.46),vc,.45), kd=d/d0*mix(vec3(lm)*vec3(1.10,.86,.58),vc,.42); vec3 cc=mix(kd,kg,gr); float sn=smoothstep(.20,.42,vc.b); cc=mix(cc,vc*vec3(1.04,1.08,1.20)*(.86+.22*dot(g/g0,vec3(.333))),sn); diffuseColor.rgb=cc*(.80+.30*wv(w*.42+9.)); }").replace("#include <color_fragment>","")},e}window.Map3D=nu;var ds={s:{n:297,i:{walk:[0,24],idle:[24,6],ready:[30,6],run:[36,20],atkA:[56,41],atkB:[97,41],block:[138,9],hit:[147,9],death:[156,15],heave:[171,18],build:[189,20],carry:[209,20],tote:[229,20],raise:[249,20],brace:[269,4],adv:[273,24]}},g:{n:213,i:{walk:[0,24],idle:[24,6],ready:[30,6],run:[36,20],atkA:[56,45],atkB:[101,37],block:[138,9],hit:[147,9],death:[156,15],heave:[171,18],adv:[189,24]}},a:{n:173,i:{walk:[0,24],idle:[24,6],ready:[30,6],run:[36,20],shoot:[56,28],atkA:[84,41],hit:[125,9],death:[134,15],adv:[149,24]}},c:{n:151,i:{walk:[0,24],idle:[24,8],ready:[32,8],run:[40,24],charge:[64,24],atkA:[88,23],hit:[111,21],death:[132,19]}}},Yd={s:.4,g:.46,a:.27,c:.46},Xd={s:.096,g:.104,a:.088,c:.2},tx={atkA:1.06,atkB:1,block:.5,hit:.7},rl=[[0,0],[.34,.25],[.46,.47],[.61,.53],[.74,.63],[1,1]],ex=r=>{if(r<=0)return 0;for(let t=1;t<rl.length;t++)if(r<=rl[t][0]){let[e,i]=rl[t-1],[n,s]=rl[t];return i+(s-i)*(r-e)/(n-e)}return 1},su={r:12,l:-168,d:-64,e:-112,u:86,v:122},ix={r:0,l:0,d:1,u:2,e:1,v:2},nx=57.29578,qd=(r,t)=>{let e=(r-t)%360;return e>180&&(e-=360),e<-180&&(e+=360),e},Zd=(r,t,e)=>r<t?t:r>e?e:r,jd={dSide(r,t,e){let i=this.env.uR.value,n=Math.atan2(t*i.z-e*i.x,t*i.x+e*i.z)*nx,s=r.sd||"r",o=Math.abs(qd(n,su[s]))-9;for(let a in su){let c=Math.abs(qd(n,su[a]));c<o&&(o=c,s=a)}return r.sd=s},dKind(r,t){return t.gen?"g":r.cav?"c":r.s.type==="bow"?"a":"s"},dFr(r,t,e,i){let n=ds[r],s=n.i[t]||n.i.ready,o=s[1],a=Zd(Math.floor(e),0,o-1);return[100+n.n*ix[i]+s[0]+a,i==="e"||i==="v"||i==="l"?2:1]},shock(r,t,e){if(!r||!r.men)return;let i=r.men.filter(o=>o.alive&&o.px!=null),n=o=>(o.px-r.x)*t[0]+(o.pz-r.z)*t[1],s=9;for(let o of i)s=Math.min(s,n(o));for(let o of i){let a=n(o)-s,c=Math.exp(-a*2.1)*(e>.3?1:.72);if(c<.16)continue;let l=(r.cav?1.5:2.3)*c*(.75+Math.random()*.5),h=(Math.random()-.5)*.6*c;o.im={t:this.now+a*430+Math.random()*50,x:t[0]*l-t[1]*h,z:t[1]*l+t[0]*h,ms:(r.cav?900:760)*(.7+.5*c),st:Math.random()<c*1.5}}},slay(r,t,e,i){if(!t.alive)return;t.alive=!1;let n=this.dKind(r,t),s=e||[Math.cos(t.h||0),Math.sin(t.h||0)],o=i||.4,a=t.px??r.x,c=t.pz??r.z,l=this.dSide(t,-s[0],-s[1]);if((this.corp=this.corp||[]).push({lf:t.lf,vr:.05+t.ph*.095,k:n,o:r.s.oid,x:a,z:c,y:t.py??0,vx:s[0]*o*(.6+Math.random()*.8),vz:s[1]*o*(.6+Math.random()*.8),t0:this.now,sd:l,sz:r.size*t.k*(t.gen,1),fly:o>1?.16+Math.random()*.2:0,T:n==="c"?1500:820+Math.random()*180,rot:(Math.random()-.5)*.16,wall:!!(r.r&&r.r.wall)}),this.corp.length>170){let h=this.corp.find(f=>!f.out);h&&(h.out=this.now)}},blastMen(r,t,e){this.bz=[r,t,e,this.now];for(let i in this.units){let n=this.units[i];if(!n.gone)for(let s of n.men){if(!s.alive||s.px==null)continue;let o=s.px-r,a=s.pz-t,c=Math.hypot(o,a);if(c<e+.25){let l=1.6*(1-c/(e+.3));s.vx+=o/(c||1)*l,s.vz+=a/(c||1)*l,s.st="hit",s.s0=this.now,s.sT=700}}}},quota(r,t){let e=0;for(let c of r.men)c.alive&&e++;if(r.kq=e-t,r.kq<=0){r.kq=0,r.kT=this.now;return}let i=r.eng&&t>0,n=i?950:120;if(this.now-(r.kT||0)<n)return;r.kT=this.now;let s=r.men.filter(c=>c.alive).sort((c,l)=>(c.gen?9:0)-(l.gen?9:0)),o,a=this.bz&&this.now-this.bz[3]<500?this.bz:null;for(a&&(o=s.map(c=>[c,Math.hypot((c.px??r.x)-a[0],(c.pz??r.z)-a[1])+(c.gen?9:0)]).sort((c,l)=>c[1]-l[1]));r.kq>0&&s.length;){if(a){let c=o.shift()[0];s.splice(s.indexOf(c),1);let l=c.px-a[0],h=c.pz-a[1],f=Math.hypot(l,h)||1;this.slay(r,c,[l/f,h/f],1.7)}else{let c=0;if(i){let f=9;s.forEach((u,d)=>{let p=u.op?Math.hypot(u.op.m.px-u.px,u.op.m.pz-u.pz)+(u.gen?9:0):5+(u.gen?9:0);p<f&&(f=p,c=d)})}else c=Math.floor(Math.random()*Math.max(1,s.length-(s[s.length-1].gen?1:0)));let l=s.splice(c,1)[0],h=r.hd||[Math.cos(r.fa+3.1416),-Math.sin(r.fa+3.1416)];this.slay(r,l,h,.35)}if(r.kq--,i)break}},duels(r){let t=this._dt??r;this._dt=r;let e=Zd(r-t,0,160)/1e3,i=Math.max(1,Math.ceil(e/.034)),n=[];for(let s in this.units){let o=this.units[s];if(o.gone)continue;let a=o.r||{};{let f=o.face*Math.PI/3-o.fa;if(f=Math.atan2(Math.sin(f),Math.cos(f)),Math.abs(f)>1.9){o.fa+=Math.PI;for(let u of o.men)u.a=-u.a,u.b=-u.b}}o.fr=!(o.lift>.02||a.climb||a.wall||o.tt>0||o.rm);let c=o.men,l=a.act==="work"&&a.ord&&a.ord.w==="pont",h=0;for(let f of c){if(!f.alive)continue;let u=this.manPos(o,f);f.jb=0,l&&this.pontJob(o,f,h++,u,r),f.bx=u[0],f.by=u[1],f.bz=u[2],f.bf=u[3],(f.px==null||!o.fr||f.ov||Math.hypot(f.px-u[0],f.pz-u[2])>1.3)&&(f.vx=f.vz=0,f.px=u[0],f.pz=u[2],f.h==null&&(f.h=-o.fa))}o.us=(o.us||0)*.8+.2*(o.lx==null||!e?0:Math.min(2,Math.hypot(o.x-o.lx,o.z-o.lz)/e)),o.lx=o.x,o.lz=o.z,n.push(o)}for(let s of n){let o=s.r||{};if(s.foes=[],s.eng=!1,!(!s.fr||o.rout||o.hid)){for(let a of n){let c=a.r||{};if(a.s.side===s.s.side||!a.fr||c.hid)continue;Math.hypot(a.x-s.x,a.z-s.z)<(s.cav||a.cav?1.35:1.15)&&(o.act==="fight"&&o.tgt===a.s.id||c.act==="fight"&&c.tgt===s.s.id)&&s.foes.push(a)}if(s.eng=s.foes.length>0,s.eng){let a=null,c=9;for(let u of s.foes){let d=Math.hypot(u.x-s.x,u.z-s.z);d<c&&(c=d,a=u)}let l=(a.x-s.x)/(c||1),h=(a.z-s.z)/(c||1),f=Math.max(0,(s.cav||a.cav?1.36:1.22)-c)*.5;s.wd=Math.min(1,(s.wd||0)+e*1.2);for(let u of s.men)if(u.alive){let d=u.bx-s.x,p=u.bz-s.z,x=-d*h+p*l;u.bx+=-l*f-h*x*.38*s.wd,u.bz+=-h*f+l*x*.38*s.wd}}else s.wd=Math.max(0,(s.wd||0)-e*.8)}}if(e>0)for(let s=0;s<i;s++)this.dStep(n,e/i,r-(i-1-s)*e/i*1e3)},dStep(r,t,e){let i=[];for(let o of r)if(o.fr)for(let a of o.men)a.alive&&!a.ov&&(a.at=0,a.K=this.dKind(o,a),i.push(a),a.U=o);for(let o of i)o.op&&(!o.op.m.alive||!o.U.eng||!o.U.foes.includes(o.op.u)?o.op=null:o.op.m.at++);for(let o of i){let a=o.U,c=o.K,l=Yd[c];if(o.im&&e>=o.im.t&&(o.vx+=o.im.x,o.vz+=o.im.z,o.im.st&&(o.st="hit",o.s0=e,o.sT=o.im.ms),o.im=null),o.cd>0&&(o.cd-=t),a.eng&&(!o.op||e>(o.rt||0))){o.rt=e+350+Math.random()*350;let y=null,T=c==="c"?1.25:1;for(let S of a.foes)for(let b of S.men){if(!b.alive||b.px==null)continue;let B=o.op&&o.op.m===b;if(!B&&b.at>=(S.cav?3:2))continue;let C=Math.hypot(b.px-o.px,b.pz-o.pz)+.13*Math.max(0,b.at-(B?1:0))-(B?.07:0);C<T&&(T=C,y={m:b,u:S})}o.op&&o.op.m.at--,o.op=y,y&&y.m.at++}let h=o.bx,f=o.bz,u=0,d=0,p=Math.max(.62,a.us*1.6+.15),x=a.chg>e;x&&(p=1.7);let A=o.op,m=9;if(A){u=A.m.px-o.px,d=A.m.pz-o.pz,m=Math.hypot(u,d)||.01,u/=m,d/=m;let y=A.m.at>3&&!o.st,T=(l+(A.u.cav?.09:0))*(y?1.55:.93),S=.055*Math.sin(e*.0011+o.ph*3);h=A.m.px-u*T-d*S,f=A.m.pz-d*T+u*S;let b=h-o.bx,B=f-o.bz,C=Math.hypot(b,B),R=a.cav?.6:.44;C>R&&(h=o.bx+b/C*R,f=o.bz+B/C*R),p=x?1.7:c==="c"?.75:.52}let _=A||c==="c"?4.2:3.1+o.d*.8,w=(h-o.px)*_,M=(f-o.pz)*_,E=Math.hypot(w,M);E>p&&(w*=p/E,M*=p/E),E<.1&&!A&&(w=M=0);let g=A?6.2:c==="c"?3:3.6+o.d*1.4;if(o.st){let y=(e-o.s0)/o.sT;if(o.st==="hit")w=M=0,g=4.5;else if(o.st!=="block"){let T=y>.22&&y<.5?.55:0;w=(o.ax||0)*T,M=(o.az||0)*T,g=12}else w*=.1,M*=.1;(o.st==="atkA"||o.st==="atkB")&&!o.dn&&y>.47&&(o.dn=1,this.dHit(o,e)),y>=1&&((o.st==="atkA"||o.st==="atkB")&&(o.cd=.25+Math.random()*(c==="c"?.9:1.15)),o.st=null)}else A&&o.cd<=0&&m<l*1.22+(A.u.cav?.09:0)?(o.st=c==="a"||c==="c"||Math.random()<.55?"atkA":"atkB",o.s0=e,o.sT=tx[o.st]*1e3*(c==="c"?1.15:1)*(.92+Math.random()*.2),o.dn=0,o.ax=u,o.az=d):o.cd==null&&(o.cd=Math.random()*.7);let v=Math.min(1,t*g);o.vx+=(w-o.vx)*v,o.vz+=(M-o.vz)*v}let n=new Map,s=.28;for(let o of i){let a=Math.floor(o.px/s)*997+Math.floor(o.pz/s),c=n.get(a);c?c.push(o):n.set(a,[o])}for(let o of i){let a=Math.floor(o.px/s),c=Math.floor(o.pz/s);for(let l=-1;l<2;l++)for(let h=-1;h<2;h++){let f=n.get((a+l)*997+c+h);if(f)for(let u of f){if(u===o||u.uid<=o.uid)continue;let d=u.U.s.side!==o.U.s.side;if(!d&&u.U===o.U&&!o.U.eng&&!o.st)continue;let p=(Xd[o.K]+Xd[u.K])*(d?1.5:1),x=u.px-o.px,A=u.pz-o.pz,m=Math.hypot(x,A);if(m>=p)continue;let _=(p-m)/(m||.01)*.5*Math.min(1,t*22),w=o.K==="c"&&u.K!=="c"?.3:u.K==="c"&&o.K!=="c"?1.7:1;x*=_,A*=_,o.px-=x*w,o.pz-=A*w,u.px+=x*(2-w),u.pz+=A*(2-w)}}}for(let o of i){let a=o.px+o.vx*t,c=o.pz+o.vz*t;this.openAt&&!this.openAt(a,c)&&(o.U.x<5.7||o.U.x>9.1)?(o.px+=(o.bx-o.px)*Math.min(1,t*6),o.pz+=(o.bz-o.pz)*Math.min(1,t*6),o.vx*=.5,o.vz*=.5):(o.px=a,o.pz=c);let l=o.U,h=Math.hypot(o.vx,o.vz);o.sp=(o.sp||0)*.8+.2*h,o.di=(o.di||0)+h*t*(l.eng&&o.h!=null&&o.vx*Math.cos(o.h)+o.vz*Math.sin(o.h)<-.03?-1:1);let f=-l.fa,u=o.op;if(o.st&&o.ax!=null&&o.st!=="hit"&&u)f=Math.atan2(u.m.pz-o.pz,u.m.px-o.px);else if(u)f=Math.atan2(u.m.pz-o.pz,u.m.px-o.px);else if(l.mode==="shoot"&&l.aim)f=Math.atan2(l.aim[1]-o.pz,l.aim[0]-o.px);else if(o.sp>.1){let d=o.vx/(h||1),p=o.vz/(h||1);if(l.us>.12){let x=Math.cos(l.fa),A=-Math.sin(l.fa);d*x+p*A>.2&&(d+=x*1.3,p+=A*1.3)}f=Math.atan2(p,d)}if(o.st!=="hit"){let d=f-o.h;d=Math.atan2(Math.sin(d),Math.cos(d)),o.h+=d*Math.min(1,t*8)}}},dHit(r,t){let e=r.op;if(!e||!e.m.alive)return;let i=e.m,n=e.u,s=i.px-r.px,o=i.pz-r.pz,a=Math.hypot(s,o)||.01;if(a>Yd[r.K]*1.6+.1)return;s/=a,o/=a;let c=i.px-s*.05,l=i.pz-o*.05;if(n.kq>0&&!(i.gen&&n.men.some(f=>f.alive&&!f.gen))){n.kq--,n.kT=t,this.slay(n,i,[s,o],r.K==="c"?.9:.45),this.onDuel&&this.onDuel("kill",c,l,r.K);return}let h=Math.random();(i.st==="atkA"||i.st==="atkB")&&h<.6||((i.K==="s"||i.K==="g")&&h<.62?(i.st="block",i.s0=t,i.sT=440,i.ax=-s,i.az=-o,i.vx+=s*.24,i.vz+=o*.24,this.onDuel&&this.onDuel("block",c,l,r.K)):(i.K!=="c"||h<.5)&&(i.st="hit",i.s0=t,i.sT=i.K==="c"?980:700,i.vx+=s*(r.K==="c"?1.15:.62),i.vz+=o*(r.K==="c"?1.15:.62),i.cd=Math.max(i.cd||0,.3),this.onDuel&&this.onDuel("hit",c,l,r.K)))},pontJob(r,t,e,i,n){let s=this.pontZ||.866,o=this.pontP||0,a=5.55+Math.max(0,Math.floor(o*10.2)*.2-.12);if(e<6){t.jb=1;let c=e%3,l=e/3|0;i[0]=Math.min(a,7.4)-l*.24,i[2]=s+(c-1)*.17}else if(e<18){t.jb=2;let c=(n*11e-5+(e-6)/12)%1,l=c<.5,h=l?c*2:2-c*2,f=4.35,u=Math.max(5,a-.45);t.cy=l,i[0]=f+(u-f)*h,i[2]=s+(l?-.11:.13)+(i[0]<5.4?l?-.12:.22:0)}i[1]=this.ground0(i[0],i[2]),i[0]>5.7&&o>0&&(i[1]=Math.max(i[1],.06))},dress(r,t,e,i,n,s){let o=this.dKind(r,t),a=r.r||{},c=r.fr&&!t.ov,l=c?t.px:t.bx,h=c?t.pz:t.bz,f=c?this.ground0(l,h):t.by;t.jb&&l>5.62&&(f=Math.max(f,.075)),t.py=f;let u="idle",d,p=e*.001+t.ph,x=S=>ds[o].i[S][1];if(!c){let S=t._x==null?0:Math.hypot(l-t._x,h-t._z),b=Math.max(8,e-(t._t||e-16));S<.3&&(t.di=(t.di||0)+S),t.sp=(t.sp||0)*.85+.15*Math.min(2,S/b*1e3);let B=r.mode==="shoot"&&r.aim?Math.atan2(r.aim[1]-h,r.aim[0]-l):t.sp>.12&&S>1e-4?Math.atan2(h-t._z,l-t._x):-r.fa;r.rm&&(B=0),t.an&&t.hh!=null&&(t.an[0]!=="wait"||t.sp<.12)&&(B=t.hh);let C=B-(t.h??B);C=Math.atan2(Math.sin(C),Math.cos(C)),t.h=(t.h??B)+C*Math.min(1,b*.008)}t._x=l,t._z=h,t._t=e;let A=t.sp||0,m=r.chg>e||a.chT>0||a.ord&&(a.ord.k==="charge"||a.ord.k==="flank"),_=!c&&t.an,w=(_&&_[0]==="tote"||c&&r.tote&&!r.eng&&t.px>4.7)&&o==="s",M=o==="c"?.13:.11,E=A>(t.mv?M*.62:M*1.15);!!t.mv!==E&&(e-(t.mt||-9e9)<(r.eng?420:160)?E=!!t.mv:t.mt=e),t.mv=E;let g=t.rn=o==="c"?A>(t.rn?.46:.56):A>(t.rn?.58:.7),v=!0;if(c&&t.st)u=t.st,d=(e-t.s0)/t.sT,(u==="atkA"||u==="atkB")&&(d=ex(d)),d*=x(u)-1,v=!1;else if(w)u="tote",d=(t.di/.37+t.ph)%1*x(u);else if(_&&_[0]==="raise"&&o==="s")u="raise",d=(t.di/.22+e*25e-5+t.ph)%1*x(u);else if(_&&_[0]==="brace"&&o==="s")u="brace",d=e*.004%x(u);else if(_&&_[1]!=null&&ds[o].i[_[0]])u=_[0],u==="ready"?d=p*6.5%x(u):(d=_[1]*(x(u)-1),v=!1);else if(E)o==="c"?(u=m&&g?"charge":g?"run":"walk",d=((t.di/(u==="walk"?.4:.78)+t.ph)%1+1)%1*x(u)):(u=g||a.rout?"run":(r.eng||e-(r.lE||-9e9)<2500)&&!r.tt?"adv":"walk",d=((t.di/(u==="run"?.64:.37)+t.ph)%1+1)%1*x(u));else if(r.mode==="shoot"&&o==="a"){u="shoot";let S=e-r.fT-t.d*200;d=S<230?8+Math.max(0,(S+120)/118):S<480?11+(S-230)/84:S<820?13:Math.min(7.5,(S-820)/105),d*=x(u)/14,v=!1}else r.rm&&(o==="s"||o==="g")?(u="heave",d=((r.rm.ph||0)+t.d*.06)%1*x(u)):a.act==="work"&&o==="s"&&a.ord&&/pont|open/.test(a.ord.w)&&t.jb===1?(u="build",d=p*.95%1*x(u)):a.act==="work"&&o==="s"&&!r.rm&&a.ord&&a.ord.w==="chain"?(u="atkA",d=(p*.9+t.d)%1*(x(u)-1),v=!1):(u=r.eng||a.ord&&a.ord.k==="hold"||r.rm||e-(r.lE||-9e9)<2500?"ready":"idle",d=p*(u==="ready"?6.5:4.5)*(.9+t.d*.2)%x(u));r.eng&&(r.lE=e),t.jb===2&&t.cy&&u==="walk"&&(u="carry",d=d/x("walk")*x("carry"));let y=this.dSide(t,Math.cos(t.h),Math.sin(t.h)),T=this.dMix(t,o,u,d,y,e,v);i.vr=.05+t.ph*.095,i.add(l,f+(o==="c"?.05:.025),h,T[0],T[1],r.size*t.k,n*(.93+t.k*.07),(t.d-.5)*.05,s,0,T[2],T[3],T[4])},dMix(r,t,e,i,n,s,o){let a=(ds[t].i[e]||ds[t].i.ready)[1];i=Math.max(0,i);let c=Math.floor(i),l=i-c,h;o?(c%=a,h=(c+1)%a):(c>=a-1&&(c=a-1,l=0),h=Math.min(a-1,c+1));let f=this.dFr(t,e,c,n),u=this.dFr(t,e,h,n),d=l<.5?f:u,p=e+n;r.xk!==p&&(r.lf&&(r.xf=r.lf,r.xt=s),r.xk=p),r.lf=d;let x=60,A=(s-(r.xt||-9e9))/x;return r.xf&&A<1&&A>=0?[...r.xf,...d,A*A*(3-2*A)]:(r.xf=null,[...f,u[0],u[1]+(t==="v"||t==="w"?0:10),l])},drawCorp(r){this.corp&&(this.corp=this.corp.filter(t=>{let e=r-t.t0;if(!t.out&&e>t.T+(t.k==="c"?1700:1200)&&(t.out=r),t.out&&r-t.out>900)return!1;if(e<0)return!0;let i=Math.min(1,e/420),n=.42*(1-(1-i)*(1-i))*.5,s=t.x+t.vx*n*1.6,o=t.z+t.vz*n*1.6,a=(t.wall?t.y:Math.max(this.ground0(s,o),t.y>1?t.y:-9))+(t.fly?t.fly*4*i*(1-i):0),c=this.flocks[t.k==="g"?"g"+t.o:t.o+{s:"spear",a:"bow",c:"cav"}[t.k]];if(!c)return!0;let l=ds[t.k].i.death[1],h=this.dMix(t,t.k,"death",e/t.T*(l-1),t.sd,r,!1);return!t.pf&&e>t.T*.8&&(t.pf=1,this.puff&&this.puff(s,o,t.k==="c"?5:2,this.M.dirt,.8)),c.vr=t.vr,c.add(s,a+.02,o,h[0],h[1],t.sz,sx(.95,.72,Math.min(1,e/6e3)),t.rot*Math.min(1,e/t.T),t.out?1-(r-t.out)/900:1,0,h[2],h[3],h[4]),!0}))}},sx=(r,t,e)=>r+(t-r)*e;var ol=[-.215,0,.215],Bn=2.1,ru=7.352,rx=.035,al=-.24,cl=1.75,ox=.251,Rn=Math.PI/2,$d=.6,ax=(r,t)=>window.HIT15&&window.HIT15(r,t),Os=(r,t,e,i=8)=>new Ke(r,t,e,i),cx=(r,t,e)=>r.map((i,n)=>at(i,t[n],e)),tp=r=>({lad3(t){this.lad||(this.lad=1,this.ladZ=t,this.ladX=7,this.lads=ol.map((e,i)=>{let n=new r,s=Re(9+i*7),o=["#a5805a","#b08a63","#9a7450"][i],a=x=>.066-.01*x/Bn;for(let x of[-1,1]){for(let m=0;m<5;m++){let _=Bn*m/5,w=Bn*(m+1)/5,M=(_+w)/2;n.add("wood",Os(.015-.001*(m+1),.015-.001*m,w-_+.004,9),O((s()-.5)*.004,M,x*a(M)),o)}n.add("wood",Os(.004,.013,.05,7),O(0,-.018,x*a(0),Math.PI),"#4b4a48"),n.add("wood",Os(.006,.007,.1,7),O(.042,Bn+.012,x*a(Bn),0,0,-Rn),"#4b4a48"),n.add("wood",Os(.003,.006,.055,7),O(.09,Bn-.012,x*a(Bn),Math.PI),"#4b4a48"),n.add("wood",Os(.0165,.0165,.035,9),O(0,Bn-.012,x*a(Bn)),"#55514b")}let c=17;for(let x=0;x<c;x++){let A=.09+(Bn-.2)*x/(c-1),m=a(A);n.add("wood",Os(.0088,.0088,m*2+.052,7),O(.004,A+(s()-.5)*.006,0,Rn+(s()-.5)*.05),x%3===1?"#8f6b48":"#a37c55");for(let _ of[-1,1])n.add("cloth",Os(.0195,.0195,.02,9),O(0,A,_*m),"#6e5a3c")}let l=new Te,h=new Te;n.build(this.mats,h),l.add(h),this.S.add(l);let f=5.15-i*.1,u=t-.6-i*.185,d=[f,this.ground0(f-1,u)+.03,u,Rn,0],p={g:l,s:h,j:i,P:d,rest:d.slice(),from:d,k:1,mode:"rest"};return this.ladSet(p,d),p}))},ladSet(t,e){t.P=e,t.g.position.set(e[0],e[1],e[2]),t.g.rotation.z=e[3],t.s.rotation.y=e[4]},ladTh(t,e){let i=(t-.45-e*.09)/1.5;if(i<=0)return Rn-.19;if(i<1)return at(Rn-.19,al,nt(0,1.14,i)/nt(0,1.14,1));let n=(i-1)*1.5;return al+.05*Math.exp(-7*n)*Math.abs(Math.sin(13*n))},ladTick(t,e){if(!this.lads)return;let i=this.now,n=Math.min(.1,Math.max(0,(i-(this.ladT||i))/1e3));this.ladT=i;let s=t&&t.tt||0,o=t&&(this.lads[0].mode==="carry"||t.x>4.75&&Math.abs(t.z-this.ladZ)<.42)&&t.x>4.2&&t.x<8.2&&Math.abs(t.z-this.ladZ)<.8,a=e?"up":t&&s>0&&t.tf?"raise":o?"carry":"rest",c=0;for(let l of this.lads){if(l.mode!==a&&!(l.mode==="raise"&&a==="up")){if(a==="rest"){let p=l.mode==="rest"?l.P[0]:Wt(l.P[0],0,7.3);l.rest=[p,Math.max(.03,this.ground0(p-1,l.P[2]))+.035,l.P[2],Rn,0]}l.from=l.P.slice(),l.k=0}l.mode=a,l.k=Math.min(1,l.k+n/(a==="carry"?.85:a==="rest"?.55:.45));let h;if(a==="rest")h=l.rest;else if(a==="carry"){let p=Math.min(1,Math.max(0,(t.x-4.9)/.7));h=[Math.min(7.52,t.x+.84),.405+.006*Math.sin(i*.013+l.j*2),this.ladZ+(l.j-1)*.165*at(1.25,1,p)+.062,Rn-.012,Rn],l.k>.55&&(c=1)}else h=[ru,rx,this.ladZ+ol[l.j],a==="up"?al:this.ladTh(s,l.j),0];let f=nt(0,1,l.k),u=cx(l.from,h,f);a==="carry"&&(u[1]+=.1*Math.sin(Math.PI*f)),this.ladSet(l,u);let d=a==="raise"&&s>1.95+l.j*.09;d&&!l.hit?(l.hit=1,ax("land",.45),this.puff(ru+.5,this.ladZ+ol[l.j],2,"#9b8a6c",.5)):!d&&a!=="up"&&(l.hit=0)}t&&(t.tote=c)},ladMan(t,e,i){let n=t.tt,s=t.tf,o=this.ladZ,a=this.now;t.lst||(t.lst=a||1,t.men.filter(C=>C.alive).forEach((C,R)=>{C.li=R,C.qx=C.px,C.qz=C.pz})),e.li==null&&(e.li=0);let c=e.li%3,l=Math.floor(e.li/3),h=3,f=(s?2.5:.7)+l*$d+e.d*.07,u=o+ol[c],d=ru-.018;e.ov=null,e.an=null,e.hh=0;let p=(C,R,D,L)=>{let U=Math.floor(C),z=C-U,H=L?(U%D+D)%D:Wt(U,0,D-1),W=L?(H+1)%D:Math.min(D-1,H+1);e.ov={v:1,fr:R+H,fb:R+W,w:z,fl:1}};if(n<f){let C=(f-n)/$d,R=.02+.165*Math.min(l+1,C),D=u,L=s?this.ladTh(n,c):al,U=Rn-L,z=null;if(s&&n<2.25)if(l===0)R=.17,z=n<.35?"tote":"brace";else{let it=.46/Math.tan(Wt(U,.05,1.5));l<5&&(R=Math.min(R,Math.max(.2,it)+(l-1)*.15)),R=Math.max(R,.2+l*.13);let ot=1-nt(.45,1.15,U);D+=(l%2?1:-1)*.088*ot*nt(0,.4,n),z=n<.35?"tote":l<5&&n<2.12?"raise":null}let H=d-R,W=nt(0,.75,(a-t.lst)/1e3);return e.qx!=null&&W<1&&(H=at(e.qx,H,W),D=at(e.qz,D,W)),z?e.an=[z]:e.an=[s&&n<2.4||W<1?"stay":"wait"],[H,this.ground0(H,D),D,1]}let x=(n-f)/h,A=1.7;if(x<1){let C=A/(.956*ox),R=x*C+e.ph%1,D=.012*Math.sin(R*12.566),L=.05+A*(x+.1*x*(1-x));return p((R%1+1)%1*24,0,24,1),[d+.245*(L-.05)+.006*D,L+D*.35,u+.006*Math.sin(R*6.283),1]}let m=Math.floor(e.li/3),_=e.li%3,w=7.98+.21*_,M=s?this.wFr(n):o-1.32,E=Math.min(o+.22,M+.12+.125*m)+.04*_,g=n-f-h,v=.55,y=s?Math.max(8.7+l*.18,f+h+v+.35):f+h+v+.35,T=n-y;if(g<v){let C=g/v;return p(C*8,24,8,0),[at(d+.245*A,7.93,nt(0,1,C)),.05+A+(cl-.05-A)*C+.13*Math.sin(C*Math.PI),u,1]}if(T<0){let C=g-v,R=Math.hypot(w-7.93,E-u),D=nt(0,Math.max(.25,R/.62),C),L=s&&this.wf&&this.wf.n>0,U=0;if(D>=1)if(e.hh=-Rn,L&&m<3){let z=a*.00105+e.ph*1.7,H=Math.floor(z),W=z-H,it=((H*7+e.li*13)%10+10)%10;e.an=[it<5?"atkA":it<8?"atkB":"ready",W],U=it<8?nt(.24,.48,W)*(1-nt(.62,.95,W)):0}else e.an=[L?"ready":"wait"];return[at(7.93,w,D),cl,at(u,E,D)-.06*U,1]}if(T<.5)return[at(w,8.84,nt(0,.5,T)),cl,E,1];if(T<1.02){let C=(T-.5)/.52,R=this.ground0(9.28,E);return e.ov={v:1,fr:49,fl:1},[at(8.84,9.28,C),at(cl,R,C*C)+.14*Math.sin(C*Math.PI),E,1]}let S=i(),b=nt(1.02,1.02+Math.max(.5,Math.hypot(S[0]-9.28,S[2]-E)/.75),T);if(b>=1&&n>(s?11.6:16.5))return S;let B=[at(9.28,S[0],b),0,at(E,S[2],b),S[3]];return B[1]=this.ground0(B[0],B[2]),B}});var q=Math.random,In=Math.PI*2,lx=8.36,Rr=7.845,hx=1.75,Bi=3.031,ux=(r,t)=>window.HIT15&&window.HIT15(r,t),ou=null,fx=()=>{if(ou)return ou;let r=256,t=new Uint8Array(r*r*4),e=(o,a)=>{let c=Re(a),l=new Float32Array(o*o);for(let h=0;h<l.length;h++)l[h]=c();return(h,f)=>{h*=o,f*=o;let u=Math.floor(h),d=Math.floor(f),p=h-u,x=f-d;p=p*p*(3-2*p),x=x*x*(3-2*x);let A=(m,_)=>l[_%o*o+m%o];return(A(u,d)*(1-p)+A(u+1,d)*p)*(1-x)+(A(u,d+1)*(1-p)+A(u+1,d+1)*p)*x}},i=[4,8,16,32,64,128].map((o,a)=>e(o,11+a*7)),n=(o,a,c)=>{let l=0,h=0,f=1;for(let u=o;u<Math.min(6,o+4);u++)l+=i[u](a,c)*f,h+=f,f*=.5;return l/h};for(let o=0;o<r;o++)for(let a=0;a<r;a++){let c=a/r,l=o/r,h=(o*r+a)*4,f=0,u=0,d=1;for(let p=1;p<5;p++)f+=(1-Math.abs(2*i[p](c,l)-1))*d,u+=d,d*=.52;t[h]=n(0,c,l)*255,t[h+1]=n(2,c,l)*255,t[h+2]=n(4,c,l)*255,t[h+3]=f/u*255}let s=new Pi(t,r,r,si);return s.wrapS=s.wrapT=gn,s.magFilter=ke,s.minFilter=Yi,s.generateMipmaps=!0,s.needsUpdate=!0,ou=s},Yn=class{constructor(t,e,i,n,s,o){this.cap=i,this.i=0,this.at=e;let a=this.g=new Ai;a.index=t.index;for(let l in t.attributes)a.setAttribute(l,t.attributes[l]);this.A=e.map(l=>{let h=new Ge(new Float32Array(i*4),4);return h.setUsage(cn),a.setAttribute(l,h),h});for(let l=0;l<i;l++)this.A[0].array[l*4+3]=-1e4;a.instanceCount=i;let c=this.m=new Ut(a,n);c.frustumCulled=!1,c.renderOrder=o,c.visible=!1,s.add(c),this.end=0}put(t,...e){let i=this.i;this.i=(i+1)%this.cap,e.forEach((n,s)=>{this.A[s].array.set(n,i*4)}),this.d=1,this.end=Math.max(this.end,t)}tick(t){if(this.d){for(let e of this.A)e.needsUpdate=!0;this.d=0}this.m.visible=t<this.end}},ln="uniform float uT; uniform sampler2D uN; uniform vec3 uL; ",dx=ln+`attribute vec4 iP; attribute vec4 iV; attribute vec4 iS; attribute vec4 iC; attribute vec4 iK; varying vec2 q; varying float ag; varying vec4 C; varying vec4 K; varying vec3 Lv; varying float gy;
void main(){ float s=uT-iP.w; ag=s/iS.z; if(ag<0.||ag>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; } q=position.xy*2.; C=iC; K=vec4(iK.x,iS.w,iK.z,0.); float dr=max(iV.w,.01); vec3 p=iP.xyz+iV.xyz*(1.-exp(-dr*s))/dr; p.y+=iK.y*s*(1.-.25*ag); float sz=mix(iS.x,iS.y,1.-exp(-2.6*ag)); p.y=max(p.y,iK.w+sz*.20);
 vec4 mv=viewMatrix*vec4(p,1.); if(iK.x<.01) sz=max(iS.y,iS.x)*1.55; mv.xy+=position.xy*sz*2.; gy=(p.y+position.y*sz*1.7-iK.w)/sz; Lv=normalize((viewMatrix*vec4(uL,0.)).xyz); gl_Position=projectionMatrix*mv; vec4 z=projectionMatrix*vec4(mv.xy,mv.z+min(1.0,sz*.75),1.); gl_Position.z=z.z/z.w*gl_Position.w; }`,px=ln+`uniform sampler2D uPf; varying vec2 q; varying float ag; varying vec4 C; varying vec4 K; varying vec3 Lv; varying float gy;
void main(){ if(K.x<.01){ float ro=(K.y-.5)*.8, f=clamp(32.*pow(ag,.72)-.6,0.,30.99), a0=floor(f); vec2 e=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*q*.5+vec2(.5,.62); if(e.x<0.||e.y<0.||e.x>1.||e.y>1.) discard; e.y=1.-e.y; float va=K.y*7.>3.5?4.:0.; vec2 m=e*.98+.01; vec4 a=texture2D(uPf,vec2((mod(a0,8.)+m.x)/8.,1.-(floor(a0/8.)+va+m.y)/8.),-.5), b=texture2D(uPf,vec2((mod(a0+1.,8.)+m.x)/8.,1.-(floor((a0+1.)/8.)+va+m.y)/8.),-.5); a.rgb*=a.a; b.rgb*=b.a; vec4 c=mix(a,b,f-a0); if(c.a<.004) discard; vec3 k=c.rgb/c.a; k*=k; vec4 n=texture2D(uN,q*.9+K.y*5.); float al=c.a*smoothstep(-.05,.35+.3*ag*K.z,c.a+(n.b-.5)*.8*ag)*(1.-smoothstep(.45,1.,ag))*smoothstep(-.05,.25,gy)*min(1.,C.a*1.15); if(al<.004) discard; gl_FragColor=vec4(C.rgb*k*1.42*(.86+.28*n.b)*al,al);
 #include <colorspace_fragment>
 return; } float r=length(q); if(r>1.) discard; vec2 o=vec2(fract(K.y*7.31),fract(K.y*3.17)); vec2 u=q*.17+o; float ro=(K.y-.5)*1.1*ag; u=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*(u-o)*(1.-.22*ag)+o+vec2(0.,-.05*ag); vec4 a=texture2D(uN,u), b=texture2D(uN,u*2.3+a.rg*.10+vec2(.3,-.06*ag)); float bl=a.a*.62+b.a*.38, er=ag*ag*K.z;
 float d=(1.-r*r)*1.02+(bl-.60)*1.55-er*1.12-.05; vec4 fg=texture2D(uN,u*7.+a.rg*.2); d+=(fg.b-.5)*.34*(1.-K.x*.6); float al=(smoothstep(.0,.62,d)*.80+smoothstep(.55,1.15,d)*.20)*C.a*smoothstep(0.,.05,ag)*(1.-smoothstep(.62,1.,ag))*smoothstep(-.02,.34,gy); if(al<.006) discard;
 float e=.012; vec2 gr=vec2(texture2D(uN,u+vec2(e,0.)).a-a.a,texture2D(uN,u+vec2(0.,e)).a-a.a); vec3 N=normalize(vec3(q*.95-gr*5.2,sqrt(max(.05,1.-r*r))*.95)); float li=clamp(dot(N,Lv)*.62+.38,0.,1.); li*=mix(.66,1.14,bl)*mix(.86,1.12,fg.b); li*=mix(.62,1.,smoothstep(-.9,.5,q.y+.3*a.g)); vec3 c=C.rgb*(vec3(.30,.32,.35)+vec3(1.02,.95,.83)*li*1.18);
 float h=K.x*(1.-smoothstep(.06,.58,ag)); vec3 em=vec3(0.); if(h>.01){ float t=clamp(h*(1.35-r*.75)+(bl-.62)*1.7,0.,1.3); vec3 fc=mix(vec3(.34,.022,.0),vec3(.95,.17,.012),smoothstep(.16,.55,t)); fc=mix(fc,vec3(1.45,.58,.075),smoothstep(.55,1.05,t)); fc*=.70+.55*fg.b; float k=smoothstep(.10,.34,t); em=fc*k; c*=1.-k*.92; }
 gl_FragColor=vec4((c+em)*al,al); 
 #include <colorspace_fragment>
}`,au=ln+`attribute vec4 iP; attribute vec4 iV; attribute vec4 iR; attribute vec4 iC; attribute vec4 iL; varying vec3 n; varying vec3 c; varying vec3 lp; varying float up;
mat3 rm(vec3 a,float t){ float s=sin(t),k=cos(t),o=1.-k; return mat3(o*a.x*a.x+k,o*a.x*a.y+a.z*s,o*a.z*a.x-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+k,o*a.y*a.z+a.x*s,o*a.z*a.x+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+k); }
void main(){ float s=uT-iP.w; if(s<0.||s>iL.y){ gl_Position=vec4(2.,2.,2.,1.); return; } float tl=iL.x,a=min(s,tl); vec3 p=iP.xyz+iV.xyz*a; p.y-=.5*iL.z*a*a; float b=clamp((s-tl)/.30,0.,1.); p.xz+=iV.xz*.11*(1.-(1.-b)*(1.-b)); p.y+=iL.w*4.*b*(1.-b); float sp=a+min(max(s-tl,0.),.30)*.55; mat3 M=rm(normalize(iR.xyz),iR.w*sp+iR.x*6.); float sc=iV.w*(1.-smoothstep(iL.y-.7,iL.y,s)); vec3 v=M*(position*vec3(1.,1.,1.))*sc; n=M*normal; lp=position*(sc>.03?1.:.6)+iR.xyz*3.; c=iC.rgb; up=iC.a; gl_Position=projectionMatrix*viewMatrix*vec4(p+v,1.); }`,cu=ln+`varying vec3 n; varying vec3 c; varying vec3 lp; varying float up; void main(){ vec4 g=texture2D(uN,lp.xy*.20+lp.z*.13), g2=texture2D(uN,lp.yz*.55+lp.x*.21); vec3 N=normalize(n+(vec3(g.g,g2.g,g.b)-.5)*1.5); float ao=.62+.75*(g.r*.5+g2.b*.5); float l=max(dot(N,uL),0.); vec3 k=c*ao*(vec3(.24,.27,.31)*(.7+.3*N.y)+vec3(1.32,1.18,.96)*l); gl_FragColor=vec4(k,1.);
 #include <colorspace_fragment>
}`,Ax=ln+`attribute vec4 iP; attribute vec4 iV; attribute vec4 iC; varying vec3 c; varying vec2 q; varying float ag; vec3 at(float s){ vec3 p=iP.xyz+iV.xyz*(1.-exp(-1.4*s))/1.4; p.y-=.5*iC.w*s*s; return p; }
void main(){ float s=uT-iP.w; ag=s/iV.w; if(ag<0.||ag>1.){ gl_Position=vec4(2.,2.,2.,1.); return; } vec4 A=projectionMatrix*viewMatrix*vec4(at(s),1.), B=projectionMatrix*viewMatrix*vec4(at(max(0.,s-.045)),1.); vec2 d=A.xy/A.w-B.xy/B.w; float l=length(d); d=l>1e-5?d/l:vec2(0.,1.); vec2 nn=vec2(-d.y,d.x); q=position.xy*2.; vec4 P=mix(B,A,position.y+.5); P.xy+=(nn*position.x*.0036+d*position.y*.003)*vec2(1.,1.6)*P.w*(1.-.6*ag); gl_Position=P; c=iC.rgb; }`,mx=`varying vec3 c; varying vec2 q; varying float ag; void main(){ float a=(1.-smoothstep(.2,1.,abs(q.x)))*smoothstep(-1.,.6,q.y)*(1.-ag*ag); gl_FragColor=vec4(c*a*(1.5-.8*ag),a*.35);
 #include <colorspace_fragment>
}`,gx=ln+"attribute vec3 id; uniform vec4 uP; uniform vec4 uQ; varying vec2 q; varying float a; varying vec3 W; varying float sd; void main(){ float s=uT-uP.w; a=s/uQ.z; float t=uv.y,x=uv.x*2.-1.; sd=id.y; float dl=id.z; float T=max(0.,s-dl); float an=id.x; vec4 g=texture2D(uN,vec2(id.y+x*.09,t*.22-T*.25)); float H=uQ.y*(.55+.75*fract(id.y*7.7)), vy=H*3.4, k=1.-exp(-5.2*T); float reach=t*k; float R0=uQ.x*(.34+.50*T); float rr=R0+uQ.x*reach*(.42+.55*fract(id.y*3.3))+T*T*.35*t; float y=H*reach*(1.2-.35*t)-1.55*T*T*(.35+t)*uQ.y; float w=uQ.x*(.20+.34*t)*(1.-.35*t)*(.8+.5*g.g); vec2 d=vec2(cos(an),sin(an)), sdv=vec2(-d.y,d.x); vec3 p=uP.xyz+vec3(d.x*rr+sdv.x*x*w,max(-.05,y+(g.r-.5)*.16*uQ.y*t*(1.-x*x)),d.y*rr+sdv.y*x*w); q=vec2(x,t); W=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",vx=ln+`uniform vec3 uC; uniform float uW; varying vec2 q; varying float a; varying vec3 W; varying float sd; void main(){ if(a>=1.) discard; vec4 g=texture2D(uN,vec2(q.x*.16+sd*3.1,q.y*.30-a*.42)), f=texture2D(uN,vec2(q.x*.42+sd,q.y*.75-a*1.1)); float d=g.a*.60+f.b*.36+f.g*.25-.22*q.x*q.x-.34*q.y*q.y-.66*a*a-.24; float al=smoothstep(.0,.10,d)*(1.-smoothstep(.7,1.,a)); if(al<.02) discard; vec3 N=normalize(cross(dFdx(W),dFdy(W))); if(N.y<0.) N=-N; N=normalize(N+vec3(f.g-.5,.2,g.g-.5)*1.5); float l=max(dot(N,uL),0.); vec3 c=uC*(.34+1.0*l)*(.55+.75*f.b); if(uW>.5) c+=vec3(.55,.62,.62)*pow(f.a,5.)*1.3; gl_FragColor=vec4(c*al,al);
 #include <colorspace_fragment>
}`,xx="varying vec2 e; varying vec3 W; attribute vec2 loc; attribute float ok; varying float o; void main(){ e=loc; o=ok; W=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",wx=ln+`uniform vec4 uQ; uniform vec3 uC; uniform float uM; uniform float uW; varying vec2 e; varying vec3 W; varying float o; 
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
}`,ep={earth:{g:[7,7],n:48,h:1.92,as:1,up:1.02,T:2.6,ex:1.55,z:[1.28,.78,.3]},wall:{g:[7,7],n:48,h:1.62,as:352/320,up:2.05,T:2.5,ex:1.5,z:[-.55,.78,.5]},fire:{g:[10,8],n:80,h:1.36,as:600/384,up:.86,T:4.7,ex:1.12,z:[1.28,.7,.25]}},Go={},ip=r=>{if(Go[r])return Go[r];let t=new sn().load("art/hq/fx_"+r+".webp");return t.colorSpace=Ci,t.anisotropy=4,t.minFilter=Yi,Go[r]=t},Mx=ln+`attribute vec4 iP; attribute vec4 iS; attribute vec4 iC; uniform vec4 uG; uniform vec4 uD; uniform vec4 uZ; varying vec2 u0,u1; varying float wt,ag,sd; varying vec4 C; varying vec2 q;
void main(){ float s=(uT-iP.w)/iS.y; ag=s/uD.z; if(s<0.||ag>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; } float f=clamp(uG.z*pow(ag,1./uD.w)-.6,0.,uG.z-1.001), a=floor(f); wt=f-a; vec2 e=vec2(position.x+.5,.5-position.y); q=e; vec2 m=e*.992+.004; u0=(vec2(mod(a,uG.x),floor(a/uG.x))+m)/uG.xy; float b=a+1.; u1=(vec2(mod(b,uG.x),floor(b/uG.x))+m)/uG.xy; u0.y=1.-u0.y; u1.y=1.-u1.y; C=iC; sd=iS.z; float x=position.x*2.*uD.x, y=(position.y+.5)*2.*uD.x*uG.w-uD.y; vec4 mv=viewMatrix*vec4(iP.xyz,1.); mv.xy+=vec2(x,y)*iS.x; gl_Position=projectionMatrix*mv; float b2=(y<0.?-y*uZ.x:y*uZ.y)+uZ.z; vec4 z=projectionMatrix*vec4(mv.xy,mv.z+b2*iS.x,1.); gl_Position.z=z.z/z.w*gl_Position.w; }`,yx=ln+`uniform sampler2D map; uniform float uE; varying vec2 u0,u1; varying float wt,ag,sd; varying vec4 C; varying vec2 q; void main(){ vec4 a=texture2D(map,u0,-.5), b=texture2D(map,u1,-.5); a.rgb*=a.a; b.rgb*=b.a; vec4 c=mix(a,b,wt); if(c.a<.004) discard; vec3 k=c.rgb/c.a; k*=k; vec4 n=texture2D(uN,q*2.1+sd+vec2(0.,-ag*.12)), n2=texture2D(uN,q*5.3-sd); float g=(n.b*.6+n2.g*.4-.5);
 float al=c.a; al*=smoothstep(-.02,uE>.5?.16:.30+.25*ag,al+g*.55*(.3+ag)*(uE>.5?.35:1.)); al*=1.-smoothstep(uE>.5?.90:.55,1.,ag); k*=1.+g*.55; if(uE>.5){ float h=smoothstep(.30,.80,(k.r-k.b)/(k.r+.002))*smoothstep(.05,.45,k.r); k*=.82+.34*h; k.g*=1.-.16*h; } else k*=C.rgb; al*=C.a; gl_FragColor=vec4(k*al,al);
 #include <colorspace_fragment>
}`,_x="uniform vec3 uP; uniform float uR; varying vec2 q; void main(){ q=position.xy*2.; vec4 mv=viewMatrix*vec4(uP,1.); mv.xy+=position.xy*2.*uR; gl_Position=projectionMatrix*mv; }",Sx="uniform vec3 uK; varying vec2 q; void main(){ float r=length(q); if(r>1.) discard; float a=pow(1.-r,1.7); gl_FragColor=vec4(uK*a,1.); }",Ex=ln+"attribute vec4 iP; attribute vec4 iV; attribute vec4 iL; attribute vec4 iK; uniform vec3 uS; varying vec2 q; varying float al; void main(){ float s=uT-iP.w; if(s<0.||s>iL.y){ gl_Position=vec4(2.,2.,2.,1.); return; } float a=min(s,iL.x); vec3 p=iP.xyz+iV.xyz*a; p.y-=.5*iL.z*a*a; float b=clamp((s-iL.x)/.30,0.,1.); p.xz+=iV.xz*.11*(1.-(1.-b)*(1.-b)); float hh=max(0.,p.y-iK.x); q=position.xz*2.; float r=iV.w*(1.35+hh*.35); al=(.62/(1.+hh*1.3))*(1.-smoothstep(iL.y-.7,iL.y,s)); vec3 w=vec3(p.x+uS.x*hh*.8,iK.x+.022,p.z+uS.z*hh*.8)+vec3(position.x*2.*r*1.35+iV.w*.5,0.,position.z*2.*r); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",bx="varying vec2 q; varying float al; void main(){ float d=1.-dot(q,q); if(d<0.) discard; gl_FragColor=vec4(0.,0.,0.,al*smoothstep(0.,.7,d)); }",Qo=r=>new Xt({transparent:!0,depthWrite:!1,blending:Sn,blendEquation:Vn,blendSrc:hs,blendDst:En,side:_e,...r}),Tx=()=>{let r=new zn(1,1).toNonIndexed(),t=r.attributes.position,e=(i,n,s)=>{let o=Math.sin(i*12.9+n*78.2+s*37.7)*43758.5;return o-Math.floor(o)};for(let i=0;i<t.count;i++){let n=t.getX(i),s=t.getY(i),o=t.getZ(i),a=.66+.5*e(Math.round(n*50)/50,Math.round(s*50)/50,Math.round(o*50)/50);t.setXYZ(i,n*a,s*a*.78,o*a*.9)}return r.computeVertexNormals(),r},zi=(r,t=1)=>{let e=new X(r);return[e.r*t,e.g*t,e.b*t]},np={vfx(){if(this.V)return this.V;let r=this.env.uSh.value,t={uT:{value:0},uN:{value:fx()},uL:{value:new F(-r.x,.95,-r.z).normalize()}},e=this.S,i=new Be(1,1),n=c=>({...t,...c});t.uPf={value:ip("puff")};let s=c=>{let l=ep[c];return new Yn(i,["iP","iS","iC"],c==="fire"?6:14,Qo({uniforms:n({map:{value:ip(c)},uE:{value:c==="fire"?1:0},uG:{value:new ce(l.g[0],l.g[1],l.n,l.as)},uD:{value:new ce(l.h,l.up,l.T,l.ex)},uZ:{value:new ce(...l.z,0)}}),vertexShader:Mx,fragmentShader:yx}),e,c==="fire"?6.3:6.1)},o=new Be(1,1);o.rotateX(-Math.PI/2);let a=new ne(1.5,1.1,1.2,2,2,2);{let c=a.attributes.position;for(let l=0;l<c.count;l++){let h=c.getX(l),f=c.getY(l),u=c.getZ(l),d=Math.sin(h*9.1+f*17.3+u*5.7);c.setXYZ(l,h*(1+.1*d),f*(1+.12*Math.sin(d*9)),u*(1-.1*d))}a.computeVertexNormals()}this.V={U:t,u:n,t0:this.now,L:[],E:s("earth"),W:s("wall"),F:s("fire"),Q:new Yn(a,["iP","iV","iR","iC","iL"],60,new Xt({uniforms:n(),vertexShader:au,fragmentShader:cu}),e,2),H:new Yn(o,["iP","iV","iL","iK"],420,new Xt({transparent:!0,depthWrite:!1,uniforms:n({uS:{value:new F(1.05,0,.16)}}),vertexShader:Ex,fragmentShader:bx,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}),e,1.2),P:new Yn(i,["iP","iV","iS","iC","iK"],700,Qo({uniforms:n(),vertexShader:dx,fragmentShader:px}),e,6.2),D:new Yn(Tx(),["iP","iV","iR","iC","iL"],420,new Xt({uniforms:n(),vertexShader:au,fragmentShader:cu}),e,2),B:new Yn(new ne(.16,2,.16),["iP","iV","iR","iC","iL"],160,new Xt({uniforms:n(),vertexShader:au,fragmentShader:cu}),e,2),S:new Yn(i,["iP","iV","iC"],260,Qo({uniforms:n(),vertexShader:Ax,fragmentShader:mx}),e,6.4)};for(let c of"PDBSEWFQH")e.remove(this.V[c].m),e.add(this.V[c].m);return this.V},vWarm(){if(this.V&&this.V.keep)return;let r=this.vfx();this.vL=new _n("#ff8a3a",0,5,1.5),this.vL.position.set(7.15,1,Bi),this.S.add(this.vL),this.crDig({x:-60,z:-60,r:.02,d:0,s:1});let t=r.L.length;this.vJet(-60,0,-60,.1,.1,1,[0,0,0]),this.vMark(-60,-60,.1,0,{T:1}),r.keep=r.L.splice(t);for(let e of r.keep)e.m.position.y=-50;for(let e of"PDBSEWFQH")r[e].end=.4;for(let e of["earth","wall","fire","puff"])this.R.initTexture&&Go[e].image&&this.R.initTexture(Go[e]);this.R.compile(this.S,this.cam)},vt(r){return(this.now-this.vfx().t0+(r||0))/1e3},vTick(){let r=this.V;if(!r)return;let t=r.U.uT.value=(this.now-r.t0)/1e3;for(let e of"PDBSEWFQH")r[e].tick(t);r.L=r.L.filter(e=>t<e.end?!0:(this.S.remove(e.m),e.m.geometry.dispose(),e.m.material.dispose(),!1))},vPuff(r,t,e,i){let n=this.vfx(),s=this.vt(i.t||0),o=i.T||1.4;n.P.put(s+o,[r,t,e,s],[...i.v||[0,0,0],i.dr??2.6],[i.s0||.1,i.s1||.4,o,q()],[...i.c,i.a??.8],[i.heat||0,i.up??.12,i.er??.9,i.gy??(this.ground0(r,e)||0)])},vBit(r,t,e,i,n,s,o,a={}){let c=this.vfx(),l=a.g||6.6,h=this.vt(a.t||0),f=.8,u=0;for(let p=0;p<3;p++){let x=t+n[0]*f,A=i+n[2]*f;u=this.wetAt(x,A)>.4&&this.deck(x,A)==null?-.35:this.ground0(x,A),a.wall&&x<lx&&u>1&&(u=0),u+=s*.45;let m=n[1]*n[1]+2*l*(e-u);f=m>0?(n[1]+Math.sqrt(m))/l:.05}let d=f+(a.T||2.2+q()*1.6);return s>.018&&u>-.2&&c.H.put(h+d,[t,e,i,h],[...n,s*(r==="B"?.7:1.1)],[f,d,l,0],[u-s*.45,0,0,0]),c[r].put(h+d,[t,e,i,h],[...n,s],[q()-.5,q()-.5,q()-.5,(q()-.5)*(a.sp||26)],[...o,1],[f,d,l,u<-.2?0:.05+q()*.06]),f},vFlip(r,t,e,i,n,s,o=1,a=1,c=0){let l=this.vfx(),h=this.vt(c);l[{earth:"E",wall:"W",fire:"F"}[r]].put(h+ep[r].T*a,[t,e,i,h],[n,a,q(),0],[...s,o])},vGlow(r,t,e,i,n,s,o=[1,.4,.09]){let a=new Xt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Sn,blendSrc:hc,blendDst:hs,uniforms:{uP:{value:new F(r,t,e)},uR:{value:i},uK:{value:new F}},vertexShader:_x,fragmentShader:Sx}),c=new Ut(new Be(1,1),a),l=this.now;this.vMesh(c,n/1e3+.3,5.5),this.tweens.push(h=>{let f=Math.max(0,Math.min(1,(h-l)/n)),u=s(f)*(1+.13*Math.sin(h*.031)+.1*Math.sin(h*.077+1));return a.uniforms.uK.value.set(o[0]*u,o[1]*u,o[2]*u),f<1})},vSpark(r,t,e,i,n,s=.5,o=4,a=0){let c=this.vt(a);this.vfx().S.put(c+s,[r,t,e,c],[...i,s],[...n,o])},vMesh(r,t,e){return r.frustumCulled=!1,r.renderOrder=e,this.S.add(r),t&&this.vfx().L.push({m:r,end:this.vt()+t}),r},vJet(r,t,e,i,n,s,o,a={}){let c=this.vfx(),l=a.n||13,h=7,f=14,u=[],d=[],p=[];for(let A=0;A<l;A++){let m=(A+q()*.8)/l*In,_=q(),w=q()*.05,M=u.length/2;if(!(a.half!=null&&Math.cos(m-a.half)<-.1)){for(let E=0;E<=f;E++)for(let g=0;g<=h;g++)if(u.push(g/h,E/f),d.push(m,_,w),g<h&&E<f){let v=M+E*(h+1)+g;p.push(v,v+1,v+h+1,v+1,v+h+2,v+h+1)}}}let x=new ue;x.setAttribute("position",new It(new Float32Array(u.length/2*3),3)),x.setAttribute("uv",new It(u,2)),x.setAttribute("id",new It(d,3)),x.setIndex(p),this.vMesh(new Ut(x,Qo({uniforms:c.u({uP:{value:new ce(r,t,e,this.vt())},uQ:{value:new ce(i,n,s,0)},uC:{value:new X(...o)},uW:{value:a.water?1:0}}),vertexShader:gx,fragmentShader:vx})),s,5.8)},vMark(r,t,e,i,n={}){let s=this.vfx(),o=n.wall?2:44,a=[],c=[],l=[],h=[],f=n.wall?n.y:this.ground0(r,t);for(let p=0;p<=o;p++)for(let x=0;x<=o;x++){let A=(x/o*2-1)*e,m=(p/o*2-1)*e;if(n.wall)a.push(Rr-.012,n.y+m,t+A),c.push(A,m),l.push(1);else{let _=r+A,w=t+m,M=this.ground0(_,w),E=this.deck(_,w)!=null;a.push(_,M+.017,w),c.push(A,m),l.push(Math.abs(M-f)>.34||!E&&this.wetAt(_,w)>.35||n.deck&&!E?0:1)}if(x<o&&p<o){let _=p*(o+1)+x;h.push(_,_+1,_+o+1,_+1,_+o+2,_+o+1)}}let u=new ue;u.setAttribute("position",new It(a,3)),u.setAttribute("loc",new It(c,2)),u.setAttribute("ok",new It(l,1)),u.setIndex(h);let d=Qo({uniforms:s.u({uQ:{value:new ce(i===1?e*.8:e,i&&n.fire||0,q()*10,this.vt(n.t||0))},uC:{value:new X(...n.c||[.045,.03,.018])},uM:{value:i},uW:{value:n.wall?1:0}}),vertexShader:xx,fragmentShader:wx});return d.polygonOffset=!0,d.polygonOffsetFactor=-4,d.polygonOffsetUnits=-4,this.vMesh(new Ut(u,d),n.T||0,n.wall?2.4:.75)},dirtC(r=1){let t=new X(this.M.dirt),e=(t.r+t.g+t.b)/3;return[at(t.r,e*1.1,.42)*r*.92,at(t.g,e,.42)*r*.92,at(t.b,e*.86,.42)*r*.92]},vEarth(r,t,e,i){let n=i?1:.76,s=this.dirtC(.92),o=this.dirtC(.42);(this.mkP||(this.mkP=[])).some(c=>Math.hypot(c[0]-r,c[1]-e)<.3)||(this.mkP.push([r,e]),this.vMark(r,e,1.15*n,0,{c:this.dirtC(.16)}));let a=this.dirtC(1.65);this.vFlip("earth",r,t+.02,e,.9*n,a,.96,.86),this.vFlip("earth",r+.05,t+.02,e-.04,.5*n,this.dirtC(1.02),.95,.62,30),this.vGlow(r,t+.15,e,.75*n,190,c=>1.5*(1-c));for(let c=0;c<34;c++){let l=q()*In,h=1.2+q()*2.6;this.vSpark(r,t+.08,e,[Math.cos(l)*h,.6+q()*2.4,Math.sin(l)*h],[1.5,.72,.2],.16+q()*.28,6)}for(let c=0;c<14;c++){let l=(c+q())/14*In,h=(2.6+q()*1.2)*n;this.vPuff(r+Math.cos(l)*.3,t+.04,e+Math.sin(l)*.3,{t:120,v:[Math.cos(l)*h,.06,Math.sin(l)*h],dr:2.9,s0:.1,s1:(.24+q()*.12)*n,T:1.6+q()*.9,c:this.dirtC(.95+q()*.25),a:.5,up:.04,er:1.2})}for(let c=0;c<(i?110:64);c++){let l=q()*In,h=(.5+q()*2.1)*n,f=(1.7+q()*3)*n,u=.007+Math.pow(q(),3.2)*.062*n,d=[Math.cos(l)*h,f,Math.sin(l)*h],p=this.vBit("D",r+Math.cos(l)*.1,t+.08,e+Math.sin(l)*.1,d,u,c%4?this.dirtC(.36+q()*.25):zi("#7d786c",.6));if(u>.045)for(let x=1;x<6;x++){let A=x*.075;A<p&&this.vPuff(r+d[0]*A,t+.08+d[1]*A-3.3*A*A,e+d[2]*A,{t:A*1e3,s0:u*.8,s1:u*2.6,T:.55,c:s,a:.42,up:0,er:1})}}},vWall(r,t,e){let i=e?1:.76,n=Rr-.03,s=zi("#8f8774",.8),o=zi("#b5ac98",.8);if(r=Math.min(r,hx+.1),!this.wallDown){let a=Wt(r+(q()-.5)*.36,.75,1.35),c=t+(q()-.5)*.44;this.vMark(0,c,.8*i,2,{wall:1,y:a,c:[.05,.042,.034]});let l=this.S.children[this.S.children.length-1];(this.wMk=this.wMk||[]).push(l),this.wMk.length>8&&this.S.remove(this.wMk.shift())}this.vFlip("wall",n,r,t,1.05*i,s.map(a=>a*1.18),.94,.9),this.vFlip("wall",n-.02,r-.05,t+.12,.55*i,o,.85,.66,40),this.vGlow(n-.1,r,t,.8*i,170,a=>1.6*(1-a));for(let a=0;a<54;a++){let c=q()*In,l=1.4+q()*3.8;this.vSpark(n-.06,r,t,[-.8-q()*3.4,Math.sin(c)*l*.8+.6,Math.cos(c)*l*.8],[1.6,.85+q()*.35,.28],.22+q()*.42,5)}for(let a=0;a<14;a++)this.vPuff(n-.08-q()*.12,r-.15-q()*.3,t+(q()-.5)*.8*i,{gy:-.1,t:300+q()*900,v:[-.12-q()*.2,-.3-q()*.5,(q()-.5)*.25],dr:.5,s0:.07,s1:.2+q()*.12,T:1.3+q()*.7,c:o,a:.42,up:-.28,er:1.1});for(let a=0;a<(e?11:6);a++)this.vBit("Q",n-.06,r+(q()-.5)*.35,t+(q()-.5)*.4,[-(.5+q()*1.9)*i,.4+q()*1.8,(q()-.5)*2*i],(.04+q()*.045)*i,zi(["#a59c8a","#8d8574","#b3a48a"][a%3],.62),{wall:1,sp:13,T:3+q()*2});for(let a=0;a<(e?84:50);a++){let c=.009+Math.pow(q(),2.6)*.082*i;this.vBit("D",n-.05,r+(q()-.5)*.35,t+(q()-.5)*.35,[-(.5+q()*2.6)*i,.2+q()*2.3,(q()-.5)*2.8*i],c,zi(["#8f8878","#a79f8c","#6f695c"][a%3],.62),{wall:1})}},vWater(r,t,e){let i=e?1:.8,n=[.3,.36,.34],s=[.62,.7,.68];this.vJet(r,-.12,t,.36*i,1.5*i,1.15,n,{water:1}),this.vJet(r,-.12,t,.18*i,2.3*i,1.25,n,{water:1,n:7});for(let o=0;o<26;o++){let a=q()*In,c=(.3+q()*1.5)*i;this.vPuff(r+Math.cos(a)*.1,0,t+Math.sin(a)*.1,{gy:-.13,t:q()*120,v:[Math.cos(a)*c,(.8+q()*2.4)*i,Math.sin(a)*c],dr:2.8,s0:.07,s1:.26+q()*.2,T:.9+q()*.8,c:s,a:.24,up:-.1,er:1.2})}for(let o=0;o<50;o++){let a=q()*In,c=.4+q()*1.6;this.vSpark(r,-.05,t,[Math.cos(a)*c,1.6+q()*3.2,Math.sin(a)*c],[.3,.36,.36],.6+q()*.4,6.4)}},vFall(r){let t=zi("#8f8774",.84),e=zi("#a89f8c",.72);(this.wMk||[]).forEach(i=>this.S.remove(i)),this.wMk=[];for(let[i,n,s,o,a]of[[1.35,-.22,1,0,1.1],[.95,.26,1.05,170,1.15],[1.5,.1,1.1,380,1.3],[.6,-.05,.9,620,1.1]])this.vFlip("wall",Rr-.05,i,r+n,s,o>300?e:t,.92,a,o);this.vFlip("earth",Rr-.55,0,r,.85,t,.85,1.3,760);for(let i=0;i<26;i++)this.vBit("Q",Rr-.06,.3+q()*1.4,r+(q()-.5)*.8,[-(.4+q()*2),.3+q()*1.4,(q()-.5)*1.4],.045+q()*.055,zi(["#a59c8a","#8d8574","#b3a48a"][i%3],.62),{wall:1,sp:11,t:q()*650,T:3+q()*2});for(let i=0;i<120;i++){let n=.2+q()*1.5,s=.01+Math.pow(q(),2.2)*.085;this.vBit("D",Rr-.05,n,r+(q()-.5)*.95,[-(.5+q()*2.4)*(.5+n*.5),.1+q()*1.9,(q()-.5)*1.8],s,zi(["#8f8878","#a79f8c","#6f695c"][i%3],.6),{wall:1,t:q()*700})}},vWood(r,t,e,i,n,s=1){for(let o=0;o<i;o++){let a=.018+Math.pow(q(),1.8)*.085*s;this.vBit("B",r+(q()-.5)*.12,t+(q()-.5)*.7,e+(q()-.5)*1,[n[0]*(.6+q()*2.4)+(q()-.5)*.8,.6+q()*2.5,n[1]*(.6+q()*2.4)+(q()-.5)*2.4],a,zi(["#8a6442","#5a3f2a","#b08a5e"][o%3],.7),{sp:20})}},vGate(){this.vFlip("wall",7.62,.75,Bi,.8,zi("#97886f",.74),.9,.9),this.vFlip("earth",7.62-.25,.07,Bi,.55,zi("#97886f",.7),.85,.8,60);for(let t=0;t<12;t++){let e=q()*In;this.vPuff(7.62,.45+q()*.6,Bi+(q()-.5)*.9,{gy:.05,v:[-(.8+q()*2.6),.15+q()*.9,(q()-.5)*2.2],dr:2.9,s0:.12,s1:.42+q()*.3,T:1.8+q()*1.4,c:zi(["#8a7860","#97886f"][t%2],.72),a:.58,up:.1})}this.vWood(7.62,.7,Bi,64,[-1,0],1.15);for(let t=0;t<26;t++)this.vSpark(7.62,.7+q()*.5,Bi+(q()-.5),[-1-q()*3,q()*2.4,(q()-.5)*3],[1.5,.8,.3],.3+q()*.4,5)},vCharge(r,t,e,i=1){let n=this.ground0(r,t),s=[-e[1],e[0]];for(let o=0;o<26;o++){let a=q()*2-1,c=-.75+q()*1.15,l=(.35+q()*.65)*i;this.vPuff(r+e[0]*c+s[0]*a*.72,n+.02,t+e[1]*c+s[1]*a*.72,{t:q()*420,v:[e[0]*l+s[0]*a*.55,.05+q()*.14,e[1]*l+s[1]*a*.55],dr:2.2,s0:.06,s1:(.17+q()*.13)*i,T:1+q()*.9,c:this.dirtC(1.05+q()*.35),a:.36,up:.03,er:1.25})}for(let o=0;o<12;o++){let a=(q()-.5)*1.3,c=q()*In,l=.3+q()*.7;this.vBit("D",r+s[0]*a+e[0]*(q()-.5)*.6,n+.03,t+s[1]*a+e[1]*(q()-.5)*.6,[e[0]*.5+Math.cos(c)*l,.5+q()*.8,e[1]*.5+Math.sin(c)*l],.008+q()*.01,this.dirtC(.7+q()*.3),{T:.5+q()*.6,t:q()*300})}for(let o=0;o<7;o++){let a=(q()-.5)*1,c=q()*In,l=.4+q()*.8;this.vSpark(r+s[0]*a,n+.3+q()*.1,t+s[1]*a,[Math.cos(c)*l,.2+q()*.7,Math.sin(c)*l],[1,.8,.5],.1+q()*.12,5,q()*420)}},vOil(r){let t=this.ground0(r,Bi),e=this.now,i=820;for(let s=0;s<170;s++)this.vPuff(7.74,1.93,Bi+(s%3-1)*.42+(q()-.5)*.035,{gy:-9,t:s/170*640,v:[-.62-s%3*.1-q()*.08,-.15,(q()-.5)*.05],dr:.15,s0:.045,s1:.052,T:.95,c:[.04,.026,.013],a:1,up:-1.95,er:.35});for(let s=0;s<14;s++)this.vPuff(r+(q()-.5)*.9,t+.2,Bi+(q()-.5)*1.1,{t:500+q()*500,v:[0,.3,0],s0:.1,s1:.4,T:1.2,c:[.42,.41,.39],a:.16,up:.5,er:1.1});this.vMark(r,Bi,1.15,1,{t:430,fire:(i-430)/1e3,deck:1,T:26});let n=!1;this.tweens.push(s=>{let o=s-e;if(!n&&o>=i){n=!0,ux("splash",.6),this.shake(.05,260),this.vL==null&&(this.vL=new _n("#ff8a3a",0,5,1.5),this.vL.position.set(r,1,Bi),this.S.add(this.vL)),this.vFlip("fire",r-.08,t+.02,Bi,1.18,[1,1,1],1,1),this.vGlow(r-.1,t+.45,Bi,2.7,4500,a=>a<.04?a*25*1.35:1.35*Math.pow(1-nt(.55,1,a),1.2));for(let a=0;a<60;a++)this.vSpark(r+(q()-.5)*.9,t+.15,Bi+(q()-.5)*1,[(q()-.5)*1.4,.9+q()*2.4,(q()-.5)*1.4],[1.7,.62,.12],.7+q()*1,.8,q()*1800)}return n&&o<4e3&&q()<.3&&this.vSpark(r+(q()-.5)*1,t+.2,Bi+(q()-.5)*1.1,[(q()-.5)*.8,.8+q()*1.3,(q()-.5)*.8],[1.7,.62,.12],.9+q()*1,.3),this.vL&&(this.vL.intensity=n?Math.max(0,3.2*(1-(o-i)/3900))*(.85+.15*Math.sin(s*.03)+.1*Math.sin(s*.071)):0),o<5600})}};var ll={s:{n:891,c:[377,231],s:[4096,4556],d:"3AoWBZ4AJABSAKgADgXDBZoAJQBVAKcAXwBuBpcAJgBYAKYAig/DBZcAJQBZAKYAWATDBZkAJgBXAKcAMgsWBZ4AJQBSAKgAYQbDBaMAJQBNAKcAAwfDBaQAJQBMAKcAZQJuBqQAJgBMAKYAtQJuBqQAJgBMAKYAwwFuBqMAJgBNAKYAnA5uBqAAJwBQAKUAFwFuBp0AJwBUAKYAuwBuBpkAKABYAKYAsA3DBZYAKABcAKYAEA7DBZcAKABbAKYAswTDBZsAKABXAKcAbwFuBqAAKABQAKYAuwXDBaAAJwBPAKcADgbDBaAAJgBPAKcA3QsWBaEAJQBNAKgA0AwWBaIAJABMAKgAwA0WBaIAIwBLAKgAiAsWBZ8AIwBRAKgATwpnBJ4AIABPAKoAkgMWBaAAIABNAKkA4wMWBaAAIABNAKkA7gIWBZ8AIQBOAKkASAIWBZ4AIQBPAKkAmwIWBZ4AIQBPAKkAvg4zDF0ALgC+AJcAowIzDF0ALgC+AJgAAgDQDF0ALwC+AJcAAAhrDV0ALwC+AJYAwghrDVwALwC+AJYAxADQDFwALgC+AJcACgufDngAKwC8AJAAAgCfDnoAKAC8AJMAQwyUC30AJwC7AJkARQL0Cn4AJwC8AJwABQP0Cn4AKAC8AJwAxQP0Cn0AKAC8AJwA5wQzDHwAKQC8AJgAEwYGDnoAKgC8AJUAgQOfDnYAKgC9AJIAwgCfDnQAKgC8AJMAZQMzDHEAKQC9AJgAFw9TCnAAJwC9AJwATACwCW8AJQC9AJ4ABA1nCG8AJgC9AKAAxQ1nCG8AKQC9AKAAzgGwCW8AKwC8AJ4ApAn0Cm8AKwC9AJsAhgHQDHAALQC9AJcALgwGDnIALQC9AJQAtQifDnUALQC8AJEASwXQDF0ALgC8AJcACwbQDGEALgC8AJcARwLQDGcALgC9AJcACAPQDGwALgC9AJcAyQPQDGoALgC9AJcACAtrDWcALwC8AJYAkQQGDmMAMAC9AJUA0wYGDmEAMAC8AJUA7wwGDl8AMQC9AJQAkwcGDmEAMAC8AJUAbAsGDmQAMQC+AJQAUgUGDmsAMAC9AJUAyAtrDXcALwC8AJYACwzQDIoALQC7AJcA9Q0zDJcALADFAJcAIAdrDZQALADcAJYAqgMGDpMALQDjAJUAAgAGDpEALQDnAJUA7QAGDpEALQDmAJUAwQIGDpEALQDlAJUA1wEGDpEALQDmAJUAoQJrDZEALADlAJYAigNrDZEALADkAJYAcgRrDZEALADiAJYAWAVrDZEALADhAJYAPQZrDZEALADfAJYAjgozDJEAKwDcAJcAbgszDJEAKwDZAJcASwwzDJIAKwDUAJcAIw0zDJMAKwDOAJcA2QEzDJUAKgDGAJgAQwGUC5YAKQC/AJoAigOUC5EAKQC9AJoAZQr0CokAKQC9AJsAhQT0CoAAKQC8AJwA5wv0CnQAKgC8AJsAgguUC2kALAC9AJkAJgQzDGMALQC9AJgAigTQDF8ALgC9AJcAywbQDF4ALgC8AJcAiwfQDF0ALgC8AJcASwjQDF0ALgC8AJcAiAxrDWEALwC8AJYAsA0GDmsAMQC8AJQAygufDnEANgC8AJAAsgo2D20AOwC8AIsAAgDKD2YAPgC9AIgAywLKD2AAQQC9AIYAJwnKD10ARAC8AIMALwzKD1sARwC8AIAA9QRWEFsASQC8AH4AtQVWEF4ASQC8AH4AAgDZEGIASQC9AH0AwwDZEG8ASAC8AH0AdQZWEIIARgC8AH4Akg7KD5oARQC/AH8AkArKD5oARgDQAIAAoAFWEJkASADVAH4A7AdWEJgASgDXAH0AxwhWEJcASgDXAH0AoglWEJcASgDXAH0AfQpWEJcASgDXAH0AWAtWEJcASgDWAH0AMgxWEJcASgDWAH0ADA1WEJcASgDVAH0A5Q1WEJcASgDVAH0AeQJWEJcASQDUAH4Avg5WEJcASQDSAH0AUQNWEJcASADPAH4AJARWEJcARwDNAH4AxA3KD5cARgDKAH8AZAvKD5cARQDHAIAAYgjKD5gAQgDBAIMABgXKD5gAQAC7AIUAwwDKD5EAPQC8AIgAAA02D4oAOwC8AIoASQU2D34ANwC8AI4AQgSfDnEAMwC9AJIAUwgGDmcAMAC8AJUACwnQDGEALwC8AJcAywnQDF4ALgC8AJcAiwrQDF0ALgC8AJcAhAlrDWkALQC+AJYAygzQDGcALAC7AJcAiQ3QDGMAKwC2AJcAAg2UC2EAKQC0AJkAegaUC1wAJwCxAJoAwgWUC14AJwC0AJoASwSUC2IAKAC4AJoASwvQDGcAKwC8AJcARgprDWkALQC+AJYAQw7QDFsALQCgAJcAug2UC1sALACQAJkATg6UC10AKgCDAJkA9giUC14AKQCBAJoAbwiUC10AKQCDAJoA4weUC1sAKgCIAJoAPQkzDFkALAChAJgA1QczDFkALQCyAJgApwUzDFoALQC4AJgASA1rDXkALACqAJYAAgAYB3kAIwCqAKQAfgRnBHkAIQCqAKoAzQNnBHgAJgCtAKoA7QfDBXYALgCzAKYAjgKwCXUAOQC4AJ4ApQoGDm0ARADDAJQA1Qj0CmYASQDLAJsAZAkYB2YARACfAKMAAwWfDlUAVQCiAJIAFAzZED4AcgCzAHUAQg/ZEDoAeAC3AG8AAgBaETsAeAC2AG8Ahg7ZEDkAeAC4AG8AvABaETsAeAC2AG8AVQ/KD38ARQB8AH8AEwPZEHsARgCAAHwASwbZEH4ARwB+AHkAAQrZEIwARgBwAHcAwgTZEIwAQgBuAHoAdQrZEIoAQgBwAHcAuAjZEIQAQgB1AHgAggnZEH4AQgB7AHcAOgvZEHgAQgB+AHYAywzZEHIAQwCCAHMArA3ZEG0ARACFAHEAdgFaEWwARgCMAG4AtAJaEXEASwCUAGoAxwNaEXMATwCeAGgAGQVaEYEATgCSAGcATANaEZwATgB3AGkAzQbZEJgATAB6AHkAAgBWEIoARwB6AH8A/gHKD5EARwB4AIcAgwHKD5EARgB3AIgAgw42D5EARQByAIkAJgw2D5EAQwBsAIsA8wk2D5EAQgBmAIwATQc2D5EAQQBmAI0Atwc2D5EAQQBmAI0AIQg2D5EAQQBmAI0AdgY2D5EAQABmAI4Algw2D5EAQwBmAIsAmwbKD5EASgB1AIQA5wPZEJEAUwCFAHsANAXZEJEAVQCJAHkAoAfZEJEAVgCIAHgALAjZEJEAVgCIAHgAwQXZEJEAVQCGAHkAgwHZEJEAUQCDAH0A7wzKD5EATgCAAIAAGgbKD5EASgB9AIQAjAPKD5EASAB6AIYA1wOwCXEAJACIAJ4AwQ6wCXEAJgCIAJ0ATQ+wCXEAJgCIAJ0AAgBTCnEAJgCIAJ0ANA6wCXAAJgCJAJ0Apwz0CnAAJgCJAJsASgOwCXAAJgCJAJ4ANgPAB3EAJgCIAKIAsAAYB3EAJgCIAKQAAANnCHEAJwCIAKEAEw9nCHEAJwCIAKAAwgPAB3EAKACIAKIAjANnCHEAKACIAKEAAgAMCXEAKACIAKAAhg5nCHAAKACJAKAA1wcMCXAAJwCJAJ8AZAgMCXAAJgCJAJ8AYwSwCXEAJQCIAJ4A7wSwCXEAJACIAJ4ARQX0CnEAJACIAJwAfQmwCZ4AJABSAJ4AUQhTCpkAJgBTAJ0AqAhTCpYAJgBTAJ0A/whTCpgAJgBPAJ0AMAtTCp0AJgBIAJ0A/wCUC6IAJgBAAJsArAuwCaEAJgA/AJ4ADg/AB6AAJgBBAKIAXAgYB6AAJgBCAKQANAtnCKAAJwBIAKEAZwMMCZ0AJwBPAKAA0w3AB5gAKABQAKIAUQlnCJYAKABPAKEAugMMCZgAKABPAKAA/wQMCZ8AKABHAKAAqQ8MCZ8AJwBGAJ8AXg8MCaAAJgBHAJ8AygqwCaAAJQBIAJ4AFguwCaAAJABIAJ4A9Ab0Cp8AJABQAJwAFQgYB6AAKgBDAKQAxA7AB6AAKwBGAKIAAgCwCaEALQBGAJ8AYguwCaEALgBGAJ4AfAtTCqAALgBGAJ0A4wpTCqAALQBJAJ0AmQf0Cp8ALQBMAJwAKAqwCZ8AKwBOAJ4AUglTCp8AKgBOAJ0ApAlTCp8AKgBMAJ0AiQj0CqAAKwBIAJwANQuUC58ALABJAJoAUwJrDZ4ALQBKAJcAPA8GDqAALgBIAJQANQOfDqAALgBIAJMAiA8GDqAALQBHAJQAfA9rDZ8ALABHAJYAkAEzDJ8AKwBFAJkAxgtTCp8AKQBFAJ0ASgUMCZ8AKQBDAKAAgABWEIoARQBjAH8A5wBWEIoARABiAH8ANQdWEIoARgBjAH4ACgLZEIoASABjAH0ADwxTCmQAJgC+AJwAAgD0CmUAJwC9AJwAcw2wCWYAJwC9AJ0AwwD0CmYAJwC9AJwA0QxTCmUAKAC+AJwAhAH0CmUAJwC9AJwABgKUC2QAJwC+AJoAkw1TCmQAJwC+AJwAgAtnCGQAJwC+AKAAcwLAB2MAJwC/AKIAoggYB2MAJwC+AKMAAgBnCGQAJwC9AKEAkQUMCWQAKAC+AJ8AwwBnCGQAKAC9AKEAhAFnCGUAKQC9AKEAQgxnCGUAKAC+AKAAUwYMCWUAKgC+AJ8AFQcMCWUAKQC+AJ8ADQGwCWUAKAC9AJ4A7wuwCWQAKAC+AJ0AsQywCWQAJwC+AJ0AVQ5TCmQAJwC+AJwAJgv0CmQAJgC9AJsAyAKUC2QAJgC+AJoAggFnBJoAJABaAKsAwA4DA5oAJABaAK0AjAi2A5sAJQBZAKwA4AFnBJsAIwBZAKsA5AAWBZkAJABbAKkAfgoWBZkAIwBaAKgAbw7DBZkAIgBbAKYAPQ5uBpkAIgBbAKUA3Q1uBpgAIgBcAKUAAgBnBJgAIgBcAKsAWwxOApgAIgBcALAATwFOApgAIgBcALEAuwxOApgAIwBcALAArwFOApgAIwBcALEAGw1OApgAJABcALAArgcDA5gAIwBdAK4AYgBnBJgAJQBcAKsAkQlnBJgAJABcAKoAHgoWBZgAIwBcAKgA+QPDBZkAIwBbAKcAzg7DBZkAIwBaAKYALA/DBZkAIgBaAKYA8QlnBJkAIgBaAKoALgi2A5kAIgBaAKwAwgBnBJcAHgBcAKsArga2A5cAHQBcAKwADge2A5cAHQBcAKwAbge2A5cAHQBcAKwAzge2A5cAHQBcAKwAIgFnBJcAHgBcAKsAjQluBnAAKQBwAKUAAQpuBnAAKQBwAKUAfwvDBXAAKABwAKYA8wvDBXAAKABwAKYAdQpuBnAAKABwAKUAqwIYB3AAKQBwAKQA2QA2D4MALQB2AI8AewmUC4UAKwB2AJoAVAbAB4cAKgB1AKIA5wRuBogAKwB1AKUAkQrDBYgALAB1AKYAYAVuBogALAB1AKUAawkMCYcALAB1AJ8A1Q6UC4UALQB2AJkAggGfDoMALQB3AJMAXgA2D4EALAB3AI8A5w7QDH8AKgB3AJcAGARnCH4AJwB3AKEAZA8WBX0AJQB3AKcAwgZnBH0AJQB3AKoAvAu2A30AKQB2AKsAPQdnBH0AKgB2AKoAbQRuBn0AKgB2AKUA8QgMCX0AKwB2AJ8AYg/QDH4ALQB3AJcAPg2fDoEALQB2AJAAygZuBnEAKQByAKUAQAduBnMAKQByAKUAuQfAB3gAKwBvAKIAcgEMCX0ALQBrAKAAEQ0MCX0ALgBrAJ8AoQwMCXoALgBsAJ8AMAwMCXcALgBtAJ8AvgsMCXUALwBuAJ8AjgAMCXMALgBwAKAAXQoMCXIALwByAJ8A0woMCXMALwByAJ8AewWwCXUAMABzAJ4AhAFTCnwAMQBwAJ0A+AFTCocAMQBqAJ0AqQ30CpcAMwBpAJsA5AkMCZsANgB1AJ8ABwoYB5oAOAB9AKMA6QNuBpkAOgCAAKUAXg4WBZkAOQB/AKcA2gxnBJkAOQB/AKkAOQu2A5kAOQB/AKsA2AEDA5oAOAB/AK8AVAEDA5kAOACAAK8AWwIDA5oAOAB+AK8A3QIDA5oAOAB8AK8AXQMDA5oAOAB7AK8AbAdOApoANwB5ALAAWQ+VAZoANgB2ALEANguVAZoANQB0ALIAzwlOApsANABvALAAswwDA5sAMwBrAK0AJAlnBJgAMQBpAKoATwLDBZIALwBpAKcAywtuBo0ALgBpAKUASwdnCIcALQBoAKEAEQnAB38ALABrAKIAnwjAB3kAKwBuAKIAaAwYB3YAKgBtAKMAHwMYB3MAKgBvAKQA6QpuBnIAKQBwAKUAtgduBnEAKQByAKUALAhuBnEAKQByAKUAzQbAB3MALABzAKIANA30CnkAMwBxAJsA/QGfDn8AOgBrAJMAbgefDn8APABpAJIA2wefDnwAPQBpAJIASAifDnoAPQBpAJIAFA+fDnoAPwBpAJAAgQ+fDnoAQABoAJAAhQQ2D3oAQQBoAI8ACQY2D3oAQgBpAI4A4AY2D3kAQwBpAI0AwA02D3sARgBsAIoAHgafDoMASABsAJIAaQqUC5IASwBpAJoAAgBrDZsAUABsAJcAqQWfDpoAVQBxAJIAuA2fDpkAVwBzAJAAUwE2D5kAWAByAI8AyQE2D5kAWABxAI8APgI2D5kAWABxAI8AswI2D5kAWABxAI8AKAM2D5kAWABxAI8AnQM2D5kAWABwAI8AEQQ2D5kAWABwAI8ALw6fDpkAVwBvAJAAog6fDpkAVwBuAJAAdQmfDpkAVgBtAJEAjgafDpkAVQBsAJIAcA4GDpkAUwBqAJQA9g1rDZkAUABoAJYAgAkGDpYATgBoAJUAEwkGDpIASgBpAJUAbAKfDo8ARwBoAJMA5gmfDooAQwBpAJEA/gafDoMAPQBsAJIA9QmUC3wANQBwAJoASQsMCXcAMABxAJ8ARAfAB3QALABxAKIAGAluBnIAKQBxAKUAoghuBnEAKQByAKUAVgXAB3gALgB7AKIAPAEYB3gALAB4AKQAAgDDBXcAKQB2AKcAdAS2A3YAJAB1AKwA/wiVAXIAHAB2ALMAAgBOAnQAHgB1ALEAQgsDA3UAIwB5AK0ApAjDBXcAKgB6AKYA1QXAB3gALgB7AKIACg62A3cAIQBmAKsA9A0DA3oAHQBiAK0Aew1OAn8AGABaALAAbAJOAoEAFgBYALEA2Q1OAn8AFwBaALAANAUDA3sAGgBgAK8AdA62A3YAIABmAKsAdAAWBXIAIwBsAKkAGwgWBXEAJQBuAKgA4Q4WBX0AIAB/AKcAwgVnBH0AFwB/AKoAOA7YAH0AFAB/ALYAOwkCAHoAGACEALsAvg0CAHUAIACMALoAfgzYAG8AJwCXALYAAgDYAGkALgCjALkAfwfYAGUAMACqALcAwwkCAGIALQCvALoAAgADA2EAOACwAK8ALweUC2EATQCwAJoAigyfDmEAVwCwAJAAiwg2D2EAWwCwAIwAPwk2D2EAWwCwAIwAcgs2D2EAXACwAIsAwwLZEKEASwBMAH0A6QrZEKAATABNAHcAYwJaEZ8ATgBNAG4AxwRaEZ0ATgBOAGgArwVaEZ0ASgBNAGcAMQnZEJwASgBNAHgAnAdWEJwASQBMAH4AcQLZEJoASQBOAH0ASwfZEJgASQBRAHkAvAvZEJUASQBUAHYAUQ3ZEJIASQBXAHMABgJaEZIATABZAG4AaQRaEZYAUgBaAGgAAAZaEZcAWABdAGIAYQZaEZ0AWABZAF8AvgZaEaQAWABTAF4ANQ7ZEKkAVgBNAHAAlwPZEKUATwBMAHwASw82D50ASgBNAIkA+Q42D5wASgBOAIkAMA42D5sASQBPAIoAXQo2D5kARwBRAIwA8QQ2D5YARABUAI8AUwqfDpIAQgBYAJEA2AKfDpEAQABZAJMA3g4GDpAAPwBaAJQA7AkGDpAAPgBaAJUAAgA2D5IAQwBYAJAAvgfKD5sATwBPAIQATQFWEJ0AWwBPAH8ACgTKD50AXgBQAIYAXgTKD50AXwBQAIYAsgTKD50AXwBQAIYAPArKD50AXABQAIMAcATZEJ0AWABOAHsAcw3KD50AUwBNAIAAEQjKD50ATwBNAIQAegLKD50ATABNAIcALgWVAYYAGwBaALQAiwGVAYYAHABaALUA6wmVAYYAHQBaALMADwJOAoYAHQBZALEAHg8DA4YAHwBZAK0AQwEWBYYAHwBZAKkAAgBuBoYAHwBZAKYAew8DA4YAHQBZAK0ASQqVAYYAHQBaALMAIA/YAIYAHABcALYAdAbYAIYAGwBfALgAEAbYAIYAHABgALgAuw7YAIYAHQBhALYAAgSVAYYAHQBiALQAzwQDA4YAHwBhAK8ASga2A4YAHwBgAKwAWgkWBYYAHwBfAKgAvQkWBYYAHQBdAKgADwgDA4YAHQBbAK4AfA2VAYYAHABaALIAOANnBJkAJABHAKsA6AG2A5kAJABHAK0Ajgm2A5kAJABHAKwAgwNnBJkAIwBGAKsAgAQWBZkAIwBGAKkAkQ9uBpkAIwBGAKUAKQLAB5kAIgBGAKMAowfDBZkAIwBGAKcAxwgDA5kAIgBHAK4A2A5OApkAIgBJALAAiA5OApkAIwBMALAANw5OApkAJABNALAAmAUDA5kAJABOAK8AAgC2A5kAJABPAK0AQAMWBZkAJQBOAKkALgwWBZkAIwBNAKgAKAcYB5kAIwBMAKQAdg7AB5kAIwBKAKIANAQWBZkAIgBIAKkA2Qm2A5kAIgBHAKwAsgbDBZkALQBNAKcAeAcYB5oALgBMAKQARgpnCJoAMABMAKEAegqwCZoAMQBMAJ4ASAf0CpkAMQBNAJwA9AlTCpkALwBMAJ0AlApTCpkALQBLAJ0ARApTCpkAKwBMAJ0ArwCUC5kAKwBMAJsA6Qf0CpkAKwBMAJwApAlnCJkALABNAKEADg8MCZoALQBMAJ8AXgCUC5oALgBNAJsAPQozDJoALwBNAJgAsAFrDZkALwBOAJcAKw9rDZkALgBNAJYAAgJrDZkALABNAJcAOQj0CpkAKwBMAJwAlgpnCJkAKgBMAKEA2QHAB5kAKwBMAKMAFAfKD5gASgBRAIQAxQXKD5gASQBRAIUAaQfKD5gASgBRAIQA5wnKD5gASwBRAIMANgy2A3cAJAB1AKsA7QS2A3cAJQB1AKwAZgW2A3gAJQB1AKwAtwdnBHcAJAB2AKoAzAUWBXcAJQB1AKgAfADDBXcAJAB1AKcA2QVuBncAIwB1AKUAiAoYB3YAIwB2AKMAuAEYB3YAIwB2AKQAqwhnBHYAIwB1AKoAVgQDA3YAIwB1AK8A6QdOAnYAIwB2ALAA3QhOAnYAIwB1ALAAVglOAnYAJAB1ALAA3AMDA3YAJQB2AK8AOgwDA3cAJAB1AK0AMQhnBHYAJgB2AKoAXQ1nBHYAJQB2AKkAnQnDBXYAJQB2AKYAAgsYB3YAJQB2AKMAkwRnCHYAJQB1AKEAMgIYB3YAJAB1AKQA1w1nBHYAIwB1AKkArwy2A3YAIwB1AKsALQrYAJ8AEwBPALcA1wbYAJ8AEwBQALgAKwfYAJ8AEwBQALgAJQHYAKAAEgBPALkAeAHYAKEAFABOALkA3wWVAaEAFQBOALQA6gUDA6EAFQBNAK8AogpnBKEAFgBMAKoApwC2A6AAFQBNAK0A+AC2A6AAFwBMAK0AFwROAqAAFgBLALEAdwNOAp8AFwBMALEAOA6VAZ4AGABNALIAiQ6VAZ4AGQBNALIAxwNOAp8AGABMALEAZgROAqEAFwBKALEAtAROAqIAGABKALEAPwm2A6EAFwBLAKwAIA0WBaAAFgBMAKgA5gJnBJ8AFQBOAKsAVQC2A58AFQBOAK0AJANOAp4AFABPALEAjAWVAZ4AEwBPALQAgA/YAJ4AEwBQALYA6QGVAZsAFABKALUANwKVAZsAFABKALUAhQKVAZsAFABKALUA0wKVAZsAFABKALUAMQaVAZsAFQBKALQAfwaVAZsAFQBKALQAGgZTCqsAMgBhAJ0ATgVTCqsAMgBiAJ0AtAVTCqsAMgBiAJ0AfwZTCqsAMgBhAJ0AlwewCakAMgBiAJ4A/QewCakAMgBiAJ4ARQYWBaMAIAB1AKgAYwhOAqIAHAB2ALAAPgnYAKEAGQB3ALcAqQDYAKAAGAB4ALkAwgjYAKAAGQB4ALcAgwiVAaAAGgB4ALMAvwsDA6AAHQB3AK0AFwrDBaEAIAB2AKYADAVnCKIAIAB0AKEAUgZuBqIAIAB0AKUAIgnDBZ8AHwB3AKYA+AO2A50AHQB4AKwA2g6VAZoAGwB7ALEAAQiVAZcAGwB+ALMA6AZOApUAHwCAALAAvgoDA5UAIACAAK0AygQWBZcAIAB/AKgA1QTAB5kAIQB9AKIAjgBTCqAAIgB3AJ0AfAsYB6QAIgB0AKMA0wJTCqkAMgBmAJ0A6g0MCasAMABlAJ8AgAnAB6oALQBpAKIAOAxuBqoAKgBoAKUApAxuBqoAKgBmAKUADg1uBqkAKgBmAKUAuQUYB6gAKwBmAKQAiQ4YB6kALABmAKMA8w4YB6oALABmAKMATQUYB6sAKwBoAKQAkgMYB6sAKwBsAKQACgvDBasAKQBxAKYATQUWBagAJwB7AKgArQ3YAKMAGgCHALYAPAQCAJ8ADQCQAMQAnQACAJoAAgCWANAAAgACAJcAAQCXANIANwECAJYABQCXAM8A0gECAJYABgCXAM4AbQICAJYACACXAMwACAMCAJYACwCXAMkAowMCAJcADgCVAMYA0AQCAJYAEgCUAMIAaAUCAJcAFgCSAL4ApggCAJcAGQCRALsAewTYAJcAHACRALgALQjYAJcAHQCRALcAGQ3YAJgAHgCQALYAcAeVAZkAIACNALMApwqVAZsAIQCLALIAXAZOAp0AIgCIALAArQkDA54AJACGAK0ANwoDA58AJACDAK0AtQq2A6EAJQCAAKsARQZnBKQAJgB5AKoAvgYWBacAKABxAKgARw0YB6sALABoAKMA4QEMCasALwBlAKAA8gWwCakAMQBmAJ4APQNTCqkAMgBmAJ0ApwNTCqkAMgBmAJ0AEQRTCqkAMgBmAJ0AIghnCKsALwBmAKEA3wHDBakAKgBsAKcAUA5nBKUAKQBvAKkAZwzDBaIALABtAKYA2QwYB6EALwBqAKMAXAawCaAANABmAJ4AgQ70CpwANwBmAJsA3QBrDZkAOwBmAJcAYg5rDZkAPABmAJYARwFrDZ0AOwBlAJcATw+UC58AOABrAJkACQFTCqEAMwB3AJ0ATgTAB6QALQCDAKIAPwxnBJoAJgCXAKkAMgvYAJMAGQCjALYAHwsCAJEAFgCkALoAqwYCAJAAFgClALsAVAcCAJAAFwClALsA/QcCAJAAFwClALsAdgoCAJAAGAClALoAxwsCAJEAGACkALoAbwwCAJEAGACkALoACQ8CAJEAGQCkALkAhQLYAJEAGgCkALgALQPYAJEAGgCjALgA2QvYAJIAHAChALYAAgCVAZIAHQChALUAzQaVAZMAHwCfALMAuwVOApQAIQCdALAAtgADA5YAIgCaAK8AEgkDA5cAJACXAK0ALAVnBJkAJgCSAKoAJAq2A5wAJQCNAKsA7gK2A54AJACHAKwAeQO2A6QAJAB7AKwAKA22A6cAJgBzAKsA2AzDBaoAKwBqAKYAXQ8YB6sALgBlAKMAgA0MCakAMQBmAJ8AewRTCqkAMgBmAJ0ArguVAaAAIABwALIACg2VAaMAIABuALIAeQmVAaIAIABuALMAIQOVAZsAIAB0ALQAEAXYAI4AHwB+ALgAkgXYAJMAHgB6ALgApwCVAZ4AHwBxALUAIgyVAaAAIABwALIAlgyVAaAAIABwALIAMwcWBZ8AKgBwAKgA9QDDBZoALABxAKcAww5nBJUAMwBvAKkANg9nBJMANwBuAKkAAgAWBZUAMwBuAKkAagHDBZgALgBxAKcApwcWBZ0AKwBwAKgAAgQYB6MALQBrAKQA7QnAB6YALwBnAKIA1APYAJkAHACjALgAFw0CAJkAHACjALoA/gUCAJMAHACpALsAgArYAI0AIACuALYAkQtnBJAAKwCqAKkAiwgzDIoAPACuAJgAHgczDIMAOACzAJgAAgVOAn4ALwC1ALAAygHYAHoALwC3ALgATg4CAHoALgC3ALkAJQ9OAnoAOAC3AK8AMwK2A3oAOwC3AKwARQJnCHoARgC3AKEABwWUC3oATQC3AJoAYwYzDHoATwC3AJgAjQgWBYsALABjAKgAnw22A4gALQBnAKsAQgpOAoUAKwBsALAAIwYYB5EAKQBfAKQAPQJnBJ4AJgBRAKsA6Qi2A50AJgBSAKwAbggDA5kAJwBVAK4AyAJOApYAKABYALEA2g2VAZIAKQBaALIAzASVAY0ALABeALQAaASVAYoALgBgALQAmQOVAYoALwBlALQAHAGVAYoALgBrALUAuQnYAIsAKwBwALcAIg0DA5UAKABnAK0ASgIMCZoAKABiAKAAMAewCZkAJwBjAJ4AeA1uBpIAKABhAKUAQgdTCqUAOQBXAJ0AnQdTCqUAOQBWAJ0AnAb0CqUAOgBUAJwA0wmwCaQAOABRAJ4ADQQMCaMANgBPAKAAJw7AB6IANABLAKIAyAcYB6EAMgBJAKQAVQNuBqEAMABGAKYAnwNuBqEAMABGAKYA5gpnCKMANQBKAKEADgMMCaUANgBVAKAA8wvAB6YANABdAKIAaADAB6YAMwBfAKMALQvAB6YANABfAKIAkAvAB6YANABfAKIAVAzAB6YANABdAKIAtQzAB6YANABcAKIA8ghnCKUANQBbAKEAsQ4MCaUANwBZAJ8A9wdTCqYAOQBWAJ0AiAtOApgAGgBmALAAewBOApcAGgBnALEAsgpOApcAGwBnALAAHQtOApcAHABnALAA3wW2A5cAHQBnAKwAvALDBZcAHQBnAKcAsw0YB5cAHQBnAKMAJwPDBZgAHABmAKcA3g62A5kAGwBlAKsARQcDA5kAGgBlAK4A8gtOApkAGgBlALAA5gBOApkAGgBlALEAjQ0DA5sAGwBjAK0AWg4DA5wAHABiAK0A9AgWBZwAHQBiAKgAjAhnCJwAHQBiAKEAAgDAB5wAHQBiAKMAkQPDBZoAHABkAKcARw+2A5kAGwBlAKsA2wYDA5gAGgBmAK4AKgHAB5gAJwBaAKMAywDAB5cAKABbAKMAFQ3AB5cAKQBbAKIAdA3AB5cAKgBbAKIAYwiwCZcAKwBbAJ4A1gqUC5cAKgBbAJoAzA5rDZcAKgBbAJYA1gAzDJgAKgBaAJkAVQ/0CpkAKwBaAJsA5AZTCpkAKwBaAJ0AUw4MCZkAKwBaAJ8AwgiwCZkALQBaAJ4AAgCUC5sALQBYAJsAQAb0CpwALQBYAJwA4gkzDJwALQBXAJgArwqfDpwALQBXAJEASgoGDpwAKwBXAJUANAEzDJoAKgBYAJkAIAmwCZkAKABZAJ4AsAIMCZgAKABaAKAAcA0WBZkAGgBMAKgAfwwWBZoAGgBNAKgAFAJuBpoAGwBNAKYAhgYYB5oAGwBNAKQA8A5uBpoAHABNAKUA1wYYB5kAHgBNAKQABQNuBpkAHgBMAKYADw4WBZkAHgBLAKgAQgtnBJkAHQBLAKoASAG2A5kAHABMAK0AOwYDA5kAGgBMAK8AiwYDA5oAGgBMAK8AmAG2A5oAGgBMAK0A8gpnBJoAGwBMAKoAQQ9uBpoAHABMAKUAsAQMCZkAHgBLAKAAYAQMCZkAHgBMAKAA9QlnCJkAHgBNAKEAiAHAB5kAHQBNAKMAUwfDBZkAGwBMAKcAoAEWBZgAMQBQAKkAkgJnBJgALwBQAKsA9AEWBZgAMQBQAKkAZwXDBZgAMwBQAKcAHg4YB6YAJwBnAKMA4AQYB6QAJwBpAKQAcQQYB6IAJwBrAKQAXQtuBqQAJgBqAKUARg3DBagAJwBmAKYAwwrAB6gAJwBmAKIA5QRTCqgAJwBlAJ0AAgAzDKcAJwBmAJkAFg70CqYAJwBnAJsAZgJTCqQAJwBpAJ0AAgEMCaEAJwBsAKAA9wVnCJ8AJwBuAKEALAjAB54AKABvAKIA9AsYB54AKABwAKMAhAVnCJ8AKABvAKEAaQZnCKEAJwBuAKEA2wZnCKMAKABsAKEA0QX0CqQAJwBrAJwAcgBrDagAJwBnAJcAbAAzDKgAJwBmAJkA6w70CqgAJwBmAJsAxgawCacAJwBmAJ4AtwdnCKYAJgBnAKEAWArAB6YAJwBnAKIA"},g:{n:639,c:[274,242],s:[4096,3076],d:"eAZyBVQASABfAJQAAwhyBVUASQBcAJQAwwhyBVUASQBbAJQAGg9yBVUASQBaAJMAAgALBlUASgBYAJMA+QpyBVQASQBXAJQAugALBlMASQBWAJMAFAELBlIASQBVAJMAeA9yBVAASQBZAJMAuw5yBU8ASQBbAJMAWw5yBU4ASQBcAJMA2wZyBU4ASQBfAJQAEgZyBU4ASQBiAJQAPgdyBU4ASgBfAJQAYwhyBVAASgBcAJQAgQlyBVEASgBaAJQA3wlyBVEASwBaAJQAVAtyBVIASgBWAJQA+AFyBVMASQBYAJUAIglyBVMASQBbAJQAmgFyBVQASABaAJUA3AByBVQARwBbAJUAPQpyBVQARwBaAJQAoQdyBVUARwBeAJQAow45BF4AQwBJAJgA2wTXBFsAQwBMAJcAkQPXBFYAQwBRAJcAVA05BFQAQwBTAJgAqw05BFYAQwBRAJgAUw45BFsAQwBMAJgAMw3KB0EATwCnAIwAMQfKB0IATwCmAI0A5Ag3B0IATwCmAI4A3g3KB0EATwCnAIwArQBcCEEATwCmAIwAIwlcCEEATwCmAIsAmwR6CUAATACwAIYAlwvsCEEASQCxAIgAlg1cCEIASACxAIoAXADKB0AASAC0AI0AFAHKB0AASQC0AI0AzAHKB0AASQC0AI0AawRcCEEASgCyAIsAjwLsCD4ASwCzAIkA3wrsCDsASwC0AIgAugB6CToASwCzAIcARgPsCDkASgCzAIkAyAvKBzkASQCyAIwAgQU3BzsARwCwAI4AqwyiBj0ASACuAI8AXQ2iBj8ASwCsAI8ANQY3B0EATACqAI4AiQ7KB0QATACnAIwA/QPsCEQATQCnAIkA6Qd6CUIATgCrAIUATwV6CUEATQCtAIYAIQVcCEEATwCnAIsAzQlcCEIATwCmAIsAywtcCEQATwClAIsAdAxcCEkATwCgAIsAOAo3B1kATQCaAI4ArAI3B1kATACPAI8AxQaXA1oAQAB0AJwAAgDtAFkALQBTALAATwsCAFYAJABWALkAPAoCAFUAIABXAL4AIwkCAFMAHgBZAMAAcQgCAFMAHQBaAMIAswcCAFMAHQBbAMIAVAcCAFMAHABbAMMAEggCAFMAHQBbAMIAlwoCAFYAJQBYALsAbwPtAFkAMgBqAK4AZA7tAF0AOAByAKcAAgDXBFgARwCKAJcAfgzKB08ATwCxAIwATwJ6CUkAUQDIAIYAvAx6CUUAUgDIAIMAYwEFCkQAUwDFAIIADAQFCkMAVADEAIEAiA16CUIAVQDEAIMAwwp6CUIAVgDCAIQAGwN6CUIAVgC/AIYAXQnsCEIAVgC9AIgAzwHsCEIAVgC8AIkAHgrsCEIAVgC9AIgAKAd6CUIAVwC9AIUAUA56CUIAVgC+AIMAFAgFCkMAVQC9AIAA1AQFCkMAVQC/AIEALAIFCkQAVAC+AIIAEg96CUUAUwC9AIMAiQt6CUcAUgC8AIQA3gN6CUkAUQC5AIYAAgB6CUwAUAC0AIcATAzsCFEATwCtAIgA/QzsCFMATwCnAIgASw5cCFAATwCnAIoAzAVcCEMATwCnAIsAdwpcCEIATwCmAIsAdwZcCEEATwCnAIsAIgdcCEEATwCnAIsAqATsCEEAUACnAIkAAAZ6CUEAUQCnAIYAlwUFCkAAVgCmAIEASguMCj0AWQCmAH4Aig6MCjkAWwCnAH0AtAEQCzgAXQCmAHsAzQQQCzcAYACmAHgAWgYQCzcAYgCmAHYA4gcQCzYAZACnAHQAPwoQCzcAZACnAHMAjQgQCz0AYwCmAHQASQMQC1EAYQCpAHoAkwqMCk4AYQCzAH4AwAaMCkwAYwC3AH8AFQsFCkwAZQC7AIAA1QgFCkwAZgC8AIAAlQkFCkwAZgC8AIAAVQoFCkwAZgC8AIAASQKMCkwAZgC8AH8AyQOMCkwAZgC7AH8AiASMCkwAZgC7AH8ACQOMCkwAZgC8AH8A1AmMCkwAZgC7AH4A1AsFCkwAZAC6AIAARwWMCkwAZAC5AH8ABAaMCkwAYgC4AH8AeweMCkwAYQC2AH8ANQiMCk0AXwCzAH8AkgwFCk0AXQCxAIAARw0FCk0AWwCwAIAA7gIFCk8AWACsAIIAmAh6CVEAVACnAIUAqA3sCE4AUQCmAIgAUwXsCEIAUACnAIkAzQdcCEEATwCnAIsAeAhcCEEATwCnAIsAvQILBkIATACmAJIAUgxyBUsASwCaAJMAAgDzAlYAPgBzAKAAoAXtAFUAMgBmAKwANgTtAFEAMABiAK0A2QntAFAANABoAKkA9QvXBFMASQB/AJUArgtyBUYASwCgAJMAZwMLBkIATACmAJIANA/KBzwAUACnAIwAhALKBzoATwCnAI0A7wOiBjYATACnAJAAmgSiBjUATACnAJAARQWiBjYATACnAJAALwPKBzgATgCnAI0A2gPKBzsATwCnAI0AIQtcCD4AUACmAIsAVwFcCD8ATwCmAIwA1go3B1IATQCKAI4AZwvXBFIARACKAJUABg6XA0wAQgCQAJoApAqXA0oARgCUAJsABwqXA0kATACZAJsApAfXBEYAVACfAJYAQwOiBj8AXACoAJAAjAKiBjUAYACzAJAA8AxyBTMAXwCRAJMAQwl6CSUAbQCTAIUANwkQCxUAfgCfAHQASA8QCxEAhACjAG4A1gwQCxIAggCiAHAAPwKRCxEAhQCjAG0AAgCRCxIAhACiAG4A6goQCzUAYwCIAHMAfA0QCzQAZACIAHAAgAORCzEAZQCNAG0ARQWRCy0AZACTAGwAqACRCysAYQCWAG4AEQSRCyoAYQCXAGwA5gKRCyoAYQCWAG0ArASRCyoAYQCVAGwARQaRCyoAYQCVAGsA3gaRCyoAYQCVAGoArgiRCykAYgCUAGcAswmRCyoAZACUAGUAIguRCy8AaACVAGIAtgyRCzYAawCYAGAAUg2RCzsAagCUAGAAuwuRCz4AagCSAGEAQgGRCz4AaQCRAG4ARgwQCzgAZQCMAHIA2wfKB0YASQCmAI0AhQTKB0YASgCnAI0AhQjKB0cASgCmAI0ALwnKB0cASgCmAI0AAgBcCEYASwCnAIwAMAXKB0YASgCnAI0A2QnKB0YASgCmAI0A2wXKB0UASgCnAI0A4wY3B0UASgCnAI4A3AkLBkUASQCmAJEAEQQLBkUASQCmAJIA8AWiBkUASQCnAJAADQ6iBkUASgCnAI8AuA6iBkUASwCnAI8AMQkLBkYASgCnAJEAmwaiBkcASgCmAJAAWAE3B0cASwCmAI8AAgA3B0YASwCnAI8AAgI3B0YASgCmAI8ArQA3B0UASgCnAI8Ajgc3B0UASgCnAI4Ajgk3B0UASQCmAI4AOQg3B0UASQCnAI4AhgbKB0UASQCnAI0AKwXXBFsASABMAJcAewXXBFsASQBMAJcAywXXBFsASQBMAJcAhArXBFsASABMAJYA+AJyBV0ASQBLAJUA4QgLBlwASQBMAJIA7gGiBlsASABLAJEAPQKiBlsASABLAJEAnQGiBlkASABNAJEAMwrXBFgASABNAJYA3QM5BFgARwBNAJoAsw2XA1cARwBPAJsAOQM5BFcASABOAJoAiwM5BFcASQBOAJoA5gI5BFYASQBPAJoAAA45BFYASABPAJgA5gPXBFcASQBOAJcAVAJyBVcASQBPAJUAxQELBlgASABPAJMAGAILBlkASABPAJMAawILBloARwBOAJMAkAgLBlsARwBNAJIApwJyBVsARwBNAJUAGwbXBFsARwBMAJcAuwbXBGEAQwBKAJcAVwfXBF8AQwBJAJcAigTXBFoAQwBNAJcAOATXBFkAQwBOAJcAawbXBFsAQwBMAJcACQfXBF8AQwBKAJcAIAsLBlAATQBrAJEAjwsLBlAATQBrAJEA/gsLBlAATQBrAJEAbQwLBlAATQBrAJEAKgqiBlAATQBrAJAAmQqiBlAATQBrAJAAbAyMCk8AUQBsAH4AcQF6CU8ATwBtAIcASAQ3B08ATgBuAI8AMQULBk0ATgBxAJIAuwQLBkwATwByAJIAZQiiBk0AUABxAJAAfwDsCE4AUQBvAIoAUwp6CVAAUgBsAIUANAcFCk4AUgBtAIEANQ+MCk4AUgBsAH0AiAAFCk4AUQBrAIMA8gDsCE4ATwBrAIoAlg43B1EATgBoAI4AAgCiBlEATgBnAJEAZAcLBlEAUQBoAJIAbQCiBlEAUgBnAJEAAQvKB1EAUgBnAI0A8gjsCFEAUgBnAIkA9wAFClEAUwBoAIMAAgAQC1AAUwBqAH0A3AwLBlAATQBrAJEACAuiBlAATQBrAJAA2giiBk8ATABsAJAASgmiBlAASwBsAJAA2ACiBlsASQBnAJEA9Q1yBV0ARwBiAJMAbQELBl4ARwBUAJMAcgBMAl0ANgBLAKMAqQsCAFoAIwBOALYAzwgCAFkAGABQAMEA2gUCAFcAEgBSAMcAhAUCAFcADwBSAMoA1gQCAFcADgBTAMsALQUCAFcADwBTAMoAgAkCAFgAGQBSAMAACQftAFoALgBQAKsA4QnXBFwARABOAJYAVQyiBlsASgBSAJAAAg83B1gATQBiAI4AdwjsCFQAUgB3AIkAAgAFClEAWACCAIMA0ANyBVAAXgB/AJQA5geiBk8AYgB7AJAAgwrKB08AZQB6AI0AfwJcCE8AZgB4AIwAAgDsCE8AaAB5AIoA9g5cCE8AaAB6AIoA+gfsCFAAaQB5AIkA/gXsCE8AaQB7AIkAUg7sCE8AagB7AIgAfQbsCE8AaQB7AIkA/AbsCE8AaQB7AIkAdA9cCE8AaAB6AIoAGA1cCE8AZwB6AIsAAQJcCFAAZgB6AIwAewfsCFAAZAB7AIkAqwZ6CVIAYQB5AIYA2gl6CVQAXQB1AIUASQx6CVgAWQBvAIQA4gF6CVsAVQBpAIcAYQHsCFcAUgBqAIoA2gw3B1MATwBrAI4AugQ3B1EATgBrAI8ASw0LBlAATQBrAJEAug0LBlAATQBrAJEAKQ4LBlAATQBrAJEASQ03B1AAUABrAI4A0Q7sCFAAVgBrAIgApQcFClAAXQBrAIEAZgmMClAAXwBqAH8AbwGMClEAXwBpAIAA3AGMClMAXwBpAIAA3AyMClUAYQBoAH4AtA2MClYAYQBnAH4ASA2MClUAYQBoAH4AHw6MClMAYQBnAH4ASgEQC1IAYwBmAHwAZQQQC1wAZQBkAHoA3AAQC10AaABqAHwA1QIQC1oAbQBwAHsA7AiMClcAcQB2AH8A+w0FClgAcgB3AIAA8Q4FClgAcgB2AIAAaw8FClgAcgB2AIAAAgCMClgAcgB2AIAAfACMClgAcgB2AIAAdg4FClcAcgB3AIAAQQYFClgAcQB2AIEAuwYFClkAcQB1AIEA9gCMClgAcQB1AIAA9AuMClgAbwB0AH4AXgIQC1gAbgBzAHsAdwUQC1oAbABvAHgABAcQC1sAagBtAHYA6gUQC1sAaABsAHcA9gMQC1sAZQBrAHoAcAAQC1wAYgBoAH0AngMFClcAXQBqAIIAQA/sCFMAVgBqAIgAuA03B1AAUABrAI4AmA4LBlAATQBrAJEABw8LBlAATQBrAJEAAgByBVEASwBpAJUA4wHXBFIASQBrAJcAAQs5BFwARwBXAJkAtAmXA10ARABPAJwAzwPzAlwAPwBMAKAA1AWXA1sAQgBPAJ0AuwE5BFYARQBhAJoAUgLXBFEASQBrAJcAbwByBVEASwBpAJUAUwRyBU4ASABsAJQAwwRyBU4ARwBsAJQA6QzXBE0ARABsAJUAeAzXBEwAQwBtAJUAWQ3XBE0ARABsAJUAyQ3XBE0ARQBsAJUAhQ1yBU4ASABsAJMAhgYLBk8ASgBrAJIA9QYLBk8ASwBrAJIA0AcLBlUARgBhAJIAhwnXBFUAPgBWAJYA4QvzAlUAPABRAJ8AKA2hAVMAPgBYAKQAwwyhAU8AQwBhAKQAFAZMAkoASABpAKIATwyhAUUATgBwAKQAwA6hAUEATwB3AKMAvwlMAj8AUQB5AKEAcww5BD4AWgB7AJgAygM3Bz4AYwB6AI8A+wJcCD4AZgB4AIwA7ws3Bz4AZAB3AI4AdwNcCD4AZgB2AIwA8QNcCD4AZgB2AIwA2gkQC1AAZQBhAHQA4Q4QC00AZgBjAG8AdweRC0kAZwBnAGkARgmRC0YAZQBpAGYASwqRC0QAYQBqAGUACA4QC0IAZABsAHAAdQcQC0QAZABpAHUAdgsQC0UAZABoAHMAeA4QC0gAZABlAHAA1wGRC0kAZABkAG4A3AWRC0gAYwBlAGwA4geRC0kAZQBmAGkAuQqRC04AawBlAGMAUQyRC1UAbQBhAGEA6g2RC1oAawBeAGAATA6RC10AbABcAF4ATAiRC1oAbgBeAGkA4gsQC1QAaABgAHMAtwjXBFQASQBrAJYAAwHXBFQASQBsAJcAcwHXBFQASQBsAJcAOQ7XBFQASQBsAJUAowVyBVQASgBrAJQApgULBlMASQBsAJIAdwuiBlQASQBrAJAAagw3B1MASQBsAI4AugmiBlMASABsAJAAqQ7XBFMASQBsAJUAeQY5BFMASABsAJkAAgA5BFMASABsAJoA6QY5BFMASQBsAJkAcgA5BFMASQBsAJoA4gA5BFMASQBsAJoAwQLXBFQASQBrAJcAGQ/XBFMASwBsAJUAMwVyBVMASgBsAJQAFgYLBlMASQBsAJIA5guiBlMASQBrAJAAJw43B1MASQBrAI4Adg8LBlMASABrAJEAiQ/XBFMASABsAJUARwjXBFMASABsAJYAxwOhAVkAPwBbAKYAZAChAVkAPwBcAKcAxAChAVkAPwBcAKcAAg7tAFgAPgBeAKgApAKhAVYAQQBfAKYA2g7tAFUAQQBgAKcAPg/tAFUAQQBgAKcADwztAFQAQQBgAKgAnw3tAFQAQgBfAKgAqgvtAFIAQgBhAKgARQrtAFEAQgBhAKkAcwztAFEAQwBgAKgA1wztAFEAQwBgAKgAOw3tAFEARABgAKgAAgChAVQARABeAKcABwOhAVYAQwBcAKYAZwOhAVYARABcAKYAYAahAVgAQwBaAKYAJgShAVgAQgBbAKYAhQShAVgAQgBbAKYA5AShAVgAQQBbAKYAQwWhAVgAQABbAKYAogWhAVgAQABbAKYAAQahAVkAPwBbAKYAiQvzAloAQQBUAJ8AXAxMAlsAQQBTAKEA3Q2hAVoAQQBUAKQAPwmhAVkAQQBVAKUAhA2hAVkAQQBVAKQAdgPzAlkAQQBVAKAAJgnXBGEATgBdAJYAMAPXBGIATgBdAJcAhQI5BGIATgBdAJoAUgmXA2AATgBeAJwAUQ2XA18ATgBeAJsA8gw5BF8ATgBeAJgAqgrtAE4AQwB8AKgAKgvtAE4AQQB8AKgAWAntAE4APwB9AKkAXQftAE8APwB8AKoAXAjtAFAAQAB6AKoAIAXtAE8AQAB8AKwA7gLtAE0AQQB9AK4AWQDtAEkAQgCBAK8ABA4CAEgAQgCBALAAiQ4CAEcAQgCBALAADg8CAEYAQQCBALAA3gDtAEcAPwCAAK8AYgHtAEcAPQB/AK8AagLtAEYAPgCAAK4A5QHtAEUAQACBAK4AnATtAEcAQgCAAKwACgbtAEoAQgB9AKsAiwbtAE0AQwB6AKsA2gjtAE4ARAB6AKoA3QftAE4AQwB7AKoAcQk5BF4ATgBgAJkA7AiXA10ASwBiAJwA2AihAVwAQwBjAKUAmg0CAFkANgBmALIAMAYCAFgAIgBqAMYAuAMCAFgAEwBgANQAKgICAFgADQBdANoAeAQCAFgAFwBaAM8A9wYCAFkAIQBZAMQA8woCAFoAKgBYALsAZAwCAFoAMQBXALQAkw8CAFsANABXALAA3QPtAFwANgBVAK4AvwwCAF0AMQBUALMAngYCAFwAHwBVAMUA6gICAF0ACwBTANoAwQACAF0AAwBTAOQAZgACAFwAAQBXAOcAAgACAFkAAgBgAOcAQQMCAFQAEQBzANgAFw0CAFIANgB/ALIAOg1MAlAARwCCAKAALQXzAk8ARwCBAJ8ANgzzAk8ARwCBAJ4AuwzzAk4ARwCBAJ4AQA3zAk8ARwB/AJ4Aww3zAk4ARwB/AJ4ARg7zAk4ARwB/AJ4AsAOXA04ARwB/AJ0AhACXA04ARwB9AJ4AyQ7zAk4ARwB+AJ4ASw/zAk4ARgB+AJ4AAgCXA04ARgB+AJ4ABQGXA08ARQB8AJ4ATgnzAk4ARQB9AJ8ASw9MAk8ARAB7AKAAwghMAlAARAB7AKEAQghMAlEARQB8AKEAbANMAlIARQB7AKIAQQlMAlQARwB6AKEAzwnzAlgASQB2AJ8APQeXA1sATABzAJwApAg5BF0ATgBkAJkADAk5BF4ATgBhAJkA1Qk5BF4ATgBgAJkAOQo5BF4ATgBgAJkAhQiXA1wATQBjAJwAygHzAlcASwBoAKAAOAVMAlMATABqAKIANgLzAlEATgBoAKAAtAeXA1AAUQBlAJwAUgE5BFAAVABlAJoAOAg5BE8AVQBoAJkAyQc5BE4AVQBrAJkAWQc5BE8AVQBsAJkAkADXBE4AVgBvAJcA3QyXA00AUwBwAJsAUwFMAkoATgCFAKIARwehAUoATQCDAKUA3AFMAkoAUACCAKIAwA1MAkwAUgCAAKAAsgXzAkwAUwCAAJ8ANgbzAkwAUwCAAJ8AugbzAkwAUwCAAJ8APgfzAkwAUwCAAJ8AwgfzAkwAUwCAAJ8ARgjzAkwAUwCAAJ8AygjzAkwAUwCAAJ8ApwTzAksAUwCCAJ8ARA5MAkwAUgCAAKAAvgdMAkwAUQCAAKEA6AJMAkwAUACAAKIAUQuhAUwATgB/AKQAVQihAUwATQB/AKUAJAGhAU0ASwB+AKYApgGhAU4ASgB8AKYAJgKhAVAASQB6AKYA1AuhAVQASAB3AKQAeQDzAlkASwBzAKAAHQiXA1wATQBkAJwAIAI5BF4ATQBhAJoAnQo5BF4ATgBgAJkAPApMAlYARwBqAKEA1gkCAFYALABiAL4AiwICAFUAEgBbANoAzQECAFUAEQBZANsAcwECAFIAFQBWANwAGAECAFIAFQBXANwAHAQCAFQAGwBYANMA+wsCAFYANgBlALQAqgpMAlYARwBqAKEAXgALBmEAUwBYAJMAQwGiBmEAVgBWAJEAaA83B10AWQBWAI4AbAvKB1kAWgBYAI0AAgDKB10AWQBWAI4AKQU3B2EAVwBUAI8ANQgLBmEAVABXAJIAmwpyBWEAUQBaAJQAOwFyBWEAUABbAJUAXAs5BGAATQCRAJgAJwaXA1cATQCaAJwAmAmhAUwATQClAKQAgQZMAkQAUACsAKEALgQ5BEYAWQCpAJkARQeiBlEAYgCdAJAAhgoLBlYAXQCWAJEA1ArXBFsAVgCPAJUAHwTzAmQAUwCEAJ8AyA5MAmkAUgB/AKAA9gU5BGsAWQB/AJkA8Qs5BGwAWgB+AJgARwNyBWkAXgCFAJQAPwM3B2YAYwCHAI8AZAs3B2UAZACHAI4A0AuXAzoATQCDAJsAVwyXAzwATgCCAJsAIw+XAz0ATgCDAJoAmg6XAzwATACFAJoAKAOXAzwASQCEAJ0AswxMAj0ASQCDAKAAYgJMAj0ASgCCAKIAygqhATwASwCDAKQAzgehATsATACDAKUAvgahATkATQCFAKUAQQqhATgATgCFAKQANQ6hATcATwCHAKMAMQdMAjgATgCJAKEAwQBMAjgATACOAKIAPAuXAzcASQCQAJsA8A45BDgASQCQAJcA2wQ5BDoASACNAJkAbAU5BDoASwCGAJkAnASXA1oARwBkAJ0ABAWXA1oARwBkAJ0AMwSXA1oARwBlAJ0AhQGXA1kARgBmAJ4AtQrzAlgARwBnAJ8ASQrzAlcARwBoAJ8A8ADzAlYARwBpAKAAXQHzAlUARwBpAKAAGAtMAlUARwBpAKEA6wNMAlMARwBrAKIAWgRMAlMARwBrAKIAyQRMAlMARwBrAKIAOw+hAVIARwBtAKMAAgBMAlMARwBsAKMApgVMAlUARwBqAKIAhQtMAlgARwBoAKEA8QtMAlgARwBnAKEAogLzAlkARwBmAKAADAPzAlkARwBmAKAAIAvzAloARwBlAJ8A7wGXA1oARwBlAJ4AWAKXA1oARwBkAJ4AbAWXA1oARwBkAJ0AwAKXA1oARgBkAJ4A"},a:{n:519,c:[294,253],s:[4096,2092],d:"mAwJBnUASQBSAI8A2ACdBnEASwBTAI4AQQwJBm0ASwBTAI8ARA0JBm0ASgBPAI8Alw0JBnAASwBLAI8AhAGdBnQASwBJAI4AHAKdBnkASgBGAI4AMg4JBn4ASgBCAI8AlgJyBX4ASgBCAJMABwvYBHwASwBFAJQAcwrYBHsASwBGAJQAswFyBXgASwBKAJMA9ghyBXMASwBPAJIACwFyBW8ATABSAJMAAgByBWwATABVAJMAWwByBW0ASwBUAJMAYQFyBXEATABOAJMALQpyBXcATABGAJIAvQpyBXwASwA/AJIAdQ9yBX0ASwA9AJEAfQgJBnwASgA/AJAANggJBnoASQBDAJAA5g0JBngASQBIAI8ALwGdBnYASABRAI4ARww7BHYARgBFAJcAsws7BHUARgBGAJcA/Qs7BHUARgBGAJcAkAw7BHYARgBFAJcA2Qw7BHYARgBFAJcAIg07BHYARgBFAJcAKA+bA3oARQBbAJkAGwibA3sARQBaAJoAeQibA3sARQBaAJoAhw+bA3oARQBbAJkAAgA7BHkARQBbAJkAYQA7BHkARQBbAJkAngovB3IAUwBNAH4ApwkvB2sAUQBUAIAAWQ6dBmUATgBYAIgAYQqdBmMATgBcAIoA/wmdBmEAUABeAIoAwQqdBmMAUABcAIoA+AAvB2cAUQBaAIcAwwUvB28AUgBTAIMA/wkvB3cAUgBOAIAAuAcvB3oAUQBMAIIAVgEvB3IAUABWAIcAIQudBm0ATgBcAIoApwOdBmwATABfAI0A3AsJBmoATQBhAI8AdgsJBmkAUABiAI8A3wKdBmoAUgBgAI0AgQudBm4AUgBbAIoACQIvB3UAUwBTAIcAGgYvB3oAVABKAIMAUQovB3gAVQBJAH8AzApPAngAQgBQAKEAgQ1PAngAQwBQAKAA1Q1PAngAQwBQAKAA0AxPAnIARABXAKAAsQlPAm0AQwBdAKEAEgpPAm4AQwBdAKEAPAdPAnAAQgBbAKIAAgD4AnAARQBXAJ8AhwVPAnUAQQBRAKMArAufAXgAPQBXAKgAmgGfAXcAOQBWAKwAHQ/oAHgAOQCLAKwAaQnoAHoAOQCJAK0A2wjoAHoAOQCKAK0A9gnoAHoAOQCGAK0AgAroAHoAOQB+AK0AAgCfAXoAOQB1AKwAAgvoAHIAOAB1AK0AewvoAG4AOAB1AK0AbAzoAG4AOABzAK0A9AvoAG8AOAB0AK0ADgfoAG8AOABzAK4AlgboAG8AOAB0AK4AbAToAGkANwBoAK8A4wzoAGgAOQBoAK0ArgifAWgAPABmAKkAEwJPAnAAQABbAKQAcwpPAnQAQgBVAKEAwAA7BHoARQBbAJkAfgE7BHoARgBZAJkAAgDYBHoASgBTAJYA2QnYBHgATgBLAJQAlQ5yBXUAUgBLAJEAXQD4AnMARQBOAJ8AZgOfAXIAOQBPAKsAKAHoAG4AMQBUALMAGwoCAF8ALQBjALcA3QgCAFUAKgBsALoAxgYCAE8AKAByALwAtwUCAE8AJgBxAL4A9AQCAFUAJQBrAL8AYwUCAHAAJQBQAL8A4AsCAHkALgBHALUAIwFPAncAPgBRAKUAvQL4AnQARABnAJ4AEAVyBXIAUAB8AJIAzQNyBW8ATwCfAJIAIgNyBW0ATgCnAJIAlQvYBG0ATQCiAJMAOwzYBG0ATQChAJMAcARyBW0ATgCcAJIA4AzYBG0ATQCXAJMAhQbYBG4ATACPAJQAGAfYBG4ATACKAJQApgfYBG4ATACIAJQAMgjYBG8ATACIAJQA6wLYBG8ASwCJAJUAXQLYBHEASwCKAJUAYQc7BHIASwCMAJcAaw07BHQASwCNAJYA0AY7BHYASgCNAJcA8Qc7BHgASgCKAJcA/A07BHkASwCFAJYAfwg7BHoASgB8AJcAhQ47BHsASgByAJYAdQk7BHsASQBpAJcAAg6bA3oARgBiAJkAaA6bA3oARQBcAJkAHwE7BHoARQBbAJkA1wibA3EAQwBZAJoA1gGbA2wAQQBYAJwA4gP4AmIAPwBYAJ4AKA34Al8APwBYAJ0APgT4AmIAPwBXAJ4AvwCbA2cAQQBZAJwADgSbA28AQgBYAJsAkQmbA3UARABYAJoANAmbA3cARABZAJoAigAvB18AUQBqAIcA+w47BF4ASABrAJYAPwebA10ARwBrAJoArgebA1sATABpAJoA/wg7BFsAUwByAJcAfgoJBlkAXQB7AI8AAgAvB1IAaACEAIcAeAadBkgAcQCOAIwAWAEJBkEAbQCRAJAAsgYvBzYAewCXAIIAww4vByEAigCmAHMArQC6BxsAjgCnAG8AAgC6BxsAjQCnAHAAWAG6BxoAjwCtAG4ACQK6BxwAjwCrAG4A4gedBnMATABYAIwAgwedBnEATQBbAIwACgSdBm0ATQBfAI0AQwOdBm0ATABgAI0AbQSdBnAATQBcAI0APgidBnMATQBYAIwAmgidBnMATABYAIwAhwWdBnMATABXAI0Aiw1yBXIATABYAJEAdA/YBHIATABYAJMAug7YBHIATABZAJMAKwdyBXIATABZAJIAPgQJBnIATQBYAJAAbQZyBW8ATQBcAJIACQZyBWwATgBgAJIAagxyBW0ATQBgAJEAzgxyBXEATgBcAJEAbQIJBnMATgBZAJAAygIJBnMATQBZAJAAJwMJBnMATABZAJAAewCdBnIATABZAI4AzQSdBnIATABZAI0AKgWdBnIASwBZAI0AowmdBnIASwBYAIsA9QM7BHYATABAAJkAtgabA3YATABBAJsA+wabA3cATABAAJsAeQ2bA3cASwBBAJoARQY7BHcATABCAJgAzwHYBHYASwBDAJYATQJyBXUASwBFAJMA5A5yBXQASwBGAJEAlwlyBXMASwBHAJIAZgU7BHMASwBIAJgALQObA3IASwBJAJwARQX4AnIASwBJAJ4AkgX4AnIASwBJAJ4ALAb4AnIATABIAJ4A3wX4AnIATABJAJ4AOw/4AnIASwBIAJ0ALg2bA3MATABHAJoAsgU7BHMATABGAJgAhwHYBHQASwBEAJYA3AJyBXUASwBCAJMAdwpyBXUASgBCAJIAUAvYBHUASgBBAJQAiwY7BHUASgBBAJgAvg2bA3UASgBAAJoA/AqbA20ARQBNAJoATQubA20ARQBNAJoAngubA20ARQBNAJoA7wubA20ARQBNAJoAQAybA20ARQBNAJoAkQybA20ARQBNAJoA9gUJBnAASgBSAJAA5w1yBW8ASgBTAJEAPg5yBW8ASgBTAJEATAYJBnAASgBSAJAAogYJBnAASQBSAJAA+AYJBnAASQBSAJAAOAsvB3UAVQBEAH0AZQ+dBnYAUgBDAIgALg9yBXYAUQBDAJEAvQrYBHQAUgBGAJQApQXYBHIAUwBIAJUAAQJyBXIAUwBIAJMA4gWdBnMAVABHAI0AewMvB3cAVgBEAIYApggvB3cAVQBEAIEA7wovB3YAVABFAH0AwwMvB3QAUwBHAIUALQadBnQAUQBHAI0A4glyBXQAUABHAJIAKArYBHQAUQBHAJQA9ADYBHUAVABGAJYA8QXYBHQAVQBHAJUA7AcJBnQAVQBGAJAAMAydBnQAVgBGAIoAaAYvB3MAVwBGAIMAOQwvB3MAVwBGAHwAnQhyBWQATgBVAJIAQghyBWIATgBXAJIAzQZyBWAATgBaAJIA/A3YBF8ATgBcAJMAvgjYBGAATQBdAJQAeAPYBGIATQBeAJUAHwnYBGQATQBdAJQAOwTYBGUATABaAJUA4gk7BGYASwBaAJcAzQWbA3IARwBRAJsA8gT4AnIARABPAJ4AFAn4AnMARAB2AJ0Ajgn4AnQARABxAJ0AAwr4AnMARABwAJ0Adwr4AnMARABqAJ0A5Qr4AnQARABiAJ0ASwv4Am8ARABfAJ0Argv4AmsARABcAJ0ADgz4AmkARABbAJ0AbQz4AmkARABaAJ0Ahw/4AmkARQBbAJwAYQCbA2kARQBaAJwAAgCbA2kARQBbAJwAlA74AmcARABVAJ0AHgWbA2cARgBUAJsAyA6bA2EASQBcAJkA2gPYBF8ATABdAJUAXA7YBGAATQBaAJMAmgQJBnAASgBTAJAA8QQJBm8ASwBTAJAA9gidBmwAUABVAIwAtQ6dBmkAVQBVAIgAsAEvB2YAVwBVAIcAxQSbA2UAQwBVAJsAQgjoAGYAMABTAK4ALAYCAGgAIABRAL4AUwQCAGEAGABYAMYAQAMCAF4AEgBaAMwAFAICAF0ADgBbANAAWAECAF0ADABbANIAtwECAF8ADQBZANEAngMCAGwAFABMAMoA9gXoAGoALgBOAK8ATgcJBmsASwBOAJAAWQgvB3AAWABJAIEACAgvB3EAVwBNAIEATQcvB3EAVQBnAIIABQMvB3AAVQByAIYA8wtyBXAAVABzAJEAegtyBXEAVQB1AJEAkAVyBXIAVQB1AJIAAAtyBXEAVgB2AJEA/QoJBnIAVwB1AI8AZgKdBnIAWAB1AI0AAw8JBnIAVwB1AI4AfA8JBnIAVwB1AI4AAgCdBnIAVwB1AI4ACgedBnMAVwB1AIwA4A2dBnMAVwB1AIgAbwQvB3UAVwByAIMA5QQvB3YAVwBuAIMAVwUvB3cAWABoAIMADgQvB3kAWABdAIQADg+dBnkAVQBTAIgA4AudBngAUgBMAIoATwmdBnQAUABQAIwA7gwJBnIATABSAI8ASAUJBnAASgBTAJAAnwUJBnAASgBTAJAAag87BGoAQgBWAJYASwM7BGgAPgBWAJkA4A34AmUAOABWAJ0AmQT4AmUANgBVAJ4AOg74AmUAOABWAJ0AagSbA2YAOwBXAJsAuAQ7BGoAQABVAJgAgAnYBGwARABVAJQAswByBW0ARgBUAJMAWQDYBGMARwBMAJYApQM7BGIAPgBMAJkAeAFPAmQAOwBLAKUAKAefAWQAPwBPAKoAzgafAWEARgBWAKoAAgBPAlcATgBkAKUAPQlPAk0AVQBwAKEAOQQ7BEUAWgB7AJgANA6fAT8AVwCCAKYAOAL4Aj4AXwCBAJ4Aew3YBD4AagB9AJMA/gkJBj4AbgB8AI8A7QEJBj4AbQB8AJAAdwkJBj4AbgCDAI8AeA4JBj4AbwCHAI4A2wE7BGUATABYAJkA7QmbA2YATQBYAJoASQqbA2YATQBYAJoANwI7BGYATABYAJkAQAo7BGUATQBZAJcAmQTYBGUATABZAJUAiAdyBWUATABZAJIAhAMJBmUATABZAJAALg1yBWQATABZAJEAnQo7BGQATABZAJcAHAGbA2QASwBZAJwAKAP4AmQASwBZAJ4Aywz4AmQATABZAJ0AhQP4AmQATABZAJ4AhA34AmUATQBYAJ0AeQGbA2UATABZAJwAkwI7BGUATQBYAJkAVws7BGUATQBYAJcA9gTYBGQATABZAJUA5QdyBWQATABZAJIA4QMJBmQATABZAJAAFw/YBGQASwBZAJMA+go7BGQASwBZAJcA7wI7BGUASwBYAJkAdgWbA2kARABTAJsAMgKbA2oARQBSAJwAiAKbA2sARQBQAJwA3AKbA2wARQBNAJwA7Q74Am0ARgBKAJ0A4gybA24ARQBIAJoAPgHYBG8AQwBFAJYAPAbYBG8AQQBFAJUA/AU7BHAAQABFAJgAIgabA3AAPwBGAJsAywj4AnEAPgBFAJ4Axw5PAnEAPgBGAKAA8whPAnEAPgBGAKIAcwZPAnIAPgBEAKMAWw9PAnIAPwBFAKAAUAH4AnEAPwBGAJ8AxAb4AnAAQQBHAJ4AqQDYBG4AQwBHAJYA0QGdBm0ARQBHAI4AoAcJBmsARgBIAJAASQlyBWoARgBKAJIAUwXYBGkARQBOAJUAEQU7BGgARQBRAJgApQqbA2gARQBTAJoADwf4Am4AQABGAJ4AWQf4Am4AQABGAJ4Aowf4Am4AQABGAJ4A7Qf4Am4AQABGAJ4ANwj4Am4AQABGAJ4AgQj4Am4AQABGAJ4AZgDoAG8AKwBdALMAmQ0CAHAAKgBdALQA+g0CAHAAKgBdALQAxwDoAG8AKwBdALMA1QwCAG0AKwBeALQANw0CAG0AKwBeALQAeQ5PAmsAPgBKAKAAGQ+fAWoAPABMAKYA9AGfAWgAOgBOAKwAzA7oAGgAOgBNAK0AewefAWgAOwBNAKoAmQ2fAWkAPABMAKcApghPAmsAPQBJAKIAeAb4AmwAPgBIAJ4AbAabA24APQBGAJsAEQ9PAnEAOwBGAKAAKgZPAnMAOABFAKMABASfAXQANABEAKsATgPoAHAAMgBHALAApALoAG0AMwBJALEASAboAGsANgBKAK8AzAefAWsAOQBKAKoAHANPAm0AOgBIAKQAxgObA3AAPQBEAJwAFgLYBHEAPwBDAJYAegObA20APwBIAJwAzAqfAXoAMwBJAKkAMAqfAXoAMwBKAKkAfgqfAXoAMwBKAKkAGQufAXoAMwBGAKkAYwufAXkAMwBFAKkAGgifAXgAMgBGAKoAZAifAXcAMgBGAKoA8gyfAXYANABFAKgATASfAXcAMQBDAKsAmQPoAHQAKwBEALAAMQsCAHUAJQBLALYAtwICAHkADQBBAM0AFAECAHsABwBAANQAcwICAHwADABAAM8ArwQCAHwAFwBBAMQATQkCAHwAIABBALoA1wkCAHwAIABAALoAkgkCAHwAIABBALoAPAcCAHwAHwBCALsAggcCAHwAHwBCALsADggCAHwAHwBBALsAUwgCAHwAHwBBALsAmAgCAHwAHwBBALsAgQYCAHwAHABBAL4AyAcCAHwAHwBCALsAKwwCAHwAJgBDALUA4QPoAHsALABDALAAuQOfAXoAMQBHAKsACA8CAGwAKwBgALMAcgwCAG0AKgBfALQAgAsCAHAAKgBcALUAggoCAHMAKQBYALcA3goCAHgAKABPALcAWw4CAHsAKwBEALQAmQjoAH8AMQA+AK4AaANPAn8AOwA/AKQAMQxPAn8APgA/AKEAZQtPAn8APgBAAKEAqQtPAn8APgBAAKEAIAtPAn8APgBBAKEA7QtPAn8APgBAAKEAKAToAH8ALwBAALAA/AICAIAAEwBAAM0AvwACAH4ABwBRANsAAgACAHkAAQBZAOIAXwACAHUABABcAOEA7gMCAHIAHwBhAMcAeAmfAXAAPgBbAKkA1wmfAW4APgBVAKkABwyfAW0APwBQAKgAWwyfAWwAPwBJAKgAqAyfAWsAQABGAKgA6Q2fAWoAQABHAKcAaQ+fAWkAQQBIAKYAxwFPAmkAQQBIAKUAzwJPAmgAQgBJAKQA3AVPAmgAQwBKAKMAVwhPAmcAQwBLAKIAKQ5PAmcAQwBMAKAAAAH4AmcARABMAJ8ArwD4AmYAQwBNAJ8AKw1PAmYAQQBSAKAAdAxPAmcAQABYAKAAkwSfAWcANgBeAKoA2AToAGgAMABhAK8A4AHoAGoALQBiALEAow4CAGsAKwBhALMAbA8CAGwAKwBgALMAAgDoAGwAKwBgALMA8QLoAG8AMQBZALAAPQXoAG0AMwBZAK8A3ACfAWYAOABbAKwATw3oAGMAOABcAK0AOwGfAWUAOABbAKwAbg7oAGoANgBaAK0AmgXoAG8AMgBYAK8ARgLoAG8ALwBaALEAgAHoAG8ALQBcALIAuwZPAnsASQB9AKIAPgRPAm8ASQCJAKMAqwNPAmoASgCPAKMAmgH4AmQATgCaAJ4AtwAJBmkAWgCdAJAAYAIvB28AZAChAIYAegydBm4AXQCrAIkAAgAJBm8AVgCxAJAAwAgJBnIAVgCzAI8AKQ2dBnIAVgCzAIgA7ggvB3AAXgC1AIAAgAsvB3AAYgC1AHwAgwwvB2wAZwC5AHcAQA0vB2gAaAC9AHYAAQ4vB2cAawC+AHMARgKfAXUANABcAKsArw3oAHUANABcAK0ADw7oAHYANABbAK0AhQfoAHcAMwBbAK4A5AfoAHgANQBaAK4AtAWfAXgANQBaAKoAagBPAngANABZAKUA+gdPAngANABZAKIAKwVPAnkANQBYAKMAxwBPAnkANQBYAKUAOw2fAXcANQBaAKcAVQWfAXYANABbAKoApgKfAXUANQBcAKsAewCfAXUANQBdAKwA9QSfAXYANQBcAKoAEgafAXgANABaAKoAcAafAXkANQBaAKoAcgJPAnkANQBZAKQApA9PAngANABaAJ8AmwdPAncANABbAKIAywRPAnYANQBcAKMAug6fAXYANABbAKYAGAmfAXUANABcAKkABgOfAXUANABcAKsA"},c:{n:453,c:[426,279],s:[4096,4328],d:"NwOCCH4APgDFAMwACwlSCX8APgDDAMsA0glSCX8APgDDAMsAIwghCoAAPgDCAMoA6QghCoEAPgDBAMoAXAchCoEAPQDDAMoAvQHvCoEAPQDEAMgA9ADvCoEAPQDFAMgARwu7C4AAPgDGAMQALwvvCoAAPgDGAMYA0wNMDX8APwDHAMAAngRMDX8APgDGAMAAuwhMDX8APgDEAL8AgwlMDX8APgDDAL8AOgS7C34APgDEAMUAlAYhCn4APgDEAMoAuQquB34APgDEAM0A7gmuB30APQDHAM0AngGCCHwAPQDJAMwAIAmuB3wAPQDKAM0AAgCCCHwAPgDKAMwA0ACCCHwAPgDKAMwAcwdSCX0APwDJAMsAawKCCH0APgDIAMwAkgWCCIEAPADEAMwAWgaCCIEAPADEAMwA6QeCCIIAPADCAMwAdQmCCIIAPADBAMwArwiCCIIAPADCAMwAIgeCCIEAPADDAMwAAASCCIAAPADFAMwAyQSCCIAAPADFAMwAWgNSCXoAPQDOAMsAAgAQDnoAPQDOAL4AhgYQDnoAPQDOALwA1AAQDnoAPQDOAL4AogZSCXsAPQDNAMsALARSCXsAPQDOAMsA/gRSCXsAPQDOAMsA0AVSCXsAPQDOAMsAVAvSDl4ASgDrALAAnwbSDl4ASwDrALMAYwoQDl4ARwDsALoApQqFDF4ARQDsAMEA8ATvCl4AQwDtAMcAPwrvCl8ARgDsAMYAVwq7C18ARQDsAMQA8wCFDF8ARwDsAMMAAgCFDF8ASwDtAMMAgAK7C18ATwDtAMUAAgDvCl4ASgDuAMgA2A2CCF4ARADuAMsA0Q1SCV0AQADvAMoA/QPvClwAPgDvAMcAEwJMDVwAQQDvAMAAWAcQDlsAQADwALsACwLSDlsAQADvALcAMg3SDlsARADvAK8AVwyND1sARwDvAKgA/QI/EFsASgDuAKMACwI/EFsATgDuAKQAGw6ND1wAUQDtAKcA3QiND10ATwDsAKsAVQKND10ATADsAK4AywWND14ATgAEAawASwrSDl4ATgAFAbAAAgDSDl4ASgAGAbcA0g5MDV4ASAAGAb4Aug27C14ARwAHAcMAxQ67C18ASQAGAcMAiQ6FDF8ASQAFAcAAAgBMDV8ASgAFAcAACwFMDV8ATgAEAcAAwwWFDF8AUgACAcIAOQnvCl4ATAACAcYArwohCl4ARgABAckA9w0hCl0AQgAAAcgAfAC7C1wAQAAAAcUAuAdMDVwAQgD/AL8A1wsQDlsAQgD/ALkA/wPSDlsAQgD/ALUAxwOND1sARgD/AK0AAgA/EFsASQD/AKYA9AQ/EFsATAAAAaEA7wM/EFsAUAABAaIABQE/EFwAVAACAaQAUQuND10AUgACAagA1QeND10ATwAEAasA9wyuB3cAPQDRAMwAoQ6uB3gAPQDOAMwAQAhSCXkAPADHAMsAgAwhCnoAPADEAMkA+QvvCncAOgDGAMYAlQuFDHMAOgDIAMEABgNMDXEAOQDJAMAAcQO7C3gAOgDFAMUAyg6CCHkAPgDbAMsAVgm7C3cARgD9AMQAZgQQDnYATQAMAb0AVQMQDnUATQANAb0AdgUQDnUATQAMAb0AsAxMDXQATAANAb4AwQ1MDXMATAANAb4AqgZMDXMASwAKAb8AnQmFDHMASQAEAcEAgAG7C3MARQD8AMUA+w4hCnQAQgDxAMgAxA5SCXUAQADlAMoAAgAhCnUAPwDdAMoAAgBSCXYAPgDVAMsAzA2uB3cAPQDRAMwAKgQhCnkAPQDKAMoAvAEhCnkAPQDMAMoAhwJSCXkAPADPAMsAswFSCXkAPADQAMsAjAIhCnsAPQDLAMoAwwzvCn4APQDAAMYALgkQDngAOgC1ALsASgpMDXEANgCtAL8AyQaFDG4AMwCxAMIAfgeFDG4AMwCtAMIAdQOFDG4AMgCpAMMAIgSFDG4AMgCoAMMAEQy7C24AMQCtAMQAAgW7C24AMACyAMUAwwKFDHEAMgCuAMMApgEQDnkANwCoAL4AaAVMDXsAOwC8AMAAtAshCnoAPwDIAMkAWwMhCnkAPgDLAMoA+AQhCnkAPQDKAMoAxgUhCnkAPQDKAMoA2wBSCW8APADUAMsA4wAhCnAAPQDVAMoA4QXvCnEAPQDYAMcA4wGFDHEAPwDcAMMATAgQDnIAQwDeALsAQwzSDnMASwDrALAADAHSDnQARwD7ALcASg4QDnQARgAKAbcAAgXSDnQASQAZAbQALwGND3YAUAAiAa4AAgCND3gAUAApAa4AfwtMDXoATwAtAb4AnwxSCXwATQAuAcoAqAyCCH4ATAAsAcsA8AeuB34ASgAsAc0AKwKuB38ASQArAc4AfQCuB38ASAArAc8ACg3WBn8ARwArAdAAOQrWBoAARgAqAdEA1gkVBZcAPQB2ANoAfQD5BZYAPQB2ANkAfAX5BZUAPQB3ANgAYgj5BZQAPAB5ANcAXggVBZMAPAB6ANoA1gQVBZMAPAB7ANsA3AgVBZQAPAB6ANoA3wcVBZQAPAB7ANoABQT5BZUAPQB6ANgAgwT5BZYAPQB5ANgAWwn5BZgAPQB3ANcAjw35BZkAPQB1ANYAbgTWBpsAPQByANQAEQbWBpwAPQBwANMAxgnWBp0APQBvANIA1gL5BZ4APABvANkAsgYVBZ4APABvANsAygUVBZ4APABwANsAPgYVBZ4APABwANsAVQUVBZ4APABxANsANAwVBZwAPQBzANoAvAsVBZsAPQB0ANoAygoVBZoAPQB1ANoAQwsVBZkAPQB1ANoADw8VBZcAOwB3ANkAlw0VBZQAOwB6ANkAFQ4VBZMAOwB6ANkAkw4VBZUAOwB4ANkA6QH5BZoAOwB0ANkAIg0VBZ0AOgBxANoAYQL5BZ4AOwBxANkAqwwVBZsAOgBzANoA1gn5BZcAPQBzANcABQyuB5MAPQB2AM0AAAeuB5MAPAB2AM4AfwyuB5YAPQB0AM0AOwv5BZoAPQByANcAsQv5BZsAPQByANcAJwz5BZsAPQByANcAnQz5BZsAPQBxANcAygSND5QATgB9AK0AjgfSDpIATgB/ALMA+wpMDZEASwCAAL8AmQpSCZEASQCAAMsAfAWuB5EASQCAAM4AJAyCCJEASwCAAMwAgQuuB5EASgCAAM0AHQtSCZIATACAAMsAvQbvCpMAUAB/AMcAwgy7C5QAUwB+AMQALwohCpYATQB8AMoArAGuB5cASAB7AM8AhQHWBpgAQwB6ANQAAwLWBpgAQQB6ANQAGAzWBpYAQwB8ANEArgkhCpUAQgB9AMoAig2FDJQAQgB+AMEAEQjSDpQARgB9ALMATgqND5MASQB+AKkA0AqND5QATAB9AKkAzQmND5QAUAB9AKsA0waND5QAUwB9AKwASwWND5UAUQB8AK0AVAeND5QATwB9AKwA/gLSDpQAVAB9ALcA2gwQDpIAVQB/ALgAUwsQDpEAUQCAALoAaQa7C5EATwCAAMUAhQLvCpEATwCAAMgANw7vCpEAUQCAAMYAQAfvCpIAUAB/AMcA7Qa7C5IAUgCAAMUABw2FDJMAVgB/AMEA1AIQDpUAWQB9AL4AcQe7C5YAUgB8AMUAoQtSCZcATAB7AMsA7w7WBpgARwB6ANAAbQ/WBpgARQB6ANAAAAauB5YARgB8AM4AwwfvCpUARQB9AMcAUgIQDpQARQB+AL4AJQ7SDpQASgB9AK8ARQOND5MATQB+AK4Apg7SDpQAUAB9AK8AygnSDpQAVAB9ALEAkgjSDpQAWAB9ALIAHwbSDpUAVwB8ALQAfwPSDpUAVAB8ALYA9wD5BZcAPQB1ANkAAgD5BZUAPAB3ANkAAAX5BZQAOQB4ANgAEg35BZIANgB5ANYAWgkVBZIAMwB4ANoAWwQVBZIAMAB3AN0A3wMVBZEALwB4AN4AUAoVBZQAMwB2ANoA3wj5BZUAPwB4ANcAuw7vCpkAUQB/AMYARAjvCpsAUAB4AMcACQPvCp0ATwB2AMgAwAjvCp4AUAB1AMcAAgC7C58AUQB2AMYAPg/vCp8AUQB3AMYA8Qe7C6AAUgB4AMUAzgSFDJ8AVAB6AMMAgwPvCp8ATwB2AMgAegeuB54ASQByAM4AUAnWBpwARQByANIATQr5BZoAQABzANcA9wX5BZgAPgB0ANgAcAH5BZcAPQB1ANkA/gLWBpYAPgB3ANQAgQLWBpUAPgB5ANQABQHWBpQAPgB8ANQAAgDWBpMAPgB+ANQAhADWBpIAPgB9ANQA4wf5BZAAOwB7ANcAXQ0QDo4ANwB3ALgA5wkQDosAMAB4ALsADA6FDIsAKwB5AMEAsAiFDIwAKgB1AMIATAWFDI4AKQBzAMMARA27C48AKAByAMQAbQi7C5AAJwBxAMUA4gi7C5EAJwBwAMUAKQmFDJIAKQBwAMIA2A0QDpYAMwBuALgAmAzWBpkAOQBuANEAxAr5BZoAPgBzANcAgw75BZkAPgB1ANUA9APWBpcAPgB2ANQAeQPWBpYAPgB3ANQACA75BZYAPAB3ANUAlAXWBpUAPQB5ANMAIAxSCZUAQAB7AMsALwiFDJYARgB9AMIAKAZMDZgATQB+AMAAgAauB50ASQB8AM4AAgCuB6AARwB3ANAAnAuCCJ4ASwCEAMwAYQyFDJYAVgCiAMEAEwnSDo4AZgCzALEASg2ND4gAbwDNAKgA+AU/EIgAdgDfAKEAkAs/EIoAewDqAJwAfgw/EI0AfADtAJsAnwo/EI0AewDtAJwArgk/EI0AegDtAJ0AzAc/EI0AeQDtAJ4AvQg/EI0AeQDtAJ4A2wY/EI0AeADtAJ8AtgECAJcABACGABMBQAICAJgABACFABMByQICAJkABACEABMBpAACAJoAAwCCABQBUQMCAJoABACDABMBIgsCAJoAAwCDABAB1QgaAZkAAwCEAAgB4AsaAZkAAgCEAAMBrQoaAZkAAwCFAAUBSwgaAZgAAwCGAAgB5gUaAZcABACHAAkBCAQaAZUABACJAAsBIwEaAZQABACJAA0BlAoCAJMABACKABABhgQCAJEABACMABIBFgUCAJEAAwCLABIBAgAaAZAABACNAA0BKgcaAZAAAwCNAAgBuwcaAZEAAwCMAAgB6gIaAZEAAgCMAAsBkwAaAZIAAwCMAA0B7gwCAJMAAwCLAA8BxAYCAJQABACKABEBKgECAJYABACIABMBbQgCAJYAAgCHABEBgwkCAJkAAgCFABEBDAoCAJoAAgCEABEB+AgCAJcAAgCHABEBUgcCAJMAAgCKABEBNQYCAJEAAgCLABEBpQUCAJAAAgCMABEB4AcCAJMAAgCJABEBvQAVBZcANQCXAOAA5AwsBJcANQCWAOEAKgssBJUANACYAOIA+wksBJYAMwCXAOMAXQksBJQAMgCaAOMAAgAsBJEAMACdAOUAHAgsBJAAMQCeAOMAvggsBJMAMgCbAOMAywYrAosAEACeAPwAOwkrAokAEAChAPoA9AwrAogADACjAPkANgsaAYYACQCmAAMBKQ4CAIUACACnAA0BfQ0CAIUACgCoAA0BqQsCAIQACACpAA8B1A4CAIUACgCnAA0BOwUaAYUADgCnAAkBXQkaAYUAEQCnAAYBsAEaAYYADAClAAsBlQQaAYcABgCiAAoBCAoaAYgAAgChAAUBQwIrAooAAQCdAP8AXwIwA4sABQCbAPYALQEwA4wABACaAPcAmw0rAowABQCZAPkAbQcrAowACQCZAPwAWwUrAowADQCZAP0A5AIrAowAEACZAP8ApgErAo0AFACZAAABgQMrAo4AFwCYAP8AHQQrAo0AFQCaAP4AuwQrAowAEgCcAP0AOQ7WBosAPACyANAAFASuB4kAPAC0AM4AWgOuB4gANwC2AM4Abwb5BYYANQC4ANcACQ4sBIUANQC6AOAAZAIVBYUAOAC6AN8Axw4sBIQANwC6AOAAIgMVBYUAOQC5AN4ASQP5BYUAPwC4ANgA/A75BYUAQwC4ANQAJQcVBYYAPQC2ANoAKwf5BYcAOQC0ANcAhQbWBogANQCyANIAOgqCCIoANACvAMwAuAW7C4sANgCtAMUAhw3vCowANQCsAMYASA0hCo0ANQCrAMkA7QqCCI0AOQCrAMwAzASuB4wAPACsAM4AZwvWBowAPgCtANEAoQjWBo4AQgCrANIA5ATWBo4AQwCsANMA7wfWBo0AQQCuANIAOwfWBowAPQCwANIATgYsBJYAMgCXAOQAhAcsBJgAMgCUAOQAlgosBJgAMwCQAOMAxgssBJcANACNAOIAfg0sBJcANACHAOEAWAEVBZcANACDAOAA3wEVBZcANACBAOAAVwwsBJYAMwCJAOIAxQ4wA5UAMQCgAOUAoQMsBJUAMQCzAOQAdwowA5YALwC6AOUANQswA5cALwC5AOUA8gswA5cALwC5AOUAKgIsBJYAMAC5AOQAbAEsBJUAMAC6AOQArwwwA5QAMAC5AOUA5wIsBJQAMQC2AOQAWAQsBJQAMQCxAOQAbA0wA5MAMQCsAOUAHA4wA5QAMQClAOUADQUsBJQAMgCfAOQAsAUsBJUAMgCaAOQA6QYsBJYAMgCXAOQADgsrApUAFwCSAPoAmAAwA5cAFgCRAPgA5AQwA5cAFQCTAPMAeQcwA5YAFACUAPEAqQgwA5cAFwCQAO8APQkwA5UAGgCNAO8AewUwA5EAHACPAPMAywEwA4sAHQCQAPcAaA8rAocAHQCPAPkA1A4rAoUAHgCQAPkApAsrAoQAHQCRAPoA4AkrAoEAHQCTAPoAdworAoAAHACTAPoAowgrAn8AHACUAPsACggrAoEAHACVAPsAOA4rAoYAHACYAPkASQQwA4sAGgCXAPQA4AYwA5AAGQCVAPEAEQgwA5IAGACUAPAA/gIwA5QAGACTAPUAAgAwA5UAFwCSAPgAegMaAZUACgCKAAsBWQIaAZUACQCNAAsBVgwCAJQABQCUAA8BAgACAJMAAwCeABQB2AMCAJIABQCqABIBcQYaAZIADwC1AAgBOQwrApMAHgC3APkAlQMwA5UAIgCwAPQAzgkwA5cAJgClAOsAAgAVBZAAKwC3AOAAowAsBIoAKADFAOQADgYwA4UAHgDOAPIA+AUrAoMAFADPAPwAOg0aAYIAEADOAAEBDA4aAYIAEADOAAEBaAwaAYIADwDOAAIB3g4aAYIAEADOAAEBAgArAoIAEADOAAEB1AArAoIAEADOAAEB"}};var Ir={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Qi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Cx=new Gn(-1,1,1,-1,0,1),lu=class extends ue{constructor(){super(),this.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new It([0,2,0,0,2,0],2))}},Bx=new lu,ps=class{constructor(t){this._mesh=new Ut(Bx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Cx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Pr=class extends Qi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Xt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Us.clone(t.uniforms),this.material=new Xt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ps(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Vo=class extends Qi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},hl=class extends Qi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ul=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new rt);this._width=i.width,this._height=i.height,e=new We(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ye}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pr(Ir),this.copyPass.material.blending=on,this.timer=new So}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Vo!==void 0&&(o instanceof Vo?i=!0:o instanceof hl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fl=class extends Qi{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new X}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var sp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new X(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Dr=class r extends Qi{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new X(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new We(s,o,{type:Ye,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new We(s,o,{type:Ye,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new We(s,o,{type:Ye,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}let a=sp;this.highPassUniforms=Us.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Us.clone(Ir.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:Ir.vertexShader,fragmentShader:Ir.fragmentShader,premultipliedAlpha:!0,blending:Eo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new X,this._oldClearAlpha=1,this._basic=new yi,this._fsQuad=new ps(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new rt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],s=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;n.push((o*a+(o+1)*c)/l),s.push(l)}return new Xt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Xt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Dr.BlurDirectionX=new rt(1,0);Dr.BlurDirectionY=new rt(0,1);var Rx=0,Ri=(r,t=!0,e=!0)=>{let i=ai("art/hq/"+r+".webp",e,t);return i.anisotropy=8,i},pu=[],gl=0,dp=r=>{if(typeof createImageBitmap>"u"||/^((?!chrome).)*safari/i.test(navigator.userAgent))return Ri(r,!1);let t=new ui;return gl++,t.colorSpace=Oe,t.anisotropy=8,t.flipY=!1,new _o().setOptions({imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}).load("art/hq/"+r+".webp",e=>{t.image=e,pu.push(t)},void 0,()=>{gl--,console.warn("\uADF8\uB9BC \uC77D\uAE30 \uC2E4\uD328",r)}),t},Ie=8.36,Le=1,Ei=1.75,dl=2.06,se=3.031,Xn=.7,pl=.72,rp={plain:{sun:"#F6DDB4",sky:"#c9d3d6",gnd:"#5c5340",fog:"#B2BAB2",dirt:[1,1,1],grass:[1,1,.96],g:.92},forest:{sun:"#F0D6A4",sky:"#bccac4",gnd:"#4d4c38",fog:"#A9B4A6",dirt:[.92,.94,.9],grass:[.9,1,.92],g:1},hill:{sun:"#F4D8AC",sky:"#c6d0d4",gnd:"#5a5548",fog:"#B6BAB4",dirt:[1,.99,.98],grass:[1,1,1.02],g:.7},marsh:{sun:"#E8D8A8",sky:"#b7c4b4",gnd:"#454a36",fog:"#A9B29C",dirt:[.8,.84,.78],grass:[.92,.98,.86],g:.9},snow:{sun:"#F6E4CC",sky:"#cfdae6",gnd:"#8e96a0",fog:"#C9D2DA",dirt:[1.5,1.75,2.3],grass:[2,2.05,4.2],g:.34},waste:{sun:"#FFD08E",sky:"#d9ccb4",gnd:"#8a6a44",fog:"#D8C09A",dirt:[1.38,1.26,1.08],grass:[1.5,1.2,1.3],g:.12}},Wo={},ml=(r,t)=>{let e=({spear:"f",bow:"b",cav:"c"}[t]||t)+r;if(Wo[e])return Wo[e];let i=/^u[sgacvw]/.test(e)?dp(e):Ri(e,!1);return i.generateMipmaps=!0,Wo[e]=i},Ix=`
attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; attribute vec3 iC; uniform vec3 uR; uniform vec3 uU; uniform vec3 uSh; uniform float uShadow; uniform float uFoot; uniform float uAs; uniform vec3 uG; uniform highp sampler2D uTb; uniform vec4 uCl;
varying vec2 vUv; varying vec2 vUb; varying vec4 vRa; varying vec4 vRb; varying float vW; varying float vT; varying float vAl; varying float vF; varying float vH; varying float vV;
void pk(float fr,float fl,out vec2 p,out vec4 r){ float ix=floor(fr+.5)+(fl<0.?uG.z:0.); vec4 a=texelFetch(uTb,ivec2(int(ix),0),0), b=texelFetch(uTb,ivec2(int(ix),1),0); p=vec2(fl>1.5?1.-uv.x:uv.x,1.-uv.y)*uCl.xy-a.zw+a.xy; r=vec4(a.xy-uCl.w,a.xy+b.xy+uCl.w); }
varying vec3 vFl; varying vec2 vCe; void main(){ float a=iB.x; vec2 p=vec2(position.x*uAs,position.y-uFoot); p.x+=p.y*iB.z; vec2 q=vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a))*iA.z; vec3 w;
 if(uShadow>.5) w=iPos+vec3(uR.x,0.,uR.z)*q.x*.8+uSh*max(q.y,-.02)+vec3(0.,.022,0.); else w=iPos+uR*q.x+uU*q.y;
 pk(iA.x,iA.y,vUv,vRa); if(iC.z>.001) { float nw=step(5.,iC.y); pk(iC.x,iC.y-10.*nw,vUb,vRb); vFl=vec3(nw,floor(iA.x+.5),0.); } else { vFl=vec3(0.); vUb=vUv; vRb=vRa; } vCe=vec2(iA.y>1.5?1.-uv.x:uv.x,1.-uv.y)*uCl.xy; vW=iC.z; vT=iA.w; vAl=iB.y; vH=uv.y; vV=iB.w; vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Px=`
uniform sampler2D map; uniform sampler2D uFm; uniform vec4 uF1; uniform vec3 uF2; varying vec3 vFl; varying vec2 vCe; uniform vec2 uAt; uniform float uKr; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uShadow; varying vec2 vUv; varying vec2 vUb; varying vec4 vRa; varying vec4 vRb; varying float vW; varying float vT; varying float vAl; varying float vF; varying float vH; varying float vV;
float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
vec4 smp(vec2 p,vec4 r){ vec4 c=texture2D(map,vec2(p.x*uAt.x,1.-p.y*uAt.y),-.6); vec2 s=step(r.xy,p)*step(p,r.zw); c.a*=s.x*s.y; return c; }
float shp(float a){ return clamp((a-.45)/max(fwidth(a),.05)+.5,0.,1.); }
vec2 flw(vec2 c){ float q=floor(vFl.y+.5), r=floor((q+.25)/uF1.x), k=q-r*uF1.x; vec2 p=vec2(k,r)*uF1.yz+1.+clamp(c/uF2.y,vec2(.5),uF1.yz-2.5); vec2 e=(texture2D(uFm,vec2(p.x*uF2.x,1.-p.y*uF1.w)).rg*255.-128.)/127.; return sign(e)*e*e*uF2.z; }
void main(){ float W=vW; vec2 ua=vUv, ub=vUb; if(vFl.x>.5){ vec2 V=flw(vCe); ua-=W*V; ub+=(1.-W)*V; W=smoothstep(.30,.70,W); } else W=smoothstep(.25,.75,W); vec4 cA=smp(ua,vRa), cB=smp(ub,vRb), c=vec4(0.); float sA=shp(cA.a), sB=shp(cB.a); c.a=mix(cA.a,cB.a,W); c.rgb=mix(cA.rgb*cA.a,cB.rgb*cB.a,W)/max(c.a,.001); float f=smoothstep(uFr.x,uFr.y,vF)*.75; if(uShadow<.5&&uKr<.5&&vAl<.99&&dz(gl_FragCoord.xy)>vAl) discard;
 if(uShadow>.5){ if(c.a<.1) discard; gl_FragColor=vec4(.022,.022,.018,.62*c.a*vAl*(1.-f)*(1.-vH*.45)); }
 else { float a=clamp(mix(sA,sB,W)*(1.+1.2*W*(1.-W)),0.,1.)*mix(1.,vAl,uKr); if(a<.04) discard; vec3 k=c.rgb; if(uKr>.5&&vV>0.){ float mx=max(k.r,max(k.g,k.b)), sat=smoothstep(.35,.65,(mx-min(k.r,min(k.g,k.b)))/(mx+.02)), a1=fract(vV*7.31), a2=fract(vV*13.7), a3=fract(vV*29.3), l=dot(k,vec3(.4,.45,.15)); k=mix(k,vec3(l)*vec3(1.75,1.05,.72),sat*.42*a2*a2); k*=mix(vec3(mix(.72,1.22,a3))*mix(vec3(.86,.94,1.06),vec3(1.16,1.02,.82),a1),vec3(mix(.60,1.16,a1)),sat); } { float rd=clamp((k.r-max(k.g,k.b))*2.2,0.,1.); k=mix(k,k*mix(vec3(.34,.42,.46),vec3(.47,.48,.50),uKr),min(1.,rd*1.8)); k*=1.+.28*uKr; } k=k*uTint*vT*(.40+.95*vH); k=mix(vec3(dot(k,vec3(.33))),k,mix(1.12,.98,uKr)); gl_FragColor=vec4(mix(k,uFog,f),a); }
 #include <colorspace_fragment>
}`,hu={},Dx=(r,t)=>{let e=r||t.join();if(hu[e])return hu[e];let i=r?ll[r].n:t[0]*t[1],n=new Float32Array(i*8),s,o;if(r){let c=ll[r],l=atob(c.d),h=new Uint16Array(l.length/2);for(let f=0;f<h.length;f++)h[f]=l.charCodeAt(f*2)|l.charCodeAt(f*2+1)<<8;for(let f=0;f<i;f++){for(let u=0;u<4;u++)n[f*4+u]=h[f*6+u];n[(i+f)*4]=h[f*6+4],n[(i+f)*4+1]=h[f*6+5]}s=[...c.c,0,2],o=[1/c.s[0],1/c.s[1]]}else{for(let c=0;c<i;c++)n[c*4]=c%t[0],n[c*4+1]=Math.floor(c/t[0]),n[(i+c)*4]=n[(i+c)*4+1]=1;s=[1,1,0,0],o=[1/t[0],1/t[1]]}let a=new Pi(n,i,2,si,Ti);return a.needsUpdate=!0,hu[e]={t:a,cl:new ce(...s),at:new rt(...o)}},uu=.251,op=[-.285,-.095,.095,.285],Al=.602,hn={a:[20,101,88,2020,2288,90,3],s:[15,129,80,1935,4800,90,3],g:[21,95,84,1995,2604,90,3],c:[14,145,96,2030,3168,90,3]},fu={},Lx=r=>{if(!hn[r])return null;if(fu[r])return fu[r];let t=dp("f"+r);return t.colorSpace=Ci,t.generateMipmaps=!1,t.minFilter=t.magFilter=ke,t.anisotropy=1,fu[r]=t},un=0,Gi=(r,t)=>window.HIT15&&window.HIT15(r,t),Ux={v:{cell:2.4,foot:.0917,g:[16,7,56]},w:{cell:1.6909,foot:.1301,g:[16,10,80]},s:{cell:2.4078,as:1.632,foot:.1869,g:[1,1,297]},g:{cell:3.1047,as:1.1322,foot:.1449,g:[1,1,213]},a:{cell:2.637,as:1.1621,foot:.1706,g:[1,1,173]},c:{cell:3.3986,as:1.5269,foot:.1324,g:[1,1,151]}},pp=0,ap={s:.71,g:.71,a:.56,c:.8,v:2.4,w:2.4},Fx={s:.247,g:.298,a:.247,c:.238,v:1,w:1},cp={0:".20,.145,.07",1:".34,.05,.035",2:".36,.22,.04",3:".05,.16,.28"},du=(r,t,e,i)=>{let n=Ux[t],s=new Lr(ml(r,"u"+t),e,i,n.foot,n.g,ll[t]&&t);s.K=t,s.uKr.value=1,s.uAs.value=n.as||1;{let o=s.gh.material=s.gh.material.clone();o.uniforms=s.body.material.uniforms;let a=o.fragmentShader,c=a.lastIndexOf(" if(mod(");o.fragmentShader=a.slice(0,c)+(" gl_FragColor=vec4("+(cp[r]||cp[0])+",.22*min(1.,vAl)*step(.5,a0)); }"),o.fragmentShader=o.fragmentShader.replace("float a=clamp(","float a=0.; a0=c.a; a=clamp(").replace("void main(){","float a0; void main(){"),o.transparent=!1,o.blending=Sn,o.blendSrc=bo,o.blendDst=En,o.alphaToCoverage=!1,o.stencilWrite=!0,o.stencilRef=1,o.stencilFunc=Sh,o.stencilZPass=_h,o.needsUpdate=!0}return s.ks=Fx[t]*n.cell/ap[t],s.con.material.uniforms.uFoot={value:t==="c"?.13:.07},s.con.material.uniforms.uCs={value:(t==="c"?1:t==="v"||t==="w"?.6:.84)/(s.ks*ap[t])},s},lp={spear:"s",bow:"a",cav:"c",w:"w",v:"v"},hp=(r,t,e)=>{if(r==="v"||r==="w")return t;if(t>=100)return t-100;let i=ds[r].i;return t<4?i.walk[0]+Math.floor(t/4*i.walk[1]):t===7?i.hit[0]+2:i.idle[0]+Math.floor(pp*3.2+e*2.7)%i.idle[1]},Au=class extends Qi{constructor(t,e){super(),this.S=t,this.cam=e,this.needsSwap=!1,this.rt=new We(4,4,{type:Ye,samples:4,stencilBuffer:!0}),this.m=new Xt({uniforms:{t:{value:this.rt.texture}},depthTest:!1,depthWrite:!1,blending:on,vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D t; varying vec2 u; void main(){ gl_FragColor=texture2D(t,u); }"}),this.q=new ps(this.m)}setSize(t,e){this.rt.setSize(t,e)}render(t,e,i){let n=t.autoClear;t.autoClear=!1,t.setRenderTarget(this.rt),t.clear(!0,!0,!0),t.render(this.S,this.cam),t.setRenderTarget(i),this.q.render(t),t.autoClear=n}dispose(){this.rt.dispose(),this.m.dispose(),this.q.dispose()}},Lr=class{constructor(t,e,i,n,s,o){let a=Dx(o,s||[8,2,8]),c=h=>{let f=new Ge(new Float32Array(e*h),h);return f.setUsage(cn),f};this.ft=n,this.P=c(3),this.A=c(4),this.Bb=c(4),this.C=c(3),this.cap=e,this.n=0;let l=h=>{let f=new Ai;f.setAttribute("position",new Me(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),f.setAttribute("uv",new Me(new Float32Array([0,0,1,0,1,1,0,1]),2)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("iPos",this.P),f.setAttribute("iA",this.A),f.setAttribute("iB",this.Bb),f.setAttribute("iC",this.C);let u=new Xt({vertexShader:Ix,fragmentShader:Px,uniforms:{map:{value:t},uFm:{value:hn[o]?Lx(o):null},uF1:{value:hn[o]?new ce(hn[o][0],hn[o][1],hn[o][2],1/hn[o][4]):new ce(1,1,1,1)},uF2:{value:hn[o]?new F(1/hn[o][3],hn[o][6],hn[o][5]):new F(1,1,0)},uTb:{value:a.t},uCl:{value:a.cl},uAt:{value:a.at},uKr:this.uKr=this.uKr||{value:0},uAs:this.uAs=this.uAs||{value:1},uR:i.uR,uU:i.uU,uSh:i.uSh,uTint:i.uTint,uFog:i.uFog,uFr:i.uFr,uFoot:{value:n},uG:{value:new F(...s||[8,2,8])},uShadow:{value:h?1:0}},transparent:h,depthWrite:!h,side:_e,alphaToCoverage:!h});h&&(u.polygonOffset=!0,u.polygonOffsetFactor=-3,u.polygonOffsetUnits=-3);let d=new Ut(f,u);return d.frustumCulled=!1,d.renderOrder=h?3:4,d};this.body=l(!1),this.sh=l(!0);{let h=this.body.material.clone();h.uniforms=this.body.material.uniforms,h.alphaToCoverage=!1,h.depthWrite=!1,h.depthFunc=ir;let f=h.fragmentShader,u=f.lastIndexOf("}");h.fragmentShader=f.slice(0,u)+" if(mod(floor(gl_FragCoord.x*.5)+floor(gl_FragCoord.y*.5),2.)>.5) discard; gl_FragColor.rgb=gl_FragColor.rgb*.55+vec3(.42,.33,.20)*.55; }";let d=this.gh=new Ut(this.body.geometry,h);d.frustumCulled=!1,d.renderOrder=3.5,d.visible=!1,this.body.add(d)}{let h=new Ai;h.setAttribute("position",new Me(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),h.setIndex([0,2,1,0,3,2]),h.setAttribute("iPos",this.P),h.setAttribute("iA",this.A),h.setAttribute("iB",this.Bb);let f=new Xt({uniforms:{uFoot:{value:n},uCs:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; uniform float uFoot; uniform float uCs; varying vec2 q; varying float a; void main(){ q=position.xz; a=iB.y; vec3 w=iPos+vec3(q.x*(uFoot>.12?.20:.115),uFoot*.0+.016,q.y*.075)*iA.z*1.15*uCs; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying vec2 q; varying float a; void main(){ float d=dot(q,q); if(d>1.) discard; gl_FragColor=vec4(.02,.02,.015,.46*(1.-d)*a); }",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),u=new Ut(h,f);u.frustumCulled=!1,u.renderOrder=3,this.con=u,this.sh.add(u)}}begin(){this.n=0,this.vr=0,un=0}add(t,e,i,n,s,o,a,c,l,h,f,u,d){let p=this.n;p>=this.cap||(this.K&&(d&&(f=hp(this.K,f,p)),n=hp(this.K,n,p),s<0&&this.K!=="v"&&this.K!=="w"&&(s=2),o*=this.ks),this.P.array.set([t,e,i],p*3),this.A.array.set([n,s,o,a],p*4),this.C.array.set([d?f:0,d?u:1,d||0],p*3),this.Bb.array.set([c,l,(h||0)*s+un*s,this.vr||0],p*4),un=0,this.n++)}end(){this.P.needsUpdate=this.C.needsUpdate=this.A.needsUpdate=this.Bb.needsUpdate=!0,this.body.geometry.instanceCount=this.sh.geometry.instanceCount=this.con.geometry.instanceCount=this.n}},Ii=class{constructor(){this.b={}}add(t,e,i,n){let s=e.index?e.toNonIndexed():e.clone();return i&&s.applyMatrix4(i),(this.b[t]=this.b[t]||[]).push([s,n?new X(n):null]),this}build(t,e){for(let i in this.b){let n=0;for(let[u]of this.b[i])n+=u.attributes.position.count;let s=new Float32Array(n*3),o=new Float32Array(n*3),a=new Float32Array(n*2),c=new Float32Array(n*3).fill(1),l=0;for(let[u,d]of this.b[i]){let p=u.attributes.position.count;s.set(u.attributes.position.array,l*3),o.set(u.attributes.normal.array,l*3),u.attributes.uv&&a.set(u.attributes.uv.array,l*2);let x=u.attributes.color;for(let A=0;A<p;A++){let m=x?x.getX(A):1;c[(l+A)*3]=(d?d.r:1)*m,c[(l+A)*3+1]=(d?d.g:1)*m,c[(l+A)*3+2]=(d?d.b:1)*m}l+=p,u.dispose()}let h=new ue;h.setAttribute("position",new Me(s,3)),h.setAttribute("normal",new Me(o,3)),h.setAttribute("uv",new Me(a,2)),h.setAttribute("color",new Me(c,3));let f=new Ut(h,t[i]);f.castShadow=f.receiveShadow=!0,e.add(f)}this.b={}}},pt=(r,t,e,i=1,n=1)=>{let s=new ne(r,t,e),o=s.attributes.uv,a=s.attributes.normal;for(let c=0;c<o.count;c++){let l=Math.abs(a.getX(c))>.5?e:r,h=Math.abs(a.getY(c))>.5?e:t;o.setXY(c,o.getX(c)*l*i,o.getY(c)*h*n)}return s},qt=(r,t,e,i=8)=>new Ke(r,t,e,i),dt=(r,t)=>new jt().multiplyMatrices(r,t);function Nx(r,t,e,i={}){let n=r/2,s=t/2,o=i.ridge??Math.max(.02,s-n*.75),a=i.p||.062,c=i.lift??.1*Math.min(1.6,r),l=[],h=[],f=[],u=i.rows||7,d=new F,p=new F,x=new F,A=[[-.5,0],[-.3,0],[-.22,.62],[0,1],[.22,.62],[.3,0]];for(let M=0;M<4;M++){let E=M<2?s:n,g=M%2?-1:1,v=Math.max(4,Math.round(2*E/a)),y=2*E/v,T=[];for(let b=0;b<v;b++)for(let[B,C]of A)T.push([(b+.5+B)*y-E,C*y*.3]);T.push([E,0]);let S=(b,B,C)=>{let[R,D]=T[b],L=M<2?s+(o-s)*B:n*(1-B);R=Wt(R,-L,L);let U=Math.abs(T[b][0])/E,z=M<2?n*(1-B):s+(o-s)*B,H=e*(B*.66+.34*B*B)+c*Math.pow(Math.min(1,Math.abs(R)/E),4)*(1-B)*(1-B)+D+C;return M<2?[g*z,H,R*g*-1]:[R*g,H,g*z]};for(let b=0;b<u;b++){let B=b/u,C=(b+1)/u;for(let R=0;R<T.length-1;R++){let D=S(R,B,.014),L=S(R+1,B,.014),U=S(R+1,C,0),z=S(R,C,0);if(Math.abs(D[0]-L[0])+Math.abs(D[2]-L[2])<1e-5&&Math.abs(U[0]-z[0])+Math.abs(U[2]-z[2])<1e-5)continue;let H=.62+.38*T[R][1]/(y*.3)*1,W=.62+.38*T[R+1][1]/(y*.3);for(let it of[[D,H],[L,W],[U,W*1.12],[D,H],[U,W*1.12],[z,H*1.12]]){l.push(...it[0]);let ot=it[1]*(.92+.16*((b*7+R*3)%5)/5);f.push(ot,ot,ot)}}}}let m=new ue;m.setAttribute("position",new It(l,3)),m.setAttribute("color",new It(f,3)),m.computeVertexNormals();let _=m.attributes.normal,w=m.attributes.position;for(let M=0;M<w.count;M+=3)if(_.getY(M)<0)for(let E=0;E<3;E++)_.setXYZ(M+E,-_.getX(M+E),-_.getY(M+E),-_.getZ(M+E));return{g:m,rl:o,lift:c}}function qn(r,t,e,i,n,s={}){let o=Nx(e,i,n,s);r.add("tile",o.g,t);let a=(c,l,h,f="tile")=>{let u=new F(...c),d=new F(...l),p=u.distanceTo(d),x=pt(h*1.5,h*2,p),A=new jt().lookAt(u,d,new F(0,1,0));A.setPosition(u.clone().add(d).multiplyScalar(.5)),r.add(f,x,dt(t,A),"#d8dad6")};a([0,n+.02,-o.rl-.03],[0,n+.02,o.rl+.03],.036);for(let c of[-1,1]){r.add("tile",pt(.05,.1,.05),dt(t,O(0,n+.07,c*(o.rl+.03))),"#d8dad6");for(let l of[-1,1]){let f=null;for(let u=0;u<=5;u++){let d=u/5,p=[l*(e/2)*(1-d),n*(d*.66+.34*d*d)+o.lift*(1-d)**2+.03,c*(i/2+(o.rl-i/2)*d)];f&&a(f,p,.024),f=p}}}return r.add("wood",pt(e-.1,.035,i-.1),dt(t,O(0,-.012,0)),"#8a6a54"),o}function up(r,t,e,i,n,s){let o=new bs;o.moveTo(-.13,0),o.lineTo(.09,0),o.quadraticCurveTo(.25,.2,.1,.4),o.quadraticCurveTo(-.02,.5,-.14,.41),o.quadraticCurveTo(-.15,.33,-.07,.33),o.quadraticCurveTo(.02,.3,-.01,.18),o.quadraticCurveTo(-.03,.08,-.13,.07),o.closePath();let a=new mr(o,{depth:.11,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:8});a.translate(0,0,-.055),r.add("clay",a,dt(t,O(0,i,e,0,-Math.PI/2*n,0,s,s,s)),"#8d8a80")}function Ox(r,t,e){let i=[],n=[],s=[],c=(h,f)=>{let u=h/12,d=f/28*Math.PI*2,p=2.6,x=Math.cos(d),A=Math.sin(d),m=1/Math.pow(Math.pow(Math.abs(x),p)+Math.pow(Math.abs(A),p),1/p),_=Math.pow(1-u,.62),w=t*.5-r*.4,M=x*m*r/2*_,E=A*m*(w*Math.min(1,.55+_*.6)*0+t/2*(.36+.64*_)*1)*(u>=1?.36/.36:1);return[M,e*(1-Math.pow(1-u,1.35))+0,E]};for(let h=0;h<12;h++)for(let f=0;f<28;f++){let u=c(h,f),d=c(h,f+1),p=c(h+1,f+1),x=c(h+1,f),A=f/28*(r+t)*1.6,m=(f+1)/28*(r+t)*1.6,_=h/12*.9,w=(h+1)/12*.9;for(let[M,E,g]of[[u,A,_],[p,m,w],[d,m,_],[u,A,_],[x,A,w],[p,m,w]]){i.push(...M),n.push(E,g);let v=.62+.5*g;s.push(v,v,v)}}for(let h=0;h<28;h++){let f=c(0,h),u=c(0,h+1),d=-.055;[[f,0],[u,0],[u,d],[f,0],[u,d],[f,d]].forEach(([x,A],m)=>{i.push(x[0]*(A?.95:1),x[1]+A,x[2]*(A?.95:1)),n.push(m%2*.3+h*.3,A?0:.1),s.push(.55,.55,.55)})}let l=new ue;return l.setAttribute("position",new It(i,3)),l.setAttribute("uv",new It(n,2)),l.setAttribute("color",new It(s,3)),l.computeVertexNormals(),l}function As(r,t,e,i,n,s,o){for(let[a,c,l]of[[s,e,O(0,i/2,n/2)],[s,e,O(0,i/2,-n/2,0,Math.PI)],[o,n,O(e/2,i/2,0,0,Math.PI/2)],[o,n,O(-e/2,i/2,0,0,-Math.PI/2)]])r.add(a,new Be(c,i),dt(t,l))}function Jo(r,t,e,i,n,s,o,a){let c=dt(O(t,e,i,0,n),O(0,0,0,0,0,0,s,s,s)),l=.92,h=.62,f=.44;r.add("stone",pt(l+.1,.1,h+.1,1.1,1.1),dt(c,O(0,0,0))),As(r,dt(c,O(0,.03,0)),l,f,h,"hf","hs");let u=dt(c,O(0,f+.05,0,0,Math.PI/2));if(o==="flat"){r.add("stone",pt(l+.06,.07,h+.06,1.2,1.2),dt(c,O(0,f+.05,0)),"#e8cfa4");for(let d of[-1,1])r.add("stone",pt(.05,.09,h+.06,1.2,1.2),dt(c,O(d*(l/2+.01),f+.12,0)),"#e8cfa4");for(let d of[-1,1])r.add("stone",pt(l+.06,.09,.05,1.2,1.2),dt(c,O(0,f+.12,d*(h/2+.01))),"#e8cfa4")}else o==="thatch"?r.add("thatch",Ox(h+.4,l+.36,.36),u):qn(r,u,h+.36,l+.34,.31,{ridge:(l+.34)/2*.74});if(r.add("wood",pt(.3,.03,.12),dt(c,O(0,.03,h/2+.1)),"#a08a74"),a()<.7)for(let d=0;d<3;d++)r.add("wood",pt(.1,.09,.1),dt(c,O(l/2+.1+d%2*.11,.05+(d>1?.09:0),-.1+d*.05,0,a())),"#c9a37a");if(a()<.6)for(let d=0;d<2;d++)r.add("clay",new Qn(.05,10,8),dt(c,O(-l/2-.09,.05,.12+d*.11,0,0,0,1,1.15,1)))}var fp={moat:{az:-.42,el:38,gate:2,B:[-17,-12.6,-8.4,-4.6,-1.25,7.2,11.2]},river:{az:-.18,el:40,gate:1,B:[-15,-10,-5.4,-1.4,7.4,12]},mount:{az:-.6,el:36,gate:0,B:[-14,-9.6,-6.2,-3.4,-1,7,9.4,12]},snow:{az:-.52,el:39,gate:1,B:[-13,-8,-3.2,7.6,11.6]},harbor:{az:-.3,el:42,gate:2,B:[-16,-11,-6.6,-1.8,7.6,11.6]},desert:{az:-.05,el:39,gate:3,B:[-15,-10.5,-6.2,-1.9,7.1,10.8]},plain:{az:-.7,el:37,gate:4,B:[-18,-12,-6.8,-1.6,7.6,12.6]}},Ur=class extends Kn{get arch(){return fp[this.o.mood==="snow"&&this.terr==="mount"?"snow":this.terr]||fp.plain}constructor(t,e){if(e.pmood&&(e={...e,mood:e.pmood,season:e.pseason,seed:7}),super(t,e),this.R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.siege){let i=this.arch;this.elH=i.el,this.fire.clear(),this.fireN=0,this.glowK=0,this.fireSpots=this.fs14;for(let[n,s]of this.camp)this.fire.add(n,this.h(n,s)+.02,s,.16,0,.55);this.az=this.az0=this.arch.az,this.tgt.x=ci-.05}else this.elH=31,this.az=this.az0=-.36,this.tgt.x=ci,this.tgt.z=Xe+.05;this.el=Ds.degToRad(this.elH||38),this.resize(),e.plate&&this.setPlate(e.plate)}get wait(){return gl}get terr(){return this.o.terr||"plain"}WHv(){return Ei}riverX(t){return this.terr==="moat"?6.83:5.45+Math.sin(t*.55+.6)*.1}fordK(t){let e=0;for(let i of this.fords||[])e=Math.max(e,1-nt(.45,.95,Math.abs(t-i)));return e}wetAt(t,e){let i=0,n=this.terr;if(n==="moat"){let s=5.92+(He(t*1.3+3,e*1.3)-.5)*.34+Math.sin(e*.7)*.05;i=nt(0,.34,t-s)*(1-nt(7.95,8.05,t))}if(n==="river"){let s=Math.abs(t-this.riverX(e))+(He(t*2.2+3,e*2.2)-.5)*.22;i=1-nt(.62,1.02,s),i=Math.min(i,1-this.fordK(e)*.62)}if(n==="harbor"){let s=e-(4.86+Math.sin(t*.8)*.12+(t<4.4?(4.4-t)*.55:0))+(He(t*2,e*2)-.5)*.2;i=Math.max(i,nt(0,.7,s)*(t>7.9?1-nt(7.9,8,t):1))}return i}h(t,e){return this.h16(t,e)+(this.pit?this.crH(t,e):0)}h16(t,e){let i=super.h(t,e),n=this.terr;if(!this.o.siege&&this.H15){let s=0;for(let[a,c,l]of this.H15){let h=Math.hypot(t-a,(e-c)*1.08)+(He(t*1.1+a,e*1.1)-.5)*.42,f=(l>.5?.74:.44)*(1-nt(.32,l>.5?2.05:1.45,h));s=Math.max(s,f)+Math.min(s,f)*.25}i+=s;let o=Math.max(-2.2-t,t-13.8,-1.4-e,0);o>0&&(i+=nt(0,7,o)*(1.1*fi(t*.16+3,e*.16+5)+.25*fi(t*.6,e*.6)))}if(this.o.siege&&(i=at(i,pl+i*.35,nt(8.75,9.55,t))),n==="river"||n==="harbor"||n==="moat"){let s=this.wetAt(t,e);i=at(i*(1-nt(0,.5,s)*.8),-.4,s)}if(n==="mount"){i-=.5*(1-nt(2.6,7.3,t));for(let o of[ye(6,1),ye(6,6)]){let a=Math.hypot(t-o[0],(e-o[1])*1.05)+(He(t*2.6,e*2.6)-.5)*.18;i=Math.max(i,at(i,.62+o[1]*0,1-nt(.55,1.12,a)))}let s=e<-.35?-.35-e:e>6.6?e-6.6:0;s>0&&(i+=nt(2.4,4.6,t)*(1-nt(7.3,7.9,t))*nt(0,1.1,s)*(1.1+He(t*1.2,e*1.2)*1.5)),t>13&&(i+=nt(13,19,t)*2.6*fi(t*.3,e*.3))}if(n==="desert"&&(t<-1||e<-1.2||e>7.4)){let s=Math.max(-1-t,-1.2-e,e-7.4);i+=nt(0,4,s)*(.55+.55*Math.sin(t*.7+e*.45+Math.sin(e*.4)*1.4))}return t>8.9||n!=="moat"||(i*=.6),i}deck(t,e){if(this.terr==="moat"){if(this.brK>.98&&Math.abs(e-se)<.92&&t>5.62&&t<7.95)return .075;if(this.pont&&Math.abs(e-this.pont[1])<.4&&t>5.7&&t<8)return .05;if(this.rub&&Math.abs(e-this.rub[1])<.52&&t>5.7&&t<9.2)return this.rubY(t)}return this.terr==="harbor"&&Math.abs(e-ye(5,6)[1])<.44&&t>4.4&&t<7.85?.09:null}rubY(t){return .06+.62*nt(6.6,8.1,t)+.05*Math.sin(t*9)}ground0(t,e){let i=this.deck(t,e);return i??(this.o.siege&&t>Ie-Le/2-.02&&t<Ie+Le/2+.02?Math.abs(e-se)<Xn+.12||this.terr==="harbor"&&Math.abs(e-ye(8,6)[1])<.4?Math.max(.03,this.h(t,e)):Ei:this.h(t,e))}ground(){this.o.siege||(this.H15=this.hills.map(g=>[...g]),this.hills.length=0);let t=this.o,e=this.sea,i=this.wx.k,n=t.mood,s={...rp[n]||rp.plain};this.P=s;let o=n==="waste";this.wet=i==="rain"?1:i==="fog"?.5:i==="snow"||n==="snow"?.25:o?0:.34,this.terr==="river"&&(this.fords=[ye(6,1)[1],se,ye(6,6)[1]]),this.brK=0,e==="\uAC00\uC744"&&n!=="snow"&&(s.grass=[1.45,1.02,.75],s.sun="#F8CC90"),e==="\uBD04"&&n!=="snow"&&(s.grass=[1.06,1.1,1.02]),e==="\uACA8\uC6B8"&&n!=="snow"&&!o&&(s.grass=[1.3,1.12,1.5],s.g*=.7);let a=new X(s.sun),c=i==="rain"||i==="fog"||i==="snow",l=this.S,h=this.sun,f=this.sd=new F(-.8,c?.62:.5,-.4).normalize();h.position.set(ci+f.x*20,f.y*20,Xe+f.z*20),h.color.copy(a).lerp(new X("#dfe6ea"),c?.65:0),h.intensity=c?1.75:4.3;let u=h.shadow;u.mapSize.set(4096,4096),Object.assign(u.camera,{left:-14,right:14,top:11.5,bottom:-10.5,near:2,far:46}),u.bias=-4e-4,u.normalBias=.02,u.radius=2.2,this.R.shadowMap.type=rn,l.children.filter(g=>g.isHemisphereLight).forEach(g=>{g.color.set(s.sky),g.groundColor.set(s.gnd),g.intensity=c?2.2:1.35});let d=new X(s.fog).lerp(new X("#8f9a9c"),c?.45:0);l.fog.color.copy(d),l.background=d.clone(),this.env.uFog.value.copy(d),this.env.uSh.value.set(-f.x/f.y*.74,0,-f.z/f.y*.74);let p=c?[.46,.5,.54]:[.56,.52,.46];this.env.uTint.value.set(...p);{let g=new kn,v=new Qn(10,32,16),y=new Xt({side:mi,uniforms:{a:{value:new X(s.sky)},b:{value:d},c:{value:new X(s.gnd)},s:{value:a},d:{value:f}},vertexShader:"varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 a,b,c,s,d; varying vec3 v; void main(){ vec3 n=normalize(v); vec3 k=n.y>0.?mix(b*1.15,a*.85,pow(n.y,.5)):mix(b*.8,c*.5,pow(-n.y,.4)); k+=s*pow(max(dot(n,d),0.),60.)*${c?"1.":"7."}+s*pow(max(dot(n,d),0.),6.)*${c?".12":".5"}; gl_FragColor=vec4(k,1.); }`});g.add(new Ut(v,y));let T=new Er(this.R);this.envT=T.fromScene(g,.02).texture,l.environment=this.envT,l.environmentIntensity=c?.55:.42,T.dispose(),v.dispose(),y.dispose()}let x=g=>new Ki({vertexColors:!0,roughness:.9,metalness:0,...g}),A=this.wet,m=n==="snow",_=(g,v)=>(m&&(g.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vNw=normalize(mat3(modelMatrix)*objectNormal);`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.92),smoothstep(.35,.8,vNw.y)*${v});`)}),g),w=g=>{let v=g.onBeforeCompile;return g.onBeforeCompile=y=>{v&&v(y),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.)).xyz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; `+Li.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")).replace("#include <map_fragment>",`#include <map_fragment>
 { float l=dot(diffuseColor.rgb,vec3(.33,.45,.22)); diffuseColor.rgb=mix(vec3(l)*vec3(1.05,1.02,.94),diffuseColor.rgb,.30)*1.05; vec2 q=vec2(vQ.z+vQ.x*.7,vQ.y); float st=nN(vec2(q.x*2.3,q.y*.5))*.6+nN(q*vec2(7.,1.6))*.4; diffuseColor.rgb*=.72+.46*st; float mo=smoothstep(.50,.78,nN(q*vec2(1.6,1.1)+4.)*.6+nN(q*6.)*.4+(.55-vQ.y)*.20); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.075,.022)*(.7+nN(q*30.)*.8),mo*${o||m?".1":".62"}); diffuseColor.rgb*=smoothstep(-.5,.5,vQ.y)*.35+.65; }`)},g.customProgramCacheKey=()=>"moss"+m+o,g},M=Ri("stone");this.K=new Ii;let E=o;this.mats={stone:_(x({map:M,bumpMap:M,bumpScale:3,roughness:.92-.3*A,color:E?"#e9c79a":"#cfd2cc"}),.85),tile:_(x({color:"#4b504e",roughness:.62-.22*A,metalness:.05,side:_e}),.9),wood:_(x({map:Ns(128,128,(g,v,y)=>{let T=Re(3);g.fillStyle="#74614c",g.fillRect(0,0,v,y);for(let S=0;S<220;S++){let b=50+T()*90|0;g.fillStyle=`rgba(${b+18},${b+2},${b*.78|0},.30)`,g.fillRect(0,T()*y,v,1+T()*2)}},1),roughness:.86-.25*A}),.5),hf:x({map:Ri("house_f",!1),roughness:.95}),hs:x({map:Ri("house_s",!1),roughness:.95}),pav:x({map:Ri("pavil",!1),roughness:.75}),gate:x({map:Ri("gate",!1),roughness:.7}),thatch:_(x({map:Ri("thatch"),bumpMap:Ri("thatch"),bumpScale:2,roughness:1,color:"#e6dcc6"}),.9),cloth:x({roughness:1,side:_e}),clay:x({color:"#6b4634",roughness:.5}),rock:_(x({map:Ri("dirt"),bumpMap:Ri("dirt"),bumpScale:3,color:E?"#c9a274":"#8f8d84",roughness:.95-.3*A}),.9)},this.mats.stone=w(this.mats.stone),this.terrain()}terrain(){let s=new Be(52,40,400,300);s.rotateX(-Math.PI/2),s.translate(ci+1,0,Xe-6);let o=s.attributes.position,a=new Float32Array(o.count*4),c=this.o,l=this.terr,h=this.P,f=Object.keys(c.cells).filter(x=>c.cells[x]==="f").map(x=>ye(...x.split(",").map(Number)));for(let x=0;x<o.count;x++){let A=o.getX(x),m=o.getZ(x),_=this.h(A,m);o.setY(x,_);let w=.14,M=Math.hypot(this.h(A+w,m)-_,this.h(A,m+w)-_)/w,E=fi(A*.55+20,m*.55,4),g=fi(A*1.9,m*1.9+8,3),v=nt(.66-h.g*.46,.8-h.g*.3,E*.8+g*.32),y=Math.abs(m-(Xe+Math.sin(A*.42)*.55+(g-.5)*.5)),T=(1-nt(.1,.62,y))*.8;if(c.siege&&A>9.4){let R=1-nt(.3,.95,Math.abs(A-11.55-Math.sin(m*.5)*.5+(g-.5)*.7));T=Math.max(T,R)}for(let[R,D]of f){let L=Math.hypot(A-R,m-D);L<1&&(v=Math.max(v,(1-nt(.4,1,L))*.8))}v*=1-T*.85;let S=this.wetAt(A,m),b=nt(0,.25,S);v*=1-b;let B=nt(.75,1.5,M+(g-.5)*.5);l==="mount"&&(B=Math.max(B,nt(.25,.5,_-.1)*.9*(A<8?1:0)));let C=A<-.4?1-nt(.5,2.4,Math.abs(A+1.8)):0;v*=1-C*.55,c.siege&&A>8.6&&A<17&&(v*=.62);for(let[R,D]of this.pools){let L=Math.hypot(A-R,m-D);S=Math.max(S,(1-nt(.36,.82,L))*.9)}a.set([v,S,T,B],x*4)}s.setAttribute("aS",new Me(a,4)),s.computeVertexNormals();let u=this.wet,d=new Ki({map:Ri("dirt"),roughness:1,metalness:0});d.onBeforeCompile=x=>{Object.assign(x.uniforms,{tG:{value:Ri("grass")},tR:{value:Ri("stone")},cD:{value:new F(...h.dirt)},cG:{value:new F(...h.grass)},uWet:{value:u}}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS; varying vec4 vS; varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=aS; vP=position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tR; uniform vec3 cD; uniform vec3 cG; uniform float uWet; varying vec4 vS; varying vec3 vP; float gWet; ${Li.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")}`).replace("#include <map_fragment>",`vec2 q=vP.xz*.36; mat2 r=mat2(.8,.6,-.6,.8); vec3 d=texture2D(map,q).rgb, d2=texture2D(map,r*q*.31).rgb; d=d*(d2/vec3(.245,.153,.071)*.55+.45); d=mix(vec3(dot(d,vec3(.35,.5,.15))),d,.66)*cD*.92; vec3 gg=texture2D(tG,q*1.05).rgb, g2=texture2D(tG,r*q*.29).rgb; gg=gg*(g2/vec3(.109,.107,.026)*.5+.5)*cG; gg=mix(vec3(dot(gg,vec3(.33))),gg,.74)*vec3(1.02,.98,1.0);
    float lum=dot(gg,vec3(.33)); float nz=wvN(vP.xz*1.7)*.6+wvN(vP.xz*5.3)*.4; float ga=smoothstep(.36,.64,vS.x+(nz-.5)*.75+(lum-.09)*1.6); vec3 k=mix(d,gg,ga); k*=mix(1.,1.16,vS.z*(1.-ga)); vec3 rk=mix(vec3(dot(d,vec3(.4))),d,.35)*1.15; k=mix(k,rk,vS.w*smoothstep(.3,.6,nz+vS.w*.4));
    float pud=smoothstep(.62,.70,wvN(vP.xz*.83+11.)*.75+wvN(vP.xz*2.9)*.25+(uWet-.6)*.11+vS.z*.045-vS.w)*(1.-ga)*step(.2,uWet); float damp=clamp(uWet*.55*(1.-ga*.5)+smoothstep(.02,.35,vS.y)*.9,0.,1.); gWet=max(damp*.62,pud*.97); k*=mix(1.,.52,max(damp*.8,pud)); diffuseColor.rgb=k;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.97,.06,smoothstep(.55,.97,gWet)); roughnessFactor=min(roughnessFactor,1.-gWet*.45);").replace("#include <normal_fragment_maps>","{ float e=.02; float a=nN(vP.xz*26.)+nN(vP.xz*61.)*.5; float bx=nN((vP.xz+vec2(e,0.))*26.)+nN((vP.xz+vec2(e,0.))*61.)*.5-a, bz=nN((vP.xz+vec2(0.,e))*26.)+nN((vP.xz+vec2(0.,e))*61.)*.5-a; vec3 nw=vec3(-bx,0.,-bz)*.55*(1.-smoothstep(.6,.95,gWet)); normal=normalize(normal+(viewMatrix*vec4(nw,0.)).xyz); }")};let p=this.terM=new Ut(s,d);p.receiveShadow=!0,this.S.add(p)}water(){let t=this.terr,e=[];if(t==="river"||t==="moat"){let c=new Be(t==="moat"?2.5:3,44,1,1);c.rotateX(-Math.PI/2),c.translate(t==="moat"?6.85:5.45,0,-5),e.push([c,-.13])}if(t==="harbor"){let c=new Be(46,16,1,1);c.rotateX(-Math.PI/2),c.translate(6,0,12),e.push([c,-.1])}for(let[c,l]of this.pools){let h=new Be(1.7,1.7);h.rotateX(-Math.PI/2),h.translate(c,0,l),e.push([h,-.045])}if(!e.length)return;let i=this.sea==="\uACA8\uC6B8"||this.o.mood==="snow",n=t==="river"||t==="moat"?1:0,s=new Ki({color:i?"#b9cdd6":t==="marsh"?"#39412c":"#2f4642",roughness:i?.28:.09,metalness:0,transparent:!0,opacity:i?.94:.84}),o=this.env.uTime,a=this.wx.k==="rain"?1:0;s.onBeforeCompile=c=>{c.uniforms.uTime=o,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vP; ${Li.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")}`).replace("#include <normal_fragment_maps>",`{ vec2 q=vP.xz; vec2 f=vec2(${t==="moat"?"uTime*.03,-uTime*.10":n?"uTime*.05,-uTime*.55":"uTime*.12,uTime*.10"}); float e=.03; vec2 a=q*vec2(3.4,${n?"1.7":"3.4"})+f*2., b=q*8.5+f*4.; float h0=nN(a)+nN(b)*.4${a?"+nN(q*24.+uTime*7.)*.35":""}; float h1=nN(a+vec2(e*3.4,0.))+nN(b+vec2(e*8.5,0.))*.4${a?"+nN((q+vec2(e,0.))*24.+uTime*7.)*.35":""}; float h2=nN(a+vec2(0.,e*3.))+nN(b+vec2(0.,e*8.5))*.4${a?"+nN((q+vec2(0.,e))*24.+uTime*7.)*.35":""}; vec3 n=vec3(h0-h1,0.,h0-h2)*${i?".25":"1.35"}; normal=normalize(normal+(viewMatrix*vec4(n,0.)).xyz); }`).replace("#include <color_fragment>",`#include <color_fragment>
 { vec2 q=vP.xz; float fo=nN(q*vec2(5.,${n?"1.6":"5."})+vec2(0.,-uTime*${n?"1.5":".2"})); diffuseColor.rgb+=vec3(.22,.25,.24)*smoothstep(.86,.99,fo)*${i?"0.":t==="river"?".8":".12"}; ${i?"float ck=smoothstep(.03,.0,abs(nN(q*4.)-.5)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.93,.97),ck*.5);":""} }`)};for(let[c,l]of e){let h=new Ut(c,s);h.position.y=l,h.renderOrder=1,h.receiveShadow=!0,this.S.add(h)}}flora(){let t=this.rnd,e=this.o,i=e.mood,n=i==="snow",s=this.terr,o=this.sea,a=i==="waste",c=n?"pineS":"pine",l=n?"winter":i==="waste"?"green":o==="\uBD04"?"spring":o==="\uAC00\uC744"?"autumn":o==="\uACA8\uC6B8"?"winter":"green",h=[],f=this.wx.k==="rain"?.8:.98;this.cellTrees={};let u=(T,S,b,B)=>!e.siege&&T>-3.6&&T<16&&S>-2.6&&S<10||h.push([T,this.h(T,S)-.02,S,B?c:l,t()*3|0,b*(B?.185:.172),f*(.86+t()*.24),t()<.5]);for(let T in e.cells)if(e.cells[T]==="f"){let[S,b]=ye(...T.split(",").map(Number));if(e.siege)for(let B=0;B<3;B++){let C=B*2.1+t();u(S+Math.cos(C)*.27,b+Math.sin(C)*.25,.52+t()*.18,t()<.35)}else for(let B=0;B<5;B++){let C=Math.PI*(1.02+B*.24)+(t()-.5)*.12;u(S+Math.cos(C)*.46,b+Math.sin(C)*.44,.62+t()*.24,t()<.4)}}let d=a?60:i==="forest"?620:i==="hill"||s==="mount"?430:360;for(let T=0,S=0;T<d&&S<6e3;S++){let b=ci+(t()-.5)*42,B=Xe+(t()-.66)*32;Math.hypot(Math.max(-3.4-b,0,b-12.4),Math.max(-1-B,0,B-7.3))<.1||B>8.6&&t()<.75||e.siege&&b>7.4&&b<9.8||e.siege&&b>9.8&&b<21&&t()<.72||b>-5.4&&b<5.4&&B>-7.4&&B<0&&t()<.88||b<-.8&&b>-4.8&&B>-.8&&B<7.4||this.wetAt(b,B)>.1||fi(b*.33+3,B*.33)<.45&&t()<.86||(u(b,B,.62+t()*.38,t()<(i==="hill"||s==="mount"?.75:.3)),T++)}let p={el:this.el,uRt:this.env.uR,uTime:this.env.uTime,uFog:this.env.uFog,uFr:this.env.uFr,uPos:this.uPos},x=this.wx.k!=="clear"&&this.wx.k!=="wind",A=n?[.98,1.02,1.08]:x?[.8,.86,.86]:[1.04,.98,.84];this.S.add(Hi(h,{...p,uTint:{value:new F(...A)},map:ai("art/n_trees.webp"),sun:this.sd,sway:.012*(this.wx.k==="wind"?3:1)}));let m=[],_=[],w=a?160:n?700:3e3;for(let T=0;T<w*7&&_.length<w;T++){let S=ci+(t()-.45)*27,b=Xe+(t()-.55)*19;fi(S*.55+20,b*.55,4)<.52-this.P.g*.22+t()*.16||Math.abs(b-Xe-Math.sin(S*.42)*.55)<.5&&t()<.8||e.siege&&S>7.6&&S<8.95||this.deck(S,b)!=null||this.wetAt(S,b)>.12||_.push([S,this.h(S,b)-.012,b,"grass",t()<.85?t()<.5?0:1:2,.06+t()*.08,.42+t()*.3,t()<.5])}if(s==="river"||s==="marsh"||s==="harbor"||s==="moat")for(let T=0;T<900;T++){let S,b;if(s==="moat"){if(b=-16+t()*27,S=5.98+t()*.3-t()*t()*.5,Math.abs(b-se)<1)continue}else if(s==="river"){if(b=-9+t()*20,S=this.riverX(b)+(t()<.5?-1:1)*(.84+t()*.2),this.fordK(b)>.3)continue}else{let C=this.pools[t()*this.pools.length|0];if(!C||T>420)break;let R=t()*6.3;S=C[0]+Math.cos(R)*(.5+t()*.14),b=C[1]+Math.sin(R)*(.5+t()*.14)}let B=t()<.45;_.push([S,Math.max(-.12,this.h(S,b))-.02,b,"grass",B?3:t()<.5?0:1,(B?.15:.1)+t()*.12,.42+t()*.34,t()<.5])}if(s==="moat"||s==="river")for(let T=0;T<46;T++){let S=-15+t()*26;if(Math.abs(S-se)<1.3||this.fordK(S)>.1)continue;let b=(s==="moat"?5.62:this.riverX(S)-1.15)-t()*.35;S>-.4&&S<6.6&&t()<.7||m.push([b,this.h(b,S)-.03,S,"green",t()*3|0,(.24+t()*.22)*.1152,f*(.8+t()*.2),t()<.5])}if(e.siege&&!a)for(let T=0;T<260;T++){let S=-6+t()*17;Math.abs(S-se)<Xn+.3||_.push([Ie-Le/2-.06-t()*.08,s==="moat"?-.14:0,S,"grass",t()*3|0,.12+t()*.16,.44+t()*.25,t()<.5])}let M=n?[1.5,1.35,1.9]:o==="\uAC00\uC744"?[1.5,1.06,.75]:o==="\uACA8\uC6B8"?[1.45,1.2,1.05]:a?[1.5,1.2,.8]:[.74,.74,.5];this.S.add(Hi(_,{...p,map:ai("art/n_grassclump.webp"),uTint:{value:new F(...M).multiplyScalar(f*.92)},sway:.09})),m.length&&this.S.add(Hi(m,{...p,uTint:{value:new F(...A)},map:ai("art/n_trees.webp"),sun:this.sd,sway:.02}));let E=T=>{let S=new zn(1,2),b=S.attributes.position;for(let C=0;C<b.count;C++){let R=b.getX(C),D=b.getY(C),L=b.getZ(C),U=.72+.5*He(R*1.5+T,L*1.5+D*1.7)+.12*He(R*5+T,L*5+D*4);b.setXYZ(C,R*U,D*U*.72,L*U)}S.computeVertexNormals();let B=S.attributes.uv;for(let C=0;C<B.count;C++)B.setXY(C,b.getX(C)*.5+b.getZ(C)*.3,b.getY(C)*.6+b.getZ(C)*.3);return S},g=[E(3),E(9),E(17)];this.rocks=g;let v=this.K,y=(T,S,b,B)=>v.add("rock",g[t()*3|0],O(T,this.h(T,S)+b*.12,S,0,t()*6,0,b,b*(B||1),b*(.8+t()*.4)));for(let T=0;T<110;T++){let S=ci+(t()-.5)*26,b=Xe+(t()-.6)*18,B=S>-.6&&S<12&&b>-.6&&b<6.6;this.deck(S,b)!=null||this.wetAt(S,b)>.1||e.siege&&S>5.5&&S<9.4&&s==="moat"||e.siege&&S>7.4&&S<9||y(S,b,B?.02+t()*.03:.03+t()*t()*.24)}if(s==="river")for(let T of this.fords)for(let S=0;S<13;S++)y(4.7+S*.125+(t()-.5)*.12,T+(t()-.5)*.6,.05+t()*.05,.7);if(s==="mount")for(let T=0;T<120;T++){let S=4.6+t()*3,b=-1.6+t()*9.6,B=Math.min(...[ye(6,1),ye(6,6)].map(C=>Math.hypot(S-C[0],b-C[1])));B<.68||b>1.75&&b<4.4||B>1.25&&b>-.3&&b<6.5||y(S,b,.09+t()*.16,1.1+t()*.8)}}props(){let t=this.K,e=this.rnd,i=this.o,n=(m,_)=>this.h(m,_),o="#"+new X(i.color(i.aO??1)).clone().lerp(new X("#5a4636"),.25).getHexString(),a="#"+new X(i.color(i.dO)).lerp(new X("#5a4636"),.3).getHexString();this.camp=[],this.cf=[];let c=(m,_,w,M)=>{let E=n(m,_),g=O(m,E,_,0,e()*.8-.4,0,w,w,w),v=16,y=(T,S,b,B,C)=>{let R=[],D=[],L=[];for(let z=0;z<v*2;z++){let H=z/(v*2)*6.2832,W=(z+1)/(v*2)*6.2832,it=Y=>1+(Y%2?.035:-.015),ot=(Y,ft,gt)=>[Math.cos(Y)*at(T,S,gt)*it(ft),B+b*(gt-(C?Math.sin(gt*Math.PI)*.1:0)),Math.sin(Y)*at(T,S,gt)*it(ft)],Nt=4;for(let Y=0;Y<Nt;Y++){let ft=ot(H,z,Y/Nt),gt=ot(W,z+1,Y/Nt),Pt=ot(W,z+1,(Y+1)/Nt),ct=ot(H,z,(Y+1)/Nt);for(let me of[ft,Pt,gt,ft,ct,Pt])R.push(...me);let Lt=z%2?.95:.8;for(let me=0;me<6;me++)L.push(Lt,Lt,Lt)}}let U=new ue;return U.setAttribute("position",new It(R,3)),U.setAttribute("color",new It(L,3)),U.computeVertexNormals(),U};t.add("cloth",y(.4,.4,.22,0),g,"#c8b893"),t.add("cloth",y(.47,.03,.4,.2,1),g,"#dccfae"),t.add("cloth",y(.475,.455,.045,.185),g,M),t.add("cloth",y(.415,.405,.05,0),g,M),t.add("wood",qt(.012,.015,.8),dt(g,O(0,.4,0))),t.add("cloth",new Be(.18,.21),dt(g,O(0,.105,.412)),"#2a211a");for(let T=0;T<8;T++){let S=T*.785+.3;t.add("wood",qt(.003,.003,.42,4),dt(g,O(Math.cos(S)*.53,.12,Math.sin(S)*.53,Math.sin(S)*-.9,0,Math.cos(S)*.9)),"#d8cbb0")}},l=(m,_,w)=>{let M=O(m,n(m,_),_,0,w,0,.72,.72,.72);t.add("wood",pt(.5,.02,.02),dt(M,O(0,.22,0)));for(let E of[-1,1])t.add("wood",qt(.013,.016,.3),dt(M,O(E*.23,.13,0)));for(let E=0;E<6;E++)t.add("wood",qt(.006,.007,.62,5),dt(M,O(-.2+E*.08,.3,.03,-.14,0,(e()-.5)*.08)),"#a5825c"),t.add("clay",new Wi(.013,.06,5),dt(M,O(-.2+E*.08,.62,-.015,-.14)),"#b9bdbb")},h=(m,_,w)=>t.add("wood",pt(.13*w,.12*w,.13*w),O(m,n(m,_)+.055*w,_,0,e()*2),"#b8906a"),f=(m,_)=>t.add("wood",qt(.05,.045,.13,12),O(m,n(m,_)+.06,_),"#8a674a"),u=(m,_,w,M)=>{let E=Math.ceil(Math.hypot(w-m,M-_)/.16),g=-Math.atan2(M-_,w-m);for(let v=0;v<=E;v++){let y=at(m,w,v/E),T=at(_,M,v/E);t.add("wood",qt(.013,.017,.3+e()*.05,6),O(y,n(y,T)+.12,T,(e()-.5)*.1,0,(e()-.5)*.1),"#9a785a")}for(let v of[.1,.21])t.add("wood",pt(Math.hypot(w-m,M-_),.018,.018),O((m+w)/2,n((m+w)/2,(_+M)/2)+v,(_+M)/2,0,g),"#8d6c50")},d=(m,_,w)=>{let M=O(m,n(m,_)+.13,_,0,w);t.add("wood",qt(.02,.02,.8,7),dt(M,O(0,0,0,0,0,Math.PI/2)),"#8a6a4e");for(let E=0;E<7;E++)for(let g of[-1,1])t.add("wood",qt(.004,.011,.42,6),dt(M,O(-.33+E*.11,0,0,g*.8)),"#a07c5a")},p=(m,_,w)=>{let M=O(m,n(m,_),_,0,w);for(let E of[-1,1]){t.add("wood",pt(.72,.04,.04),dt(M,O(0,.08,E*.115))),t.add("wood",pt(.04,.46,.04),dt(M,O(.12,.28,E*.115,0,0,.42))),t.add("wood",pt(.04,.46,.04),dt(M,O(-.06,.28,E*.115,0,0,-.42)));for(let g of[-.28,.28])t.add("wood",qt(.09,.09,.03,14),dt(M,O(g,.08,E*.21,Math.PI/2)))}t.add("wood",qt(.018,.018,.42,8),dt(M,O(.03,.47,0,Math.PI/2))),t.add("wood",pt(.95,.03,.03),dt(M,O(-.16,.4,0,0,0,.42)),"#a5815f"),t.add("rock",this.rocks[1],dt(M,O(.27,.5,0,0,0,0,.09,.09,.09)))},x=i.siege;if([[-3.6,.2,.72],[-4.5,1.2,.75],[-3.7,3,.72],[-4.6,3.9,.78],[-3.5,5.7,.75],[-4.4,6.4,.72],[-5.3,2.4,.7],[-5.6,.2,.7],[-5.5,5.1,.72],[-6.4,3.6,.72],[-5.2,-2,.7],[-6.2,-3.2,.7],[-5,-4.4,.68],[-6.6,-.9,.7]].forEach(([m,_,w])=>{x&&this.wetAt(m,_)<.1&&c(m,_,w,o)}),x&&(this.cf.push([-2.9,2],[-3,4.6]),l(-2.5,2.7,1.3),l(-2.6,5.4,1.4)),x)for(let m=0;m<22;m++)(e()<.6?h:f)(-2.6-e()*2.6,-1+e()*7,.55+e()*.4);x&&this.engines(t),this.flags=[[-2.7,1.2],[-2.8,4]],!x&&this.terr==="plain"&&(((_,w,M,E)=>{for(let g=0;g<E/.11;g++)for(let v=0;v<M/.5;v++){let y=_+(v+.5)*.5-M/2,T=w+g*.11-E/2;t.add("cloth",pt(.48,.05,.05),O(y,n(y,T)+.02,T),this.sea==="\uAC00\uC744"?"#b8923c":this.sea==="\uACA8\uC6B8"?"#8d846c":"#5f7038")}})(3.6,-2.9,2.6,1.1),Jo(t,1.2,n(1.2,-3.3),-3.3,.3,.95,"thatch",e),Jo(t,5.7,n(5.7,-3.5),-3.5,-.25,.7,"thatch",e));for(let[m,_]of this.cf){let w=n(m,_);for(let M=0;M<5;M++)t.add("wood",qt(.014,.018,.2,6),O(m+Math.cos(M*1.25)*.05,w+.05,_+Math.sin(M*1.25)*.05,Math.sin(M*1.25)*.9,0,-Math.cos(M*1.25)*.9),"#4a3626");for(let M=0;M<8;M++)t.add("rock",this.rocks[0],O(m+Math.cos(M*.785)*.13,w+.02,_+Math.sin(M*.785)*.13,0,M,0,.035,.03,.035));this.camp.push([m,_])}this.terr==="harbor"&&this.dock(),x&&this.spots(t,h,f,d),x||(this.K.build(this.mats,this.S),this.flagsUp(),this.crowdField())}spots(t,e,i,n){let s=this.terr,o=(a,c)=>this.h(a,c);if(s==="river"){Jo(t,7.15,o(7.15,-.35),-.35,.1,.62,"thatch",()=>.9),Jo(t,7.2,o(7.2,-1.25),-1.25,-.1,.62,"tile",()=>.9);for(let a=0;a<9;a++)(a%2?e:i)(6.75+a%3*.115,.18+(a/3|0)*.13,.8)}if(s==="desert")for(let[a,c]of[[5,1],[6,6]]){let[l,h]=ye(a,c),f=h-.44,u=o(l,f),d=14;for(let p=0;p<3;p++)for(let x=0;x<d;x++){let A=(x+p*.5)/d*6.283;t.add("stone",pt(.105,.07,.08,.9,.9),O(l+Math.cos(A)*.23,u+.03+p*.07,f+Math.sin(A)*.23,0,-A+Math.PI/2))}t.add("clay",qt(.19,.19,.02,16),O(l,u+.12,f),"#1c2c30");for(let p of[-1,1])t.add("wood",qt(.018,.02,.52,6),O(l+p*.24,u+.26,f));t.add("wood",qt(.02,.02,.56,8),O(l,u+.46,f,0,0,Math.PI/2)),t.add("wood",qt(.045,.036,.08,10),O(l+.06,u+.3,f))}if(s==="plain")for(let[a,c]of[[7,1],[7,4],[7,6]]){let[l,h]=ye(a,c);n(l-.52,h-.34,1.2),n(l-.52,h+.34,1.9)}}engines(t){let e=(s,o)=>this.h(s,o),i="wood",n=(s,o,a,c)=>{let l=O(s,e(s,o),o,0,a,0,c,c,c),h=2.3;for(let f of[-1,1])for(let u of[-1,1])t.add(i,qt(.035,.045,h,6),dt(l,O(f*.34,h/2+.12,u*.34,u*.055*-1,0,f*.055)),"#a07a58");for(let f=0;f<4;f++){let u=.24+f*.56,d=.8-f*.075;t.add(i,pt(d+.06,.05,d+.06),dt(l,O(0,u,0)),"#9a7554");for(let p of[-1,1])t.add(i,pt(.04,.4,d-.04),dt(l,O(p*(d/2-.02),u+.24,0)),"#7e5d42"),t.add(i,pt(d-.04,.4,.04),dt(l,O(0,u+.24,p*(d/2-.02))),"#74553c"),t.add(i,pt(d*1.12,.035,.02),dt(l,O(0,u+.26,p*(d/2+.02),0,0,.5*p)),"#b08a66"),t.add(i,pt(.02,.035,d*1.12),dt(l,O(p*(d/2+.02),u+.26,0,.5*p)),"#b08a66")}t.add("cloth",pt(.92,.03,.92),dt(l,O(0,h+.42,0)),"#6d5a40"),t.add(i,pt(.74,.05,.74),dt(l,O(0,h+.14,0)),"#9a7554");for(let f of[-1,1])for(let u of[-1,1])t.add(i,qt(.02,.02,.3,5),dt(l,O(f*.32,h+.28,u*.32)),"#80604a");for(let f of[-.3,0,.3])for(let u of[-1,1])t.add(i,qt(.13,.13,.06,16),dt(l,O(f,.12,u*.42,Math.PI/2)),"#6d4f38");t.add(i,pt(.5,.03,.5),dt(l,O(.52,h-.16,0,0,0,-.9)),"#8d6b4e")};n(-1.55,-1.7,.12,.8),n(1.1,-3.3,.18,.8),this.arms=[],this.treb(-.35,1.15,.05,.86),this.treb(-.45,4.65,-.05,.86),this.terr==="moat"&&(this.foeT=this.treb(12.9,2.7,Math.PI-.08,.74,1))}treb(t,e,i,n,s){let o="wood",a=this.h(t,e),c=new Te,l=new Ii;for(let m of[-1,1])l.add(o,pt(1.5,.06,.07),O(0,.1,m*.26),"#d8bd9a"),l.add(o,pt(.06,1.02,.06),O(.21,.56,m*.24,0,0,.4),"#e0c7a4"),l.add(o,pt(.06,1.02,.06),O(-.21,.56,m*.24,0,0,-.4),"#e0c7a4"),l.add(o,pt(.6,.045,.04),O(0,.45,m*.26),"#c0a484");for(let m of[-.62,0,.62])l.add(o,pt(.06,.06,.62),O(m,.1,0),"#c0a484");l.add(o,qt(.03,.03,.62,8),O(0,1,0,Math.PI/2),"#8a6a4e");for(let m=0;m<8;m++)l.add("rock",this.rocks[m%3],O(-.98+m%3*.16,.07+(m>5?.11:0),.46+(m>>1)%3*.12,0,m,0,.085,.08,.085));l.build(this.mats,c);let h=new Te;{let m=new Ii;m.add(o,qt(.07,.07,.42,14),O(0,0,0,Math.PI/2),"#a5815f"),m.add(o,qt(.026,.026,.8,10),O(0,0,0,Math.PI/2),"#8a6a4e");for(let _ of[-1,1])for(let w=0;w<4;w++)m.add(o,qt(.011,.011,.34,6),O(0,0,_*.36,0,0,w*Math.PI/4),"#8a6a4e");m.build(this.mats,h),h.position.set(-.55,.22,0),c.add(h)}let f=new Te,u=new Ii;u.add(o,qt(.028,.05,1.75,8),O(-.42,0,0,0,0,Math.PI/2),"#e8d0ae"),u.add(o,pt(.3,.34,.34),O(.46,-.26,0),"#a5866a"),u.add("clay",pt(.31,.04,.35),O(.46,-.2,0),"#565858"),u.add("clay",pt(.31,.04,.35),O(.46,-.34,0),"#565858"),u.add("cloth",pt(.18,.03,.14),O(-1.28,-.05,0),"#4a3a28"),u.build(this.mats,f);let d=this.o.crew?this.boulder():new Ut(this.rocks[0],this.mats.rock.clone());this.o.crew||(d.material.vertexColors=!1),d.position.set(-1.28,.07,0),d.visible=!1,d.castShadow=!0,f.add(d),f.position.set(0,1,0),f.rotation.z=-1.15,c.add(f),c.position.set(t,a,e),c.rotation.y=i,c.scale.setScalar(n),this.S.add(c);let p=new Ut(new Ke(.011,.011,1,5),new Ki({color:"#8a6f48",roughness:1}));p.visible=!1,c.add(p);let x=new Ut(d.geometry,d.material);x.visible=!1,x.castShadow=!0,c.add(x);let A={G:c,g:f,b:d,dr:h,rp:p,cs:x,x:t,y:a,z:e,a:i,s:n,foe:s,l:0,t:null};return s||this.arms.push(A),(this.trebs=this.trebs||[]).push(A),A}setLoad(t,e){for(let i of this.trebs||[])if(!!i.foe==!!e&&i.l!==t){let n=i.g.rotation.z,s=[-1.15,-.18,.6,.66][t],o=this.now,a=t>i.l?2200:400;i.l=t;let c=i.t={};t<2&&(i.b.visible=!1),this.tweens.push(l=>{if(i.t!==c)return!1;let h=Wt((l-o)/a,0,1),f=Math.floor(h*6)/6,u=at(f,h,.35);return i.g.rotation.z=at(n,s,u),h<1&&Math.random()<.1&&this.puff(i.x-.4*Math.cos(i.a),i.z,1,"#a5977c",.5),h>=1&&t>=2&&(i.b.visible=!0,i.b.scale.setScalar(t>=3?.185:.125),this.puff(i.x-1*Math.cos(i.a)*i.s,i.z,4,"#a5977c",.6)),h<1}),i.pull=[o,o+a]}}loader(t,e,i,n){for(let s of this.arms||[]){let o=e*.58;if(!n){s.cy=null,s.lo=null,s.rp.visible=!1,s.cs.visible=!1;continue}s.t={},s.l=2;let a=Wt(t/o,0,1),c=at(a,nt(0,1,a),.45),l=at(-1.15,.62,c);s.g.rotation.z=l+(a>=1?.012*Math.exp(-(t-o)*5)*Math.sin((t-o)*26):0);let h=4;s.dr.rotation.z=c*h*Math.PI+Math.PI/8;let f=Math.floor(c*h*4);s.ck!==f&&(s.ck=f,a<1&&f&&s===this.arms[0]&&Gi("chain",.07)),s.lo=a<1?{c:c*h}:null;let u=-1.02*Math.cos(l),d=1-1.02*Math.sin(l),p=u+.55,x=d-.24,A=Math.hypot(p,x);s.rp.visible=!0,s.rp.scale.set(1,A,1),s.rp.position.set(-.55+p/2,.24+x/2,0),s.rp.rotation.z=Math.atan2(-p,x);let m=(t-o)/(e-o),_=(t-e)/(i-e),w=m>=1,M=w?_:m;if(s.b.visible=m>=.86,s.b.scale.setScalar(at(.125,.185,nt(.84,.92,_))),M>0&&M<1){let E=-1.28*Math.cos(l)-.07*Math.sin(l),g=1-1.28*Math.sin(l)+.07*Math.cos(l),v=[-.86,.1,.6],y=[-.9,.28,.6],T=[E+.02,.28,.1],S=[E,g+.02,0],b=(C,R,D)=>C.map((L,U)=>at(L,R[U],D)),B=M<.24?b(v,y,nt(.1,.24,M)):M<.7?b(y,T,nt(-.04,1.04,(M-.24)/.46)):b(T,S,nt(.7,.82,M));M>=.7&&M<.84&&(B[1]+=.05*Math.sin((M-.7)/.14*Math.PI)),s.cs.visible=M<.9,s.cs.position.set(...B),s.cs.scale.setScalar(w?.15:.125),s.cy={u:M,S:B,C:T,dt:w?i-e:e-o}}else s.cy=null,s.cs.visible=!1}}crewMan(t,e){let i=t.R,n=t.i,s=t[0],o=t[4],a=e*.001+t[6],c,l,h=76,f=1,u=i.cy,d=(w,M)=>(Math.floor(w*M)%M+M)%M,p=1.24*uu/i.s;if(n<4){let w=n%2?1:-1,M=n<2?-1:1;c=-.55+w*.1152,l=M*.36,f=-w;let E=i.lo?i.lo.c+(M>0?.5:0):i.hc||0;i.lo&&(i.hc=0);let g=i.lo?d(E,24):0;h=i.lo?w<0?g:23-g:76+(Math.sin(a*1.1)>0?1:0),i.lo||(c+=w*.05)}else if(n<6){let w=n===4?-1:1,M=n===4?-1.24:-.58,E=n===4?.7:.86;if(u){let{u:g,S:v}=u,y=v[0]+w*.18,T=v[2]+(w>0?.07:.03),S=-.86+w*.18,b=.6+(w>0?.07:.03),B=u.C[0]+w*.18,C=u.C[2]+(w>0?.07:.03);f=-w;let R=(D,L,U,z)=>Math.hypot(U-D,z-L);if(g<.08){let D=nt(0,.08,g);c=at(M,S,D),l=at(E,b,D),h=60+d(D*R(M,E,S,b)/p+.1,16)}else if(g<.24){c=y,l=T;let D=nt(.1,.24,g);h=g<.1?40+Math.round(11*(1-nt(.08,.1,g))):40+Math.min(11,Math.round(D*11))}else if(g<.7){c=y,l=T;let D=R(S,b,y,T)/p*1.15;h=24+d(w>0?D:1-D,16)}else if(g<.84)c=B,l=C,h=52+Math.min(7,Math.floor((g-.7)/.14*8));else{let D=nt(.84,1,g),L=R(B,C,M,E)/p;c=at(B,M,D),l=at(C,E,D),f=M>B?1:-1,D>.97&&(f=-w),h=D>=.99?76:60+d(D*L+.1,16)}}else c=M,l=E,f=-w,h=76+(Math.sin(a*1.2)>0?1:0)}else c=n===6?-1.12:-.28,l=n===6?1.02:-.74,h=76+(Math.sin(a*1)>0?1:0);i.foe&&(f=-f);let x=Math.cos(i.a),A=Math.sin(i.a),m=i.x+(c*x+l*A)*i.s,_=i.z+(-c*A+l*x)*i.s;s.add(m,this.ground0(m,_)+.028,_,h,f,o,.97,0,1,0)}ladPos(t,e,i){if(this.lads)return this.ladMan(t,e,i);let n=t.tt,s=t.tf,o=this.ladZ,a=this.now;e.li==null&&(t.men.filter(C=>C.alive).sort((C,R)=>R.b-C.b||C.a-R.a).forEach((C,R)=>C.li=R),e.li==null&&(e.li=0));let c=e.li%4,l=Math.floor(e.li/4),h=s?4:2.9,f=(s?1.7+l*.92:.35+l*.6)+e.d*.16,u=o+op[c];un=0,e.ov=null;let d=(C,R)=>(Math.floor(C*R)%R+R)%R,p=7.335,x=1.24*uu;if(n<f){let C=i(Math.min(7,this.ladX||7),o),R=nt(f-.75,f-.05,n),D=C[0],L=C[2],U=Math.min(.3,Math.max(0,n-1.2)*.05);return C[0]=at(Math.min(7.12,D+(s?U:U*2)),p,R),C[2]=at(L,u,R),C[1]=this.ground0(C[0],C[2]),C[3]=1,e.ov={v:0,fr:R>0&&R<1?Math.floor(a*.0085+e.ph*4)%4:4,fl:1},C}let A=(n-f)/h,m=1.7;if(A<1){let C=m/(.956*uu),R=A*C+e.ph%1,D=.012*Math.sin(R*12.566),L=.05+m*A;return e.ov={v:1,fr:d(R,24),fl:1},[p+.245*(L-.05)+.006*D,L+D*.35,u+.006*Math.sin(R*6.283),1]}let _=Math.floor(e.li/3),w=7.98+.21*(e.li%3),M=s?this.wFr(n):o-1.32,E=Math.min(o+.22,M+.12+.125*_)+.04*(e.li%3),g=n-f-h,v=.55,y=s?Math.max(11.2+l*.22,f+h+v+.55):f+h+v+.35,T=n-y;if(g<v){let C=g/v;return e.ov={v:1,fr:24+Math.min(7,Math.floor(C*8)),fl:1},[at(p+.245*m,7.93,nt(0,1,C)),.05+m+(Ei-.05-m)*C+.13*Math.sin(C*Math.PI),u,1]}if(T<0){let C=g-v,R=Math.hypot(w-7.93,E-u),D=nt(0,Math.max(.25,R/.62),C),L=s&&this.wf&&this.wf.n>0,U=_<3,z=a*95e-5+e.ph*1.7,H=z-Math.floor(z),W=L&&U?nt(.36,.52,H)*(1-nt(.66,.95,H)):0;return e.ov=D<1?{v:0,fr:Math.floor(a*.0085+e.ph*4)%4,fl:s&&L&&E<u?-1:1}:{v:1,fr:L&&U?32+d(H,16):48,fl:s&&L?-1:1,ln:L&&!U?.03*Math.sin(a*.003+e.ph):0},[at(7.93,w,D),Ei,at(u,E,D)-.075*W,1]}if(T<.5)return e.ov={v:0,fr:Math.floor(a*.0085+e.ph*4)%4,fl:1},[at(w,8.84,nt(0,.5,T)),Ei,E,1];if(T<1.02){let C=(T-.5)/.52,R=this.ground0(9.28,E);return e.ov={v:1,fr:49,fl:1},[at(8.84,9.28,C),at(Ei,R,C*C)+.14*Math.sin(C*Math.PI),E,1]}let S=i(),b=nt(1.02,1.02+Math.max(.5,Math.hypot(S[0]-9.28,S[2]-E)/.75),T);if(b>=1&&n>16.5)return S;let B=[at(9.28,S[0],b),0,at(E,S[2],b),S[3]];return B[1]=this.ground0(B[0],B[2]),e.ov={v:0,fr:b<1?Math.floor(a*.0085+e.ph*4)%4:4,fl:1},B}wFr(t){return this.ladZ-.1-1.22*nt(6.3,9.7,t)}wallFight(t){let e=this.wf||(this.wf={n:0,L:this.wm.filter(s=>s[3]>this.ladZ-1.75&&s[3]<this.ladZ+.45&&!s[9]).sort((s,o)=>o[3]-s[3])});e.T=t;let i=Math.max(1,e.L.length);e.L.forEach((s,o)=>{s.w=6.5+o/i*3.2});let n=0;for(let s of e.L)s[9]||(s.rk=n++);if(e.n=n,t>6&&n&&Math.random()<.14){let s=this.wFr(t)-.02;for(let o=0;o<4;o++)this.emit({x:8+Math.random()*.5,y:Ei+.42,z:s,vx:(Math.random()-.5)*1.2,vy:.5+Math.random()*.8,vz:(Math.random()-.5)*1.2,g:3.2,c:new X("#ffd89a"),s:.02,gs:-.01,a:1,t0:this.now,T:300})}}wallMan(t,e){let i=this.wf.T,n=this.crV,s=nt(3.4,5.6,i),o=8+.24*(t.rk%2)+.06,a=Math.max(this.ladZ-1.9,this.wFr(i)-.13-.13*Math.floor(t.rk/2));t.lz=t.lz==null?t[3]:t.lz+(a-t.lz)*.1;let c=at(t[1],o,s),l=at(t[3],t.lz,s);if(i>=t.w){t[9]=1,this.dead.push({key:"v"+this.o.dO,x:c,y:Ei,z:l,t0:this.now,dir:1,flip:1,size:Al,foot:Al*.0917,fr:50});return}let h=e*9e-4+t[6]*1.7,f=h-Math.floor(h),u=s>.8&&t.rk<4,d=u?nt(.36,.52,f)*(1-nt(.66,.95,f)):0;n.add(c,Ei+.02,l+.065*d,u?32+Math.floor(f*16)%16:48,1,Al,.95,0,1,u?0:.03*Math.sin(e*.003+t[6]),u?32+(Math.floor(f*16)+1)%16:48,1,u?f*16%1:0)}sling(t,e,i,n,s,o,a){let c=o?[this.foeT].filter(Boolean):this.arms||[],l=this.now;c.forEach((h,f)=>{let u=f*150,d=h.t={},p=h.g.rotation.z,x=u+330,A=1050,m=h.b.clone();m.material=h.b.material,m.visible=!1;let _=(a?.185:.125)*h.s;m.scale.setScalar(_);let w=!1,M=!1,E=new F;h.l=0,this.tweens.push(g=>{let v=g-l-u,y=Wt(v/430,0,1);h.t===d&&(h.g.rotation.z=v<430?at(p,-1.62,y*y*y*(y*(6*y-15)+10)):-1.15-.47*Math.exp(-(v-430)/500)*Math.cos((v-430)/170));let T=Wt((g-l-x)/A,0,1);if(g-l>x&&!w&&(w=!0,h.b.visible=!1,h.g.updateWorldMatrix(!0,!1),E.set(-1.28,.1,0).applyMatrix4(h.g.matrixWorld),this.S.add(m),m.visible=!0,this.puff(h.x-.9*Math.cos(h.a)*h.s,h.z,5,this.o.crew?"#6f5a3e":"#a5977c",this.o.crew?.6:1.1)),w&&!M){let S=f?Math.random()*0+.1:0;if(m.position.set(at(E.x,e+S,T),at(E.y,i,T)+7.2*T*(1-T),at(E.z,n+(f?.22:0),T)),m.rotation.set(v*.008,v*.006,0),Math.random()<.6&&this.emit({x:m.position.x,y:m.position.y,z:m.position.z,vx:0,vy:0,vz:0,g:0,c:new X("#8d8674"),s:.1,gs:.22,a:.32,t0:this.now,T:460}),T>=1){M=!0;let b=e+S,B=n+(f?.22:0);this.land(m,b,i,B,a)||this.S.remove(m),f===0&&s&&s()}}return v<2600})}),c.length||s&&s()}crH(t,e){let i=0;for(let n of this.pit){let s=Math.hypot(t-n.x,e-n.z);s<n.r*1.9&&(i+=this.crK(n,t,e,s))}return i}crK(t,e,i,n){let s=Math.atan2(i-t.z,e-t.x),o=n/(t.r*(1+.1*Math.sin(s*3+t.s)+.07*Math.sin(s*5+t.s*2.3)+.04*Math.sin(s*11+t.s))),a=-t.d*(1-nt(.12,.98,o)),c=t.d*.42*Math.exp(-Math.pow((o-1.1)/.2,2))*(1+.35*Math.sin(s*7+t.s*1.7));return a+c}land(t,e,i,n,s){if(!this.o.crew)return this.land0(t,e,i,n,s);let o=this.h16(e,n),a=this.deck(e,n),c=i>o+.45||e>Ie-Le/2-.15&&e<Ie+Le/2+.15;this.mute=1;let l=this.land0(t,e,i,n,s);return this.mute=0,c?this.vWall(i,n,s):a!=null?(this.vEarth(e,a,n,!1),this.vWood(e,a+.1,n,30,[0,0],1)):this.wetAt(e,n)>.3?this.vWater(e,n,s):this.vEarth(e,o,n,s),l}land0(t,e,i,n,s){let o=this.h16(e,n),a=this.deck(e,n);if(i>o+.45||this.o.siege&&e>Ie-Le/2-.15&&e<Ie+Le/2+.15)return this.boom(e,i,n,s?44:24),this.cloud(Math.min(e,Ie-Le/2),i,n,s?40:30,{k:s?1.25:1,w:.3,h:.6,d:.6,sp:1.35,T:1400,up:.45}),this.cloud(Ie-.25,Ei+.05,n,s?26:18,{k:s?1.2:.95,w:.5,h:.25,d:.6,sp:.35,T:2300,up:.8,t:160}),!1;if(a!=null)return this.boom(e,i,n,s?44:24),this.splinter(e,a+.05,n,24),!1;if(this.wetAt(e,n)>.3){this.stop(70),this.shake(6*.016,300),Gi("splash");for(let u=0;u<110;u++){let d=Math.random()*6.283,p=Math.random(),x=u%3,A=new X(["#c2d0cd","#93a9a6","#dbe5e2"][x]);this.emit({x:e+Math.cos(d)*.12,y:-.05,z:n+Math.sin(d)*.12,vx:Math.cos(d)*(.2+p*.9),vy:1.6+Math.random()*(x?2.2:3.2),vz:Math.sin(d)*(.2+p*.9),g:5.4,c:A,s:x?.12+Math.random()*.12:.03,gs:x?.32:.01,a:x?.36:.8,t0:this.now+Math.random()*50,T:750+Math.random()*450})}return!1}if((this.pit||[]).some(u=>Math.hypot(u.x-e,u.z-n)<u.r*.8))return this.boom(e,o+.05,n,s?52:30),this.burst(e,n,10,this.M.dirt,.9),t.position.set(e+.05,this.h(e,n)+t.scale.y*.4,n+.04),t.rotation.set(.4,1.9,.8),!0;let c={x:e,z:n,r:s?.4:.29,d:s?.17:.12,s:Math.random()*6.28};(this.pit=this.pit||[]).push(c),this.crDig(c),this.boom(e,o+.05,n,s?52:30);let l=new X(this.M.dirt).multiplyScalar(.62),h=new X(this.M.dirt).multiplyScalar(.9);for(let u=0;u<(s?90:55);u++){let d=Math.random()*6.283,p=.25+Math.random()*1.25;this.emit({x:e+Math.cos(d)*c.r*.5,y:o+.05,z:n+Math.sin(d)*c.r*.5,vx:Math.cos(d)*p,vy:1.5+Math.random()*(s?3.4:2.4),vz:Math.sin(d)*p,g:6.4,c:u%3?l:h,s:.035+Math.random()*.065,gs:0,a:1,t0:this.now,T:800+Math.random()*600})}this.burst(e,n,s?26:16,"#"+h.getHexString(),s?1.25:.95),t.position.set(e+.03,o-c.d*.72+t.scale.y*.42,n-.02),t.rotation.set(1.1,c.s,.6),t.castShadow=!0;let f=t.material;for(let u=0;u<(s?15:9);u++){let d=new Ut(t.geometry,f),p=Math.random()*6.283,x=c.r*(1+Math.random()*1.5),A=e+Math.cos(p)*x,m=n+Math.sin(p)*x;if(this.wetAt(A,m)>.2)continue;let _=t.scale.y*(.12+Math.random()*.24);d.scale.set(_,_*.8,_*1.1),d.position.set(A,this.h(A,m)+_*.3,m),d.rotation.set(p,p*2,p*3),d.castShadow=!0,this.S.add(d)}return this.rehex(),!0}crDig(t){let e=this.terM,i=t.r*2.6;if(e&&this.pl){let p=e.geometry.attributes.position;for(let x=0;x<p.count;x++){let A=Math.hypot(p.getX(x)-t.x,p.getZ(x)-t.z);A<t.r*1.75&&p.setY(x,p.getY(x)-(t.d*1.35+.05)*(1-nt(t.r*1.15,t.r*1.75,A)))}p.needsUpdate=!0}let n=56,s=new Float32Array((n+1)*(n+1)*3),o=[];for(let p=0;p<=n;p++)for(let x=0;x<=n;x++){let A=t.x+(x/n*2-1)*i,m=t.z+(p/n*2-1)*i,_=(p*(n+1)+x)*3;if(s[_]=A,s[_+1]=this.h(A,m)+.012,s[_+2]=m,x<n&&p<n){let w=p*(n+1)+x;o.push(w,w+n+1,w+1,w+1,w+n+1,w+n+2)}}let a=new ue;a.setAttribute("position",new Me(s,3)),a.setIndex(o),a.computeVertexNormals();let c=this.env.uSh.value,l=new F(-c.x,.95,-c.z).normalize(),h=this.gp?this.gp.uniforms.uW.value:new F(1,1,1),f=this.pm0&&this.pm0.uniforms,u=new Xt({transparent:!0,depthWrite:!0,uniforms:{C:{value:new ce(t.x,t.z,t.r,t.s)},L:{value:l},W:{value:h},D:{value:new X(this.M.dirt)},map:{value:this.plT||null},VP:{value:f?f.VP.value:new jt},wet:{value:this.wx.k==="rain"?.78:1},sn:{value:this.hlS?1:0}},vertexShader:"varying vec3 p; varying vec3 nn; void main(){ p=position; nn=normal; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:`uniform vec4 C; uniform vec3 L; uniform vec3 W; uniform vec3 D; uniform sampler2D map; uniform mat4 VP; uniform float wet; uniform float sn; varying vec3 p; varying vec3 nn; ${Li}
   void main(){ vec2 e=p.xz-C.xy; float r=length(e)/C.z, a=atan(e.y,e.x); float w=1.+.10*sin(a*3.+C.w)+.07*sin(a*5.+C.w*2.3)+.04*sin(a*11.+C.w); float q=r/w;
    float f1=n(p.xz*22.), f2=n(p.xz*58.+4.), f3=n(p.xz*9.+7.); vec3 N=normalize(nn+vec3(n(p.xz*30.+1.)-.5,0.,n(p.xz*30.+9.)-.5)*.75+vec3(n(p.xz*80.+3.)-.5,0.,n(p.xz*80.+5.)-.5)*.5);
    float li=max(dot(N,L),0.); vec4 v=VP*vec4(p,1.); vec3 base=texture2D(map,clamp(v.xy/v.w*.5+.5,vec2(.002),vec2(.998))).rgb; vec3 soil=mix(D*vec3(.62,.54,.46),D*vec3(.92,.84,.74),f1*.6+f2*.4)*wet; float in_=1.-smoothstep(.55,1.02,q); soil*=mix(1.,.62,in_); vec3 y=soil*(.34+1.25*li); y*=mix(1.,.72,1.-smoothstep(0.,.55,q));
    float ray=smoothstep(.42,.80,n(vec2(a*4.2+C.w*3.,r*.7))+.30*(f1-.5)); float al=1.-smoothstep(1.18,1.42,q+(f3-.5)*.5+(f1-.5)*.35); float ej=ray*(1.-smoothstep(1.2,2.45,r))*.72+smoothstep(.70,.80,f2+f1*.12)*(1.-smoothstep(1.3,2.4,r))*.75; al=max(al,clamp(ej,0.,.85)); if(al<.03) discard;
    float out_=smoothstep(1.0,1.5,q); y=mix(y,mix(y,base*.8,.25),out_); y=min(y,.94); vec3 A=2.51-2.43*y,B=.03-.59*y,E=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*E,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),al); }`}),d=new Ut(a,u);d.frustumCulled=!1,d.renderOrder=.6,this.S.add(d),(this.pitM=this.pitM||[]).push(d)}boom(t,e,i,n=26){if(this.o.crew){let s=this.now;this.tweens.push(o=>o-s<55?!0:(this.stop(n>30?110:80),!1))}else this.stop(n>30?110:80);this.shake((n>30?9:6)*.016,350),Gi("stone",n>30?1:.7),this.dustRing(t,i,null,14);for(let s in this.units){let o=this.units[s],a=Math.hypot(o.x-t,o.z-i);if(!o.gone&&a<.7){let c=[(o.x-t)/(a||1)||1,(o.z-i)/(a||1)||0];this.hitAt(o,c,.25,420),o.hd=[c[0],c[1],.35],setTimeout(()=>{o.hd=null},900)}}for(let s=0;s<n;s++)this.emit({x:t+(Math.random()-.5)*.4,y:e+Math.random()*.2,z:i+(Math.random()-.5)*.4,vx:(Math.random()-.6)*2.6,vy:.8+Math.random()*2.6,vz:(Math.random()-.5)*2.4,g:6,c:new X(Math.random()<.5?"#6f695c":"#4d4840"),s:.04+Math.random()*.07,gs:0,a:1,t0:this.now,T:700+Math.random()*600});this.puff(t,i,14,"#877c66",1.7)}bridge(){let t=this.br=new Te,e=new Ii,i=Re(8),n=2.02,s=1.72;t.position.set(7.6,.02,se);for(let a=0;a<19;a++)e.add("wood",pt(n/19-.008,.07,s+(i()-.5)*.03),O(-n*(a+.5)/19,0,(i()-.5)*.02),["#e0c7a4","#cdb18e","#b89d7e","#d6bc98"][a*7%4]);for(let a of[-.72,-.25,.25,.72])e.add("wood",pt(n,.09,.09),O(-n/2,-.07,a),"#6b4e38");for(let a of[.12,.7,1.32,1.92])e.add("clay",pt(.07,.085,s+.05),O(-a,.004,0),"#5a5c5c");for(let a of[-1,1]){e.add("wood",pt(n,.1,.07),O(-n/2,.07,a*(s/2-.02)),"#b0957a");for(let c=0;c<9;c++)e.add("wood",qt(.022,.024,.17,6),O(-.12-c*.225,.1,a*(s/2-.02)),"#5f4632");e.add("clay",new ss(.07,.018,6,14),O(-1.55,.13,a*(s/2-.02)),"#4c4f50")}e.build(this.mats,t),this.S.add(t);let o=new ss(.036,.0125,5,8);o.scale(1.45,1,1),this.ch=new Ni(o,new Ki({color:"#5d6162",roughness:.45,metalness:.6}),88),this.ch.castShadow=!0,this.ch.frustumCulled=!1,this.S.add(this.ch),this.setBr(0)}setBr(t){this.brK=t;let e=(1-t)*1.5;this.br.rotation.z=-e;let i=new jt,n=new F(1,0,0),s=new $e,o=new $e,a=new F,c=new F(1,1,1),l=0;for(let h of[-1,1]){let f=se+h*.84,u=new F(7.64,1.88,f),d=new F(7.6-Math.cos(e)*1.55+Math.sin(e)*-.13,.02+Math.sin(e)*1.55+Math.cos(e)*.13,f),p=this.cut?1:0,x=44,A=u.distanceTo(d),m=Math.min(x,Math.max(4,Math.round(A/.078)));for(let _=0;_<m;_++){let w=E=>{let g=u.clone().lerp(d,E);return g.y-=Math.sin(E*Math.PI)*(.05+.1*t),g},M=w((_+.5)/m);a.copy(w((_+1)/m)).sub(w(_/m)).normalize(),s.setFromUnitVectors(n,a),o.setFromAxisAngle(n,_%2?0:Math.PI/2),s.multiply(o),i.compose(M,s,c),this.ch.setMatrixAt(l++,i)}}this.ch.count=l,this.ch.instanceMatrix.needsUpdate=!0}dropBr(t){if(!this.br||this.brK>.98)return t&&t();let e=this.now,i=!1,n=!1;this.punch(6.5,se,1.13,450,1250,700),this.tweens.push(s=>{let o=s-e;if(!n){n=!0,Gi("chain"),this.shake(2.4*.016,160);for(let c of[se-.84,se+.84])for(let l=0;l<4;l++)this.emit({x:7.55,y:1.75+Math.random()*.2,z:c,vx:-1.2*Math.random(),vy:Math.random()*1.4,vz:(Math.random()-.5)*1.6,g:6,c:new X("#ffd890"),s:.05,gs:0,a:1,t0:this.now,T:320})}let a;if(o<350)a=.05*nt(0,350,o)+Math.sin(o*.07)*.006;else if(o<1100){let c=(o-350)/750;a=.05+.95*Math.pow(c,2.7)}else{let c=o-1100;if(a=1-.026*Math.exp(-c/130)*Math.abs(Math.sin(c*.0135)),!i){i=!0,a=1,this.stop(90),this.shake(9.5*.016,500),Gi("bridge"),this.dustRing(5.65,se,[-1,0],26);for(let l=0;l<12;l++)this.puff(5.5+Math.random()*.2,se+(Math.random()-.5)*1.8,1,"#8a7a5a",1.5);for(let l=0;l<150;l++){let h=Math.random()<.5?-1:1,f=l%3,u=new X(["#c2d0cd","#93a9a6","#dbe5e2"][l%3]);f?this.emit({x:5.95+Math.random()*1.7,y:-.05,z:se+h*(.86+Math.random()*.14),vx:(Math.random()-.5)*.4,vy:1.1+Math.random()*1.9,vz:h*(.25+Math.random()*.9),g:5.2,c:u,s:.09+Math.random()*.1,gs:.3,a:.34,t0:this.now+Math.random()*60,T:620+Math.random()*380}):this.emit({x:5.95+Math.random()*1.7,y:-.02,z:se+h*(.84+Math.random()*.1),vx:(Math.random()-.5)*.8,vy:1.6+Math.random()*2.2,vz:h*(.5+Math.random()*1.3),g:6,c:u,s:.022+Math.random()*.03,gs:.01,a:.8,t0:this.now,T:700+Math.random()*350})}this.burst(5.55,se,24,this.M.dirt,1.15);for(let l in this.units){let h=this.units[l];!h.gone&&Math.hypot(h.x-5.4,h.z-se)<1.6&&this.hitAt(h,[-1,0],.1,200)}this.rehex()}if(c>620)return this.setBr(1),t&&t(),!1}return this.setBr(Math.min(1,a)),!0})}raiseBr(t){if(!this.br||this.brK<.02)return t&&t();let e=this.now;this.tweens.push(i=>{let n=Wt((i-e)/1500,0,1);return this.setBr(1-nt(0,1,n)),n>=1&&(this.rehex(),t&&t()),n<1})}rehex(){let t=this.hm;t&&(this.S.remove(t),t.geometry.dispose(),t.material.dispose(),this.hexes(),this._pm&&this.paint(this._pm))}paint(t){this._pm=t,super.paint(t)}hxY(t,e){return this.deck(t,e)??this.h(t,e)}chunks(){if(this.ck)return this.ck;let t=this.wb.z,e=Re(33),i=[],n=3,s=8,o=6;for(let f=0;f<n;f++)for(let u=0;u<s;u++)for(let d=0;d<o;d++){let p=Le/n,x=(Ei+.26)/s,A=.88/o,m=u%2*.5*A;i.push({p:[Ie-Le/2+(f+.5)*p,(u+.5)*x,t-.44+(d+.5)*A+(m-A*.25)*.6],s:[p*(.94+e()*.05),x*.95,A*(.93+e()*.05)],v:[0,0,0],r:[0,0,0],w:[0,0,0],i:f,j:u,k:d,on:!1,rest:!1,dl:0})}let a=pt(1,1,1,1,1);{let f=a.attributes.uv;for(let u=0;u<f.count;u++)f.setXY(u,f.getX(u)*.28,f.getY(u)*.2)}let c=this.mats.stone.clone();c.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 { float l=dot(diffuseColor.rgb,vec3(.33,.45,.22)); diffuseColor.rgb=mix(vec3(l)*vec3(1.16,1.0,.78),diffuseColor.rgb,.30)*.62; }`)},c.customProgramCacheKey=()=>"chunk",c.vertexColors=!1,c.bumpScale=1.2,c.color.set("#ffffff");let l=this.pl?this.ckPl(i):new Ni(a,c,i.length);l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.visible=!1,this.S.add(l);let h=new X;return i.forEach((f,u)=>l.setColorAt(u,h.setScalar(.62+e()*.5))),this.ck={L:i,M:l},this.ckDraw(),this.ck}ckPl(t){let e=new ne(1,1,1,3,3,3),i=t.length,n=new Float32Array(i*3),s=new Float32Array(i*3);t.forEach((l,h)=>{n.set(l.p,h*3),s.set(l.s,h*3)}),e.setAttribute("iP",new Ge(n,3)),e.setAttribute("iS",new Ge(s,3));let o=this.pm0.uniforms,a=this.env.uSh.value,c=new Xt({uniforms:{map:o.map,VP:o.VP,W:o.W,st:{value:this.krT||this.mats.stone.map},L:{value:new F(-a.x,.95,-a.z).normalize()}},vertexShader:`attribute vec3 iP; attribute vec3 iS; uniform mat4 VP; varying vec4 q; varying vec3 vP; varying vec3 vO; varying float mv;
   float h3(vec3 p){ return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55); }
   void main(){ vec3 r=iP+position*iS; q=VP*vec4(r,1.); vec3 c=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; mv=smoothstep(.02,.22,length(c-iP)); vec3 p=position; float e=step(.49,abs(p.x))+step(.49,abs(p.y))+step(.49,abs(p.z)); p*=mix(1.,(e>2.5?${this.krT?".58":".66"}:e>1.5?${this.krT?".80":".84"}:1.02)+.30*(h3(floor(p*3.1+.5)+iP*7.)-.5),mv); vO=p*iS+iP; vec4 w=instanceMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D map; uniform sampler2D st; uniform vec3 W; uniform vec3 L; varying vec4 q; varying vec3 vP; varying vec3 vO; varying float mv; void main(){ vec3 y=texture2D(map,clamp(q.xy/q.w*.5+.5,vec2(.002),vec2(.998))).rgb; if(mv>.001){ vec3 N=normalize(cross(dFdx(vP),dFdy(vP))); float li=max(dot(N,L),0.); vec2 t=vO.xy*.9+vO.zz*vec2(.8,.3); vec3 s=texture2D(st,t).rgb; float l=dot(s,vec3(.33,.45,.22)); vec3 b0=texture2D(map,clamp(q.xy/q.w*.5+.5,vec2(.002),vec2(.998)),4.5).rgb; vec3 k=mix(vec3(.20,.145,.085),b0,.55)*(.40+1.5*l)*(.42+1.1*li); ${this.krT?"k=texture2D(st,vO.xy*.55+vO.zz*vec2(.5,.3)).rgb*(.55+.75*li);":""} y=mix(y,k,mv); } y=min(y,.95); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),1.); }`});return new Ni(e,c,i)}ckDraw(){let{L:t,M:e}=this.ck,i=new jt,n=new $e,s=new pi,o=new F,a=new F;t.forEach((c,l)=>{s.set(...c.r),n.setFromEuler(s),o.set(...c.p),a.set(...c.s),c.hide&&a.setScalar(0),i.compose(o,n,a),e.setMatrixAt(l,i)}),e.instanceMatrix.needsUpdate=!0}ckRun(t,e){let{L:i}=this.ck,n=this.now,s=n,o=this.ckT={};this.tweens.push(a=>{let c=Math.min(.04,(a-s)/1e3);s=a;let l=a-n;for(let h of i){if(!h.on||h.rest||l<h.dl)continue;h.go||(h.go=1),h.v[1]-=9.5*c;for(let d=0;d<3;d++)h.p[d]+=h.v[d]*c,h.r[d]+=h.w[d]*c;let f=h.p[0],u=this.wallDown?f>5.7&&f<9.2?Math.max(this.rubY(f)-.1,-.1):this.h(f,h.p[2]):-.13;if(h.p[1]<u+h.s[1]*.4){if(!this.wallDown||f<6){if(!h.sp){h.sp=1;for(let d=0;d<5;d++)this.emit({x:f,y:-.05,z:h.p[2],vx:(Math.random()-.5)*.8,vy:.8+Math.random()*1.4,vz:(Math.random()-.5)*.8,g:5,c:new X("#c9d6d4"),s:.05+Math.random()*.05,gs:0,a:.8,t0:this.now,T:560})}h.p[1]<-.55&&(h.rest=!0,h.hide=!0);continue}h.p[1]=u+h.s[1]*.4,Math.abs(h.v[1])<.7?h.rest=!0:(h.v[1]*=-.22,h.v[0]*=.5,h.v[2]*=.5,h.w=h.w.map(d=>d*.4),Math.random()<.4&&this.puff(f,h.p[2],1,"#a59b86",.9))}}return this.ckDraw(),l>=t?(e&&e(),!1):!0})}crack(){if(!this.wb)return;let t=this.chunks(),e=this.wb.z;if(this.wallDown=!1,t.M.visible=!0,!this.crk){let o=Ns(256,384,(c,l,h)=>{let f=Re(12);c.clearRect(0,0,l,h);let u=(d,p,x,A,m)=>{let _=d,w=p;for(let M=0;M<A;M++){let E=_+Math.cos(x)*13,g=w+Math.sin(x)*13;c.strokeStyle=`rgba(24,18,12,${.72-.45*M/A})`,c.lineWidth=m*(1-M/A*.7),c.lineCap="round",c.beginPath(),c.moveTo(_,w),c.lineTo(E,g),c.stroke(),_=E,w=g,x+=(f()-.5)*1.1,f()<.2&&m>3&&u(_,w,x+(f()<.5?-1:1)*.9,A*.45|0,m*.6)}};for(let d=0;d<11;d++)u(l*.5+(f()-.5)*70,h*.42+(f()-.5)*130,d*.698+f()*.7,11+f()*13|0,1.6+f()*3)}),a=new Ut(new Be(1,1.62),new yi({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));a.rotation.y=-Math.PI/2,a.position.set(Ie-Le/2-.02,.98,e),a.renderOrder=2,this.S.add(a),this.crk=a}let i=0;for(let o of t.L)o.hide=!0,o.i===0&&o.j>=4&&o.j<=7&&Math.abs(o.k-2.5)<2&&i<9&&(o.j*5+o.k*3)%3===0&&(i++,o.hide=!1,o.on=!0,o.p[0]-=.18,o.v=[-1.2-Math.random()*1.4,.6+Math.random()*1.3,(Math.random()-.5)*1.4],o.w=[Math.random()*8-4,Math.random()*8-4,Math.random()*8-4],o.s=o.s.map(a=>a*.72));this.puff(Ie-.7,e,16,"#877c66",1.4);let n=this.now,s=this.wb.g;this.tweens.push(o=>{let a=(o-n)/600;return s.position.z=a<1?Math.sin(a*46)*.02*(1-a):0,a<1}),this.ckRun(1700)}cloud(t,e,i,n,s={}){if(this.o.crew){if(this.mute)return;let c=s.k||1,l=s.sp||1;for(let h=0,f=Math.max(1,Math.round(n*.62));h<f;h++){let u=Math.random()*6.283,d=Math.random(),p=new X((s.col||["#8b7d66"])[0]).lerp(new X((s.col||[0,"#c0b298"])[1]),Math.random());this.vPuff(t+(Math.random()-.5)*(s.w||.4)-.12,e+(Math.random()-.5)*(s.h||.4),i+(Math.random()-.5)*(s.d||.5),{gy:0,t:s.t?Math.random()*s.t:0,v:[(-.6-d*1.6)*l+Math.cos(u)*.5,(.2+Math.random()*.9)*l,Math.sin(u)*1.2*l],dr:2.4,s0:(.12+Math.random()*.1)*c,s1:(.36+Math.random()*.28)*c,T:(s.T||1500)*(.8+Math.random()*.7)/1e3,c:[p.r*.62,p.g*.6,p.b*.57],a:(s.a||.86)*.6,up:(s.up||0)*.45+.02,er:.9})}return}let o=s.k||1,a=s.sp||1;for(let c=0;c<n;c++){let l=Math.random()*6.283,h=Math.random(),f=.4+Math.random()*.34,u=new X((s.col||["#6e604a"])[0]).lerp(new X((s.col||[0,"#a3937a"])[1]),f);this.emit({x:t+(Math.random()-.5)*(s.w||.4)-.12,y:e+(Math.random()-.5)*(s.h||.4),z:i+(Math.random()-.5)*(s.d||.5),vx:(-.35-h*.75)*a+Math.cos(l)*.25,vy:(.12+Math.random()*.55)*a+(s.up||0)*(.55+Math.random()*.75),vz:Math.sin(l)*.62*a,g:-.05,c:u,s:(.34+Math.random()*.3)*o,gs:(.55+Math.random()*.55)*o,a:s.a||.86,t0:this.now+(s.t?Math.random()*s.t:0),T:(s.T||1500)*(.7+Math.random()*.6)})}}breach(t){if(!this.wb)return t&&t();let e=this.wb.z,i=Ie-Le/2,n=this.now;Gi("wall"),this.shake(10.5*.016,1100),this.punch(7.6,e,1.07,200,1700,700),this.cloud(i,.95,e,46,{k:1.05,w:.35,h:1.5,d:.9,sp:.8,T:1500,up:.35}),this.cloud(Ie-.1,Ei+.1,e,44,{k:1.45,w:.8,h:.3,d:.95,sp:.35,T:3e3,up:.95,t:420});let s=!1;this.tweens.push(o=>{let a=o-n;return!s&&a>300&&(s=!0,this.o.crew&&this.vFall(e),this.breach2(t)),a<1250&&Math.random()<.75&&this.cloud(i+.1+Math.random()*.5,.3+Math.random()*1.2,e,2,{k:1.15,w:.6,h:.8,d:.95,sp:.55,T:1900,up:.5}),a<1500&&Math.random()<.6&&this.cloud(Ie-.1,1.5,e,2,{k:1.5,w:.9,h:.6,d:1,sp:.3,T:2900,up:.85}),a<1500})}breach2(t){let e=this.wb.z;this.ck&&this.S.remove(this.ck.M),this.ck=null;let i=this.chunks();this.wb.g.visible=!1,this.uBk&&(this.uBk.value=1),this.crk&&(this.crk.visible=!1),this.wallDown=!0,i.M.visible=!0;for(let s of i.L){s.on=!0;let o=s.j/8;s.dl=60+Math.abs(s.j-4)*70+s.i*90+Math.random()*120,s.v=[-(1+Math.random()*1.5)*(.35+o)-(s.i===0?.7:0),(s.j<5?.1:.5)*Math.random(),(Math.random()-.5)*.9],s.w=[Math.random()*6-3,Math.random()*4-2,Math.random()*7-1]}this.wbR.visible=!0,this.wbR.position.y=-.95;let n=this.now;this.tweens.push(s=>{let o=Wt((s-n-350)/1100,0,1);return this.wbR.position.y=-.95*(1-nt(0,1,o)),s-n<1500&&Math.random()<.55&&this.puff(Ie-.9+Math.random()*1.2-o*.8,e+(Math.random()-.5)*1.1,2,Math.random()<.5?"#8f836b":"#6f6653",2.3),o<1});for(let[s,o]of[[0,.9],[260,1.4],[620,.5]])setTimeout(()=>!this.dis&&this.dustRing(Ie-.6,e,[-1,0],10),s);this.ckRun(2100,()=>{this.rub=[Ie,e],this.rehex(),t&&t()})}pontoon(t,e){let i=new Te,n=new Ii,s=Re(4);for(let a=0;a<5;a++){let c=new Qn(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2);n.add("wood",c,O(6.05+a*.4,.05,t,0,0,0,.15,.15,.52),"#6b4e38")}for(let a=0;a<21;a++)n.add("wood",pt(.098,.035,.62+(s()-.5)*.05),O(5.78+a*.103,.045,t+(s()-.5)*.02),["#b48c68","#9a7656"][a%2]);n.build(this.mats,i),this.S.add(i);let o=this.o.crew?this.now-900:this.now;this.pontOff&&this.pontOff(),this.tweens.push(a=>{let c=Wt((a-o)/800,0,1);return i.position.x=-1.9*(1-nt(0,1,c)),c>=1&&(this.pont=[6.8,t],this.rehex(),e&&e()),c<1})}ladders(t){if(this.o.crew)return this.lad3(t);if(this.lad)return;this.lad=1,this.ladZ=t;let e=new Ii,i=new Te;for(let s of op){for(let c of[-.052,.052])e.add("wood",qt(.012,.014,2.08,6),O(7.6,.98,t+s+c,0,0,-.24),"#b48c68");for(let c=0;c<17;c++){let l=(c+.5)/17-.5;e.add("wood",qt(.008,.008,.11,5),O(7.6+Math.sin(.24)*l*2.08,.98+Math.cos(.24)*l*2.08,t+s,Math.PI/2),"#8d6b4e")}}e.build(this.mats,i);let n=new Te;n.position.x=7.36,i.position.x=-7.36,n.add(i),this.ladG=n,this.S.add(n)}dock(){let t=this.K,e=ye(5,6)[1],i=this.rnd;for(let s=0;s<32;s++)t.add("wood",pt(.1,.035,.88),O(4.42+s*.108,.07,e,0,(i()-.5)*.03),s%3?"#a88663":"#8d6e54");for(let s=0;s<8;s++)for(let o of[-.42,.42])t.add("wood",qt(.03,.035,.62,8),O(4.5+s*.46,-.1,e+o),"#6b5240");let n=(s,o,a,c)=>{let l=O(s,-.08,o,0,a,0,c,c,c),h=[],f=10,u=(p,x)=>{let A=p/f*2-1,m=.24*(1-Math.pow(Math.abs(A),2.6)*.85),_=.2+.2*A*A*(A>0?1.1:.8),w=[[0,-.1],[.62,-.02],[1,_]][x];return[A*.95,w[1],m*w[0]]};for(let p of[1,-1])for(let x=0;x<f;x++)for(let A=0;A<2;A++){let m=g=>[g[0],g[1],g[2]*p],_=m(u(x,A)),w=m(u(x+1,A)),M=m(u(x+1,A+1)),E=m(u(x,A+1));for(let g of[_,w,M,_,M,E])h.push(...g)}let d=new ue;d.setAttribute("position",new It(h,3)),d.computeVertexNormals(),t.add("cloth",d,l,"#5e4330"),t.add("wood",pt(1.5,.02,.36),dt(l,O(0,.12,0)),"#a98560"),t.add("wood",qt(.018,.024,1.15,8),dt(l,O(.05,.66,0)),"#7c5f45"),t.add("cloth",pt(.018,.72,.7),dt(l,O(.09,.72,0)),"#cdbb94");for(let p=0;p<5;p++)t.add("wood",qt(.008,.008,.74,5),dt(l,O(.105,.42+p*.15,0,Math.PI/2)),"#6b5240");t.add("wood",pt(.34,.16,.26),dt(l,O(-.55,.2,0)),"#8a5a42"),t.add("thatch",pt(.42,.05,.34),dt(l,O(-.55,.3,0)))};n(3.4,6.9,.25,1.2),n(6.6,6.85,-.12,1.1),n(1.2,8.6,.5,1.3)}castle(){let t=this.K,e=Re(5),i=this.terr,n=this.o,s=this.S,o=Ie,a=Ei,c=.92,l="stone",h=this.KR=!!n.kr||/_kr/.test(n.plate||"");this.men0=[];let f=i==="harbor"?ye(8,6)[1]:null,u=i==="moat"?ye(8,6)[1]:null,d=this.arch,p=(g,v,y,T)=>{let S=y-v,b=(v+y)/2;if(g.add(l,pt(Le,a+.75,S,c,c),O(o,a/2-.375,b)),g.add(l,pt(Le+.14,.3,S,c,c),O(o,-.05,b)),g.add(l,pt(.09,.14,S,c,c),O(o-Le/2+.045,a+.07,b)),g.add(l,pt(.07,.08,S,c,c),O(o+Le/2-.035,a+.04,b)),h){let B=Math.max(1,Math.round(S/.4));for(let C=0;C<B;C++){let R=v+S*(C+.5)/B;g.add(l,pt(.18,.17,.25,c,c),O(o-Le/2+.09,a+.22,R)),g.add(l,pt(.13,.1,.25,c,c),O(o+Le/2-.065,a+.1,R))}}else{let B=Math.max(1,Math.round(S/.21));for(let C=0;C<B;C++)g.add(l,pt(.1,.11,.125,c,c),O(o-Le/2+.05,a+.195,v+S*(C+.5)/B))}if(!T)for(let B=v+.2;B<y-.1;B+=.17)this.men0.push([o-.22+(e()-.5)*.06,a,B+(e()-.5)*.05])},x=g=>{let v=a+.24,y=Le+.42,T=1;if(h){let b=o-.14;t.add(l,qt(.7,.86,v+.6,40),O(b,v/2-.3,g)),t.add(l,qt(.75,.75,.1,40),O(b,v-.03,g));let B=O(b+.06,v+.02,g);for(let L of[-1,1])for(let U of[-1,1])t.add("wood",qt(.04,.052,.42,12),dt(B,O(L*.35,.21,U*.37)),"#a23f31");As(t,B,.52,.4,.56,"hs","hs");for(let L of[-1,1])t.add("wood",pt(.8,.06,.05),dt(B,O(0,.41,L*.37)),"#3f6b54"),t.add("wood",pt(.05,.06,.8),dt(B,O(L*.35,.41,0)),"#3f6b54");let C=.46,R=.36,D=.34;qn(t,dt(B,O(0,C,0)),1.14,1.24,R,{ridge:D,lift:.1,p:.075,rows:5});for(let L of[-1,1])up(t,B,L*D,C+R+.02,L,.42);return}t.add(l,pt(y,v+.75,T,c,c),O(o-.06,v/2-.375,g)),t.add(l,pt(y+.14,.34,T+.14,c,c),O(o-.06,-.04,g));let S=O(o,v,g);if(d.gate===3){t.add(l,pt(.86,.62,.8,c,c),dt(S,O(0,.31,0)));for(let b=0;b<4;b++)for(let B of[-1,1])t.add(l,pt(.12,.12,.12,c,c),dt(S,O(-.36+b*.24,.68,B*.34))),t.add(l,pt(.12,.12,.12,c,c),dt(S,O(B*.37,.68,-.34+b*.227)));return}if(d.gate===4){for(let b=0;b<5;b++)for(let B of[-1,1])t.add(l,pt(.12,.12,.13,c,c),dt(S,O(-.56+b*.28,.06,B*.43)));t.add("wood",qt(.03,.035,.9,8),dt(S,O(.2,.45,0)),"#7a5a40"),t.add("clay",qt(.1,.07,.12,10),dt(S,O(.2,.92,0)),"#4c4f50");return}for(let b of[-1,1])for(let B of[-1,1])t.add("wood",qt(.026,.028,.4,8),dt(S,O(b*.36,.2,B*.36)),"#8d3f34");As(t,S,.54,.4,.54,"hs","hs");for(let b of[-1,1])t.add("wood",pt(.76,.03,.025),dt(S,O(0,.13,b*.36)),"#7a3a30"),t.add("wood",pt(.025,.03,.76),dt(S,O(b*.36,.13,0)),"#7a3a30");qn(t,dt(S,O(0,.44,0)),1.02,1.02,.34,{ridge:.12,lift:.1,p:.075,rows:5})},A=d.B,m=se-1.05,_=se+1.05,w=[[-22,-22]];for(let g of A)w.push([g-.5,g+.5]);w.push([m,_],[15,15]),w.sort((g,v)=>g[0]-v[0]);for(let g of A)x(g);for(let g=0;g<w.length-1;g++){let v=w[g][1],y=w[g+1][0],T=u??f;if(T!=null&&v<T&&y>T)if(p(t,v,T-.44),y-(T+.44)>.05&&p(t,T+.44,y),u!=null){let b=new Te,B=new Ii;p(B,T-.44,T+.44,1),B.build(this.mats,b),s.add(b),this.wb={g:b,z:T};let C=new Te,R=new Ii,D=Re(21);if(h){let L=this.krT=new sn().load("art/plate/moat_kr_stone.webp");L.wrapS=L.wrapT=nr,L.colorSpace=Oe,L.anisotropy=4,this.mats.krk=new Ki({map:L,vertexColors:!0,roughness:.96,metalness:0});let U=["#ffffff","#e9e2d4","#d8d2c4","#f4ecdc","#cfcab8"];for(let z=0;z<330;z++){let H=5.75+D()*3.3,W=T+(D()+D()-1)*.64,it=D()<.22,ot=it?.15+D()*.09:.06+D()*.09;R.add("krk",this.rocks[z%3],O(H,this.rubY(H)-.12-Math.abs(W-T)*.25+D()*.05,W,D()*3,D()*3,D()*3,ot*1.1,ot*.95,ot),U[z%5])}}for(let L=0;L<(h?0:210);L++){let U=5.75+D()*3.3,z=T+(D()+D()-1)*.62,H=.07+D()*.13;R.add(D()<.55?"rock":l,D()<.55?this.rocks[L%3]:pt(1.5,1,1.3,.3,.3),O(U,this.rubY(U)-.1-Math.abs(z-T)*.25+D()*.05,z,D()*3,D()*3,D()*3,H,H*.85,H))}for(let L=0;L<(h?0:60);L++){let U=5.8+D()*3.1;R.add(l,pt(1.6,1,1.3,.3,.3),O(U,this.rubY(U)-.055,T+(D()-.5)*.8,D()*.3,D()*3,D()*.3,.17,.1,.15))}R.build(this.mats,C),C.visible=!1,s.add(C),this.wbR=C}else t.add(l,pt(Le,a-.7,.88,c,c),O(o,(a+.7)/2,T)),t.add("gate",new Be(.8,.74),O(o-.12,.35,T,0,-Math.PI/2)),t.add(l,pt(.09,.14,.88,c,c),O(o-Le/2+.045,a+.07,T));else p(t,v,y)}{let g=new bs,v=1.05;g.moveTo(-v,-.6),g.lineTo(v,-.6),g.lineTo(v,dl),g.lineTo(-v,dl),g.closePath();let y=new Es;y.moveTo(-Xn,-.5),y.lineTo(-Xn,.52),y.absarc(0,.52,Xn,Math.PI,0,!0),y.lineTo(Xn,-.5),y.closePath(),g.holes.push(y);let T=Le+.36,S=new mr(g,{depth:T,bevelEnabled:!1,curveSegments:18}),b=S.attributes.uv;for(let L=0;L<b.count;L++)b.setXY(L,b.getX(L)*c,b.getY(L)*c);t.add(l,S,O(o-T/2,0,se,0,Math.PI/2));let B=o-T/2;for(let L=0;L<13;L++){let U=Math.PI*(L+.5)/13;t.add(l,pt(.07,.15,.155,1.1,1.1),new jt().multiplyMatrices(O(B-.015,.52+Math.sin(U)*(Xn+.06),se+Math.cos(U)*(Xn+.06)),O(0,0,0,Math.PI/2-U)),"#e6e2d8")}t.add(l,pt(.1,.1,2.1,c,c),O(B,dl-.12,se));for(let L of[-1,1])t.add("clay",pt(.12,.12,.1),O(B-.03,1.88,se+L*.84),"#3f4243");let C=dl,R=O(o,C,se),D=d.gate;if(h){t.add(l,pt(T+.06,.08,2.16,c,c),dt(R,O(0,0,0))),As(t,dt(R,O(.06,.04,0)),.66,.56,1.62,"hs","pav");for(let H of[-1,1])for(let W=0;W<4;W++){let it=-.92+W*.6133;t.add("wood",qt(.055,.072,.6,14),dt(R,O(H*.54,.34,it)),"#a23f31"),t.add(l,qt(.095,.1,.05,14),dt(R,O(H*.54,.065,it)))}for(let H of[-1,1])t.add("wood",pt(.07,.1,2.02),dt(R,O(H*.54,.62,0)),"#3f6b54"),t.add("wood",pt(.05,.04,2.04),dt(R,O(H*.54,.54,0)),"#a23f31");for(let H of[-1,1])t.add("wood",pt(1.12,.1,.07),dt(R,O(0,.62,H*.92)),"#3f6b54");let L=.7,U=.66,z=.8;qn(t,dt(R,O(0,L,0)),1.72,2.66,U,{ridge:z,lift:.17,rows:9}),t.add("tile",pt(.12,.12,z*2+.1),dt(R,O(0,L+U+.04,0)),"#d8dad6");for(let H of[-1,1])up(t,R,H*(z+.02),L+U+.03,H,.92)}else if(D===3){for(let L of[-1,1]){t.add(l,pt(1.2,1,.62,c,c),dt(R,O(0,.5,L*.74)));for(let U=0;U<4;U++)for(let z of[-1,1])t.add(l,pt(.14,.14,.12,c,c),dt(R,O(-.48+U*.32,1.06,L*.74+z*.25)))}t.add(l,pt(1.1,.34,.9,c,c),dt(R,O(0,.17,0)));for(let L=0;L<4;L++)t.add(l,pt(.12,.13,.13,c,c),dt(R,O(-.48,.4,-.33+L*.22)))}else if(D===0){for(let L=0;L<9;L++)t.add(l,pt(.12,.15,.15,c,c),dt(R,O(-.6,.075,-.94+L*.235)));t.add("wood",pt(.9,.05,1.5),dt(R,O(.05,.03,0)),"#8a6a54");for(let L of[-1,1])for(let U=0;U<4;U++)t.add("wood",qt(.035,.04,.62,8),dt(R,O(.05+L*.38,.31,-.66+U*.44)),"#7c5b42");for(let L of[-1,1])t.add("wood",pt(.05,.24,1.4),dt(R,O(.05+L*.4,.16,0)),"#9a7656");qn(t,dt(R,O(.05,.62,0)),1.16,1.86,.42,{ridge:.62,lift:.09})}else if(D===1){t.add("wood",pt(T-.04,.05,2.06),dt(R,O(0,.02,0)),"#8a6a54"),As(t,dt(R,O(.05,.04,0)),.7,.5,1.56,"hs","pav");for(let L of[-1,1])for(let U=0;U<6;U++)t.add("wood",qt(.028,.03,.54,9),dt(R,O(L*.56,.3,-.93+U*.372)),"#a8453a");qn(t,dt(R,O(0,.58,0)),1.52,2.34,.52,{ridge:.78,lift:.16,rows:8})}else if(D===4){t.add("wood",pt(T-.04,.05,2.06),dt(R,O(0,.02,0)),"#8a6a54");for(let[L,U,z,H]of[[.74,1.62,.04,.36],[.58,1.26,.6,.28],[.42,.9,1.08,.26]]){As(t,dt(R,O(.02,z,0)),L,H,U,"hs","pav");for(let W of[-1,1])for(let it=0;it<5;it++)t.add("wood",qt(.02,.022,H,8),dt(R,O(.02+W*(L/2+.06),z+H/2,-U/2+it*U/4)),"#a8453a");qn(t,dt(R,O(.02,z+H+.02,0)),L+.52,U+.52,z>1?.36:.18,{ridge:(U+.52)*.3,rows:z>1?7:4,lift:.12})}}else{t.add("wood",pt(T-.04,.05,2.06),dt(R,O(0,.02,0)),"#8a6a54"),As(t,dt(R,O(.12,.04,0)),.62,.44,1.5,"hs","pav");for(let L of[-1,1])for(let U=0;U<6;U++)t.add("wood",qt(.026,.028,.46,9),dt(R,O(L*.56,.26,-.93+U*.372)),"#a8453a");for(let L of[-1,1])t.add("wood",pt(.025,.1,1.9),dt(R,O(L*.57,.12,0)),"#8d3f34");t.add("wood",qt(.11,.11,.72,14),dt(R,O(-.4,.19,0,Math.PI/2)),"#a5815f");for(let L of[-.25,-.1,.1,.25])t.add("clay",qt(.125,.125,.05,14),dt(R,O(-.4,.19,L,Math.PI/2)),"#4c4f50");qn(t,dt(R,O(0,.49,0)),1.52,2.34,.2,{ridge:.8,rows:4,lift:.13}),As(t,dt(R,O(0,.58,0)),.56,.34,1.28,"hs","pav");for(let L of[-1,1])for(let U=0;U<5;U++)t.add("wood",qt(.02,.022,.34,8),dt(R,O(L*.36,.75,-.68+U*.34)),"#a8453a");qn(t,dt(R,O(0,.93,0)),1.14,1.86,.4,{ridge:.56,lift:.14})}}for(let g=0;g<9;g++)t.add(l,pt(.13,(a-pl)*(1-g/9),.4,c,c),O(o+Le/2+.06+g*.125,pl+(a-pl)*(1-g/9)/2-.02,-.35));let M=0,E=this.houses=[];for(let g=0;g<900&&M<64;g++){let v=10+e()*13,y=-17+e()*26,T=.6+e()*.26;v<12.3&&y>-.6&&y<6.7||i==="harbor"&&y>5||E.some(b=>Math.hypot(b[0]-v,b[1]-y)<.8*(T+b[2]))||(E.push([v,y,T]),Jo(t,v,this.h(v,y),y,(e()-.5)*.4+(e()<.3?1.57:0),T,i==="desert"?"flat":e()<(i==="plain"?.55:.3)?"thatch":"tile",e),M++)}for(let g=0;g<14;g++){let v=12.4+e()*8,y=-6+e()*14;for(let T=0;T<5;T++)t.add("wood",qt(.008,.01,.17,5),O(v+T*.09,this.h(v,y)+.07,y,(e()-.5)*.12),"#8d6c50");t.add("wood",pt(.42,.012,.012),O(v+.18,this.h(v,y)+.11,y),"#8d6c50")}i==="moat"&&this.bridge(),t.build(this.mats,s),this.doors=[-1,1].map(g=>{let v=new Te,y=Xn,T=this.mats.gate.clone();T.vertexColors=!1;let S=new ne(.07,1.2,y);{let B=S.attributes.uv;for(let C=0;C<B.count;C++)B.setX(C,B.getX(C)*.5+(g<0?0:.5))}let b=new Ut(S,T);return b.position.set(0,.6,-g*y/2),b.castShadow=b.receiveShadow=!0,v.add(b),v.position.set(o-.18,0,se+g*y),v.s=g,s.add(v),v});for(let g of[-10.4,-6.4,-2.9,.55,5.75,9.2])this.flags.push([o+.3,g,a,1]);this.flagsUp(),this.crowd(),this.fs14=E.filter(g=>g[0]>10.4&&g[0]<18&&g[1]>-5.5&&g[1]<8).sort((g,v)=>Math.hypot(g[0]-13,g[1]-1.5)-Math.hypot(v[0]-13,v[1]-1.5)).slice(0,12).filter((g,v)=>v%2===0||v>5).flatMap((g,v)=>{let y=this.h(g[0],g[1])+.52*g[2];return v%3===2?[[g[0]+.06,y,g[1]+.12,.8*g[2]]]:[[g[0]-.1,y+.02,g[1]+.1,.92*g[2]],[g[0]+.2,y-.1,g[1]+.24,.6*g[2]]]})}crowd(){let t=this.o.aO??1,e=this.o.dO,i=Re(77),n=(h,f,u,d)=>{let p=this.o.crew?du(h,lp[f],u,this.env):new Lr(ml(h,f),u,this.env,d,{w:[16,10,80],v:[16,7,56]}[f]);return this.S.add(p.sh,p.body),p};this.cr=[];let s=[n(t,"spear",1300,.0746),n(t,"bow",700,.0957),n(t,"cav",200,.1486)],o=n(e,"bow",420,.0957),a=n(e,"spear",300,.0746),c=(h,f,u,d,p)=>{if(this.wetAt(h+.4,f)>.05||Math.abs(this.h(h+.4,f)-this.h(h-.4,f))+Math.abs(this.h(h,f+.4)-this.h(h,f-.4))>.3)return;let x=this.o.crew;x&&(d=u===2?4:6,p=u===2?3:4);for(let m=0;m<d;m++)for(let _=0;_<p;_++){let w=u===2,M=h+(_-(p-1)/2)*(x?w?.42:.19:w?.27:.135)+(i()-.5)*.04,E=f+(m-(d-1)/2)*(x?w?.19:.145:w?.17:.1)+(i()-.5)*.02;this.cr.push([s[u],M,this.h(M,E),E,w?.92:u===1?.6:.76,1,i()*10,i()])}let A=this.flagMesh(this.o.color(t),"",.62);A.position.set(h-.1,this.h(h,f),f-d/2*(u===2?.17:.1)-.05),this.S.add(A)},l=this.o.crew?[n(t,"w",40,.0917),n(e,"w",20,.0917)]:null;if(this.o.crew){this.crV=n(e,"v",80,.0917),this.vF={};for(let h of[t,e])this.vF["v"+h]=n(h,"v",160,.0917);for(let h of[t,e]){let f=this.vF["g"+h]=du(h,"g",8,this.env);this.S.add(f.sh,f.body)}}for(let h of this.trebs||[])for(let f=0;f<8;f++){let u=f%2?-1:1,d=-.72-(f>>1)*.13,p=u*(.4+f%3*.05),x=Math.cos(h.a),A=Math.sin(h.a),m=h.x+(d*x+p*A)*h.s,_=h.z+(-d*A+p*x)*h.s,w=[h.foe?a:s[0],m,this.h(m,_),_,.76,h.foe?-1:1,i()*10,i()];w.R=h,w.i=f,this.o.crew&&(w[0]=h.foe?l[1]:l[0],w[4]=Al),this.cr.push(w)}this.terr,[-1.15,-2.15,-3.2,-4.3,-5.5,-6.8].forEach((f,u)=>{for(let d=0;d<5;d++){let p=-.6+d*1.28+u%2*.5;p>(this.o.crew?3.55:5)||u<4&&Math.abs(p+1.55)<.9&&Math.abs(f+1.7)<.8||Math.abs(p-1.1)<.9&&Math.abs(f+3.3)<.8||c(p,f,(d+u)%4===3?2:(d+u)%3===1?1:0,(d+u)%4===3?4:8,(d+u)%4===3?4:6)}});for(let[f,u,d]of[[-1.9,2.3,0],[-1.95,3.4,1],[-1.9,6,0]])c(f,u,d,d===2?4:8,d===2?4:6);this.wm=[];for(let[h,f,u]of this.men0){let d=[i()<.62?o:a,h,f,u,0,-1,i()*10,i()];d[4]=d[0]===o?.6:.76,this.cr.push(d),this.wm.push(d)}this.crF=[...s,o,a,...l||[],...this.crV?[this.crV]:[]]}crowdField(){let t=this.o.aO??1,e=this.o.dO,i=Re(77),n=(l,h,f,u)=>{let d=new Lr(ml(l,h),f,this.env,u);return this.S.add(d.sh,d.body),d};this.cr=[];let s=l=>[n(l,"spear",900,.0746),n(l,"bow",600,.0957),n(l,"cav",160,.1486)],o=s(t),a=s(e),c=(l,h,f,u,d,p)=>{let x=p===2,A=x?4:8,m=x?4:6;for(let w=0;w<A;w++)for(let M=0;M<m;M++){let E=u+(M-(m-1)/2)*(x?.27:.135)+(i()-.5)*.03,g=d+(w-(A-1)/2)*(x?.17:.1)+(i()-.5)*.02;this.cr.push([l[p],E,this.h(E,g),g,x?.92:p===1?.6:.76,f===1?1:-1,i()*10,i(),0,0,1])}let _=this.flagMesh(this.o.color(h),"",.62);_.position.set(u,this.h(u,d),d-A/2*(x?.17:.1)-.05),this.S.add(_)};for(let l=0;l<7;l++)for(let h=0;h<2;h++){let f=-1.6+l*1.22,u=(h+l)%4===3?2:(h+l)%3===1?1:0;c(o,t,1,-1.15-h*1.35-l%2*.3,f,u),c(a,e,-1,12.75+h*1.35+l%2*.3,f,u)}this.crF=[...o,...a]}hitAt(t,e,i,n){if(this.o.crew){this.shock(t,e,i);return}(t.kb=(t.kb||[]).filter(s=>this.now-s.t0<1500)).push({t0:this.now,dir:e,a:i,h:n||360})}emit(t){this.mute||super.emit(t)}puff(t,e,i,n,s){if(!this.o.crew)return super.puff(t,e,i,n,s);if(this.mute)return;let o=this.ground0(t,e),a=new X(n);for(let c=0,l=Math.max(1,Math.round(i*.7));c<l;c++)this.vPuff(t+(Math.random()-.5)*.4,o+.04,e+(Math.random()-.5)*.3,{v:[(Math.random()-.5)*.6,.12+Math.random()*.3,(Math.random()-.5)*.4],dr:2,s0:.05*s,s1:(.17+Math.random()*.1)*s,T:.9+Math.random()*.6,c:[a.r*.95,a.g*.95,a.b*.95],a:.38,up:.08,er:1.1})}after15(){if(this._inv&&this.fl&&(this.fl.m.uniforms.uInv.value=1,this._inv=0),this.fire&&this.fire.n&&Math.random()<.3){let t=this.fire.fire.geometry.attributes.iP.array,e=(Math.random()*this.fire.n|0)*4,i=t[e+3];for(let n=0;n<2;n++)this.emit({x:t[e]+(Math.random()-.5)*i*.7,y:t[e+1]+i*(.3+Math.random()*.9),z:t[e+2]+(Math.random()-.5)*i*.3,vx:.1+Math.random()*.25,vy:.45+Math.random()*.7,vz:(Math.random()-.5)*.2,g:-.1,c:new X(["#ffb04a","#ff7a22","#ffd98a"][Math.random()*3|0]),s:.016+Math.random()*.016,gs:-.006,a:1,t0:this.now,T:900+Math.random()*900})}if(this.ramO&&this.ramO.fade){let t=Wt((this.now-this.ramO.fade)/500,0,1);this.ramO.G.position.y=-t*.9,t>=1&&(this.ramO.G.visible=!1,this.ramO.fade=0)}}fall(t,e){let i=this.dead.length,n=this.manPos(t,e);un=0,super.fall(t,e);let s=this.dead[this.dead.length-1];if(!s||!t.hd)return;let[o,a,c]=t.hd,l=e.d<(c>.2?.16:.05);e.gen&&(s.key="g"+t.s.oid),s.t0=this.now+e.d*(c>.2?240:620),s.f={x:n[0],y:n[1],z:n[2],dx:o*(l?.45+e.k*.35:.1+c*.5)+(e.d-.5)*.18,dz:a*(l?.45+e.k*.35:.1+c*.5)+(e.ph%1-.5)*.18,h:l?.26+c*.4:.02,T:l?520:300}}clash(t,e,i,n,s){let o=this.units[t.id],a=this.units[e.id];if(!o||!a)return s();let c=Math.hypot(a.x-o.x,a.z-o.z)||1,l=[(a.x-o.x)/c,(a.z-o.z)/c],h=o.cav,f=h?400:220,u=h?300:200,d=f+u,p=h?.35:n?.24:.12,x=this.now;o.mode="fight",o.lead=!0,o.fT=x+d-300,o.dir=l,a.dir=[-l[0],-l[1]],o.off=[0,0],a.off=[0,0],a.lastHit=l[0]>=0?-1:1,o.cl={t0:x,W:f,R:u,T:i,dir:l,reach:(h?.72:.5)*Math.min(1.15,c)};let A=at(o.x,a.x,.6),m=at(o.z,a.z,.6);this.punch(A,m,h||n?1.17:1.09,d,i-d-200,420),h&&Gi("gallop");let _=!1,w=0,M=[d+300,d+560];this.tweens.push(E=>{let g=E-x;if(h&&g<d&&Math.random()<.6&&this.puff(o.x+l[0]*.4*g/d-l[0]*.3,o.z+(Math.random()-.5)*.5,1,this.M.dirt,.9),g>=d&&!_){_=!0,a.mode=a.s.routed?"flee":"fight",a.fT=E,a.lead=!1,this.stop(h||n?100:65),this.shake((h||n?5:2.4)*.016,h||n?280:150),Gi(h?"cav":n?"heavy":"melee"),this.hitAt(a,l,p,h?520:380),a.hd=[l[0],l[1],p],this.dustRing(A,m,l,h?20:n?14:8);for(let v=0;v<(h||n?5:3);v++)this.spark(A+(Math.random()-.5)*.3,m+(Math.random()-.5)*.5);this.ink(A,m,l,h||n?14:7),s()}return _&&w<2&&g>M[w]&&i-M[w]>380&&(w++,this.hitAt(a,l,p*.45,220),this.hitAt(o,[-l[0],-l[1]],.05,160),this.shake(1.6*.016,120),Gi("melee",.5),this.spark(A+(Math.random()-.5)*.4,m+(Math.random()-.5)*.5),this.puff(A,m,3,this.M.dirt,.9)),g>=i?(o.cl=null,o.mode=a.mode="idle",a.hd=null,!1):!0})}dustRing(t,e,i,n){if(this.o.crew){if(this.mute)return;let a=this.ground0(t,e);for(let c=0;c<n;c++){let l=(c+Math.random())/n*6.283,h=1.2+Math.random()*1;this.vPuff(t+Math.cos(l)*.15,a+.05,e+Math.sin(l)*.15,{v:[Math.cos(l)*h+(i?i[0]*.8:0),.15,Math.sin(l)*h+(i?i[1]*.8:0)],dr:3,s0:.08,s1:.24+Math.random()*.12,T:1+Math.random()*.6,c:this.dirtC(.9+Math.random()*.25),a:.45,up:.05,er:1.1})}return}let s=new X(this.M.dirt).lerp(new X("#8a6f52"),.5),o=this.ground0(t,e);for(let a=0;a<n;a++){let c=Math.random()*6.283,l=.5+Math.random()*.9;this.emit({x:t+(Math.random()-.5)*.35,y:o+.04+Math.random()*.1,z:e+(Math.random()-.5)*.35,vx:Math.cos(c)*l*.8+(i?i[0]*.5:0),vy:.1+Math.random()*.3,vz:Math.sin(c)*l*.55+(i?i[1]*.4:0),g:0,c:s,s:.16+Math.random()*.12,gs:.55+Math.random()*.35,a:.3,t0:this.now,T:700+Math.random()*600})}}boulder(){if(!this.bdG){let t=Re(23),e=[];for(let o=0;o<19;o++){let a=t()*2-1,c=t()*6.283,l=Math.sqrt(1-a*a);e.push([l*Math.cos(c),a,l*Math.sin(c),.66+t()*.22])}let i=new Qn(1,64,46),n=i.attributes.position,s=new Float32Array(n.count*3);for(let o=0;o<n.count;o++){let a=n.getX(o),c=n.getY(o),l=n.getZ(o);o%65===64&&(a=n.getX(o-64)||a);let h=1.02;for(let w of e){let M=a*w[0]+c*w[1]+l*w[2];if(M>.05){let E=w[3]/M;h=h<E-.05?h:E<h-.05?E:Math.min(h,E)-.012}}let f=1/Math.hypot(a,c,l);a*=f,c*=f,l*=f;let u=He(a*2.1+3,l*2.1+c*2.4),d=He(a*6+9,l*6+c*5.3),p=He(a*17+1,l*17+c*15),x=Math.max(0,1-Math.abs(He(a*3.1+20,l*3.1+c*2.7)-.5)*22),A=h*(1+.05*(u-.5)+.055*(d-.5)+.03*(p-.5)-.035*x);n.setXYZ(o,a*A*1.06,c*A*.86,l*A*.98);let m=Wt((-c-.05+(d-.5)*.7)*1.6,0,1)*.75,_=(.5+.34*(u-.5)+.55*(d-.5)+.5*(p-.5))*(1-.55*x)*.125;s.set([at(_*1.02,.03,m),at(_*.95,.021,m),at(_*.83,.013,m)],o*3)}i.setAttribute("color",new Me(s,3)),i.computeVertexNormals();{let o=i.attributes.normal;for(let a=0;a<=46;a++){let c=a*65,l=c+64,h=o.getX(c)+o.getX(l),f=o.getY(c)+o.getY(l),u=o.getZ(c)+o.getZ(l),d=Math.hypot(h,f,u)||1;o.setXYZ(c,h/d,f/d,u/d),o.setXYZ(l,h/d,f/d,u/d)}}this.bdG=i}return new Ut(this.bdG,new Ki({vertexColors:!0,roughness:.97,envMapIntensity:.3}))}pontK(t,e){if(!this.pB){let n=new Te,s=Re(4),o=[];for(let a=0;a<10;a++){let c=new Ii,l=new Te;a%2===0&&c.add("wood",new Qn(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),O(6.05+a*.2,.05,t,0,0,0,.15,.15,.52),"#6b4e38");for(let h=0;h<2+(a===9?1:0);h++){let f=a*2+h;c.add("wood",pt(.098,.035,.62+(s()-.5)*.05),O(5.78+f*.103,.045,t+(s()-.5)*.02),["#b48c68","#9a7656"][f%2])}c.build(this.mats,l),l.visible=!1,l.t0=0,n.add(l),o.push(l)}this.pB={g:n,L:o},this.S.add(n)}let i=e>=1?10:Math.floor(e*10.2);return this.pB.L.forEach((n,s)=>{let o=s<i;if(o&&!n.visible?(n.visible=!0,n.t0=this.now,this.burst&&this.puff(5.9+s*.2,t+.3,1,"#a8bdb9",.5)):o||(n.visible=!1),o){let a=Wt((this.now-n.t0)/420,0,1);n.position.y=.16*(1-a)*(1-a)-(a<1,0),n.position.x=-.18*(1-a)}}),i}pontOff(){this.pB&&(this.S.remove(this.pB.g),this.pB=null)}mkRam(){if(this.ramO)return this.ramO;let t=new Te,e=new Te,i=new Ii,n=i,s="wood";{let o=this.o.crew?new Ii:n;o.add(s,qt(.085,.095,1.05,12),O(-.05,.3,0,0,0,Math.PI/2),"#d8b890");for(let a of[-.4,-.05,.28])o.add("clay",qt(.1,.1,.05,12),O(a,.3,0,0,0,Math.PI/2),"#55595a");if(o.add("clay",new Wi(.115,.2,10),O(.56,.3,0,0,0,-Math.PI/2),"#4a4e50"),o.add("clay",qt(.115,.115,.08,12),O(.44,.3,0,0,0,Math.PI/2),"#5d6162"),this.o.crew){for(let a of[-.36,.18])for(let c of[-.09,.09])o.add(s,qt(.008,.008,.34,5),O(a,.48,c*.6),"#c9b48c");o.build(this.mats,e),t.add(e)}}for(let o of[-.42,.22])for(let a of[-1,1])i.add(s,pt(.045,.66,.045),O(o,.36,a*.13,a*-.18),"#a5815f"),i.add(s,qt(.1,.1,.04,14),O(o,.1,a*.19,Math.PI/2),"#8a6a4e");i.add(s,pt(.86,.05,.05),O(-.1,.68,0),"#a5815f");for(let o of[-1,1])i.add("cloth",pt(.92,.025,.24),O(-.1,.62,o*.105,o*.62),"#7a6548");i.build(this.mats,t);{let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d"),c=Re(9);a.fillStyle="#5b4432",a.fillRect(0,0,256,256);for(let f=0;f<70;f++)a.fillStyle=["rgba(38,26,18,.35)","rgba(122,94,66,.28)","rgba(84,60,42,.4)"][f%3],a.beginPath(),a.ellipse(c()*256,c()*256,14+c()*40,10+c()*26,c()*3,0,7),a.fill();a.strokeStyle="rgba(20,12,8,.75)",a.lineWidth=3;for(let f of[64,128,192]){a.beginPath(),a.moveTo(f+c()*8,0);for(let u=0;u<=256;u+=32)a.lineTo(f+(c()-.5)*14,u);a.stroke()}a.fillStyle="#1d1510";for(let f=0;f<9;f++)for(let u of[12,244])a.beginPath(),a.arc(14+f*28,u,4,0,7),a.fill();let l=new yn(o);l.colorSpace=Oe;let h=new Ki({map:l,roughness:.62,envMapIntensity:.5});for(let f of[-1,1]){let u=new Ut(new ne(.96,.035,.27),h);u.position.set(-.1,.635,f*.108),u.rotation.x=f*.62,u.castShadow=!0,t.add(u)}}return t.visible=!1,this.S.add(t),this.ramO={G:t,L:e,x:6.8}}ram(t,e){let i=this.units[t.id];if(!i)return e();if(Math.abs(i.x-7.25)>.9)return super.ram(t,e);let n=this.mkRam(),s=this.now,o=7.56;n.fade=0,n.G.position.set(0,0,0),n.G.visible=!0;let a=l=>{n.x=l,n.G.position.set(l,Math.max(0,this.ground0(l,se)),se)};a(6.75),i.rm={k:0,ln:0},i.mode="walk",this.punch(7.2,se,1.2,560,1150,520);let c=!1;Gi("creak"),this.tweens.push(l=>{let h=l-s;if(!i.rm)return!1;if(h<380)i.rm.k=nt(0,380,h),a(6.75),n.G.position.y-=.5*(1-i.rm.k);else if(h<1030){let f=nt(0,1,(h-380)/650);i.rm.k=1,i.rm.ln=-.16*f,a(at(6.75,6.42,f))}else if(h<1190){let f=(h-1030)/160;i.rm.ln=.3,a(at(6.42,o,f*f))}else{if(!c){c=!0,i.mode="fight",i.dir=[1,0],i.fT=l-9999,this.stop(130),this.shake(9*.016,380),Gi("ram"),this.splinter(8.02,.42,se,26),this.burst(7.55,se,16,"#8a6f52",1);for(let u=0;u<16;u++)this.emit({x:7.72-Math.random()*.1,y:1.1+Math.random()*.9,z:se+(Math.random()-.5)*1.7,vx:-.1-Math.random()*.2,vy:-.1,vz:0,g:3.2,c:new X("#9b907a"),s:.03+Math.random()*.03,gs:.03,a:.8,t0:this.now+Math.random()*180,T:800});e()}let f=h-1190;if(a(o-.15*(1-Math.exp(-f/70))*(1-.4*nt(200,600,f))-.5*nt(620,900,f)),i.rm.ln=-.2*Math.exp(-f/140),i.rm.k=1-nt(560,900,f),f>900)return i.rm=null,i.mode="idle",n.fade=l,!1}return!0})}burst(t,e,i,n,s){if(this.o.crew){if(this.mute)return;let c=Math.max(this.ground0(t,e),0),l=new X(n);for(let h=0;h<i*.7;h++){let f=Math.random()*6.283,u=.5+Math.random()*1.8;this.vPuff(t+(Math.random()-.5)*.3,c+.1+Math.random()*.4,e+(Math.random()-.5)*.8,{v:[Math.cos(f)*u-.6,.4+Math.random()*1.2,Math.sin(f)*u],dr:2.8,s0:.1*s,s1:(.32+Math.random()*.22)*s,T:1.2+Math.random()*.9,c:[l.r,l.g,l.b],a:.7,up:.1})}return}let o=Math.max(this.ground0(t,e),0),a=new X(n);for(let c=0;c<i;c++){let l=Math.random()*6.283,h=.3+Math.random()*1.1;this.emit({x:t+(Math.random()-.5)*.3,y:o+.05+Math.random()*.4,z:e+(Math.random()-.5)*.9,vx:Math.cos(l)*h-.45,vy:.35+Math.random()*.85,vz:Math.sin(l)*h,g:.5,c:a,s:(.22+Math.random()*.2)*s,gs:(.8+Math.random()*.6)*s,a:.5,t0:this.now+Math.random()*50,T:900+Math.random()*700})}}splinter(t,e,i,n){if(this.o.crew){this.mute||this.vWood(Math.min(t,7.66),e,i,Math.round(n*.9),[-1,0],1);return}t=Math.min(t,7.66);for(let s=0;s<n*1.5;s++)this.emit({x:t+(Math.random()-.5)*.1,y:e+(Math.random()-.5)*.6,z:i+(Math.random()-.5)*1,vx:-.9-Math.random()*2.6,vy:.7+Math.random()*2.3,vz:(Math.random()-.5)*2.8,g:6.5,c:new X(["#8a6442","#5a3f2a","#b08a5e"][s%3]),s:.045+Math.random()*.075,gs:0,a:1,t0:this.now,T:600+Math.random()*500})}gateHit(){if(this.burn(1),!this.doors)return;let t=this.now;this.splinter(8,.6,se,14),this.tweens.push(e=>{let i=e-t,n=i/620,s=n<1?Math.exp(-i/110)*.115*Math.cos(i*.045):0;return this.doors.forEach(o=>{o.rotation.y=-s*o.s,o.position.x=(o.x0??(o.x0=o.position.x))+(n<1?.05*Math.exp(-i/90):0)}),n<1})}arrowRain(){}kfr(t,e,i,n,s,o){let a=e._x==null?0:Math.hypot(n-e._x,s-e._z),c=Math.max(1,i-(e._t||i-16));a<.35&&(e._d=(e._d||0)+a),e._v=(e._v||0)*.86+.14*Math.min(2,a/c*1e3),e._x=n,e._z=s,e._t=i;let l=i*.001+e.ph,h=t.r||{},f=o==="c",u=h.act;if(t.mode==="walk"&&e._v>.05||e._v>.3)return 100+Math.floor((e._d/(f?.66:.31)+e.ph)*16)%16;if(t.rm&&u==="work")return 138+Math.floor(l*1.6)%2;if(t.kb&&e.d<.4&&o!=="c"&&t.kb.some(d=>i-d.t0>0&&i-d.t0<260))return 140+Math.min(3,Math.floor((i-t.kb[t.kb.length-1].t0)/75));if(t.mode==="shoot"&&o==="a"){let d=i-t.fT-e.d*220,p=d<230?10+Math.max(0,Math.min(2,(d+80)/110)):d<470?13+(d-230)/80:d<800?15:Math.min(10,(d-800)/90);return 124+Math.max(0,Math.min(15,Math.floor(p)))}if(t.mode==="fight"){if(o==="a")return 124+Math.floor(l*.55%1*16);let d=e.b>-.02||f,p=(d?1.05:2.1)+e.d*.6,x=(l+e.d*7)/p%1,A=d?.88:.45;return x<A?124+Math.min(13,Math.floor(x/A*14)):f?124:138}return t.s.defending&&(o==="s"||o==="g")?138+Math.floor(l*.8)%2:116+Math.floor(l*3.2)%8}get duelOn(){return!!this.o.crew}drawCrowd(t){if(pp=t*.001,!this.cr)return;for(let n of this.crF)n.begin();let e=t*.001,i=[];for(let n in this.units){let s=this.units[n];!s.gone&&this.o.cells[s.s.x+","+s.s.y]==="W"&&i.push(s.z)}for(let n of this.cr){let[s,o,a,c,l,h,f,u]=n;if(n[9])continue;if(n.R&&this.o.crew){this.crewMan(n,t);continue}if(n.w&&this.wf&&this.wf.T>2){this.wallMan(n,t);continue}if(n.R){let p=n.R.pull,x=p&&t<p[1],A=e*3+f;s.add(o-(x?(.03+Math.sin(t*.008+u)*.03)*h:0),a-l*s.ft,c,x?Math.floor(t*.005+u*4)%4:4,x?-h:h,l,.95,x?.1*h:Math.sin(A*.4)*.01,1,0);continue}if(h<0&&!n[10]&&(i.some(p=>Math.abs(p-c)<.52)||this.rub&&Math.abs(this.rub[1]-c)<.5))continue;let d=e+f;s.add(o+Math.sin(d*.8)*.006,a-l*s.ft,c,4,h,l*(.95+u*.1),.92+u*.12,Math.sin(d*1.3)*.012*h,1,0)}for(let n of this.crF)n.end()}flagsUp(){for(let[t,e,i,n]of this.flags||[]){let s=this.flagMesh(n?"#"+new X(this.o.color(this.o.dO)).getHexString():this.o.color(this.o.aO??1),"",n?.9:.95);s.position.set(t,i??this.h(t,e),e),this.S.add(s)}this.lights14()}lights14(){for(let[t,e]of this.camp){let i=new _n("#ff9a4a",1.6,3.2,1.6);i.position.set(t,this.h(t,e)+.28,e),this.S.add(i),(this.fl14=this.fl14||[]).push(i)}this.comp()}comp(){let t=this.R,e=new We(4,4,{type:Ye,samples:this.o.crew?0:4}),i=this.C=new ul(t,e);this.fl?this.fl.m.uniforms.uInv.value=1:this._inv=1,i.addPass(this.o.crew?new Au(this.S,this.cam):new fl(this.S,this.cam)),this.bl=new Dr(new rt(256,256),.16,.6,.92),i.addPass(this.bl);let n=this.wx.k==="clear"||this.wx.k==="wind";this.gp=new Pr({uniforms:{tDiffuse:{value:null},uR:{value:new rt(1,1)},uPl:{value:0},uW:{value:new F(...n?[1.03,1,.955]:[.97,1,1.02])}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uR; uniform vec3 uW; uniform float uPl; varying vec2 v; vec3 tm(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
   void main(){ vec3 c=texture2D(tDiffuse,v).rgb; vec2 e=1./uR; vec3 b=(texture2D(tDiffuse,v+vec2(e.x,0.)).rgb+texture2D(tDiffuse,v-vec2(e.x,0.)).rgb+texture2D(tDiffuse,v+vec2(0.,e.y)).rgb+texture2D(tDiffuse,v-vec2(0.,e.y)).rgb)*.25; c=max(c+clamp((c-b)*.55*(1.-uPl),-.12,.12),0.); c=tm(c*.92*uW); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,mix(1.10,1.,uPl)); vec2 q=v-.5; c*=1.-dot(q,q)*mix(.55,.15,uPl); gl_FragColor=vec4(c,1.); 
   #include <colorspace_fragment>
   }`}),i.addPass(this.gp)}resize(){if(super.resize(),this.d0*=this.o.siege?1.16:1.05,this.pl){let t=this.w/this.hh,e=Math.tan(17.5*Math.PI/180);this.cam.fov=2*Math.atan(t>this.pl.A?e*this.pl.A/t:e)*180/Math.PI,this.d0=this.pl.d,this.cam.updateProjectionMatrix()}if(this.C){let t=this.R.getPixelRatio();this.C.setPixelRatio(t),this.C.setSize(this.w,this.hh),this.o.crew&&this.bl.setSize(this.w*t*.45,this.hh*t*.45),this.bl.resolution.set(this.w/2,this.hh/2),this.gp.uniforms.uR.value.set(this.w*t,this.hh*t)}}draw(){this.haze(),this.drawCrowd(this.now||0),this.C&&!this.plain?this.C.render():this.R.render(this.S,this.cam)}addUnit(t){let e=t.oid+t.type,i=t.type==="cav";if(!this.flocks[e]){let u=this.flocks[e]=this.o.crew?du(t.oid,lp[t.type],620,this.env):new Lr(ml(t.oid,t.type),620,this.env,i?.1486:t.type==="bow"?.0957:.0746);this.S.add(u.sh,u.body)}this.vF&&Object.assign(this.flocks,this.vF);let n=super.addUnit(t),s=Re(t.id.charCodeAt(0)*31+t.id.charCodeAt(1)*7+3),o=this.o.crew,a=o?i?10:24:i?16:42,c=o?i?5:6:i?5:7,l=o?i?.185:.143:i?.125:.088,h=o?i?-.4:-.192:i?-.165:-.102,f=Math.ceil(a/c);n.men.length=0;for(let u=0;u<a;u++){let d=u%c,p=Math.floor(u/c),x=Math.min(c,a-p*c);n.men.push({a:(d-(x-1)/2)*l+(o?(p%2-.5)*l*.2:0)+(s()-.5)*(o?.022:.012),b:(p-(f-1)/2)*h+(o?(d%2-.5)*h*.5:0)+(s()-.5)*(o?.03:.02),ph:s()*10,k:.96+s()*.08,d:s(),alive:!0,uid:Rx++})}return o&&t.hero&&!i&&n.men[2]&&(n.men[2].gen=!0),n.size=i?.8:t.type==="bow"?.56:.71,n.foot=0,n.flag.visible=!1,n.base.material.opacity=0,n.base.visible=!1,n}manPos(t,e){if(t.s&&this.o.siege&&this.o.cells[t.s.x+","+t.s.y]==="W"&&!t.walking){let[s,o]=ye(t.s.x,t.s.y),a=Math.round(e.b*9.5),c=o<se?-1:1;return[Ie-.26+-e.b*.55+.04,Ei,o+c*.1+e.a*.8,-1]}let i=super.manPos(t,e);i[2]+=.11;let n=this.now;if(un=0,t.cl){let s=t.cl,o=n-s.t0-e.d*70,a=Wt(e.b/.3,-1,1),c;if(o<s.W){let l=nt(0,s.W,o);c=-(t.cav?.17:.11)*l,un=-.13*l}else if(o<s.W+s.R){let l=(o-s.W)/s.R;c=at(t.cav?-.17:-.11,s.reach+a*.07+(e.d-.5)*.2,l*l),un=.1+.24*l}else{let l=1-nt(s.T-420,s.T-40,o);c=(s.reach+a*.07+(e.d-.5)*.2+Math.sin(n*.015+e.ph*5)*.035)*l,un=(.1+Math.sin(n*.015+e.ph*5)*.12)*l}i[0]+=s.dir[0]*c,i[2]+=s.dir[1]*c}if(t.kb)for(let s of t.kb){let o=Wt(.5-e.b/.6,0,1),a=n-s.t0-o*130;if(a<0)continue;let c=s.a*(1-Math.exp(-a/65))*(1-nt(s.h,s.h+520,a))*(1.15-o*.45+(e.d-.5)*.5);i[0]+=s.dir[0]*c+s.dir[1]*c*(e.d-.5)*.5,i[2]+=s.dir[1]*c-s.dir[0]*c*(e.d-.5)*.5,un-=.42*Math.exp(-a/170)*(s.a>.2?1:.6)}if(t.rm){let s=this.ramO,o=t.men.indexOf(e),a=o%2?-1:1,c=(o>>1)%2,l=t.rm.k,h=s.x-.62+(o>>2)%10*.115,f=se+a*(.15+c*.105);i[0]=at(i[0],h,l),i[2]=at(i[2],f,l),i[1]=this.ground0(i[0],i[2]),i[3]=1,un=t.rm.ln*l}return t.lift&&(i[1]=Math.max(i[1],0)+(i[0]<Ie-Le/2?t.lift:0)),i}trees15(){let t=this.o.mood,e={plain:[0,1,0,2,1],forest:[4,5,2,4,4],hill:[2,6,2,1],marsh:[3,7,3,1],snow:[2,2,7,2],waste:[7]}[t]||[0,1],i=Re(41),n=[],s=[.484,.486,.499,.5,.499,.461,.426,.402],o=.352,a=-.936,c=.936,l=.352,h=(m,_,w,M)=>n.push([m,this.h(m,_)-.03,_,w,M,i()<.45?-1:1,.88+i()*.2]),f=()=>e[i()*e.length|0];for(let m in this.o.cells)if(this.o.cells[m]==="f"){let[_,w]=ye(...m.split(",").map(Number)),M=f();for(let E=0;E<3;E++){let g=(E-1)*.4+(i()-.5)*.1,v=.34+(E===1?.12:0)+i()*.08;h(_+c*g+o*v,w+l*g+a*v,(E===1?1.22:.92)+i()*.34,E===1?M:f())}}if(t!=="waste")for(let m=0,_=0;m<900&&_<(t==="forest"?34:t==="snow"||t==="hill"?14:15);m++){let w=-4+i()*20,M=-2.7+i()*13;w>-3.4&&w<15.4&&M>-1&&M<7.6||M>7.4&&w>1.2&&w<12&&i()<.9||n.some(E=>Math.hypot(E[0]-w,E[2]-M)<.55)||M<0&&this.wetAt(w,M)>.1||(h(w,M,(M>7?1.5:1.15)+i()*.6,f()),_++)}let u=n.length,d=new Float32Array(u*4),p=new Float32Array(u*4);n.sort((m,_)=>m[0]*o+m[2]*a-(_[0]*o+_[2]*a)),n.forEach((m,_)=>{d.set([m[0],m[1],m[2],m[3]],_*4),p.set([m[4],m[5],m[6],s[m[4]]],_*4)});let x=Ri("trees",!1),A=m=>{let _=new Ai;_.setAttribute("position",new Me(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),_.setIndex([0,1,2,0,2,3]),_.setAttribute("iP",new Ge(d,4)),_.setAttribute("iQ",new Ge(p,4)),_.instanceCount=u;let w=new Xt({uniforms:{map:{value:x},uR:this.env.uR,uU:this.env.uU,uSh:this.env.uSh,uTime:this.env.uTime,uPos:this.uPos,W:{value:this.gp?this.gp.uniforms.uW.value:new F(1,1,1)},uSn:{value:t==="snow"?1:0},uD:{value:this.wx.k==="rain"||this.wx.k==="fog"?.78:1}},transparent:m,depthWrite:!m,side:_e,alphaToCoverage:!m,vertexShader:`attribute vec4 iP; attribute vec4 iQ; uniform vec3 uR,uU,uSh; uniform float uTime; uniform vec2 uPos[10]; varying vec2 u; varying float d; varying float fa; varying float yy; void main(){ float X=(position.x-iQ.w)*iQ.y*iP.w, Y=position.y*iP.w; X+=sin(uTime*1.1+iP.x*2.)*.012*Y; vec3 w=${m?"iP.xyz+vec3(uR.x,0.,uR.z)*X*.85+uSh*Y*.92+vec3(0.,.03,0.)":"iP.xyz+uR*X+normalize(mix(vec3(0.,1.,0.),uU,.35))*Y"}; fa=1.; ${m?"":"for(int i=0;i<10;i++){ vec2 e=uPos[i]-iP.xz; float s=dot(e,vec2(.352,-.936)), q=abs(dot(e,vec2(.936,.352))); if(s>.05&&s<1.5&&q<.80) fa=min(fa,.36); }"} u=vec2((position.x+mod(iQ.x,4.))/4.,(position.y+1.-floor(iQ.x/4.))/2.); d=iQ.z; yy=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform sampler2D map; uniform vec3 W; uniform float uSn; uniform float uD; varying vec2 u; varying float d; varying float fa; varying float yy; float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); } void main(){ vec4 c=texture2D(map,u,-.4); ${m?"if(c.a<.08) discard; gl_FragColor=vec4(.018,.02,.014,.50*c.a*(1.-yy*.35));":"float a=clamp((c.a-.45)/max(fwidth(c.a),.06)+.5,0.,1.); if(a<.05) discard; a*=fa; vec3 y=c.rgb/max(c.a,.6); float l=dot(y,vec3(.3,.6,.1)); y=mix(y,vec3(.42,.48,.56)*(.5+l*3.),uSn*smoothstep(.03,.16,l)*.75); { float w=smoothstep(1.2,1.7,y.r/max(y.g,.02)); y*=mix(vec3(1.),vec3(.80,.84,.62),w); } y=min(y*d*uD*(.66+.34*yy),.94); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),a);"} }`});m&&(w.polygonOffset=!0,w.polygonOffsetFactor=-2,w.polygonOffsetUnits=-2);let M=new Ut(_,w);return M.frustumCulled=!1,M.renderOrder=m?1.5:2.5,this.S.add(M),M};this.tr15=[A(!0),A(!1)]}setPlate(t){let e=1.7768331562167907,i=Math.tan(17.5*Math.PI/180),n=Math.max(13.7/(2*i*e),(6.6*Math.sin(this.el)+1.7)/(2*i))+.9;this.pl={x:this.tgt.x,z:this.tgt.z,A:e,d:n*(this.o.siege?1.16:1.05)};let s=Math.cos(this.el),o=Math.sin(this.el),a=new hi(35,e,.5,80);a.position.set(this.pl.x+Math.sin(this.az0)*s*this.pl.d,o*this.pl.d,this.pl.z+Math.cos(this.az0)*s*this.pl.d),a.lookAt(this.pl.x,.1,this.pl.z),a.updateMatrixWorld(),a.updateProjectionMatrix();let c=new jt().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);/snow/.test(t)&&(this.hlS=1),this.M=Object.assign({},this.M,{dirt:/snow/.test(t)?"#aab4c0":/desert|waste/.test(t)?"#94765a":"#6d5740"});let l=new sn().load(t);l.colorSpace=Oe,l.anisotropy=8,this.plT=l;let h=this.gp.uniforms.uW.value;if(this.krT&&this.wbR){let x=this.env.uSh.value,A=new Xt({vertexColors:!0,uniforms:{t:{value:this.krT},W:{value:h},L:{value:new F(-x.x,.95,-x.z).normalize()}},vertexShader:"varying vec2 u; varying vec3 n,c; varying float y; void main(){ u=uv; n=normalize(mat3(modelMatrix)*normal); c=color; vec4 p=modelMatrix*vec4(position,1.); y=p.y; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"uniform sampler2D t; uniform vec3 W,L; varying vec2 u; varying vec3 n,c; varying float y; void main(){ float li=max(dot(normalize(n),L),0.); vec3 k=texture2D(t,u*.8).rgb*mix(vec3(.72),c,.8)*(.50+.72*li)*mix(vec3(.55,.60,.55),vec3(1.),smoothstep(-.06,.16,y)); k=min(k,.95); vec3 A=2.51-2.43*k,B=.03-.59*k,C=.14*k; gl_FragColor=vec4((-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A)/(.92*W),1.); }"});this.wbR.traverse(m=>{m.material===this.mats.krk&&(m.material=A)})}let f=x=>new Xt({uniforms:{map:{value:l},VP:{value:c},W:{value:h},uTime:this.env.uTime,uBk:this.uBk=this.uBk||{value:0},uC:{value:a.position.clone()},uSee:this.uSee=this.uSee||{value:0}},alphaToCoverage:!x&&!!this.o.crew,side:_e,vertexShader:"uniform mat4 VP; varying vec4 q; varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; q=VP*p; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`uniform sampler2D map; uniform vec3 W; uniform float uTime; uniform float uBk; uniform vec3 uC; uniform float uSee; uniform mat4 VP; varying vec4 q; varying vec3 vP; ${Li}
   vec2 pj(vec3 p){ vec4 a=VP*vec4(p,1.); return a.xy/a.w*.5+.5; }
   void main(){ vec2 u=q.xy/q.w*.5+.5; float sh=1., al=1.; if(uSee>.01){ if(vP.y>2.16&&abs(vP.z-${se.toFixed(3)})<1.75&&abs(vP.x-8.36)<1.4) al=1.-uSee*.70; } if(uBk>.5){ vec3 lo=vec3(${(Ie-Le/2-.1).toFixed(2)},-.6,${(this.wb?this.wb.z-.35:0).toFixed(3)}), hi=vec3(${(Ie+Le/2+.05).toFixed(2)},${(Ei+.34).toFixed(2)},${(this.wb?this.wb.z+.43:0).toFixed(3)}); vec3 d=vP-uC, a=(lo-uC)/d, b=(hi-uC)/d; vec3 mn=min(a,b), mx=max(a,b); float t0=max(max(mn.x,mn.y),mn.z), t1=min(min(mx.x,mx.y),mx.z); if(t0<t1&&t0<.995){ if(vP.x<hi.x+.02&&vP.y>.05){ u=pj(vec3(lo.x+.1,vP.y,${(this.wb?this.wb.z+.95:0).toFixed(3)}+(vP.x-${Ie.toFixed(2)})*.7)); sh=.62; } else { u=pj(vec3(10.9+(vP.x-8.8)*.45,.72,5.3+(vP.z-5.2)*.5)); sh=.9; } } } ${x?"{ float a=n(vP.xz*vec2(5.,3.)+vec2(0.,uTime*.5))-.5, b=n(vP.xz*vec2(9.,6.)-vec2(uTime*.4,uTime*.3))-.5; u+=vec2(a*.5+b*.5,a+b*.6)*vec2(.0022,.0058); }":""} vec3 y=min(texture2D(map,clamp(u,vec2(.002,.006),vec2(.998,.996))).rgb,.96); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W)*sh,al); }`}),u=this.pm0=f(!1),d=f(!0),p=new Set([...this.tr15||[],this.br,this.ch,this.hm,this.arrM,this.fl&&this.fl.mesh,this.fire.smoke,this.wbR,...(this.trebs||[]).map(x=>x.G),...this.doors||[]].filter(Boolean));this.S.children.forEach(x=>{if(!(p.has(x)||x.cloth||x.isPoints||x.isLight||x.isLineSegments)&&!(x.material&&x.material.uniforms&&x.material.uniforms.uShadow)){if(x.isMesh&&x.material&&x.material.isShaderMaterial||!this.o.siege&&x!==this.terM&&x.renderOrder!==1){x.visible=!1;return}x.traverse(A=>{A.isMesh&&(A._m=A.material,A.material=A.renderOrder===1&&A.material.transparent?d:u,A.castShadow=!1,A.matrixAutoUpdate=!1,A.updateMatrix())})}});{let x=this.sun.shadow;x.mapSize.set(2048,2048),x.map&&x.map.dispose(),x.map=null}(this.doors||[]).forEach(x=>x.traverse(A=>{A.isMesh&&(A._m=A.material,A.material=u)})),this.gp.uniforms.uPl.value=1,this.o.siege||this.fire.clear();{let x=this.fire.smoke.material;x.fragmentShader=x.fragmentShader.replace("vec4(c,","vec4(c*c*1.3,"),x.needsUpdate=!0,this.arrM.material.color.set("#6b6152"),this.wbR&&this.wbR.traverse(A=>{A.isMesh&&A.material.color&&(A.material=A.material.clone(),A.material.color.set("#787164"),A.material.envMapIntensity=.4)})}this.env.uTint.value.set(.52,.42,.31),this.o.siege?this.env.uSh.value.set(1.05,0,.16):this.env.uSh.value.set(1.04,0,.68),this.o.siege||this.trees15(),this.sun.intensity=5.2,this.sun.color.set("#ffd9a0"),this.S.environmentIntensity=.95,this.S.children.forEach(x=>{x.isHemisphereLight&&(x.intensity=2.3)}),this.az=this.az0,this.resize()}stop(t){this.stopU=Math.max(this.stopU||0,(this.rl??performance.now())+t)}shake(t,e){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;let i=Math.min(11,t/.016),n=this.rl??performance.now(),s=this.sk,o=s&&n<s.t0+s.ms?s.px*(1-(n-s.t0)/s.ms):0;i<o||(this.sk={px:i,ms:Math.max(120,e),t0:n})}punch(t,e,i,n,s,o){this.pn={x:t,z:e,k:i-1,t0:this.rl??performance.now(),a:n,b:s,c:o}}lens(t){let e=this.rl||0,i=0,n=0,s=0;if(this.pn){let x=this.pn,A=e-x.t0;i=A<x.a?nt(0,x.a,A):A<x.a+x.b?1:1-nt(0,x.c,A-x.a-x.b),A>x.a+x.b+x.c&&(this.pn=null)}if(this.sk){let x=this.sk,A=e-x.t0;if(A>x.ms||A<0)this.sk=null;else{let m=Math.pow(1-A/x.ms,1.6)*x.px*this.hh/1080*1.25;n=(Math.sin(A*.115)*.7+Math.sin(A*.071+2)*.5)*m*.6,s=Math.cos(A*.098)*m}}t=0;let o=this.cam,a=Math.max(1,this.zoom*(this.zv||1)*(this.pn?1+this.pn.k*i:1));o.clearViewOffset();let c=new F(this.pn?at(this.tgt.x,this.pn.x,i*.8):this.tgt.x,0,this.pn?at(this.tgt.z,this.pn.z,i*.8):this.tgt.z).project(o),l=1-1/a,h=this.freeX&&this.pl&&this.w/this.hh<this.pl.A?this.pl.A/(this.w/this.hh)-1/a:l,f=Wt(c.x,-h,h)+t*.02,u=Wt(c.y,-l,l)+t*.02,d=this.w,p=this.hh;o.setViewOffset(d*a,p*a,(d*a-d)/2+f*d*a/2,(p*a-p)/2-u*p*a/2,d,p),(n||s)&&(o.view.offsetX+=n,o.view.offsetY+=s,o.updateProjectionMatrix()),this.uPx.value=p*this.R.getPixelRatio()/(2*Math.tan(o.fov*Math.PI/360))*a}at15(t,e){let[i,n]=ye(t,e);return[i,this.ground0(i,n)+.12,n]}oil(t,e={}){if(this.o.crew&&!e.c)return this.vOil(e.x||7.15);let i=e.x||7.15,n=new X(e.c||"#1b120a");for(let a=0;a<150;a++){let c=se+(a%3-1)*.42+(Math.random()-.5)*.16;this.emit({x:7.74-Math.random()*.08,y:1.92+Math.random()*.06,z:c,vx:-.42-Math.random()*.55,vy:-.25-Math.random()*.4,vz:(Math.random()-.5)*.14,g:5.2,c:a%7===0?new X("#6a4a22"):n,s:.045+Math.random()*.055,gs:-.01,a:1.9,t0:this.now+Math.random()*620,T:760})}this.cloud(7.62,1.75,se,10,{k:.55,w:.2,h:.2,d:1.1,sp:.4,T:1300,up:.7,a:.4,col:["#d9d6cc","#f1eee6"]});let s=this.now,o=!1;this.tweens.push(a=>{let c=a-s;if(!o&&c>820){o=!0,Gi("splash",.6),this.shake(.05,260),[[0,-.42,1,.62],[-.3,.05,1.3,.8],[.1,.48,.95,.58],[-.62,-.34,.85,.48],[-.55,.5,.8,.46],[-.12,-.12,.9,.7]].forEach(([l,h,f,u],d)=>this.tf.push({x:i+l,y:this.ground0(i+l,se+h)+.02,z:se+h,w:f,h:u,row:1,sd:d*3.1+Math.random(),t0:a+d*70,T:4200-d*260,in:240}));for(let l=0;l<34;l++)this.emit({x:i+(Math.random()-.5)*1.1,y:.12,z:se+(Math.random()-.5)*1.1,vx:(Math.random()-.5)*1.2,vy:.7+Math.random()*1.6,vz:(Math.random()-.5)*1,g:3.4,c:new X(["#ffb347","#ff7a1f"][l%2]),s:.03,gs:-.01,a:1,t0:a,T:700})}return o&&c<4600&&Math.random()<.5&&this.cloud(i+(Math.random()-.5)*.8,.45,se+(Math.random()-.5)*.7,1,{k:.85,w:.2,h:.2,d:.2,sp:.25,T:2200,up:.95,a:.62,col:["#15110e","#2c2621"]}),c<4600})}arrowsTo(t,e,i,n){let s=this.units[t.id];if(!s)return n();s.mode="shoot",s.fT=this.now;let o=s.men.filter(c=>c.alive),a=this.now+150;for(let c=0;c<34;c++){let l=this.manPos(s,o[c%o.length]),h=e[c%e.length];this.arr.push({hot:c%4===0,x0:l[0],y0:l[1]+.3,z0:l[2],x1:h[0]+(Math.random()-.5)*.25,y1:h[1]+(Math.random()-.5)*.5,z1:h[2]+(Math.random()-.5)*.25,h:.9+Math.random()*.5,t0:a+Math.random()*180,T:i+120,stuck:0})}setTimeout(()=>{this.dis||n()},150+i+260),setTimeout(()=>{s.mode==="shoot"&&(s.mode="idle")},500+i)}climb(t,e,i){let n=this.units[t.id];if(!n)return i();let[s,o]=ye(...e),a=n.x,c=n.z,l=this.now;n.walking=!0,n.mode="walk";let h=this.manPos.bind(this);n.lift=0,this.tweens.push(f=>{let u=Wt((f-l)/1900,0,1);return u<.55?(n.x=at(a,Ie-.35,u/.55),n.lift=nt(.05,.5,u)*Ei):(n.x=at(Ie-.35,s,(u-.55)/.45),n.z=at(c,o,(u-.55)/.45),n.lift=0),u>=1&&(n.lift=0,n.walking=!1,n.mode="idle",i()),u<1})}objFlags(){this.o.objs&&(this.of=this.o.objs.map(([t,e,i])=>{let[n,s]=ye(...t.split(",").map(Number));return{k:t,mk:a=>{let c=this.flagMesh(a,i,1.35);return c.position.set(n+.3,this.ground0(n+.3,s-.3),s-.3),this.S.add(c),c},f:null,h:-1}}))}setObjs(t){this.of||this.objFlags(),(this.of||[]).forEach((e,i)=>{e.h!==t[i]&&(e.h=t[i],e.f&&this.S.remove(e.f),e.f=e.mk(t[i]==="L"?this.o.color(this.o.aO??1):t[i]==="R"?this.o.color(this.o.dO):"#8f8468"),this.now&&t[i]==="L"&&this.puff(e.f.position.x,e.f.position.z,10,"#d9c79a",1.2))})}haze(){if(this.pl){this.S.fog.near=60,this.S.fog.far=120,this.env.uFr.value.set(22,46);return}let t=this.d0/(this.zoom*(this.zv||1));this.S.fog.near=t+1.5,this.S.fog.far=t+19,this.env.uFr.value.set(this.S.fog.near,this.S.fog.far+3)}step(t){{let n=performance.now(),s=n-(this.upT||n)>400;for(this.upT=n;pu.length;){let o=pu.shift();if(gl--,o.needsUpdate=!0,o.ready=!0,this.R.initTexture(o),!s)break}}let e=this.rl?t-this.rl:0;this.rl&&this.stopU>this.rl&&(this.lost=(this.lost||0)+Math.min(e,this.stopU-this.rl)),this.rl=t;let i=t-(this.lost||0);for(let n of this.dead)if(n.f){let s=Wt((i-n.t0)/n.f.T,0,1);if(i>n.t0){let o=1-(1-s)*(1-s);n.x=n.f.x+n.f.dx*o,n.z=n.f.z+n.f.dz*o,n.y=Math.max(n.f.y+n.f.h*4*s*(1-s),s>=1?this.ground0(n.x,n.z):-9)}}super.step(i),this.after15(i),this.vTick(),this.fl14&&this.fl14.forEach((n,s)=>n.intensity=1.5+Math.sin(t*.011+s*2)*.35+Math.sin(t*.027+s)*.25)}openNow(t){this.setBr(1),this.rehex(),t&&this.doors&&(this.doors.forEach(e=>{e.rotation.y=-e.s,e.rotation.z=-1.42,e.position.y=.05,e.traverse(i=>{i._m&&(i.material=i._m)})}),this.pl&&!this.dk&&(this.dk=new Ut(new Be(1.36,1.2),new yi({color:"#0b0a08"})),this.dk.rotation.y=-Math.PI/2,this.dk.position.set(Ie+.1,.6,se),this.S.add(this.dk)))}gateBreak(){if(super.gateBreak(),!!this.doors){this.o.crew&&this.vGate(),this.stop(150),this.shake(10*.016,520),Gi("gate"),this.splinter(8,.6,se,70),this.burst(7.55,se,34,"#84694d",1.35),this.doors.forEach(t=>t.traverse(e=>{e._m&&(e.material=e._m)})),this.pl&&!this.dk&&(this.dk=new Ut(new Be(1.36,1.2),new yi({color:"#0b0a08"})),this.dk.rotation.y=-Math.PI/2,this.dk.position.set(Ie+.1,.6,se),this.S.add(this.dk));for(let t=0;t<26;t++)this.emit({x:7.75,y:.2+Math.random()*.6,z:3+(Math.random()-.5)*1.2,vx:-.4-Math.random()*1.8,vy:.8+Math.random()*1.8,vz:(Math.random()-.5)*1.6,g:5,c:new X(Math.random()<.5?"#6b4a34":"#3a2a20"),s:.05+Math.random()*.06,gs:0,a:1,t0:this.now,T:700+Math.random()*500})}}dispose(){super.dispose(),this.C&&this.C.dispose&&this.C.dispose(),this.envT&&this.envT.dispose();for(let t in Wo)Wo[t].dispose()}},kx={move:[$t("#5a6f86",.05),$t("#3d5166",.34)],deploy:[$t("#5a6f86",.1),$t("#3d5166",.42)]};Ur.HL={_:[$t("#000",0),$t("#efe6c8",0)],move:[$t("#e6e2b4",.012),$t("#f6f0d0",.085)],path:[$t("#e2c266",.34),$t("#ffe9a8",.95)],attack:[$t("#b0392c",.26),$t("#ff6a50",.95)],current:[$t("#ffd873",.18),$t("#ffe08a",.95)],flank:[$t("#d9a83a",.4),$t("#ffd873",1)],rear:[$t("#b0392c",.48),$t("#ff7a5e",1)],facing:[$t("#e2bd5e",.34),$t("#ffe9a8",1)],threat:[$t("#a8382c",.2),$t("#b8483a",.22)],hill:[$t("#c6a559",.06),$t("#ffe19a",.55)],deploy:[$t("#e6e2b4",.07),$t("#f6f0d0",.16)]};Ur.prototype.HLS=kx;window.BoardHQ=Ur;Object.assign(Ur.prototype,jd,tp(Ii),np);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
