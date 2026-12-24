(()=>{var Ru=0,Cc=1,Cu=2;var Vn=1,Pu=2,$s=3,zi=0,an=1,Ee=2,yi=0,Hi=1,Qr=2,Pc=3,Ic=4,Oa=5;var os=100,Iu=101,Lu=102,Du=103,Nu=104,Fu=200,za=201,Uu=202,Bu=203,Lc=204,jr=205,Ou=206,zu=207,Hu=208,ku=209,Gu=210,Vu=211,Wu=212,Xu=213,qu=214,ea=0,na=1,ia=2,Is=3,sa=4,ra=5,oa=6,aa=7,Ha=0,Yu=1,Zu=2,Mn=0,Dc=1,Nc=2,Fc=3,Uc=4,Bc=5,Oc=6,zc=7;var Hc=300,Mi=301,ki=302,to=303,eo=304,Ii=1e3,Jn=1001,la=1002,Fe=1003,ka=1004;var kc=1005;var Je=1006,$u=1007;var Si=1008;var Sn=1009,Gc=1010,Vc=1011,Js=1012,Ga=1013,Wn=1014,Cn=1015,ke=1016,Va=1017,Wa=1018,as=1020,Wc=35902,Xc=35899,qc=1021,Yc=1022,_n=1023,Qn=1026,ii=1027,Xa=1028,qa=1029,Gi=1030,Ya=1031;var Za=1033,no=33776,io=33777,so=33778,ro=33779,$a=35840,Ja=35841,Ka=35842,Qa=35843,ja=36196,tl=37492,el=37496,nl=37488,il=37489,oo=37490,sl=37491,rl=37808,ol=37809,al=37810,ll=37811,cl=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,xl=37820,vl=37821,_l=36492,yl=36494,Ml=36495,Sl=36283,bl=36284,ao=36285,wl=36286;var Sr=2300,ca=2301,Qo=2302,xc=2303,vc=2400,_c=2401,yc=2402;var Ju=3200;var lo=0,Ku=1,Xn="",ze="srgb",br="srgb-linear",wr="linear",we="srgb";var jo=7680;var Qu=519,ju=512,td=513,ed=514,Zc=515,nd=516,id=517,$c=518,Jc=519,sd=35044,Vi=35048;var Kc="300 es",Dn=2e3,Ls=2001;function cf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var hf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hf.Float16Array=Float16Array);function uf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ds(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rd(){let s=Ds("canvas");return s.style.display="block",s}var Hh={},Ns=null;function Qc(...s){let t="THREE."+s.shift();Ns?Ns("log",t,...s):console.log(t,...s)}function od(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Gt(...s){s=od(s);let t="THREE."+s.shift();if(Ns)Ns("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Yt(...s){s=od(s);let t="THREE."+s.shift();if(Ns)Ns("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Kn(...s){let t=s.join(" ");t in Hh||(Hh[t]=!0,Gt(...s))}function ad(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ld={[ea]:ea,[ia]:oa,[sa]:sa,[Is]:ra,[na]:na,[oa]:ia,[aa]:aa,[ra]:Is},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kh=1234567,vr=Math.PI/180,Fs=180/Math.PI;function ls(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[s&255]+un[s>>8&255]+un[s>>16&255]+un[s>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function re(s,t,e){return Math.max(t,Math.min(e,s))}function jc(s,t){return(s%t+t)%t}function df(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ff(s,t,e){return s!==t?(e-s)/(t-s):0}function _r(s,t,e){return(1-e)*s+e*t}function pf(s,t,e,n){return _r(s,t,1-Math.exp(-e*n))}function mf(s,t=1){return t-Math.abs(jc(s,t*2)-t)}function gf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function xf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function vf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function _f(s,t){return s+Math.random()*(t-s)}function yf(s){return s*(.5-Math.random())}function Mf(s){s!==void 0&&(kh=s);let t=kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sf(s){return s*vr}function bf(s){return s*Fs}function wf(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Ef(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function co(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Tf(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),d=r((t-n)/2),h=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*u,l*d,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*u,a*c);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function th(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function hd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var cs={DEG2RAD:vr,RAD2DEG:Fs,generateUUID:ls,clamp:re,euclideanModulo:jc,mapLinear:df,inverseLerp:ff,lerp:_r,damp:pf,pingpong:mf,smoothstep:gf,smootherstep:xf,randInt:vf,randFloat:_f,randFloatSpread:yf,seededRandom:Mf,degToRad:Sf,radToDeg:bf,isPowerOfTwo:wf,ceilPowerOfTwo:Ef,floorPowerOfTwo:co,setQuaternionFromProperEuler:Tf,normalize:hd,denormalize:cd},oh=class oh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oh.prototype.isVector2=!0;var nt=oh,Xe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(d!==v||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*v;m<0&&(h=-h,f=-f,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let E=Math.acos(m),w=Math.sin(E);g=Math.sin(g*E)/w,a=Math.sin(a*E)/w,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+v*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+v*a;let E=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=E,c*=E,u*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-a*f,t[e+2]=c*p+u*f+a*h-l*d,t[e+3]=u*p-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ah=class ah{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ah.prototype.isVector3=!0;var F=ah,Xl=new F,Gh=new Xe,lh=class lh{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],v=i[0],m=i[3],g=i[6],E=i[1],w=i[4],b=i[7],y=i[2],M=i[5],x=i[8];return r[0]=o*v+a*E+l*y,r[3]=o*m+a*w+l*M,r[6]=o*g+a*b+l*x,r[1]=c*v+u*E+d*y,r[4]=c*m+u*w+d*M,r[7]=c*g+u*b+d*x,r[2]=h*v+f*E+p*y,r[5]=h*m+f*w+p*M,r[8]=h*g+f*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=e*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(i*c-u*n)*v,t[2]=(a*n-i*o)*v,t[3]=h*v,t[4]=(u*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lh.prototype.isMatrix3=!0;var Qt=lh,ql=new Qt,Vh=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){let s={enabled:!0,workingColorSpace:br,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?wr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[br]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:Vh,fromXYZ:Wh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Vh,fromXYZ:Wh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),s}var me=Af();function mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ps(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ms,ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=Ds("canvas")),ms.width=t.width,ms.height=t.height;let i=ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rf=0,Us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Yl(i[o].image)):r.push(Yl(i[o]))}else r=Yl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ha.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var Cf=0,Zl=new F,fn=class s extends jn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Jn,i=Jn,r=Je,o=Si,a=_n,l=Sn,c=s.DEFAULT_ANISOTROPY,u=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ls(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Hc;fn.DEFAULT_ANISOTROPY=1;var ch=class ch{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(f+1)/2,y=(g+1)/2,M=(u+h)/4,x=(d+v)/4,_=(p+m)/4;return w>b&&w>y?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=M/n,r=x/n):b>y?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=M/i,r=_/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=x/r,i=_/r),this.set(n,i,r,e),this}let E=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(m-p)/E,this.y=(d-v)/E,this.z=(h-u)/E,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ch.prototype.isVector4=!0;var Te=ch,ua=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Er=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var da=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ba=class Ba{constructor(t,e,n,i,r,o,a,l,c,u,d,h,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,u,d,h,f,p,v,m)}set(t,e,n,i,r,o,a,l,c,u,d,h,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ba().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*u,f=o*d,p=a*u,v=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-v*c,e[9]=-a*l,e[2]=v-h*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=v+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h-v*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=v-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,p=a*u,v=a*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*u,e[4]=v-h*d,e[8]=p*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-v*d}else if(t.order==="XZY"){let h=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=o*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pf,t,If)}lookAt(t,e,n){let i=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ai.crossVectors(n,bn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ai.crossVectors(n,bn)),Ai.normalize(),yo.crossVectors(bn,Ai),i[0]=Ai.x,i[4]=yo.x,i[8]=bn.x,i[1]=Ai.y,i[5]=yo.y,i[9]=bn.y,i[2]=Ai.z,i[6]=yo.z,i[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],E=n[3],w=n[7],b=n[11],y=n[15],M=i[0],x=i[4],_=i[8],T=i[12],S=i[1],A=i[5],I=i[9],C=i[13],L=i[2],N=i[6],B=i[10],U=i[14],V=i[3],G=i[7],q=i[11],it=i[15];return r[0]=o*M+a*S+l*L+c*V,r[4]=o*x+a*A+l*N+c*G,r[8]=o*_+a*I+l*B+c*q,r[12]=o*T+a*C+l*U+c*it,r[1]=u*M+d*S+h*L+f*V,r[5]=u*x+d*A+h*N+f*G,r[9]=u*_+d*I+h*B+f*q,r[13]=u*T+d*C+h*U+f*it,r[2]=p*M+v*S+m*L+g*V,r[6]=p*x+v*A+m*N+g*G,r[10]=p*_+v*I+m*B+g*q,r[14]=p*T+v*C+m*U+g*it,r[3]=E*M+w*S+b*L+y*V,r[7]=E*x+w*A+b*N+y*G,r[11]=E*_+w*I+b*B+y*q,r[15]=E*T+w*C+b*U+y*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],E=l*f-c*h,w=a*f-c*d,b=a*h-l*d,y=o*f-c*u,M=o*h-l*u,x=o*d-a*u;return e*(v*E-m*w+g*b)-n*(p*E-m*y+g*M)+i*(p*w-v*y+g*x)-r*(p*b-v*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],E=e*a-n*o,w=e*l-i*o,b=e*c-r*o,y=n*l-i*a,M=n*c-r*a,x=i*c-r*l,_=u*v-d*p,T=u*m-h*p,S=u*g-f*p,A=d*m-h*v,I=d*g-f*v,C=h*g-f*m,L=E*C-w*I+b*A+y*S-M*T+x*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return t[0]=(a*C-l*I+c*A)*N,t[1]=(i*I-n*C-r*A)*N,t[2]=(v*x-m*M+g*y)*N,t[3]=(h*M-d*x-f*y)*N,t[4]=(l*S-o*C-c*T)*N,t[5]=(e*C-i*S+r*T)*N,t[6]=(m*b-p*x-g*w)*N,t[7]=(u*x-h*b+f*w)*N,t[8]=(o*I-a*S+c*_)*N,t[9]=(n*S-e*I-r*_)*N,t[10]=(p*M-v*b+g*E)*N,t[11]=(d*b-u*M-f*E)*N,t[12]=(a*T-o*A-l*_)*N,t[13]=(e*A-n*T+i*_)*N,t[14]=(v*w-p*y-m*E)*N,t[15]=(u*y-d*w+h*E)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,v=o*u,m=o*d,g=a*d,E=l*c,w=l*u,b=l*d,y=n.x,M=n.y,x=n.z;return i[0]=(1-(v+g))*y,i[1]=(f+b)*y,i[2]=(p-w)*y,i[3]=0,i[4]=(f-b)*M,i[5]=(1-(h+g))*M,i[6]=(m+E)*M,i[7]=0,i[8]=(p+w)*x,i[9]=(m-E)*x,i[10]=(1-(h+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=gs.set(i[0],i[1],i[2]).length(),a=gs.set(i[4],i[5],i[6]).length(),l=gs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Un.copy(this);let c=1/o,u=1/a,d=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Dn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Dn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ls)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Dn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Dn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ls)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ba.prototype.isMatrix4=!0;var Jt=Ba,gs=new F,Un=new Jt,Pf=new F(0,0,0),If=new F(1,1,1),Ai=new F,yo=new F,bn=new F,Xh=new Jt,qh=new Xe,on=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lf=0,Yh=new F,xs=new Xe,ci=new Jt,Mo=new F,hr=new F,Df=new F,Nf=new Xe,Zh=new F(1,0,0),$h=new F(0,1,0),Jh=new F(0,0,1),Kh={type:"added"},Ff={type:"removed"},vs={type:"childadded",child:null},$l={type:"childremoved",child:null},Jl=!0,Kl=!0,pn=class s extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new on,n=new Xe,i=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Qt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Jl,this.matrixWorldAutoUpdate=Kl,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis($h,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis($h,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(hr,Mo,this.up):ci.lookAt(Mo,hr,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),xs.setFromRotationMatrix(ci),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),vs.child=t,this.dispatchEvent(vs),vs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ff),$l.child=t,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,Df),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kl=t}};pn.DEFAULT_UP=new F(0,1,0);var $e=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uf={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Uf)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function Ql(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var j=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=jc(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ql(o,r,t+1/3),this.g=Ql(o,r,t),this.b=Ql(o,r,t-1/3)}return me.colorSpaceToWorking(this,i),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return me.workingToColorSpace(dn.copy(this),t),Math.round(re(dn.r*255,0,255))*65536+Math.round(re(dn.g*255,0,255))*256+Math.round(re(dn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(dn.copy(this),e);let n=dn.r,i=dn.g,r=dn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=ze){me.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,i=dn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(Yi),Bn.s===0&&(Bn.h=Yi.h),Yi.s===0&&(Yi.h=Bn.h);let n=_r(Bn.h,Yi.h,e),i=_r(Bn.s,Yi.s,e),r=_r(Bn.l,Yi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new j;j.NAMES=ud;var Ar=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new j(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gi=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new F,hi=new F,jl=new F,ui=new F,_s=new F,ys=new F,Qh=new F,tc=new F,ec=new F,nc=new F,ic=new Te,sc=new Te,rc=new Te,Rr=class s{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),On.subVectors(t,e),i.cross(On);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){On.subVectors(i,e),hi.subVectors(n,e),jl.subVectors(t,e);let o=On.dot(On),a=On.dot(hi),l=On.dot(jl),c=hi.dot(hi),u=hi.dot(jl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(t,e,n,i){return On.subVectors(n,e),hi.subVectors(t,e),On.cross(hi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),On.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;_s.subVectors(i,n),ys.subVectors(r,n),tc.subVectors(t,n);let l=_s.dot(tc),c=ys.dot(tc);if(l<=0&&c<=0)return e.copy(n);ec.subVectors(t,i);let u=_s.dot(ec),d=ys.dot(ec);if(u>=0&&d<=u)return e.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(_s,o);nc.subVectors(t,r);let f=_s.dot(nc),p=ys.dot(nc);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ys,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Qh.subVectors(r,i),a=(d-u)/(d-u+(f-p)),e.copy(i).addScaledVector(Qh,a);let g=1/(m+v+h);return o=v*g,a=h*g,e.copy(n).addScaledVector(_s,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ur),bo.subVectors(this.max,ur),Ms.subVectors(t.a,ur),Ss.subVectors(t.b,ur),bs.subVectors(t.c,ur),!oc(Bf,Ms,Ss,bs,bo)))return!1;Ri.subVectors(Ss,Ms),Ci.subVectors(bs,Ss),Zi.subVectors(Ms,bs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Zi.z,Zi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Zi.z,0,-Zi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Zi.y,Zi.x,0];return oc(e,Ms,Ss,bs,bo)?(wo.crossVectors(Ri,Ci),e=[wo.x,wo.y,wo.z],oc(e,Ms,Ss,bs,bo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new F,new F,new F,new F,new F,new F,new F,new F],zn=new F,So=new ti,Ms=new F,Ss=new F,bs=new F,Ri=new F,Ci=new F,Zi=new F,ur=new F,bo=new F,wo=new F,$i=new F,Bf=[1,0,0,0,1,0,0,0,1];function oc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){$i.fromArray(s,r);let a=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),u=n.dot($i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var We=new F,Eo=new nt,Of=0,_e=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sd,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hd(t,this.array)}};var Cr=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ct=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},zf=new ti,dr=new F,ac=new F,ei=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(dr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(ac)),this.expandByPoint(dr.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hf=0,Ln=new Jt,lc=new pn,ws=new F,wn=new ti,fr=new ti,Zn=new F,To=new F,Ao=new F,ue=class s extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cf(t)?Pr:Cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(To.addVectors(this.boundingBox.min,wn.min),Ao.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(To),this.boundingBox.expandByPoint(Ao)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(To.addVectors(wn.min,fr.min),Ao.addVectors(wn.max,fr.max),wn.expandByPoint(To),wn.expandByPoint(Ao)):(wn.expandByPoint(fr.min),wn.expandByPoint(fr.max))}wn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Zn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Zn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Zn.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(t,c),Zn.add(ws)),i=Math.max(i,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new F,l[T]=new F;let u=new F,d=new F,h=new F,f=new nt,p=new nt,v=new nt,m=new F,g=new F;function E(T,S,A){c[T]=c[S]=c[A]=1,u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,A),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,S),v.fromBufferAttribute(r,A),d.sub(u),h.sub(u),p.sub(f),v.sub(f);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(I),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(I),a[T].add(m),a[S].add(m),a[A].add(m),l[T].add(g),l[S].add(g),l[A].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,S=w.length;T<S;++T){let A=w[T],I=A.start,C=A.count;for(let L=I,N=Math.min(t.count,I+C);L<N;L+=3)E(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new F,y=new F,M=new F,x=new F;function _(T){M.fromBufferAttribute(i,T),x.copy(M);let S=a[T];b.copy(S),b.sub(M.multiplyScalar(M.dot(S))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),y.crossVectors(x,S);let I=y.dot(l[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,I)}for(let T=0,S=n.count;T<S;++T)c[T]&&_(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,d=new F;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zn.fromBufferAttribute(t,e),Zn.normalize(),t.setXYZ(e,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new _e(h,u,d)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=new F,kf=new F,Gf=new Qt,Hn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=cc.subVectors(n,e).cross(kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(cc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gf.getNormalMatrix(t),i=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vf=0,kn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Hi,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=jr,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new j(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new j().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fi=new F,hc=new F,Ro=new F,Co=new F,Os=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){hc.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),Co.copy(this.origin).sub(hc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ro),a=Co.dot(this.direction),l=-Co.dot(Ro),c=Co.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let v=1/u;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(hc).addScaledVector(Ro,h),f}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),i=fi.dot(fi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,E=n.y-o.y,w=n.z-o.z,b=Math.abs(l),y=Math.abs(c),M=Math.abs(u),x,_,T,S,A,I,C,L,N,B,U,V;if(b>=y&&b>=M?(T=l,I=d,N=p,V=g,l>=0?(x=c,_=u,S=h,A=f,C=v,L=m,B=E,U=w):(x=u,_=c,S=f,A=h,C=m,L=v,B=w,U=E)):y>=M?(T=c,I=h,N=v,V=E,c>=0?(x=u,_=l,S=f,A=d,C=m,L=p,B=w,U=g):(x=l,_=u,S=d,A=f,C=p,L=m,B=g,U=w)):(T=u,I=f,N=m,V=w,u>=0?(x=l,_=c,S=d,A=h,C=p,L=v,B=g,U=E):(x=c,_=l,S=h,A=d,C=v,L=p,B=E,U=g)),T===0)return null;let G=x/T,q=_/T,it=1/T,at=S-G*I,Pt=A-q*I,Z=C-G*N,lt=L-q*N,Et=B-G*V,Ft=U-q*V,ut=Et*lt-Ft*Z,Nt=at*Ft-Pt*Et,Me=Z*Pt-lt*at;if(i){if(ut<0||Nt<0||Me<0)return null}else if((ut<0||Nt<0||Me<0)&&(ut>0||Nt>0||Me>0))return null;let Ht=ut+Nt+Me;if(Ht===0)return null;let ne=it*(ut*I+Nt*N+Me*V);return(Ht>0?ne<0:ne>0)?null:this.at(ne/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jh=new Jt,Ji=new Os,Po=new ei,tu=new F,Io=new F,Lo=new F,Do=new F,eu=new F,nu=new F,iu=new F,No=new nt,Fo=new nt,Uo=new nt,uc=new Te,Bo=new Te,su=new F,Oo=new F,jt=class extends pn{constructor(t=new ue,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Bo.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(uc.fromBufferAttribute(o[c],e),a?Bo.addScaledVector(uc,d):Bo.addScaledVector(uc.sub(n),d))}n.add(Bo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Po.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Po,tu)===null||Ji.origin.distanceToSquared(tu)>(t.far-t.near)**2))&&(jh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=o[m.materialIndex],E=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=E,y=w;b<y;b+=3){let M=a.getX(b),x=a.getX(b+1),_=a.getX(b+2);i=zo(this,g,t,n,c,u,d,M,x,_),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let E=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);i=zo(this,o,t,n,c,u,d,E,w,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=o[m.materialIndex],E=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=E,y=w;b<y;b+=3){let M=b,x=b+1,_=b+2;i=zo(this,g,t,n,c,u,d,M,x,_),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let E=m,w=m+1,b=m+2;i=zo(this,o,t,n,c,u,d,E,w,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Wf(s,t,e,n,i,r,o,a){let l;if(t.side===an?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===zi,a),l===null)return null;Oo.copy(a),Oo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Oo);return c<e.near||c>e.far?null:{distance:c,point:Oo.clone(),object:s}}function zo(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,Io),s.getVertexAttribute("position",l,Lo),s.getVertexAttribute("position",c,Do);let u=Wf(s,t,e,n,Io,Lo,Do,su);if(u){let d=new F;Rr.getBarycoord(su,Io,Lo,Do,d),i&&(s.getVertexAttribute("uv",a,No),s.getVertexAttribute("uv",l,Fo),s.getVertexAttribute("uv",c,Uo),u.uv=new nt().addScaledVector(No,d.x).addScaledVector(Fo,d.y).addScaledVector(Uo,d.z)),r&&(s.getVertexAttribute("uv1",a,No),s.getVertexAttribute("uv1",l,Fo),s.getVertexAttribute("uv1",c,Uo),u.uv1=new nt().addScaledVector(No,d.x).addScaledVector(Fo,d.y).addScaledVector(Uo,d.z)),o&&(s.getVertexAttribute("normal",a,eu),s.getVertexAttribute("normal",l,nu),s.getVertexAttribute("normal",c,iu),u.normal=new F().addScaledVector(eu,d.x).addScaledVector(nu,d.y).addScaledVector(iu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new F,materialIndex:0};Rr.getNormal(Io,Lo,Do,h.normal),u.face=h,u.barycoord=d}return u}var xi=class extends fn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Fe,u=Fe,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class extends _e{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Es=new Jt,ru=new Jt,Ho=[],ou=new ti,Xf=new Jt,pr=new jt,mr=new ei,yn=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),ou.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(ou)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),mr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Es),ru.multiplyMatrices(n,Es),pr.matrixWorld=ru,pr.raycast(t,Ho);for(let o=0,a=Ho.length;o<a;o++){let l=Ho[o];l.instanceId=r,l.object=this,e.push(l)}Ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(i*this.count),i,this.count,Xa,Cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ki=new ei,qf=new nt(.5,.5),ko=new F,Li=class{constructor(t=new Hn,e=new Hn,n=new Hn,i=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],E=r[12],w=r[13],b=r[14],y=r[15];if(i[0].setComponents(c-o,f-u,g-p,y-E).normalize(),i[1].setComponents(c+o,f+u,g+p,y+E).normalize(),i[2].setComponents(c+a,f+d,g+v,y+w).normalize(),i[3].setComponents(c-a,f-d,g-v,y-w).normalize(),n)i[4].setComponents(l,h,m,b).normalize(),i[5].setComponents(c-l,f-h,g-m,y-b).normalize();else if(i[4].setComponents(c-l,f-h,g-m,y-b).normalize(),e===Dn)i[5].setComponents(c+l,f+h,g+m,y+b).normalize();else if(e===Ls)i[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=qf.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ko.x=i.normal.x>0?t.max.x:t.min.x,ko.y=i.normal.y>0?t.max.y:t.min.y,ko.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},au=new Jt,fa=class s{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Li),n[i].setFromProjectionMatrix(au,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Li),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var zs=class extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new j(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pa=new F,ma=new F,lu=new Jt,gr=new Os,Go=new ei,dc=new F,cu=new F,ga=class extends pn{constructor(t=new ue,e=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)pa.fromBufferAttribute(e,i-1),ma.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=pa.distanceTo(ma);t.setAttribute("lineDistance",new Ct(n,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(i),Go.radius+=r,t.ray.intersectsSphere(Go)===!1)return;lu.copy(i).invert(),gr.copy(t.ray).applyMatrix4(lu);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=f,m=p-1;v<m;v+=c){let g=u.getX(v),E=u.getX(v+1),w=Vo(this,t,gr,l,g,E,v);w&&e.push(w)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(f),g=Vo(this,t,gr,l,v,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,m=p-1;v<m;v+=c){let g=Vo(this,t,gr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=Vo(this,t,gr,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vo(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(pa.fromBufferAttribute(a,i),ma.fromBufferAttribute(a,r),e.distanceSqToSegment(pa,ma,dc,cu)>n)return;dc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(dc);if(!(c<t.near||c>t.far))return{distance:c,point:cu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var hu=new F,uu=new F,Ir=class extends ga{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)hu.fromBufferAttribute(e,i),uu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hu.distanceTo(uu);t.setAttribute("lineDistance",new Ct(n,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xa=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new j(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},du=new Jt,Mc=new Os,Wo=new ei,Xo=new F,Lr=class extends pn{constructor(t=new ue,e=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(i),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;du.copy(i).invert(),Mc.copy(t.ray).applyMatrix4(du);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,v=f;p<v;p++){let m=c.getX(p);Xo.fromBufferAttribute(d,m),fu(Xo,m,l,i,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,v=f;p<v;p++)Xo.fromBufferAttribute(d,p),fu(Xo,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fu(s,t,e,n,i,r,o){let a=Mc.distanceSqToPoint(s);if(a<e){let l=new F;Mc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Dr=class extends fn{constructor(t=[],e=Mi,n,i,r,o,a,l,c,u){super(t,e,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Di=class extends fn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends fn{constructor(t,e,n=Wn,i,r,o,a=Fe,l=Fe,c,u=Qn,d=1){if(u!==Qn&&u!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nr=class extends vi{constructor(t,e=Wn,n=Mi,i,r,o=Fe,a=Fe,l,c=Qn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fr=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vt=class s extends ue{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(d,2));function p(v,m,g,E,w,b,y,M,x,_,T){let S=b/x,A=y/_,I=b/2,C=y/2,L=M/2,N=x+1,B=_+1,U=0,V=0,G=new F;for(let q=0;q<B;q++){let it=q*A-C;for(let at=0;at<N;at++){let Pt=at*S-I;G[v]=Pt*E,G[m]=it*w,G[g]=L,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[g]=M>0?1:-1,u.push(G.x,G.y,G.z),d.push(at/x),d.push(1-q/_),U+=1}}for(let q=0;q<_;q++)for(let it=0;it<x;it++){let at=h+it+N*q,Pt=h+it+N*(q+1),Z=h+(it+1)+N*(q+1),lt=h+(it+1)+N*q;l.push(at,Pt,lt),l.push(Pt,Z,lt),V+=6}a.addGroup(f,V,T),f+=V,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ur=class s extends ue{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,u=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Le=class s extends ue{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,v=[],m=n/2,g=0;E(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ct(d,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(f,2));function E(){let b=new F,y=new F,M=0,x=(e-t)/n;for(let _=0;_<=r;_++){let T=[],S=_/r,A=S*(e-t)+t;for(let I=0;I<=i;I++){let C=I/i,L=C*l+a,N=Math.sin(L),B=Math.cos(L);y.x=A*N,y.y=-S*n+m,y.z=A*B,d.push(y.x,y.y,y.z),b.set(N,x,B).normalize(),h.push(b.x,b.y,b.z),f.push(C,1-S),T.push(p++)}v.push(T)}for(let _=0;_<i;_++)for(let T=0;T<r;T++){let S=v[T][_],A=v[T+1][_],I=v[T+1][_+1],C=v[T][_+1];(t>0||T!==0)&&(u.push(S,A,C),M+=3),(e>0||T!==r-1)&&(u.push(A,I,C),M+=3)}c.addGroup(g,M,0),g+=M}function w(b){let y=p,M=new nt,x=new F,_=0,T=b===!0?t:e,S=b===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,m*S,0),h.push(0,S,0),f.push(.5,.5),p++;let A=p;for(let I=0;I<=i;I++){let L=I/i*l+a,N=Math.cos(L),B=Math.sin(L);x.x=T*B,x.y=m*S,x.z=T*N,d.push(x.x,x.y,x.z),h.push(0,S,0),M.x=N*.5+.5,M.y=B*.5*S+.5,f.push(M.x,M.y),p++}for(let I=0;I<i;I++){let C=y+I,L=A+I;b===!0?u.push(L,L+1,C):u.push(L+1,L,C),_+=3}c.addGroup(g,_,b===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tn=class s extends Le{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class s extends ue{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let w=new F,b=new F,y=new F;for(let M=0;M<e.length;M+=3)f(e[M+0],w),f(e[M+1],b),f(e[M+2],y),l(w,b,y,E)}function l(E,w,b,y){let M=y+1,x=[];for(let _=0;_<=M;_++){x[_]=[];let T=E.clone().lerp(b,_/M),S=w.clone().lerp(b,_/M),A=M-_;for(let I=0;I<=A;I++)I===0&&_===M?x[_][I]=T:x[_][I]=T.clone().lerp(S,I/A)}for(let _=0;_<M;_++)for(let T=0;T<2*(M-_)-1;T++){let S=Math.floor(T/2);T%2===0?(h(x[_][S+1]),h(x[_+1][S]),h(x[_][S])):(h(x[_][S+1]),h(x[_+1][S+1]),h(x[_+1][S]))}}function c(E){let w=new F;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(E),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function u(){let E=new F;for(let w=0;w<r.length;w+=3){E.x=r[w+0],E.y=r[w+1],E.z=r[w+2];let b=m(E)/2/Math.PI+.5,y=g(E)/Math.PI+.5;o.push(b,1-y)}p(),d()}function d(){for(let E=0;E<o.length;E+=6){let w=o[E+0],b=o[E+2],y=o[E+4],M=Math.max(w,b,y),x=Math.min(w,b,y);M>.9&&x<.1&&(w<.2&&(o[E+0]+=1),b<.2&&(o[E+2]+=1),y<.2&&(o[E+4]+=1))}}function h(E){r.push(E.x,E.y,E.z)}function f(E,w){let b=E*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function p(){let E=new F,w=new F,b=new F,y=new F,M=new nt,x=new nt,_=new nt;for(let T=0,S=0;T<r.length;T+=9,S+=6){E.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),b.set(r[T+6],r[T+7],r[T+8]),M.set(o[S+0],o[S+1]),x.set(o[S+2],o[S+3]),_.set(o[S+4],o[S+5]),y.copy(E).add(w).add(b).divideScalar(3);let A=m(y);v(M,S+0,E,A),v(x,S+2,w,A),v(_,S+4,b,A)}}function v(E,w,b,y){y<0&&E.x===1&&(o[w]=E.x-1),b.x===0&&b.z===0&&(o[w]=y/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function g(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new nt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,i=[],r=[],o=[],a=new F,l=new Jt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(re(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hs=class extends An{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_a=class extends Hs{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var pu=new F,mu=new F,fc=new eh,pc=new eh,mc=new eh,ks=class extends An{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new F){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(mu.subVectors(i[0],i[1]).add(i[0]),c=mu);let d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(pu.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=pu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),fc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,v,m),pc.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,v,m),mc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),pc.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),mc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(fc.calc(l),pc.calc(l),mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new F().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gu(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Yf(s,t){let e=1-s;return e*e*t}function Zf(s,t){return 2*(1-s)*s*t}function $f(s,t){return s*s*t}function yr(s,t,e,n){return Yf(s,t)+Zf(s,e)+$f(s,n)}function Jf(s,t){let e=1-s;return e*e*e*t}function Kf(s,t){let e=1-s;return 3*e*e*s*t}function Qf(s,t){return 3*(1-s)*s*s*t}function jf(s,t){return s*s*s*t}function Mr(s,t,e,n,i){return Jf(s,t)+Kf(s,e)+Qf(s,n)+jf(s,i)}var Br=class extends An{constructor(t=new nt,e=new nt,n=new nt,i=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new nt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mr(t,i.x,r.x,o.x,a.x),Mr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends An{constructor(t=new F,e=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mr(t,i.x,r.x,o.x,a.x),Mr(t,i.y,r.y,o.y,a.y),Mr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Or=class extends An{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gs=class extends An{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends An{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(yr(t,i.x,r.x,o.x),yr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends An{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(yr(t,i.x,r.x,o.x),yr(t,i.y,r.y,o.y),yr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(gu(a,l.x,c.x,u.x,d.x),gu(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new nt().fromArray(i))}return this}},Ma=Object.freeze({__proto__:null,ArcCurve:_a,CatmullRomCurve3:ks,CubicBezierCurve:Br,CubicBezierCurve3:ya,EllipseCurve:Hs,LineCurve:Or,LineCurve3:Gs,QuadraticBezierCurve:zr,QuadraticBezierCurve3:Hr,SplineCurve:kr}),Sa=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ma[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ji=class extends Sa{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Or(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new zr(this.currentPoint.clone(),new nt(t,e),new nt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Br(this.currentPoint.clone(),new nt(t,e),new nt(n,i),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Hs(t,e,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vs=class extends ji{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ji().fromJSON(i))}return this}};function tp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=dd(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=rp(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let u=a,d=l;for(let h=e;h<i;h+=e){let f=s[h],p=s[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Gr(r,o,e,a,l,c,0),o}function dd(s,t,e,n,i){let r;if(i===gp(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=xu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=xu(o/n|0,s[o],s[o+1],r);return r&&Ws(r,r.next)&&(Wr(r),r=r.next),r}function ts(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ws(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&hp(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?np(s,n,i,r):ep(s)){t.push(l.i,s.i,c.i),Wr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=ip(ts(s),t),Gr(s,t,e,n,i,r,2)):o===2&&sp(s,t,e,n,i,r):Gr(ts(s),t,e,n,i,r,1);break}}}function ep(s){let t=s.prev,e=s,n=s.next;if(Ne(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,r,o),d=Math.min(a,l,c),h=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&xr(i,a,r,l,o,c,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function np(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ne(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),v=Math.max(a,l,c),m=Math.max(u,d,h),g=Sc(f,p,t,e,n),E=Sc(v,m,t,e,n),w=s.prevZ,b=s.nextZ;for(;w&&w.z>=g&&b&&b.z<=E;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=m&&w!==i&&w!==o&&xr(a,u,l,d,c,h,w.x,w.y)&&Ne(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&xr(a,u,l,d,c,h,b.x,b.y)&&Ne(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=m&&w!==i&&w!==o&&xr(a,u,l,d,c,h,w.x,w.y)&&Ne(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=E;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&xr(a,u,l,d,c,h,b.x,b.y)&&Ne(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ip(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ws(n,i)&&pd(n,e,e.next,i)&&Vr(n,i)&&Vr(i,n)&&(t.push(n.i,e.i,i.i),Wr(e),Wr(e.next),e=s=i),e=e.next}while(e!==s);return ts(e)}function sp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fp(o,a)){let l=md(o,a);o=ts(o,o.next),l=ts(l,l.next),Gr(o,t,e,n,i,r,0),Gr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function rp(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=dd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(dp(c))}i.sort(op);for(let r=0;r<i.length;r++)e=ap(i[r],e);return e}function op(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ap(s,t){let e=lp(s,t);if(!e)return t;let n=md(e,s);return ts(n,n.next),ts(e,e.next)}function lp(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Ws(s,e))return e;do{if(Ws(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fd(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Vr(e,s)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&cp(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function cp(s,t){return Ne(s.prev,s,t.prev)<0&&Ne(t.next,s,s.next)<0}function hp(s,t,e,n){let i=s;do i.z===0&&(i.z=Sc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,up(i)}function up(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Sc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function dp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function fd(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function xr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&fd(s,t,e,n,i,r,o,a)}function fp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!pp(s,t)&&(Vr(s,t)&&Vr(t,s)&&mp(s,t)&&(Ne(s.prev,s,t.prev)||Ne(s,t.prev,t))||Ws(s,t)&&Ne(s.prev,s,s.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ws(s,t){return s.x===t.x&&s.y===t.y}function pd(s,t,e,n){let i=Yo(Ne(s,t,e)),r=Yo(Ne(s,t,n)),o=Yo(Ne(e,n,s)),a=Yo(Ne(e,n,t));return!!(i!==r&&o!==a||i===0&&qo(s,e,t)||r===0&&qo(s,n,t)||o===0&&qo(e,s,n)||a===0&&qo(e,t,n))}function qo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Yo(s){return s>0?1:s<0?-1:0}function pp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&pd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Vr(s,t){return Ne(s.prev,s,s.next)<0?Ne(s,t,s.next)>=0&&Ne(s,s.prev,t)>=0:Ne(s,t,s.prev)<0||Ne(s,s.next,t)<0}function mp(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function md(s,t){let e=bc(s.i,s.x,s.y),n=bc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xu(s,t,e,n){let i=bc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Wr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function bc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gp(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var wc=class{static triangulate(t,e,n=2){return tp(t,e,n)}},Qi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];vu(t),_u(n,t);let o=t.length;e.forEach(vu);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,_u(n,e[l]);let a=wc.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function vu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function _u(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Xr=class s extends ue{constructor(t=new Vs([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ct(i,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:xp,w,b=!1,y,M,x,_;if(g){w=g.getSpacedPoints(u),b=!0,h=!1;let et=g.isCatmullRomCurve3?g.closed:!1;y=g.computeFrenetFrames(u,et),M=new F,x=new F,_=new F}h||(m=0,f=0,p=0,v=0);let T=a.extractPoints(c),S=T.shape,A=T.holes;!Qi.isClockWise(S)&&(S=S.reverse());for(let et=0,mt=A.length;et<mt;et++){let ht=A[et];Qi.isClockWise(ht)&&(A[et]=ht.reverse())}function C(et){let ht=10000000000000001e-36,Rt=et[0];for(let yt=1;yt<=et.length;yt++){let ee=yt%et.length,zt=et[ee],le=zt.x-Rt.x,fe=zt.y-Rt.y,Se=le*le+fe*fe,k=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Ge=ht*k*k;if(Se<=Ge){et.splice(ee,1),yt--;continue}Rt=zt}}C(S),A.forEach(C);let L=A.length,N=S;for(let et=0;et<L;et++){let mt=A[et];S=S.concat(mt)}function B(et,mt,ht){return mt||Yt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(mt,ht)}let U=S.length;function V(et,mt,ht){let Rt,yt,ee,zt=et.x-mt.x,le=et.y-mt.y,fe=ht.x-et.x,Se=ht.y-et.y,k=zt*zt+le*le,Ge=zt*Se-le*fe;if(Math.abs(Ge)>Number.EPSILON){let ce=Math.sqrt(k),Ae=Math.sqrt(fe*fe+Se*Se),dt=mt.x-le/ce,Be=mt.y+zt/ce,Xt=ht.x-Se/Ae,Kt=ht.y+fe/Ae,D=((Xt-dt)*Se-(Kt-Be)*fe)/(zt*Se-le*fe);Rt=dt+zt*D-et.x,yt=Be+le*D-et.y;let R=Rt*Rt+yt*yt;if(R<=2)return new nt(Rt,yt);ee=Math.sqrt(R/2)}else{let ce=!1;zt>Number.EPSILON?fe>Number.EPSILON&&(ce=!0):zt<-Number.EPSILON?fe<-Number.EPSILON&&(ce=!0):Math.sign(le)===Math.sign(Se)&&(ce=!0),ce?(Rt=-le,yt=zt,ee=Math.sqrt(k)):(Rt=zt,yt=le,ee=Math.sqrt(k/2))}return new nt(Rt/ee,yt/ee)}let G=[];for(let et=0,mt=N.length,ht=mt-1,Rt=et+1;et<mt;et++,ht++,Rt++)ht===mt&&(ht=0),Rt===mt&&(Rt=0),G[et]=V(N[et],N[ht],N[Rt]);let q=[],it,at=G.concat();for(let et=0,mt=L;et<mt;et++){let ht=A[et];it=[];for(let Rt=0,yt=ht.length,ee=yt-1,zt=Rt+1;Rt<yt;Rt++,ee++,zt++)ee===yt&&(ee=0),zt===yt&&(zt=0),it[Rt]=V(ht[Rt],ht[ee],ht[zt]);q.push(it),at=at.concat(it)}let Pt;if(m===0)Pt=Qi.triangulateShape(N,A);else{let et=[],mt=[];for(let ht=0;ht<m;ht++){let Rt=ht/m,yt=f*Math.cos(Rt*Math.PI/2),ee=p*Math.sin(Rt*Math.PI/2)+v;for(let zt=0,le=N.length;zt<le;zt++){let fe=B(N[zt],G[zt],ee);Nt(fe.x,fe.y,-yt),Rt===0&&et.push(fe)}for(let zt=0,le=L;zt<le;zt++){let fe=A[zt];it=q[zt];let Se=[];for(let k=0,Ge=fe.length;k<Ge;k++){let ce=B(fe[k],it[k],ee);Nt(ce.x,ce.y,-yt),Rt===0&&Se.push(ce)}Rt===0&&mt.push(Se)}}Pt=Qi.triangulateShape(et,mt)}let Z=Pt.length,lt=p+v;for(let et=0;et<U;et++){let mt=h?B(S[et],at[et],lt):S[et];b?(x.copy(y.normals[0]).multiplyScalar(mt.x),M.copy(y.binormals[0]).multiplyScalar(mt.y),_.copy(w[0]).add(x).add(M),Nt(_.x,_.y,_.z)):Nt(mt.x,mt.y,0)}for(let et=1;et<=u;et++)for(let mt=0;mt<U;mt++){let ht=h?B(S[mt],at[mt],lt):S[mt];b?(x.copy(y.normals[et]).multiplyScalar(ht.x),M.copy(y.binormals[et]).multiplyScalar(ht.y),_.copy(w[et]).add(x).add(M),Nt(_.x,_.y,_.z)):Nt(ht.x,ht.y,d/u*et)}for(let et=m-1;et>=0;et--){let mt=et/m,ht=f*Math.cos(mt*Math.PI/2),Rt=p*Math.sin(mt*Math.PI/2)+v;for(let yt=0,ee=N.length;yt<ee;yt++){let zt=B(N[yt],G[yt],Rt);Nt(zt.x,zt.y,d+ht)}for(let yt=0,ee=A.length;yt<ee;yt++){let zt=A[yt];it=q[yt];for(let le=0,fe=zt.length;le<fe;le++){let Se=B(zt[le],it[le],Rt);b?Nt(Se.x,Se.y+w[u-1].y,w[u-1].x+ht):Nt(Se.x,Se.y,d+ht)}}}Et(),Ft();function Et(){let et=i.length/3;if(h){let mt=0,ht=U*mt;for(let Rt=0;Rt<Z;Rt++){let yt=Pt[Rt];Me(yt[2]+ht,yt[1]+ht,yt[0]+ht)}mt=u+m*2,ht=U*mt;for(let Rt=0;Rt<Z;Rt++){let yt=Pt[Rt];Me(yt[0]+ht,yt[1]+ht,yt[2]+ht)}}else{for(let mt=0;mt<Z;mt++){let ht=Pt[mt];Me(ht[2],ht[1],ht[0])}for(let mt=0;mt<Z;mt++){let ht=Pt[mt];Me(ht[0]+U*u,ht[1]+U*u,ht[2]+U*u)}}n.addGroup(et,i.length/3-et,0)}function Ft(){let et=i.length/3,mt=0;ut(N,mt),mt+=N.length;for(let ht=0,Rt=A.length;ht<Rt;ht++){let yt=A[ht];ut(yt,mt),mt+=yt.length}n.addGroup(et,i.length/3-et,1)}function ut(et,mt){let ht=et.length;for(;--ht>=0;){let Rt=ht,yt=ht-1;yt<0&&(yt=et.length-1);for(let ee=0,zt=u+m*2;ee<zt;ee++){let le=U*ee,fe=U*(ee+1),Se=mt+Rt+le,k=mt+yt+le,Ge=mt+yt+fe,ce=mt+Rt+fe;Ht(Se,k,Ge,ce)}}}function Nt(et,mt,ht){l.push(et),l.push(mt),l.push(ht)}function Me(et,mt,ht){ne(et),ne(mt),ne(ht);let Rt=i.length/3,yt=E.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);de(yt[0]),de(yt[1]),de(yt[2])}function Ht(et,mt,ht,Rt){ne(et),ne(mt),ne(Rt),ne(mt),ne(ht),ne(Rt);let yt=i.length/3,ee=E.generateSideWallUV(n,i,yt-6,yt-3,yt-2,yt-1);de(ee[0]),de(ee[1]),de(ee[3]),de(ee[1]),de(ee[2]),de(ee[3])}function ne(et){i.push(l[et*3+0]),i.push(l[et*3+1]),i.push(l[et*3+2])}function de(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ma[i.type]().fromJSON(i)),new s(n,t.options)}},xp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new nt(r,o),new nt(a,l),new nt(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[i*3],f=t[i*3+1],p=t[i*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-d),new nt(h,1-p),new nt(v,1-g)]:[new nt(a,1-l),new nt(u,1-d),new nt(f,1-p),new nt(m,1-g)]}};function vp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gn=class s extends va{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var De=class s extends ue{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,h=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let E=g*h-o;for(let w=0;w<c;w++){let b=w*d-r;p.push(b,-E,0),v.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let E=0;E<a;E++){let w=E+c*g,b=E+c*(g+1),y=E+1+c*(g+1),M=E+1+c*g;f.push(w,b,M),f.push(b,y,M)}this.setIndex(f),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},qr=class s extends ue{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],d=t,h=(e-t)/i,f=new F,p=new nt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}d+=h}for(let v=0;v<i;v++){let m=v*(n+1);for(let g=0;g<n;g++){let E=g+m,w=E,b=E+n+1,y=E+n+2,M=E+1;a.push(w,b,M),a.push(b,y,M)}}this.setIndex(a),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var es=class s extends ue{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new F,h=new F,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let E=[],w=g/n,b=o+w*a,y=t*Math.cos(b),M=Math.sqrt(t*t-y*y),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let _=0;_<=e;_++){let T=_/e,S=i+T*r;d.x=-M*Math.cos(S),d.y=y,d.z=M*Math.sin(S),p.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(T+x,1-w),E.push(c++)}u.push(E)}for(let g=0;g<n;g++)for(let E=0;E<e;E++){let w=u[g][E+1],b=u[g][E],y=u[g+1][E],M=u[g+1][E+1];(g!==0||o>0)&&f.push(w,b,M),(g!==n-1||l<Math.PI)&&f.push(b,y,M)}this.setIndex(f),this.setAttribute("position",new Ct(p,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ni=class s extends ue{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],h=new F,f=new F,p=new F;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=i;g++){let E=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(E),f.y=(t+e*Math.cos(m))*Math.sin(E),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),h.x=t*Math.cos(E),h.y=t*Math.sin(E),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let g=(i+1)*v+m-1,E=(i+1)*(v-1)+m-1,w=(i+1)*(v-1)+m,b=(i+1)*v+m;l.push(g,E,b),l.push(E,w,b)}this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Xs=class s extends ue{constructor(t=new Hr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new nt,u=new F,d=[],h=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Ct(d,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(f,2));function v(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),E(),g()}function m(w){u=t.getPointAt(w/e,u);let b=o.normals[w],y=o.binormals[w];for(let M=0;M<=i;M++){let x=M/i*Math.PI*2,_=Math.sin(x),T=-Math.cos(x);l.x=T*b.x+_*y.x,l.y=T*b.y+_*y.y,l.z=T*b.z+_*y.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=e;w++)for(let b=1;b<=i;b++){let y=(i+1)*(w-1)+(b-1),M=(i+1)*w+(b-1),x=(i+1)*w+b,_=(i+1)*(w-1)+b;p.push(y,M,_),p.push(M,x,_)}}function E(){for(let w=0;w<=e;w++)for(let b=0;b<=i;b++)c.x=w/e,c.y=b/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function hs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(yu(i))i.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(yu(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function gn(s){let t={};for(let e=0;e<s.length;e++){let n=hs(s[e]);for(let i in n)t[i]=n[i]}return t}function yu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function _p(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function nh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var us={clone:hs,merge:gn},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=Mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=_p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new j().setHex(i.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ba=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fi=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new j(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ke=class extends kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Ha,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wa=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ts(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Zo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ui=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends Ui{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case _c:r=t,a=2*e-n;break;case yc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:o=t,l=2*n-e;break;case yc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,E=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,w=(-1-f)*m+(1.5+f)*v+.5*p,b=f*m-f*v;for(let y=0;y!==a;++y)r[y]=g*o[u+y]+E*o[c+y]+w*o[l+y]+b*o[d+y];return r}},Aa=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Ra=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ca=class extends Ui{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(i-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let h=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=f*h+p*2,E=d[g],w=d[g+1],b=t*h+p*2,y=u[b],M=u[b+1],x=bp(n,e,E,y,i);r[p]=gd(x,v,w,M,m)}return r}};function gd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Sp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function bp(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=gd(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Sp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Rn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Zo(t.settings)&&(n.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ca(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break;case xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Zo(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Zo(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&uf(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[h+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Zo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Mu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Su(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ca;var Bi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Sr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}};Pa.prototype.ValueTypeName="color";var Ia=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}};Ia.prototype.ValueTypeName="number";var La=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)Xe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yr=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Sr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}};Da.prototype.ValueTypeName="vector";var ta={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(bu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!bu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function bu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Na=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xd=new Na,qs=class{constructor(t){this.manager=t!==void 0?t:xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var As=new WeakMap,Fa=class extends qs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ta.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=As.get(o);d===void 0&&(d=[],As.set(o,d)),d.push({onLoad:e,onError:i})}return o}let a=Ds("img");function l(){u(),e&&e(this);let d=As.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}As.delete(this),r.manager.itemEnd(t)}function c(d){u(),i&&i(d),ta.remove(`image:${t}`);let h=As.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}As.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ta.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ns=class extends qs{constructor(t){super(t)}load(t,e,n,i){let r=new fn,o=new Fa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Ys=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new j(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},is=class extends Ys{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new j(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gc=new Jt,wu=new F,Eu=new F,Zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ls||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$o=new F,Jo=new Xe,$n=new F,$r=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($o,Jo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Jo,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose($o,Jo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Jo,$n.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Pi=new F,Tu=new nt,Au=new nt,nn=class extends $r{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Tu,Au),e.subVectors(Au,Tu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ec=class extends Zr{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},ss=class extends Ys{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ec}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_i=class extends $r{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tc=class extends Zr{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Tc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ni=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Rs=-90,Cs=1,Zs=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(Rs,Cs,t,e);i.layers=this.layers,this.add(i);let r=new nn(Rs,Cs,t,e);r.layers=this.layers,this.add(r);let o=new nn(Rs,Cs,t,e);o.layers=this.layers,this.add(o);let a=new nn(Rs,Cs,t,e);a.layers=this.layers,this.add(a);let l=new nn(Rs,Cs,t,e);l.layers=this.layers,this.add(l);let c=new nn(Rs,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ua=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Jr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=wp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wp(){this._document.hidden===!1&&this.reset()}var ih="\\[\\]\\.:\\/",Ep=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",Tp="[^"+ih.replace("\\.","")+"]",Ap=/((?:WC+[\/:])*)/.source.replace("WC",sh),Rp=/(WCOD+)?/.source.replace("WCOD",Tp),Cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),Ip=new RegExp("^"+Ap+Rp+Cp+Pp+"$"),Lp=["material","materials","bones","map"],Ko=["__proto__","constructor","prototype"],Ac=class{constructor(t,e,n){let i=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ep,"")}static parseTrackName(t){let e=Ip.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ko.includes(n)||Ko.includes(e.objectIndex)||Ko.includes(i)||Ko.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Ac;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var hh=class hh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};hh.prototype.isMatrix2=!0;var Rc=hh;var pi=Dp();function Dp(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Np(s){Math.abs(s)>65504&&Gt("DataUtils.toHalfFloat(): Value out of range."),s=re(s,-65504,65504),pi.floatView[0]=s;let t=pi.uint32View[0],e=t>>23&511;return pi.baseTable[e]+((t&8388607)>>pi.shiftTable[e])}function Fp(s){let t=s>>10;return pi.uint32View[0]=pi.mantissaTable[pi.offsetTable[t]+(s&1023)]+pi.exponentTable[t],pi.floatView[0]}var Kr=class{static toHalfFloat(t){return Np(t)}static fromHalfFloat(t){return Fp(t)}};function rh(s,t,e,n){let i=Up(n);switch(e){case qc:return s*t;case Xa:return s*t/i.components*i.byteLength;case qa:return s*t/i.components*i.byteLength;case Gi:return s*t*2/i.components*i.byteLength;case Ya:return s*t*2/i.components*i.byteLength;case Yc:return s*t*3/i.components*i.byteLength;case _n:return s*t*4/i.components*i.byteLength;case Za:return s*t*4/i.components*i.byteLength;case no:case io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:case Qa:return Math.max(s,16)*Math.max(t,8)/4;case $a:case Ka:return Math.max(s,8)*Math.max(t,8)/2;case ja:case tl:case nl:case il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case el:case oo:case sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case _l:case yl:case Ml:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Sl:case bl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ao:case wl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(s){switch(s){case Sn:case Gc:return{byteLength:1,components:1};case Js:case Vc:case ke:return{byteLength:2,components:1};case Va:case Wa:return{byteLength:2,components:4};case Wn:case Ga:case Cn:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zd(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Op(s){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,d);else{h.sort(i);let f=0;for(let p=1;p<h.length;p++){let v=h[f],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xp=`#ifdef USE_AOMAP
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
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yp=`#ifdef USE_BATCHING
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
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lm=`#define PI 3.141592653589793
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
} // validated`,cm=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#include <lightprobes_pars_fragment>`,Pm=`#ifdef USE_ANISOTROPY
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
#endif`,Im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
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
#endif`,t0=`#ifdef USE_MORPHTARGETS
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
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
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
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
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
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b0=`float getShadowMask() {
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
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
}`,q0=`#define DISTANCE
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
}`,Y0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tg=`#define LAMBERT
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define MATCAP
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
}`,sg=`#define NORMAL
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
}`,rg=`#define NORMAL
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
}`,og=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,lg=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,hg=`#define TOON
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
}`,ug=`#define TOON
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
}`,dg=`uniform float size;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 color;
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
}`,gg=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:zp,alphahash_pars_fragment:Hp,alphamap_fragment:kp,alphamap_pars_fragment:Gp,alphatest_fragment:Vp,alphatest_pars_fragment:Wp,aomap_fragment:Xp,aomap_pars_fragment:qp,batching_pars_vertex:Yp,batching_vertex:Zp,begin_vertex:$p,beginnormal_vertex:Jp,bsdfs:Kp,iridescence_fragment:Qp,bumpmap_pars_fragment:jp,clipping_planes_fragment:tm,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:sm,color_pars_fragment:rm,color_pars_vertex:om,color_vertex:am,common:lm,defaultnormal_vertex:cm,displacementmap_pars_vertex:hm,displacementmap_vertex:um,emissivemap_fragment:dm,emissivemap_pars_fragment:fm,colorspace_fragment:pm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:xm,envmap_pars_fragment:vm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Pm,envmap_vertex:ym,fog_vertex:Mm,fog_pars_vertex:Sm,fog_fragment:bm,fog_pars_fragment:wm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Tm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Rm,lights_pars_begin:Cm,lights_toon_fragment:Im,lights_toon_pars_fragment:Lm,lights_phong_fragment:Dm,lights_phong_pars_fragment:Nm,lights_physical_fragment:Fm,lights_physical_pars_fragment:Um,lights_fragment_begin:Bm,lights_fragment_maps:Om,lights_fragment_end:zm,lightprobes_pars_fragment:Hm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Wm,map_fragment:Xm,map_pars_fragment:qm,map_particle_fragment:Ym,map_particle_pars_fragment:Zm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Jm,morphinstance_vertex:Km,morphcolor_vertex:Qm,morphnormal_vertex:jm,morphtarget_pars_vertex:t0,morphtarget_vertex:e0,normal_fragment_begin:n0,normal_fragment_maps:i0,normal_pars_fragment:s0,normal_pars_vertex:r0,normal_vertex:o0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:u0,opaque_fragment:d0,packing:f0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:x0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:M0,shadowmap_vertex:S0,shadowmask_pars_fragment:b0,skinbase_vertex:w0,skinning_pars_vertex:E0,skinning_vertex:T0,skinnormal_vertex:A0,specularmap_fragment:R0,specularmap_pars_fragment:C0,tonemapping_fragment:P0,tonemapping_pars_fragment:I0,transmission_fragment:L0,transmission_pars_fragment:D0,uv_pars_fragment:N0,uv_pars_vertex:F0,uv_vertex:U0,worldpos_vertex:B0,background_vert:O0,background_frag:z0,backgroundCube_vert:H0,backgroundCube_frag:k0,cube_vert:G0,cube_frag:V0,depth_vert:W0,depth_frag:X0,distance_vert:q0,distance_frag:Y0,equirect_vert:Z0,equirect_frag:$0,linedashed_vert:J0,linedashed_frag:K0,meshbasic_vert:Q0,meshbasic_frag:j0,meshlambert_vert:tg,meshlambert_frag:eg,meshmatcap_vert:ng,meshmatcap_frag:ig,meshnormal_vert:sg,meshnormal_frag:rg,meshphong_vert:og,meshphong_frag:ag,meshphysical_vert:lg,meshphysical_frag:cg,meshtoon_vert:hg,meshtoon_frag:ug,points_vert:dg,points_frag:fg,shadow_vert:pg,shadow_frag:mg,sprite_vert:gg,sprite_frag:xg},fo=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Dr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vt(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:yi});r.uniforms.tEquirect.value=e;let o=new jt(i,r),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=Je),new Zs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Al=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new jt(new Vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Mi||t.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rl(s,t,e){return new fo(s,{minFilter:Si,generateMipmaps:t,type:ke,colorSpace:br,depthBuffer:e})}function tr(s,t,e){return new ye({name:s,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:an,blending:yi,depthTest:!1,depthWrite:!1})}function vd(s){return tr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _d(s){return tr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vg=256,yd=256,_g=512,fh=class{constructor(t){this._cubeMapGenerator=new Al(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(co(6/r),16),vg),a=Math.min(2*o,yd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Rl(o,!1,!1),n.texture.minFilter=Je);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=yg());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Mi||t.mapping===ki?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(co(i),yd),_g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function yg(){return tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new j(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new j(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new j(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new j(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ri={basic:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new j(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new j(0)},specular:{value:new j(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:gn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:gn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new j(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:gn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:gn([Tt.points,Tt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:gn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:gn([Tt.common,Tt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:gn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:gn([Tt.sprite,Tt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:gn([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:gn([Tt.lights,Tt.fog,{color:{value:new j(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ri.physical={uniforms:gn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new j(0)},specularColor:{value:new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var El={r:0,b:0,g:0},Mg=new Jt,Hd=new Qt;Hd.set(-1,0,0,0,1,0,0,0,1);function Sg(s,t,e,n,i,r){let o=new j(0),a=i===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function v(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Mi||x===ki||x===to||x===eo)&&y.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(y):M=t.get(M)}return M}function m(y){let M=y.background,x=f.get(y);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(y,x));let _=y.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==_){let T=M.image;if(!(T&&(M.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new fh(s)),x.renderTarget=p.fromTexture(M,_,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=_}return x.renderTarget.texture}function g(y){let M=!1,x=v(y);x===null?w(o,a):x&&x.isColor&&(w(x,1),M=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function E(y,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new jt(new Vt(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:hs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hd),c.material.toneMapped=me.getTransfer(x.colorSpace)!==we,(u!==x||d!==x.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new jt(new De(2,2),new ye({name:"BackgroundMaterial",uniforms:hs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=me.getTransfer(x.colorSpace)!==we,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function w(y,M){y.getRGB(El,nh(s)),e.buffers.color.setClear(El.r,El.g,El.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,w(o,a)},render:g,addToRenderList:E,dispose:b}}function bg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(A,I,C,L,N){let B=!1,U=d(A,L,C,I);r!==U&&(r=U,c(r.object)),B=f(A,L,C,N),B&&p(A,L,C,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,b(A,I,C,L),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function c(A){return s.bindVertexArray(A)}function u(A){return s.deleteVertexArray(A)}function d(A,I,C,L){let N=L.wireframe===!0,B=n[I.id];B===void 0&&(B={},n[I.id]=B);let U=A.isInstancedMesh===!0?A.id:0,V=B[U];V===void 0&&(V={},B[U]=V);let G=V[C.id];G===void 0&&(G={},V[C.id]=G);let q=G[N];return q===void 0&&(q=h(l()),G[N]=q),q}function h(A){let I=[],C=[],L=[];for(let N=0;N<e;N++)I[N]=0,C[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:L,object:A,attributes:{},index:null}}function f(A,I,C,L){let N=r.attributes,B=I.attributes,U=0,V=C.getAttributes();for(let G in V)if(V[G].location>=0){let it=N[G],at=B[G];if(at===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(at=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(at=A.instanceColor)),it===void 0||it.attribute!==at||at&&it.data!==at.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function p(A,I,C,L){let N={},B=I.attributes,U=0,V=C.getAttributes();for(let G in V)if(V[G].location>=0){let it=B[G];it===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(it=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(it=A.instanceColor));let at={};at.attribute=it,it&&it.data&&(at.data=it.data),N[G]=at,U++}r.attributes=N,r.attributesNum=U,r.index=L}function v(){let A=r.newAttributes;for(let I=0,C=A.length;I<C;I++)A[I]=0}function m(A){g(A,0)}function g(A,I){let C=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;C[A]=1,L[A]===0&&(s.enableVertexAttribArray(A),L[A]=1),N[A]!==I&&(s.vertexAttribDivisor(A,I),N[A]=I)}function E(){let A=r.newAttributes,I=r.enabledAttributes;for(let C=0,L=I.length;C<L;C++)I[C]!==A[C]&&(s.disableVertexAttribArray(C),I[C]=0)}function w(A,I,C,L,N,B,U){U===!0?s.vertexAttribIPointer(A,I,C,N,B):s.vertexAttribPointer(A,I,C,L,N,B)}function b(A,I,C,L){v();let N=L.attributes,B=C.getAttributes(),U=I.defaultAttributeValues;for(let V in B){let G=B[V];if(G.location>=0){let q=N[V];if(q===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),q!==void 0){let it=q.normalized,at=q.itemSize,Pt=t.get(q);if(Pt===void 0)continue;let Z=Pt.buffer,lt=Pt.type,Et=Pt.bytesPerElement,Ft=lt===s.INT||lt===s.UNSIGNED_INT||q.gpuType===Ga;if(q.isInterleavedBufferAttribute){let ut=q.data,Nt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Me=q.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Ht=0;Ht<G.locationSize;Ht++)g(G.location+Ht,ut.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ht=0;Ht<G.locationSize;Ht++)m(G.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Ht=0;Ht<G.locationSize;Ht++)w(G.location+Ht,at/G.locationSize,lt,it,Nt*Et,(Me+at/G.locationSize*Ht)*Et,Ft)}else{if(q.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)g(G.location+ut,q.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ut=0;ut<G.locationSize;ut++)m(G.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let ut=0;ut<G.locationSize;ut++)w(G.location+ut,at/G.locationSize,lt,it,at*Et,at/G.locationSize*ut*Et,Ft)}}else if(U!==void 0){let it=U[V];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(G.location,it);break;case 3:s.vertexAttrib3fv(G.location,it);break;case 4:s.vertexAttrib4fv(G.location,it);break;default:s.vertexAttrib1fv(G.location,it)}}}}E()}function y(){T();for(let A in n){let I=n[A];for(let C in I){let L=I[C];for(let N in L){let B=L[N];for(let U in B)u(B[U].object),delete B[U];delete L[N]}}delete n[A]}}function M(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let C in I){let L=I[C];for(let N in L){let B=L[N];for(let U in B)u(B[U].object),delete B[U];delete L[N]}}delete n[A.id]}function x(A){for(let I in n){let C=n[I];for(let L in C){let N=C[L];if(N[A.id]===void 0)continue;let B=N[A.id];for(let U in B)u(B[U].object),delete B[U];delete N[A.id]}}}function _(A){for(let I in n){let C=n[I],L=A.isInstancedMesh===!0?A.id:0,N=C[L];if(N!==void 0){for(let B in N){let U=N[B];for(let V in U)u(U[V].object),delete U[V];delete N[B]}delete C[L],Object.keys(C).length===0&&delete n[I]}}}function T(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function wg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Eg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==_n&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let _=x===ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Sn&&x!==Cn&&!_&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:b,maxSamples:y,samples:M}}function Tg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Hn,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let E=r?0:n,w=E*4,b=g.clippingState||null;l.value=b,b=u(p,h,w,f);for(let y=0;y!==w;++y)b[y]=e[y];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,b=f;w!==v;++w,b+=4)o.copy(d[w]).applyMatrix4(E,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Md=256,Ag=3,Rg=20,kd=256,Gd=16,Cg=3,Pg=new F,Ig=new j,Qs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Al(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Pg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Ig));let m=new Zs(n,i,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Md,co(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===ki?this._setSize(t.image.length===0?Md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Rl(t,!1,!1),n=Math.log2(t)-Ag;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lg(),this._integrationMaterial=Dg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gd);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Cg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(kd*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ng());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Lg(){return tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kd}u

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
	`)}function Dg(){return tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gd}},`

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
	`)}function Ng(){return tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rg}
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
	`)}function Fg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===to||f===eo)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new fo(p.height);return v.fromEquirectangularTexture(s,h),t.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===to||f===eo,v=f===Mi||f===ki;if(p||v){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Qs(s)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let E=h.image;return p&&E&&E.height>0||v&&E&&l(E)?(n===null&&(n=new Qs(s)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===to?h.mapping=Mi:f===eo&&(h.mapping=ki),h}function l(h){let f=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Ug(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Kn("WebGLRenderer: "+n+" extension not supported."),i}}}function Bg(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let E=v!==null?v.count:m.count-1,w=m.count>=65535?Pr:Cr,b=new w(Math.ceil(E/3)*6,1),y=b.array;if(v!==null){let x=v.array;g=v.version;for(let _=0,T=0;_<E;_+=3){let S=x[_+0],A=x[_+1],I=x[_+2];y[T++]=S,y[T++]=A,y[T++]=A,y[T++]=I,y[T++]=I,y[T++]=S}}else{g=m.version;for(let x=0,_=0;x<E;x+=3){let T=x+0,S=x+1,A=x+2;y[_++]=T,y[_++]=S,y[_++]=S,y[_++]=A,y[_++]=A,y[_++]=T}}b.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,b)}function h(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Og(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*o,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];e.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function zg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Hg(s,t,e){let n=new WeakMap,i=new Te;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let T=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let b=a.attributes.position.count*w,y=1;b>t.maxTextureSize&&(y=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*y*4*d),x=new Er(M,b,y,d);x.type=Cn,x.needsUpdate=!0;let _=w*4;for(let S=0;S<d;S++){let A=m[S],I=g[S],C=E[S],L=b*y*4*S;for(let N=0;N<A.count;N++){let B=N*_;f===!0&&(i.fromBufferAttribute(A,N),M[L+B+0]=i.x,M[L+B+1]=i.y,M[L+B+2]=i.z,M[L+B+3]=0),p===!0&&(i.fromBufferAttribute(I,N),M[L+B+4]=i.x,M[L+B+5]=i.y,M[L+B+6]=i.z,M[L+B+7]=0),v===!0&&(i.fromBufferAttribute(C,N),M[L+B+8]=i.x,M[L+B+9]=i.y,M[L+B+10]=i.z,M[L+B+11]=C.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new nt(b,y)},n.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function kg(s,t,e,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Gg={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Fc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Bc]:"CUSTOM_TONE_MAPPING"};function Vg(s,t,e,n,i,r){let o=new He(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ue;u.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let d=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new jt(u,d),f=new _i(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,E=null,w=[],b=!1,y=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let _=0;_<w.length;_++){let T=w[_];T.setSize&&T.setSize(M,x)}},this.setEffects=function(M){w=M,b=w.length>0&&w[0].isRenderPass===!0;let x=o.width,_=o.height;w.length>0&&a===null&&(a=new He(x,_,{type:ke,depthBuffer:!1,stencilBuffer:!1}),l=new He(x,_,{type:ke,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&w.some(S=>S.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new vi(x,_),r===!0&&(c.format=ii,c.type=as)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let S=0;S<w.length;S++){let A=w[S];A.setSize&&A.setSize(x,_),T&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===Mn&&w.length===0)return!1;if(E=x,x!==null){let _=x.width,T=x.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return b===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Mn,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),_=(x-y)/1e3;y=x;let T=o,S=a;for(let A=0;A<w.length;A++){let I=w[A];I.enabled!==!1&&(I.render(M,S,T,_),I.needsSwap!==!1&&(T=S,S=S===a?l:a))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,d.defines={},me.getTransfer(p)===we&&(d.defines.SRGB_TRANSFER="");let A=Gg[v];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,M.setRenderTarget(E),M.render(h,f),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Vd=new fn,Wd=new vi(1,1),Xd=new Nr(1),qd=new Er,Yd=new da,Zd=new Dr,Sd=[],bd=[],wd=new Float32Array(16),Ed=new Float32Array(9),Td=new Float32Array(4);function er(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Sd[i];if(r===void 0&&(r=new Float32Array(i),Sd[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Qe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function je(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Cl(s,t){let e=bd[t];e===void 0&&(e=new Int32Array(t),bd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Wg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2fv(this.addr,t),je(e,t)}}function qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;s.uniform3fv(this.addr,t),je(e,t)}}function Yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4fv(this.addr,t),je(e,t)}}function Zg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Td.set(n),s.uniformMatrix2fv(this.addr,!1,Td),je(e,n)}}function $g(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Ed.set(n),s.uniformMatrix3fv(this.addr,!1,Ed),je(e,n)}}function Jg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;wd.set(n),s.uniformMatrix4fv(this.addr,!1,wd),je(e,n)}}function Kg(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2iv(this.addr,t),je(e,t)}}function jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3iv(this.addr,t),je(e,t)}}function tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4iv(this.addr,t),je(e,t)}}function ex(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function nx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2uiv(this.addr,t),je(e,t)}}function ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3uiv(this.addr,t),je(e,t)}}function sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4uiv(this.addr,t),je(e,t)}}function Pl(s){return s.version===0&&(s.compareFunction=Jc,s.needsUpdate=!0),s}function rx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Pl(Wd):r=Vd,e.setTexture2D(t||r,i)}function ox(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Yd,i)}function ax(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Pl(Xd):r=Zd,e.setTextureCube(t||r,i)}function lx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||qd,i)}function cx(s){switch(s){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return $g;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return Qg;case 35668:case 35672:return jg;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return lx}}function hx(s,t){s.uniform1fv(this.addr,t)}function ux(s,t){let e=er(t,this.size,2);s.uniform2fv(this.addr,e)}function dx(s,t){let e=er(t,this.size,3);s.uniform3fv(this.addr,e)}function fx(s,t){let e=er(t,this.size,4);s.uniform4fv(this.addr,e)}function px(s,t){let e=er(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function mx(s,t){let e=er(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function gx(s,t){let e=er(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function xx(s,t){s.uniform1iv(this.addr,t)}function vx(s,t){s.uniform2iv(this.addr,t)}function _x(s,t){s.uniform3iv(this.addr,t)}function yx(s,t){s.uniform4iv(this.addr,t)}function Mx(s,t){s.uniform1uiv(this.addr,t)}function Sx(s,t){s.uniform2uiv(this.addr,t)}function bx(s,t){s.uniform3uiv(this.addr,t)}function wx(s,t){s.uniform4uiv(this.addr,t)}function Ex(s,t,e){let n=this.cache,i=t.length,r=Cl(e,i);Qe(n,r)||(s.uniform1iv(this.addr,r),je(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Pl(Wd):o=Vd;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function Tx(s,t,e){let n=this.cache,i=t.length,r=Cl(e,i);Qe(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Yd,r[o])}function Ax(s,t,e){let n=this.cache,i=t.length,r=Cl(e,i);Qe(n,r)||(s.uniform1iv(this.addr,r),je(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Pl(Xd):o=Zd;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function Rx(s,t,e){let n=this.cache,i=t.length,r=Cl(e,i);Qe(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||qd,r[o])}function Cx(s){switch(s){case 5126:return hx;case 35664:return ux;case 35665:return dx;case 35666:return fx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return vx;case 35668:case 35672:return _x;case 35669:case 35673:return yx;case 5125:return Mx;case 36294:return Sx;case 36295:return bx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}var ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cx(e.type)}},mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cx(e.type)}},gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Ad(s,t){s.seq.push(t),s.map[t.id]=t}function Px(s,t,e){let n=s.name,i=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),o=uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ad(e,c===void 0?new ph(a,s,t):new mh(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new gh(a),Ad(e,d)),e=d}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Px(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Rd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ix=37297,Lx=0;function Dx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Cd=new Qt;function Nx(s){me._getMatrix(Cd,me.workingColorSpace,s);let t=`mat3( ${Cd.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case wr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Pd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Dx(s.getShaderSource(t),a)}else return r}function Fx(s,t){let e=Nx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ux={[Dc]:"Linear",[Nc]:"Reinhard",[Fc]:"Cineon",[Uc]:"ACESFilmic",[Oc]:"AgX",[zc]:"Neutral",[Bc]:"Custom"};function Bx(s,t){let e=Ux[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tl=new F;function Ox(){me.getLuminanceCoefficients(Tl);let s=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function Hx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function uo(s){return s!==""}function Id(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ld(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(s){return s.replace(Gx,Vx)}function Vx(s,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xh(e)}var Wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(s){return s.replace(Wx,Xx)}function Xx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var qx={[Vn]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function Yx(s){return qx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zx={[ki]:"ENVMAP_MODE_REFRACTION"};function $x(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jx={[Ha]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function Kx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Jx[s.combine]||"ENVMAP_BLENDING_NONE"}function Qx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Yx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$x(e),d=Kx(e),h=zx(e),f=Hx(r),p=i.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(uo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(uo).join(`
`),m.length>0&&(m+=`
`)):(v=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),m=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mn?"#define TONE_MAPPING":"",e.toneMapping!==Mn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Mn?Bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Fx("linearToOutputTexel",e.outputColorSpace),Ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),o=xh(o),o=Id(o,e),o=Ld(o,e),a=xh(a),a=Id(a,e),a=Ld(a,e),o=Dd(o),a=Dd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=g+v+o,w=g+m+a,b=Rd(i,i.VERTEX_SHADER,E),y=Rd(i,i.FRAGMENT_SHADER,w);i.attachShader(p,b),i.attachShader(p,y),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function M(S){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(b)||"",C=i.getShaderInfoLog(y)||"",L=A.trim(),N=I.trim(),B=C.trim(),U=!0,V=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,b,y);else{let G=Pd(i,b,"vertex"),q=Pd(i,y,"fragment");Yt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+L+`
`+G+`
`+q)}else L!==""?Gt("WebGLProgram: Program Info Log:",L):(N===""||B==="")&&(V=!1);V&&(S.diagnostics={runnable:U,programLog:L,vertexShader:{log:N,prefix:v},fragmentShader:{log:B,prefix:m}})}i.deleteShader(b),i.deleteShader(y),x=new Ks(i,p),_=kx(i,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(p,Ix)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=y,this}var jx=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _h(t),e.set(t,n)),n}},_h=class{constructor(t){this.id=jx++,this.code=t,this.usedTimes=0}};function tv(s){return s===Gi||s===oo||s===ao}function ev(s,t,e,n,i,r){let o=new Tr,a=new vh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,_,T,S,A,I){let C=S.fog,L=A.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?S.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=t.get(x.envMap||N,B),V=h[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Gt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,it=q!==void 0?q.length:0,at=0;L.morphAttributes.position!==void 0&&(at=1),L.morphAttributes.normal!==void 0&&(at=2),L.morphAttributes.color!==void 0&&(at=3);let Pt,Z,lt,Et;if(V){let wt=ri[V];Pt=wt.vertexShader,Z=wt.fragmentShader}else{Pt=x.vertexShader,Z=x.fragmentShader;let wt=a.getVertexShaderStage(x),se=a.getFragmentShaderStage(x);a.update(x,wt,se),lt=wt.id,Et=se.id}let Ft=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),Nt=A.isInstancedMesh===!0,Me=A.isBatchedMesh===!0,Ht=!!x.map,ne=!!x.matcap,de=!!U,et=de&&U.isPMREMTexture===!0,mt=!!x.aoMap,ht=!!x.lightMap,Rt=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,ee=!!x.displacementMap,zt=!!x.emissiveMap,le=!!x.metalnessMap,fe=!!x.roughnessMap,Se=x.anisotropy>0,k=x.clearcoat>0,Ge=x.diffuseRoughness>0,ce=x.dispersion>0,Ae=x.retroreflectivity>0,dt=x.iridescence>0,Be=x.sheen>0,Xt=x.transmission>0,Kt=Se&&!!x.anisotropyMap,D=k&&!!x.clearcoatMap,R=k&&!!x.clearcoatNormalMap,W=k&&!!x.clearcoatRoughnessMap,st=Ge&&!!x.diffuseRoughnessMap,tt=dt&&!!x.iridescenceMap,ft=dt&&!!x.iridescenceThicknessMap,xt=Be&&!!x.sheenColorMap,K=Be&&!!x.sheenRoughnessMap,Q=!!x.specularMap,gt=!!x.specularColorMap,It=!!x.specularIntensityMap,z=Xt&&!!x.transmissionMap,J=Xt&&!!x.thicknessMap,rt=!!x.gradientMap,ct=!!x.alphaMap,Mt=x.alphaTest>0,bt=!!x.alphaHash,Zt=!!x.extensions,ot=Mn;x.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ot=s.toneMapping);let ie=et?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Bt={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Pt,fragmentShader:Z,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Me,batchingColor:Me&&A._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&A.instanceColor!==null,instancingMorph:Nt&&A.morphTexture!==null,outputColorSpace:Ft===null?s.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ht,matcap:ne,envMap:de,envMapMode:de&&U.mapping,envMapPMREM:et,envMapMaxLod:et?ie.length-1:null,envMapSize:et?ie[0].width:null,aoMap:mt,lightMap:ht,bumpMap:Rt,normalMap:yt,displacementMap:ee,emissiveMap:zt,normalMapObjectSpace:yt&&x.normalMapType===Ku,normalMapTangentSpace:yt&&x.normalMapType===lo,packedNormalMap:yt&&x.normalMapType===lo&&tv(x.normalMap.format),metalnessMap:le,roughnessMap:fe,anisotropy:Se,anisotropyMap:Kt,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:W,diffuseRoughness:Ge,diffuseRoughnessMap:st,dispersion:ce,retroreflection:Ae,iridescence:dt,iridescenceMap:tt,iridescenceThicknessMap:ft,sheen:Be,sheenColorMap:xt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:gt,specularIntensityMap:It,transmission:Xt,transmissionMap:z,thicknessMap:J,gradientMap:rt,opaque:x.transparent===!1&&x.blending===Hi&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:Mt,alphaHash:bt,combine:x.combine,mapUv:Ht&&f(x.map.channel),aoMapUv:mt&&f(x.aoMap.channel),lightMapUv:ht&&f(x.lightMap.channel),bumpMapUv:Rt&&f(x.bumpMap.channel),normalMapUv:yt&&f(x.normalMap.channel),displacementMapUv:ee&&f(x.displacementMap.channel),emissiveMapUv:zt&&f(x.emissiveMap.channel),metalnessMapUv:le&&f(x.metalnessMap.channel),roughnessMapUv:fe&&f(x.roughnessMap.channel),anisotropyMapUv:Kt&&f(x.anisotropyMap.channel),clearcoatMapUv:D&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:gt&&f(x.specularColorMap.channel),specularIntensityMapUv:It&&f(x.specularIntensityMap.channel),transmissionMapUv:z&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:ct&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(yt||Se),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(Ht||ct),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:at,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ht&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:zt&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function v(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)_.push(T),_.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(m(_,x),g(_,x)),_.push(x.customProgramCacheKey),_.join()}function m(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function g(x,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function E(x){let _=h[x.type],T;if(_){let S=ri[_];T=us.clone(S.uniforms)}else T=x.uniforms;return T}function w(x,_){let T=u.get(_);return T!==void 0?++T.usedTimes:(T=new Qx(s,_,x,i),c.push(T),u.set(_,T)),T}function b(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function y(x){a.remove(x)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:E,acquireProgram:w,releaseProgram:b,releaseShaderCache:y,programs:c,dispose:M}}function nv(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function iv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Fd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ud(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,v,m,g){let E=s[t];return E===void 0?(E={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},s[t]=E):(E.id=h.id,E.object=h,E.geometry=f,E.material=p,E.materialVariant=o(h),E.groupOrder=v,E.renderOrder=h.renderOrder,E.z=m,E.group=g),t++,E}function l(h,f,p,v,m,g,E){E.reversedDepth===!0&&(m=-m);let w=a(h,f,p,v,m,g);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):e.push(w)}function c(h,f,p,v,m,g){let E=a(h,f,p,v,m,g);p.transmission>0?n.unshift(E):p.transparent===!0?i.unshift(E):e.unshift(E)}function u(h,f){e.length>1&&e.sort(h||iv),n.length>1&&n.sort(f||Fd),i.length>1&&i.sort(f||Fd)}function d(){for(let h=t,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function sv(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Ud,s.set(n,[o])):i>=r.length?(o=new Ud,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function rv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new j};break;case"SpotLight":e={position:new F,direction:new F,color:new j,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new j,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new j,groundColor:new j};break;case"RectAreaLight":e={color:new j,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function ov(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var av=0;function lv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function cv(s){let t=new rv,e=ov(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,r=new Jt,o=new Jt;function a(c){let u=0,d=0,h=0,f=0,p=0,v=0,m=0,g=0,E=0,w=0,b=0,y=0,M=0,x=0,_=0,T=0;c.sort(lv);for(let A=0,I=c.length;A<I;A++){let C=c[A],L=C.color,N=C.intensity,B=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Gi?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=L.r*N,d+=L.g*N,h+=L.b*N;else if(C.isSunLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,q=e.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=U;let it=G.getViewportCount();for(let at=0;at<it;at++)n.sunShadowMatrix[v+at]=G.getMatrix(at),n.sunShadowCascade[v+at]=G._cascadeData[at];v+=it,p++}n.sun[f]=V,f++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,q=e.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=C.shadow.matrix,y++}n.directional[m]=V,m++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(L).multiplyScalar(N),V.distance=B,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[E]=V;let G=C.shadow;if(C.map&&(n.spotLightMap[_]=C.map,_++,G.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[E]=G.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[E]=q,n.spotShadowMap[E]=U,x++}E++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(L).multiplyScalar(N),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=V,w++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let G=C.shadow,q=e.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=V,g++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(N),V.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[b]=V,b++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let S=n.hash;(S.sunLength!==f||S.directionalLength!==m||S.pointLength!==g||S.spotLength!==E||S.rectAreaLength!==w||S.hemiLength!==b||S.numSunShadows!==p||S.numDirectionalShadows!==y||S.numPointShadows!==M||S.numSpotShadows!==x||S.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=m,n.spot.length=E,n.rectArea.length=w,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-T,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=T,S.sunLength=f,S.directionalLength=m,S.pointLength=g,S.spotLength=E,S.rectAreaLength=w,S.hemiLength=b,S.numSunShadows=p,S.numDirectionalShadows=y,S.numPointShadows=M,S.numSpotShadows=x,S.numSpotMaps=_,n.version=av++)}function l(c,u){let d=0,h=0,f=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let E=0,w=c.length;E<w;E++){let b=c[E];if(b.isSunLight){let y=n.sun[d];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),h++}else if(b.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let y=n.rectArea[v];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let y=n.hemi[m];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Bd(s){let t=new cv(s),e=[],n=[],i=[];function r(d){u.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function hv(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Bd(s),t.set(i,[a])):r>=o.length?(a=new Bd(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`,fv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],pv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Od=new Jt,ho=new F,dh=new F;function mv(s,t,e){let n=new Li,i=new nt,r=new nt,o=new Te,a=new wa,l=new Ea,c={},u=e.maxTextureSize,d={[zi]:an,[an]:zi,[Ee]:Ee},h=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:uv,fragmentShader:dv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new ue;p.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new jt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vn;let g=this.type;this.render=function(M,x,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Pu&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vn);let T=s.getRenderTarget(),S=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),I=s.state;I.setBlending(yi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=g!==this.type;C&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=M.length;L<N;L++){let B=M[L],U=B.shadow;if(U===void 0){Gt("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let V=U.getFrameExtents();i.multiply(V),r.copy(U.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/V.x),i.x=r.x*V.x,U.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/V.y),i.y=r.y*V.y,U.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===$s){if(B.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new He(i.x,i.y,{format:Gi,type:ke,minFilter:Je,magFilter:Je,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new vi(i.x,i.y,Cn),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=Qn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Fe,U.map.depthTexture.magFilter=Fe}else B.isPointLight?(U.map=new fo(i.x),U.map.depthTexture=new Nr(i.x,Wn)):(U.map=new He(i.x,i.y),U.map.depthTexture=new vi(i.x,i.y,Wn)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=Qn,this.type===Vn?(U.map.depthTexture.compareFunction=G?$c:Zc,U.map.depthTexture.minFilter=Je,U.map.depthTexture.magFilter=Je):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Fe,U.map.depthTexture.magFilter=Fe);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==i.x||U.map.height!==i.y)&&U.map.setSize(i.x,i.y);let q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,_);let it=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:_.layers;for(let at=0;at<q;at++){let Pt=U.getCamera(at);if(B.isPointLight){let Z=U.camera,lt=U.matrix,Et=B.distance||Z.far;Et!==Z.far&&(Z.far=Et,Z.updateProjectionMatrix()),ho.setFromMatrixPosition(B.matrixWorld),Z.position.copy(ho),dh.copy(Z.position),dh.add(fv[at]),Z.up.copy(pv[at]),Z.lookAt(dh),Z.updateMatrixWorld(),lt.makeTranslation(-ho.x,-ho.y,-ho.z),Od.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Od,Z.coordinateSystem,Z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)s.setRenderTarget(U.map,at),s.clear();else{at===0&&(s.setRenderTarget(U.map),s.clear());let Z=U.getViewport(at);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(o)}n=U.getFrustum(at),b(x,_,Pt,B,it,this.type)}U.isPointLightShadow!==!0&&this.type===$s&&E(U,_),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(T,S,A)};function E(M,x){let _=t.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new He(i.x,i.y,{format:Gi,type:ke}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(x,null,_,h,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(x,null,_,f,v,null)}function w(M,x,_,T){let S=null,A=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)S=A;else if(S=_.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=S.uuid,C=x.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let N=L[C];N===void 0&&(N=S.clone(),L[C]=N,x.addEventListener("dispose",y)),S=N}if(S.visible=x.visible,S.wireframe=x.wireframe,T===$s?S.side=x.shadowSide!==null?x.shadowSide:x.side:S.side=x.shadowSide!==null?x.shadowSide:d[x.side],S.alphaMap=x.alphaMap,S.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,S.map=x.map,S.clipShadows=x.clipShadows,S.clippingPlanes=x.clippingPlanes,S.clipIntersection=x.clipIntersection,S.displacementMap=x.displacementMap,S.displacementScale=x.displacementScale,S.displacementBias=x.displacementBias,S.wireframeLinewidth=x.wireframeLinewidth,S.linewidth=x.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=s.properties.get(S);I.light=_}return S}function b(M,x,_,T,S,A){if(M.visible===!1)return;if(M.layers.test(S)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===$s)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let L=t.update(M),N=M.material;if(Array.isArray(N)){let B=L.groups;for(let U=0,V=B.length;U<V;U++){let G=B[U],q=N[G.materialIndex];if(q&&q.visible){let it=w(M,q,T,A);M.onBeforeShadow(s,M,x,_,L,it,G),s.renderBufferDirect(_,null,L,it,M,G),M.onAfterShadow(s,M,x,_,L,it,G)}}}else if(N.visible){let B=w(M,N,T,A);M.onBeforeShadow(s,M,x,_,L,B,null),s.renderBufferDirect(_,null,L,B,M,null),M.onAfterShadow(s,M,x,_,L,B,null)}}let C=M.children;for(let L=0,N=C.length;L<N;L++)b(C[L],x,_,T,S,A)}function y(M){M.target.removeEventListener("dispose",y);for(let _ in c){let T=c[_],S=M.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function gv(s,t){function e(){let z=!1,J=new Te,rt=null,ct=new Te(0,0,0,0);return{setMask:function(Mt){rt!==Mt&&!z&&(s.colorMask(Mt,Mt,Mt,Mt),rt=Mt)},setLocked:function(Mt){z=Mt},setClear:function(Mt,bt,Zt,ot,ie){ie===!0&&(Mt*=ot,bt*=ot,Zt*=ot),J.set(Mt,bt,Zt,ot),ct.equals(J)===!1&&(s.clearColor(Mt,bt,Zt,ot),ct.copy(J))},reset:function(){z=!1,rt=null,ct.set(-1,0,0,0)}}}function n(){let z=!1,J=!1,rt=null,ct=null,Mt=null;return{setReversed:function(bt){if(J!==bt){let Zt=t.get("EXT_clip_control");bt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),J=bt;let ot=Mt;Mt=null,this.setClear(ot)}},getReversed:function(){return J},setTest:function(bt){bt?ut(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(bt){rt!==bt&&!z&&(s.depthMask(bt),rt=bt)},setFunc:function(bt){if(J&&(bt=ld[bt]),ct!==bt){switch(bt){case ea:s.depthFunc(s.NEVER);break;case na:s.depthFunc(s.ALWAYS);break;case ia:s.depthFunc(s.LESS);break;case Is:s.depthFunc(s.LEQUAL);break;case sa:s.depthFunc(s.EQUAL);break;case ra:s.depthFunc(s.GEQUAL);break;case oa:s.depthFunc(s.GREATER);break;case aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=bt}},setLocked:function(bt){z=bt},setClear:function(bt){Mt!==bt&&(Mt=bt,J&&(bt=1-bt),s.clearDepth(bt))},reset:function(){z=!1,rt=null,ct=null,Mt=null,J=!1}}}function i(){let z=!1,J=null,rt=null,ct=null,Mt=null,bt=null,Zt=null,ot=null,ie=null;return{setTest:function(Bt){z||(Bt?ut(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(Bt){J!==Bt&&!z&&(s.stencilMask(Bt),J=Bt)},setFunc:function(Bt,wt,se){(rt!==Bt||ct!==wt||Mt!==se)&&(s.stencilFunc(Bt,wt,se),rt=Bt,ct=wt,Mt=se)},setOp:function(Bt,wt,se){(bt!==Bt||Zt!==wt||ot!==se)&&(s.stencilOp(Bt,wt,se),bt=Bt,Zt=wt,ot=se)},setLocked:function(Bt){z=Bt},setClear:function(Bt){ie!==Bt&&(s.clearStencil(Bt),ie=Bt)},reset:function(){z=!1,J=null,rt=null,ct=null,Mt=null,bt=null,Zt=null,ot=null,ie=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],v=null,m=!1,g=null,E=null,w=null,b=null,y=null,M=null,x=null,_=new j(0,0,0),T=0,S=!1,A=null,I=null,C=null,L=null,N=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=V>=2);let q=null,it={},at=s.getParameter(s.SCISSOR_BOX),Pt=s.getParameter(s.VIEWPORT),Z=new Te().fromArray(at),lt=new Te().fromArray(Pt);function Et(z,J,rt,ct){let Mt=new Uint8Array(4),bt=s.createTexture();s.bindTexture(z,bt),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<rt;Zt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(J+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return bt}let Ft={};Ft[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),Ft[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ft[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(s.DEPTH_TEST),o.setFunc(Is),yt(!1),ee(Cc),ut(s.CULL_FACE),ht(yi);function ut(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function Nt(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function Me(z,J){return z===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===J&&h[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),h[s.DRAW_FRAMEBUFFER]=J,h[s.READ_FRAMEBUFFER]=J,!0):h[z]===J?!1:(s.bindFramebuffer(z,J),h[z]=J,!0)}function Ht(z){return z===s.FRAMEBUFFER&&(z=s.DRAW_FRAMEBUFFER),h[z]||null}function ne(z,J){let rt=p,ct=!1;if(z){rt=f.get(J),rt===void 0&&(rt=[],f.set(J,rt));let Mt=z.textures;if(rt.length!==Mt.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,Zt=Mt.length;bt<Zt;bt++)rt[bt]=s.COLOR_ATTACHMENT0+bt;rt.length=Mt.length,ct=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,ct=!0);ct&&s.drawBuffers(rt)}function de(z){return v!==z?(s.useProgram(z),v=z,!0):!1}let et={[os]:s.FUNC_ADD,[Iu]:s.FUNC_SUBTRACT,[Lu]:s.FUNC_REVERSE_SUBTRACT};et[Du]=s.MIN,et[Nu]=s.MAX;let mt={[Fu]:s.ZERO,[za]:s.ONE,[Uu]:s.SRC_COLOR,[Lc]:s.SRC_ALPHA,[Gu]:s.SRC_ALPHA_SATURATE,[Hu]:s.DST_COLOR,[Ou]:s.DST_ALPHA,[Bu]:s.ONE_MINUS_SRC_COLOR,[jr]:s.ONE_MINUS_SRC_ALPHA,[ku]:s.ONE_MINUS_DST_COLOR,[zu]:s.ONE_MINUS_DST_ALPHA,[Vu]:s.CONSTANT_COLOR,[Wu]:s.ONE_MINUS_CONSTANT_COLOR,[Xu]:s.CONSTANT_ALPHA,[qu]:s.ONE_MINUS_CONSTANT_ALPHA};function ht(z,J,rt,ct,Mt,bt,Zt,ot,ie,Bt){if(z===yi){m===!0&&(Nt(s.BLEND),m=!1);return}if(m===!1&&(ut(s.BLEND),m=!0),z!==Oa){if(z!==g||Bt!==S){if((E!==os||y!==os)&&(s.blendEquation(s.FUNC_ADD),E=os,y=os),Bt)switch(z){case Hi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qr:s.blendFunc(s.ONE,s.ONE);break;case Pc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ic:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Yt("WebGLState: Invalid blending: ",z);break}else switch(z){case Hi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Pc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",z);break}w=null,b=null,M=null,x=null,_.set(0,0,0),T=0,g=z,S=Bt}return}Mt=Mt||J,bt=bt||rt,Zt=Zt||ct,(J!==E||Mt!==y)&&(s.blendEquationSeparate(et[J],et[Mt]),E=J,y=Mt),(rt!==w||ct!==b||bt!==M||Zt!==x)&&(s.blendFuncSeparate(mt[rt],mt[ct],mt[bt],mt[Zt]),w=rt,b=ct,M=bt,x=Zt),(ot.equals(_)===!1||ie!==T)&&(s.blendColor(ot.r,ot.g,ot.b,ie),_.copy(ot),T=ie),g=z,S=!1}function Rt(z,J){z.side===Ee?Nt(s.CULL_FACE):ut(s.CULL_FACE);let rt=z.side===an;J&&(rt=!rt),yt(rt),z.blending===Hi&&z.transparent===!1?ht(yi):ht(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ct=z.stencilWrite;a.setTest(ct),ct&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),le(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function yt(z){A!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),A=z)}function ee(z){z!==Ru?(ut(s.CULL_FACE),z!==I&&(z===Cc?s.cullFace(s.BACK):z===Cu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),I=z}function zt(z){z!==C&&(U&&s.lineWidth(z),C=z)}function le(z,J,rt){z?(ut(s.POLYGON_OFFSET_FILL),(L!==J||N!==rt)&&(L=J,N=rt,o.getReversed()&&(J=-J,rt=-rt),s.polygonOffset(J,rt))):Nt(s.POLYGON_OFFSET_FILL)}function fe(z){z?ut(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function Se(z){z===void 0&&(z=s.TEXTURE0+B-1),q!==z&&(s.activeTexture(z),q=z)}function k(z,J,rt){rt===void 0&&(q===null?rt=s.TEXTURE0+B-1:rt=q);let ct=it[rt];ct===void 0&&(ct={type:void 0,texture:void 0},it[rt]=ct),(ct.type!==z||ct.texture!==J)&&(q!==rt&&(s.activeTexture(rt),q=rt),s.bindTexture(z,J||Ft[z]),ct.type=z,ct.texture=J)}function Ge(){let z=it[q];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ce(){try{s.compressedTexImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function Ae(){try{s.compressedTexImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function dt(){try{s.texSubImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function Be(){try{s.texSubImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function Xt(){try{s.compressedTexSubImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function Kt(){try{s.compressedTexSubImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function D(){try{s.texStorage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function R(){try{s.texStorage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function W(){try{s.texImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function st(){try{s.texImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function tt(z){return d[z]!==void 0?d[z]:s.getParameter(z)}function ft(z,J){d[z]!==J&&(s.pixelStorei(z,J),d[z]=J)}function xt(z){Z.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),Z.copy(z))}function K(z){lt.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),lt.copy(z))}function Q(z,J){let rt=c.get(J);rt===void 0&&(rt=new WeakMap,c.set(J,rt));let ct=rt.get(z);ct===void 0&&(ct=s.getUniformBlockIndex(J,z.name),s.uniformBlockBinding(J,ct,ct),rt.set(z,ct))}function gt(z,J,rt){let Mt=c.get(J).get(z);l[Mt]!==rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Mt,rt),l[Mt]=rt)}function It(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},q=null,it={},h={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,E=null,w=null,b=null,y=null,M=null,x=null,_=new j(0,0,0),T=0,S=!1,A=null,I=null,C=null,L=null,N=null,Z.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Nt,bindFramebuffer:Me,getBoundFramebuffer:Ht,drawBuffers:ne,useProgram:de,setBlending:ht,setMaterial:Rt,setFlipSided:yt,setCullFace:ee,setLineWidth:zt,setPolygonOffset:le,setScissorTest:fe,activeTexture:Se,bindTexture:k,unbindTexture:Ge,compressedTexImage2D:ce,compressedTexImage3D:Ae,texImage2D:W,texImage3D:st,pixelStorei:ft,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:gt,texStorage2D:D,texStorage3D:R,texSubImage2D:dt,texSubImage3D:Be,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Kt,scissor:xt,viewport:K,reset:It}}function xv(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,v=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return m?new OffscreenCanvas(D,R):Ds("canvas")}function E(D,R,W){let st=1,tt=Kt(D);if((tt.width>W||tt.height>W)&&(st=W/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ft=Math.floor(st*tt.width),xt=Math.floor(st*tt.height);h===void 0&&(h=g(ft,xt));let K=R?g(ft,xt):h;return K.width=ft,K.height=xt,K.getContext("2d").drawImage(D,0,0,ft,xt),Gt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ft+"x"+xt+")."),K}else return"data"in D&&Gt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function w(D){return D.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function b(D){s.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(D,R,W,st,tt,ft=!1){if(D!==null){if(s[D]!==void 0)return s[D];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xt;st&&(xt=t.get("EXT_texture_norm16"),xt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=R;if(R===s.RED&&(W===s.FLOAT&&(K=s.R32F),W===s.HALF_FLOAT&&(K=s.R16F),W===s.UNSIGNED_BYTE&&(K=s.R8),W===s.UNSIGNED_SHORT&&xt&&(K=xt.R16_EXT),W===s.SHORT&&xt&&(K=xt.R16_SNORM_EXT)),R===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.R8UI),W===s.UNSIGNED_SHORT&&(K=s.R16UI),W===s.UNSIGNED_INT&&(K=s.R32UI),W===s.BYTE&&(K=s.R8I),W===s.SHORT&&(K=s.R16I),W===s.INT&&(K=s.R32I)),R===s.RG&&(W===s.FLOAT&&(K=s.RG32F),W===s.HALF_FLOAT&&(K=s.RG16F),W===s.UNSIGNED_BYTE&&(K=s.RG8),W===s.UNSIGNED_SHORT&&xt&&(K=xt.RG16_EXT),W===s.SHORT&&xt&&(K=xt.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RG8UI),W===s.UNSIGNED_SHORT&&(K=s.RG16UI),W===s.UNSIGNED_INT&&(K=s.RG32UI),W===s.BYTE&&(K=s.RG8I),W===s.SHORT&&(K=s.RG16I),W===s.INT&&(K=s.RG32I)),R===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RGB8UI),W===s.UNSIGNED_SHORT&&(K=s.RGB16UI),W===s.UNSIGNED_INT&&(K=s.RGB32UI),W===s.BYTE&&(K=s.RGB8I),W===s.SHORT&&(K=s.RGB16I),W===s.INT&&(K=s.RGB32I)),R===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),W===s.UNSIGNED_INT&&(K=s.RGBA32UI),W===s.BYTE&&(K=s.RGBA8I),W===s.SHORT&&(K=s.RGBA16I),W===s.INT&&(K=s.RGBA32I)),R===s.RGB&&(W===s.UNSIGNED_SHORT&&xt&&(K=xt.RGB16_EXT),W===s.SHORT&&xt&&(K=xt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),R===s.RGBA){let Q=ft?wr:me.getTransfer(tt);W===s.FLOAT&&(K=s.RGBA32F),W===s.HALF_FLOAT&&(K=s.RGBA16F),W===s.UNSIGNED_BYTE&&(K=Q===we?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&xt&&(K=xt.RGBA16_EXT),W===s.SHORT&&xt&&(K=xt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(D,R){let W;return D?R===null||R===Wn||R===as?W=s.DEPTH24_STENCIL8:R===Cn?W=s.DEPTH32F_STENCIL8:R===Js&&(W=s.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Wn||R===as?W=s.DEPTH_COMPONENT24:R===Cn?W=s.DEPTH_COMPONENT32F:R===Js&&(W=s.DEPTH_COMPONENT16),W}function _(D,R){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==Fe&&D.minFilter!==Je?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function T(D){let R=new WeakRef(D);n.get(D).__ref=R,p.add(R),v.register(D,R,R)}function S(D){let R=n.get(D).__ref;R!==void 0&&(p.delete(R),v.unregister(R))}function A(D){C(D.target)}function I(D){L(D.target)}function C(D){D.removeEventListener("dispose",A),S(D),B(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&d.delete(D)}function L(D){D.removeEventListener("dispose",I),S(D),V(D)}function N(){for(let D of p){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):C(R))}p.clear(),d.clear()}function B(D){let R=n.get(D);if(R.__webglInit===void 0)return;let W=D.source,st=f.get(W);if(st){let tt=st[R.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&U(D),Object.keys(st).length===0&&f.delete(W)}n.remove(D)}function U(D){let R=n.get(D);s.deleteTexture(R.__webglTexture);let W=D.source,st=f.get(W);delete st[R.__cacheKey],o.memory.textures--}function V(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let W=D.depthTexture;if(W&&W.renderTarget===D&&C(W),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let ft=0;ft<R.__webglFramebuffer[tt].length;ft++)s.deleteFramebuffer(R.__webglFramebuffer[tt][ft]);else s.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)s.deleteFramebuffer(R.__webglFramebuffer[tt]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let st=D.textures;for(let tt=0,ft=st.length;tt<ft;tt++){let xt=n.get(st[tt]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(st[tt])}n.remove(D)}let G=0;function q(){G=0}function it(){return G}function at(D){G=D}function Pt(){let D=G;return D>=i.maxTextures&&Gt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,D}function Z(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function lt(D,R){let W=n.get(D);if(D.isVideoTexture&&Be(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let st=D.image;if(st===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(W,D,R);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+R)}function Et(D,R){let W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){ht(W,D,R);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+R)}function Ft(D,R){let W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){ht(W,D,R);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+R)}function ut(D,R){let W=n.get(D);if(D.version>0&&W.__version!==D.version){Rt(W,D,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+R)}let Nt={[Ii]:s.REPEAT,[Jn]:s.CLAMP_TO_EDGE,[la]:s.MIRRORED_REPEAT},Me={[Fe]:s.NEAREST,[ka]:s.NEAREST_MIPMAP_NEAREST,[kc]:s.NEAREST_MIPMAP_LINEAR,[Je]:s.LINEAR,[$u]:s.LINEAR_MIPMAP_NEAREST,[Si]:s.LINEAR_MIPMAP_LINEAR},Ht={[ju]:s.NEVER,[Jc]:s.ALWAYS,[td]:s.LESS,[Zc]:s.LEQUAL,[ed]:s.EQUAL,[$c]:s.GEQUAL,[nd]:s.GREATER,[id]:s.NOTEQUAL};function ne(D,R){let W=R.magFilter,st=R.minFilter;if(R.type===Cn&&R.format!==Qn&&R.format!==ii&&t.has("OES_texture_float_linear")===!1&&((W!==Fe||st!==Fe&&st!==ka)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Fe,st=st!==Fe&&st!==Je&&R.mipmaps.length>0?ka:Fe),s.texParameteri(D,s.TEXTURE_WRAP_S,Nt[R.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Nt[R.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Nt[R.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,Me[W]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,Me[st]),R.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Ht[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Fe||R.minFilter!==kc&&R.minFilter!==Si||R.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function de(D,R){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",A),T(R));let st=R.source,tt=f.get(st);tt===void 0&&(tt={},f.set(st,tt));let ft=Z(R);if(ft!==D.__cacheKey){tt[ft]===void 0&&(tt[ft]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),tt[ft].usedTimes++;let xt=tt[D.__cacheKey];xt!==void 0&&(tt[D.__cacheKey].usedTimes--,xt.usedTimes===0&&U(R)),D.__cacheKey=ft,D.__webglTexture=tt[ft].texture}return W}function et(D,R,W){return Math.floor(Math.floor(D/W)/R)}function mt(D,R,W,st){let ft=D.updateRanges;if(ft.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,W,st,R.data);else{ft.sort((It,z)=>It.start-z.start);let xt=0;for(let It=1;It<ft.length;It++){let z=ft[xt],J=ft[It],rt=z.start+z.count,ct=et(J.start,R.width,4),Mt=et(z.start,R.width,4);J.start<=rt+1&&ct===Mt&&et(J.start+J.count-1,R.width,4)===ct?z.count=Math.max(z.count,J.start+J.count-z.start):(++xt,ft[xt]=J)}ft.length=xt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let It=0,z=ft.length;It<z;It++){let J=ft[It],rt=Math.floor(J.start/4),ct=Math.ceil(J.count/4),Mt=rt%R.width,bt=Math.floor(rt/R.width),Zt=ct,ot=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(s.TEXTURE_2D,0,Mt,bt,Zt,ot,W,st,R.data)}D.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function ht(D,R,W){let st=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(st=s.TEXTURE_3D);let tt=de(D,R),ft=R.source;e.bindTexture(st,D.__webglTexture,s.TEXTURE0+W);let xt=n.get(ft);if(ft.version!==xt.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ot=me.getPrimaries(me.workingColorSpace),ie=R.colorSpace===Xn?null:me.getPrimaries(R.colorSpace),Bt=R.colorSpace===Xn||ot===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let Q=E(R.image,!1,i.maxTextureSize);Q=Xt(R,Q);let gt=r.convert(R.format,R.colorSpace),It=r.convert(R.type),z=M(R.internalFormat,gt,It,R.normalized,R.colorSpace,R.isVideoTexture);ne(st,R);let J,rt=R.mipmaps,ct=R.isVideoTexture!==!0,Mt=xt.__version===void 0||tt===!0,bt=ft.dataReady,Zt=_(R,Q);if(R.isDepthTexture)z=x(R.format===ii,R.type),Mt&&(ct?e.texStorage2D(s.TEXTURE_2D,1,z,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,z,Q.width,Q.height,0,gt,It,null));else if(R.isDataTexture)if(rt.length>0){ct&&Mt&&e.texStorage2D(s.TEXTURE_2D,Zt,z,rt[0].width,rt[0].height);for(let ot=0,ie=rt.length;ot<ie;ot++)J=rt[ot],ct?bt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,gt,It,J.data):e.texImage2D(s.TEXTURE_2D,ot,z,J.width,J.height,0,gt,It,J.data);R.generateMipmaps=!1}else ct?(Mt&&e.texStorage2D(s.TEXTURE_2D,Zt,z,Q.width,Q.height),bt&&mt(R,Q,gt,It)):e.texImage2D(s.TEXTURE_2D,0,z,Q.width,Q.height,0,gt,It,Q.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ct&&Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,z,rt[0].width,rt[0].height,Q.depth);for(let ot=0,ie=rt.length;ot<ie;ot++)if(J=rt[ot],R.format!==_n)if(gt!==null)if(ct){if(bt)if(R.layerUpdates.size>0){let Bt=rh(J.width,J.height,R.format,R.type);for(let wt of R.layerUpdates){let se=J.data.subarray(wt*Bt/J.data.BYTES_PER_ELEMENT,(wt+1)*Bt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,wt,J.width,J.height,1,gt,se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,Q.depth,gt,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,z,J.width,J.height,Q.depth,0,J.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?bt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,Q.depth,gt,It,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,z,J.width,J.height,Q.depth,0,gt,It,J.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{ct&&Mt&&e.texStorage2D(s.TEXTURE_2D,Zt,z,rt[0].width,rt[0].height);for(let ot=0,ie=rt.length;ot<ie;ot++)J=rt[ot],R.format!==_n?gt!==null?ct?bt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,gt,J.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,z,J.width,J.height,0,J.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?bt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,gt,It,J.data):e.texImage2D(s.TEXTURE_2D,ot,z,J.width,J.height,0,gt,It,J.data)}else if(R.isDataArrayTexture)if(ct){if(Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,z,Q.width,Q.height,Q.depth),bt)if(R.layerUpdates.size>0){let ot=rh(Q.width,Q.height,R.format,R.type);for(let ie of R.layerUpdates){let Bt=Q.data.subarray(ie*ot/Q.data.BYTES_PER_ELEMENT,(ie+1)*ot/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,Q.width,Q.height,1,gt,It,Bt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,It,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,z,Q.width,Q.height,Q.depth,0,gt,It,Q.data);else if(R.isData3DTexture)ct?(Mt&&e.texStorage3D(s.TEXTURE_3D,Zt,z,Q.width,Q.height,Q.depth),bt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,It,Q.data)):e.texImage3D(s.TEXTURE_3D,0,z,Q.width,Q.height,Q.depth,0,gt,It,Q.data);else if(R.isFramebufferTexture){if(Mt)if(ct)e.texStorage2D(s.TEXTURE_2D,Zt,z,Q.width,Q.height);else{let ot=Q.width,ie=Q.height;for(let Bt=0;Bt<Zt;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,z,ot,ie,0,gt,It,null),ot>>=1,ie>>=1}}else if(R.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ot=s.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ot){ot.appendChild(Q),d.add(R),ot.onpaint=se=>{let Ve=se.changedElements;for(let Nn of d)Ve.includes(Nn.image)&&(Nn.needsUpdate=!0)},ot.requestPaint();return}let ie;try{ie=ot.getElementImageDefaultSize(Q)}catch(se){if(se.name!=="InvalidStateError")throw se;ot.requestPaint();return}let Bt=Math.ceil(ie.width),wt=Math.ceil(ie.height);if(Bt===0||wt===0)return;(Mt||D.__width!==Bt||D.__height!==wt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Bt,wt,0,s.RGBA,s.UNSIGNED_BYTE,null),D.__width=Bt,D.__height=wt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Q,{width:Bt,height:wt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ct&&Mt){let ot=Kt(rt[0]);e.texStorage2D(s.TEXTURE_2D,Zt,z,ot.width,ot.height)}for(let ot=0,ie=rt.length;ot<ie;ot++)J=rt[ot],ct?bt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,gt,It,J):e.texImage2D(s.TEXTURE_2D,ot,z,gt,It,J);R.generateMipmaps=!1}else if(ct){if(Mt){let ot=Kt(Q);e.texStorage2D(s.TEXTURE_2D,Zt,z,ot.width,ot.height)}bt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,It,Q)}else e.texImage2D(s.TEXTURE_2D,0,z,gt,It,Q);w(R)&&R.mipmapsAutoUpdate===!0&&b(st),xt.__version=ft.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Rt(D,R,W){if(R.image.length!==6)return;let st=de(D,R),tt=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+W);let ft=n.get(tt);if(tt.version!==ft.__version||st===!0){e.activeTexture(s.TEXTURE0+W);let xt=me.getPrimaries(me.workingColorSpace),K=R.colorSpace===Xn?null:me.getPrimaries(R.colorSpace),Q=R.colorSpace===Xn||xt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let gt=R.isCompressedTexture||R.image[0].isCompressedTexture,It=R.image[0]&&R.image[0].isDataTexture,z=[];for(let wt=0;wt<6;wt++)!gt&&!It?z[wt]=E(R.image[wt],!0,i.maxCubemapSize):z[wt]=It?R.image[wt].image:R.image[wt],z[wt]=Xt(R,z[wt]);let J=z[0],rt=r.convert(R.format,R.colorSpace),ct=r.convert(R.type),Mt=M(R.internalFormat,rt,ct,R.normalized,R.colorSpace),bt=R.isVideoTexture!==!0,Zt=ft.__version===void 0||st===!0,ot=tt.dataReady,ie=_(R,J);ne(s.TEXTURE_CUBE_MAP,R);let Bt;if(R.isDepthTexture){if(Mt=x(R.format===ii,R.type),Zt)if(bt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Mt,J.width,J.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,J.width,J.height,0,rt,ct,null)}else if(gt){bt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,Mt,J.width,J.height);for(let wt=0;wt<6;wt++){Bt=z[wt].mipmaps;for(let se=0;se<Bt.length;se++){let Ve=Bt[se];R.format!==_n?rt!==null?bt?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se,0,0,Ve.width,Ve.height,rt,Ve.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se,Mt,Ve.width,Ve.height,0,Ve.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se,0,0,Ve.width,Ve.height,rt,ct,Ve.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se,Mt,Ve.width,Ve.height,0,rt,ct,Ve.data)}}}else{if(Bt=R.mipmaps,bt&&Zt){Bt.length>0&&ie++;let wt=Kt(z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,Mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(It){bt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,z[wt].width,z[wt].height,rt,ct,z[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,z[wt].width,z[wt].height,0,rt,ct,z[wt].data);for(let se=0;se<Bt.length;se++){let Nn=Bt[se].image[wt].image;bt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se+1,0,0,Nn.width,Nn.height,rt,ct,Nn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se+1,Mt,Nn.width,Nn.height,0,rt,ct,Nn.data)}}else{bt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,rt,ct,z[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,rt,ct,z[wt]);for(let se=0;se<Bt.length;se++){let Ve=Bt[se];bt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se+1,0,0,rt,ct,Ve.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se+1,Mt,rt,ct,Ve.image[wt])}}}w(R)&&R.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ft.__version=tt.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function yt(D,R,W,st,tt,ft){let xt=r.convert(W.format,W.colorSpace),K=r.convert(W.type),Q=M(W.internalFormat,xt,K,W.normalized,W.colorSpace),gt=n.get(R),It=n.get(W);if(It.__renderTarget=R,!gt.__hasExternalTextures){let z=Math.max(1,R.width>>ft),J=Math.max(1,R.height>>ft);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,ft,Q,z,J,R.depth,0,xt,K,null):e.texImage2D(tt,ft,Q,z,J,0,xt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),dt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,tt,It.__webglTexture,0,Ae(R)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,tt,It.__webglTexture,ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(D,R,W){if(s.bindRenderbuffer(s.RENDERBUFFER,D),R.depthBuffer){let st=R.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ft=x(R.stencilBuffer,tt),xt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;dt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae(R),ft,R.width,R.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae(R),ft,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ft,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,D)}else{let st=R.textures;for(let tt=0;tt<st.length;tt++){let ft=st[tt],xt=r.convert(ft.format,ft.colorSpace),K=r.convert(ft.type),Q=M(ft.internalFormat,xt,K,ft.normalized,ft.colorSpace);dt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae(R),Q,R.width,R.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae(R),Q,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Q,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function zt(D,R,W){let st=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(R.depthTexture);tt.__renderTarget=R;let ft=st?R.depthTexture.image[0]:R.depthTexture.image;(!tt.__webglTexture||ft.width!==R.width||ft.height!==R.height)&&(ft.width=R.width,ft.height=R.height,R.depthTexture.needsUpdate=!0),st?ut(R.depthTexture,0):lt(R.depthTexture,0);let xt=tt.__webglTexture,K=Ae(R),Q=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,gt=R.depthTexture.format===ii?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===Qn)dt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,Q,xt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,gt,Q,xt,0);else if(R.depthTexture.format===ii)dt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,Q,xt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,gt,Q,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(D){let R=n.get(D),W=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let st=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),st){let tt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),R.__depthDisposeCallback=tt}R.__boundDepthTexture=st}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)zt(R.__webglFramebuffer[st],D,st);else D.texture.mipmaps.length>0?zt(R.__webglFramebuffer[0],D,0):zt(R.__webglFramebuffer,D,0);else if(W){R.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[st]),R.__webglDepthbuffer[st]===void 0)R.__webglDepthbuffer[st]=s.createRenderbuffer(),ee(R.__webglDepthbuffer[st],D,!1);else{let tt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=R.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ft)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),ee(R.__webglDepthbuffer,D,!1);else{let tt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(D,R,W){let st=n.get(D);R!==void 0&&yt(st.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&le(D)}function Se(D){let R=D.texture,W=n.get(D),st=n.get(R);D.addEventListener("dispose",I),T(D);let tt=D.textures,ft=D.isWebGLCubeRenderTarget===!0,xt=tt.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=R.version,o.memory.textures++),ft){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(R.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let Q=0;Q<R.mipmaps.length;Q++)W.__webglFramebuffer[K][Q]=s.createFramebuffer()}else W.__webglFramebuffer[K]=s.createFramebuffer()}else{if(R.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<R.mipmaps.length;K++)W.__webglFramebuffer[K]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(xt)for(let K=0,Q=tt.length;K<Q;K++){let gt=n.get(tt[K]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&dt(D)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let Q=tt[K];W.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let gt=r.convert(Q.format,Q.colorSpace),It=r.convert(Q.type),z=M(Q.internalFormat,gt,It,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),J=Ae(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,z,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,W.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),ee(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ft){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),ne(s.TEXTURE_CUBE_MAP,R);for(let K=0;K<6;K++)if(R.mipmaps.length>0)for(let Q=0;Q<R.mipmaps.length;Q++)yt(W.__webglFramebuffer[K][Q],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else yt(W.__webglFramebuffer[K],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(R)?b(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let K=0,Q=tt.length;K<Q;K++){let gt=tt[K],It=n.get(gt),z=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(z,It.__webglTexture),ne(z,gt),yt(W.__webglFramebuffer,D,gt,s.COLOR_ATTACHMENT0+K,z,0),w(gt)&&b(z)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,st.__webglTexture),ne(K,R),R.mipmaps.length>0)for(let Q=0;Q<R.mipmaps.length;Q++)yt(W.__webglFramebuffer[Q],D,R,s.COLOR_ATTACHMENT0,K,Q);else yt(W.__webglFramebuffer,D,R,s.COLOR_ATTACHMENT0,K,0);w(R)?b(K):R.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&le(D)}function k(D){let R=D.textures;for(let W=0,st=R.length;W<st;W++){let tt=R[W];if(w(tt)&&tt.mipmapsAutoUpdate===!0){let ft=y(D),xt=n.get(tt).__webglTexture;e.bindTexture(ft,xt),b(ft),e.unbindTexture()}}}let Ge=[];function ce(D){if(D.samples>0){if(dt(D)===!1){let R=D.textures,W=D.width,st=D.height,tt=s.COLOR_BUFFER_BIT,ft=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(D),K=R.length>1;if(K)for(let gt=0;gt<R.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<R.length;gt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let It=n.get(R[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,It,0)}s.blitFramebuffer(0,0,W,st,0,0,W,st,tt,s.NEAREST),l===!0&&(Ge.length=0,Ge.push(s.COLOR_ATTACHMENT0+gt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ge.push(ft),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let gt=0;gt<R.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let It=n.get(R[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,It,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let R=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Ae(D){return Math.min(i.maxSamples,D.samples)}function dt(D){let R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Be(D){let R=o.render.frame;u.get(D)!==R&&(u.set(D,R),D.update())}function Xt(D,R){let W=D.colorSpace,st=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==br&&W!==Xn&&(me.getTransfer(W)===we?(st!==_n||tt!==Sn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",W)),R}function Kt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=q,this.getTextureUnits=it,this.setTextureUnits=at,this.setTexture2D=lt,this.setTexture2DArray=Et,this.setTexture3D=Ft,this.setTextureCube=ut,this.rebindTextures=fe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=dt,this.dispose=N}function vv(s,t){function e(n,i=Xn){let r,o=me.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===Va)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return s.BYTE;if(n===Vc)return s.SHORT;if(n===Js)return s.UNSIGNED_SHORT;if(n===Ga)return s.INT;if(n===Wn)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===ke)return s.HALF_FLOAT;if(n===qc)return s.ALPHA;if(n===Yc)return s.RGB;if(n===_n)return s.RGBA;if(n===Qn)return s.DEPTH_COMPONENT;if(n===ii)return s.DEPTH_STENCIL;if(n===Xa)return s.RED;if(n===qa)return s.RED_INTEGER;if(n===Gi)return s.RG;if(n===Ya)return s.RG_INTEGER;if(n===Za)return s.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ja||n===Ka||n===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===tl||n===el||n===nl||n===il||n===oo||n===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ja||n===tl)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nl)return r.COMPRESSED_R11_EAC;if(n===il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===yl||n===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===bl||n===ao||n===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:_v,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends jn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new yh,g={},E=e.getContextAttributes(),w=null,b=null,y=[],M=[],x=new nt,_=null,T=null,S=new nn;S.viewport=new Te;let A=new nn;A.viewport=new Te;let I=[S,A],C=new Ua,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=y[Z];return lt===void 0&&(lt=new Bs,y[Z]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=y[Z];return lt===void 0&&(lt=new Bs,y[Z]=lt),lt.getGripSpace()},this.getHand=function(Z){let lt=y[Z];return lt===void 0&&(lt=new Bs,y[Z]=lt),lt.getHandSpace()};function B(Z){let lt=M.indexOf(Z.inputSource);if(lt===-1)return;let Et=y[lt];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,c||o),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",V);for(let Z=0;Z<y.length;Z++){let lt=M[Z];lt!==null&&(M[Z]=null,y[Z].disconnect(lt))}L=null,N=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(w),f=null,h=null,d=null,i=null,b=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(x.width,x.height,!1),T!==null){let Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",U),i.addEventListener("inputsourceschange",V),E.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ft=null,ut=null;E.depth&&(ut=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=E.stencil?ii:Qn,Ft=E.stencil?as:Wn);let Nt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Nt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new He(h.textureWidth,h.textureHeight,{format:_n,type:Sn,depthTexture:new vi(h.textureWidth,h.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Et={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new He(f.framebufferWidth,f.framebufferHeight,{format:_n,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Pt.setContext(i),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Z){for(let lt=0;lt<Z.removed.length;lt++){let Et=Z.removed[lt],Ft=M.indexOf(Et);Ft>=0&&(M[Ft]=null,y[Ft].disconnect(Et))}for(let lt=0;lt<Z.added.length;lt++){let Et=Z.added[lt],Ft=M.indexOf(Et);if(Ft===-1){for(let Nt=0;Nt<y.length;Nt++)if(Nt>=M.length){M.push(Et),Ft=Nt;break}else if(M[Nt]===null){M[Nt]=Et,Ft=Nt;break}if(Ft===-1)break}let ut=y[Ft];ut&&ut.connect(Et)}}function G(Z,lt){lt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let lt=Z.near,Et=Z.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),C.near=A.near=S.near=lt,C.far=A.far=S.far=Et,(L!==C.near||N!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,N=C.far),C.layers.mask=Z.layers.mask|6,S.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let Ft=Z.parent,ut=C.cameras;G(C,Ft);for(let Nt=0;Nt<ut.length;Nt++)G(ut[Nt],Ft);C.projectionMatrix.copy(S.projectionMatrix),C.projectionMatrixInverse.copy(S.projectionMatrixInverse),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,C,Ft)};function q(Z,lt,Et){Et===null?Z.matrix.copy(lt.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Fs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Z){return g[Z]};let it=null;function at(Z,lt){if(u=lt.getViewerPose(c||o),p=lt,u!==null){let Et=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Ft=!1;Et.length!==C.cameras.length&&(C.cameras.length=0,Ft=!0);for(let Ht=0;Ht<Et.length;Ht++){let ne=Et[Ht],de=null;if(f!==null)de=f.getViewport(ne);else{let mt=d.getViewSubImage(h,ne);de=mt.viewport,Ht===0&&(t.setRenderTargetTextures(b,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(b))}let et=I[Ht];et===void 0&&(et=new nn,et.layers.enable(Ht),et.viewport=new Te,I[Ht]=et),et.matrix.fromArray(ne.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ne.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(de.x,de.y,de.width,de.height),Ht===0&&(C.matrix.copy(et.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ft===!0&&C.cameras.push(et)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Ht=d.getDepthInformation(Et[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,i.renderState)}if(ut&&ut.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Ht=0;Ht<Et.length;Ht++){let ne=Et[Ht].camera;if(ne){let de=g[ne];de||(de=new Fr,g[ne]=de);let et=d.getCameraImage(ne);de.sourceTexture=et}}}}for(let Et=0;Et<y.length;Et++){let Ft=M[Et],ut=y[Et];Ft!==null&&ut!==void 0&&ut.update(Ft,lt,c||o)}it&&it(Z,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let Pt=new zd;Pt.setAnimationLoop(at),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}},Mv=new Jt,$d=new Qt;$d.set(-1,0,0,0,1,0,0,0,1);function Sv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,nh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,E,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,E,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===an&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===an&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let E=t.get(g),w=E.envMap,b=E.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($d),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,E,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*E,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,E){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let E=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function bv(s,t,e,n){let i={},r={};function o(E,w){let b=w.program;n.uniformBlockBinding(E,b,i[E.id])}function a(E,w){let b=i[E.id];b===void 0&&(p(E),b=l(E),i[E.id]=b,E.addEventListener("dispose",m));let y=w.program;n.updateUBOMapping(E,y);let M=t.render.frame;r[E.id]!==M&&(c(E),r[E.id]=M)}function l(E){let w=s.createBuffer(),b=E.__size,y=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,b,y),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(E){let w=i[E.id],b=E.uniforms,y=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let M=0,x=b.length;M<x;M++){let _=b[M];if(Array.isArray(_))for(let T=0,S=_.length;T<S;T++)u(_[T],M,T,y);else u(_,M,0,y)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(E,w,b,y){if(h(E,w,b,y)===!0){let M=E.__offset,x=E.value;if(Array.isArray(x)){let _=0;for(let T=0;T<x.length;T++){let S=x[T],A=v(S,!0);d(S,E.__data,_),_+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,E.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,E.__data)}}function d(E,w,b){typeof E=="number"||typeof E=="boolean"?w[b]=E:E.isMatrix3?(w[b]=E.elements[0],w[b+1]=E.elements[1],w[b+2]=E.elements[2],w[b+3]=0,w[b+4]=E.elements[3],w[b+5]=E.elements[4],w[b+6]=E.elements[5],w[b+7]=0,w[b+8]=E.elements[6],w[b+9]=E.elements[7],w[b+10]=E.elements[8],w[b+11]=0):ArrayBuffer.isView(E)?w.set(E.subarray(0,w.length-b),b):E.toArray(w,b)}function h(E,w,b,y){let M=E.value,x=w+"_"+b;if(Array.isArray(M)){y[x]===void 0&&(y[x]=[]);let _=y[x],T=!1;for(let S=0;S<M.length;S++)f(M[S],_,S)===!0&&(T=!0);return T}return f(M,y,x)}function f(E,w,b){if(w[b]===void 0)return typeof E=="number"||typeof E=="boolean"?w[b]=E:ArrayBuffer.isView(E)?w[b]=E.slice():w[b]=E.clone(),!0;{let y=w[b];if(typeof E=="number"||typeof E=="boolean"){if(y!==E)return w[b]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(y.equals(E)===!1)return y.copy(E),!0}}return!1}function p(E){let w=E.uniforms,b=0,y=16;for(let x=0,_=w.length;x<_;x++){let T=Array.isArray(w[x])?w[x]:[w[x]];for(let S=0,A=T.length;S<A;S++){let I=T[S],C=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(w[x])||Array.isArray(I.value),N=b;for(let U=0,V=C.length;U<V;U++){let G=C[U],q=v(G,L),it=b%y,at=it%q.boundary,Pt=it+at;b+=at,Pt!==0&&y-Pt<q.storage&&(b+=y-Pt),U===0&&(N=b),b+=q.storage}let B=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new B((b-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}let M=b%y;return M>0&&(b+=y-M),E.__size=b,E.__cache={},this}function v(E,w){let b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=16,b.storage=48):E.isMatrix4?(b.boundary=16,b.storage=64):E.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(b.boundary=16,b.storage=E.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",E),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(E){let w=E.target;w.removeEventListener("dispose",m),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function g(){for(let E in i)s.deleteBuffer(i[E]);i={},r={}}return{bind:o,update:a,dispose:g}}var wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function Ev(){return si===null&&(si=new xi(wv,16,16,Gi,ke),si.name="DFG_LUT",si.minFilter=Je,si.magFilter=Je,si.wrapS=Jn,si.wrapT=Jn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var js=class{constructor(t={}){let{canvas:e=rd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Sn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=f,m=new Set([Za,Ya,qa]),g=new Set([Sn,Wn,Js,as,Va,Wa]),E=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,M=null,x=[],_=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1,I=null,C=null,L=null,N=null;this._outputColorSpace=ze;let B=0,U=0,V=null,G=-1,q=null,it=new Te,at=new Te,Pt=null,Z=new j(0),lt=0,Et=e.width,Ft=e.height,ut=1,Nt=null,Me=null,Ht=new Te(0,0,Et,Ft),ne=new Te(0,0,Et,Ft),de=!1,et=new Li,mt=new fa,ht=!1,Rt=!1,yt=new Jt,ee=new F,zt=new Te,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function Se(){return V===null?ut:1}let k=n;function Ge(P,H){return e.getContext(P,H)}let ce,Ae,dt,Be,Xt,Kt,D,R,W,st,tt,ft,xt,K,Q,gt,It,z,J,rt,ct,Mt,bt;try{let P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),k===null){let H="webgl2";if(k=Ge(H,P),k===null)throw Ge(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(P){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Yt("WebGLRenderer: "+P.message),P}function Zt(){ce=new Ug(k),ce.init(),ct=new vv(k,ce),Ae=new Eg(k,ce,t,ct),dt=new gv(k,ce),Ae.reversedDepthBuffer&&h&&dt.buffers.depth.setReversed(!0),C=k.createFramebuffer(),L=k.createFramebuffer(),N=k.createFramebuffer(),Be=new zg(k),Xt=new nv,Kt=new xv(k,ce,dt,Xt,Ae,ct,Be),D=new Fg(S),R=new Op(k),Mt=new bg(k,R),W=new Bg(k,R,Be,Mt),st=new kg(k,W,R,Mt,Be),z=new Hg(k,Ae,Kt),Q=new Tg(Xt),tt=new ev(S,D,ce,Ae,Mt,Q),ft=new Sv(S,Xt),xt=new sv,K=new hv(ce),It=new Sg(S,D,dt,st,p,l),gt=new mv(S,st,Ae),bt=new bv(k,Be,Ae,dt),J=new wg(k,ce,Be),rt=new Og(k,ce,Be),Be.programs=tt.programs,S.capabilities=Ae,S.extensions=ce,S.properties=Xt,S.renderLists=xt,S.shadowMap=gt,S.state=dt,S.info=Be}v!==Sn&&(T=new Vg(v,e.width,e.height,a,i,r));let ot=new Mh(S,k);this.xr=ot,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let P=ce.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ce.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(P){P===void 0||P===ut||(ut=P,this.setSize(Et,Ft,!1))},this.getSize=function(P){return P.set(Et,Ft)},this.setSize=function(P,H,$=!0){if(ot.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=P,Ft=H,e.width=Math.floor(P*ut),e.height=Math.floor(H*ut),$===!0&&(e.style.width=P+"px",e.style.height=H+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(Et*ut,Ft*ut).floor()},this.setDrawingBufferSize=function(P,H,$){Et=P,Ft=H,ut=$,e.width=Math.floor(P*$),e.height=Math.floor(H*$),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,P,H)},this.setEffects=function(P){if(v===Sn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let H=0;H<P.length;H++)if(P[H].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(it)},this.getViewport=function(P){return P.copy(Ht)},this.setViewport=function(P,H,$,X){P.isVector4?Ht.set(P.x,P.y,P.z,P.w):Ht.set(P,H,$,X),dt.viewport(it.copy(Ht).multiplyScalar(Se()).round())},this.getScissor=function(P){return P.copy(ne)},this.setScissor=function(P,H,$,X){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,H,$,X),dt.scissor(at.copy(ne).multiplyScalar(Se()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(P){dt.setScissorTest(de=P)},this.setOpaqueSort=function(P){Nt=P},this.setTransparentSort=function(P){Me=P},this.getClearColor=function(P){return P.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,$=!0){let X=0;if(P){let Y=!1;if(V!==null){let vt=V.texture.format;Y=m.has(vt)}if(Y){let vt=V.texture.type,Lt=g.has(vt),_t=It.getClearColor(),At=It.getClearAlpha(),kt=_t.r,$t=_t.g,pe=_t.b;Lt?(E[0]=kt,E[1]=$t,E[2]=pe,E[3]=At,k.clearBufferuiv(k.COLOR,0,E)):(w[0]=kt,w[1]=$t,w[2]=pe,w[3]=At,k.clearBufferiv(k.COLOR,0,w))}else X|=k.COLOR_BUFFER_BIT}H&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),T!==null&&T.dispose(),It.dispose(),xt.dispose(),K.dispose(),Kt.dispose(),Xt.dispose(),D.dispose(),st.dispose(),W.dispose(),Mt.dispose(),bt.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Ph),ot.removeEventListener("sessionend",Ih),Wi.stop()};function ie(P){P.preventDefault(),Qc("WebGLRenderer: Context Lost."),A=!0}function Bt(){Qc("WebGLRenderer: Context Restored."),A=!1;let P=Be.autoReset,H=gt.enabled,$=gt.autoUpdate,X=gt.needsUpdate,Y=gt.type;Zt(),Be.autoReset=P,gt.enabled=H,gt.autoUpdate=$,gt.needsUpdate=X,gt.type=Y}function wt(P){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function se(P){let H=P.target;H.removeEventListener("dispose",se),Ve(H)}function Ve(P){Nn(P),Xt.remove(P)}function Nn(P){let H=Xt.get(P).programs;H!==void 0&&(H.forEach(function($){tt.releaseProgram($)}),(P.isShaderMaterial||P.isNodeMaterial)&&tt.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,$,X,Y,vt){H===null&&(H=le);let Lt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,_t=of(P,H,$,X,Y);dt.setMaterial(X,Lt);let At=$.index,kt=1;if(X.wireframe===!0){if(At=W.getWireframeAttribute($),At===void 0)return;kt=2}let $t=$.drawRange,pe=$.attributes.position,Ut=$t.start*kt,he=($t.start+$t.count)*kt;vt!==null&&(Ut=Math.max(Ut,vt.start*kt),he=Math.min(he,(vt.start+vt.count)*kt)),At!==null?(Ut=Math.max(Ut,0),he=Math.min(he,At.count)):pe!=null&&(Ut=Math.max(Ut,0),he=Math.min(he,pe.count));let Oe=he-Ut;if(Oe<0||Oe===1/0)return;Mt.setup(Y,X,_t,$,At);let Ce,Re=J;if(At!==null&&(Ce=R.get(At),Re=rt,Re.setIndex(Ce)),Y.isMesh)X.wireframe===!0?(dt.setLineWidth(X.wireframeLinewidth*Se()),Re.setMode(k.LINES)):Re.setMode(k.TRIANGLES);else if(Y.isLine){let cn=X.linewidth;cn===void 0&&(cn=1),dt.setLineWidth(cn*Se()),Y.isLineSegments?Re.setMode(k.LINES):Y.isLineLoop?Re.setMode(k.LINE_LOOP):Re.setMode(k.LINE_STRIP)}else Y.isPoints?Re.setMode(k.POINTS):Y.isSprite&&Re.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let cn=Y._multiDrawStarts,Dt=Y._multiDrawCounts,vn=Y._multiDrawCount,be=At?R.get(At).bytesPerElement:1,Xi=Xt.get(X).currentProgram.getUniforms();for(let hn=0;hn<vn;hn++)Xi.setValue(k,"_gl_DrawID",hn),Re.render(cn[hn]/be,Dt[hn])}else if(Y.isInstancedMesh)Re.renderInstances(Ut,Oe,Y.count);else if($.isInstancedBufferGeometry){let cn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Dt=Math.min($.instanceCount,cn);Re.renderInstances(Ut,Oe,Dt)}else Re.render(Ut,Oe)};function Ch(P,H,$,X){I!==null&&P.isNodeMaterial&&I.setObject(X,P),ht===!0&&Q.setState(P,$,!1),P.transparent===!0&&P.side===Ee&&P.forceSinglePass===!1?(P.side=an,P.needsUpdate=!0,cr(P,H,X),P.side=zi,P.needsUpdate=!0,cr(P,H,X),P.side=Ee):cr(P,H,X)}this.compile=function(P,H,$=null){$===null&&($=P),I!==null&&I.renderStart(P,H,$),M=K.get($),M.init(H),_.push(M),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),P!==$&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),Rt=this.localClippingEnabled,ht=Q.init(this.clippingPlanes,Rt),ht===!0&&Q.setGlobalState(this.clippingPlanes,H),I!==null&&gt.render(M.state.shadowsArray,$,H);let X=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let vt=Y.material;if(vt)if(Array.isArray(vt))for(let Lt=0;Lt<vt.length;Lt++){let _t=vt[Lt];Ch(_t,$,H,Y),X.add(_t)}else Ch(vt,$,H,Y),X.add(vt)}),M=_.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(P,H,$=null){let X=this.compile(P,H,$);return new Promise(Y=>{function vt(){if(X.forEach(function(Lt){let At=Xt.get(Lt).currentProgram;(At===void 0||At.isReady())&&X.delete(Lt)}),X.size===0){Y(P);return}setTimeout(vt,10)}ce.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Vl=null;function sf(P){Vl&&Vl(P)}function Ph(){Wi.stop()}function Ih(){Wi.start()}let Wi=new zd;Wi.setAnimationLoop(sf),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(P){Vl=P,ot.setAnimationLoop(P),P===null?Wi.stop():Wi.start()},ot.addEventListener("sessionstart",Ph),ot.addEventListener("sessionend",Ih),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(P,H);let $=ot.enabled===!0&&ot.isPresenting===!0,X=T!==null&&(V===null||$)&&T.begin(S,V);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(H),H=ot.getCamera()),P.isScene===!0&&P.onBeforeRender(S,P,H,V),M=K.get(P,_.length),M.init(H),M.state.textureUnits=Kt.getTextureUnits(),_.push(M),yt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?mt.setFromArrayCamera(H):et.setFromProjectionMatrix(yt,Dn,H.reversedDepth),Rt=this.localClippingEnabled,ht=Q.init(this.clippingPlanes,Rt),y=xt.get(P,x.length),y.init(),x.push(y),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Lt=S.xr.getDepthSensingMesh();Lt!==null&&Wl(Lt,H,-1/0,S.sortObjects)}Wl(P,H,0,S.sortObjects),y.finish(),I!==null&&I.updateLights(M.state.lightsArray),S.sortObjects===!0&&y.sort(Nt,Me),fe=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,fe&&It.addToRenderList(y,P),this.info.autoReset===!0&&this.info.reset(),ht===!0&&Q.beginShadows();let Y=M.state.shadowsArray;if(gt.render(Y,P,H),ht===!0&&Q.endShadows(),(X&&T.hasRenderPass())===!1){let Lt=y.opaque,_t=y.transmissive;if(M.setupLights(),H.isArrayCamera){let At=H.cameras;if(_t.length>0)for(let kt=0,$t=At.length;kt<$t;kt++){let pe=At[kt];Dh(Lt,_t,P,pe)}fe&&It.render(P);for(let kt=0,$t=At.length;kt<$t;kt++){let pe=At[kt];Lh(y,P,pe,pe.viewport)}}else _t.length>0&&Dh(Lt,_t,P,H),fe&&It.render(P),Lh(y,P,H)}V!==null&&U===0&&(Kt.updateMultisampleRenderTarget(V),Kt.updateRenderTargetMipmap(V)),X&&T.end(S),P.isScene===!0&&P.onAfterRender(S,P,H),Mt.resetDefaultState(),G=-1,q=null,_.pop(),_.length>0?(M=_[_.length-1],Kt.setTextureUnits(M.state.textureUnits),ht===!0&&Q.setGlobalState(S.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?y=x[x.length-1]:y=null,I!==null&&I.renderEnd()};function Wl(P,H,$,X){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)M.pushLight(P),P.castShadow&&M.pushShadow(P);else if(P.isSprite){let Lt=H.isArrayCamera?mt:et;if(!P.frustumCulled||P.intersectsFrustum(Lt)){X&&zt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(yt);let _t=st.update(P),At=P.material;At.visible&&y.push(P,_t,At,$,zt.z,null,H)}}else if(P.isMesh||P.isLine||P.isPoints){let Lt=H.isArrayCamera?mt:et;if(!P.frustumCulled||P.intersectsFrustum(Lt)){let _t=st.update(P),At=P.material;if(X&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),zt.copy(P.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),zt.copy(_t.boundingSphere.center)),zt.applyMatrix4(P.matrixWorld).applyMatrix4(yt)),Array.isArray(At)){let kt=_t.groups;for(let $t=0,pe=kt.length;$t<pe;$t++){let Ut=kt[$t],he=At[Ut.materialIndex];he&&he.visible&&y.push(P,_t,he,$,zt.z,Ut,H)}}else At.visible&&y.push(P,_t,At,$,zt.z,null,H)}}}let vt=P.children;for(let Lt=0,_t=vt.length;Lt<_t;Lt++)Wl(vt[Lt],H,$,X)}function Lh(P,H,$,X){let{opaque:Y,transmissive:vt,transparent:Lt}=P;M.setupLightsView($),ht===!0&&Q.setGlobalState(S.clippingPlanes,$),X&&dt.viewport(it.copy(X)),Y.length>0&&vo(Y,H,$),vt.length>0&&vo(vt,H,$),Lt.length>0&&vo(Lt,H,$),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Dh(P,H,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Ut=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new He(1,1,{generateMipmaps:!0,type:Ut?ke:Sn,minFilter:Si,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let vt=M.state.transmissionRenderTarget[X.id],Lt=X.viewport||it;vt.setSize(Lt.z*S.transmissionResolutionScale,Lt.w*S.transmissionResolutionScale);let _t=S.getRenderTarget(),At=S.getActiveCubeFace(),kt=S.getActiveMipmapLevel();S.setRenderTarget(vt),S.getClearColor(Z),lt=S.getClearAlpha(),lt<1&&S.setClearColor(16777215,.5),S.clear(),fe&&It.render($);let $t=S.toneMapping;S.toneMapping=Mn;let pe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),ht===!0&&Q.setGlobalState(S.clippingPlanes,X),vo(P,$,X),Kt.updateMultisampleRenderTarget(vt),Kt.updateRenderTargetMipmap(vt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let he=0,Oe=H.length;he<Oe;he++){let Ce=H[he],{object:Re,geometry:cn,material:Dt,group:vn}=Ce;if(Dt.side===Ee&&Re.layers.test(X.layers)){let be=Dt.side;Dt.side=an,Dt.needsUpdate=!0,Nh(Re,$,X,cn,Dt,vn),Dt.side=be,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Kt.updateMultisampleRenderTarget(vt),Kt.updateRenderTargetMipmap(vt))}S.setRenderTarget(_t,At,kt),S.setClearColor(Z,lt),pe!==void 0&&(X.viewport=pe),S.toneMapping=$t}function vo(P,H,$){let X=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,vt=P.length;Y<vt;Y++){let Lt=P[Y],{object:_t,geometry:At,group:kt}=Lt,$t=Lt.material;$t.allowOverride===!0&&X!==null&&($t=X),_t.layers.test($.layers)&&Nh(_t,H,$,At,$t,kt)}}function Nh(P,H,$,X,Y,vt){I!==null&&Y.isNodeMaterial&&I.setObject(P,Y),P.onBeforeRender(S,H,$,X,Y,vt),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(S,H,$,X,P,vt),Y.transparent===!0&&Y.side===Ee&&Y.forceSinglePass===!1?(Y.side=an,Y.needsUpdate=!0,S.renderBufferDirect($,H,X,Y,P,vt),Y.side=zi,Y.needsUpdate=!0,S.renderBufferDirect($,H,X,Y,P,vt),Y.side=Ee):S.renderBufferDirect($,H,X,Y,P,vt),P.onAfterRender(S,H,$,X,Y,vt)}function Fh(P){let H=0;for(let $ of P)$.texture!==null&&H++;return H}function cr(P,H,$){H.isScene!==!0&&(H=le);let X=Xt.get(P),Y=M.state.lights,vt=M.state.shadowsArray,Lt=Y.state.version,_t=tt.getParameters(P,Y.state,vt,H,$,M.state.lightProbeGridArray),At=tt.getProgramCacheKey(_t),kt=X.programs;X.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;let $t=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;X.envMap=D.get(P.envMap||X.environment,$t),X.envMapRotation=X.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,kt===void 0&&(P.addEventListener("dispose",se),kt=new Map,X.programs=kt,X.programVariants=new Map);let pe=kt.get(At);if(pe!==void 0){if(X.currentProgram===pe&&X.lightsStateVersion===Lt)return Bh(P,_t),pe}else _t.uniforms=tt.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,$,_t),P.onBeforeCompile(_t,S),pe=tt.acquireProgram(_t,At),kt.set(At,pe),X.uniforms=_t.uniforms;let Ut=X.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ut.clippingPlanes=Q.uniform),Bh(P,_t),X.needsLights=lf(P),X.lightsStateVersion=Lt,X.needsLights&&(Ut.ambientLightColor.value=Y.state.ambient,Ut.sunLights.value=Y.state.sun,Ut.sunLightShadows.value=Y.state.sunShadow,Ut.directionalLights.value=Y.state.directional,Ut.directionalLightShadows.value=Y.state.directionalShadow,Ut.spotLights.value=Y.state.spot,Ut.spotLightShadows.value=Y.state.spotShadow,Ut.rectAreaLights.value=Y.state.rectArea,Ut.ltc_1.value=Y.state.rectAreaLTC1,Ut.ltc_2.value=Y.state.rectAreaLTC2,Ut.pointLights.value=Y.state.point,Ut.pointLightShadows.value=Y.state.pointShadow,Ut.hemisphereLights.value=Y.state.hemi,Ut.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ut.sunShadowCascade.value=Y.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Y.state.spotLightMatrix,Ut.spotLightMap.value=Y.state.spotLightMap,Ut.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Fh(M.state.lightProbeGridArray),X.currentProgram=pe,X.uniformsList=null,pe}function rf(P,H,$,X,Y){let vt=Xt.get(P),Lt=vt.currentProgram.id+","+X+","+Y,_t=vt.programVariants.get(Lt);return _t===void 0?(_t=cr(P,H,$),vt.programVariants.set(Lt,_t)):(vt.currentProgram=_t,vt.uniformsList=null,vt.outputColorSpace=X,vt.toneMapping=Y),_t}function Uh(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=Ks.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Bh(P,H){let $=Xt.get(P);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function of(P,H,$,X,Y){H.isScene!==!0&&(H=le),Kt.resetTextureUnits();let vt=H.fog,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,_t=V===null?S.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:me.workingColorSpace,At=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,kt=D.get(X.envMap||Lt,At),$t=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pe=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,Oe=!!$.morphAttributes.color,Ce=Mn;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ce=S.toneMapping);let Re=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,cn=Re!==void 0?Re.length:0,Dt=Xt.get(X),vn=M.state.lights;if(ht===!0&&(Rt===!0||P!==q)){let Pe=P===q&&X.id===G;Q.setState(X,P,Pe)}let be=!1,Xi=!1;X.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==vn.state.version||Y.isBatchedMesh&&Dt.batching===!1||!Y.isBatchedMesh&&Dt.batching===!0||Y.isBatchedMesh&&Dt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Dt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Dt.instancing===!1||!Y.isInstancedMesh&&Dt.instancing===!0||Y.isSkinnedMesh&&Dt.skinning===!1||!Y.isSkinnedMesh&&Dt.skinning===!0||Y.isInstancedMesh&&Dt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Dt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Dt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Dt.instancingMorph===!1&&Y.morphTexture!==null||Dt.envMap!==kt||X.fog===!0&&Dt.fog!==vt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Q.numPlanes||Dt.numIntersection!==Q.numIntersection)||Dt.vertexAlphas!==$t||Dt.vertexTangents!==pe||Dt.morphTargets!==Ut||Dt.morphNormals!==he||Dt.morphColors!==Oe||Dt.morphTargetsCount!==cn||Dt.numLightProbeGrids!==Fh(M.state.lightProbeGridArray)?be=!0:(Dt.outputColorSpace!==_t||Dt.toneMapping!==Ce)&&(Xi=!0):(be=!0,Dt.__version=X.version);let hn=Dt.currentProgram;(be===!0||Xi===!0)&&(hn=Xi===!0?rf(X,H,Y,_t,Ce):cr(X,H,Y),I&&X.isNodeMaterial&&I.onUpdateProgram(X,hn,Dt));let _o=!1,Ti=!1,qi=!1,ve=hn.getUniforms(),en=Dt.uniforms;if(dt.useProgram(hn.program)&&(_o=!0,Ti=!0,qi=!0),X.id!==G&&(G=X.id,Ti=!0),_o||q!==P){dt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ve.setValue(k,"projectionMatrix",P.projectionMatrix),ve.setValue(k,"viewMatrix",P.matrixWorldInverse);let Ze=ve.map.cameraPosition;Ze!==void 0&&Ze.setValue(k,ee.setFromMatrixPosition(P.matrixWorld)),Ae.logarithmicDepthBuffer&&ve.setValue(k,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(k,"isOrthographic",P.isOrthographicCamera===!0),q!==P&&(q=P,Ti=!0,qi=!0)}if(Dt.needsLights&&(vn.state.sunShadowMap.length>0&&ve.setValue(k,"sunShadowMap",vn.state.sunShadowMap,Kt),vn.state.directionalShadowMap.length>0&&ve.setValue(k,"directionalShadowMap",vn.state.directionalShadowMap,Kt),vn.state.spotShadowMap.length>0&&ve.setValue(k,"spotShadowMap",vn.state.spotShadowMap,Kt),vn.state.pointShadowMap.length>0&&ve.setValue(k,"pointShadowMap",vn.state.pointShadowMap,Kt)),Y.isSkinnedMesh){ve.setOptional(k,Y,"bindMatrix"),ve.setOptional(k,Y,"bindMatrixInverse");let Pe=Y.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ve.setValue(k,"boneTexture",Pe.boneTexture,Kt))}Y.isBatchedMesh&&(ve.setOptional(k,Y,"batchingTexture"),ve.setValue(k,"batchingTexture",Y._matricesTexture,Kt),ve.setOptional(k,Y,"batchingIdTexture"),ve.setValue(k,"batchingIdTexture",Y._indirectTexture,Kt),ve.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ve.setValue(k,"batchingColorTexture",Y._colorsTexture,Kt));let Fn=$.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&z.update(Y,$,hn),(Ti||Dt.receiveShadow!==Y.receiveShadow)&&(Dt.receiveShadow=Y.receiveShadow,ve.setValue(k,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null&&(en.envMapIntensity.value=H.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Ev()),Ti){if(ve.setValue(k,"toneMappingExposure",S.toneMappingExposure),Dt.needsLights&&af(en,qi),vt&&X.fog===!0&&ft.refreshFogUniforms(en,vt),ft.refreshMaterialUniforms(en,X,ut,Ft,M.state.transmissionRenderTarget[P.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Pe=b,Ze=0;for(let Yn of M.state.lightProbeGridArray)Yn.texture!==null&&(Pe.textures[Ze]=Yn.texture,Pe.min[Ze]=Yn.boundingBox.min,Pe.max[Ze]=Yn.boundingBox.max,Pe.resolution[Ze]=Yn.resolution,Pe.intensity[Ze]=Yn.intensity,Ze++);for(let Yn in Pe)Pe[Yn].length=Ze;en.probesSH.value=Pe.textures,en.probesMin.value=Pe.min,en.probesMax.value=Pe.max,en.probesResolution.value=Pe.resolution,en.probesIntensity.value=Pe.intensity}Ks.upload(k,Uh(Dt),en,Kt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ks.upload(k,Uh(Dt),en,Kt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(k,"center",Y.center),ve.setValue(k,"modelViewMatrix",Y.modelViewMatrix),ve.setValue(k,"normalMatrix",Y.normalMatrix),ve.setValue(k,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Pe=X.uniformsGroups;for(let Ze=0,Yn=Pe.length;Ze<Yn;Ze++){let zh=Pe[Ze];bt.update(zh,hn),bt.bind(zh,hn)}}return hn}function af(P,H){P.ambientLightColor.needsUpdate=H,P.sunLights.needsUpdate=H,P.sunLightShadows.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function lf(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(P,H,$){let X=Xt.get(P);X.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Xt.get(P.texture).__webglTexture=H,Xt.get(P.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let $=Xt.get(P);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,$=0){V=P,B=H,U=$;let X=null,Y=!1,vt=!1;if(P){let _t=Xt.get(P);if(_t.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(k.FRAMEBUFFER,_t.__webglFramebuffer),it.copy(P.viewport),at.copy(P.scissor),Pt=P.scissorTest,dt.viewport(it),dt.scissor(at),dt.setScissorTest(Pt),G=-1;return}else if(_t.__webglFramebuffer===void 0)Kt.setupRenderTarget(P);else if(_t.__hasExternalTextures)Kt.rebindTextures(P,Xt.get(P.texture).__webglTexture,Xt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let $t=P.depthTexture;if(_t.__boundDepthTexture!==$t){if($t!==null&&Xt.has($t)&&(P.width!==$t.image.width||P.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(P)}}let At=P.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(vt=!0);let kt=Xt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(kt[H])?X=kt[H][$]:X=kt[H],Y=!0):P.samples>0&&Kt.useMultisampledRTT(P)===!1?X=Xt.get(P).__webglMultisampledFramebuffer:Array.isArray(kt)?X=kt[$]:X=kt,it.copy(P.viewport),at.copy(P.scissor),Pt=P.scissorTest}else it.copy(Ht).multiplyScalar(ut).round(),at.copy(ne).multiplyScalar(ut).round(),Pt=de;if($!==0&&(X=C),dt.bindFramebuffer(k.FRAMEBUFFER,X)&&dt.drawBuffers(P,X),dt.viewport(it),dt.scissor(at),dt.setScissorTest(Pt),Y){let _t=Xt.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,_t.__webglTexture,$)}else if(vt){let _t=H;for(let At=0;At<P.textures.length;At++){let kt=Xt.get(P.textures[At]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+At,kt.__webglTexture,$,_t)}}else if(P!==null&&$!==0){let _t=Xt.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_t.__webglTexture,$)}G=-1};function Oh(P){let H=Xt.get(P);return(H.__readFormat!==P.format||H.__readType!==P.type)&&(H.__readFormat=P.format,H.__readType=P.type,H.__formatReadable=Ae.textureFormatReadable(P.format),H.__typeReadable=Ae.textureTypeReadable(P.type)),H}this.readRenderTargetPixels=function(P,H,$,X,Y,vt,Lt,_t=0){if(!(P&&P.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Xt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At){let kt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,At);try{let $t=P.textures[_t],pe=$t.format,Ut=$t.type;P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_t);let he=Oh($t);if(he.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-X&&$>=0&&$<=P.height-Y&&k.readPixels(H,$,X,Y,ct.convert(pe),ct.convert(Ut),vt)}finally{dt.bindFramebuffer(k.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(P,H,$,X,Y,vt,Lt,_t=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Xt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt]),Array.isArray(At)&&(At=At[0]),At)if(H>=0&&H<=P.width-X&&$>=0&&$<=P.height-Y){let kt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,At);let $t=P.textures[_t],pe=$t.format,Ut=$t.type;P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_t);let he=Oh($t);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Oe),k.bufferData(k.PIXEL_PACK_BUFFER,vt.byteLength,k.STREAM_READ),k.readPixels(H,$,X,Y,ct.convert(pe),ct.convert(Ut),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(k.READ_FRAMEBUFFER,kt);let Ce=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ad(k,Ce,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Oe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,vt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Oe),k.deleteSync(Ce),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,$=0){let X=Math.pow(2,-$),Y=Math.floor(P.image.width*X),vt=Math.floor(P.image.height*X),Lt=H!==null?H.x:0,_t=H!==null?H.y:0;Kt.setTexture2D(P,0),dt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Lt,_t,Y,vt),dt.unbindTexture()},this.copyTextureToTexture=function(P,H,$=null,X=null,Y=0,vt=0){let Lt,_t,At,kt,$t,pe,Ut,he,Oe,Ce=P.isCompressedTexture?P.mipmaps[vt]:P.image;if($!==null)Lt=$.max.x-$.min.x,_t=$.max.y-$.min.y,At=$.isBox3?$.max.z-$.min.z:1,kt=$.min.x,$t=$.min.y,pe=$.isBox3?$.min.z:0;else{let ve=Math.pow(2,-Y);Lt=Math.floor(P.width*ve),_t=Math.floor(P.height*ve),P.isDataArrayTexture?At=Ce.depth:P.isData3DTexture?At=Math.floor(Ce.depth*ve):At=1,kt=0,$t=0,pe=0}X!==null?(Ut=X.x,he=X.y,Oe=X.z):(Ut=0,he=0,Oe=0);let Re=ct.convert(H.format),cn=ct.convert(H.type),Dt;H.isData3DTexture?(Kt.setTexture3D(H,0),Dt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Kt.setTexture2DArray(H,0),Dt=k.TEXTURE_2D_ARRAY):(Kt.setTexture2D(H,0),Dt=k.TEXTURE_2D),dt.activeTexture(k.TEXTURE0),dt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),dt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),dt.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let vn=dt.getParameter(k.UNPACK_ROW_LENGTH),be=dt.getParameter(k.UNPACK_IMAGE_HEIGHT),Xi=dt.getParameter(k.UNPACK_SKIP_PIXELS),hn=dt.getParameter(k.UNPACK_SKIP_ROWS),_o=dt.getParameter(k.UNPACK_SKIP_IMAGES);dt.pixelStorei(k.UNPACK_ROW_LENGTH,Ce.width),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ce.height),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,kt),dt.pixelStorei(k.UNPACK_SKIP_ROWS,$t),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,pe);let Ti=P.isDataArrayTexture||P.isData3DTexture,qi=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let ve=Xt.get(P),en=Xt.get(H),Fn=Xt.get(ve.__renderTarget),Pe=Xt.get(en.__renderTarget);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Fn.__webglFramebuffer),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ze=0;Ze<At;Ze++)Ti&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xt.get(P).__webglTexture,Y,pe+Ze),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xt.get(H).__webglTexture,vt,Oe+Ze)),k.blitFramebuffer(kt,$t,kt+Lt,$t+_t,Ut,he,Ut+Lt,he+_t,k.DEPTH_BUFFER_BIT,k.NEAREST);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||Xt.has(P)){let ve=Xt.get(P),en=Xt.get(H);dt.bindFramebuffer(k.READ_FRAMEBUFFER,L),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let Fn=0;Fn<At;Fn++)Ti?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ve.__webglTexture,Y,pe+Fn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ve.__webglTexture,Y),qi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,en.__webglTexture,vt,Oe+Fn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,en.__webglTexture,vt),Y!==0?k.blitFramebuffer(kt,$t,kt+Lt,$t+_t,Ut,he,Ut+Lt,he+_t,k.COLOR_BUFFER_BIT,k.NEAREST):qi?k.copyTexSubImage3D(Dt,vt,Ut,he,Oe+Fn,kt,$t,Lt,_t):k.copyTexSubImage2D(Dt,vt,Ut,he,kt,$t,Lt,_t);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else qi?P.isDataTexture||P.isData3DTexture?k.texSubImage3D(Dt,vt,Ut,he,Oe,Lt,_t,At,Re,cn,Ce.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Dt,vt,Ut,he,Oe,Ce.width,Ce.height,At,Re,Ce.data):k.texSubImage3D(Dt,vt,Ut,he,Oe,Lt,_t,At,Re,cn,Ce):P.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,vt,Ut,he,Lt,_t,Re,cn,Ce.data):P.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,vt,Ut,he,Ce.width,Ce.height,Re,Ce.data):k.texSubImage2D(k.TEXTURE_2D,vt,Ut,he,Lt,_t,Re,cn,Ce);dt.pixelStorei(k.UNPACK_ROW_LENGTH,vn),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,Xi),dt.pixelStorei(k.UNPACK_SKIP_ROWS,hn),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,_o),vt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(Dt),dt.unbindTexture()},this.initRenderTarget=function(P){Xt.get(P).__webglFramebuffer===void 0&&Kt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Kt.setTextureCube(P,0):P.isData3DTexture?Kt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Kt.setTexture2DArray(P,0):Kt.setTexture2D(P,0),dt.unbindTexture()},this.resetState=function(){B=0,U=0,V=null,dt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Sh={pine:[{w:4.004,h:4.805,ax:1.05,ay:.26},{w:3.995,h:4.793,ax:1.719,ay:.291},{w:4.607,h:5.528,ax:2.685,ay:.201}],pineS:[{w:4.004,h:4.805,ax:1.05,ay:.26},{w:3.995,h:4.793,ax:1.719,ay:.291},{w:4.607,h:5.528,ax:2.685,ay:.201}],green:[{w:5.318,h:6.381,ax:1.479,ay:1.445},{w:7.177,h:8.613,ax:3.001,ay:1.964},{w:6.467,h:7.76,ax:3.035,ay:1.597}],spring:[{w:5.354,h:6.425,ax:1.865,ay:2.157},{w:5.644,h:6.773,ax:1.993,ay:1.156},{w:6.467,h:7.76,ax:3.035,ay:1.597}],autumn:[{w:5.318,h:6.381,ax:1.479,ay:1.445},{w:7.177,h:8.613,ax:3.001,ay:1.964},{w:6.467,h:7.76,ax:3.035,ay:1.597}],winter:[{w:5.056,h:6.068,ax:1.323,ay:1.312},{w:6.918,h:8.302,ax:2.851,ay:1.862},{w:6.138,h:7.365,ax:2.869,ay:1.433}],grass:[{w:1.032,h:.688,ax:.58,ay:.185},{w:1.184,h:.789,ax:.648,ay:.302},{w:1.183,h:.789,ax:.634,ay:.131},{w:1.565,h:1.044,ax:.759,ay:.135}]};var Av=["pine","pineS","green","spring","autumn","winter"],bh={};function Pn(s,t=!0,e=!1){if(bh[s])return bh[s];let n=new ns().load(s,()=>{n.ready=!0,(n.cbs||[]).forEach(i=>i())});return n.colorSpace=t?ze:Xn,n.anisotropy=8,e&&(n.wrapS=n.wrapT=Ii),bh[s]=n}var Rv=(s,t)=>{let e=Av.indexOf(s),n=Sh[s][t];return[t/3,1-(e+1)/6,1/3,1/6,n.w,n.h,n.ax,n.ay]},Cv=s=>{let t=Sh.grass[s];return[s/4,0,1/4,1,t.w,t.h,t.ax,t.ay]},Jd=s=>`
attribute vec3 iPos; attribute vec4 iUv; attribute vec4 iBox; attribute vec4 iS; // iS: \uD06C\uAE30, \uB4A4\uC9D1\uAE30, \uBC1D\uAE30, \uD754\uB4E4\uB9BC
uniform vec3 uRt; uniform vec2 uEl; uniform float uTime; uniform vec2 uPos[10]; varying vec2 vUv; varying float vT; varying float vF; varying float vFd; varying float vH;
void main(){ float row=position.y; float y01=row<.5?0.:row<1.5?iBox.w/iBox.y:1.; vUv=iUv.xy+vec2(position.x,y01)*iUv.zw; float qx=(position.x*iBox.x-iBox.z)*iS.y*iS.x, qy=(y01*iBox.y-iBox.w)*iS.x; vH=y01;
 float sw=sin(uTime*1.5+iPos.x*1.3+iPos.z*.9)*.6+sin(uTime*2.9+iPos.x*2.7)*.4; qx+=sw*iS.w*max(qy,0.); 
 vec3 w=iPos+uRt*qx; if(qy>=0.) w.y+=qy/uEl.x; else { w.y+=.012; w.z-=qy/uEl.y; }
 vT=iS.z; vFd=0.; ${s?"":"for(int i=0;i<10;i++){ vec2 d=iPos.xz-uPos[i]; if(abs(d.x)<.8&&d.y>-.12&&d.y<1.35) vFd=1.; }"}
 vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Pv=`
uniform sampler2D map; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; varying vec2 vUv; varying float vT; varying float vF; varying float vFd; varying float vH;
void main(){ vec4 c=texture2D(map,vUv,-.8); float a=clamp((c.a-.38)/max(fwidth(c.a),.02)+.5,0.,1.); if(a<.05) discard; if(vFd>.5) discard;
 float f=smoothstep(uFr.x,uFr.y,vF); gl_FragColor=vec4(mix(c.rgb*uTint*vT,uFog,f),a);
 #include <colorspace_fragment>
}`,Iv=`#include <packing>
uniform sampler2D map; varying vec2 vUv; void main(){ if(texture2D(map,vUv).a<.42) discard; gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }`;function oi(s,t){let e=s.length,n=new ni;n.setAttribute("position",new Ct([0,0,0,1,0,0,0,1,0,1,1,0,0,2,0,1,2,0],3)),n.setIndex([0,1,3,0,3,2,2,3,5,2,5,4]);let i=new Float32Array(e*3),r=new Float32Array(e*4),o=new Float32Array(e*4),a=new Float32Array(e*4);s=s.slice().sort((f,p)=>p[2]-f[2]),s.forEach(([f,p,v,m,g,E,w,b],y)=>{let M=m==="grass"?Cv(g):Rv(m,g);i.set([f,p,v],y*3),r.set(M.slice(0,4),y*4),o.set(M.slice(4),y*4),a.set([E,b?-1:1,w,t.sway||0],y*4)});let l=(f,p,v)=>n.setAttribute(f,new En(p,v));l("iPos",i,3),l("iUv",r,4),l("iBox",o,4),l("iS",a,4),n.instanceCount=e;let c={value:t.map},u={map:c,uRt:t.uRt,uEl:{value:new nt(Math.cos(t.el),Math.sin(t.el))},uTime:t.uTime,uPos:t.uPos||{value:Array.from({length:10},()=>new nt(999,999))},uTint:t.uTint||{value:new F(1,1,1)},uFog:t.uFog||{value:new j("#000")},uFr:t.uFr||{value:new nt(1e5,1e6)}},d=new ye({vertexShader:Jd(!1),fragmentShader:Pv,uniforms:u,side:Ee,alphaToCoverage:!0}),h=new jt(n,d);if(h.frustumCulled=!1,t.sun){h.castShadow=!0;let f=new F(0,1,0).cross(t.sun).normalize();h.customDepthMaterial=new ye({vertexShader:Jd(!0),fragmentShader:Iv,uniforms:{...u,uRt:{value:f}},side:Ee})}return h}function Ll(s,t){let e=Pn("art/n_grass.webp",!0,!0),n=Pn("art/n_dirt.webp",!0,!0),i=new Ke({vertexColors:!0,map:n});return i.onBeforeCompile=r=>{r.uniforms.tG={value:e},r.uniforms.tD={value:n},r.uniforms.uRep={value:s},r.uniforms.uK={value:t??1},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tD; uniform float uRep; uniform float uK;`).replace("#include <map_fragment>",`
  { vec2 q=vMapUv*uRep; mat2 r=mat2(.8,.6,-.6,.8); vec3 g=texture2D(tG,q).rgb/vec3(0.2915,0.3208,0.1263), g2=texture2D(tG,r*q*.37).rgb/vec3(0.2915,0.3208,0.1263); vec3 d=texture2D(tD,q*.9).rgb/vec3(0.8659,0.8659,0.8659), d2=texture2D(tD,r*q*.31).rgb/vec3(0.8659,0.8659,0.8659);
   g=mix(vec3(dot(g,vec3(.333))),g,.45)*mix(vec3(1.),g2,.45); d=mix(vec3(1.),d,1.25)*mix(vec3(1.),d2,.6); vec3 vc=vColor.rgb; float gr=smoothstep(-.10,.035,vc.g-vc.r)*smoothstep(.0,.03,vc.g-vc.b); vec3 k=mix(d,g,gr); diffuseColor.rgb*=mix(vec3(1.),clamp(k,.15,2.4),uK); }`)},i}var ai=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float wv(vec2 p){ return n(p)*.55+n(p*2.13+7.)*.3+n(p*4.7+3.)*.15; }
vec2 gr(vec2 p){ float e=.12; float a=wv(p); return vec2(wv(p+vec2(e,0.))-a,wv(p+vec2(0.,e))-a)/e; }
vec2 flow(vec2 p,vec2 v,float t){ float a=fract(t),b=fract(t+.5); vec2 g=gr(p-v*(a-.5)), k=gr(p+17.3-v*(b-.5)); return mix(g,k,abs(a*2.-1.)); }`;function Dl(s,t,e,n=1){let i=l=>{let c=new ni;c.setAttribute("position",new Ct([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),c.setIndex([0,1,2,0,2,3]);let u=new En(new Float32Array(s*4),4),d=new En(new Float32Array(s),1);u.setUsage(Vi),c.setAttribute("iP",u),c.setAttribute("iT",d),c.instanceCount=0;let h=new ye({transparent:!0,depthWrite:!1,side:Ee,blending:l?Hi:Oa,blendSrc:za,blendDst:jr,uniforms:{uRt:t,uTime:e,uK:{value:n}},vertexShader:`attribute vec4 iP; attribute float iT; uniform vec3 uRt; uniform float uTime; varying vec2 vU; varying float vS; varying float vA; void main(){ vU=vec2(position.x+.5,position.y); vS=iP.x*7.3+iP.z*3.1; vA=clamp((uTime-iT)*1.4,0.,1.); float s=iP.w*vA; ${l?"vec3 w=iP.xyz+uRt*(position.x*s*(1.5+position.y*2.2)+position.y*position.y*s*.9)+vec3(0.,s*(.45+position.y*3.4),0.);":"vec3 w=iP.xyz+uRt*position.x*s*1.25+vec3(0.,position.y*s*1.45-.06*s,0.);"} gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform float uTime; uniform float uK; varying vec2 vU; varying float vS; varying float vA; ${ai}
   void main(){ float t=uTime+vS; vec2 u=vU; ${l?"float n1=wv(vec2(u.x*2.6+vS,u.y*3.4-t*.55)); float n2=wv(vec2(u.x*5.+vS,u.y*6.-t*.9)); float d=abs(u.x-.5)*2.; float a=smoothstep(.26,.66,n1*.7+n2*.35)*(1.-smoothstep(.35,1.,d))*smoothstep(0.,.12,u.y)*(1.-smoothstep(.45,1.,u.y)); vec3 c=mix(vec3(.10,.085,.075),vec3(.30,.28,.26),u.y+n2*.3); gl_FragColor=vec4(c,a*.88*vA*uK);":"float n1=wv(vec2(u.x*4.+vS,u.y*3.-t*1.9)); float n2=wv(vec2(u.x*9.-vS,u.y*6.-t*3.1)); float x=(u.x-.5)*2.+(n1-.5)*.55*u.y; float body=1.-smoothstep(.25,1.,abs(x)/max(.05,(1.-u.y*u.y)*.98)); float f=body*1.5-u.y*1.0+(n1*.8+n2*.8-.78)*1.25; f*=smoothstep(0.,.07,u.y); float a=smoothstep(.12,.42,f); vec3 c=mix(vec3(.55,.05,.0),vec3(1.,.36,.03),smoothstep(.15,.5,f)); c=mix(c,vec3(1.,.80,.30),smoothstep(.5,.95,f)); c=mix(c,vec3(1.,.97,.8),smoothstep(1.,1.5,f)); a*=vA; gl_FragColor=vec4(c*a*1.15,a*.72);"}
   #include <colorspace_fragment>
   }`}),f=new jt(c,h);return f.frustumCulled=!1,f.renderOrder=l?7:6,f},r=i(!1),o=i(!0),a=0;return{fire:r,smoke:o,get n(){return a},clear(){a=0,r.geometry.instanceCount=o.geometry.instanceCount=0},add(l,c,u,d,h,f=1){if(!(a>=s)){r.geometry.attributes.iP.array.set([l,c,u,d],a*4),o.geometry.attributes.iP.array.set([l,c,u,d*f],a*4),r.geometry.attributes.iT.array[a]=o.geometry.attributes.iT.array[a]=h,a++;for(let p of[r,o])p.geometry.attributes.iP.needsUpdate=!0,p.geometry.attributes.iT.needsUpdate=!0,p.geometry.instanceCount=a}}}}var Nl=12,Kd=8,Qd=.866,xe=(s,t)=>[s+.5*(t&1),t*Qd],sn=5.75,qe=3.5*Qd,ge=(s,t,e)=>s<t?t:s>e?e:s,Wt=(s,t,e)=>s+(t-s)*e,Ot=(s,t,e)=>{let n=ge((e-s)/(t-s),0,1);return n*n*(3-2*n)};function Ye(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Fl(s,t){let e=Math.imul(s|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function ln(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r);return Wt(Wt(Fl(e,n),Fl(e+1,n),o),Wt(Fl(e,n+1),Fl(e+1,n+1),o),a)}function xn(s,t,e=4){let n=0,i=.5,r=1;for(let o=0;o<e;o++)n+=i*ln(s*r,t*r),i*=.5,r*=2.03;return n}var wh={plain:{sky:"#B8A987",fog:"#CBB994",sun:"#F4C98A",sunI:2.5,amb:1.25,dirt:"#CDB78B",grass:"#8E966A",rock:"#827C6C",gAmt:.5,fogN:15,fogF:34,drift:"dust",tint:[1.03,.98,.9]},forest:{sky:"#A3A48F",fog:"#B3B39B",sun:"#EFD3A0",sunI:2,amb:1.35,dirt:"#A6946C",grass:"#76825A",rock:"#77756A",gAmt:.75,fogN:12,fogF:28,drift:"leaf",tint:[.95,.99,.92]},hill:{sky:"#A5A79F",fog:"#B9B6A6",sun:"#EBCB98",sunI:2.3,amb:1.25,dirt:"#B9A478",grass:"#8A8E69",rock:"#7D776A",gAmt:.35,fogN:13,fogF:30,drift:"dust",tint:[.98,.98,.96]},marsh:{sky:"#A9A47F",fog:"#B5B08E",sun:"#E8CC94",sunI:1.7,amb:1.45,dirt:"#94885F",grass:"#737F55",rock:"#6C6C5E",gAmt:.8,fogN:9,fogF:25,drift:"mist",tint:[.94,.97,.88]},snow:{sky:"#B9C0C6",fog:"#CDD3D6",sun:"#F2E3CC",sunI:1.9,amb:1.6,dirt:"#DADDDB",grass:"#C3C6BB",rock:"#8B8C8A",gAmt:.3,fogN:11,fogF:27,drift:"snow",tint:[.95,.99,1.06]},waste:{sky:"#C79F6E",fog:"#D2AC7C",sun:"#FFC27A",sunI:2.7,amb:1.15,dirt:"#CFA873",grass:"#A79A64",rock:"#8A7458",gAmt:.15,fogN:13,fogF:30,drift:"dust",tint:[1.08,.97,.84]}};function ds(s,t,e,n){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Di(i);return r.colorSpace=ze,n&&(r.wrapS=r.wrapT=Ii,r.repeat.set(n,n)),r.anisotropy=4,r}function Lv(s,t,e,n){let i=document.createElement("canvas");i.width=s,i.height=t;let r=i.getContext("2d");e(r,s,t);let o=r.getImageData(0,0,s,t).data,a=new Uint8Array(s*t*4);for(let c=0;c<t;c++)for(let u=0;u<s;u++){let d=(c*s+u)*4,h=((t-1-c)*s+u)*4,f=o[d+3]>40?o[d]/200:.95;a[h]=Math.min(255,n[0]*f),a[h+1]=Math.min(255,n[1]*f),a[h+2]=Math.min(255,n[2]*f),a[h+3]=o[d+3]}let l=new xi(a,s,t,_n);return l.colorSpace=ze,l.magFilter=Je,l.minFilter=Si,l.generateMipmaps=!0,l.needsUpdate=!0,l}var nr={};function Dv(s,t,e){let n=s+t;if(nr[n])return nr[n];let i=document.createElement("canvas");i.width=2048,i.height=256;let r=i.getContext("2d"),o=new Di(i);o.colorSpace=ze,o.generateMipmaps=!0,o.anisotropy=4,o.premultiplyAlpha=!1;for(let a=0;a<8;a++){let l=new Image;l.onload=()=>{r.clearRect(a*256,0,256,256),r.save(),r.beginPath(),r.rect(a*256+3,3,250,250),r.clip(),r.drawImage(l,a*256,0,256,256),r.restore(),o.needsUpdate=!0},l.src=e(s,t,a)}return nr[n]=o}var Nv=`
attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; // iA: frame, flip, size, tint / iB: rot, alpha, lean, 0
uniform vec3 uR; uniform vec3 uU; uniform vec3 uSh; uniform float uShadow;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
void main(){ float a=iB.x; vec2 p=vec2(position.x*iA.y,position.y); p.x+=p.y*iB.z; vec2 q=vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a))*iA.z; vec3 w;
 if(uShadow>.5) w=iPos+vec3(uR.x,0.,uR.z)*q.x*.9+uSh*q.y+vec3(0.,.018,0.); else w=iPos+uR*q.x+uU*q.y;
 vUv=vec2((uv.x+iA.x)/8.,uv.y); vT=iA.w; vAl=iB.y; vH=uv.y; vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Fv=`
uniform sampler2D map; uniform vec3 uTeam; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uShadow; uniform vec3 uShC; uniform vec3 uLine;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec4 c=texture2D(map,vUv); float f=smoothstep(uFr.x,uFr.y,vF)*.3; if(uShadow<.5&&vAl<.99&&dz(gl_FragCoord.xy)>vAl) discard;
 if(uShadow>.5){ if(c.a<.2) discard; gl_FragColor=vec4(uShC,.42*c.a*vAl*(1.-f)*(1.-vH*.45)); }
 else { if(c.a<.42){ vec2 e=vec2(clamp(fwidth(vUv.x)*1.05,.0006,.0022),clamp(fwidth(vUv.y)*1.05,.005,.018)); float cx=floor(vUv.x*8.); float m=0.; for(int i=0;i<8;i++){ float g=float(i)*.7854; vec2 q=vUv+vec2(cos(g),sin(g))*e; if(floor(q.x*8.)==cx&&q.y>0.&&q.y<1.) m=max(m,texture2D(map,q).a); } if(m<.42) discard; gl_FragColor=vec4(mix(uLine,uFog,f),1.); 
 #include <colorspace_fragment>
 return; } vec3 g=vec3(dot(c.rgb,vec3(.3,.59,.11))); vec3 k=mix(g,c.rgb,1.28); k=max(k,0.); k=k*mix(vec3(1.),uTint,.5)*vT*(.86+.34*vH)*1.08; k=k*k*.62+k*.56; gl_FragColor=vec4(mix(k,uFog,f),1.); }
 #include <colorspace_fragment>
}`,Eh=class{constructor(t,e,n){let i=o=>{let a=new ni;a.setAttribute("position",new _e(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),a.setAttribute("uv",new _e(new Float32Array([0,0,1,0,1,1,0,1]),2)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iPos",this.P),a.setAttribute("iA",this.A),a.setAttribute("iB",this.Bb);let l=new ye({vertexShader:Nv,fragmentShader:Fv,uniforms:{map:{value:t},uR:n.uR,uU:n.uU,uSh:n.uSh,uTint:n.uTint,uFog:n.uFog,uFr:n.uFr,uShC:n.uShC,uTeam:{value:n.team},uLine:{value:n.line},uShadow:{value:o?1:0}},transparent:o,depthWrite:!o,side:Ee});o&&(l.polygonOffset=!0,l.polygonOffsetFactor=-2,l.polygonOffsetUnits=-2);let c=new jt(a,l);return c.frustumCulled=!1,c.renderOrder=o?3:4,c},r=o=>{let a=new En(new Float32Array(e*o),o);return a.setUsage(Vi),a};this.P=r(3),this.A=r(4),this.Bb=r(4),this.cap=e,this.body=i(!1),this.sh=i(!0),this.n=0}begin(){this.n=0}add(t,e,n,i,r,o,a,l,c,u){let d=this.n;d>=this.cap||(this.P.array.set([t,e,n],d*3),this.A.array.set([i,r,o,a],d*4),this.Bb.array.set([l,c,u||0,0],d*4),this.n++)}end(){this.P.needsUpdate=this.A.needsUpdate=this.Bb.needsUpdate=!0,this.body.geometry.instanceCount=this.sh.geometry.instanceCount=this.n}};function bi(s){let t=0,e=[],n=[],i=[],r=[];for(let{g:a,c:l,m:c}of s){let u=(a.index?a.toNonIndexed():a).clone();c&&u.applyMatrix4(c),e.push(...u.attributes.position.array),n.push(...u.attributes.normal.array),u.attributes.uv?r.push(...u.attributes.uv.array):r.push(...new Array(u.attributes.position.count*2).fill(0));let d=new j(l);for(let h=0;h<u.attributes.position.count;h++)i.push(d.r,d.g,d.b)}let o=new ue;return o.setAttribute("position",new Ct(e,3)),o.setAttribute("normal",new Ct(n,3)),o.setAttribute("color",new Ct(i,3)),o.setAttribute("uv",new Ct(r,2)),o}var O=(s,t,e,n=0,i=0,r=0,o=1,a=1,l=1)=>new Jt().compose(new F(s,t,e),new Xe().setFromEuler(new on(n,i,r)),new F(o,a,l)),Uv=s=>s.mob,wi=class{constructor(t,e){this.o=e,this.host=t;let n=this.mob=e.mobile,i=e.season||"\uC5EC\uB984",r=e.wx||{k:"clear",dir:1};this.wx=r;let o={...wh[e.mood]||wh.plain},a=(p,v,m)=>"#"+new j(p).lerp(new j(v),m).getHexString();if(i==="\uACA8\uC6B8"&&e.mood!=="waste"){let p=wh.snow;Object.assign(o,p,{fogN:Math.min(p.fogN,o.fogN),fogF:Math.min(p.fogF,o.fogF),drift:r.k==="snow"?"snow":"dust"}),e.mood="snow"}else i==="\uAC00\uC744"?(o.grass=a(o.grass,"#b08a45",.55),o.sun=a(o.sun,"#ffb36b",.35),o.tint=[o.tint[0]*1.03,o.tint[1]*.98,o.tint[2]*.93],o.drift="leaf"):i==="\uBD04"?(o.grass=a(o.grass,"#9db070",.5),o.gAmt=Math.min(1,o.gAmt+.15),o.drift="petal"):(o.grass=a(o.grass,"#6d8048",.45),o.gAmt=Math.min(1,o.gAmt+.22));r.k==="rain"&&(o.sunI*=.45,o.amb*=.88,o.sky=a(o.sky,"#6f7a7c",.65),o.fog=a(o.fog,"#7e8886",.6),o.fogN-=2,o.fogF-=5,o.dirt=a(o.dirt,"#6b5a3e",.35),o.tint=o.tint.map((p,v)=>p*[.84,.89,.94][v])),r.k==="fog"&&(o.sunI*=.6,o.fog=a(o.fog,"#d9d8cc",.5),o.fogN=12.5,o.fogF=28,o.drift="mist"),r.k==="snow"&&(o.sunI*=.75,o.fogF-=3,o.drift="snow"),this.sea=i,this.M=o,this.rnd=Ye(e.seed||7);let l=this.R=new js({antialias:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(window.devicePixelRatio||1,n?1.75:2)),l.shadowMap.enabled=!0,l.shadowMap.type=Vn,l.toneMapping=Mn,t.append(l.domElement),l.domElement.className="bt-canvas";let c=this.S=new gi,u=this.M;c.background=new j(u.sky),c.fog=new Ar(u.fog,u.fogN,u.fogF),this.cam=new nn(35,1,.5,80),this.az=e.siege?-.1:.09,this.az0=this.az,this.el=cs.degToRad(n?52:47),this.zoom=1,this.tgt=new F(sn,0,qe+.15),this.goal=null,this.shk=0,this.shT=0,c.add(new is(new j("#e9e6da").lerp(new j(u.sky),.3),"#8a7a5a",u.amb*1.75));let d=this.sun=new rs(new j(u.sun).lerp(new j("#ffffff"),.35),u.sunI*1.25),h=new F(-.75,.62,-.52).normalize();this.sd=h,d.position.set(sn+h.x*18,h.y*18,qe+h.z*18),d.target.position.set(sn,0,qe),d.castShadow=!0;let f=d.shadow;f.mapSize.set(n?1024:2048,n?1024:2048),Object.assign(f.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:40}),f.bias=-8e-4,f.normalBias=.03,f.radius=3,c.add(d,d.target),this.env={uR:{value:new F(1,0,0)},uU:{value:new F(0,1,0)},uSh:{value:new F(-h.x/h.y*.62,0,-h.z/h.y*.62)},uTint:{value:new F(...u.tint)},uFog:{value:new j(u.fog)},uFr:{value:new nt(u.fogN,u.fogF)},uShC:{value:new j("#2c2318")},uTime:{value:0}},this.uPos={value:Array.from({length:10},()=>new nt(99,99))},this.hills=[],this.pools=[];for(let p in e.cells){let[v,m]=p.split(",").map(Number),[g,E]=xe(v,m);e.cells[p]==="h"&&this.hills.push([g,E,p===e.hill?.56:.36]),e.cells[p]==="w"&&this.pools.push([g,E])}this.ground(),this.water(),this.flora(),this.props(),e.siege?this.castle():e.hill&&this.banner(e.hill),this.hexes(),this.fxInit(),this.fire=Dl(48,this.env.uR,this.env.uTime),this.S.add(this.fire.smoke,this.fire.fire),this.fireN=0,e.siege&&(this.fireSpots=[[10.6,.45,-1.4,.62],[12.9,.5,4.6,.7],[8,1,.35,.45],[13.5,.55,1.7,.8],[7.75,.72,5.3,.42],[12.8,.45,-.7,.7],[8.1,1.5,3.035-.75,.55],[8.1,1.5,3.035+.75,.55],[15.4,.75,3,1.1],[8.3,1.35,xe(8,1)[1]-.5,.6],[8.3,1.35,xe(8,6)[1]+.7,.6],[10.4,.45,7.8,.7],[12.6,.5,7.5,.8],[15.2,.5,-1.5,.8],[9.6,.02,1,.42],[9.9,.02,5.2,.42],[7.8,.75,1.3,.4],[15.6,.6,6.3,.9],[11.7,.5,-3,.8],[7.8,.75,6.6,.4],[8,1.75,3.035,.75],[11.2,.02,2.2,.4]],this.burn(1));for(let[p,v]of this.camp||[])this.fire.add(p,this.h(p,v)+.02,v,.2,0,.55);n&&(this.tgt.x=e.siege?3.2:3),this.units={},this.flocks={},this.dead=[],this.tweens=[],this.last=performance.now(),this.controls(),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.loop=this.loop.bind(this),this.raf=requestAnimationFrame(this.loop)}h(t,e){let n=this.o,i=Math.max(-.6-t,0,t-12.1),r=Math.max(-.6-e,0,e-6.7),o=Math.hypot(i,r),a=(xn(t*.55+9,e*.55+3,3)-.44)*.2;if(n.siege&&t>7.2&&o<1&&(a*=.25),o>0){let d=e<-.6?1:0;a+=Ot(.3,5,o)*(xn(t*.28+2,e*.28+7)*1.5-.35)*(d?1.25:.55),a+=Ot(4,14,o)*(e<0?3.4:.7)*xn(t*.13+5,e*.13+1),n.siege&&t>12.1&&(a*=.4)}let c=0;for(let[d,h,f]of this.hills){let p=Math.hypot(t-d,e-h)+(ln(t*3,e*3)-.5)*.12,v=f*(1-Ot(.3,1.12,p));c=Math.max(c,v)+Math.min(c,v)*.35}let u=0;for(let[d,h]of this.pools){let f=Math.hypot(t-d,e-h)+(ln(t*2.6+4,e*2.6)-.5)*.3;u=Math.max(u,1-Ot(.34,.66,f))}return Wt(a+c,-.13,u)}ground(){let t=this.mob,e=44,n=34,i=t?200:310,r=t?150:240,o=new De(e,n,i,r);o.rotateX(-Math.PI/2),o.translate(sn,0,qe-5);let a=o.attributes.position,l=new Float32Array(a.count*3),c=this.M,u=new j(c.dirt),d=new j(c.grass),h=new j(c.rock),f=new j,p=new j("#5f583d"),v=new j("#4d4a33"),m=new j("#B9A478").lerp(u,.35),g=this.o.mood==="snow",E=Object.keys(this.o.cells).filter(b=>this.o.cells[b]==="f").map(b=>xe(...b.split(",").map(Number)));for(let b=0;b<a.count;b++){let y=a.getX(b),M=a.getZ(b),x=this.h(y,M);a.setY(b,x);let _=.12,T=Math.hypot(this.h(y+_,M)-x,this.h(y,M+_)-x)/_,S=xn(y*.8+20,M*.8,4),A=xn(y*3.1,M*3.1+8,3);f.copy(u).lerp(d,Ot(.62-c.gAmt*.42,.78-c.gAmt*.3,S*.75+A*.3)*.92),f.lerp(m,ge(x*1.6,0,.5)*(g?0:1)),f.lerp(h,Ot(.62,1.25,T+(A-.5)*.35)*.8);for(let[L,N]of E){let B=Math.hypot(y-L,M-N);B<.8&&f.lerp(v,(1-Ot(.25,.8,B))*.42)}for(let[L,N]of this.pools){let B=Math.hypot(y-L,M-N);B<.95&&f.lerp(p,(1-Ot(.42,.9,B))*.5)}let I=Math.abs(M-(qe+Math.sin(y*.5)*.5+(A-.5)*.35));I<.6&&!g&&f.lerp(new j("#b59b6c"),(1-Ot(.15,.6,I))*.45),this.o.siege&&y>8.6&&y<13.5&&M>-1&&M<7&&f.lerp(new j("#a99a79"),.6);let C=.86+A*.3;l[b*3]=f.r*C,l[b*3+1]=f.g*C,l[b*3+2]=f.b*C}o.setAttribute("color",new _e(l,3)),o.computeVertexNormals();let w=new jt(o,Ll(22,this.o.mood==="snow"?.38:.85));w.receiveShadow=!0,this.S.add(w)}water(){if(!this.pools.length)return;let t=new De(1.9,1.9,1,1);t.rotateX(-Math.PI/2);let e=this.o.mood==="snow",n={uTime:this.env.uTime,uFog:this.env.uFog,uFr:this.env.uFr,uSky:{value:new j(this.M.sky).lerp(new j("#cfe0ea"),.55)},uL:{value:this.sd},uCam:{value:this.cam.position},uIce:{value:e?1:0},uRain:{value:this.wx.k==="rain"?1:0}},i=new ye({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 vW; varying float vF; varying vec2 vC; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vW=w.xyz; vC=position.xz; vec4 mv=viewMatrix*modelMatrix*w; vF=-mv.z; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform float uTime; uniform vec3 uFog; uniform vec2 uFr; uniform vec3 uSky; uniform vec3 uL; uniform vec3 uCam; uniform float uIce; uniform float uRain; varying vec3 vW; varying float vF; varying vec2 vC; ${ai}
   void main(){ vec2 p=vW.xz; float e=length(vC)+(n(p*2.6+vec2(4.,0.))-.5)*.22+(n(p*9.)-.5)*.05; float dep=1.-smoothstep(.12,.60,e); float a=smoothstep(.62,.55,e); if(a<.01) discard;
    vec2 g=gr(p*4.+vec2(uTime*.22,uTime*.1))*.6+gr(p*9.-vec2(uTime*.2,-uTime*.26))*.4; if(uRain>.5) g+=gr(p*22.+uTime*6.)*.5; g*=(1.-uIce)*.22; vec3 N=normalize(vec3(-g.x,1.,-g.y)), V=normalize(uCam-vW); vec3 R=reflect(-V,N); float fr=.06+.7*pow(1.-max(dot(N,V),0.),3.); vec3 sky=mix(uSky*.95,uSky*.5,clamp(R.y,0.,1.)); vec3 c=mix(vec3(.17,.17,.085),vec3(.028,.062,.05),dep); c=mix(c,sky,clamp(fr+.12,0.,.8)); float sp=pow(max(dot(normalize(uL*vec3(1.,1.,-1.)*vec3(1.,1.,1.)+V),N),0.),260.); c+=vec3(1.,.9,.7)*sp*.8;
    float ck=smoothstep(.035,.0,abs(n(p*6.)-.5)); c=mix(c,mix(vec3(.42,.56,.64)+.08*n(p*3.),vec3(.86,.93,.97),ck*.6),uIce*.9); c=mix(c,vec3(.62,.66,.6),smoothstep(.50,.57,e)*.22); float f=smoothstep(uFr.x,uFr.y,vF); gl_FragColor=vec4(mix(c,uFog,f),a*mix(.62,.96,dep));
   #include <colorspace_fragment>
   }`}),r=new yn(t,i,this.pools.length);this.pools.forEach(([o,a],l)=>r.setMatrixAt(l,O(o,-.05,a))),r.renderOrder=1,r.frustumCulled=!1,this.S.add(r)}sway(t,e){let n=this.env.uTime;return t.onBeforeCompile=i=>{i.uniforms.uTime=n,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip=vec3(instanceMatrix[3]); float sw=sin(uTime*1.7+ip.x*1.3+ip.z*.9)*.6+sin(uTime*3.1+ip.x*2.7)*.4; transformed.x+=sw*${e}*position.y*position.y; transformed.z+=sw*${e}*.4*position.y;
#endif`)},t}leafTex(t){let e=Ye(t+4);return Lv(128,128,(n,i,r)=>{let o=t?120:150;for(let a=0;a<o;a++){let l=e()*6.28,c=Math.sqrt(e())*(t?50:46),u=64+Math.cos(l)*c,d=64+Math.sin(l)*c*(t?.9:.72),h=120+e()*135|0;if(n.strokeStyle=n.fillStyle=`rgb(${h},0,0)`,t)n.beginPath(),n.ellipse(u,d,4+e()*5,2.4+e()*2.6,e()*3,0,7),n.fill();else{let f=6+e()*8;n.lineWidth=1.5+e()*1.6;for(let p=-2;p<=2;p++)n.beginPath(),n.moveTo(u,d),n.lineTo(u+Math.sin(p*.42)*f,d-Math.cos(p*.42)*f),n.stroke()}}},[255,255,255])}crown(t,e,n){let i=[],r=[],o=[],a=[],l=new Xe,c=new on,u=new F,d=new F,h=new j;for(let[p,v,m,g,E,w,b,y]of t)for(let M=0;M<b;M++){let x=n()*6.28,_=n()*1.7-.7,T=Math.sqrt(Math.max(0,1-_*_)),S=Math.cos(x)*T,A=_,I=Math.sin(x)*T,C=.72+n()*.3;c.set(-.75+(n()-.5)*1,(n()-.5)*1.2,(n()-.5)*1.2),l.setFromEuler(c),h.set(e[n()*e.length|0]).multiplyScalar(.72+.42*(A*.5+.5)+n()*.12),this.o.mood==="snow"&&A>-.15&&h.lerp(new j("#f4f7f8"),ge(.3+A*.6,0,.78));let L=y*(.8+n()*.45),N=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[B,U]of N)u.set(B*L,U*L,0).applyQuaternion(l),i.push(p+S*g*C+u.x,v+A*E*C+u.y,m+I*w*C+u.z),d.set(S,A*.9+.75,I).normalize(),r.push(d.x,d.y,d.z),o.push(h.r,h.g,h.b),a.push(B*.5+.5,U*.5+.5)}let f=new ue;return f.setAttribute("position",new Ct(i,3)),f.setAttribute("normal",new Ct(r,3)),f.setAttribute("color",new Ct(o,3)),f.setAttribute("uv",new Ct(a,2)),f}pine(t){let e=Ye(t),n=.24,i=[[0,0,0],[n*(e()-.5),.3,.03],[n*1.5*(e()-.5),.58,n*(e()-.5)],[n*1.2*(e()-.5),.92,0]].map(c=>new F(...c)),r=new ks(i),o=[{g:new Xs(r,9,.028,6),c:"#6b553d"}],a=[],l=6;for(let c=0;c<l;c++){let u=.4+c/(l-1)*.6,d=r.getPoint(Math.min(1,u)),h=c*2.3+e(),f=(1-u*.8)*.34,p=d.x+Math.cos(h)*f,v=d.z+Math.sin(h)*f,m=d.y+.02,g=1.2-u*.6;if(a.push([p,m,v,.2*g,.05*g,.17*g,this.mob?9:15,.105*g]),f>.08){let E=new Gs(new F(d.x,d.y-.07,d.z),new F(p,m-.02,v));o.push({g:new Xs(E,1,.012,4),c:"#6b553d"})}}return[bi(o),this.crown(a,["#6d7a57","#596448","#7c8660"],e),0]}broad(t){let e=Ye(t),n=[{g:new Le(.02,.042,.46,6),c:"#735A3E",m:O(0,.22,0,0,0,.06)}],i=[];for(let r=0;r<6;r++){let o=r*2.4,a=r?.15:0;i.push([Math.cos(o)*a,.56+(e()-.4)*.17,Math.sin(o)*a,.15,.12,.15,this.mob?9:15,.085])}return[bi(n),this.crown(i,this.sea==="\uAC00\uC744"?["#c0702f","#d19a3a","#a84f2a","#c98a35"]:this.sea==="\uBD04"?["#ecc3c8","#f3dcdb","#dfa7b0","#b7bd84"]:["#8d9760","#7b8752","#9a9f63"],e),1]}flora(){let t=this.rnd,e=this.o,n=this.S,i=e.mood,r=i==="snow",o=()=>{let S=this.sway(new Ke({vertexColors:!0}),.018);return r&&(S.color=new j("#dfe6ea")),S},a=[[],[],[],[]],l=(S,A,I,C)=>a[C].push([S,A,I]);this.cellTrees={};for(let S in e.cells)if(e.cells[S]==="f"){let[A,I]=xe(...S.split(",").map(Number)),C=3+(t()<.35?1:0);for(let L=0;L<C;L++){let N=Math.PI*(1+(L+.5)/C)+(t()-.5)*.3+(L===C-1?1.9:0),B=.3+t()*.16,U=t()<.68;l(A+Math.cos(N)*B,I+Math.sin(N)*B*.9,U?.72+t()*.28:.78+t()*.3,U?t()<.5?0:1:t()<.5?2:3)}}let c=this.mob?130:300,u=i==="waste"?.35:i==="forest"?1.5:1;for(let S=0,A=0;S<c*u&&A<4e3;A++){let I=sn+(t()-.5)*36,C=qe+(t()-.62)*26,L=Math.max(-.9-I,0,I-12.5),N=Math.max(-1-C,0,C-7);if(Math.hypot(L,N)<=.15||C>7&&C<9.5&&Math.abs(I-sn)<5&&t()<.85||e.siege&&I>8&&C>-2.6&&C<9||xn(I*.35+3,C*.35)<.46&&t()<.8)continue;let U=t()<.72;l(I,C,(U?.85:.9)+t()*.55,U?t()<.5?0:1:t()<.5?2:3),S++}let d=this.sea,h=[],f=r?"pineS":"pine",p=r?"winter":d==="\uBD04"?"spring":d==="\uAC00\uC744"?"autumn":"green",v=this.wx.k==="rain"?.82:this.wx.k==="fog"?.92:1.06;a.forEach((S,A)=>S.forEach(([I,C,L])=>h.push([I,this.h(I,C)-.015,C,A<2?f:p,t()*3|0,L*(A<2?.158:.15),v*(r?.86:1)*(.86+t()*.26),t()<.5])));let m={el:this.el,uRt:this.env.uR,uTime:this.env.uTime,uTint:this.env.uTint,uFog:this.env.uFog,uFr:this.env.uFr,uPos:this.uPos};n.add(oi(h,{...m,map:Pn("art/n_trees.webp"),sun:this.sd,sway:.012*(this.wx.k==="wind"?3:1)}));let g=[],E=(this.mob?520:1250)*(.35+this.M.gAmt)|0;for(let S=0;S<E*8&&g.length<E;S++){let A=sn+(t()-.5)*24,I=qe+(t()-.55)*17;if(xn(A*.9+20,I*.9,3)<.4+t()*.18||e.siege&&A>7.5&&A<13&&I>-1&&I<7)continue;let C=this.h(A,I);C<-.04||g.push([A,C-.01,I,"grass",t()<.8?t()<.5?0:1:2,.19+t()*.13,.52+t()*.28,t()<.5])}for(let[S,A]of this.pools)for(let I=0;I<13;I++){let C=t()*6.28,L=.52+t()*.16,N=S+Math.cos(C)*L,B=A+Math.sin(C)*L;g.push([N,Math.max(-.06,this.h(N,B))-.01,B,"grass",3,.24+t()*.14,.58+t()*.24,t()<.5])}let w=new j(this.M.grass).lerp(new j(r?"#a8935e":"#c9b98a"),r?.75:.3),b=1/Math.max(w.r,w.g,w.b);n.add(oi(g,{...m,map:Pn("art/n_grassclump.webp"),uTint:{value:new F(w.r*b,w.g*b,w.b*b).multiplyScalar(r?.95:v)},sway:.1}));let y=new Gn(1,1),M=y.attributes.position;for(let S=0;S<M.count;S++){let A=.7+.55*ln(M.getX(S)*1.8+4,M.getZ(S)*1.8+M.getY(S)*2);M.setXYZ(S,M.getX(S)*A,M.getY(S)*A*.7,M.getZ(S)*A)}y.computeVertexNormals();let x=this.mob?70:150,_=new yn(y,new Ke({color:this.M.rock,flatShading:!0}),x);for(let S=0;S<x;S++){let A,I,C;do A=sn+(t()-.5)*26,I=qe+(t()-.58)*18;while(e.siege&&A>7.4&&A<13&&I>-1&&I<7);C=A>-.5&&A<12&&I>-.5&&I<6.6?.025+t()*.055:t()*t()*.34+.05,_.setMatrixAt(S,O(A,this.h(A,I)-C*.08,I,t(),t()*6,t(),C,C,C))}_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,n.add(_);function T(S){return S}}props(){let t=this.rnd,e="#5d4a34",n=[],i=(w,b)=>this.h(w,b),r=(w,b)=>{let y=i(w,b);n.push({g:new Ni(.13,.018,5,14),c:e,m:O(w,y+.05,b,1.25,t()*3,0)});for(let M=0;M<4;M++)n.push({g:new Vt(.25,.014,.014),c:e,m:new Jt().multiplyMatrices(O(w,y+.05,b,1.25,.5,0),O(0,0,0,0,0,M*.785))})},o=(w,b)=>{let y=i(w,b),M=.35+t()*.25;n.push({g:new Le(.007,.009,M,4),c:"#6a5238",m:O(w,y+M*.38,b,(t()-.5)*.9,0,(t()-.5)*.9)})},a=(w,b)=>n.push({g:new Le(.09,.09,.018,10),c:t()<.5?"#6b3a30":"#4b4a3f",m:O(w,i(w,b)+.03,b,.25,0,.2)}),l=(w,b)=>{let y=i(w,b);n.push({g:new Vt(.5,.04,.28),c:e,m:O(w,y+.13,b,.05,.6,.28)},{g:new Vt(.5,.12,.02),c:"#4f3f2c",m:O(w+.07,y+.19,b+.1,.05,.6,.28)}),r(w+.3,b-.1)},c=()=>{let w,b;do w=-.8+t()*13.4,b=-.9+t()*8;while(this.o.siege&&w>7.3);return[w,b]};for(let w=0;w<14;w++)o(...c());for(let w=0;w<5;w++)a(...c());r(...c()),l(-.95,.2),this.o.siege||l(12.9,5.4),l(3.2,7.25);let u=this.o.color(this.o.aO??1),d=(w,b,y)=>n.push({g:w,c:b,m:y});this.camp=[];let h=(w,b,y,M)=>{let x=i(w,b),_=new Tn(.42*y,.52*y,4,1);_.rotateY(Math.PI/4),d(_,"#dccfae",O(w,x+.42*y,b,0,.15,0,1.2,.9,1)),d(new Vt(.6*y,.24*y,.5*y),"#c4b591",O(w,x+.11*y,b,0,.15,0)),d(new Vt(.61*y,.045*y,.51*y),M,O(w,x+.055*y,b,0,.15,0)),d(new Vt(.16*y,.18*y,.02),"#3a2d22",O(w+.02,x+.08*y,b+.255*y,0,.15,0)),d(new Le(.008,.01,.3*y,4),"#4a3a26",O(w,x+.74*y,b))},f=(w,b,y)=>{let M=i(w,b);d(new Le(.012,.018,.42,5),"#6b5236",O(w,M+.13,b,y*.7,0,.75)),d(new Le(.012,.018,.42,5),"#5d462d",O(w,M+.13,b,-y*.7,0,-.75))},p=(w,b,y,M)=>{let x=Math.ceil(Math.hypot(y-w,M-b)/.24);for(let T=0;T<=x;T++)f(Wt(w,y,T/x),Wt(b,M,T/x),(T%2?1:-1)*.4);let _=i((w+y)/2,(b+M)/2);d(new Le(.014,.014,Math.hypot(y-w,M-b)+.2,5),"#6b5236",new Jt().multiplyMatrices(O((w+y)/2,_+.13,(b+M)/2,0,Math.atan2(-(M-b),y-w),0),O(0,0,0,0,0,Math.PI/2)))};for(let[w,b,y]of[[-1.6,1.5,1],[-2.3,2.7,1.15],[-1.7,4,1],[-2.7,.6,.9],[-2.9,4.6,.95],[-2,5.6,.9],[-3.3,1.9,1],[-3.4,3.4,1]])h(w,b,y,u);this.camp.push([-1.25,2.75],[-2,4.85],[-1.35,.75]),p(-1,-.5,-1,.9),p(-1.05,5,-.9,6.4);for(let w=0;w<4;w++)f(-1.2+w*.05,1.9+w*.5,.4);let v=(w,b,y,M,x)=>{let _=i(w,b);d(new Vt(.52*y,.3*y,.4*y),"#a8926a",O(w,_+.13*y,b,0,M)),d(this.roof(.8*y,.66*y,.26*y,x).g,x,O(w,_+.28*y,b,0,M)),d(new Vt(.11*y,.2*y,.02),"#4a3626",new Jt().multiplyMatrices(O(w,_+.1*y,b,0,M),O(0,0,.205*y)))},m=(w,b,y)=>d(new Tn(.13*y,.26*y,8),"#c9a555",O(w,i(w,b)+.11*y,b)),g=(w,b,y,M,x)=>{let _=this.sea==="\uACA8\uC6B8"?["#8d8470","#c9c6bb"]:this.sea==="\uAC00\uC744"?["#7d6238","#d3a63f"]:this.sea==="\uBD04"?["#6f5a3a","#8fae55"]:["#5f5233","#6f8f3e"],T=O(w,0,b,0,y),S=Math.round(x/.13);for(let A=0;A<S;A++){let I=(A+.5)/S*x-x/2,C=Math.max(2,Math.round(M/.5));for(let L=0;L<C;L++){let N=(L+.5)/C*M-M/2,B=new F(N,0,I).applyMatrix4(T),U=i(B.x,B.z);d(new Vt(M/C+.02,.05,.115),_[0],O(B.x,U,B.z,0,y)),d(new Vt(M/C-.03,.075,.05),_[1],O(B.x,U+.035,B.z,0,y))}}};if(this.o.siege){v(1.6,-1.8,1,.2,"#6b5b48"),v(2.6,-2.2,1.1,-.15,"#75634c"),v(3.5,-1.75,.9,.35,"#655646"),g(5.2,-2,.05,2,1.1),m(4.05,-1.5,1.2),m(1,-1.5,1);for(let[w,b]of[[-.65,1.2],[-.7,4.9]]){let y=i(w,b);d(new Vt(.34,.05,.9),"#5d4a34",O(w,y+.12,b,0,1.4,0)),d(new Vt(.03,.03,1.5),"#6b5236",O(w,y+.28,b,-.35,1.4,0))}}else{v(3.1,-1.9,1.1,.3,"#6b5b48"),v(4.2,-2.3,1,-.2,"#75634c"),v(5.1,-1.8,.9,.1,"#655646"),v(9.7,-2.1,1,.4,"#6b5b48"),g(6.9,-2.2,.1,2.2,1.1);for(let[w,b,y]of[[13.6,1.5,1],[14.3,2.7,1.1],[13.7,4,1],[14.9,1.1,.9],[15,4.3,.95]])h(w,b,y,this.o.color(this.o.dO));this.camp.push([13.2,2.7]),p(12.8,-.3,12.8,1),p(12.8,5,12.8,6.4)}g(1.8,7.7,.04,2.4,1),g(5.3,7.9,-.05,2.6,1.1),m(3.5,7.6,1.3),m(3.8,7.9,1),this.o.siege||(g(9.2,7.7,.05,2.3,1),v(11.4,7.6,1,.2,"#75634c"));let E=new jt(bi(n),new Ke({vertexColors:!0,side:Ee}));E.castShadow=E.receiveShadow=!0,this.S.add(E)}roof(t,e,n,i){let r=new ue,o=t/2,a=e/2,l=.07,c=[],u=6,d=f=>{let p=1-Math.pow(f,.62)*.92,v=n*f+(f===0?l*.4:0),m=1-(1-p)*.5;return[[-o*p,v,-a*m],[o*p,v,-a*m],[o*p,v,a*m],[-o*p,v,a*m]]};for(let f=0;f<u;f++){let p=d(f/u),v=d((f+1)/u);for(let m=0;m<4;m++){let g=(m+1)%4;c.push(...p[m],...v[m],...p[g],...p[g],...v[m],...v[g])}}let h=d(1);return c.push(...h[0],...h[3],...h[1],...h[1],...h[3],...h[2]),r.setAttribute("position",new Ct(c,3)),r.computeVertexNormals(),{g:r,c:i}}flagMesh(t,e,n){let i=ds(128,96,(h,f,p)=>{h.fillStyle=t,h.fillRect(0,0,f,p),h.strokeStyle="rgba(247,241,228,.75)",h.lineWidth=5,h.strokeRect(5,5,f-10,p-10),e&&(h.fillStyle="#f7f1e4",h.font="bold 62px 'Noto Serif KR',serif",h.textAlign="center",h.textBaseline="middle",h.fillText(e,f/2,p/2+4))}),r=new De(.42*n,.3*n,10,1);r.translate(.21*n,0,0);let o=new Ke({map:i,side:Ee}),a=this.env.uTime,l=Math.random()*6;o.onBeforeCompile=h=>{h.uniforms.uTime=a,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.z+=sin(position.x*11.-uTime*6.+${l.toFixed(2)})*.05*position.x/${(.42*n).toFixed(2)}; transformed.y+=sin(position.x*7.-uTime*4.)*.015;`)},o.customProgramCacheKey=()=>"flag"+l.toFixed(2)+n;let c=new $e,u=new jt(r,o);u.position.y=.82*n,u.castShadow=!0;let d=new jt(new Le(.009*n,.012*n,1*n,5),new Ke({color:"#4a3a26"}));return d.position.y=.5*n,d.castShadow=!0,c.add(d,u),c.cloth=u,c}banner(t){let[e,n]=xe(...t.split(",").map(Number)),i=this.hillFlag=this.flagMesh("#8f8468","\u4E18",1.25);i.position.set(e+.36,this.h(e+.36,n-.22)-.03,n-.22),this.S.add(i)}setHill(t){if(!this.hillFlag||this._hc===t)return;this._hc=t;let e=this.hillFlag.position.clone();this.S.remove(this.hillFlag),this.hillFlag=this.flagMesh(t||"#8f8468","\u4E18",1.25),this.hillFlag.position.copy(e),this.S.add(this.hillFlag)}castle(){let t=this.S,e=Ye(5),n=ds(256,256,(_,T,S)=>{_.fillStyle="#7b705c",_.fillRect(0,0,T,S);for(let A=0;A<8;A++)for(let I=-1;I<5;I++){let C=.86+e()*.28;_.fillStyle=`rgb(${156*C|0},${143*C|0},${118*C|0})`,_.fillRect(I*64+A%2*32+2,A*32+2,60,28),_.fillStyle="rgba(247,235,205,.18)",_.fillRect(I*64+A%2*32+2,A*32+2,60,4)}for(let A=0;A<60;A++)_.fillStyle=`rgba(70,72,50,${e()*.22})`,_.beginPath(),_.ellipse(e()*T,e()*S,4+e()*16,3+e()*22,0,0,7),_.fill()},1),i=new Ke({map:n}),r=8.25,o=this.WH=.62,a=.72,l=(_,T,S,A,I,C)=>{let L=new Vt(_,T,S),N=L.attributes.uv,B=L.attributes.normal;for(let V=0;V<N.count;V++){let G=Math.abs(B.getX(V))>.5?S:_,q=Math.abs(B.getY(V))>.5?S:T;N.setXY(V,N.getX(V)*G*1.1,N.getY(V)*q*1.1)}let U=new jt(L,i);return U.position.set(A,I,C),U.castShadow=U.receiveShadow=!0,t.add(U),U},c=-5.5,u=11.5,d=2.15,h=3.92;l(a,o+.3,d-c,r,o/2-.15,(c+d)/2),l(a,o+.3,u-h,r,o/2-.15,(h+u)/2);for(let _=c;_<u;_+=.26)_>d-.1&&_<h-.1||l(.1,.15,.15,r-a/2+.05,o+.07,_);l(a+.22,.98,.3,r,.42,d-.02),l(a+.22,.98,.3,r,.42,h+.02),l(a+.22,.24,h-d+.3,r,.94,(d+h)/2);for(let _=d;_<=h;_+=.24)l(.09,.13,.14,r-a/2-.06,1.12,_);let f=[],p="#5a5148",v="#6e3a2c",m=(_,T,S)=>f.push({g:_,c:T,m:S}),g=(d+h)/2;m(new Vt(.5,.36,1.25),"#8a7a5c",O(r,1.24,g));for(let _ of[-.6,-.2,.2,.6])m(new Le(.03,.03,.38,6),v,O(r-.3,1.24,g+_));let E=this.roof(1.05,1.85,.34,p);m(E.g,p,O(r,1.42,g)),m(new Vt(.05,.05,1.05),"#4d3d2e",O(r,1.77,g));for(let _ of[xe(8,1)[1]-.55,xe(8,6)[1]+.62])l(a+.3,1,.85,r,.4,_),m(new Vt(.55,.3,.55),"#8a7a5c",O(r,1.05,_)),m(this.roof(1,1,.32,p).g,p,O(r,1.2,_));let w=[[10.6,-1.6,.9],[12.9,-.9,1.1],[13.6,1.6,1.2],[13.4,4.4,1],[12.6,7.6,1.1],[10.4,8,.9],[15.4,2.9,1.7],[15.2,-1.6,1.1],[15.6,6.4,1.2],[11.7,-3.1,1],[11.6,.2,.7],[11.9,6.1,.75],[14.4,-3.2,1.1],[17.2,.6,1.2],[17.4,4.9,1.3],[13.9,9.2,1.1],[9.7,-2.7,.7],[9.6,9,.75],[16.8,8.4,1.1]];for(let[_,T,S]of w){let A=this.h(_,T);m(new Vt(.7*S,.42*S,1*S),"#a08e6c",O(_,A+.2*S,T)),m(new Vt(.72*S,.05*S,1.02*S),v,O(_,A+.4*S,T)),m(this.roof(1.08*S,1.42*S,.34*S,p).g,(_*7|0)%2?"#5d554b":"#66594a",O(_,A+.42*S,T))}let b=new Ke({vertexColors:!0,side:Ee});b.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <color_fragment>",`#include <color_fragment>
 if(diffuseColor.r<.16&&diffuseColor.g>.06){ float w=.5+.5*sin((abs(vNormal.x)>abs(vNormal.z)?vWp.z:vWp.x)*95.); float hh=.5+.5*sin(vWp.y*120.); diffuseColor.rgb*=.62+.6*w*(.75+.25*hh); }`)};let y=new jt(bi(f),b);y.castShadow=y.receiveShadow=!0,t.add(y);let M=ds(128,128,(_,T,S)=>{_.fillStyle="#5a3a28",_.fillRect(0,0,T,S);for(let A=0;A<6;A++)_.fillStyle="rgba(0,0,0,.28)",_.fillRect(A*22,0,2,S);_.fillStyle="#3b3a34";for(let A of[18,60,102])_.fillRect(0,A,T,9);_.fillStyle="#c6a559";for(let A=10;A<T;A+=22)for(let I of[22,64,106])_.beginPath(),_.arc(A,I,3,0,7),_.fill()});this.doors=[-1,1].map(_=>{let T=new $e,S=(h-d-.28)/2,A=new jt(new Vt(.09,.8,S),new Ke({map:M}));return A.position.set(0,.4,-_*S/2),A.castShadow=A.receiveShadow=!0,T.add(A),T.position.set(r-.12,0,g+_*S),T.s=_,t.add(T),T});let x=_=>{let T=this.flagMesh(this.o.color(this.o.dO),"",1.1);T.position.set(r,1.72,g+_),t.add(T)};x(-.45),x(.45)}burn(t){if(!this.o.siege||!this.fire)return;let e=this.fireSpots,n=this.env.uTime.value;for(let i=0;i<t&&this.fireN<e.length;i++){let[r,o,a,l]=e[this.fireN++];this.fire.add(r,o,a,l,n+i*.16+Math.random()*.2)}this.glow||(this.glow=new ss("#ff8a3a",0,9,1.4),this.glow.position.set(8.6,1.7,3),this.S.add(this.glow)),this.glowK=Math.min(1,this.fireN/12)}gateHit(){if(this.burn(2),!this.doors)return;let t=this.now;this.tweens.push(e=>{let n=(e-t)/420,i=n<1?Math.sin(n*28)*(1-n)*.05:0;return this.doors.forEach(r=>r.rotation.y=i*r.s),n<1})}gateBreak(){if(this.burn(8),!this.doors)return;let t=this.now;this.tweens.push(e=>{let n=ge((e-t)/650,0,1),i=n*n;return this.doors.forEach(r=>{r.rotation.y=-r.s*i*1,r.rotation.z=-i*1.42,r.position.y=.05*i}),n<1})}hexes(){let t=[],e=[],n=[];this.cellV=[];let i=l=>Math.PI/6+l*Math.PI/3,r=1/Math.sqrt(3),o=0;for(let l=0;l<Kd;l++)for(let c=0;c<Nl;c++){let[u,d]=xe(c,l),h=this.o.siege&&this.o.cells[c+","+l]==="W",f=o,p=(w,b)=>(h?this.WHv():this.hxY?this.hxY(w,b):this.h(w,b))+.022,v=(w,b)=>(e.push(w,p(w,b),b),o++),m=v(u,d),g=[.45,.86,.86,.95].map(w=>{let b=[];for(let y=0;y<6;y++)for(let M=0;M<3;M++){let x=i(y),_=i(y+1),T=M/3;b.push(v(u+r*w*Wt(Math.cos(x),Math.cos(_),T),d+r*w*Wt(Math.sin(x),Math.sin(_),T)))}return b}),E=18;for(let w=0;w<E;w++){let b=(w+1)%E;n.push(m,g[0][b],g[0][w]);for(let[y,M]of[[0,1],[2,3]])n.push(g[y][w],g[y][b],g[M][w],g[y][b],g[M][b],g[M][w])}this.cellV.push({s:f,fill:37,all:o-f})}let a=new ue;a.setAttribute("position",new Ct(e,3)),this.hc=new _e(new Float32Array(o*4),4),this.hc.setUsage(Vi),a.setAttribute("color",this.hc),a.setIndex(n),this.hm=new jt(a,new mn({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ee,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.hm.renderOrder=2,this.hm.frustumCulled=!1,this.S.add(this.hm)}WHv(){return .62}paint(t){let e=this.constructor.HL;this.cellV.forEach((n,i)=>{let r=i%Nl+","+Math.floor(i/Nl),o=e[t[r]]||e._;for(let a=0;a<n.all;a++){let c=a<n.fill?o[0]:o[1];this.hc.array.set(c,(n.s+a)*4)}}),this.hc.needsUpdate=!0}addUnit(t){let e=this.mob,n=t.type==="cav",i=n?e?4:6:e?8:12,r=n?e?2:3:4,o=Math.ceil(i/r),a=Ye(t.id.charCodeAt(0)*31+t.id.charCodeAt(1)*7+3),l=[];for(let f=0;f<i;f++){let p=f%r,v=Math.floor(f/r),m=Math.min(r,i-v*r);l.push({a:(p-(m-1)/2)*(n?.34:.215)+(a()-.5)*.06,b:(v-(o-1)/2)*(n?.38:.26)*-1+(a()-.5)*.06,ph:a()*10,k:.95+a()*.1,d:a(),alive:!0})}let c=t.oid+t.type;if(!this.flocks[c]){let f=this.flocks[c]=new Eh(Dv(t.oid,t.type,this.o.imgUrl),170,{...this.env,team:new j(this.o.color(t.oid)).lerp(new j("#777777"),.3),line:new j(this.o.color(t.oid)).lerp(new j("#0d0a08"),.8)});this.S.add(f.sh,f.body)}let[u,d]=xe(t.x,t.y),h=this.units[t.id]={s:t,key:c,men:l,x:u,z:d,face:t.face,fa:t.face*Math.PI/3,mode:"idle",t0:0,off:[0,0],flag:null,cav:n,size:n?1.3:t.type==="bow"?.95:1.19,foot:n?.094:.05};h.flag=this.flagMesh(this.o.color(t.oid),t.hero?"\u5C07":"",t.hero?1.12:.8),this.S.add(h.flag);{let f=new Ur(.5,32);f.rotateX(-Math.PI/2);let p=h.base=new jt(f,new mn({color:this.o.color(t.oid),transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30}));p.renderOrder=2,this.S.add(p);let v=new qr(.455,.52,40);v.rotateX(-Math.PI/2);let m=new jt(v,new mn({color:new j(this.o.color(t.oid)).multiplyScalar(1.25),transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-34}));m.renderOrder=2,m.position.y=.004,p.add(m)}return h}ground0(t,e,n){return this.o.siege&&t>7.86&&t<8.64?Math.abs(e-3.035)>.9?this.WHv():.02:this.h(t,e)}sync(t,e,n){for(let i of t){let r=this.units[i.id];if(!r){if(i.n<=0)continue;r=this.addUnit(i)}if(!r.walking&&i.n>0){let[c,u]=xe(i.x,i.y);Math.hypot(c-r.x,u-r.z)>.01&&(r.rout0!==i.routed&&i.routed?this.glide(r,c,u,520):this.o.phase&&this.o.phase()==="deploy"?this.glide(r,c,u,260):this.glide(r,c,u,420))}r.rout0=i.routed,r.face=i.face;let o=i.n<=0?0:Math.max(1,Math.ceil(r.men.length*i.n/i.n0)),a=r.men.filter(c=>c.alive).length,l=r.men.filter(c=>c.alive).sort((c,u)=>u.b-c.b+(c.d-u.d)*.25);for(;a>o;){let c=l.shift();c.alive=!1,a--,this.fall(r,c)}i.n<=0&&!r.gone&&(r.gone=!0,this.S.remove(r.flag),this.S.remove(r.base)),r.cur=e===i,r.sel=n===i}}glide(t,e,n,i){let r=t.x,o=t.z,a=this.now;t.walking=!0,t.mode="walk",this.tweens.push(l=>{let c=ge((l-a)/i,0,1);return t.x=Wt(r,e,c),t.z=Wt(o,n,c),c>=1&&(t.walking=!1,t.mode==="walk"&&(t.mode="idle")),c<1})}walk(t,e,n,i){let r=this.units[t.id];if(!r)return i();let o=[[r.x,r.z],...e.map(u=>xe(...u.split(",").map(Number)))],a=this.now,l=n*e.length;r.walking=!0,r.mode="walk";let c=-1;this.tweens.push(u=>{let d=ge((u-a)/l,0,1)*(o.length-1),h=Math.min(o.length-2,Math.floor(d)),f=d-h;return r.x=Wt(o[h][0],o[h+1][0],f),r.z=Wt(o[h][1],o[h+1][1],f),r.face=(Math.round(Math.atan2(-(o[h+1][1]-o[h][1]),o[h+1][0]-o[h][0])/(Math.PI/3))%6+6)%6,Math.random()<(r.cav?.7:.3)&&this.puff(r.x+(Math.random()-.5)*.6,r.z+(Math.random()-.5)*.4,r.cav?2:1,this.M.dirt,.9),c!==h&&(c=h),d>=o.length-1?(r.walking=!1,r.mode="idle",i(),!1):!0})}fall(t,e){let n=this.manPos(t,e);this.dead.length>(this.mob?60:140)&&this.dead.shift(),this.dead.push({key:t.key,x:n[0]+(Math.random()-.5)*.3,y:n[1],z:n[2]+(Math.random()-.5)*.24,t0:this.now+e.d*260,dir:(t.lastHit||1)*(e.d<.8?1:-1),flip:n[3],size:t.size*e.k,foot:t.foot,fr:7})}clash(t,e,n,i,r){let o=this.units[t.id],a=this.units[e.id];if(!o||!a)return r();let l=Math.hypot(a.x-o.x,a.z-o.z)||1,c=[(a.x-o.x)/l,(a.z-o.z)/l],u=this.now;o.mode="fight",a.mode=a.s.routed?"flee":"fight",o.dir=c,a.dir=[-c[0],-c[1]],a.lastHit=c[0]>=0?-1:1,o.fT=a.fT=u,o.lead=!0,a.lead=!1;let d=o.cav?.62:.42,h=!1;this.tweens.push(f=>{let p=(f-u)/n,v;p<.12?v=-.06*(p/.12):p<.36?v=Wt(-.06,d,Ot(.12,.36,p)):p<.74?v=d+Math.sin(p*40)*.015:v=d*(1-Ot(.74,1,p)),o.off=[c[0]*v,c[1]*v];let m=p>.36?(i?.26:.14)*(1-Ot(.62,1,p))*Ot(.36,.44,p):0;if(a.off=[c[0]*m,c[1]*m],p>.34&&!h){h=!0;let g=Wt(o.x,a.x,.62),E=Wt(o.z,a.z,.62);this.puff(g,E,i?16:9,this.M.dirt,1.3),this.ink(g,E,c,i?16:9),this.shake(i?.09:.045,i?220:140),r()}if(h&&p<.74&&Math.random()<.25){let g=Wt(o.x,a.x,.6)+(Math.random()-.5)*.5,E=Wt(o.z,a.z,.6)+(Math.random()-.5)*.5;Math.random()<.5?this.spark(g,E):this.puff(g,E,1,this.M.dirt,.8)}return p>=1?(o.off=[0,0],a.off=[0,0],o.mode=a.mode="idle",!1):!0})}ram(t,e){let n=this.units[t.id];if(!n)return e();let i=this.now,r=!1;n.mode="fight",n.fT=i,n.dir=[1,0],n.lead=!0,this.tweens.push(o=>{let a=(o-i)/680;return n.off=[a<.25?-.12*a/.25:a<.45?Wt(-.12,.3,Ot(.25,.45,a)):.3*(1-Ot(.55,1,a)),0],a>.45&&!r&&(r=!0,e()),a>=1?(n.off=[0,0],n.mode="idle",!1):!0})}arrows(t,e,n,i){let r=this.units[t.id],o=this.units[e.id];if(!r||!o)return i();r.mode="shoot",r.fT=this.now;let a=r.men.filter(u=>u.alive),l=this.mob?14:28,c=this.now+150;for(let u=0;u<l;u++){let d=a[u%a.length],h=this.manPos(r,d),f=o.x+(Math.random()-.5)*.85,p=o.z+(Math.random()-.5)*.7;this.arr.push({hot:this.o.siege&&r.s.side!=="R"&&u%3===0,x0:h[0],y0:h[1]+.42,z0:h[2],x1:f,z1:p,y1:this.ground0(f,p)+.02,h:.7+Math.random()*.5+Math.hypot(f-h[0],p-h[2])*.14,t0:c+Math.random()*150,T:n,stuck:0})}this.arr.length>420&&this.arr.splice(0,this.arr.length-420),setTimeout(()=>{this.dis||(o.lastHit=o.x>=r.x?-1:1,o.off=[0,0],this.puff(o.x,o.z,5,this.M.dirt,.8),this.o.siege&&r.s.side!=="R"&&this.fireN<7&&this.burn(1),i())},150+n+110),setTimeout(()=>{r.mode==="shoot"&&(r.mode="idle")},150+n+200)}manPos(t,e){let n=t.fa,i=Math.cos(n),r=-Math.sin(n),o=e.b*i-e.a*r,a=e.b*r+e.a*i,l=t.x+o+t.off[0],c=t.z+a*.92+t.off[1],u=this.ground0(l,c);return this.o.siege&&t.s&&this.o.cells[t.s.x+","+t.s.y]==="W"&&!t.walking&&(u=this.WHv()),[l,u,c,Math.cos(t.fa)<-.08?-1:1]}fxInit(){let t=this.fxN=this.mob?260:520,e=ds(64,64,c=>{let u=c.createRadialGradient(32,32,2,32,32,31);u.addColorStop(0,"rgba(255,255,255,1)"),u.addColorStop(.5,"rgba(255,255,255,.5)"),u.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=u,c.fillRect(0,0,64,64)}),n=new ue;this.pp=new Float32Array(t*3),this.pc=new Float32Array(t*4),this.ps=new Float32Array(t),n.setAttribute("position",new _e(this.pp,3)),n.setAttribute("aC",new _e(this.pc,4)),n.setAttribute("aS",new _e(this.ps,1)),this.pg=n,this.uPx={value:800};let i=new ye({transparent:!0,depthWrite:!1,uniforms:{map:{value:e},uPx:this.uPx},vertexShader:"attribute vec4 aC; attribute float aS; varying vec4 vC; uniform float uPx; void main(){ vC=aC; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=aS*uPx/-mv.z; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform sampler2D map; varying vec4 vC; void main(){ float a=texture2D(map,gl_PointCoord).r*texture2D(map,gl_PointCoord).a; gl_FragColor=vec4(vC.rgb,vC.a*a);
#include <colorspace_fragment>
}`}),r=new Lr(n,i);if(r.frustumCulled=!1,r.renderOrder=6,this.S.add(r),this.pt=[],this.pi=0,this.wx.k==="rain"){let c=Uv(this)?350:800,u=new Float32Array(c*6),d=.12;for(let p=0;p<c;p++){let v=Math.random()*19-3.5,m=Math.random()*6,g=Math.random()*12-3;u.set([v,m,g,v+d*.35,m+.34,g],p*6)}let h=new ue;h.setAttribute("position",new _e(u,3));let f=new zs({color:"#dfe6e6",transparent:!0,opacity:.34,depthWrite:!1,fog:!1});this.rain=[0,3,6].map(p=>{let v=new Ir(h,f);return v.position.y=p,v.frustumCulled=!1,this.S.add(v),v}).slice(0,2)}for(let c=0;c<t;c++)this.pt.push(null);let o=bi([{g:new Vt(.2,.009,.009),c:"#3a2f22"},{g:new Vt(.045,.035,.004),c:"#d8cdb4",m:O(-.08,0,0)},{g:new Vt(.045,.004,.035),c:"#d8cdb4",m:O(-.08,0,0)},{g:new Tn(.011,.04,4),c:"#55504a",m:O(.11,0,0,0,0,-Math.PI/2)}]);this.arrM=new yn(o,new Ke({vertexColors:!0}),440),this.arrM.count=0,this.arrM.frustumCulled=!1,this.S.add(this.arrM),this.arr=[];let a=this.mob?26:60;this.amb=[];let l={dust:["#d9c49a",.05],leaf:["#7a5f35",.07],mist:["#d3d0b4",1.5],snow:["#ffffff",.06],petal:["#f1c9cf",.06]}[this.M.drift];for(let c=0;c<(this.M.drift==="mist"?a*.5:this.M.drift==="snow"?a*3:a);c++)this.amb.push({x:Math.random()*18-3,y:Math.random()*2.6,z:Math.random()*11-2,c:new j(l[0]),s:l[1]*(.6+Math.random()*.8),v:(.25+Math.random()*.5)*(this.wx.k==="wind"?4.5*this.wx.dir:1),p:Math.random()*6})}emit(t){this.pt[this.pi]=t,this.pi=(this.pi+1)%(this.fxN-this.amb.length-2)}puff(t,e,n,i,r){let o=this.ground0(t,e),a=new j(i);for(let l=0;l<n;l++)this.emit({x:t+(Math.random()-.5)*.5,y:o+.05,z:e+(Math.random()-.5)*.35,vx:(Math.random()-.5)*.5,vy:.15+Math.random()*.35,vz:(Math.random()-.5)*.3,g:0,c:a,s:.18*r,gs:.55*r,a:.42,t0:this.now,T:650+Math.random()*450})}ink(t,e,n,i){let r=this.ground0(t,e)+.28;for(let o=0;o<i;o++){let a=new j(o%3?"#4a1f18":"#8c2f24");this.emit({x:t,y:r+(Math.random()-.5)*.25,z:e,vx:n[0]*(.4+Math.random()*1.4)+(Math.random()-.5)*.7,vy:.4+Math.random()*1.1,vz:n[1]*(.4+Math.random())+(Math.random()-.5)*.7,g:4.2,c:a,s:.05+Math.random()*.05,gs:0,a:.9,t0:this.now,T:480})}}spark(t,e){let n=this.ground0(t,e)+.4;for(let i=0;i<3;i++)this.emit({x:t,y:n,z:e,vx:(Math.random()-.5)*2,vy:Math.random()*1.4,vz:(Math.random()-.5)*2,g:5,c:new j("#ffe2a0"),s:.045,gs:0,a:1,t0:this.now,T:230})}shake(t,e){matchMedia("(prefers-reduced-motion:reduce)").matches||(this.shk=t,this.shT=this.now+e,this.shD=e)}resize(){let t=this.host.clientWidth||10,e=this.host.clientHeight||10;this.w=t,this.hh=e,this.R.setSize(t,e,!1),this.cam.aspect=t/e;let n=Math.tan(cs.degToRad(17.5)),i=this.mob&&t<e*1.2?7.4:13.7,r=6.6*Math.sin(this.el)+1.7;this.d0=Math.max(i/(2*n*this.cam.aspect),r/(2*n))+.9,this.cam.updateProjectionMatrix(),this.uPx.value=e*this.R.getPixelRatio()/(2*n),this.fxN&&this.flocks&&this.cam.matrixWorld&&this.draw()}focus(t,e){if(!this.mob&&!e&&this.zoom<1.15)return;let[n,i]=xe(t.x,t.y),r=[ge(n+(this.mob?t.side==="R"?-1.1:t.side==="L"?1.1:0:0),2.6,9.2),ge(i*.45+qe*.55,2,4.2)];this._f=r,this.zg||(this.goal=r)}view(t,e,n,i){this.goal=[e,n],this.zg=i,clearTimeout(this._vz),this._vz=setTimeout(()=>{this.zg=null,this.mob?this._f&&(this.goal=this._f):this.goal=this.zoom<1.15?[sn,qe+.15]:null},t)}controls(){let t=this.R.domElement;t.style.touchAction="none";let e=new Map,n=0,i=0,r=!1,o=l=>{let c=t.getBoundingClientRect();return[l.clientX-c.left,l.clientY-c.top]};t.addEventListener("pointerdown",l=>{e.set(l.pointerId,o(l)),e.size===1&&(n=0),r=l.button===2;try{t.setPointerCapture(l.pointerId)}catch{}if(e.size===2){let[c,u]=[...e.values()];i=Math.hypot(c[0]-u[0],c[1]-u[1]),n=99}}),t.addEventListener("pointermove",l=>{let c=o(l),u=e.get(l.pointerId);if(!u){if(l.pointerType==="mouse"){let p=this.pick(...c);p!==this.hk&&(this.hk=p,this.o.onHover(p))}return}let d=c[0]-u[0],h=c[1]-u[1];if(n+=Math.abs(d)+Math.abs(h),e.set(l.pointerId,c),n<8)return;if(e.size===2){let[p,v]=[...e.values()],m=Math.hypot(p[0]-v[0],p[1]-v[1]);i&&(this.zoom=ge(this.zoom*m/i,.54,2.2)),i=m;return}if(this.goal=null,r){this.az=ge(this.az+d*.003,this.az0-.18,this.az0+.18);return}let f=this.d0/this.zoom*Math.tan(cs.degToRad(17.5))*2/this.hh;this.tgt.x=ge(this.tgt.x-d*f,1,10.5),this.tgt.z=ge(this.tgt.z-h*f/Math.sin(this.el),.4,6)});let a=l=>{let c=e.get(l.pointerId);if(e.delete(l.pointerId),i=0,c&&n<8&&l.type==="pointerup"&&l.button!==2){let u=this.pick(...c);u&&this.o.onPick(...u.split(",").map(Number))}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("pointerleave",l=>{l.pointerType==="mouse"&&!e.size&&(this.hk=null,this.o.onHover(null))}),t.addEventListener("contextmenu",l=>l.preventDefault()),t.addEventListener("wheel",l=>{l.preventDefault(),this.zoom=ge(this.zoom*Math.exp(-l.deltaY*.0011),this.pl?1:.85,this.pl?2.4:1.9)},{passive:!1})}reset(){if(this.az=this.az0,this.mob&&this.w<this.hh*1.2){let t=this.zoom>.7;this.zoom=t?.56:1,this.goal=t?[sn,qe+.15]:null,t||(this.tgt.x=this.o.siege?3.2:3)}else this.zoom=1,this.goal=[sn,qe+.15]}pick(t,e){let n=new F(t/this.w*2-1,-(e/this.hh)*2+1,.5).unproject(this.cam).sub(this.cam.position).normalize(),i=this.cam.position,r=0,o,a;for(let f=0;f<6;f++){let p=(r-i.y)/n.y;o=i.x+n.x*p,a=i.z+n.z*p,r=this.ground0(o,a)}let l=null,c=.62;for(let f=0;f<Kd;f++)for(let p=0;p<Nl;p++){let[v,m]=xe(p,f),g=Math.hypot(v-o,m-a);g<c&&(c=g,l=p+","+f)}if(l&&(f=>Object.values(this.units).some(p=>p.s.n>0&&p.s.x+","+p.s.y===f))(l))return l;let d=null,h=1e9;for(let f of Object.values(this.units)){if(f.s.n<=0)continue;let p=this.project(f.x,f.z,0),v=this.project(f.x,f.z,f.cav?.78:.6),m=this.pxHex*.36;t>p[0]-m&&t<p[0]+m&&e<p[1]&&e>v[1]&&-p[1]<h&&(h=-p[1],d=f)}return d&&!(l&&this.o.isOpen(l))?d.s.x+","+d.s.y:l}project(t,e,n){let i=new F(t,this.ground0(t,e)+(n||0),e).project(this.cam);return[(i.x+1)/2*this.w,(1-i.y)/2*this.hh]}cell(t,e,n){return this.project(...xe(t,e),n)}loop(t){this.dis||(this.raf=requestAnimationFrame(this.loop),this.step(t))}step(t){let e=t-this.last;!this.low&&!document.hidden&&(this.lag=(this.lag||16)*.93+Math.min(e,300)*.07,this.lagN=(this.lagN||0)+1,this.lagN>45&&this.lag>48&&(this.low=!0,this.R.setPixelRatio(1),this.resize(),this.sun.shadow.autoUpdate=!1));let n=Math.min(60,e)/1e3;this.last=t,this.now=t,this.env.uTime.value=t/1e3;let i=this.tweens;this.tweens=[];for(let y of i)y(t)&&this.tweens.push(y);this.goal&&(this.tgt.x+=(this.goal[0]-this.tgt.x)*Math.min(1,n*4),this.tgt.z+=(this.goal[1]-this.tgt.z)*Math.min(1,n*4)),this.zg?this.zv=(this.zv||1)+(this.zg-(this.zv||1))*Math.min(1,n*7):this.zv=(this.zv||1)+(1-(this.zv||1))*Math.min(1,n*4);let r=this.pl?this.d0:this.d0/(this.zoom*this.zv),o=0,a=0;if(t<this.shT){let y=(this.shT-t)/this.shD;o=Math.sin(t*.09)*this.shk*y,a=Math.cos(t*.12)*this.shk*y*.7}let l=Math.cos(this.el),c=Math.sin(this.el),u=this.pl?this.pl.x:this.tgt.x+o,d=this.pl?this.pl.z:this.tgt.z;this.pl&&(a=0),this.cam.position.set(u+Math.sin(this.az)*l*r,c*r+a,d+Math.cos(this.az)*l*r),this.cam.lookAt(u,.1+a*.5,d),this.cam.updateMatrixWorld(),this.pl&&this.lens(o);let h=this.cam.matrixWorld.elements;this.env.uR.value.set(h[0],0,h[2]).normalize();let f=new F(h[4],h[5],h[6]);this.env.uU.value.set(0,1,0).lerp(f,.62).normalize(),this.S.fog.near=r+(this.M.fogN-13)*.6+1.5,this.S.fog.far=r+(this.M.fogF-20)*.75+2,this.env.uFr.value.set(this.S.fog.near,this.S.fog.far),this.pxHex=this.uPx.value/this.R.getPixelRatio()/r;for(let y in this.flocks)this.flocks[y].begin();for(let y in this.units){let M=this.units[y];if(M.gone)continue;let x=M.face*Math.PI/3-M.fa;for(;x>Math.PI;)x-=2*Math.PI;for(;x<-Math.PI;)x+=2*Math.PI;M.fa+=x*Math.min(1,n*9);let _=this.flocks[M.key],T=M.s,S=M.cav;for(let I of M.men){if(!I.alive)continue;let[C,L,N,B]=this.manPos(M,I),U=4,V=0,G=M.s.acted&&!M.cur?.9:1,q=t*.001+I.ph,it=M.size*I.k,at=0;if(T.stun&&T.stun>=this.o.round()&&(G=.7),M.mode==="walk")U=Math.floor(q*(S?11:8.5))%4,L+=Math.abs(Math.sin(q*(S?17:13)))*(S?.045:.02),at=S?.08:.03,T.routed&&(B=T.side==="L"?-1:1);else if(M.mode==="fight"){let Pt=t-M.fT,Z=I.d*160;M.dir&&(B=M.dir[0]>=-.05?1:-1);let lt=Math.sin((t+I.ph*300)*.018);U=M.lead&&Pt<260+Z?S?Math.floor(q*11)%4:Math.floor(q*9)%4:lt>-.1?5:S?6:4,C+=(M.dir?M.dir[0]:0)*lt*.05,N+=Math.sin(q*14)*.02}else if(M.mode==="shoot"){let Pt=t-M.fT-I.d*70;U=Pt<140?5:Pt<330?6:4}else V=Math.sin(q*1.5)*.012,T.defending&&(U=S||T.type==="spear"?4:5),T.mo<30&&(C+=Math.sin(q*9)*.012,G*=.93),T.routed&&(U=Math.floor(q*3)%4,G*=.85),S&&Math.sin(q*.7)>.985&&(U=6),M.cur&&T.mo>=80&&!S&&Math.sin(q*3)>.6&&(L+=.02);_.add(C,L-M.foot,N,U,B,it,G*(.93+I.k*.07),V*B,1,at)}if(M.men.some(I=>I.alive)){let I=M.men.find(U=>U.alive),C=Math.cos(M.fa)<-.08?1:-1,L=M.x+C*.3+M.off[0],N=M.z-.2+M.off[1],B=this.o.cells[T.x+","+T.y]==="W"&&!M.walking&&this.o.siege?this.WHv():this.ground0(L,N);{let U=M.x+M.off[0],V=M.z+M.off[1],q=this.o.cells[T.x+","+T.y]==="W"&&!M.walking&&this.o.siege?this.WHv():Math.max(this.ground0(U,V),this.ground0(U-.3,V),this.ground0(U+.3,V),this.ground0(U,V-.3));M.base.position.set(U,q+.03,V),M.base.visible&&(M.base.material.opacity=M.cur?.55:.3)}M.flag.position.set(L,B-(T.routed?.25:0),N),M.flag.rotation.z=T.routed?.45:Math.sin(t*.0016+M.x)*.02,M.flag.cloth.rotation.y=this.wx.k==="wind"&&this.wx.dir<0?Math.PI+.25:-.25}}{let y=0;for(let M in this.units){let x=this.units[M];y<10&&this.uPos.value[y++].set(x.gone?99:x.x,x.gone?99:x.z)}for(;y<10;)this.uPos.value[y++].set(99,99)}this.dead=this.dead.filter(y=>t-y.t0<1700);for(let y of this.dead){let M=ge((t-y.t0)/380,0,1);if(t<y.t0){this.flocks[y.key].add(y.x,y.y-y.foot,y.z,y.fr,y.flip,y.size,.95,0,1,0);continue}let x=t-y.t0,_=M*M,T=1-Ot(800,1650,x);this.flocks[y.key].add(y.x+y.dir*_*.06,y.y-y.foot*(1-_)+.02,y.z,y.fr,y.flip,y.size*(1-.12*_),Wt(.95,.8,Math.min(1,x/1500)),-y.dir*_*1.5,T,0)}for(let y in this.flocks)this.flocks[y].end();let p=new Jt,v=new F,m=new Xe,g=new F(1,0,0),E=new F(1.25,1.25,1.25),w=new F,b=0;this.arr=this.arr.filter(y=>!(y.stuck&&t-y.stuck>9e3));for(let y of this.arr){let M=ge((t-y.t0)/y.T,0,1);if(t<y.t0)continue;let x=A=>[Wt(y.x0,y.x1,A),Wt(y.y0,y.y1,A)+y.h*4*A*(1-A),Wt(y.z0,y.z1,A)],_=x(M),T=x(Math.max(0,Math.min(M,.985)-.015)),S=x(Math.min(M,.985));w.set(S[0]-T[0],S[1]-T[1],S[2]-T[2]).normalize(),m.setFromUnitVectors(g,w),M>=1&&!y.stuck&&(y.stuck=t),v.set(_[0]-w.x*.06*(M>=1?1:0),_[1]-w.y*.06*(M>=1?1:0),_[2]),p.compose(v,m,E),b<440&&this.arrM.setMatrixAt(b++,p),y.hot&&!y.stuck&&Math.random()<.6&&this.emit({x:_[0],y:_[1],z:_[2],vx:0,vy:.2,vz:0,g:0,c:new j(Math.random()<.5?"#ffb648":"#ff7a26"),s:.11,gs:-.05,a:.95,t0:this.now,T:260})}this.arrM.count=b,this.arrM.instanceMatrix.needsUpdate=!0;for(let y=0;y<this.fxN;y++){this.ps[y]=0;let M=this.pt[y];if(!M)continue;let x=(t-M.t0)/M.T;if(x>=1){this.pt[y]=null;continue}let _=(t-M.t0)/1e3;this.pp[y*3]=M.x+M.vx*_,this.pp[y*3+1]=Math.max(-.1,M.y+M.vy*_-.5*M.g*_*_),this.pp[y*3+2]=M.z+M.vz*_,this.pc.set([M.c.r,M.c.g,M.c.b,M.a*(1-x)],y*4),this.ps[y]=M.s+M.gs*x}if(this.amb.forEach((y,M)=>{let x=this.fxN-1-M;if(x<0)return;let _=t/1e3,T=this.M.drift==="mist",S=this.M.drift==="snow",A=((y.x+_*y.v*(T?.25:S?.6:1)+3)%18+18)%18-3,I=S?((y.y-_*.5)%2.6+2.6)%2.6:T?.18+y.y*.08:.2+y.y*.55+Math.sin(_*1.3+y.p)*.2;this.pp[x*3]=A,this.pp[x*3+1]=I,this.pp[x*3+2]=y.z+Math.sin(_*.7+y.p)*.3,this.pc.set([y.c.r,y.c.g,y.c.b,T?.13:S?.85:.55],x*4),this.ps[x]=y.s}),this.pg.attributes.position.needsUpdate=this.pg.attributes.aC.needsUpdate=this.pg.attributes.aS.needsUpdate=!0,this.glow&&(this.glow.intensity=this.glowK*(9+Math.sin(t*.013)*1.6+Math.sin(t*.031)*1.2)),this.fireN&&Math.random()<.5){let y=this.fireSpots[Math.random()*this.fireN|0];this.emit({x:y[0]+(Math.random()-.5)*y[3]*.6,y:y[1]+y[3]*.5,z:y[2],vx:.15+Math.random()*.3,vy:.7+Math.random()*.7,vz:(Math.random()-.5)*.2,g:0,c:new j("#ffae4a"),s:.03+Math.random()*.03,gs:0,a:1,t0:this.now,T:900+Math.random()*700})}this.rain&&this.rain.forEach((y,M)=>{y.position.y=((M*6-t*.011)%12+12)%12-6}),this.o.onFrame&&this.o.onFrame(this),this.draw()}draw(){this.R.render(this.S,this.cam)}dusk(){let t=this.now,e=this.sun.intensity,n=new j("#b0663c"),i=this.sun.color.clone(),r=this.S.fog.color.clone(),o=new j("#8a5a48");this.tweens.push(a=>{let l=ge((a-t)/1400,0,1);return this.sun.color.copy(i).lerp(n,l),this.sun.intensity=e*(1-.45*l),this.S.fog.color.copy(r).lerp(o,l*.7),this.env.uFog.value.copy(this.S.fog.color),this.env.uTint.value.set(...this.M.tint).multiply(new F(1-.1*l,1-.32*l,1-.38*l)),l<1})}dispose(){this.dis=!0,cancelAnimationFrame(this.raf),this.ro.disconnect(),this.S.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material;e.map&&!Object.values(nr).includes(e.map)&&e.map.dispose(),e.dispose()}});for(let t in nr)nr[t].dispose();this.R.dispose(),this.R.forceContextLoss(),this.R.domElement.remove()}},te=(s,t)=>{let e=new j(s);return[e.r,e.g,e.b,t]};wi.HL={_:[te("#494330",0),te("#494330",.1)],move:[te("#6f9a56",.2),te("#e6edc4",.17)],path:[te("#d0af4f",.4),te("#ffe9a8",.95)],attack:[te("#b0392c",.3),te("#e0503c",.95)],current:[te("#e2bd5e",.28),te("#ffd873",1)],flank:[te("#d9a83a",.42),te("#ffd873",1)],rear:[te("#b0392c",.5),te("#ff7a5e",1)],facing:[te("#e2bd5e",.36),te("#ffe9a8",1)],threat:[te("#a8382c",.22),te("#b8483a",.2)],hill:[te("#c6a559",0),te("#c6a559",.55)],deploy:[te("#6f9a56",.17),te("#e6edc4",.38)]};window.Board3D=wi;var jd=.9,qt=Math.sin(jd),Ul=Math.cos(jd),Bl={".":[.05,.05,"#b3ab6c"],s:[.05,.07,"#98a65f"],d:[.07,.12,"#d6b47a"],f:[.07,.08,"#6f7d47"],j:[.06,.07,"#55703f"],h:[.17,.26,"#a39a62"],m:[.62,.75,"#8b806a"],S:[.8,.85,"#a5a49e"],w:[-.005,.05,"#7d8355"],p:[.03,.01,"#a9b35c"],g:[.24,.36,"#94866a"],x:[.12,.1,"#a89670"],",":[.05,.05,"#aeaa6a"],C:[.04,0,"#b8a878"],b:[.03,.02,"#b0a468"],r:[.04,.04,"#97a35f"],R:[.03,.04,"#98a262"],"~":[-.42,.05,"#a89a6c"]},Th=class{constructor(t,e){this.o=e,this.mob=e.mobile,this.U=e.SZ*Math.sqrt(3),this.sea=e.season,this.wx={k:"clear",dir:1};let n=this.R=new js({antialias:!0,alpha:!1});n.setPixelRatio(Math.min(devicePixelRatio||1,this.mob?1.5:1.75)),n.shadowMap.enabled=!0,n.shadowMap.type=Vn,n.toneMapping=Mn,t.prepend(n.domElement),n.domElement.id="map3",this.host=t,this.S=new gi,this.S.background=new j("#7f9a98"),this.cam=new _i(-5,5,5,-5,-60,120),this.env={uTime:{value:0}},this.uIce={value:0},this.hemi=new is("#f1eee2","#8a7a5a",2.1);let i=this.sd=new F(-.62,.66,-.42).normalize(),r=this.sun=new rs("#ffe9c4",2.9);r.castShadow=!0,r.shadow.mapSize.set(this.mob?1024:2048,this.mob?1024:2048),r.shadow.bias=-.0012,r.shadow.normalBias=.03,this.S.add(this.hemi,r,r.target);let o=this.T=e.tiles.map((a,l)=>({i:l,t:a.castle?"C":a.t,x:a.x/this.U,z:a.y/this.U,c:l%e.W,r:Math.floor(l/e.W)}));this.dy=e.SZ*1.5/this.U,this.z0=o[0].z,this.x0=o[0].x,this.links(),this.build(),this.view=[0,0,0,0],this.dirty=!0,this.last=0,this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}at(t,e){let{W:n,H:i}=this.o;return t<0||e<0||t>=n||e>=i?null:this.T[e*n+t]}nb(t){return(t.r&1?[[1,0],[1,-1],[0,-1],[-1,0],[0,1],[1,1]]:[[1,0],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1]]).map(([n,i])=>this.at(t.c+n,t.r+i)).filter(Boolean)}links(){this.seg={};let t=o=>"rRb".includes(o.t),e=o=>o.t==="~",n=new Map,i=this.T.filter(o=>t(o)&&this.nb(o).some(e));for(i.forEach(o=>n.set(o.i,1));i.length;){let o=[];for(let a of i)for(let l of this.nb(a))t(l)&&!n.has(l.i)&&(n.set(l.i,n.get(a.i)+1),o.push(l));i=o}let r=(o,a)=>e(a)||(n.get(a.i)??99)<(n.get(o.i)??99)?1:-1;for(let o of this.T){if(!t(o))continue;let a=this.nb(o),l=a.filter(t),c=l.slice();if(l.length<2){let f=a.filter(e);f.length&&c.push(f[0])}let u=o.t==="R"||o.t==="b"&&a.some(f=>f.t==="R"),d=u?.2:.11,h=[];for(let f of c){let p=f.t==="R"||f.t==="~"||f.t==="b"&&u;h.push([o.x,o.z,(o.x+f.x)/2,(o.z+f.z)/2,d,p?.2:.11,r(o,f)]),e(f)&&h.push([(o.x+f.x)/2,(o.z+f.z)/2,f.x,f.z,.2,.3,1])}c.length||h.push([o.x-.2,o.z,o.x+.2,o.z,d,d,1]),this.seg[o.i]=h}}near(t,e){let n=Math.round((e-this.z0)/this.dy),i=[];for(let r=n-1;r<=n+1;r++){let o=Math.round(t-this.x0-.5*((r%2+2)%2));for(let a=o-1;a<=o+1;a++){let l=this.at(ge(a,0,this.o.W-1),ge(r,0,this.o.H-1));if(!l)continue;let c=this.x0+a+.5*((r%2+2)%2),u=this.z0+r*this.dy,d=(t-c)**2+(e-u)**2;d<1.4&&i.push([l,d])}}return i}sample(t,e){let n=t+(ln(t*1.4+3,e*1.4)-.5)*.5+(ln(t*4.1,e*4.1+2)-.5)*.16,i=e+(ln(t*1.4,e*1.4+9)-.5)*.46+(ln(t*4.1+7,e*4.1)-.5)*.16,r=this.near(n,i),o=0,a=0,l=0,c=null,u=0,d={};for(let[y,M]of r){let x=Math.exp(-M*7.5);l+=x;let _=Bl[y.t]||Bl["."];o+=_[0]*x,a+=_[1]*x,d[y.t]=(d[y.t]||0)+x,x>u&&(u=x,c=y)}if(!l)return{h:-.42,mix:{"~":1},best:null,river:9};o/=l,a/=l;for(let y in d)d[y]/=l;let h=xn(t*2.3+5,e*2.3+1,4),f=1-Math.abs(xn(t*1.5+11,e*1.5+4,4)*2-1),p=o+(a>.3?(f*f-.42)*a*1.25+(h-.5)*a*.5:(h-.47)*a*1.3),v=1-(d["~"]||0);v<.98&&(p=Wt(-.42,Math.max(p,.02),Ot(.34,.62,v+(h-.5)*.16)));let m=9,g=0,E=0,w=new Set;for(let[y]of r){if(w.has(y.i))continue;w.add(y.i);let M=this.seg[y.i];if(M)for(let[x,_,T,S,A,I,C]of M){let L=T-x,N=S-_,B=ge(((n-x)*L+(i-_)*N)/(L*L+N*N||1),0,1),U=Math.hypot(n-x-L*B,i-_-N*B)-Wt(A,I,B)*(.85+h*.35);U<m&&(m=U);let V=Math.hypot(L,N)||1,G=Math.exp(-Math.max(0,U+.2)*9)*(C||1)/V;g+=L*G,E+=N*G}}m<.16&&(p=Wt(-.13,p,Ot(-.05,.16,m)));for(let[y,M]of r)if(y.t==="C"&&M<.3){let x=(t-y.x)**2+(e-y.z)**2;p=Wt(.05,p,Ot(.1,.3,x))}let b=Math.hypot(g,E)||1;return{h:p,mix:d,best:c,river:m,n:h,rd:f,fx:g/Math.max(b,.25),fz:E/Math.max(b,.25)}}build(){let{W:t,H:e}=this.o,n=2.2,i=this.x0-1.2-n,r=this.x0+t+.7+n,o=this.z0-1.2-n,a=this.z0+(e-1)*this.dy+1.2+n,l=this.mob?5.6:9.5,c=Math.round((r-i)*l),u=Math.round((a-o)*l);this.nx=c,this.nz=u,this.gb=[i,r,o,a];let d=new Float32Array((c+1)*(u+1)*3),h=[];this.info=[];let f=0;for(let g=0;g<=u;g++)for(let E=0;E<=c;E++){let w=Wt(i,r,E/c),b=Wt(o,a,g/u),y=this.sample(w,b);this.info.push(y),d[f++]=w,d[f++]=y.h,d[f++]=b/qt}for(let g=0;g<u;g++)for(let E=0;E<c;E++){let w=g*(c+1)+E,b=w+1,y=w+c+1,M=y+1;h.push(w,y,b,b,y,M)}let p=this.g=new ue;p.setAttribute("position",new _e(d,3)),p.setIndex(h),p.computeVertexNormals(),p.setAttribute("color",new _e(new Float32Array(d.length),3));let v=new Float32Array(d.length/3*2);for(let g=0;g<v.length/2;g++)v[g*2]=d[g*3]*.55,v[g*2+1]=d[g*3+2]*.55;p.setAttribute("uv",new _e(v,2));let m=new jt(p,Ll(2.1,.5));m.receiveShadow=m.castShadow=!0,m.frustumCulled=!1,this.S.add(m),this.water(i,r,o,a,c,u),this.castles(),this.paint(),this.trees(),this.life()}water(t,e,n,i,r,o){let a=r+1,l=o+1,c=new Uint16Array(a*l*4),u=Kr.toHalfFloat;this.info.forEach((v,m)=>{c[m*4]=u(-.045-v.h),c[m*4+1]=u(Math.min(v.river,3)),c[m*4+2]=u(v.fx||0),c[m*4+3]=u(v.fz||0)});let d=new xi(c,a,l,_n,ke);d.magFilter=d.minFilter=Je,d.needsUpdate=!0;let h=new De(e-t+30,(i-n)/qt+30,1,1);h.rotateX(-Math.PI/2),h.translate((t+e)/2,-.045,(n+i)/2/qt);let f=new ye({transparent:!0,uniforms:{uTime:this.env.uTime,uIce:this.uIce,uT:{value:d},uB:{value:new Te(t,n,e-t,i-n)},uSun:{value:this.sd}},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uTime; uniform float uIce; uniform sampler2D uT; uniform vec4 uB; uniform vec3 uSun; varying vec2 vP; ${ai}
   void main(){ vec2 uv=vec2((vP.x-uB.x)/uB.z,(vP.y*${qt.toFixed(5)}-uB.y)/uB.w); vec4 q=texture2D(uT,clamp(uv,0.,1.)); float dep=max(q.r,0.); float rv=1.-smoothstep(.02,.30,q.g); if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))){ dep=.37; rv=0.; } if(q.r<-.004&&dep<=0.) discard; vec2 f=q.ba; f*=min(1.,1./max(length(f),.001));
    float t=uTime; vec2 g1=flow(vP*7.,f*1.9,t*.42)*.75+flow(vP*15.,f*3.2,t*.6)*.45; vec2 g2=gr(vP*vec2(1.7,2.6)+vec2(t*.10,t*.16))*.8+gr(vP*vec2(4.6,6.)-vec2(t*.16,-t*.12))*.5+gr(vP*13.+vec2(-t*.3,t*.2))*.25; vec2 g=mix(g2,g1,rv)*(1.-uIce*rv); vec3 N=normalize(vec3(-g.x*.34,1.,-g.y*.34)); vec3 V=vec3(0.,${qt.toFixed(4)},${Ul.toFixed(4)});
    float d1=1.-exp(-dep*30.), d2=smoothstep(.04,.37,dep); vec3 c=mix(vec3(.19,.27,.19),vec3(.045,.145,.135),d1); c=mix(c,vec3(.022,.095,.135),d2); c+=.028*(wv(vP*.55)-.5)*vec3(.6,1.,1.1);
    vec3 R=reflect(-V,N); float fr=.10+.9*pow(1.-max(dot(N,V),0.),2.6); vec3 sky=mix(vec3(.62,.70,.72),vec3(.20,.36,.47),smoothstep(.35,1.,R.y)); c=mix(c,sky,clamp(fr*.85,0.,.62)); float sp=pow(max(dot(normalize(vec3(-.35,.9,.25)*1.+V),N),0.),180.); c+=vec3(1.,.93,.78)*sp*.30;
    float edge=1.-smoothstep(.0,.03,dep); float nz=wv(vP*9.-f*t*1.4+vec2(0.,t*.12)); float foam=edge*smoothstep(.50,.66,nz+.10*sin(dep*260.-t*1.6))*mix(.75,.42,rv); foam+=rv*smoothstep(.66,.80,wv((vP-f*t*.22)*vec2(13.)))*.22*d1; c=mix(c,vec3(.80,.86,.84),clamp(foam,0.,.8));
    float ic=uIce*rv; float ck=smoothstep(.03,.0,abs(n(vP*5.)-.5))+.5*smoothstep(.02,.0,abs(n(vP*11.)-.5)); c=mix(c,mix(vec3(.38,.52,.60)+.10*wv(vP*2.2),vec3(.88,.95,.98),clamp(ck,0.,1.)*.7),ic); gl_FragColor=vec4(c,mix(clamp(d1*1.05+.30+foam,0.,1.),1.,max(d2,ic)));
   #include <colorspace_fragment>
   }`}),p=new jt(h,f);p.frustumCulled=!1,p.renderOrder=1,this.S.add(p)}paint(){let t=this.g.attributes.color.array,e=this.g.attributes.position.array,n=this.g.attributes.normal.array,i=this.sea,r={};for(let p in Bl)r[p]=new j(Bl[p][2]);let o=(p,v,m)=>r[p].lerp(new j(v),m),a=[".",",","s","h","f","j","r","R","b","p","w"];if(i==="\uBD04")for(let p of a)o(p,"#8fa75c",.38);if(i==="\uC5EC\uB984")for(let p of a)o(p,"#6f8a42",.4);if(i==="\uAC00\uC744"){for(let p of[".","s","h","r","R","b"])o(p,"#c29a4a",.5);o("p","#d9b03f",.75),o("f","#a8743a",.45)}if(i==="\uACA8\uC6B8")for(let p of a)o(p,"#a59c80",.5);let l=new j("#eef1f2"),c=new j("#6f6658"),u=new j("#d8c593"),d=new j("#7c7350"),h=new j,f=new j;for(let p=0;p<this.info.length;p++){let v=this.info[p];h.setRGB(0,0,0);for(let T in v.mix)f.copy(r[T]||r["."]),h.r+=f.r*v.mix[T],h.g+=f.g*v.mix[T],h.b+=f.b*v.mix[T];let m=e[p*3],g=v.h,E=e[p*3+2]*qt,w=n[p*3+1],b=v.n??.5,y=1-w,M=(v.mix.m||0)+(v.mix.S||0)+(v.mix.g||0);if(h.lerp(c,ge(Ot(.1,.42,y)*(.35+M),0,.85)),v.mix["~"]>.02&&h.lerp(u,(1-Ot(.012,.05,g))*.85),v.river<.24&&h.lerp(d,(1-Ot(.04,.24,v.river))*.62),g<.022&&g>-.2&&h.multiplyScalar(Wt(.62,1,Ot(-.05,.022,g))),v.mix.p>.4){let T=Math.min(Math.abs((m*5.2%1+1)%1-.5),Math.abs((E*6.4%1+1)%1-.5));h.multiplyScalar(T<.07?.66:1.04)}v.mix.w>.4&&h.lerp(f.set("#4f6350"),Ot(.52,.62,b)*.6);let x=(v.mix.S||0)*Ot(.45,.95,g+(b-.5)*.5)*1.1+(v.mix.m||0)*Ot(.85,1.15,g)*.6;if(i==="\uACA8\uC6B8"&&g>-.01){let T=(v.mix.j||0)+(v.mix.d||0)*.6;x=Math.max(x,(.84-T*.62)*Ot(.18,.5,b+.12)*ge(1.25-y*1.6,0,1))}i==="\uBD04"&&(x*=.85),i==="\uC5EC\uB984"&&(x*=.7),h.lerp(l,ge(x,0,.95));let _=.74+b*.34;t[p*3]=h.r*_,t[p*3+1]=h.g*_,t[p*3+2]=h.b*_}this.g.attributes.color.needsUpdate=!0,this.uIce.value=i==="\uACA8\uC6B8"?1:0}trees(){this.tm&&this.tm.forEach(v=>{this.S.remove(v),v.dispose&&v.dispose()}),this.tm=[];let t=Ye(21),e=[[],[],[]],n={f:this.mob?7:11,j:this.mob?8:13,h:2.6,s:1.1,".":1.5,m:2.4,x:3,r:1.8,R:1.8,b:1.5,",":.5,p:.35,w:1.6,g:1.2};for(let v of this.T){let m=this.imp&&this.imp[v.i],g=(n[v.t]||0)*(m&&(m.imp||m.b)?m.imp==="farm"||m.b?0:.3:1);g=Math.floor(g)+(t()<g%1?1:0);for(let E=0,w=0;E<g&&w<40;w++){let b=t()*6.28,y=Math.sqrt(t())*(v.t==="f"||v.t==="j"?.52:.5),M=v.x+Math.cos(b)*y,x=v.z+Math.sin(b)*y*.9,_=this.sample(M,x);if(_.h<0||_.river<.05||_.h>.62||_.mix.C>.25){E+=.34;continue}let T=v.t==="j"?2:v.t==="m"||v.t==="x"||t()<(v.t==="f"?.62:.4)?0:1;e[T].push([M,_.h,x/qt,(T===0?.36:.33)*(.75+t()*.5)]),E++}}let i=this.sea,r=i==="\uACA8\uC6B8",o=[],a=r?"winter":i==="\uBD04"?"spring":i==="\uAC00\uC744"?"autumn":"green";e.forEach((v,m)=>v.forEach(([g,E,w,b])=>o.push([g,E-.006,w,m===0?r&&t()<.6?"pineS":"pine":m===2||i==="\uBD04"&&t()<.45?"green":a,t()*3|0,b*(m===0?.205:.2),(m===2?.82:r?.78:1.04)*(.84+t()*.3),t()<.5]))),this.uRt||(this.uRt={value:new F(1,0,0)});let l=Pn("art/n_trees.webp");(l.cbs=l.cbs||[]).push(()=>this.dirty=!0);let c=oi(o,{map:l,el:Math.PI/2-Math.atan2(Ul,qt)*1,uRt:this.uRt,uTime:this.env.uTime,sun:this.sd,sway:.01});c.dispose=()=>{c.geometry.dispose(),c.material.dispose()},this.S.add(c),this.tm.push(c);let u=[],d={r:5,R:5,b:3,w:9,".":2.2,s:3.2,h:2,f:2,j:3,p:.6,",":1.4},h=this.mob?.5:1;for(let v of this.T){let m=(d[v.t]||0)*h;for(let g=0;g<m;g++){let E=t()*6.28,w=Math.sqrt(t())*.52,b=v.x+Math.cos(E)*w,y=v.z+Math.sin(E)*w*.9,M=this.sample(b,y);if(M.h<-.02||M.river<0||M.h>.5||M.mix.C>.3)continue;let x=M.river<.12||v.t==="w";u.push([b,M.h-.004,y/qt,"grass",x?3:t()<.5?0:1,x?.13+t()*.06:.12+t()*.05,.55+t()*.28,t()<.5])}}let f={\uBD04:[.8,1,.52],\uC5EC\uB984:[.66,.86,.4],\uAC00\uC744:[1.05,.82,.42],\uACA8\uC6B8:[1.1,1.06,.95]}[i]||[1,1,1],p=oi(u,{map:Pn("art/n_grassclump.webp"),el:Math.PI/2-Math.atan2(Ul,qt)*1,uRt:this.uRt,uTime:this.env.uTime,uTint:{value:new F(...f)},sway:.1});this.S.add(p),this.tm.push(p)}castles(){let t=Object.create(wi.prototype),e=[],n=(o,a,l)=>e.push({g:o,c:a,m:l}),i={n:["#b3a68d","#4d4640"],c:["#cfc4a8","#4f5a50"],w:["#a39b8b","#41474e"],s:["#c0a884","#5f4334"],cap:["#cdbb95","#7d5f2a"]};for(let o of this.o.castles){let a=o.x/this.U,l=o.y/this.U/qt-.04,c=.05,[u,d]=i[o.cap?"cap":o.style]||i.c,h=o.cap?1.22:1,f=.42*h,p=.1*h;n(new Vt(2*f,.02,2*f),"#b5a27a",O(a,c,l));for(let[m,g,E,w]of[[0,-f,2*f,.06],[0,f,2*f,.06],[-f,0,.06,2*f],[f,0,.06,2*f]])n(new Vt(E,p,w),u,O(a+m,c+p/2,l+g));for(let m of[-1,1])for(let g of[-1,1])n(new Vt(.1*h,p*1.45,.1*h),u,O(a+m*f,c+p*.75,l+g*f)),n(t.roof(.17*h,.17*h,.08*h,d).g,d,O(a+m*f,c+p*1.45,l+g*f));n(new Vt(.24*h,p*1.7,.12*h),u,O(a,c+p*.85,l+f)),n(new Vt(.09*h,p*.9,.13*h),"#3a2a20",O(a,c+p*.45,l+f+.002)),n(t.roof(.36*h,.24*h,.12*h,d).g,d,O(a,c+p*1.7,l+f));let v=c;for(let[m,g]of[[.3,.13],[.21,.1],...o.cap?[[.14,.1]]:[]])n(new Vt(m*h,g*h,m*.8*h),"#9b4a35",O(a,v+g*h/2,l-.06*h)),v+=g*h,n(t.roof((m+.13)*h,(m*.8+.13)*h,.085*h,d).g,d,O(a,v,l-.06*h)),v+=.045*h;for(let[m,g]of[[-.27,.2],[.27,.2],[-.28,-.02],[.28,-.02],[-.27,-.26],[.27,-.26],[-.13,.25],[.13,.25]])n(new Vt(.09*h,.06*h,.08*h),"#b59f7a",O(a+m*h,c+.04*h,l+g*h)),n(t.roof(.135*h,.125*h,.055*h,d).g,d,O(a+m*h,c+.065*h,l+g*h))}for(let o of this.T)if(o.t==="b"){let a=0,l=0;for(let[_,T,S,A]of this.seg[o.i]||[]){let I=Math.atan2(A-T,S-_)*2;a+=Math.cos(I),l+=Math.sin(I)}let c=Math.atan2(l,a)/2,u=c+Math.PI/2,d=Math.cos(u),h=Math.sin(u),f=o.x,p=o.z,v=_=>{let T=.14;for(;T<.95;){let S=this.sample(f+d*_*T,p+h*_*T);if(S.h>.028&&S.river>.05)break;T+=.03}return Math.min(.95,T)+.1},m=v(1),g=v(-1),E=g+m,w=12,b=Math.atan2(-h/qt,d),y=Math.hypot(d,h/qt),M=_=>{let T=Wt(-g,m,_);return[f+d*T,.045+.13*Math.sin(Math.PI*_),(p+h*T)/qt]},x=[-(h/qt)/y,d/y];for(let _=0;_<w;_++){let T=M(_/w),S=M((_+1)/w),A=Math.hypot(S[0]-T[0],S[2]-T[2]),I=Math.atan2(S[1]-T[1],A),C=new Jt().multiplyMatrices(O((T[0]+S[0])/2,(T[1]+S[1])/2,(T[2]+S[2])/2,0,b,0),O(0,0,0,0,0,I));n(new Vt(A*1.06,.03,.26),_%2?"#b98d58":"#a87c49",C);for(let L of[-1,1])n(new Vt(A*1.06,.02,.02),"#8e2f24",new Jt().multiplyMatrices(C,O(0,.085,L*.13))),n(new Vt(.022,.1,.022),"#7a271e",new Jt().multiplyMatrices(C,O(0,.045,L*.13)))}for(let _ of[.3,.7]){let T=M(_);for(let S of[-1,1])n(new Le(.02,.024,.34,6),"#5d4128",O(T[0]+x[0]*S*.1,T[1]-.17,T[2]+x[1]*S*.1))}for(let _ of[0,1]){let T=M(_);n(new Vt(.11,.1,.32),"#bdb29a",O(T[0],T[1]-.03,T[2],0,b,0));for(let S of[-1,1])n(new Vt(.05,.2,.05),"#cfc5ac",O(T[0]+x[0]*S*.155,T[1]+.05,T[2]+x[1]*S*.155))}}let r=new jt(bi(e),new Ke({vertexColors:!0,side:Ee}));r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,this.S.add(r)}life(){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(32,32,2,32,32,31);n.addColorStop(0,"rgba(255,255,255,.9)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);let i=new Di(t);this.smoke=[];let r=this.mob?3:5;for(let m of this.o.castles)for(let g=0;g<r;g++)this.smoke.push([m.x/this.U+(g%2?.12:-.1),m.y/this.U/qt-.1,g/r+Math.random()*.1]);let o=new De(1,1),a=new mn({map:i,transparent:!0,depthWrite:!1,color:"#e9e4d8",opacity:.42});this.sm=new yn(o,a,this.smoke.length),this.sm.frustumCulled=!1,this.sm.renderOrder=5,this.S.add(this.sm);let l=bi([{g:new Vt(.2,.035,.07),c:"#5b3f28"},{g:new Vt(.05,.05,.075),c:"#5b3f28",m:O(.1,.02,0,0,0,.4)},{g:new De(.13,.17),c:"#efe6cf",m:O(-.005,.13,0,0,.25,0)}]);this.bm=new yn(l,new Ke({vertexColors:!0,side:Ee}),14),this.bm.frustumCulled=!1,this.bm.castShadow=!0,this.S.add(this.bm),this.boats=[];let c=this.T.filter(m=>m.t==="R"),u=m=>this.nb(m).filter(g=>g.t==="R");c.forEach((m,g)=>{g%4===0&&this.boats.length<6&&u(m).length&&u(u(m)[0]).length>1&&this.boats.push({a:m,b:u(m)[0],q:0,p:null,v:.09+Math.random()*.05})}),this.way=u;let d=this.T.filter(m=>m.t==="~"&&this.nb(m).length===6&&this.nb(m).every(g=>g.t==="~"));for(let m=0;m<8&&d.length;m++){let g=d[(m*17+5)%d.length];this.boats.push({s:[g.x,g.z],ph:Math.random()*6,R:.8+Math.random()*.6})}let h=new ye({transparent:!0,depthWrite:!1,uniforms:{uTime:this.env.uTime},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uTime; varying vec2 vP; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ vec2 p=vP*.16+vec2(uTime*.02,uTime*.008); float a=n(p)*.6+n(p*2.3)*.3+n(p*5.)*.1; gl_FragColor=vec4(.05,.06,.07,smoothstep(.55,.75,a)*.17); }"}),f=new De(120,110);f.rotateX(-Math.PI/2),f.translate(24,1.6,22);let p=new jt(f,h);p.renderOrder=6,p.material.depthTest=!1,this.S.add(p);let v=new ue;v.setAttribute("position",new Ct([0,0,0,-.09,.03,-.05,-.03,0,.02,0,0,0,.03,0,.02,.09,.03,-.05],3)),this.bd=new yn(v,new mn({color:"#2b2a26",side:Ee}),22),this.bd.frustumCulled=!1,this.S.add(this.bd)}alive(t){let e=t/1e3,n=this.sea==="\uACA8\uC6B8",i=new Xe,r=new on,o=new F,a=new F,l=new Jt;i.copy(this.cam.quaternion),this.smoke.forEach(([h,f,p],v)=>{let m=(e*.16+p)%1,g=(.07+m*.26)*(m>.8?(1-m)*5:1);l.compose(o.set(h+m*.32+Math.sin(e+p*9)*.02,.3+m*.75,f),i,a.set(g,g,g)),this.sm.setMatrixAt(v,l)}),this.sm.instanceMatrix.needsUpdate=!0;let c=Math.min(.2,e-(this.lt||e));this.lt=e;let u=0;for(let h of this.boats){let f,p,v;if(h.s){let m=e*.05+h.ph;f=h.s[0]+Math.cos(m)*h.R,p=(h.s[1]+Math.sin(m)*h.R*.6)/qt,v=-m-Math.PI/2}else{if(n)continue;if(h.q+=c*h.v,h.q>=1){let m=this.way(h.b).filter(E=>E!==h.a),g=h.a;h.a=h.b,h.b=m.length?m[Math.floor(Math.random()*m.length)]:g,h.q=0}f=Wt(h.a.x,h.b.x,h.q),p=Wt(h.a.z,h.b.z,h.q)/qt,v=Math.atan2(-(h.b.z-h.a.z)/qt,h.b.x-h.a.x)}h.r=h.r==null?v:h.r+Math.atan2(Math.sin(v-h.r),Math.cos(v-h.r))*Math.min(1,c*2),this.bm.setMatrixAt(u++,O(f,-.025+Math.sin(e*2+f*5)*.006,p,Math.sin(e*1.4+f)*.06,h.r,0,1.25,1.25,1.25))}this.bm.count=u,this.bm.instanceMatrix.needsUpdate=!0;let d=0;for(let h=0;h<2;h++){let f=(e*.55+h*31)%62-5,p=(h?25:9)+Math.sin(e*.1+h)*2.5;for(let v=0;v<11;v++){let m=v===0?0:(v%2?1:-1)*Math.ceil(v/2);l.compose(o.set(f-Math.abs(m)*.2,1.9,p+m*.17),i.setFromEuler(r.set(0,-Math.PI/2,0)),a.set(1.2,1.2*Math.sin(e*9+v),1.2)),this.bd.setMatrixAt(d++,l)}}this.bd.instanceMatrix.needsUpdate=!0}gy(t,e){let[n,i,r,o]=this.gb,a=this.g.attributes.position.array,l=this.nx+1,c=ge((t-n)/(i-n)*this.nx,0,this.nx-1.001),u=ge((e-r)/(o-r)*this.nz,0,this.nz-1.001),d=c|0,h=u|0,f=c-d,p=u-h,v=(m,g)=>a[(g*l+m)*3+1];return Wt(Wt(v(d,h),v(d+1,h),f),Wt(v(d,h+1),v(d+1,h+1),f),p)}works(t,e){let n=t.map(_=>(_.imp?_.imp[0]+(_.lv||1):"")+(_.b?"!":"")).join(",")+this.sea,i=e.map(_=>_.join()).join("|");if(this.bk!==i){this.bk=i,this.fire||(this.fire=Dl(60,this.uRt,this.env.uTime,.8),this.S.add(this.fire.smoke,this.fire.fire)),this.fire.clear();for(let[_,T]of e){let S=this.T[_];for(let[A,I,C]of[[-.2,-.1,.3],[.22,.06,.24],[.02,.24,.2],[.05,-.3,.26]].slice(0,T))this.fire.add(S.x+A,.14,S.z/qt+I,C,0,1.1)}this.dirty=!0}if(this.wk===n)return;let r=!this.wk;this.wk=n,this.imp=t,this.wm&&(this.S.remove(this.wm),this.wm.geometry.dispose());let o=[],a=(_,T,S)=>o.push({g:_,c:T,m:S}),l=Object.create(wi.prototype),c=this.sea==="\uACA8\uC6B8",u=this.sea==="\uAC00\uC744",d=this.sea==="\uBD04",h=(_,T)=>this.gy(_,T),f=(_,T,S,A,I,C,L,N=0)=>a(new Vt(A,I,C),L,O(_,T,S/qt,0,N)),p=["#6b5b48","#5f4f3f","#75634c"],v=(_,T,S,A,I)=>{let C=h(_,T);f(_,C+.045*S,T,.17*S,.12*S,.13*S,"#c0a97e",A),a(l.roof(.27*S,.23*S,.1*S,p[I%3]).g,c?"#dfe2e0":p[I%3],O(_,C+.1*S,T/qt,0,A)),f(_+Math.sin(A)*.066*S,C+.04*S,T+Math.cos(A)*.066*S*qt,.04*S,.08*S,.01,"#4a3626",A)},m=(_,T,S)=>a(new Tn(.05*S,.11*S,7),c?"#d9d6cc":"#d2ab55",O(_,h(_,T)+.045*S,T/qt)),g=[],E=(_,T,S,A)=>g.push([_,T,S,A]),w=_=>!_._&&t[_.i].imp==="road";for(let _ of this.T)if(w(_)){let T=this.nb(_).filter(I=>w(I)||I.t==="C"||I.t==="b"),S=T.length?T:[{x:_.x+.4,z:_.z,_:1},{x:_.x-.4,z:_.z,_:1}];for(let I of S){let C=w(I)?.5:I.t==="C"?.62:I._?.9:.72,L=[],N=I.x-_.x,B=I.z-_.z,U=Math.hypot(N,B)||1;for(let V=0;V<=9;V++){let G=V/9*C,q=Math.sin(G*Math.PI*2)*.014*(w(I)?_.i<I.i?1:-1:1);L.push([_.x+N*G-B/U*q,_.z+B*G+N/U*q])}E(L,.115,c?"#8b8069":"#7d6140",.01),E(L,.078,c?"#c9c2b0":"#e3c78f",.02);for(let V of[-1,1])E(L.map(([G,q])=>[G-B/U*.022*V,q+N/U*.022*V]),.008,c?"#a59a84":"#b8986a",.028)}let A=h(_.x,_.z);a(new Le(.085,.085,.004,14),c?"#c9c2b0":"#e3c78f",O(_.x,A+.026,_.z/qt))}let b=c?"#8f8672":"#6b4f30",y=c?["#cfcabb",.012]:d?["#9bd14f",.022]:u?["#e8b52e",.055]:["#5fa83c",.042],M=[[-.17,-.14,.3,.24],[.19,-.17,.3,.22],[-.19,.17,.3,.24],[.17,.14,.32,.24],[0,.42,.36,.15],[-.02,-.42,.34,.14],[.44,0,.14,.26]];for(let _ of this.T){let T=t[_.i];if(T.imp==="farm"){let S=T.lv||1,A=[0,4,6,7][S];for(let I=0;I<A;I++){let[C,L,N,B]=M[I],U=_.x+C,V=_.z+L,G=Math.max(h(U,V),h(U-N/2,V-B/2),h(U+N/2,V+B/2),h(U+N/2,V-B/2),h(U-N/2,V+B/2));f(U,G,V,N+.03,.05,(B+.03)/qt,c?"#a79d86":"#a8895a"),f(U,G+.012,V,N,.05,B/qt,b);let q=Math.max(3,Math.round(B/.045));for(let it=0;it<q;it++)f(U,G+.036+y[1]/2,V-B/2+(it+.5)/q*B,N-.03,y[1],.029,y[0])}c||(m(_.x+.36,_.z+.33,1.1),u&&(m(_.x+.42,_.z+.26,1.2),m(_.x+.3,_.z+.38,1))),S>1&&v(_.x-.42,_.z-.04,.95,.3,1),S>2&&(a(new Le(.06,.065,.13,10),"#c79b56",O(_.x-.4,h(_.x-.4,_.z+.36)+.06,(_.z+.36)/qt)),a(new Tn(.085,.07,10),"#e0bf74",O(_.x-.4,h(_.x-.4,_.z+.36)+.16,(_.z+.36)/qt)))}if(T.imp==="tower"){let S=_.x+.02,A=_.z-.02,I=h(S,A);for(let C of[-1,1])for(let L of[-1,1])a(new Le(.013,.017,.44,5),"#6b4a2c",O(S+C*.075,I+.2,A/qt+L*.075,L*-.08,0,C*.08));f(S,I+.4,A,.23,.022,.23,"#8a6239");for(let C of[-1,1])f(S+C*.11,I+.45,A,.014,.07,.23,"#7a271e"),a(new Vt(.23,.07,.014),"#7a271e",O(S,I+.45,A/qt+C*.11));for(let C of[-1,1])for(let L of[-1,1])a(new Le(.009,.009,.16,4),"#6b4a2c",O(S+C*.09,I+.49,A/qt+L*.09));a(l.roof(.32,.32,.13,"#4d4640").g,c?"#dfe2e0":"#4d4640",O(S,I+.56,A/qt)),a(new Le(.006,.006,.2,4),"#3a2d1f",O(S,I+.76,A/qt)),f(S+.06,I+.8,A,.11,.07,.006,"#c02f24")}if(T.imp==="mine"){let S=_.x+.05,A=_.z+.1,I=h(S,A);f(S-.09,I+.08,A,.03,.18,.04,"#6b4a2c"),f(S+.09,I+.08,A,.03,.18,.04,"#6b4a2c"),f(S,I+.18,A,.25,.035,.05,"#7d5936"),f(S,I+.07,A-.012,.155,.16,.02,"#15110d");for(let C of[-.03,.03])a(new Vt(.012,.01,.34),"#77716a",O(S+C,h(S,A+.15)+.02,(A+.15)/qt));f(S,h(S,A+.2)+.06,A+.2,.1,.06,.12,"#5b4a36"),a(new Gn(.045,0),"#d8b14a",O(S,h(S,A+.2)+.1,(A+.2)/qt)),a(new Gn(.05,0),"#a59b8b",O(S+.2,h(S+.2,A+.16)+.02,(A+.16)/qt)),a(new Gn(.035,0),"#d8b14a",O(S+.25,h(S+.25,A+.22)+.02,(A+.22)/qt))}if(T.b){let S=_.x,A=_.z,I=h(S,A);for(let C of[-1,1])for(let L of[-1,1])a(new Le(.01,.012,.34,5),"#8a6239",O(S+C*.16,I+.15,A/qt+L*.13));for(let C of[.12,.27])for(let L of[-1,1])a(new Vt(.38,.014,.014),"#a87c49",O(S,I+C,A/qt+L*.13)),a(new Vt(.014,.014,.3),"#a87c49",O(S+L*.16,I+C,A/qt));f(S+.32,h(S+.32,A+.1)+.03,A+.1,.2,.05,.09,"#c79b63",.4),f(S-.3,h(S-.3,A+.16)+.02,A+.16,.14,.05,.1,"#9a8f7c",-.3)}if(!T.imp&&!T.b&&_.t!=="C"){let S=(Math.imul(_.i+11,2654435761)>>>0)%1e3/1e3,A=_.t==="."||_.t==="s"||_.t===","||_.t==="p",I=this.nb(_).some(N=>N.t==="C"),C=this.nb(_).some(N=>"rRb~".includes(N.t)),L=Ye(_.i*7+3);if(A&&!I&&S<(C?.1:.15)){let N=3+(L()*3|0);for(let G=0;G<N;G++){let q=G/N*6.28+L()*.8,it=.17+L()*.16,at=_.x+Math.cos(q)*it,Pt=_.z+Math.sin(q)*it*.8,Z=this.sample(at,Pt);Z.h>0&&Z.river>.12&&v(at,Pt,.85+L()*.35,(L()-.5)*1.2,G)}let B=_.x+(L()<.5?-1:1)*.36,U=_.z+.18,V=this.sample(B,U);if(V.h>.01&&V.river>.12){let G=h(B,U);f(B,G+.004,U,.22,.03,.17,b);for(let q=0;q<4;q++)f(B,G+.026,U-.055+q*.036,.19,.02,.014,y[0])}m(_.x+.02,_.z+.3,.9)}else if((_.t==="h"||_.t==="f")&&S<.045){let N=_.x,B=_.z,U=h(N,B);f(N,U+.02,B,.26,.07,.24,"#b9ae98");for(let[V,G]of[[.15,.1],[.12,.08],[.09,.07]])f(N,U+.05+G/2,B,V,G,V,"#9b4a35"),U+=G,a(l.roof(V+.1,V+.1,.05,"#4d4640").g,c?"#dfe2e0":"#4d4640",O(N,U+.05,B/qt)),U+=.03}else if(_.t==="d"&&S<.09)for(let N=0;N<3;N++){let B=_.x-.2+N*.2,U=_.z+N%2*.12,V=new Tn(.085,.12,4,1);V.rotateY(.78),a(V,["#d8c9a4","#b5533c","#d8c9a4"][N],O(B,h(B,U)+.055,U/qt))}}}o.length||a(new Vt(.001,.001,.001),"#000",O(0,-5,0));let x=bi(o);{let _=[],T=[],S=[],A=[];for(let[C,L,N,B]of g){let U=new j(N),V=C.map(([G,q],it)=>{let at=C[Math.max(0,it-1)],Pt=C[Math.min(C.length-1,it+1)],Z=Pt[0]-at[0],lt=(Pt[1]-at[1])/qt,Et=Math.hypot(Z,lt)||1,Ft=-lt/Et*L,ut=Z/Et*L,Nt=.12/L,Me=Math.max(h(G,q),h(G+Ft*Nt,q+ut*Nt*qt),h(G-Ft*Nt,q-ut*Nt*qt)),Ht=(ne,de)=>[ne,Me+B,de];return[Ht(G+Ft,q/qt+ut),Ht(G-Ft,q/qt-ut)]});for(let G=0;G<V.length-1;G++){let[q,it]=V[G],[at,Pt]=V[G+1];for(let Z of[q,at,it,it,at,Pt])_.push(...Z),T.push(U.r,U.g,U.b),S.push(0,1,0),A.push(0,0)}}let I=(C,L,N)=>{let B=x.attributes[C].array,U=new Float32Array(B.length+L.length);U.set(B),U.set(L,B.length),x.setAttribute(C,new _e(U,N))};I("position",_,3),I("color",T,3),I("normal",S,3),I("uv",A,2)}this.wm=new jt(x,this.wmat||(this.wmat=new Ke({vertexColors:!0,side:Ee}))),this.wm.castShadow=this.wm.receiveShadow=!0,this.wm.frustumCulled=!1,this.S.add(this.wm),this.trees(),this.dirty=!0}season(t){this.sea!==t&&(this.sea=t,this.paint(),this.trees(),this.dirty=!0)}slow(){this.low=!0,this.R.setPixelRatio(1),this.sw=0,this.sun.shadow.mapSize.set(512,512),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.dirty=!0}loop(t){if(this.dis)return;requestAnimationFrame(this.loop);let e=t-(this.pt||t);if(this.pt=t,!this.low&&this.drew&&!document.hidden&&(this.lag=(this.lag||0)*.8+Math.min(e,400)*.2,this.lc=(this.lc||0)+1,this.lc>8&&this.lag>70&&this.slow()),this.drew=!1,document.hidden||this.pause&&this.pause())return;let n=this.o.svg.viewBox.baseVal,i=this.host.clientWidth,r=this.host.clientHeight;if(!i||!r||!n||!n.width)return;let o=[n.x,n.y,n.width,n.height,i,r];o.some((a,l)=>a!==this.view[l])&&(this.view=o,this.dirty=!0,this.o.svg&&this.onView&&this.onView()),!(!this.dirty&&(this.low||t-this.last<(this.mob?90:40)))&&(this.drew=!0,this.last=t,this.dirty=!1,this.draw(t))}draw(t){let[e,n,i,r,o,a]=this.view;(this.sw!==o||this.sh!==a)&&(this.R.setSize(o,a,!1),this.sw=o,this.sh=a),this.env.uTime.value=t/1e3,this.alive(t);let l=Math.min(o/i,a/r),c=this.U,u=(e+i/2)/c,d=(n+r/2)/c/qt,h=o/l/c/2,f=a/l/c/2,p=this.cam;p.left=-h,p.right=h,p.top=f,p.bottom=-f,p.position.set(u,40*qt,d+40*Ul),p.up.set(0,1,0),p.lookAt(u,0,d),p.updateProjectionMatrix();let v=this.sun,m=this.sd,g=this.zq=Math.max(h,f/qt)*1.12+1.2;v.target.position.set(u,0,d),v.position.set(u+m.x*30,m.y*30,d+m.z*30);let E=v.shadow.camera;E.left=-g,E.right=g,E.top=g,E.bottom=-g,E.near=5,E.far=60,E.updateProjectionMatrix(),this.R.render(this.S,p)}};window.Map3D=Th;var ir={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var qn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Bv=new _i(-1,1,1,-1,0,1),Ah=class extends ue{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}},Ov=new Ah,sr=class{constructor(t){this._mesh=new jt(Ov,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Bv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var rr=class extends qn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=us.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new sr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var po=class extends qn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Ol=class extends qn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var zl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new nt);this._width=n.width,this._height=n.height,e=new He(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ke}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rr(ir),this.copyPass.material.blending=yi,this.timer=new Jr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}po!==void 0&&(o instanceof po?n=!0:o instanceof Ol&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hl=class extends qn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new j}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var tf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new j(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var or=class s extends qn{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new j(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new He(r,o,{type:ke,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new He(r,o,{type:ke,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new He(r,o,{type:ke,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=tf;this.highPassUniforms=us.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new nt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=us.clone(ir.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:ir.vertexShader,fragmentShader:ir.fragmentShader,premultipliedAlpha:!0,blending:Qr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new j,this._oldClearAlpha=1,this._basic=new mn,this._fsQuad=new sr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new ye({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};or.BlurDirectionX=new nt(1,0);or.BlurDirectionY=new nt(0,1);var In=(s,t=!0,e=!0)=>{let n=Pn("art/hq/"+s+".webp",e,t);return n.anisotropy=8,n},rn=8.36,tn=1,fs=1.75,ar=2.06,Ue=3.031,Ei=.7,kl=.72,ef={plain:{sun:"#F6DDB4",sky:"#c9d3d6",gnd:"#5c5340",fog:"#B2BAB2",dirt:[1,1,1],grass:[1,1,.96],g:.92},forest:{sun:"#F0D6A4",sky:"#bccac4",gnd:"#4d4c38",fog:"#A9B4A6",dirt:[.92,.94,.9],grass:[.9,1,.92],g:1},hill:{sun:"#F4D8AC",sky:"#c6d0d4",gnd:"#5a5548",fog:"#B6BAB4",dirt:[1,.99,.98],grass:[1,1,1.02],g:.7},marsh:{sun:"#E8D8A8",sky:"#b7c4b4",gnd:"#454a36",fog:"#A9B29C",dirt:[.8,.84,.78],grass:[.92,.98,.86],g:.9},snow:{sun:"#F6E4CC",sky:"#cfdae6",gnd:"#8e96a0",fog:"#C9D2DA",dirt:[1.5,1.75,2.3],grass:[2,2.05,4.2],g:.34},waste:{sun:"#FFD08E",sky:"#d9ccb4",gnd:"#8a6a44",fog:"#D8C09A",dirt:[1.38,1.26,1.08],grass:[1.5,1.2,1.3],g:.12}},go={},Rh=(s,t)=>{let e={spear:"f",bow:"b",cav:"c"}[t]+s;if(go[e])return go[e];let n=In(e,!1);return n.generateMipmaps=!0,go[e]=n},zv=`
attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; uniform vec3 uR; uniform vec3 uU; uniform vec3 uSh; uniform float uShadow; uniform float uFoot;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
void main(){ float a=iB.x; vec2 p=vec2(position.x,position.y-uFoot); p.x+=p.y*iB.z; vec2 q=vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a))*iA.z; vec3 w;
 if(uShadow>.5) w=iPos+vec3(uR.x,0.,uR.z)*q.x*.8+uSh*max(q.y,-.02)+vec3(0.,.022,0.); else w=iPos+uR*q.x+uU*q.y;
 float row=iA.y<0.?0.:1.; vUv=vec2((uv.x+iA.x)/8.,(uv.y+row)/2.); vT=iA.w; vAl=iB.y; vH=uv.y; vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Hv=`
uniform sampler2D map; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uShadow; varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec4 c=texture2D(map,vUv,-.6); float f=smoothstep(uFr.x,uFr.y,vF)*.75; if(uShadow<.5&&vAl<.99&&dz(gl_FragCoord.xy)>vAl) discard;
 if(uShadow>.5){ if(c.a<.1) discard; gl_FragColor=vec4(.022,.022,.018,.62*c.a*vAl*(1.-f)*(1.-vH*.45)); }
 else { float a=clamp((c.a-.45)/max(fwidth(c.a),.05)+.5,0.,1.); if(a<.04) discard; vec3 k=c.rgb; { float rd=clamp((k.r-max(k.g,k.b))*2.2,0.,1.); k=mix(k,k*vec3(.34,.42,.46),min(1.,rd*1.8)); } k=k*uTint*vT*(.40+.95*vH); k=mix(vec3(dot(k,vec3(.33))),k,1.12); gl_FragColor=vec4(mix(k,uFog,f),a); }
 #include <colorspace_fragment>
}`,xo=class{constructor(t,e,n,i){let r=a=>{let l=new En(new Float32Array(e*a),a);return l.setUsage(Vi),l};this.ft=i,this.P=r(3),this.A=r(4),this.Bb=r(4),this.cap=e,this.n=0;let o=a=>{let l=new ni;l.setAttribute("position",new _e(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),l.setAttribute("uv",new _e(new Float32Array([0,0,1,0,1,1,0,1]),2)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("iPos",this.P),l.setAttribute("iA",this.A),l.setAttribute("iB",this.Bb);let c=new ye({vertexShader:zv,fragmentShader:Hv,uniforms:{map:{value:t},uR:n.uR,uU:n.uU,uSh:n.uSh,uTint:n.uTint,uFog:n.uFog,uFr:n.uFr,uFoot:{value:i},uShadow:{value:a?1:0}},transparent:a,depthWrite:!a,side:Ee,alphaToCoverage:!a});a&&(c.polygonOffset=!0,c.polygonOffsetFactor=-3,c.polygonOffsetUnits=-3);let u=new jt(l,c);return u.frustumCulled=!1,u.renderOrder=a?3:4,u};this.body=o(!1),this.sh=o(!0)}begin(){this.n=0}add(t,e,n,i,r,o,a,l,c,u){let d=this.n;d>=this.cap||(this.P.array.set([t,e,n],d*3),this.A.array.set([i,r,o,a],d*4),this.Bb.array.set([l,c,(u||0)*r,0],d*4),this.n++)}end(){this.P.needsUpdate=this.A.needsUpdate=this.Bb.needsUpdate=!0,this.body.geometry.instanceCount=this.sh.geometry.instanceCount=this.n}},li=class{constructor(){this.b={}}add(t,e,n,i){let r=e.index?e.toNonIndexed():e.clone();return n&&r.applyMatrix4(n),(this.b[t]=this.b[t]||[]).push([r,i?new j(i):null]),this}build(t,e){for(let n in this.b){let i=0;for(let[h]of this.b[n])i+=h.attributes.position.count;let r=new Float32Array(i*3),o=new Float32Array(i*3),a=new Float32Array(i*2),l=new Float32Array(i*3).fill(1),c=0;for(let[h,f]of this.b[n]){let p=h.attributes.position.count;r.set(h.attributes.position.array,c*3),o.set(h.attributes.normal.array,c*3),h.attributes.uv&&a.set(h.attributes.uv.array,c*2);let v=h.attributes.color;for(let m=0;m<p;m++){let g=v?v.getX(m):1;l[(c+m)*3]=(f?f.r:1)*g,l[(c+m)*3+1]=(f?f.g:1)*g,l[(c+m)*3+2]=(f?f.b:1)*g}c+=p,h.dispose()}let u=new ue;u.setAttribute("position",new _e(r,3)),u.setAttribute("normal",new _e(o,3)),u.setAttribute("uv",new _e(a,2)),u.setAttribute("color",new _e(l,3));let d=new jt(u,t[n]);d.castShadow=d.receiveShadow=!0,e.add(d)}this.b={}}},St=(s,t,e,n=1,i=1)=>{let r=new Vt(s,t,e),o=r.attributes.uv,a=r.attributes.normal;for(let l=0;l<o.count;l++){let c=Math.abs(a.getX(l))>.5?e:s,u=Math.abs(a.getY(l))>.5?e:t;o.setXY(l,o.getX(l)*c*n,o.getY(l)*u*i)}return r},ae=(s,t,e,n=8)=>new Le(s,t,e,n),pt=(s,t)=>new Jt().multiplyMatrices(s,t);function kv(s,t,e,n={}){let i=s/2,r=t/2,o=n.ridge??Math.max(.02,r-i*.75),a=n.p||.062,l=n.lift??.1*Math.min(1.6,s),c=[],u=[],d=[],h=n.rows||7,f=new F,p=new F,v=new F,m=[[-.5,0],[-.3,0],[-.22,.62],[0,1],[.22,.62],[.3,0]];for(let b=0;b<4;b++){let y=b<2?r:i,M=b%2?-1:1,x=Math.max(4,Math.round(2*y/a)),_=2*y/x,T=[];for(let A=0;A<x;A++)for(let[I,C]of m)T.push([(A+.5+I)*_-y,C*_*.3]);T.push([y,0]);let S=(A,I,C)=>{let[L,N]=T[A],B=b<2?r+(o-r)*I:i*(1-I);L=ge(L,-B,B);let U=Math.abs(T[A][0])/y,V=b<2?i*(1-I):r+(o-r)*I,G=e*(I*.66+.34*I*I)+l*Math.pow(Math.min(1,Math.abs(L)/y),4)*(1-I)*(1-I)+N+C;return b<2?[M*V,G,L*M*-1]:[L*M,G,M*V]};for(let A=0;A<h;A++){let I=A/h,C=(A+1)/h;for(let L=0;L<T.length-1;L++){let N=S(L,I,.014),B=S(L+1,I,.014),U=S(L+1,C,0),V=S(L,C,0);if(Math.abs(N[0]-B[0])+Math.abs(N[2]-B[2])<1e-5&&Math.abs(U[0]-V[0])+Math.abs(U[2]-V[2])<1e-5)continue;let G=.62+.38*T[L][1]/(_*.3)*1,q=.62+.38*T[L+1][1]/(_*.3);for(let it of[[N,G],[B,q],[U,q*1.12],[N,G],[U,q*1.12],[V,G*1.12]]){c.push(...it[0]);let at=it[1]*(.92+.16*((A*7+L*3)%5)/5);d.push(at,at,at)}}}}let g=new ue;g.setAttribute("position",new Ct(c,3)),g.setAttribute("color",new Ct(d,3)),g.computeVertexNormals();let E=g.attributes.normal,w=g.attributes.position;for(let b=0;b<w.count;b+=3)if(E.getY(b)<0)for(let y=0;y<3;y++)E.setXYZ(b+y,-E.getX(b+y),-E.getY(b+y),-E.getZ(b+y));return{g,rl:o,lift:l}}function ps(s,t,e,n,i,r={}){let o=kv(e,n,i,r);s.add("tile",o.g,t);let a=(l,c,u,d="tile")=>{let h=new F(...l),f=new F(...c),p=h.distanceTo(f),v=St(u*1.5,u*2,p),m=new Jt().lookAt(h,f,new F(0,1,0));m.setPosition(h.clone().add(f).multiplyScalar(.5)),s.add(d,v,pt(t,m),"#d8dad6")};a([0,i+.02,-o.rl-.03],[0,i+.02,o.rl+.03],.036);for(let l of[-1,1]){s.add("tile",St(.05,.1,.05),pt(t,O(0,i+.07,l*(o.rl+.03))),"#d8dad6");for(let c of[-1,1]){let d=null;for(let h=0;h<=5;h++){let f=h/5,p=[c*(e/2)*(1-f),i*(f*.66+.34*f*f)+o.lift*(1-f)**2+.03,l*(n/2+(o.rl-n/2)*f)];d&&a(d,p,.024),d=p}}}return s.add("wood",St(e-.1,.035,n-.1),pt(t,O(0,-.012,0)),"#8a6a54"),o}function Gv(s,t,e){let n=[],i=[],r=[],l=(u,d)=>{let h=u/12,f=d/28*Math.PI*2,p=2.6,v=Math.cos(f),m=Math.sin(f),g=1/Math.pow(Math.pow(Math.abs(v),p)+Math.pow(Math.abs(m),p),1/p),E=Math.pow(1-h,.62),w=t*.5-s*.4,b=v*g*s/2*E,y=m*g*(w*Math.min(1,.55+E*.6)*0+t/2*(.36+.64*E)*1)*(h>=1?.36/.36:1);return[b,e*(1-Math.pow(1-h,1.35))+0,y]};for(let u=0;u<12;u++)for(let d=0;d<28;d++){let h=l(u,d),f=l(u,d+1),p=l(u+1,d+1),v=l(u+1,d),m=d/28*(s+t)*1.6,g=(d+1)/28*(s+t)*1.6,E=u/12*.9,w=(u+1)/12*.9;for(let[b,y,M]of[[h,m,E],[p,g,w],[f,g,E],[h,m,E],[v,m,w],[p,g,w]]){n.push(...b),i.push(y,M);let x=.62+.5*M;r.push(x,x,x)}}for(let u=0;u<28;u++){let d=l(0,u),h=l(0,u+1),f=-.055;[[d,0],[h,0],[h,f],[d,0],[h,f],[d,f]].forEach(([v,m],g)=>{n.push(v[0]*(m?.95:1),v[1]+m,v[2]*(m?.95:1)),i.push(g%2*.3+u*.3,m?0:.1),r.push(.55,.55,.55)})}let c=new ue;return c.setAttribute("position",new Ct(n,3)),c.setAttribute("uv",new Ct(i,2)),c.setAttribute("color",new Ct(r,3)),c.computeVertexNormals(),c}function lr(s,t,e,n,i,r,o){for(let[a,l,c]of[[r,e,O(0,n/2,i/2)],[r,e,O(0,n/2,-i/2,0,Math.PI)],[o,i,O(e/2,n/2,0,0,Math.PI/2)],[o,i,O(-e/2,n/2,0,0,-Math.PI/2)]])s.add(a,new De(l,n),pt(t,c))}function mo(s,t,e,n,i,r,o,a){let l=pt(O(t,e,n,0,i),O(0,0,0,0,0,0,r,r,r)),c=.92,u=.62,d=.44;s.add("stone",St(c+.1,.1,u+.1,1.1,1.1),pt(l,O(0,0,0))),lr(s,pt(l,O(0,.03,0)),c,d,u,"hf","hs");let h=pt(l,O(0,d+.05,0,0,Math.PI/2));if(o==="flat"){s.add("stone",St(c+.06,.07,u+.06,1.2,1.2),pt(l,O(0,d+.05,0)),"#e8cfa4");for(let f of[-1,1])s.add("stone",St(.05,.09,u+.06,1.2,1.2),pt(l,O(f*(c/2+.01),d+.12,0)),"#e8cfa4");for(let f of[-1,1])s.add("stone",St(c+.06,.09,.05,1.2,1.2),pt(l,O(0,d+.12,f*(u/2+.01))),"#e8cfa4")}else o==="thatch"?s.add("thatch",Gv(u+.4,c+.36,.36),h):ps(s,h,u+.36,c+.34,.31,{ridge:(c+.34)/2*.74});if(s.add("wood",St(.3,.03,.12),pt(l,O(0,.03,u/2+.1)),"#a08a74"),a()<.7)for(let f=0;f<3;f++)s.add("wood",St(.1,.09,.1),pt(l,O(c/2+.1+f%2*.11,.05+(f>1?.09:0),-.1+f*.05,0,a())),"#c9a37a");if(a()<.6)for(let f=0;f<2;f++)s.add("clay",new es(.05,10,8),pt(l,O(-c/2-.09,.05,.12+f*.11,0,0,0,1,1.15,1)))}var nf={moat:{az:-.42,el:38,gate:2,B:[-17,-12.6,-8.4,-4.6,-1.25,7.2,11.2]},river:{az:-.18,el:40,gate:1,B:[-15,-10,-5.4,-1.4,7.4,12]},mount:{az:-.6,el:36,gate:0,B:[-14,-9.6,-6.2,-3.4,-1,7,9.4,12]},snow:{az:-.52,el:39,gate:1,B:[-13,-8,-3.2,7.6,11.6]},harbor:{az:-.3,el:42,gate:2,B:[-16,-11,-6.6,-1.8,7.6,11.6]},desert:{az:-.05,el:39,gate:3,B:[-15,-10.5,-6.2,-1.9,7.1,10.8]},plain:{az:-.7,el:37,gate:4,B:[-18,-12,-6.8,-1.6,7.6,12.6]}},Gl=class extends wi{get arch(){return nf[this.o.mood==="snow"&&this.terr==="mount"?"snow":this.terr]||nf.plain}constructor(t,e){if(e.pmood&&(e={...e,mood:e.pmood,season:e.pseason,seed:7}),super(t,e),this.R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.siege){let n=this.arch;this.elH=n.el,this.fire.clear(),this.fireN=0,this.glowK=0,this.fireSpots=this.fs14;for(let[i,r]of this.camp)this.fire.add(i,this.h(i,r)+.02,r,.16,0,.55);this.az=this.az0=this.arch.az,this.tgt.x=sn-.05}this.el=cs.degToRad(this.elH||38),this.resize(),e.plate&&this.setPlate(e.plate)}get terr(){return this.o.terr||"plain"}WHv(){return fs}riverX(t){return this.terr==="moat"?6.83:5.45+Math.sin(t*.55+.6)*.1}fordK(t){let e=0;for(let n of this.fords||[])e=Math.max(e,1-Ot(.45,.95,Math.abs(t-n)));return e}wetAt(t,e){let n=0,i=this.terr;if(i==="moat"){let r=5.92+(ln(t*1.3+3,e*1.3)-.5)*.34+Math.sin(e*.7)*.05;n=Ot(0,.34,t-r)*(1-Ot(7.95,8.05,t))}if(i==="river"){let r=Math.abs(t-this.riverX(e))+(ln(t*2.2+3,e*2.2)-.5)*.22;n=1-Ot(.62,1.02,r),n=Math.min(n,1-this.fordK(e)*.62)}if(i==="harbor"){let r=e-(4.86+Math.sin(t*.8)*.12+(t<4.4?(4.4-t)*.55:0))+(ln(t*2,e*2)-.5)*.2;n=Math.max(n,Ot(0,.7,r)*(t>7.9?1-Ot(7.9,8,t):1))}return n}h(t,e){let n=super.h(t,e),i=this.terr;if(this.o.siege&&(n=Wt(n,kl+n*.35,Ot(8.75,9.55,t))),i==="river"||i==="harbor"||i==="moat"){let r=this.wetAt(t,e);n=Wt(n*(1-Ot(0,.5,r)*.8),-.4,r)}if(i==="mount"){n-=.5*(1-Ot(2.6,7.3,t));for(let o of[xe(6,1),xe(6,6)]){let a=Math.hypot(t-o[0],(e-o[1])*1.05)+(ln(t*2.6,e*2.6)-.5)*.18;n=Math.max(n,Wt(n,.62+o[1]*0,1-Ot(.55,1.12,a)))}let r=e<-.35?-.35-e:e>6.6?e-6.6:0;r>0&&(n+=Ot(2.4,4.6,t)*(1-Ot(7.3,7.9,t))*Ot(0,1.1,r)*(1.1+ln(t*1.2,e*1.2)*1.5)),t>13&&(n+=Ot(13,19,t)*2.6*xn(t*.3,e*.3))}if(i==="desert"&&(t<-1||e<-1.2||e>7.4)){let r=Math.max(-1-t,-1.2-e,e-7.4);n+=Ot(0,4,r)*(.55+.55*Math.sin(t*.7+e*.45+Math.sin(e*.4)*1.4))}return t>8.9||i!=="moat"||(n*=.6),n}deck(t,e){if(this.terr==="moat"){if(this.brK>.98&&Math.abs(e-Ue)<.92&&t>5.62&&t<7.95)return .075;if(this.pont&&Math.abs(e-this.pont[1])<.4&&t>5.7&&t<8)return .05;if(this.rub&&Math.abs(e-this.rub[1])<.52&&t>5.7&&t<9.2)return this.rubY(t)}return this.terr==="harbor"&&Math.abs(e-xe(5,6)[1])<.44&&t>4.4&&t<7.85?.09:null}rubY(t){return .06+.62*Ot(6.6,8.1,t)+.05*Math.sin(t*9)}ground0(t,e){let n=this.deck(t,e);return n??(this.o.siege&&t>rn-tn/2-.02&&t<rn+tn/2+.02?Math.abs(e-Ue)<Ei+.12||this.terr==="harbor"&&Math.abs(e-xe(8,6)[1])<.4?Math.max(.03,this.h(t,e)):fs:this.h(t,e))}ground(){let t=this.o,e=this.sea,n=this.wx.k,i=t.mood,r={...ef[i]||ef.plain};this.P=r;let o=i==="waste";this.wet=n==="rain"?1:n==="fog"?.5:n==="snow"||i==="snow"?.25:o?0:.34,this.terr==="river"&&(this.fords=[xe(6,1)[1],Ue,xe(6,6)[1]]),this.brK=0,e==="\uAC00\uC744"&&i!=="snow"&&(r.grass=[1.45,1.02,.75],r.sun="#F8CC90"),e==="\uBD04"&&i!=="snow"&&(r.grass=[1.06,1.1,1.02]),e==="\uACA8\uC6B8"&&i!=="snow"&&!o&&(r.grass=[1.3,1.12,1.5],r.g*=.7);let a=new j(r.sun),l=n==="rain"||n==="fog"||n==="snow",c=this.S,u=this.sun,d=this.sd=new F(-.8,l?.62:.5,-.4).normalize();u.position.set(sn+d.x*20,d.y*20,qe+d.z*20),u.color.copy(a).lerp(new j("#dfe6ea"),l?.65:0),u.intensity=l?1.75:4.3;let h=u.shadow;h.mapSize.set(4096,4096),Object.assign(h.camera,{left:-14,right:14,top:11.5,bottom:-10.5,near:2,far:46}),h.bias=-4e-4,h.normalBias=.02,h.radius=2.2,this.R.shadowMap.type=Vn,c.children.filter(M=>M.isHemisphereLight).forEach(M=>{M.color.set(r.sky),M.groundColor.set(r.gnd),M.intensity=l?2.2:1.35});let f=new j(r.fog).lerp(new j("#8f9a9c"),l?.45:0);c.fog.color.copy(f),c.background=f.clone(),this.env.uFog.value.copy(f),this.env.uSh.value.set(-d.x/d.y*.74,0,-d.z/d.y*.74);let p=l?[.46,.5,.54]:[.56,.52,.46];this.env.uTint.value.set(...p);{let M=new gi,x=new es(10,32,16),_=new ye({side:an,uniforms:{a:{value:new j(r.sky)},b:{value:f},c:{value:new j(r.gnd)},s:{value:a},d:{value:d}},vertexShader:"varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 a,b,c,s,d; varying vec3 v; void main(){ vec3 n=normalize(v); vec3 k=n.y>0.?mix(b*1.15,a*.85,pow(n.y,.5)):mix(b*.8,c*.5,pow(-n.y,.4)); k+=s*pow(max(dot(n,d),0.),60.)*${l?"1.":"7."}+s*pow(max(dot(n,d),0.),6.)*${l?".12":".5"}; gl_FragColor=vec4(k,1.); }`});M.add(new jt(x,_));let T=new Qs(this.R);this.envT=T.fromScene(M,.02).texture,c.environment=this.envT,c.environmentIntensity=l?.55:.42,T.dispose(),x.dispose(),_.dispose()}let v=M=>new Fi({vertexColors:!0,roughness:.9,metalness:0,...M}),m=this.wet,g=i==="snow",E=(M,x)=>(g&&(M.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vNw=normalize(mat3(modelMatrix)*objectNormal);`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.92),smoothstep(.35,.8,vNw.y)*${x});`)}),M),w=M=>{let x=M.onBeforeCompile;return M.onBeforeCompile=_=>{x&&x(_),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.)).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; `+ai.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")).replace("#include <map_fragment>",`#include <map_fragment>
 { float l=dot(diffuseColor.rgb,vec3(.33,.45,.22)); diffuseColor.rgb=mix(vec3(l)*vec3(1.05,1.02,.94),diffuseColor.rgb,.30)*1.05; vec2 q=vec2(vQ.z+vQ.x*.7,vQ.y); float st=nN(vec2(q.x*2.3,q.y*.5))*.6+nN(q*vec2(7.,1.6))*.4; diffuseColor.rgb*=.72+.46*st; float mo=smoothstep(.50,.78,nN(q*vec2(1.6,1.1)+4.)*.6+nN(q*6.)*.4+(.55-vQ.y)*.20); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.075,.022)*(.7+nN(q*30.)*.8),mo*${o||g?".1":".62"}); diffuseColor.rgb*=smoothstep(-.5,.5,vQ.y)*.35+.65; }`)},M.customProgramCacheKey=()=>"moss"+g+o,M},b=In("stone");this.K=new li;let y=o;this.mats={stone:E(v({map:b,bumpMap:b,bumpScale:3,roughness:.92-.3*m,color:y?"#e9c79a":"#cfd2cc"}),.85),tile:E(v({color:"#4b504e",roughness:.62-.22*m,metalness:.05,side:Ee}),.9),wood:E(v({map:ds(128,128,(M,x,_)=>{let T=Ye(3);M.fillStyle="#74614c",M.fillRect(0,0,x,_);for(let S=0;S<220;S++){let A=50+T()*90|0;M.fillStyle=`rgba(${A+18},${A+2},${A*.78|0},.30)`,M.fillRect(0,T()*_,x,1+T()*2)}},1),roughness:.86-.25*m}),.5),hf:v({map:In("house_f",!1),roughness:.95}),hs:v({map:In("house_s",!1),roughness:.95}),pav:v({map:In("pavil",!1),roughness:.75}),gate:v({map:In("gate",!1),roughness:.7}),thatch:E(v({map:In("thatch"),bumpMap:In("thatch"),bumpScale:2,roughness:1,color:"#e6dcc6"}),.9),cloth:v({roughness:1,side:Ee}),clay:v({color:"#6b4634",roughness:.5}),rock:E(v({map:In("dirt"),bumpMap:In("dirt"),bumpScale:3,color:y?"#c9a274":"#8f8d84",roughness:.95-.3*m}),.9)},this.mats.stone=w(this.mats.stone),this.terrain()}terrain(){let r=new De(52,40,400,300);r.rotateX(-Math.PI/2),r.translate(sn+1,0,qe-6);let o=r.attributes.position,a=new Float32Array(o.count*4),l=this.o,c=this.terr,u=this.P,d=Object.keys(l.cells).filter(v=>l.cells[v]==="f").map(v=>xe(...v.split(",").map(Number)));for(let v=0;v<o.count;v++){let m=o.getX(v),g=o.getZ(v),E=this.h(m,g);o.setY(v,E);let w=.14,b=Math.hypot(this.h(m+w,g)-E,this.h(m,g+w)-E)/w,y=xn(m*.55+20,g*.55,4),M=xn(m*1.9,g*1.9+8,3),x=Ot(.66-u.g*.46,.8-u.g*.3,y*.8+M*.32),_=Math.abs(g-(qe+Math.sin(m*.42)*.55+(M-.5)*.5)),T=(1-Ot(.1,.62,_))*.8;if(l.siege&&m>9.4){let L=1-Ot(.3,.95,Math.abs(m-11.55-Math.sin(g*.5)*.5+(M-.5)*.7));T=Math.max(T,L)}for(let[L,N]of d){let B=Math.hypot(m-L,g-N);B<1&&(x=Math.max(x,(1-Ot(.4,1,B))*.8))}x*=1-T*.85;let S=this.wetAt(m,g),A=Ot(0,.25,S);x*=1-A;let I=Ot(.75,1.5,b+(M-.5)*.5);c==="mount"&&(I=Math.max(I,Ot(.25,.5,E-.1)*.9*(m<8?1:0)));let C=m<-.4?1-Ot(.5,2.4,Math.abs(m+1.8)):0;x*=1-C*.55,l.siege&&m>8.6&&m<17&&(x*=.62);for(let[L,N]of this.pools){let B=Math.hypot(m-L,g-N);S=Math.max(S,(1-Ot(.36,.82,B))*.9)}a.set([x,S,T,I],v*4)}r.setAttribute("aS",new _e(a,4)),r.computeVertexNormals();let h=this.wet,f=new Fi({map:In("dirt"),roughness:1,metalness:0});f.onBeforeCompile=v=>{Object.assign(v.uniforms,{tG:{value:In("grass")},tR:{value:In("stone")},cD:{value:new F(...u.dirt)},cG:{value:new F(...u.grass)},uWet:{value:h}}),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS; varying vec4 vS; varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=aS; vP=position;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tR; uniform vec3 cD; uniform vec3 cG; uniform float uWet; varying vec4 vS; varying vec3 vP; float gWet; ${ai.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")}`).replace("#include <map_fragment>",`vec2 q=vP.xz*.36; mat2 r=mat2(.8,.6,-.6,.8); vec3 d=texture2D(map,q).rgb, d2=texture2D(map,r*q*.31).rgb; d=d*(d2/vec3(.245,.153,.071)*.55+.45); d=mix(vec3(dot(d,vec3(.35,.5,.15))),d,.66)*cD*.92; vec3 gg=texture2D(tG,q*1.05).rgb, g2=texture2D(tG,r*q*.29).rgb; gg=gg*(g2/vec3(.109,.107,.026)*.5+.5)*cG; gg=mix(vec3(dot(gg,vec3(.33))),gg,.74)*vec3(1.02,.98,1.0);
    float lum=dot(gg,vec3(.33)); float nz=wvN(vP.xz*1.7)*.6+wvN(vP.xz*5.3)*.4; float ga=smoothstep(.36,.64,vS.x+(nz-.5)*.75+(lum-.09)*1.6); vec3 k=mix(d,gg,ga); k*=mix(1.,1.16,vS.z*(1.-ga)); vec3 rk=mix(vec3(dot(d,vec3(.4))),d,.35)*1.15; k=mix(k,rk,vS.w*smoothstep(.3,.6,nz+vS.w*.4));
    float pud=smoothstep(.62,.70,wvN(vP.xz*.83+11.)*.75+wvN(vP.xz*2.9)*.25+(uWet-.6)*.11+vS.z*.045-vS.w)*(1.-ga)*step(.2,uWet); float damp=clamp(uWet*.55*(1.-ga*.5)+smoothstep(.02,.35,vS.y)*.9,0.,1.); gWet=max(damp*.62,pud*.97); k*=mix(1.,.52,max(damp*.8,pud)); diffuseColor.rgb=k;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.97,.06,smoothstep(.55,.97,gWet)); roughnessFactor=min(roughnessFactor,1.-gWet*.45);").replace("#include <normal_fragment_maps>","{ float e=.02; float a=nN(vP.xz*26.)+nN(vP.xz*61.)*.5; float bx=nN((vP.xz+vec2(e,0.))*26.)+nN((vP.xz+vec2(e,0.))*61.)*.5-a, bz=nN((vP.xz+vec2(0.,e))*26.)+nN((vP.xz+vec2(0.,e))*61.)*.5-a; vec3 nw=vec3(-bx,0.,-bz)*.55*(1.-smoothstep(.6,.95,gWet)); normal=normalize(normal+(viewMatrix*vec4(nw,0.)).xyz); }")};let p=this.terM=new jt(r,f);p.receiveShadow=!0,this.S.add(p)}water(){let t=this.terr,e=[];if(t==="river"||t==="moat"){let l=new De(t==="moat"?2.5:3,44,1,1);l.rotateX(-Math.PI/2),l.translate(t==="moat"?6.85:5.45,0,-5),e.push([l,-.13])}if(t==="harbor"){let l=new De(46,16,1,1);l.rotateX(-Math.PI/2),l.translate(6,0,12),e.push([l,-.1])}for(let[l,c]of this.pools){let u=new De(1.7,1.7);u.rotateX(-Math.PI/2),u.translate(l,0,c),e.push([u,-.045])}if(!e.length)return;let n=this.sea==="\uACA8\uC6B8"||this.o.mood==="snow",i=t==="river"||t==="moat"?1:0,r=new Fi({color:n?"#b9cdd6":t==="marsh"?"#39412c":"#2f4642",roughness:n?.28:.09,metalness:0,transparent:!0,opacity:n?.94:.84}),o=this.env.uTime,a=this.wx.k==="rain"?1:0;r.onBeforeCompile=l=>{l.uniforms.uTime=o,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vP; ${ai.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")}`).replace("#include <normal_fragment_maps>",`{ vec2 q=vP.xz; vec2 f=vec2(${t==="moat"?"uTime*.03,-uTime*.10":i?"uTime*.05,-uTime*.55":"uTime*.12,uTime*.10"}); float e=.03; vec2 a=q*vec2(3.4,${i?"1.7":"3.4"})+f*2., b=q*8.5+f*4.; float h0=nN(a)+nN(b)*.4${a?"+nN(q*24.+uTime*7.)*.35":""}; float h1=nN(a+vec2(e*3.4,0.))+nN(b+vec2(e*8.5,0.))*.4${a?"+nN((q+vec2(e,0.))*24.+uTime*7.)*.35":""}; float h2=nN(a+vec2(0.,e*3.))+nN(b+vec2(0.,e*8.5))*.4${a?"+nN((q+vec2(0.,e))*24.+uTime*7.)*.35":""}; vec3 n=vec3(h0-h1,0.,h0-h2)*${n?".25":"1.35"}; normal=normalize(normal+(viewMatrix*vec4(n,0.)).xyz); }`).replace("#include <color_fragment>",`#include <color_fragment>
 { vec2 q=vP.xz; float fo=nN(q*vec2(5.,${i?"1.6":"5."})+vec2(0.,-uTime*${i?"1.5":".2"})); diffuseColor.rgb+=vec3(.22,.25,.24)*smoothstep(.86,.99,fo)*${n?"0.":t==="river"?".8":".12"}; ${n?"float ck=smoothstep(.03,.0,abs(nN(q*4.)-.5)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.93,.97),ck*.5);":""} }`)};for(let[l,c]of e){let u=new jt(l,r);u.position.y=c,u.renderOrder=1,u.receiveShadow=!0,this.S.add(u)}}flora(){let t=this.rnd,e=this.o,n=e.mood,i=n==="snow",r=this.terr,o=this.sea,a=n==="waste",l=i?"pineS":"pine",c=i?"winter":o==="\uBD04"?"spring":o==="\uAC00\uC744"?"autumn":o==="\uACA8\uC6B8"?"winter":"green",u=[],d=this.wx.k==="rain"?.8:.98;this.cellTrees={};let h=(T,S,A,I)=>u.push([T,this.h(T,S)-.02,S,I?l:c,t()*3|0,A*(I?.185:.172),d*(.86+t()*.24),t()<.5]);for(let T in e.cells)if(e.cells[T]==="f"){let[S,A]=xe(...T.split(",").map(Number));if(e.siege)for(let I=0;I<3;I++){let C=I*2.1+t();h(S+Math.cos(C)*.27,A+Math.sin(C)*.25,.52+t()*.18,t()<.35)}else for(let I=0;I<5;I++){let C=Math.PI*(1.02+I*.24)+(t()-.5)*.12;h(S+Math.cos(C)*.46,A+Math.sin(C)*.44,.62+t()*.24,t()<.4)}}let f=a?60:n==="forest"?620:n==="hill"||r==="mount"?430:360;for(let T=0,S=0;T<f&&S<6e3;S++){let A=sn+(t()-.5)*42,I=qe+(t()-.66)*32;Math.hypot(Math.max(-3.4-A,0,A-12.4),Math.max(-1-I,0,I-7.3))<.1||I>8.6&&t()<.75||e.siege&&A>7.4&&A<9.8||e.siege&&A>9.8&&A<21&&t()<.72||A>-5.4&&A<5.4&&I>-7.4&&I<0&&t()<.88||A<-.8&&A>-4.8&&I>-.8&&I<7.4||this.wetAt(A,I)>.1||xn(A*.33+3,I*.33)<.45&&t()<.86||(h(A,I,.62+t()*.38,t()<(n==="hill"||r==="mount"?.75:.3)),T++)}let p={el:this.el,uRt:this.env.uR,uTime:this.env.uTime,uFog:this.env.uFog,uFr:this.env.uFr,uPos:this.uPos},v=this.wx.k!=="clear"&&this.wx.k!=="wind",m=i?[.98,1.02,1.08]:v?[.8,.86,.86]:[1.04,.98,.84];this.S.add(oi(u,{...p,uTint:{value:new F(...m)},map:Pn("art/n_trees.webp"),sun:this.sd,sway:.012*(this.wx.k==="wind"?3:1)}));let g=[],E=[],w=a?160:i?700:3e3;for(let T=0;T<w*7&&E.length<w;T++){let S=sn+(t()-.45)*27,A=qe+(t()-.55)*19;xn(S*.55+20,A*.55,4)<.52-this.P.g*.22+t()*.16||Math.abs(A-qe-Math.sin(S*.42)*.55)<.5&&t()<.8||e.siege&&S>7.6&&S<8.95||this.deck(S,A)!=null||this.wetAt(S,A)>.12||E.push([S,this.h(S,A)-.012,A,"grass",t()<.85?t()<.5?0:1:2,.06+t()*.08,.42+t()*.3,t()<.5])}if(r==="river"||r==="marsh"||r==="harbor"||r==="moat")for(let T=0;T<900;T++){let S,A;if(r==="moat"){if(A=-16+t()*27,S=5.98+t()*.3-t()*t()*.5,Math.abs(A-Ue)<1)continue}else if(r==="river"){if(A=-9+t()*20,S=this.riverX(A)+(t()<.5?-1:1)*(.84+t()*.2),this.fordK(A)>.3)continue}else{let C=this.pools[t()*this.pools.length|0];if(!C||T>420)break;let L=t()*6.3;S=C[0]+Math.cos(L)*(.5+t()*.14),A=C[1]+Math.sin(L)*(.5+t()*.14)}let I=t()<.45;E.push([S,Math.max(-.12,this.h(S,A))-.02,A,"grass",I?3:t()<.5?0:1,(I?.15:.1)+t()*.12,.42+t()*.34,t()<.5])}if(r==="moat"||r==="river")for(let T=0;T<46;T++){let S=-15+t()*26;if(Math.abs(S-Ue)<1.3||this.fordK(S)>.1)continue;let A=(r==="moat"?5.62:this.riverX(S)-1.15)-t()*.35;S>-.4&&S<6.6&&t()<.7||g.push([A,this.h(A,S)-.03,S,"green",t()*3|0,(.24+t()*.22)*.172,d*(.8+t()*.2),t()<.5])}if(e.siege&&!a)for(let T=0;T<260;T++){let S=-6+t()*17;Math.abs(S-Ue)<Ei+.3||E.push([rn-tn/2-.06-t()*.08,r==="moat"?-.14:0,S,"grass",t()*3|0,.12+t()*.16,.44+t()*.25,t()<.5])}let b=i?[1.5,1.35,1.9]:o==="\uAC00\uC744"?[1.5,1.06,.75]:o==="\uACA8\uC6B8"?[1.45,1.2,1.05]:a?[1.5,1.2,.8]:[.74,.74,.5];this.S.add(oi(E,{...p,map:Pn("art/n_grassclump.webp"),uTint:{value:new F(...b).multiplyScalar(d*.92)},sway:.09})),g.length&&this.S.add(oi(g,{...p,uTint:{value:new F(...m)},map:Pn("art/n_trees.webp"),sun:this.sd,sway:.02}));let y=T=>{let S=new Gn(1,2),A=S.attributes.position;for(let C=0;C<A.count;C++){let L=A.getX(C),N=A.getY(C),B=A.getZ(C),U=.72+.5*ln(L*1.5+T,B*1.5+N*1.7)+.12*ln(L*5+T,B*5+N*4);A.setXYZ(C,L*U,N*U*.72,B*U)}S.computeVertexNormals();let I=S.attributes.uv;for(let C=0;C<I.count;C++)I.setXY(C,A.getX(C)*.5+A.getZ(C)*.3,A.getY(C)*.6+A.getZ(C)*.3);return S},M=[y(3),y(9),y(17)];this.rocks=M;let x=this.K,_=(T,S,A,I)=>x.add("rock",M[t()*3|0],O(T,this.h(T,S)+A*.12,S,0,t()*6,0,A,A*(I||1),A*(.8+t()*.4)));for(let T=0;T<110;T++){let S=sn+(t()-.5)*26,A=qe+(t()-.6)*18,I=S>-.6&&S<12&&A>-.6&&A<6.6;this.deck(S,A)!=null||this.wetAt(S,A)>.1||e.siege&&S>5.5&&S<9.4&&r==="moat"||e.siege&&S>7.4&&S<9||_(S,A,I?.02+t()*.03:.03+t()*t()*.24)}if(r==="river")for(let T of this.fords)for(let S=0;S<13;S++)_(4.7+S*.125+(t()-.5)*.12,T+(t()-.5)*.6,.05+t()*.05,.7);if(r==="mount")for(let T=0;T<120;T++){let S=4.6+t()*3,A=-1.6+t()*9.6,I=Math.min(...[xe(6,1),xe(6,6)].map(C=>Math.hypot(S-C[0],A-C[1])));I<.68||A>1.75&&A<4.4||I>1.25&&A>-.3&&A<6.5||_(S,A,.09+t()*.16,1.1+t()*.8)}}props(){let t=this.K,e=this.rnd,n=this.o,i=(g,E)=>this.h(g,E),o="#"+new j(n.color(n.aO??1)).clone().lerp(new j("#5a4636"),.25).getHexString(),a="#"+new j(n.color(n.dO)).lerp(new j("#5a4636"),.3).getHexString();this.camp=[],this.cf=[];let l=(g,E,w,b)=>{let y=i(g,E),M=O(g,y,E,0,e()*.8-.4,0,w,w,w),x=16,_=(T,S,A,I,C)=>{let L=[],N=[],B=[];for(let V=0;V<x*2;V++){let G=V/(x*2)*6.2832,q=(V+1)/(x*2)*6.2832,it=Z=>1+(Z%2?.035:-.015),at=(Z,lt,Et)=>[Math.cos(Z)*Wt(T,S,Et)*it(lt),I+A*(Et-(C?Math.sin(Et*Math.PI)*.1:0)),Math.sin(Z)*Wt(T,S,Et)*it(lt)],Pt=4;for(let Z=0;Z<Pt;Z++){let lt=at(G,V,Z/Pt),Et=at(q,V+1,Z/Pt),Ft=at(q,V+1,(Z+1)/Pt),ut=at(G,V,(Z+1)/Pt);for(let Me of[lt,Ft,Et,lt,ut,Ft])L.push(...Me);let Nt=V%2?.95:.8;for(let Me=0;Me<6;Me++)B.push(Nt,Nt,Nt)}}let U=new ue;return U.setAttribute("position",new Ct(L,3)),U.setAttribute("color",new Ct(B,3)),U.computeVertexNormals(),U};t.add("cloth",_(.4,.4,.22,0),M,"#c8b893"),t.add("cloth",_(.47,.03,.4,.2,1),M,"#dccfae"),t.add("cloth",_(.475,.455,.045,.185),M,b),t.add("cloth",_(.415,.405,.05,0),M,b),t.add("wood",ae(.012,.015,.8),pt(M,O(0,.4,0))),t.add("cloth",new De(.18,.21),pt(M,O(0,.105,.412)),"#2a211a");for(let T=0;T<8;T++){let S=T*.785+.3;t.add("wood",ae(.003,.003,.42,4),pt(M,O(Math.cos(S)*.53,.12,Math.sin(S)*.53,Math.sin(S)*-.9,0,Math.cos(S)*.9)),"#d8cbb0")}},c=(g,E,w)=>{let b=O(g,i(g,E),E,0,w,0,.72,.72,.72);t.add("wood",St(.5,.02,.02),pt(b,O(0,.22,0)));for(let y of[-1,1])t.add("wood",ae(.013,.016,.3),pt(b,O(y*.23,.13,0)));for(let y=0;y<6;y++)t.add("wood",ae(.006,.007,.62,5),pt(b,O(-.2+y*.08,.3,.03,-.14,0,(e()-.5)*.08)),"#a5825c"),t.add("clay",new Tn(.013,.06,5),pt(b,O(-.2+y*.08,.62,-.015,-.14)),"#b9bdbb")},u=(g,E,w)=>t.add("wood",St(.13*w,.12*w,.13*w),O(g,i(g,E)+.055*w,E,0,e()*2),"#b8906a"),d=(g,E)=>t.add("wood",ae(.05,.045,.13,12),O(g,i(g,E)+.06,E),"#8a674a"),h=(g,E,w,b)=>{let y=Math.ceil(Math.hypot(w-g,b-E)/.16),M=-Math.atan2(b-E,w-g);for(let x=0;x<=y;x++){let _=Wt(g,w,x/y),T=Wt(E,b,x/y);t.add("wood",ae(.013,.017,.3+e()*.05,6),O(_,i(_,T)+.12,T,(e()-.5)*.1,0,(e()-.5)*.1),"#9a785a")}for(let x of[.1,.21])t.add("wood",St(Math.hypot(w-g,b-E),.018,.018),O((g+w)/2,i((g+w)/2,(E+b)/2)+x,(E+b)/2,0,M),"#8d6c50")},f=(g,E,w)=>{let b=O(g,i(g,E)+.13,E,0,w);t.add("wood",ae(.02,.02,.8,7),pt(b,O(0,0,0,0,0,Math.PI/2)),"#8a6a4e");for(let y=0;y<7;y++)for(let M of[-1,1])t.add("wood",ae(.004,.011,.42,6),pt(b,O(-.33+y*.11,0,0,M*.8)),"#a07c5a")},p=(g,E,w)=>{let b=O(g,i(g,E),E,0,w);for(let y of[-1,1]){t.add("wood",St(.72,.04,.04),pt(b,O(0,.08,y*.17))),t.add("wood",St(.04,.46,.04),pt(b,O(.12,.28,y*.17,0,0,.42))),t.add("wood",St(.04,.46,.04),pt(b,O(-.06,.28,y*.17,0,0,-.42)));for(let M of[-.28,.28])t.add("wood",ae(.09,.09,.03,14),pt(b,O(M,.08,y*.21,Math.PI/2)))}t.add("wood",ae(.018,.018,.42,8),pt(b,O(.03,.47,0,Math.PI/2))),t.add("wood",St(.95,.03,.03),pt(b,O(-.16,.4,0,0,0,.42)),"#a5815f"),t.add("rock",this.rocks[1],pt(b,O(.27,.5,0,0,0,0,.09,.09,.09)))},v=n.siege;[[-3.6,.2,.72],[-4.5,1.2,.75],[-3.7,3,.72],[-4.6,3.9,.78],[-3.5,5.7,.75],[-4.4,6.4,.72],[-5.3,2.4,.7],[-5.6,.2,.7],[-5.5,5.1,.72],[-6.4,3.6,.72],[-5.2,-2,.7],[-6.2,-3.2,.7],[-5,-4.4,.68],[-6.6,-.9,.7]].forEach(([g,E,w])=>{this.wetAt(g,E)<.1&&l(g,E,w,o)}),this.cf.push([-2.9,2],[-3,4.6]),c(-2.5,2.7,1.3),c(-2.6,5.4,1.4),v||(f(-.9,.4,1.3),f(-.9,5.6,1.6));for(let g=0;g<22;g++)(e()<.6?u:d)(-2.6-e()*2.6,-1+e()*7,.55+e()*.4);v&&this.engines(t),this.flags=[[-2.7,1.2],[-2.8,4]],v||([[13.6,1,.75],[14.5,2.5,.8],[13.7,4,.75],[14.6,5.5,.75],[15.6,1.2,.7],[15.8,4.2,.72]].forEach(([g,E,w])=>l(g,E,w,a)),this.cf.push([13,2.4]),f(12.7,.2,1.3),f(12.7,5.6,1.6),c(12.9,3.4,1.5)),!v&&this.terr!=="mount"&&this.terr!=="desert"&&(((E,w,b,y)=>{for(let M=0;M<y/.11;M++)for(let x=0;x<b/.5;x++){let _=E+(x+.5)*.5-b/2,T=w+M*.11-y/2;t.add("cloth",St(.48,.05,.05),O(_,i(_,T)+.02,T),this.sea==="\uAC00\uC744"?"#b8923c":this.sea==="\uACA8\uC6B8"?"#8d846c":"#5f7038")}})(3.6,-2.9,2.6,1.1),mo(t,1.2,i(1.2,-3.3),-3.3,.3,.95,"thatch",e),mo(t,5.7,i(5.7,-3.5),-3.5,-.25,.7,"thatch",e),h(2.1,-2.2,5.1,-2.15));for(let[g,E]of this.cf){let w=i(g,E);for(let b=0;b<5;b++)t.add("wood",ae(.014,.018,.2,6),O(g+Math.cos(b*1.25)*.05,w+.05,E+Math.sin(b*1.25)*.05,Math.sin(b*1.25)*.9,0,-Math.cos(b*1.25)*.9),"#4a3626");for(let b=0;b<8;b++)t.add("rock",this.rocks[0],O(g+Math.cos(b*.785)*.13,w+.02,E+Math.sin(b*.785)*.13,0,b,0,.035,.03,.035));this.camp.push([g,E])}this.terr==="harbor"&&this.dock(),v&&this.spots(t,u,d,f),v||(this.K.build(this.mats,this.S),this.flagsUp(),this.crowdField())}spots(t,e,n,i){let r=this.terr,o=(a,l)=>this.h(a,l);if(r==="river"){mo(t,7.15,o(7.15,-.35),-.35,.1,.62,"thatch",()=>.9),mo(t,7.2,o(7.2,-1.25),-1.25,-.1,.62,"tile",()=>.9);for(let a=0;a<9;a++)(a%2?e:n)(6.75+a%3*.17,.18+(a/3|0)*.13,.8)}if(r==="desert")for(let[a,l]of[[5,1],[6,6]]){let[c,u]=xe(a,l),d=u-.44,h=o(c,d),f=14;for(let p=0;p<3;p++)for(let v=0;v<f;v++){let m=(v+p*.5)/f*6.283;t.add("stone",St(.105,.07,.08,.9,.9),O(c+Math.cos(m)*.23,h+.03+p*.07,d+Math.sin(m)*.23,0,-m+Math.PI/2))}t.add("clay",ae(.19,.19,.02,16),O(c,h+.12,d),"#1c2c30");for(let p of[-1,1])t.add("wood",ae(.018,.02,.52,6),O(c+p*.24,h+.26,d));t.add("wood",ae(.02,.02,.56,8),O(c,h+.46,d,0,0,Math.PI/2)),t.add("wood",ae(.045,.036,.08,10),O(c+.06,h+.3,d))}if(r==="plain")for(let[a,l]of[[7,1],[7,4],[7,6]]){let[c,u]=xe(a,l);i(c-.52,u-.34,1.2),i(c-.52,u+.34,1.9)}}engines(t){let e=(r,o)=>this.h(r,o),n="wood",i=(r,o,a,l)=>{let c=O(r,e(r,o),o,0,a,0,l,l,l),u=2.3;for(let d of[-1,1])for(let h of[-1,1])t.add(n,ae(.035,.045,u,6),pt(c,O(d*.34,u/2+.12,h*.34,h*.055*-1,0,d*.055)),"#a07a58");for(let d=0;d<4;d++){let h=.24+d*.56,f=.8-d*.075;t.add(n,St(f+.06,.05,f+.06),pt(c,O(0,h,0)),"#9a7554");for(let p of[-1,1])t.add(n,St(.04,.4,f-.04),pt(c,O(p*(f/2-.02),h+.24,0)),"#7e5d42"),t.add(n,St(f-.04,.4,.04),pt(c,O(0,h+.24,p*(f/2-.02))),"#74553c"),t.add(n,St(f*1.12,.035,.02),pt(c,O(0,h+.26,p*(f/2+.02),0,0,.5*p)),"#b08a66"),t.add(n,St(.02,.035,f*1.12),pt(c,O(p*(f/2+.02),h+.26,0,.5*p)),"#b08a66")}t.add("cloth",St(.92,.03,.92),pt(c,O(0,u+.42,0)),"#6d5a40"),t.add(n,St(.74,.05,.74),pt(c,O(0,u+.14,0)),"#9a7554");for(let d of[-1,1])for(let h of[-1,1])t.add(n,ae(.02,.02,.3,5),pt(c,O(d*.32,u+.28,h*.32)),"#80604a");for(let d of[-.3,0,.3])for(let h of[-1,1])t.add(n,ae(.13,.13,.06,16),pt(c,O(d,.12,h*.42,Math.PI/2)),"#6d4f38");t.add(n,St(.5,.03,.5),pt(c,O(.52,u-.16,0,0,0,-.9)),"#8d6b4e")};i(-1.55,-1.7,.12,.8),i(1.1,-3.3,.18,.8),this.arms=[],this.treb(-.35,1.15,.05,.86),this.treb(-.45,4.65,-.05,.86),this.terr==="moat"&&(this.foeT=this.treb(12.9,2.7,Math.PI-.08,.74,1))}treb(t,e,n,i,r){let o="wood",a=this.h(t,e),l=new $e,c=new li;for(let p of[-1,1])c.add(o,St(1.5,.06,.07),O(0,.1,p*.26),"#d8bd9a"),c.add(o,St(.06,1.02,.06),O(.21,.56,p*.24,0,0,.4),"#e0c7a4"),c.add(o,St(.06,1.02,.06),O(-.21,.56,p*.24,0,0,-.4),"#e0c7a4"),c.add(o,St(.6,.045,.04),O(0,.45,p*.26),"#c0a484");for(let p of[-.62,0,.62])c.add(o,St(.06,.06,.62),O(p,.1,0),"#c0a484");c.add(o,ae(.03,.03,.62,8),O(0,1,0,Math.PI/2),"#8a6a4e"),c.add(o,ae(.07,.07,.44,12),O(-.55,.22,0,Math.PI/2),"#a5815f");for(let p of[-1,1])for(let v=0;v<4;v++)c.add(o,ae(.01,.01,.34,5),O(-.55,.22,p*.27,0,0,v*.785),"#8a6a4e");for(let p=0;p<8;p++)c.add("rock",this.rocks[p%3],O(-.98+p%3*.16,.07+(p>5?.11:0),.46+(p>>1)%3*.12,0,p,0,.085,.08,.085));c.build(this.mats,l);let u=new $e,d=new li;d.add(o,ae(.028,.05,1.75,8),O(-.42,0,0,0,0,Math.PI/2),"#e8d0ae"),d.add(o,St(.3,.34,.34),O(.46,-.26,0),"#a5866a"),d.add("clay",St(.31,.04,.35),O(.46,-.2,0),"#565858"),d.add("clay",St(.31,.04,.35),O(.46,-.34,0),"#565858"),d.add("cloth",St(.18,.03,.14),O(-1.28,-.05,0),"#4a3a28"),d.build(this.mats,u);let h=new jt(this.rocks[0],this.mats.rock.clone());h.material.vertexColors=!1,h.position.set(-1.28,.07,0),h.visible=!1,h.castShadow=!0,u.add(h),u.position.set(0,1,0),u.rotation.z=-1.15,l.add(u),l.position.set(t,a,e),l.rotation.y=n,l.scale.setScalar(i),this.S.add(l);let f={G:l,g:u,b:h,x:t,y:a,z:e,a:n,s:i,foe:r,l:0,t:null};return r||this.arms.push(f),(this.trebs=this.trebs||[]).push(f),f}setLoad(t,e){for(let n of this.trebs||[])if(!!n.foe==!!e&&n.l!==t){let i=n.g.rotation.z,r=[-1.15,-.18,.6,.66][t],o=this.now,a=t>n.l?2200:400;n.l=t;let l=n.t={};t<2&&(n.b.visible=!1),this.tweens.push(c=>{if(n.t!==l)return!1;let u=ge((c-o)/a,0,1),d=Math.floor(u*6)/6,h=Wt(d,u,.35);return n.g.rotation.z=Wt(i,r,h),u<1&&Math.random()<.1&&this.puff(n.x-.4*Math.cos(n.a),n.z,1,"#a5977c",.5),u>=1&&t>=2&&(n.b.visible=!0,n.b.scale.setScalar(t>=3?.185:.125),this.puff(n.x-1*Math.cos(n.a)*n.s,n.z,4,"#a5977c",.6)),u<1}),n.pull=[o,o+a]}}sling(t,e,n,i,r,o,a){let l=o?[this.foeT].filter(Boolean):this.arms||[],c=this.now;l.forEach((u,d)=>{let h=d*150,f=u.t={},p=u.g.rotation.z,v=h+330,m=1050,g=u.b.clone();g.material=u.b.material,g.visible=!1;let E=(a?.185:.125)*u.s;g.scale.setScalar(E);let w=!1,b=!1,y=new F;u.l=0,this.tweens.push(M=>{let x=M-c-h,_=ge(x/430,0,1);u.t===f&&(u.g.rotation.z=x<430?Wt(p,-1.62,_*_*_*(_*(6*_-15)+10)):-1.15-.47*Math.exp(-(x-430)/500)*Math.cos((x-430)/170));let T=ge((M-c-v)/m,0,1);if(M-c>v&&!w&&(w=!0,u.b.visible=!1,u.g.updateWorldMatrix(!0,!1),y.set(-1.28,.1,0).applyMatrix4(u.g.matrixWorld),this.S.add(g),g.visible=!0,this.puff(u.x,u.z,8,"#a5977c",1.1)),w&&!b){let S=d?Math.random()*0+.1:0;g.position.set(Wt(y.x,e+S,T),Wt(y.y,n,T)+7.2*T*(1-T),Wt(y.z,i+(d?.22:0),T)),g.rotation.set(x*.008,x*.006,0),Math.random()<.6&&this.emit({x:g.position.x,y:g.position.y,z:g.position.z,vx:0,vy:0,vz:0,g:0,c:new j("#8d8674"),s:.1,gs:.22,a:.32,t0:this.now,T:460}),T>=1&&(b=!0,this.S.remove(g),this.boom(e+S,n,i+(d?.22:0),a?44:24),d===0&&r&&r())}return x<2600})}),l.length||r&&r()}boom(t,e,n,i=26){this.shake(.14,420);for(let r=0;r<i;r++)this.emit({x:t+(Math.random()-.5)*.4,y:e+Math.random()*.2,z:n+(Math.random()-.5)*.4,vx:(Math.random()-.6)*2.6,vy:.8+Math.random()*2.6,vz:(Math.random()-.5)*2.4,g:6,c:new j(Math.random()<.5?"#6f695c":"#4d4840"),s:.04+Math.random()*.07,gs:0,a:1,t0:this.now,T:700+Math.random()*600});this.puff(t,n,14,"#877c66",1.7)}bridge(){let t=this.br=new $e,e=new li,n=Ye(8),i=2.02,r=1.72;t.position.set(7.6,.02,Ue);for(let a=0;a<19;a++)e.add("wood",St(i/19-.008,.07,r+(n()-.5)*.03),O(-i*(a+.5)/19,0,(n()-.5)*.02),["#e0c7a4","#cdb18e","#b89d7e","#d6bc98"][a*7%4]);for(let a of[-.72,-.25,.25,.72])e.add("wood",St(i,.09,.09),O(-i/2,-.07,a),"#6b4e38");for(let a of[.12,.7,1.32,1.92])e.add("clay",St(.07,.085,r+.05),O(-a,.004,0),"#5a5c5c");for(let a of[-1,1]){e.add("wood",St(i,.1,.07),O(-i/2,.07,a*(r/2-.02)),"#b0957a");for(let l=0;l<9;l++)e.add("wood",ae(.022,.024,.17,6),O(-.12-l*.225,.1,a*(r/2-.02)),"#5f4632");e.add("clay",new Ni(.07,.018,6,14),O(-1.55,.13,a*(r/2-.02)),"#4c4f50")}e.build(this.mats,t),this.S.add(t);let o=new Ni(.036,.0125,5,8);o.scale(1.45,1,1),this.ch=new yn(o,new Fi({color:"#5d6162",roughness:.45,metalness:.6}),88),this.ch.castShadow=!0,this.ch.frustumCulled=!1,this.S.add(this.ch),this.setBr(0)}setBr(t){this.brK=t;let e=(1-t)*1.5;this.br.rotation.z=-e;let n=new Jt,i=new F(1,0,0),r=new Xe,o=new Xe,a=new F,l=new F(1,1,1),c=0;for(let u of[-1,1]){let d=Ue+u*.84,h=new F(7.64,1.88,d),f=new F(7.6-Math.cos(e)*1.55+Math.sin(e)*-.13,.02+Math.sin(e)*1.55+Math.cos(e)*.13,d),p=this.cut?1:0,v=44,m=h.distanceTo(f),g=Math.min(v,Math.max(4,Math.round(m/.078)));for(let E=0;E<g;E++){let w=y=>{let M=h.clone().lerp(f,y);return M.y-=Math.sin(y*Math.PI)*(.05+.1*t),M},b=w((E+.5)/g);a.copy(w((E+1)/g)).sub(w(E/g)).normalize(),r.setFromUnitVectors(i,a),o.setFromAxisAngle(i,E%2?0:Math.PI/2),r.multiply(o),n.compose(b,r,l),this.ch.setMatrixAt(c++,n)}}this.ch.count=c,this.ch.instanceMatrix.needsUpdate=!0}dropBr(t){if(!this.br||this.brK>.98)return t&&t();let e=this.now,n=!1;this.tweens.push(i=>{let r=(i-e)/900,o;if(r<1?o=r*r*r:r<1.35?o=1-Math.sin((r-1)/.35*Math.PI)*.045:o=1,this.setBr(Math.min(1,o)),r>=1&&!n){n=!0,this.shake(.2,520);for(let a of[-.7,-.3,.1,.5])this.puff(5.7,Ue+a,10,"#a5977c",1.8);for(let a=0;a<34;a++)this.emit({x:5.9+Math.random()*1.8,y:.02,z:Ue+(Math.random()<.5?-1:1)*(.9+Math.random()*.2),vx:(Math.random()-.5)*.6,vy:1+Math.random()*1.6,vz:(Math.random()-.5)*1.2,g:5,c:new j("#c9d6d4"),s:.05+Math.random()*.06,gs:0,a:.8,t0:this.now,T:700});this.rehex(),t&&t()}return r<1.4})}raiseBr(t){if(!this.br||this.brK<.02)return t&&t();let e=this.now;this.tweens.push(n=>{let i=ge((n-e)/1500,0,1);return this.setBr(1-Ot(0,1,i)),i>=1&&(this.rehex(),t&&t()),i<1})}rehex(){let t=this.hm;t&&(this.S.remove(t),t.geometry.dispose(),t.material.dispose(),this.hexes(),this._pm&&this.paint(this._pm))}paint(t){this._pm=t,super.paint(t)}hxY(t,e){return this.deck(t,e)??this.h(t,e)}chunks(){if(this.ck)return this.ck;let t=this.wb.z,e=Ye(33),n=[],i=3,r=8,o=6;for(let d=0;d<i;d++)for(let h=0;h<r;h++)for(let f=0;f<o;f++){let p=tn/i,v=(fs+.26)/r,m=.88/o,g=h%2*.5*m;n.push({p:[rn-tn/2+(d+.5)*p,(h+.5)*v,t-.44+(f+.5)*m+(g-m*.25)*.6],s:[p*(.94+e()*.05),v*.95,m*(.93+e()*.05)],v:[0,0,0],r:[0,0,0],w:[0,0,0],i:d,j:h,k:f,on:!1,rest:!1,dl:0})}let a=St(1,1,1,1,1);{let d=a.attributes.uv;for(let h=0;h<d.count;h++)d.setXY(h,d.getX(h)*.28,d.getY(h)*.2)}let l=this.mats.stone.clone();l.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 { float l=dot(diffuseColor.rgb,vec3(.33,.45,.22)); diffuseColor.rgb=mix(vec3(l)*vec3(1.16,1.0,.78),diffuseColor.rgb,.30)*.62; }`)},l.customProgramCacheKey=()=>"chunk",l.vertexColors=!1,l.bumpScale=1.2,l.color.set("#ffffff");let c=new yn(a,l,n.length);c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c.visible=!1,this.S.add(c);let u=new j;return n.forEach((d,h)=>c.setColorAt(h,u.setScalar(.62+e()*.5))),this.ck={L:n,M:c}}ckDraw(){let{L:t,M:e}=this.ck,n=new Jt,i=new Xe,r=new on,o=new F,a=new F;t.forEach((l,c)=>{r.set(...l.r),i.setFromEuler(r),o.set(...l.p),a.set(...l.s),l.hide&&a.setScalar(0),n.compose(o,i,a),e.setMatrixAt(c,n)}),e.instanceMatrix.needsUpdate=!0}ckRun(t,e){let{L:n}=this.ck,i=this.now,r=i,o=this.ckT={};this.tweens.push(a=>{let l=Math.min(.04,(a-r)/1e3);r=a;let c=a-i;for(let u of n){if(!u.on||u.rest||c<u.dl)continue;u.go||(u.go=1),u.v[1]-=9.5*l;for(let f=0;f<3;f++)u.p[f]+=u.v[f]*l,u.r[f]+=u.w[f]*l;let d=u.p[0],h=this.wallDown?d>5.7&&d<9.2?Math.max(this.rubY(d)-.1,-.1):this.h(d,u.p[2]):-.13;if(u.p[1]<h+u.s[1]*.4){if(!this.wallDown||d<6){if(!u.sp){u.sp=1;for(let f=0;f<5;f++)this.emit({x:d,y:-.05,z:u.p[2],vx:(Math.random()-.5)*.8,vy:.8+Math.random()*1.4,vz:(Math.random()-.5)*.8,g:5,c:new j("#c9d6d4"),s:.05+Math.random()*.05,gs:0,a:.8,t0:this.now,T:560})}u.p[1]<-.55&&(u.rest=!0,u.hide=!0);continue}u.p[1]=h+u.s[1]*.4,Math.abs(u.v[1])<.7?u.rest=!0:(u.v[1]*=-.22,u.v[0]*=.5,u.v[2]*=.5,u.w=u.w.map(f=>f*.4),Math.random()<.4&&this.puff(d,u.p[2],1,"#a59b86",.9))}}return this.ckDraw(),c>=t?(e&&e(),!1):!0})}crack(){if(!this.wb)return;let t=this.chunks(),e=this.wb.z;if(this.wallDown=!1,t.M.visible=!0,!this.crk){let o=ds(256,384,(l,c,u)=>{let d=Ye(12);l.clearRect(0,0,c,u);let h=(f,p,v,m,g)=>{let E=f,w=p;for(let b=0;b<m;b++){let y=E+Math.cos(v)*13,M=w+Math.sin(v)*13;l.strokeStyle=`rgba(16,13,10,${.8-.45*b/m})`,l.lineWidth=g*(1-b/m*.7),l.lineCap="round",l.beginPath(),l.moveTo(E,w),l.lineTo(y,M),l.stroke(),E=y,w=M,v+=(d()-.5)*1.1,d()<.2&&g>3&&h(E,w,v+(d()<.5?-1:1)*.9,m*.45|0,g*.6)}};for(let f=0;f<9;f++)h(c*.5,u*.38,f*.698+d()*.5,13+d()*6|0,3.5+d()*4);l.fillStyle="rgba(10,8,6,.92)",l.beginPath();for(let f=0;f<9;f++){let p=f*.7,v=20+d()*24;l.lineTo(c*.5+Math.cos(p)*v,u*.38+Math.sin(p)*v*1.1)}l.fill()}),a=new jt(new De(1,1.62),new mn({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));a.rotation.y=-Math.PI/2,a.position.set(rn-tn/2-.02,.98,e),a.renderOrder=2,this.S.add(a),this.crk=a}let n=0;for(let o of t.L)o.hide=!0,o.i===0&&o.j>=4&&o.j<=7&&Math.abs(o.k-2.5)<2&&n<9&&(o.j*5+o.k*3)%3===0&&(n++,o.hide=!1,o.on=!0,o.p[0]-=.18,o.v=[-1.2-Math.random()*1.4,.6+Math.random()*1.3,(Math.random()-.5)*1.4],o.w=[Math.random()*8-4,Math.random()*8-4,Math.random()*8-4],o.s=o.s.map(a=>a*.72));this.puff(rn-.7,e,16,"#877c66",1.4);let i=this.now,r=this.wb.g;this.tweens.push(o=>{let a=(o-i)/600;return r.position.z=a<1?Math.sin(a*46)*.02*(1-a):0,a<1}),this.ckRun(1700)}breach(t){if(!this.wb)return t&&t();let e=this.wb.z;this.ck&&this.S.remove(this.ck.M),this.ck=null;let n=this.chunks();this.wb.g.visible=!1,this.uBk&&(this.uBk.value=1),this.crk&&(this.crk.visible=!1),this.wallDown=!0,n.M.visible=!0,this.shake(.28,1100);for(let r of n.L){r.on=!0;let o=r.j/8;r.dl=60+Math.abs(r.j-4)*70+r.i*90+Math.random()*120,r.v=[-(1+Math.random()*1.5)*(.35+o)-(r.i===0?.7:0),(r.j<5?.1:.5)*Math.random(),(Math.random()-.5)*.9],r.w=[Math.random()*6-3,Math.random()*4-2,Math.random()*7-1]}this.wbR.visible=!0,this.wbR.position.y=-.95;let i=this.now;this.tweens.push(r=>{let o=ge((r-i-350)/1100,0,1);return this.wbR.position.y=-.95*(1-Ot(0,1,o)),r-i<1500&&Math.random()<.55&&this.puff(rn-.9+Math.random()*1.2-o*.8,e+(Math.random()-.5)*1.1,2,Math.random()<.5?"#8f836b":"#6f6653",2.3),o<1});for(let[r,o]of[[0,.9],[260,1.4],[620,.5]])setTimeout(()=>!this.dis&&this.boom(rn-.4,o,e,24),r);this.ckRun(2100,()=>{this.rub=[rn,e],this.rehex(),t&&t()})}pontoon(t,e){let n=new $e,i=new li,r=Ye(4);for(let a=0;a<5;a++){let l=new es(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2);i.add("wood",l,O(6.05+a*.4,.05,t,0,0,0,.15,.15,.52),"#6b4e38")}for(let a=0;a<21;a++)i.add("wood",St(.098,.035,.62+(r()-.5)*.05),O(5.78+a*.103,.045,t+(r()-.5)*.02),["#b48c68","#9a7656"][a%2]);i.build(this.mats,n),this.S.add(n);let o=this.now;this.tweens.push(a=>{let l=ge((a-o)/800,0,1);return n.position.x=-1.9*(1-Ot(0,1,l)),l>=1&&(this.pont=[6.8,t],this.rehex(),e&&e()),l<1})}ladders(t){if(this.lad)return;this.lad=1;let e=new li,n=new $e;for(let i of[-.24,0,.24]){for(let a of[-.05,.05])e.add("wood",ae(.014,.016,2,6),O(7.6,.98,t+i+a,0,0,-.24),"#b48c68");for(let a=0;a<11;a++){let l=(a+.5)/11-.5;e.add("wood",ae(.008,.008,.11,5),O(7.6+Math.sin(.24)*l*2,.98+Math.cos(.24)*l*2,t+i,Math.PI/2),"#8d6b4e")}}e.build(this.mats,n),this.S.add(n)}dock(){let t=this.K,e=xe(5,6)[1],n=this.rnd;for(let r=0;r<32;r++)t.add("wood",St(.1,.035,.88),O(4.42+r*.108,.07,e,0,(n()-.5)*.03),r%3?"#a88663":"#8d6e54");for(let r=0;r<8;r++)for(let o of[-.42,.42])t.add("wood",ae(.03,.035,.62,8),O(4.5+r*.46,-.1,e+o),"#6b5240");let i=(r,o,a,l)=>{let c=O(r,-.08,o,0,a,0,l,l,l),u=[],d=10,h=(p,v)=>{let m=p/d*2-1,g=.24*(1-Math.pow(Math.abs(m),2.6)*.85),E=.2+.2*m*m*(m>0?1.1:.8),w=[[0,-.1],[.62,-.02],[1,E]][v];return[m*.95,w[1],g*w[0]]};for(let p of[1,-1])for(let v=0;v<d;v++)for(let m=0;m<2;m++){let g=M=>[M[0],M[1],M[2]*p],E=g(h(v,m)),w=g(h(v+1,m)),b=g(h(v+1,m+1)),y=g(h(v,m+1));for(let M of[E,w,b,E,b,y])u.push(...M)}let f=new ue;f.setAttribute("position",new Ct(u,3)),f.computeVertexNormals(),t.add("cloth",f,c,"#5e4330"),t.add("wood",St(1.5,.02,.36),pt(c,O(0,.12,0)),"#a98560"),t.add("wood",ae(.018,.024,1.15,8),pt(c,O(.05,.66,0)),"#7c5f45"),t.add("cloth",St(.018,.72,.7),pt(c,O(.09,.72,0)),"#cdbb94");for(let p=0;p<5;p++)t.add("wood",ae(.008,.008,.74,5),pt(c,O(.105,.42+p*.15,0,Math.PI/2)),"#6b5240");t.add("wood",St(.34,.16,.26),pt(c,O(-.55,.2,0)),"#8a5a42"),t.add("thatch",St(.42,.05,.34),pt(c,O(-.55,.3,0)))};i(3.4,6.9,.25,1.2),i(6.6,6.85,-.12,1.1),i(1.2,8.6,.5,1.3)}castle(){let t=this.K,e=Ye(5),n=this.terr,i=this.o,r=this.S,o=rn,a=fs,l=.92,c="stone";this.men0=[];let u=n==="harbor"?xe(8,6)[1]:null,d=n==="moat"?xe(8,6)[1]:null,h=this.arch,f=(y,M,x,_)=>{let T=x-M,S=(M+x)/2;y.add(c,St(tn,a+.75,T,l,l),O(o,a/2-.375,S)),y.add(c,St(tn+.14,.3,T,l,l),O(o,-.05,S)),y.add(c,St(.09,.14,T,l,l),O(o-tn/2+.045,a+.07,S)),y.add(c,St(.07,.08,T,l,l),O(o+tn/2-.035,a+.04,S));let A=Math.max(1,Math.round(T/.21));for(let I=0;I<A;I++)y.add(c,St(.1,.11,.125,l,l),O(o-tn/2+.05,a+.195,M+T*(I+.5)/A));if(!_)for(let I=M+.2;I<x-.1;I+=.17)this.men0.push([o-.22+(e()-.5)*.06,a,I+(e()-.5)*.05])},p=y=>{let M=a+.24,x=tn+.42,_=1;t.add(c,St(x,M+.75,_,l,l),O(o-.06,M/2-.375,y)),t.add(c,St(x+.14,.34,_+.14,l,l),O(o-.06,-.04,y));let T=O(o,M,y);if(h.gate===3){t.add(c,St(.86,.62,.8,l,l),pt(T,O(0,.31,0)));for(let S=0;S<4;S++)for(let A of[-1,1])t.add(c,St(.12,.12,.12,l,l),pt(T,O(-.36+S*.24,.68,A*.34))),t.add(c,St(.12,.12,.12,l,l),pt(T,O(A*.37,.68,-.34+S*.227)));return}if(h.gate===4){for(let S=0;S<5;S++)for(let A of[-1,1])t.add(c,St(.12,.12,.13,l,l),pt(T,O(-.56+S*.28,.06,A*.43)));t.add("wood",ae(.03,.035,.9,8),pt(T,O(.2,.45,0)),"#7a5a40"),t.add("clay",ae(.1,.07,.12,10),pt(T,O(.2,.92,0)),"#4c4f50");return}for(let S of[-1,1])for(let A of[-1,1])t.add("wood",ae(.026,.028,.4,8),pt(T,O(S*.36,.2,A*.36)),"#8d3f34");lr(t,T,.54,.4,.54,"hs","hs");for(let S of[-1,1])t.add("wood",St(.76,.03,.025),pt(T,O(0,.13,S*.36)),"#7a3a30"),t.add("wood",St(.025,.03,.76),pt(T,O(S*.36,.13,0)),"#7a3a30");ps(t,pt(T,O(0,.44,0)),1.02,1.02,.34,{ridge:.12,lift:.1,p:.075,rows:5})},v=h.B,m=Ue-1.05,g=Ue+1.05,E=[[-22,-22]];for(let y of v)E.push([y-.5,y+.5]);E.push([m,g],[15,15]),E.sort((y,M)=>y[0]-M[0]);for(let y of v)p(y);for(let y=0;y<E.length-1;y++){let M=E[y][1],x=E[y+1][0],_=d??u;if(_!=null&&M<_&&x>_)if(f(t,M,_-.44),x-(_+.44)>.05&&f(t,_+.44,x),d!=null){let S=new $e,A=new li;f(A,_-.44,_+.44,1),A.build(this.mats,S),r.add(S),this.wb={g:S,z:_};let I=new $e,C=new li,L=Ye(21);for(let N=0;N<210;N++){let B=5.75+L()*3.3,U=_+(L()+L()-1)*.62,V=.07+L()*.13;C.add(L()<.55?"rock":c,L()<.55?this.rocks[N%3]:St(1.5,1,1.3,.3,.3),O(B,this.rubY(B)-.1-Math.abs(U-_)*.25+L()*.05,U,L()*3,L()*3,L()*3,V,V*.85,V))}for(let N=0;N<60;N++){let B=5.8+L()*3.1;C.add(c,St(1.6,1,1.3,.3,.3),O(B,this.rubY(B)-.055,_+(L()-.5)*.8,L()*.3,L()*3,L()*.3,.17,.1,.15))}C.build(this.mats,I),I.visible=!1,r.add(I),this.wbR=I}else t.add(c,St(tn,a-.7,.88,l,l),O(o,(a+.7)/2,_)),t.add("gate",new De(.8,.74),O(o-.12,.35,_,0,-Math.PI/2)),t.add(c,St(.09,.14,.88,l,l),O(o-tn/2+.045,a+.07,_));else f(t,M,x)}{let y=new Vs,M=1.05;y.moveTo(-M,-.6),y.lineTo(M,-.6),y.lineTo(M,ar),y.lineTo(-M,ar),y.closePath();let x=new ji;x.moveTo(-Ei,-.5),x.lineTo(-Ei,.52),x.absarc(0,.52,Ei,Math.PI,0,!0),x.lineTo(Ei,-.5),x.closePath(),y.holes.push(x);let _=tn+.36,T=new Xr(y,{depth:_,bevelEnabled:!1,curveSegments:18}),S=T.attributes.uv;for(let N=0;N<S.count;N++)S.setXY(N,S.getX(N)*l,S.getY(N)*l);t.add(c,T,O(o-_/2,0,Ue,0,Math.PI/2));let A=o-_/2;for(let N=0;N<13;N++){let B=Math.PI*(N+.5)/13;t.add(c,St(.07,.15,.155,1.1,1.1),new Jt().multiplyMatrices(O(A-.015,.52+Math.sin(B)*(Ei+.06),Ue+Math.cos(B)*(Ei+.06)),O(0,0,0,Math.PI/2-B)),"#e6e2d8")}t.add(c,St(.1,.1,2.1,l,l),O(A,ar-.12,Ue));for(let N of[-1,1])t.add("clay",St(.12,.12,.1),O(A-.03,1.88,Ue+N*.84),"#3f4243");let I=ar,C=O(o,I,Ue),L=h.gate;if(L===3){for(let N of[-1,1]){t.add(c,St(1.2,1,.62,l,l),pt(C,O(0,.5,N*.74)));for(let B=0;B<4;B++)for(let U of[-1,1])t.add(c,St(.14,.14,.12,l,l),pt(C,O(-.48+B*.32,1.06,N*.74+U*.25)))}t.add(c,St(1.1,.34,.9,l,l),pt(C,O(0,.17,0)));for(let N=0;N<4;N++)t.add(c,St(.12,.13,.13,l,l),pt(C,O(-.48,.4,-.33+N*.22)))}else if(L===0){for(let N=0;N<9;N++)t.add(c,St(.12,.15,.15,l,l),pt(C,O(-.6,.075,-.94+N*.235)));t.add("wood",St(.9,.05,1.5),pt(C,O(.05,.03,0)),"#8a6a54");for(let N of[-1,1])for(let B=0;B<4;B++)t.add("wood",ae(.035,.04,.62,8),pt(C,O(.05+N*.38,.31,-.66+B*.44)),"#7c5b42");for(let N of[-1,1])t.add("wood",St(.05,.24,1.4),pt(C,O(.05+N*.4,.16,0)),"#9a7656");ps(t,pt(C,O(.05,.62,0)),1.16,1.86,.42,{ridge:.62,lift:.09})}else if(L===1){t.add("wood",St(_-.04,.05,2.06),pt(C,O(0,.02,0)),"#8a6a54"),lr(t,pt(C,O(.05,.04,0)),.7,.5,1.56,"hs","pav");for(let N of[-1,1])for(let B=0;B<6;B++)t.add("wood",ae(.028,.03,.54,9),pt(C,O(N*.56,.3,-.93+B*.372)),"#a8453a");ps(t,pt(C,O(0,.58,0)),1.52,2.34,.52,{ridge:.78,lift:.16,rows:8})}else if(L===4){t.add("wood",St(_-.04,.05,2.06),pt(C,O(0,.02,0)),"#8a6a54");for(let[N,B,U,V]of[[.74,1.62,.04,.36],[.58,1.26,.6,.28],[.42,.9,1.08,.26]]){lr(t,pt(C,O(.02,U,0)),N,V,B,"hs","pav");for(let G of[-1,1])for(let q=0;q<5;q++)t.add("wood",ae(.02,.022,V,8),pt(C,O(.02+G*(N/2+.06),U+V/2,-B/2+q*B/4)),"#a8453a");ps(t,pt(C,O(.02,U+V+.02,0)),N+.52,B+.52,U>1?.36:.18,{ridge:(B+.52)*.3,rows:U>1?7:4,lift:.12})}}else{t.add("wood",St(_-.04,.05,2.06),pt(C,O(0,.02,0)),"#8a6a54"),lr(t,pt(C,O(.12,.04,0)),.62,.44,1.5,"hs","pav");for(let N of[-1,1])for(let B=0;B<6;B++)t.add("wood",ae(.026,.028,.46,9),pt(C,O(N*.56,.26,-.93+B*.372)),"#a8453a");for(let N of[-1,1])t.add("wood",St(.025,.1,1.9),pt(C,O(N*.57,.12,0)),"#8d3f34");t.add("wood",ae(.11,.11,.72,14),pt(C,O(-.4,.19,0,Math.PI/2)),"#a5815f");for(let N of[-.25,-.1,.1,.25])t.add("clay",ae(.125,.125,.05,14),pt(C,O(-.4,.19,N,Math.PI/2)),"#4c4f50");ps(t,pt(C,O(0,.49,0)),1.52,2.34,.2,{ridge:.8,rows:4,lift:.13}),lr(t,pt(C,O(0,.58,0)),.56,.34,1.28,"hs","pav");for(let N of[-1,1])for(let B=0;B<5;B++)t.add("wood",ae(.02,.022,.34,8),pt(C,O(N*.36,.75,-.68+B*.34)),"#a8453a");ps(t,pt(C,O(0,.93,0)),1.14,1.86,.4,{ridge:.56,lift:.14})}}for(let y=0;y<9;y++)t.add(c,St(.13,(a-kl)*(1-y/9),.4,l,l),O(o+tn/2+.06+y*.125,kl+(a-kl)*(1-y/9)/2-.02,-.35));let w=0,b=[];for(let y=0;y<900&&w<64;y++){let M=10+e()*13,x=-17+e()*26,_=.6+e()*.26;M<12.3&&x>-.6&&x<6.7||n==="harbor"&&x>5||b.some(S=>Math.hypot(S[0]-M,S[1]-x)<.8*(_+S[2]))||(b.push([M,x,_]),mo(t,M,this.h(M,x),x,(e()-.5)*.4+(e()<.3?1.57:0),_,n==="desert"?"flat":e()<(n==="plain"?.55:.3)?"thatch":"tile",e),w++)}for(let y=0;y<14;y++){let M=12.4+e()*8,x=-6+e()*14;for(let _=0;_<5;_++)t.add("wood",ae(.008,.01,.17,5),O(M+_*.09,this.h(M,x)+.07,x,(e()-.5)*.12),"#8d6c50");t.add("wood",St(.42,.012,.012),O(M+.18,this.h(M,x)+.11,x),"#8d6c50")}n==="moat"&&this.bridge(),t.build(this.mats,r),this.doors=[-1,1].map(y=>{let M=new $e,x=Ei,_=this.mats.gate.clone();_.vertexColors=!1;let T=new Vt(.07,1.2,x);{let A=T.attributes.uv;for(let I=0;I<A.count;I++)A.setX(I,A.getX(I)*.5+(y<0?0:.5))}let S=new jt(T,_);return S.position.set(0,.6,-y*x/2),S.castShadow=S.receiveShadow=!0,M.add(S),M.position.set(o-.18,0,Ue+y*x),M.s=y,r.add(M),M});for(let y of[-10.4,-6.4,-2.9,.55,5.75,9.2])this.flags.push([o+.3,y,a,1]);this.flagsUp(),this.crowd(),this.fs14=[[11.6,1.35,-2.2,.5],[13.5,1.3,.8,.6],[12.9,1.3,4.6,.5],[o,ar+.6,Ue+.7,.42],[14.6,1.3,-3.4,.6],[o,ar+.6,Ue-.7,.42],[13.2,1.3,7.4,.55],[15.6,1.3,2.8,.7],[12.6,1.3,-5.2,.5],[o,a+.4,7.2,.4],[o,a+.4,-1.25,.4],[16.4,1.3,5.6,.6]]}crowd(){let t=this.o.aO??1,e=this.o.dO,n=Ye(77),i=(c,u,d,h)=>{let f=new xo(Rh(c,u),d,this.env,h);return this.S.add(f.sh,f.body),f};this.cr=[];let r=[i(t,"spear",1300,.0746),i(t,"bow",700,.0957),i(t,"cav",200,.1486)],o=i(e,"bow",420,.0957),a=i(e,"spear",300,.0746),l=(c,u,d,h,f)=>{if(this.wetAt(c+.4,u)>.05||Math.abs(this.h(c+.4,u)-this.h(c-.4,u))+Math.abs(this.h(c,u+.4)-this.h(c,u-.4))>.3)return;for(let v=0;v<h;v++)for(let m=0;m<f;m++){let g=d===2,E=c+(m-(f-1)/2)*(g?.27:.135)+(n()-.5)*.04,w=u+(v-(h-1)/2)*(g?.17:.1)+(n()-.5)*.02;this.cr.push([r[d],E,this.h(E,w),w,g?.92:d===1?.6:.76,1,n()*10,n()])}let p=this.flagMesh(this.o.color(t),"",.62);p.position.set(c-.1,this.h(c,u),u-h/2*(d===2?.17:.1)-.05),this.S.add(p)};for(let c of this.trebs||[])for(let u=0;u<8;u++){let d=u%2?-1:1,h=-.72-(u>>1)*.13,f=d*(.4+u%3*.05),p=Math.cos(c.a),v=Math.sin(c.a),m=c.x+(h*p+f*v)*c.s,g=c.z+(-h*v+f*p)*c.s,E=[c.foe?a:r[0],m,this.h(m,g),g,.76,c.foe?-1:1,n()*10,n()];E.R=c,this.cr.push(E)}this.terr,[-1.15,-2.15,-3.2,-4.3,-5.5,-6.8].forEach((u,d)=>{for(let h=0;h<5;h++){let f=-.6+h*1.28+d%2*.5;f>5||d<4&&Math.abs(f+1.55)<.9&&Math.abs(u+1.7)<.8||Math.abs(f-1.1)<.9&&Math.abs(u+3.3)<.8||l(f,u,(h+d)%4===3?2:(h+d)%3===1?1:0,(h+d)%4===3?4:8,(h+d)%4===3?4:6)}});for(let[u,d,h]of[[-1.9,2.3,0],[-1.95,3.4,1],[-1.9,6,0]])l(u,d,h,h===2?4:8,h===2?4:6);this.wm=[];for(let[c,u,d]of this.men0){let h=[n()<.62?o:a,c,u,d,0,-1,n()*10,n()];h[4]=h[0]===o?.6:.76,this.cr.push(h),this.wm.push(h)}this.crF=[...r,o,a]}crowdField(){let t=this.o.aO??1,e=this.o.dO,n=Ye(77),i=(c,u,d,h)=>{let f=new xo(Rh(c,u),d,this.env,h);return this.S.add(f.sh,f.body),f};this.cr=[];let r=c=>[i(c,"spear",900,.0746),i(c,"bow",600,.0957),i(c,"cav",160,.1486)],o=r(t),a=r(e),l=(c,u,d,h,f,p)=>{let v=p===2,m=v?4:8,g=v?4:6;for(let w=0;w<m;w++)for(let b=0;b<g;b++){let y=h+(b-(g-1)/2)*(v?.27:.135)+(n()-.5)*.03,M=f+(w-(m-1)/2)*(v?.17:.1)+(n()-.5)*.02;this.cr.push([c[p],y,this.h(y,M),M,v?.92:p===1?.6:.76,d===1?1:-1,n()*10,n(),0,0,1])}let E=this.flagMesh(this.o.color(u),"",.62);E.position.set(h,this.h(h,f),f-m/2*(v?.17:.1)-.05),this.S.add(E)};for(let c=0;c<7;c++)for(let u=0;u<2;u++){let d=-1.6+c*1.22,h=(u+c)%4===3?2:(u+c)%3===1?1:0;l(o,t,1,-1.15-u*1.35-c%2*.3,d,h),l(a,e,-1,12.75+u*1.35+c%2*.3,d,h)}this.crF=[...o,...a]}drawCrowd(t){if(!this.cr)return;for(let i of this.crF)i.begin();let e=t*.001,n=[];for(let i in this.units){let r=this.units[i];!r.gone&&this.o.cells[r.s.x+","+r.s.y]==="W"&&n.push(r.z)}for(let i of this.cr){let[r,o,a,l,c,u,d,h]=i;if(i[9])continue;if(i.R){let p=i.R.pull,v=p&&t<p[1],m=e*3+d;r.add(o-(v?(.03+Math.sin(t*.008+h)*.03)*u:0),a-c*r.ft,l,v?Math.floor(t*.005+h*4)%4:4,v?-u:u,c,.95,v?.1*u:Math.sin(m*.4)*.01,1,0);continue}if(u<0&&!i[10]&&(n.some(p=>Math.abs(p-l)<.52)||this.rub&&Math.abs(this.rub[1]-l)<.5))continue;let f=e+d;r.add(o+Math.sin(f*.8)*.006,a-c*r.ft,l,4,u,c*(.95+h*.1),.92+h*.12,Math.sin(f*1.3)*.012*u,1,0)}for(let i of this.crF)i.end()}flagsUp(){for(let[t,e,n,i]of this.flags||[]){let r=this.flagMesh(i?"#"+new j(this.o.color(this.o.dO)).getHexString():this.o.color(this.o.aO??1),"",i?.9:.95);r.position.set(t,n??this.h(t,e),e),this.S.add(r)}this.lights14()}lights14(){for(let[t,e]of this.camp){let n=new ss("#ff9a4a",1.6,3.2,1.6);n.position.set(t,this.h(t,e)+.28,e),this.S.add(n),(this.fl14=this.fl14||[]).push(n)}this.comp()}comp(){let t=this.R,e=new He(4,4,{type:ke,samples:4}),n=this.C=new zl(t,e);n.addPass(new Hl(this.S,this.cam)),this.bl=new or(new nt(256,256),.16,.6,.92),n.addPass(this.bl);let i=this.wx.k==="clear"||this.wx.k==="wind";this.gp=new rr({uniforms:{tDiffuse:{value:null},uR:{value:new nt(1,1)},uPl:{value:0},uW:{value:new F(...i?[1.03,1,.955]:[.97,1,1.02])}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uR; uniform vec3 uW; uniform float uPl; varying vec2 v; vec3 tm(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
   void main(){ vec3 c=texture2D(tDiffuse,v).rgb; vec2 e=1./uR; vec3 b=(texture2D(tDiffuse,v+vec2(e.x,0.)).rgb+texture2D(tDiffuse,v-vec2(e.x,0.)).rgb+texture2D(tDiffuse,v+vec2(0.,e.y)).rgb+texture2D(tDiffuse,v-vec2(0.,e.y)).rgb)*.25; c=max(c+clamp((c-b)*.55*(1.-uPl),-.12,.12),0.); c=tm(c*.92*uW); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,mix(1.10,1.,uPl)); vec2 q=v-.5; c*=1.-dot(q,q)*mix(.55,.15,uPl); gl_FragColor=vec4(c,1.); 
   #include <colorspace_fragment>
   }`}),n.addPass(this.gp)}resize(){if(super.resize(),this.d0*=this.o.siege?1.16:1.05,this.pl){let t=this.w/this.hh,e=Math.tan(17.5*Math.PI/180);this.cam.fov=2*Math.atan(t>this.pl.A?e*this.pl.A/t:e)*180/Math.PI,this.d0=this.pl.d,this.cam.updateProjectionMatrix()}if(this.C){let t=this.R.getPixelRatio();this.C.setPixelRatio(t),this.C.setSize(this.w,this.hh),this.bl.resolution.set(this.w/2,this.hh/2),this.gp.uniforms.uR.value.set(this.w*t,this.hh*t)}}draw(){this.haze(),this.drawCrowd(this.now||0),this.C&&!this.plain?this.C.render():this.R.render(this.S,this.cam)}addUnit(t){let e=t.oid+t.type,n=t.type==="cav";if(!this.flocks[e]){let c=this.flocks[e]=new xo(Rh(t.oid,t.type),620,this.env,n?.1486:t.type==="bow"?.0957:.0746);this.S.add(c.sh,c.body)}let i=super.addUnit(t),r=Ye(t.id.charCodeAt(0)*31+t.id.charCodeAt(1)*7+3),o=n?16:42,a=n?5:7,l=Math.ceil(o/a);i.men.length=0;for(let c=0;c<o;c++){let u=c%a,d=Math.floor(c/a),h=Math.min(a,o-d*a);i.men.push({a:(u-(h-1)/2)*(n?.125:.088)+(r()-.5)*.012,b:(d-(l-1)/2)*(n?-.165:-.102)+(r()-.5)*.02,ph:r()*10,k:.96+r()*.08,d:r(),alive:!0})}return i.size=n?.8:t.type==="bow"?.56:.71,i.foot=0,i.flag.visible=!1,i.base.material.opacity=0,i.base.visible=!1,i}manPos(t,e){if(t.s&&this.o.siege&&this.o.cells[t.s.x+","+t.s.y]==="W"&&!t.walking){let[i,r]=xe(t.s.x,t.s.y),o=Math.round(e.b*9.5),a=r<Ue?-1:1;return[rn-.26+-e.b*.55+.04,fs,r+a*.1+e.a*.8,-1]}let n=super.manPos(t,e);return n[2]+=.11,t.lift&&(n[1]=Math.max(n[1],0)+(n[0]<rn-tn/2?t.lift:0)),n}setPlate(t){let e=1.7768331562167907,n=Math.tan(17.5*Math.PI/180),i=Math.max(13.7/(2*n*e),(6.6*Math.sin(this.el)+1.7)/(2*n))+.9;this.pl={x:this.tgt.x,z:this.tgt.z,A:e,d:i*(this.o.siege?1.16:1.05)};let r=Math.cos(this.el),o=Math.sin(this.el),a=new nn(35,e,.5,80);a.position.set(this.pl.x+Math.sin(this.az0)*r*this.pl.d,o*this.pl.d,this.pl.z+Math.cos(this.az0)*r*this.pl.d),a.lookAt(this.pl.x,.1,this.pl.z),a.updateMatrixWorld(),a.updateProjectionMatrix();let l=new Jt().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),c=new ns().load(t);c.colorSpace=ze,c.anisotropy=8,this.plT=c;let u=this.gp.uniforms.uW.value,d=v=>new ye({uniforms:{map:{value:c},VP:{value:l},W:{value:u},uTime:this.env.uTime,uBk:this.uBk=this.uBk||{value:0},uC:{value:a.position.clone()}},side:Ee,vertexShader:"uniform mat4 VP; varying vec4 q; varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; q=VP*p; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`uniform sampler2D map; uniform vec3 W; uniform float uTime; uniform float uBk; uniform vec3 uC; uniform mat4 VP; varying vec4 q; varying vec3 vP; ${ai}
   vec2 pj(vec3 p){ vec4 a=VP*vec4(p,1.); return a.xy/a.w*.5+.5; }
   void main(){ vec2 u=q.xy/q.w*.5+.5; float sh=1.; if(uBk>.5){ vec3 lo=vec3(${(rn-tn/2-.1).toFixed(2)},-.6,${(this.wb?this.wb.z-.43:0).toFixed(3)}), hi=vec3(${(rn+tn/2+.05).toFixed(2)},${(fs+.34).toFixed(2)},${(this.wb?this.wb.z+.43:0).toFixed(3)}); vec3 d=vP-uC, a=(lo-uC)/d, b=(hi-uC)/d; vec3 mn=min(a,b), mx=max(a,b); float t0=max(max(mn.x,mn.y),mn.z), t1=min(min(mx.x,mx.y),mx.z); if(t0<t1&&t0<.995){ if(vP.x<hi.x+.02&&vP.y>.05){ u=pj(vec3(lo.x+.1,vP.y,${(this.wb?this.wb.z+.95:0).toFixed(3)}+(vP.x-${rn.toFixed(2)})*.7)); sh=.62; } else { u=pj(vec3(10.9+(vP.x-8.8)*.45,.72,5.3+(vP.z-5.2)*.5)); sh=.9; } } } ${v?"{ float a=n(vP.xz*vec2(5.,3.)+vec2(0.,uTime*.5))-.5, b=n(vP.xz*vec2(9.,6.)-vec2(uTime*.4,uTime*.3))-.5; u+=vec2(a*.5+b*.5,a+b*.6)*vec2(.0022,.0058); }":""} vec3 y=min(texture2D(map,clamp(u,vec2(.002,.006),vec2(.998,.996))).rgb,.96); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W)*sh,1.); }`}),h=this.pm0=d(!1),f=d(!0),p=new Set([this.br,this.ch,this.hm,this.arrM,this.fire.fire,this.fire.smoke,this.wbR,...(this.trebs||[]).map(v=>v.G),...this.doors||[]].filter(Boolean));this.S.children.forEach(v=>{if(!(p.has(v)||v.cloth||v.isPoints||v.isLight||v.isLineSegments)&&!(v.material&&v.material.uniforms&&v.material.uniforms.uShadow)){if(v.isMesh&&v.material&&v.material.isShaderMaterial||!this.o.siege&&v!==this.terM&&v.renderOrder!==1){v.visible=!1;return}v.traverse(m=>{m.isMesh&&(m._m=m.material,m.material=m.renderOrder===1&&m.material.transparent?f:h,m.castShadow=!1,m.matrixAutoUpdate=!1,m.updateMatrix())})}});{let v=this.sun.shadow;v.mapSize.set(2048,2048),v.map&&v.map.dispose(),v.map=null}(this.doors||[]).forEach(v=>v.traverse(m=>{m.isMesh&&(m._m=m.material,m.material=h)})),this.gp.uniforms.uPl.value=1,this.o.siege||this.fire.clear();{let v=this.fire.fire.material;v.fragmentShader=v.fragmentShader.replace("c*a*1.15,a*.72","c*c*a*.62,a*.66"),v.needsUpdate=!0;let m=this.fire.smoke.material;m.fragmentShader=m.fragmentShader.replace("vec4(c,","vec4(c*c*1.3,"),m.needsUpdate=!0,this.arrM.material.color.set("#6b6152"),this.wbR&&this.wbR.traverse(g=>{g.isMesh&&(g.material=g.material.clone(),g.material.color.set("#8f8064"),g.material.envMapIntensity=.4)})}this.env.uTint.value.set(.52,.42,.31),this.env.uSh.value.set(1.05,0,.16),this.sun.intensity=5.2,this.sun.color.set("#ffd9a0"),this.S.environmentIntensity=.95,this.S.children.forEach(v=>{v.isHemisphereLight&&(v.intensity=2.3)}),this.az=this.az0,this.resize()}lens(t){let e=this.cam,n=Math.max(1,this.zoom*(this.zv||1));e.clearViewOffset();let i=new F(this.tgt.x,0,this.tgt.z).project(e),r=1-1/n,o=ge(i.x,-r,r)+t*.02,a=ge(i.y,-r,r)+t*.02,l=this.w,c=this.hh;e.setViewOffset(l*n,c*n,(l*n-l)/2+o*l*n/2,(c*n-c)/2-a*c*n/2,l,c),this.uPx.value=c*this.R.getPixelRatio()/(2*Math.tan(e.fov*Math.PI/360))*n}at15(t,e){let[n,i]=xe(t,e);return[n,this.ground0(n,i)+.12,i]}oil(t){let e=this.units[t.id];if(e){for(let n=0;n<70;n++)this.emit({x:7.72-Math.random()*.25,y:1.9+Math.random()*.2,z:Ue+(Math.random()-.5)*1.4,vx:-.2-Math.random()*.5,vy:-.3-Math.random()*.6,vz:(Math.random()-.5)*.2,g:5,c:new j(["#ffb347","#ff7a1f","#3a2413"][n%3]),s:.07+Math.random()*.08,gs:.05,a:.95,t0:this.now+Math.random()*350,T:700});setTimeout(()=>!this.dis&&this.puff(e.x,e.z,14,"#4a4038",1.6),500)}}arrowsTo(t,e,n,i){let r=this.units[t.id];if(!r)return i();r.mode="shoot",r.fT=this.now;let o=r.men.filter(l=>l.alive),a=this.now+150;for(let l=0;l<34;l++){let c=this.manPos(r,o[l%o.length]),u=e[l%e.length];this.arr.push({hot:l%4===0,x0:c[0],y0:c[1]+.3,z0:c[2],x1:u[0]+(Math.random()-.5)*.25,y1:u[1]+(Math.random()-.5)*.5,z1:u[2]+(Math.random()-.5)*.25,h:.9+Math.random()*.5,t0:a+Math.random()*180,T:n+120,stuck:0})}setTimeout(()=>{this.dis||i()},150+n+260),setTimeout(()=>{r.mode==="shoot"&&(r.mode="idle")},500+n)}climb(t,e,n){let i=this.units[t.id];if(!i)return n();let[r,o]=xe(...e),a=i.x,l=i.z,c=this.now;i.walking=!0,i.mode="walk";let u=this.manPos.bind(this);i.lift=0,this.tweens.push(d=>{let h=ge((d-c)/1900,0,1);return h<.55?(i.x=Wt(a,rn-.35,h/.55),i.lift=Ot(.05,.5,h)*fs):(i.x=Wt(rn-.35,r,(h-.55)/.45),i.z=Wt(l,o,(h-.55)/.45),i.lift=0),h>=1&&(i.lift=0,i.walking=!1,i.mode="idle",n()),h<1})}objFlags(){this.o.objs&&(this.of=this.o.objs.map(([t,e,n])=>{let[i,r]=xe(...t.split(",").map(Number));return{k:t,mk:a=>{let l=this.flagMesh(a,n,1.35);return l.position.set(i+.3,this.ground0(i+.3,r-.3),r-.3),this.S.add(l),l},f:null,h:-1}}))}setObjs(t){this.of||this.objFlags(),(this.of||[]).forEach((e,n)=>{e.h!==t[n]&&(e.h=t[n],e.f&&this.S.remove(e.f),e.f=e.mk(t[n]==="L"?this.o.color(this.o.aO??1):t[n]==="R"?this.o.color(this.o.dO):"#8f8468"),this.now&&t[n]==="L"&&this.puff(e.f.position.x,e.f.position.z,10,"#d9c79a",1.2))})}haze(){if(this.pl){this.S.fog.near=60,this.S.fog.far=120,this.env.uFr.value.set(22,46);return}let t=this.d0/(this.zoom*(this.zv||1));this.S.fog.near=t+1.5,this.S.fog.far=t+19,this.env.uFr.value.set(this.S.fog.near,this.S.fog.far+3)}step(t){super.step(t),this.fl14&&this.fl14.forEach((e,n)=>e.intensity=1.5+Math.sin(t*.011+n*2)*.35+Math.sin(t*.027+n)*.25)}gateBreak(){if(super.gateBreak(),!!this.doors){this.doors.forEach(t=>t.traverse(e=>{e._m&&(e.material=e._m)})),this.pl&&!this.dk&&(this.dk=new jt(new De(1.36,1.2),new mn({color:"#0b0a08"})),this.dk.rotation.y=-Math.PI/2,this.dk.position.set(rn+.1,.6,Ue),this.S.add(this.dk));for(let t=0;t<26;t++)this.emit({x:7.75,y:.2+Math.random()*.6,z:3+(Math.random()-.5)*1.2,vx:-.4-Math.random()*1.8,vy:.8+Math.random()*1.8,vz:(Math.random()-.5)*1.6,g:5,c:new j(Math.random()<.5?"#6b4a34":"#3a2a20"),s:.05+Math.random()*.06,gs:0,a:1,t0:this.now,T:700+Math.random()*500})}}dispose(){super.dispose(),this.C&&this.C.dispose&&this.C.dispose(),this.envT&&this.envT.dispose();for(let t in go)go[t].dispose()}};Gl.HL={_:[te("#000",0),te("#efe6c8",0)],move:[te("#e6e2b4",.012),te("#f6f0d0",.085)],path:[te("#e2c266",.34),te("#ffe9a8",.95)],attack:[te("#b0392c",.26),te("#ff6a50",.95)],current:[te("#ffd873",.18),te("#ffe08a",.95)],flank:[te("#d9a83a",.4),te("#ffd873",1)],rear:[te("#b0392c",.48),te("#ff7a5e",1)],facing:[te("#e2bd5e",.34),te("#ffe9a8",1)],threat:[te("#a8382c",.2),te("#b8483a",.22)],hill:[te("#c6a559",.06),te("#ffe19a",.55)],deploy:[te("#e6e2b4",.07),te("#f6f0d0",.16)]};window.BoardHQ=Gl;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
