(()=>{var Pu=0,Ic=1,Iu=2;var Vi=1,Lu=2,Qs=3,Gn=0,hi=1,Ee=2,wn=0,Vn=1,eo=2,Lc=3,Dc=4,ka=5;var cs=100,Du=101,Nu=102,Fu=103,Uu=104,Bu=200,Ga=201,Ou=202,zu=203,Nc=204,io=205,Hu=206,ku=207,Gu=208,Vu=209,Wu=210,Xu=211,qu=212,Yu=213,Zu=214,ra=0,oa=1,aa=2,Ds=3,la=4,ca=5,Ns=6,ha=7,Va=0,$u=1,Ju=2,Si=0,Fc=1,Uc=2,Bc=3,Oc=4,zc=5,Hc=6,kc=7;var Gc=300,En=301,Wn=302,no=303,so=304,Un=1e3,ji=1001,ua=1002,Be=1003,Wa=1004;var Vc=1005;var Qe=1006,Ku=1007;var Tn=1008;var bi=1009,Wc=1010,Xc=1011,js=1012,Xa=1013,Wi=1014,Ci=1015,We=1016,qa=1017,Ya=1018,hs=1020,qc=35902,Yc=35899,Zc=1021,$c=1022,yi=1023,en=1026,an=1027,Za=1028,$a=1029,Xn=1030,Ja=1031;var Ka=1033,ro=33776,oo=33777,ao=33778,lo=33779,Qa=35840,ja=35841,tl=35842,el=35843,il=36196,nl=37492,sl=37496,rl=37488,ol=37489,co=37490,al=37491,ll=37808,cl=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,vl=37817,xl=37818,_l=37819,yl=37820,Ml=37821,Sl=36492,bl=36494,wl=36495,El=36283,Tl=36284,ho=36285,Al=36286;var Er=2300,da=2301,ia=2302,_c=2303,yc=2400,Mc=2401,Sc=2402;var Qu=3200;var uo=0,ju=1,Xi="",ke="srgb",Tr="srgb-linear",Ar="linear",Te="srgb";var na=7680;var td=519,ed=512,id=513,nd=514,Jc=515,sd=516,rd=517,Kc=518,Qc=519,od=35044,qn=35048;var jc="300 es",Li=2e3,Fs=2001;function uf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var df={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(df.Float16Array=Float16Array);function ff(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Us(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ad(){let r=Us("canvas");return r.style.display="block",r}var Gh={},Bs=null;function th(...r){let t="THREE."+r.shift();Bs?Bs("log",t,...r):console.log(t,...r)}function ld(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Wt(...r){r=ld(r);let t="THREE."+r.shift();if(Bs)Bs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Zt(...r){r=ld(r);let t="THREE."+r.shift();if(Bs)Bs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function tn(...r){let t=r.join(" ");t in Gh||(Gh[t]=!0,Wt(...r))}function cd(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var hd={[ra]:ra,[aa]:Ns,[la]:la,[Ds]:ca,[oa]:oa,[Ns]:aa,[ha]:ha,[ca]:Ds},nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=1234567,Mr=Math.PI/180,Os=180/Math.PI;function us(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fi[r&255]+fi[r>>8&255]+fi[r>>16&255]+fi[r>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[e&63|128]+fi[e>>8&255]+"-"+fi[e>>16&255]+fi[e>>24&255]+fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]).toLowerCase()}function ae(r,t,e){return Math.max(t,Math.min(e,r))}function eh(r,t){return(r%t+t)%t}function pf(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function mf(r,t,e){return r!==t?(e-r)/(t-r):0}function Sr(r,t,e){return(1-e)*r+e*t}function gf(r,t,e,i){return Sr(r,t,1-Math.exp(-e*i))}function vf(r,t=1){return t-Math.abs(eh(r,t*2)-t)}function xf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function _f(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function yf(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Mf(r,t){return r+Math.random()*(t-r)}function Sf(r){return r*(.5-Math.random())}function bf(r){r!==void 0&&(Vh=r);let t=Vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wf(r){return r*Mr}function Ef(r){return r*Os}function Tf(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Af(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function fo(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Rf(r,t,e,i,n){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),d=s((t-i)/2),u=o((t-i)/2),f=s((i-t)/2),p=o((i-t)/2);switch(n){case"XYX":r.set(a*h,l*d,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*d,a*c);break;case"ZXZ":r.set(l*d,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*p,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*p,a*c);break;case"ZYZ":r.set(l*p,l*f,a*h,a*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ih(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ud(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function dd(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var ds={DEG2RAD:Mr,RAD2DEG:Os,generateUUID:us,clamp:ae,euclideanModulo:eh,mapLinear:pf,inverseLerp:mf,lerp:Sr,damp:gf,pingpong:vf,smoothstep:xf,smootherstep:_f,randInt:yf,randFloat:Mf,randFloatSpread:Sf,seededRandom:bf,degToRad:wf,radToDeg:Ef,isPowerOfTwo:Tf,ceilPowerOfTwo:Af,floorPowerOfTwo:fo,setQuaternionFromProperEuler:Rf,normalize:dd,denormalize:ud},lh=class lh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lh.prototype.isVector2=!0;var it=lh,Je=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[o+0],f=s[o+1],p=s[o+2],v=s[o+3];if(d!==v||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*v;g<0&&(u=-u,f=-f,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){let E=Math.acos(g),w=Math.sin(E);m=Math.sin(m*E)/w,a=Math.sin(a*E)/w,l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+v*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+v*a;let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[o],u=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(s/2),u=l(i/2),f=l(n/2),p=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ch=class ch{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-s*n),d=2*(s*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-s*d,this.z=n+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ch.prototype.isVector3=!0;var F=ch,Yl=new F,Wh=new Je,hh=class hh{constructor(t,e,i,n,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=n[0],g=n[3],m=n[6],E=n[1],w=n[4],S=n[7],y=n[2],M=n[5],x=n[8];return s[0]=o*v+a*E+l*y,s[3]=o*g+a*w+l*M,s[6]=o*m+a*S+l*x,s[1]=c*v+h*E+d*y,s[4]=c*g+h*w+d*M,s[7]=c*m+h*S+d*x,s[2]=u*v+f*E+p*y,s[5]=u*g+f*w+p*M,s[8]=u*m+f*S+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,p=e*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(n*c-h*i)*v,t[2]=(a*i-n*o)*v,t[3]=u*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-a*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hh.prototype.isMatrix3=!0;var te=hh,Zl=new te,Xh=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cf(){let r={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Te&&(n.r=xn(n.r),n.g=xn(n.g),n.b=xn(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(n.r=Ls(n.r),n.g=Ls(n.g),n.b=Ls(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xi?Ar:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Tr]:{primaries:t,whitePoint:i,transfer:Ar,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),r}var xe=Cf();function xn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ls(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var vs,fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vs===void 0&&(vs=Us("canvas")),vs.width=t.width,vs.height=t.height;let n=vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Us("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=xn(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xn(e[i]/255)*255):e[i]=xn(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pf=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push($l(n[o].image)):s.push($l(n[o]))}else s=$l(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function $l(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?fa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var If=0,Jl=new F,mi=class r extends nn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=ji,n=ji,s=Qe,o=Tn,a=yi,l=bi,c=r.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=us(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Un:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Un:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=Gc;mi.DEFAULT_ANISOTROPY=1;var uh=class uh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(f+1)/2,y=(m+1)/2,M=(h+u)/4,x=(d+v)/4,_=(p+g)/4;return w>S&&w>y?w<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(w),n=M/i,s=x/i):S>y?S<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(S),i=M/n,s=_/n):y<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(y),i=x/s,n=_/s),this.set(i,n,s,e),this}let E=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-p)/E,this.y=(d-v)/E,this.z=(u-h)/E,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uh.prototype.isVector4=!0;var Ae=uh,pa=class extends nn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new mi({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends pa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Rr=class extends mi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Be,this.minFilter=Be,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends mi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Be,this.minFilter=Be,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ha=class Ha{constructor(t,e,i,n,s,o,a,l,c,h,d,u,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,h,d,u,f,p,v,g)}set(t,e,i,n,s,o,a,l,c,h,d,u,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ha().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/xs.setFromMatrixColumn(t,0).length(),s=1/xs.setFromMatrixColumn(t,1).length(),o=1/xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,v=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lf,t,Df)}lookAt(t,e,i){let n=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Ln.crossVectors(i,Ei),Ln.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Ln.crossVectors(i,Ei)),Ln.normalize(),wo.crossVectors(Ei,Ln),n[0]=Ln.x,n[4]=wo.x,n[8]=Ei.x,n[1]=Ln.y,n[5]=wo.y,n[9]=Ei.y,n[2]=Ln.z,n[6]=wo.z,n[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],E=i[3],w=i[7],S=i[11],y=i[15],M=n[0],x=n[4],_=n[8],T=n[12],b=n[1],A=n[5],P=n[9],C=n[13],L=n[2],N=n[6],B=n[10],U=n[14],V=n[3],G=n[7],q=n[11],nt=n[15];return s[0]=o*M+a*b+l*L+c*V,s[4]=o*x+a*A+l*N+c*G,s[8]=o*_+a*P+l*B+c*q,s[12]=o*T+a*C+l*U+c*nt,s[1]=h*M+d*b+u*L+f*V,s[5]=h*x+d*A+u*N+f*G,s[9]=h*_+d*P+u*B+f*q,s[13]=h*T+d*C+u*U+f*nt,s[2]=p*M+v*b+g*L+m*V,s[6]=p*x+v*A+g*N+m*G,s[10]=p*_+v*P+g*B+m*q,s[14]=p*T+v*C+g*U+m*nt,s[3]=E*M+w*b+S*L+y*V,s[7]=E*x+w*A+S*N+y*G,s[11]=E*_+w*P+S*B+y*q,s[15]=E*T+w*C+S*U+y*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],E=l*f-c*u,w=a*f-c*d,S=a*u-l*d,y=o*f-c*h,M=o*u-l*h,x=o*d-a*h;return e*(v*E-g*w+m*S)-i*(p*E-g*y+m*M)+n*(p*w-v*y+m*x)-s*(p*S-v*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(s*h-a*l)+n*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],E=e*a-i*o,w=e*l-n*o,S=e*c-s*o,y=i*l-n*a,M=i*c-s*a,x=n*c-s*l,_=h*v-d*p,T=h*g-u*p,b=h*m-f*p,A=d*g-u*v,P=d*m-f*v,C=u*m-f*g,L=E*C-w*P+S*A+y*b-M*T+x*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return t[0]=(a*C-l*P+c*A)*N,t[1]=(n*P-i*C-s*A)*N,t[2]=(v*x-g*M+m*y)*N,t[3]=(u*M-d*x-f*y)*N,t[4]=(l*b-o*C-c*T)*N,t[5]=(e*C-n*b+s*T)*N,t[6]=(g*S-p*x-m*w)*N,t[7]=(h*x-u*S+f*w)*N,t[8]=(o*P-a*b+c*_)*N,t[9]=(i*b-e*P-s*_)*N,t[10]=(p*M-v*S+m*E)*N,t[11]=(d*S-h*M-f*E)*N,t[12]=(a*T-o*A-l*_)*N,t[13]=(e*A-i*T+n*_)*N,t[14]=(v*w-p*y-g*E)*N,t[15]=(h*y-d*w+u*E)*N,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,p=s*d,v=o*h,g=o*d,m=a*d,E=l*c,w=l*h,S=l*d,y=i.x,M=i.y,x=i.z;return n[0]=(1-(v+m))*y,n[1]=(f+S)*y,n[2]=(p-w)*y,n[3]=0,n[4]=(f-S)*M,n[5]=(1-(u+m))*M,n[6]=(g+E)*M,n[7]=0,n[8]=(p+w)*x,n[9]=(g-E)*x,n[10]=(1-(u+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=xs.set(n[0],n[1],n[2]).length(),a=xs.set(n[4],n[5],n[6]).length(),l=xs.set(n[8],n[9],n[10]).length();s<0&&(o=-o),Ui.copy(this);let c=1/o,h=1/a,d=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,e.setFromRotationMatrix(Ui),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,s,o,a=Li,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),p,v;if(l)p=s/(o-s),v=o*s/(o-s);else if(a===Li)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Fs)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=Li,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),p,v;if(l)p=1/(o-s),v=o/(o-s);else if(a===Li)p=-2/(o-s),v=-(o+s)/(o-s);else if(a===Fs)p=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ha.prototype.isMatrix4=!0;var Jt=Ha,xs=new F,Ui=new Jt,Lf=new F(0,0,0),Df=new F(1,1,1),Ln=new F,wo=new F,Ei=new F,Yh=new Jt,Zh=new Je,ai=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nf=0,$h=new F,_s=new Je,dn=new Jt,Eo=new F,fr=new F,Ff=new F,Uf=new Je,Jh=new F(1,0,0),Kh=new F(0,1,0),Qh=new F(0,0,1),jh={type:"added"},Bf={type:"removed"},ys={type:"childadded",child:null},Kl={type:"childremoved",child:null},Ql=!0,jl=!0,gi=class r extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new F,e=new ai,i=new Je,n=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Jt},normalMatrix:{value:new te}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Ql,this.matrixWorldAutoUpdate=jl,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Eo.copy(t):Eo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(fr,Eo,this.up):dn.lookAt(Eo,fr,this.up),this.quaternion.setFromRotationMatrix(dn),n&&(dn.extractRotation(n.matrixWorld),_s.setFromRotationMatrix(dn),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),ys.child=t,this.dispatchEvent(ys),ys.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_AUTO_UPDATE(t){tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jl=t}};gi.DEFAULT_UP=new F(0,1,0);var $e=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $e;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Jn={h:0,s:0,l:0};function tc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var J=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=xe.workingColorSpace){if(t=eh(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=tc(o,s,t+1/3),this.g=tc(o,s,t),this.b=tc(o,s,t-1/3)}return xe.colorSpaceToWorking(this,n),this}setStyle(t,e=ke){function i(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=fd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return xe.workingToColorSpace(pi.copy(this),t),Math.round(ae(pi.r*255,0,255))*65536+Math.round(ae(pi.g*255,0,255))*256+Math.round(ae(pi.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(pi.copy(this),e);let i=pi.r,n=pi.g,s=pi.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(pi.copy(this),e),t.r=pi.r,t.g=pi.g,t.b=pi.b,t}getStyle(t=ke){xe.workingToColorSpace(pi.copy(this),t);let e=pi.r,i=pi.g,n=pi.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(Jn),Bi.s===0&&(Bi.h=Jn.h),Jn.s===0&&(Jn.h=Bi.h);let i=Sr(Bi.h,Jn.h,e),n=Sr(Bi.s,Jn.s,e),s=Sr(Bi.l,Jn.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new J;J.NAMES=fd;var Pr=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new J(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_n=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new F,fn=new F,ec=new F,pn=new F,Ms=new F,Ss=new F,tu=new F,ic=new F,nc=new F,sc=new F,rc=new Ae,oc=new Ae,ac=new Ae,Ir=class r{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Oi.subVectors(t,e),n.cross(Oi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Oi.subVectors(n,e),fn.subVectors(i,e),ec.subVectors(t,e);let o=Oi.dot(Oi),a=Oi.dot(fn),l=Oi.dot(ec),c=fn.dot(fn),h=fn.dot(ec),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pn.x),l.addScaledVector(o,pn.y),l.addScaledVector(a,pn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return rc.setScalar(0),oc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,i),ac.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(rc,s.x),o.addScaledVector(oc,s.y),o.addScaledVector(ac,s.z),o}static isFrontFacing(t,e,i,n){return Oi.subVectors(i,e),fn.subVectors(t,e),Oi.cross(fn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Oi.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;Ms.subVectors(n,i),Ss.subVectors(s,i),ic.subVectors(t,i);let l=Ms.dot(ic),c=Ss.dot(ic);if(l<=0&&c<=0)return e.copy(i);nc.subVectors(t,n);let h=Ms.dot(nc),d=Ss.dot(nc);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ms,o);sc.subVectors(t,s);let f=Ms.dot(sc),p=Ss.dot(sc);if(p>=0&&f<=p)return e.copy(s);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Ss,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return tu.subVectors(s,n),a=(d-h)/(d-h+(f-p)),e.copy(n).addScaledVector(tu,a);let m=1/(g+v+u);return o=v*m,a=u*m,e.copy(i).addScaledVector(Ms,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(s,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(pr),Ao.subVectors(this.max,pr),bs.subVectors(t.a,pr),ws.subVectors(t.b,pr),Es.subVectors(t.c,pr),!lc(zf,bs,ws,Es,Ao)))return!1;Dn.subVectors(ws,bs),Nn.subVectors(Es,ws),Kn.subVectors(bs,Es);let e=[0,-Dn.z,Dn.y,0,-Nn.z,Nn.y,0,-Kn.z,Kn.y,Dn.z,0,-Dn.x,Nn.z,0,-Nn.x,Kn.z,0,-Kn.x,-Dn.y,Dn.x,0,-Nn.y,Nn.x,0,-Kn.y,Kn.x,0];return lc(e,bs,ws,Es,Ao)?(Ro.crossVectors(Dn,Nn),e=[Ro.x,Ro.y,Ro.z],lc(e,bs,ws,Es,Ao)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mn=[new F,new F,new F,new F,new F,new F,new F,new F],zi=new F,To=new sn,bs=new F,ws=new F,Es=new F,Dn=new F,Nn=new F,Kn=new F,pr=new F,Ao=new F,Ro=new F,Qn=new F,zf=[1,0,0,0,1,0,0,0,1];function lc(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){Qn.fromArray(r,s);let a=n.x*Math.abs(Qn.x)+n.y*Math.abs(Qn.y)+n.z*Math.abs(Qn.z),l=t.dot(Qn),c=e.dot(Qn),h=i.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ze=new F,Co=new it,Hf=0,_e=class extends nn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=od,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=t!==void 0?ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ud(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dd(t,this.array)}};var Lr=class extends _e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Dr=class extends _e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pt=class extends _e{constructor(t,e,i){super(new Float32Array(t),e,i)}},kf=new sn,mr=new F,cc=new F,rn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):kf.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(mr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(cc)),this.expandByPoint(mr.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gf=0,Ii=new Jt,hc=new gi,Ts=new F,Ti=new sn,gr=new sn,Ki=new F,Po=new F,Io=new F,fe=class r extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uf(t)?Dr:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new te().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,i){return Ii.makeTranslation(t,e,i),this.applyMatrix4(Ii),this}scale(t,e,i){return Ii.makeScale(t,e,i),this.applyMatrix4(Ii),this}lookAt(t){return hc.lookAt(t),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ti.setFromBufferAttribute(s),this.morphTargetsRelative?(Po.addVectors(this.boundingBox.min,Ti.min),Io.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Po),this.boundingBox.expandByPoint(Io)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Po.addVectors(Ti.min,gr.min),Io.addVectors(Ti.max,gr.max),Ti.expandByPoint(Po),Ti.expandByPoint(Io)):(Ti.expandByPoint(gr.min),Ti.expandByPoint(gr.max))}Ti.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Ki.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ki));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ki.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(t,c),Ki.add(Ts)),n=Math.max(n,i.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new _e(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new F,l[T]=new F;let h=new F,d=new F,u=new F,f=new it,p=new it,v=new it,g=new F,m=new F;function E(T,b,A){c[T]=c[b]=c[A]=1,h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,b),u.fromBufferAttribute(i,A),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,b),v.fromBufferAttribute(s,A),d.sub(h),u.sub(h),p.sub(f),v.sub(f);let P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(P),a[T].add(g),a[b].add(g),a[A].add(g),l[T].add(m),l[b].add(m),l[A].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,b=w.length;T<b;++T){let A=w[T],P=A.start,C=A.count;for(let L=P,N=Math.min(t.count,P+C);L<N;L+=3)E(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let S=new F,y=new F,M=new F,x=new F;function _(T){M.fromBufferAttribute(n,T),x.copy(M);let b=a[T];S.copy(b),S.sub(M.multiplyScalar(M.dot(b))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),y.crossVectors(x,b);let P=y.dot(l[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,P)}for(let T=0,b=i.count;T<b;++T)c[T]&&_(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new F,s=new F,o=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ki.fromBufferAttribute(t,e),Ki.normalize(),t.setXYZ(e,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new _e(u,h,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var uc=new F,Vf=new F,Wf=new te,Hi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=uc.subVectors(i,e).cross(Vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(uc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Wf.getNormalMatrix(t),n=this.coplanarPoint(uc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xf=0,ki=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Vn,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=io,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new J().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Hi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new it().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gn=new F,dc=new F,Lo=new F,Do=new F,ks=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){dc.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),Do.copy(this.origin).sub(dc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Lo),a=Do.dot(this.direction),l=-Do.dot(Lo),c=Do.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=s*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(dc).addScaledVector(Lo,u),f}intersectSphere(t,e){if(t.radius<0)return null;gn.subVectors(t.center,this.origin);let i=gn.dot(this.direction),n=gn.dot(gn)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,i,n,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,g=e.z-o.z,m=i.x-o.x,E=i.y-o.y,w=i.z-o.z,S=Math.abs(l),y=Math.abs(c),M=Math.abs(h),x,_,T,b,A,P,C,L,N,B,U,V;if(S>=y&&S>=M?(T=l,P=d,N=p,V=m,l>=0?(x=c,_=h,b=u,A=f,C=v,L=g,B=E,U=w):(x=h,_=c,b=f,A=u,C=g,L=v,B=w,U=E)):y>=M?(T=c,P=u,N=v,V=E,c>=0?(x=h,_=l,b=f,A=d,C=g,L=p,B=w,U=m):(x=l,_=h,b=d,A=f,C=p,L=g,B=m,U=w)):(T=h,P=f,N=g,V=w,h>=0?(x=l,_=c,b=d,A=u,C=p,L=v,B=m,U=E):(x=c,_=l,b=u,A=d,C=v,L=p,B=E,U=m)),T===0)return null;let G=x/T,q=_/T,nt=1/T,at=b-G*P,It=A-q*P,Z=C-G*N,lt=L-q*N,Et=B-G*V,Bt=U-q*V,ut=Et*lt-Bt*Z,Ft=at*Bt-It*Et,Se=Z*It-lt*at;if(n){if(ut<0||Ft<0||Se<0)return null}else if((ut<0||Ft<0||Se<0)&&(ut>0||Ft>0||Se>0))return null;let Gt=ut+Ft+Se;if(Gt===0)return null;let ne=nt*(ut*P+Ft*N+Se*V);return(Gt>0?ne<0:ne>0)?null:this.at(ne/Gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new J(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},eu=new Jt,jn=new ks,No=new rn,iu=new F,Fo=new F,Uo=new F,Bo=new F,nu=new F,su=new F,ru=new F,Oo=new it,zo=new it,Ho=new it,fc=new Ae,ko=new Ae,ou=new F,Go=new F,Xt=class extends gi{constructor(t=new fe,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){ko.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(fc.fromBufferAttribute(o[c],e),a?ko.addScaledVector(fc,d):ko.addScaledVector(fc.sub(i),d))}i.add(ko)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),jn.copy(t.ray).recast(t.near),!(No.containsPoint(jn.origin)===!1&&(jn.intersectSphere(No,iu)===null||jn.origin.distanceToSquared(iu)>(t.far-t.near)**2))&&(eu.copy(s).invert(),jn.copy(t.ray).applyMatrix4(eu),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],E=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let S=E,y=w;S<y;S+=3){let M=a.getX(S),x=a.getX(S+1),_=a.getX(S+2);n=Vo(this,m,t,i,c,h,d,M,x,_),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let E=a.getX(g),w=a.getX(g+1),S=a.getX(g+2);n=Vo(this,o,t,i,c,h,d,E,w,S),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],E=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=E,y=w;S<y;S+=3){let M=S,x=S+1,_=S+2;n=Vo(this,m,t,i,c,h,d,M,x,_),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let E=g,w=g+1,S=g+2;n=Vo(this,o,t,i,c,h,d,E,w,S),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function qf(r,t,e,i,n,s,o,a){let l;if(t.side===hi?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===Gn,a),l===null)return null;Go.copy(a),Go.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:r}}function Vo(r,t,e,i,n,s,o,a,l,c){r.getVertexAttribute("position",a,Fo),r.getVertexAttribute("position",l,Uo),r.getVertexAttribute("position",c,Bo);let h=qf(r,t,e,i,Fo,Uo,Bo,ou);if(h){let d=new F;Ir.getBarycoord(ou,Fo,Uo,Bo,d),n&&(r.getVertexAttribute("uv",a,Oo),r.getVertexAttribute("uv",l,zo),r.getVertexAttribute("uv",c,Ho),h.uv=new it().addScaledVector(Oo,d.x).addScaledVector(zo,d.y).addScaledVector(Ho,d.z)),s&&(r.getVertexAttribute("uv1",a,Oo),r.getVertexAttribute("uv1",l,zo),r.getVertexAttribute("uv1",c,Ho),h.uv1=new it().addScaledVector(Oo,d.x).addScaledVector(zo,d.y).addScaledVector(Ho,d.z)),o&&(r.getVertexAttribute("normal",a,nu),r.getVertexAttribute("normal",l,su),r.getVertexAttribute("normal",c,ru),h.normal=new F().addScaledVector(nu,d.x).addScaledVector(su,d.y).addScaledVector(ru,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};Ir.getNormal(Fo,Uo,Bo,u.normal),h.face=u,h.barycoord=d}return h}var yn=class extends mi{constructor(t=null,e=1,i=1,n,s,o,a,l,c=Be,h=Be,d,u){super(null,o,a,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class extends _e{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new Jt,au=new Jt,Wo=[],lu=new sn,Yf=new Jt,vr=new Xt,xr=new rn,_i=class extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Yf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,As),lu.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,As),xr.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(i),t.ray.intersectsSphere(xr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,As),au.multiplyMatrices(i,As),vr.matrixWorld=au,vr.raycast(t,Wo);for(let o=0,a=Wo.length;o<a;o++){let l=Wo[o];l.instanceId=s,l.object=this,e.push(l)}Wo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new yn(new Float32Array(n*this.count),n,this.count,Za,Ci));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ts=new rn,Zf=new it(.5,.5),Xo=new F,Bn=class{constructor(t=new Hi,e=new Hi,i=new Hi,n=new Hi,s=new Hi,o=new Hi){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Li,i=!1){let n=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],v=s[9],g=s[10],m=s[11],E=s[12],w=s[13],S=s[14],y=s[15];if(n[0].setComponents(c-o,f-h,m-p,y-E).normalize(),n[1].setComponents(c+o,f+h,m+p,y+E).normalize(),n[2].setComponents(c+a,f+d,m+v,y+w).normalize(),n[3].setComponents(c-a,f-d,m-v,y-w).normalize(),i)n[4].setComponents(l,u,g,S).normalize(),n[5].setComponents(c-l,f-u,m-g,y-S).normalize();else if(n[4].setComponents(c-l,f-u,m-g,y-S).normalize(),e===Li)n[5].setComponents(c+l,f+u,m+g,y+S).normalize();else if(e===Fs)n[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=Zf.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Xo.x=n.normal.x>0?t.max.x:t.min.x,Xo.y=n.normal.y>0?t.max.y:t.min.y,Xo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new Jt,ga=class r{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];cu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Bn),i[n].setFromProjectionMatrix(cu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Bn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Gs=class extends ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new J(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},va=new F,xa=new F,hu=new Jt,_r=new ks,qo=new rn,pc=new F,uu=new F,_a=class extends gi{constructor(t=new fe,e=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)va.fromBufferAttribute(e,n-1),xa.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=va.distanceTo(xa);t.setAttribute("lineDistance",new Pt(i,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(n),qo.radius+=s,t.ray.intersectsSphere(qo)===!1)return;hu.copy(n).invert(),_r.copy(t.ray).applyMatrix4(hu);let a=s/n.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let m=h.getX(v),E=h.getX(v+1),w=Yo(this,t,_r,l,m,E,v);w&&e.push(w)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(f),m=Yo(this,t,_r,l,v,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let m=Yo(this,t,_r,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=Yo(this,t,_r,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Yo(r,t,e,i,n,s,o){let a=r.geometry.attributes.position;if(va.fromBufferAttribute(a,n),xa.fromBufferAttribute(a,s),e.distanceSqToSegment(va,xa,pc,uu)>i)return;pc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(pc);if(!(c<t.near||c>t.far))return{distance:c,point:uu.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var du=new F,fu=new F,Nr=class extends _a{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)du.fromBufferAttribute(e,n),fu.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+du.distanceTo(fu);t.setAttribute("lineDistance",new Pt(i,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ya=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new J(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new Jt,bc=new ks,Zo=new rn,$o=new F,Fr=class extends gi{constructor(t=new fe,e=new ya){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(n),Zo.radius+=s,t.ray.intersectsSphere(Zo)===!1)return;pu.copy(n).invert(),bc.copy(t.ray).applyMatrix4(pu);let a=s/n.getMaxScaleOnAxis(),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,v=f;p<v;p++){let g=c.getX(p);$o.fromBufferAttribute(d,g),mu($o,g,l,n,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,v=f;p<v;p++)$o.fromBufferAttribute(d,p),mu($o,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function mu(r,t,e,i,n,s,o){let a=bc.distanceSqToPoint(r);if(a<e){let l=new F;bc.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ur=class extends mi{constructor(t=[],e=En,i,n,s,o,a,l,c,h){super(t,e,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},on=class extends mi{constructor(t,e,i,n,s,o,a,l,c){super(t,e,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mn=class extends mi{constructor(t,e,i=Wi,n,s,o,a=Be,l=Be,c,h=en,d=1){if(h!==en&&h!==an)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Br=class extends Mn{constructor(t,e=Wi,i=En,n,s,o=Be,a=Be,l,c=en){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Or=class extends mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kt=class r extends fe{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(d,2));function p(v,g,m,E,w,S,y,M,x,_,T){let b=S/x,A=y/_,P=S/2,C=y/2,L=M/2,N=x+1,B=_+1,U=0,V=0,G=new F;for(let q=0;q<B;q++){let nt=q*A-C;for(let at=0;at<N;at++){let It=at*b-P;G[v]=It*E,G[g]=nt*w,G[m]=L,c.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[m]=M>0?1:-1,h.push(G.x,G.y,G.z),d.push(at/x),d.push(1-q/_),U+=1}}for(let q=0;q<_;q++)for(let nt=0;nt<x;nt++){let at=u+nt+N*q,It=u+nt+N*(q+1),Z=u+(nt+1)+N*(q+1),lt=u+(nt+1)+N*q;l.push(at,It,lt),l.push(It,Z,lt),V+=6}a.addGroup(f,V,T),f+=V,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zr=class r extends fe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new F,h=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(a,3)),this.setAttribute("uv",new Pt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fe=class r extends fe{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],f=[],p=0,v=[],g=i/2,m=0;E(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(f,2));function E(){let S=new F,y=new F,M=0,x=(e-t)/i;for(let _=0;_<=s;_++){let T=[],b=_/s,A=b*(e-t)+t;for(let P=0;P<=n;P++){let C=P/n,L=C*l+a,N=Math.sin(L),B=Math.cos(L);y.x=A*N,y.y=-b*i+g,y.z=A*B,d.push(y.x,y.y,y.z),S.set(N,x,B).normalize(),u.push(S.x,S.y,S.z),f.push(C,1-b),T.push(p++)}v.push(T)}for(let _=0;_<n;_++)for(let T=0;T<s;T++){let b=v[T][_],A=v[T+1][_],P=v[T+1][_+1],C=v[T][_+1];(t>0||T!==0)&&(h.push(b,A,C),M+=3),(e>0||T!==s-1)&&(h.push(A,P,C),M+=3)}c.addGroup(m,M,0),m+=M}function w(S){let y=p,M=new it,x=new F,_=0,T=S===!0?t:e,b=S===!0?1:-1;for(let P=1;P<=n;P++)d.push(0,g*b,0),u.push(0,b,0),f.push(.5,.5),p++;let A=p;for(let P=0;P<=n;P++){let L=P/n*l+a,N=Math.cos(L),B=Math.sin(L);x.x=T*B,x.y=g*b,x.z=T*N,d.push(x.x,x.y,x.z),u.push(0,b,0),M.x=N*.5+.5,M.y=B*.5*b+.5,f.push(M.x,M.y),p++}for(let P=0;P<n;P++){let C=y+P,L=A+P;S===!0?h.push(L,L+1,C):h.push(L+1,L,C),_+=3}c.addGroup(m,_,S===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mi=class r extends Fe{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ma=class r extends fe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(s.slice(),3)),this.setAttribute("uv",new Pt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let w=new F,S=new F,y=new F;for(let M=0;M<e.length;M+=3)f(e[M+0],w),f(e[M+1],S),f(e[M+2],y),l(w,S,y,E)}function l(E,w,S,y){let M=y+1,x=[];for(let _=0;_<=M;_++){x[_]=[];let T=E.clone().lerp(S,_/M),b=w.clone().lerp(S,_/M),A=M-_;for(let P=0;P<=A;P++)P===0&&_===M?x[_][P]=T:x[_][P]=T.clone().lerp(b,P/A)}for(let _=0;_<M;_++)for(let T=0;T<2*(M-_)-1;T++){let b=Math.floor(T/2);T%2===0?(u(x[_][b+1]),u(x[_+1][b]),u(x[_][b])):(u(x[_][b+1]),u(x[_+1][b+1]),u(x[_+1][b]))}}function c(E){let w=new F;for(let S=0;S<s.length;S+=3)w.x=s[S+0],w.y=s[S+1],w.z=s[S+2],w.normalize().multiplyScalar(E),s[S+0]=w.x,s[S+1]=w.y,s[S+2]=w.z}function h(){let E=new F;for(let w=0;w<s.length;w+=3){E.x=s[w+0],E.y=s[w+1],E.z=s[w+2];let S=g(E)/2/Math.PI+.5,y=m(E)/Math.PI+.5;o.push(S,1-y)}p(),d()}function d(){for(let E=0;E<o.length;E+=6){let w=o[E+0],S=o[E+2],y=o[E+4],M=Math.max(w,S,y),x=Math.min(w,S,y);M>.9&&x<.1&&(w<.2&&(o[E+0]+=1),S<.2&&(o[E+2]+=1),y<.2&&(o[E+4]+=1))}}function u(E){s.push(E.x,E.y,E.z)}function f(E,w){let S=E*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function p(){let E=new F,w=new F,S=new F,y=new F,M=new it,x=new it,_=new it;for(let T=0,b=0;T<s.length;T+=9,b+=6){E.set(s[T+0],s[T+1],s[T+2]),w.set(s[T+3],s[T+4],s[T+5]),S.set(s[T+6],s[T+7],s[T+8]),M.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),_.set(o[b+4],o[b+5]),y.copy(E).add(w).add(S).divideScalar(3);let A=g(y);v(M,b+0,E,A),v(x,b+2,w,A),v(_,b+4,S,A)}}function v(E,w,S,y){y<0&&E.x===1&&(o[w]=E.x-1),S.x===0&&S.z===0&&(o[w]=y/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);let h=i[n],u=i[n+1]-h,f=(o-h)/u;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),l=e||(o.isVector2?new it:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,n=[],s=[],o=[],a=new F,l=new Jt;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new F)}s[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ae(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(ae(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),o[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vs=class extends Ai{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sa=class extends Vs{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let r=0,t=0,e=0,i=0;function n(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,n(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+i*a}}}var gu=new F,vu=new F,mc=new nh,gc=new nh,vc=new nh,Ws=class extends Ai{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new F){let i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%s]:(vu.subVectors(n[0],n[1]).add(n[0]),c=vu);let d=n[a%s],u=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(gu.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=gu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),mc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,g),gc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,g),vc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),gc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),vc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(mc.calc(l),gc.calc(l),vc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new F().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xu(r,t,e,i,n){let s=(i-t)*.5,o=(n-e)*.5,a=r*r,l=r*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*r+e}function $f(r,t){let e=1-r;return e*e*t}function Jf(r,t){return 2*(1-r)*r*t}function Kf(r,t){return r*r*t}function br(r,t,e,i){return $f(r,t)+Jf(r,e)+Kf(r,i)}function Qf(r,t){let e=1-r;return e*e*e*t}function jf(r,t){let e=1-r;return 3*e*e*r*t}function tp(r,t){return 3*(1-r)*r*r*t}function ep(r,t){return r*r*r*t}function wr(r,t,e,i,n){return Qf(r,t)+jf(r,e)+tp(r,i)+ep(r,n)}var Hr=class extends Ai{constructor(t=new it,e=new it,i=new it,n=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new it){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(wr(t,n.x,s.x,o.x,a.x),wr(t,n.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends Ai{constructor(t=new F,e=new F,i=new F,n=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new F){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(wr(t,n.x,s.x,o.x,a.x),wr(t,n.y,s.y,o.y,a.y),wr(t,n.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kr=class extends Ai{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xs=class extends Ai{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends Ai{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(br(t,n.x,s.x,o.x),br(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends Ai{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(br(t,n.x,s.x,o.x),br(t,n.y,s.y,o.y),br(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],d=n[o>n.length-3?n.length-1:o+2];return i.set(xu(a,l.x,c.x,h.x,d.x),xu(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new it().fromArray(n))}return this}},wa=Object.freeze({__proto__:null,ArcCurve:Sa,CatmullRomCurve3:Ws,CubicBezierCurve:Hr,CubicBezierCurve3:ba,EllipseCurve:Vs,LineCurve:kr,LineCurve3:Xs,QuadraticBezierCurve:Gr,QuadraticBezierCurve3:Vr,SplineCurve:Wr}),Ea=class extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new wa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},is=class extends Ea{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new kr(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new Gr(this.currentPoint.clone(),new it(t,e),new it(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){let a=new Hr(this.currentPoint.clone(),new it(t,e),new it(i,n),new it(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Wr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,o,a,l),this}absellipse(t,e,i,n,s,o,a,l){let c=new Vs(t,e,i,n,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qs=class extends is{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new is().fromJSON(n))}return this}};function ip(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=pd(r,0,n,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=ap(r,t,s,e)),r.length>80*e){a=r[0],l=r[1];let h=a,d=l;for(let u=e;u<n;u+=e){let f=r[u],p=r[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Xr(s,o,e,a,l,c,0),o}function pd(r,t,e,i,n){let s;if(n===xp(r,t,e,i)>0)for(let o=t;o<e;o+=i)s=_u(o/i|0,r[o],r[o+1],s);else for(let o=e-i;o>=t;o-=i)s=_u(o/i|0,r[o],r[o+1],s);return s&&Ys(s,s.next)&&(Yr(s),s=s.next),s}function ns(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(Ys(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xr(r,t,e,i,n,s,o){if(!r)return;!o&&s&&dp(r,i,n,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?sp(r,i,n,s):np(r)){t.push(l.i,r.i,c.i),Yr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=rp(ns(r),t),Xr(r,t,e,i,n,s,2)):o===2&&op(r,t,e,i,n,s):Xr(ns(r),t,e,i,n,s,1);break}}}function np(r){let t=r.prev,e=r,i=r.next;if(Ue(t,e,i)>=0)return!1;let n=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,s,o),d=Math.min(a,l,c),u=Math.max(n,s,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&yr(n,a,s,l,o,c,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sp(r,t,e,i){let n=r.prev,s=r,o=r.next;if(Ue(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,h=n.y,d=s.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),v=Math.max(a,l,c),g=Math.max(h,d,u),m=wc(f,p,t,e,i),E=wc(v,g,t,e,i),w=r.prevZ,S=r.nextZ;for(;w&&w.z>=m&&S&&S.z<=E;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=g&&w!==n&&w!==o&&yr(a,h,l,d,c,u,w.x,w.y)&&Ue(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=f&&S.x<=v&&S.y>=p&&S.y<=g&&S!==n&&S!==o&&yr(a,h,l,d,c,u,S.x,S.y)&&Ue(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=g&&w!==n&&w!==o&&yr(a,h,l,d,c,u,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=E;){if(S.x>=f&&S.x<=v&&S.y>=p&&S.y<=g&&S!==n&&S!==o&&yr(a,h,l,d,c,u,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function rp(r,t){let e=r;do{let i=e.prev,n=e.next.next;!Ys(i,n)&&gd(i,e,e.next,n)&&qr(i,n)&&qr(n,i)&&(t.push(i.i,e.i,n.i),Yr(e),Yr(e.next),e=r=n),e=e.next}while(e!==r);return ns(e)}function op(r,t,e,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mp(o,a)){let l=vd(o,a);o=ns(o,o.next),l=ns(l,l.next),Xr(o,t,e,i,n,s,0),Xr(l,t,e,i,n,s,0);return}a=a.next}o=o.next}while(o!==r)}function ap(r,t,e,i){let n=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:r.length,c=pd(r,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(pp(c))}n.sort(lp);for(let s=0;s<n.length;s++)e=cp(n[s],e);return e}function lp(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function cp(r,t){let e=hp(r,t);if(!e)return t;let i=vd(e,r);return ns(i,i.next),ns(e,e.next)}function hp(r,t){let e=t,i=r.x,n=r.y,s=-1/0,o;if(Ys(r,e))return e;do{if(Ys(r,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let d=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>s&&(s=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&md(n<c?i:s,n,l,c,n<c?s:i,n,e.x,e.y)){let d=Math.abs(n-e.y)/(i-e.x);qr(e,r)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&up(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function up(r,t){return Ue(r.prev,r,t.prev)<0&&Ue(t.next,r,r.next)<0}function dp(r,t,e,i){let n=r;do n.z===0&&(n.z=wc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,fp(n)}function fp(r){let t,e=1;do{let i=r,n;r=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=o}s.nextZ=null,e*=2}while(t>1);return r}function wc(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function pp(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function md(r,t,e,i,n,s,o,a){return(n-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(n-o)*(i-a)}function yr(r,t,e,i,n,s,o,a){return!(r===o&&t===a)&&md(r,t,e,i,n,s,o,a)}function mp(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!gp(r,t)&&(qr(r,t)&&qr(t,r)&&vp(r,t)&&(Ue(r.prev,r,t.prev)||Ue(r,t.prev,t))||Ys(r,t)&&Ue(r.prev,r,r.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Ys(r,t){return r.x===t.x&&r.y===t.y}function gd(r,t,e,i){let n=Ko(Ue(r,t,e)),s=Ko(Ue(r,t,i)),o=Ko(Ue(e,i,r)),a=Ko(Ue(e,i,t));return!!(n!==s&&o!==a||n===0&&Jo(r,e,t)||s===0&&Jo(r,i,t)||o===0&&Jo(e,r,i)||a===0&&Jo(e,t,i))}function Jo(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ko(r){return r>0?1:r<0?-1:0}function gp(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&gd(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function qr(r,t){return Ue(r.prev,r,r.next)<0?Ue(r,t,r.next)>=0&&Ue(r,r.prev,t)>=0:Ue(r,t,r.prev)<0||Ue(r,r.next,t)<0}function vp(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function vd(r,t){let e=Ec(r.i,r.x,r.y),i=Ec(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function _u(r,t,e,i){let n=Ec(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Yr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ec(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xp(r,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}var Tc=class{static triangulate(t,e,i=2){return ip(t,e,i)}},es=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];yu(t),Mu(i,t);let o=t.length;e.forEach(yu);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Mu(i,e[l]);let a=Tc.triangulate(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function yu(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Mu(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Zr=class r extends fe{constructor(t=new qs([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Pt(n,3)),this.setAttribute("uv",new Pt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:_p,w,S=!1,y,M,x,_;if(m){w=m.getSpacedPoints(h),S=!0,u=!1;let et=m.isCatmullRomCurve3?m.closed:!1;y=m.computeFrenetFrames(h,et),M=new F,x=new F,_=new F}u||(g=0,f=0,p=0,v=0);let T=a.extractPoints(c),b=T.shape,A=T.holes;!es.isClockWise(b)&&(b=b.reverse());for(let et=0,mt=A.length;et<mt;et++){let ht=A[et];es.isClockWise(ht)&&(A[et]=ht.reverse())}function C(et){let ht=10000000000000001e-36,Ct=et[0];for(let Mt=1;Mt<=et.length;Mt++){let ee=Mt%et.length,Ht=et[ee],he=Ht.x-Ct.x,ge=Ht.y-Ct.y,be=he*he+ge*ge,k=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Ct.x),Math.abs(Ct.y)),qe=ht*k*k;if(be<=qe){et.splice(ee,1),Mt--;continue}Ct=Ht}}C(b),A.forEach(C);let L=A.length,N=b;for(let et=0;et<L;et++){let mt=A[et];b=b.concat(mt)}function B(et,mt,ht){return mt||Zt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(mt,ht)}let U=b.length;function V(et,mt,ht){let Ct,Mt,ee,Ht=et.x-mt.x,he=et.y-mt.y,ge=ht.x-et.x,be=ht.y-et.y,k=Ht*Ht+he*he,qe=Ht*be-he*ge;if(Math.abs(qe)>Number.EPSILON){let ue=Math.sqrt(k),Re=Math.sqrt(ge*ge+be*be),dt=mt.x-he/ue,ze=mt.y+Ht/ue,qt=ht.x-be/Re,jt=ht.y+ge/Re,D=((qt-dt)*be-(jt-ze)*ge)/(Ht*be-he*ge);Ct=dt+Ht*D-et.x,Mt=ze+he*D-et.y;let R=Ct*Ct+Mt*Mt;if(R<=2)return new it(Ct,Mt);ee=Math.sqrt(R/2)}else{let ue=!1;Ht>Number.EPSILON?ge>Number.EPSILON&&(ue=!0):Ht<-Number.EPSILON?ge<-Number.EPSILON&&(ue=!0):Math.sign(he)===Math.sign(be)&&(ue=!0),ue?(Ct=-he,Mt=Ht,ee=Math.sqrt(k)):(Ct=Ht,Mt=he,ee=Math.sqrt(k/2))}return new it(Ct/ee,Mt/ee)}let G=[];for(let et=0,mt=N.length,ht=mt-1,Ct=et+1;et<mt;et++,ht++,Ct++)ht===mt&&(ht=0),Ct===mt&&(Ct=0),G[et]=V(N[et],N[ht],N[Ct]);let q=[],nt,at=G.concat();for(let et=0,mt=L;et<mt;et++){let ht=A[et];nt=[];for(let Ct=0,Mt=ht.length,ee=Mt-1,Ht=Ct+1;Ct<Mt;Ct++,ee++,Ht++)ee===Mt&&(ee=0),Ht===Mt&&(Ht=0),nt[Ct]=V(ht[Ct],ht[ee],ht[Ht]);q.push(nt),at=at.concat(nt)}let It;if(g===0)It=es.triangulateShape(N,A);else{let et=[],mt=[];for(let ht=0;ht<g;ht++){let Ct=ht/g,Mt=f*Math.cos(Ct*Math.PI/2),ee=p*Math.sin(Ct*Math.PI/2)+v;for(let Ht=0,he=N.length;Ht<he;Ht++){let ge=B(N[Ht],G[Ht],ee);Ft(ge.x,ge.y,-Mt),Ct===0&&et.push(ge)}for(let Ht=0,he=L;Ht<he;Ht++){let ge=A[Ht];nt=q[Ht];let be=[];for(let k=0,qe=ge.length;k<qe;k++){let ue=B(ge[k],nt[k],ee);Ft(ue.x,ue.y,-Mt),Ct===0&&be.push(ue)}Ct===0&&mt.push(be)}}It=es.triangulateShape(et,mt)}let Z=It.length,lt=p+v;for(let et=0;et<U;et++){let mt=u?B(b[et],at[et],lt):b[et];S?(x.copy(y.normals[0]).multiplyScalar(mt.x),M.copy(y.binormals[0]).multiplyScalar(mt.y),_.copy(w[0]).add(x).add(M),Ft(_.x,_.y,_.z)):Ft(mt.x,mt.y,0)}for(let et=1;et<=h;et++)for(let mt=0;mt<U;mt++){let ht=u?B(b[mt],at[mt],lt):b[mt];S?(x.copy(y.normals[et]).multiplyScalar(ht.x),M.copy(y.binormals[et]).multiplyScalar(ht.y),_.copy(w[et]).add(x).add(M),Ft(_.x,_.y,_.z)):Ft(ht.x,ht.y,d/h*et)}for(let et=g-1;et>=0;et--){let mt=et/g,ht=f*Math.cos(mt*Math.PI/2),Ct=p*Math.sin(mt*Math.PI/2)+v;for(let Mt=0,ee=N.length;Mt<ee;Mt++){let Ht=B(N[Mt],G[Mt],Ct);Ft(Ht.x,Ht.y,d+ht)}for(let Mt=0,ee=A.length;Mt<ee;Mt++){let Ht=A[Mt];nt=q[Mt];for(let he=0,ge=Ht.length;he<ge;he++){let be=B(Ht[he],nt[he],Ct);S?Ft(be.x,be.y+w[h-1].y,w[h-1].x+ht):Ft(be.x,be.y,d+ht)}}}Et(),Bt();function Et(){let et=n.length/3;if(u){let mt=0,ht=U*mt;for(let Ct=0;Ct<Z;Ct++){let Mt=It[Ct];Se(Mt[2]+ht,Mt[1]+ht,Mt[0]+ht)}mt=h+g*2,ht=U*mt;for(let Ct=0;Ct<Z;Ct++){let Mt=It[Ct];Se(Mt[0]+ht,Mt[1]+ht,Mt[2]+ht)}}else{for(let mt=0;mt<Z;mt++){let ht=It[mt];Se(ht[2],ht[1],ht[0])}for(let mt=0;mt<Z;mt++){let ht=It[mt];Se(ht[0]+U*h,ht[1]+U*h,ht[2]+U*h)}}i.addGroup(et,n.length/3-et,0)}function Bt(){let et=n.length/3,mt=0;ut(N,mt),mt+=N.length;for(let ht=0,Ct=A.length;ht<Ct;ht++){let Mt=A[ht];ut(Mt,mt),mt+=Mt.length}i.addGroup(et,n.length/3-et,1)}function ut(et,mt){let ht=et.length;for(;--ht>=0;){let Ct=ht,Mt=ht-1;Mt<0&&(Mt=et.length-1);for(let ee=0,Ht=h+g*2;ee<Ht;ee++){let he=U*ee,ge=U*(ee+1),be=mt+Ct+he,k=mt+Mt+he,qe=mt+Mt+ge,ue=mt+Ct+ge;Gt(be,k,qe,ue)}}}function Ft(et,mt,ht){l.push(et),l.push(mt),l.push(ht)}function Se(et,mt,ht){ne(et),ne(mt),ne(ht);let Ct=n.length/3,Mt=E.generateTopUV(i,n,Ct-3,Ct-2,Ct-1);me(Mt[0]),me(Mt[1]),me(Mt[2])}function Gt(et,mt,ht,Ct){ne(et),ne(mt),ne(Ct),ne(mt),ne(ht),ne(Ct);let Mt=n.length/3,ee=E.generateSideWallUV(i,n,Mt-6,Mt-3,Mt-2,Mt-1);me(ee[0]),me(ee[1]),me(ee[3]),me(ee[1]),me(ee[2]),me(ee[3])}function ne(et){n.push(l[et*3+0]),n.push(l[et*3+1]),n.push(l[et*3+2])}function me(et){s.push(et.x),s.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return yp(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new wa[n.type]().fromJSON(n)),new r(i,t.options)}},_p={generateTopUV:function(r,t,e,i,n){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new it(s,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(r,t,e,i,n,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[n*3],f=t[n*3+1],p=t[n*3+2],v=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-d),new it(u,1-p),new it(v,1-m)]:[new it(a,1-l),new it(h,1-d),new it(f,1-p),new it(g,1-m)]}};function yp(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gi=class r extends Ma{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Ne=class r extends fe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let E=m*u-o;for(let w=0;w<c;w++){let S=w*d-s;p.push(S,-E,0),v.push(0,0,1),g.push(w/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let w=E+c*m,S=E+c*(m+1),y=E+1+c*(m+1),M=E+1+c*m;f.push(w,S,M),f.push(S,y,M)}this.setIndex(f),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},$r=class r extends fe{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/n,f=new F,p=new it;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){let m=s+g/i*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<n;v++){let g=v*(i+1);for(let m=0;m<i;m++){let E=m+g,w=E,S=E+i+1,y=E+i+2,M=E+1;a.push(w,S,M),a.push(S,y,M)}}this.setIndex(a),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ss=class r extends fe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new F,u=new F,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let E=[],w=m/i,S=o+w*a,y=t*Math.cos(S),M=Math.sqrt(t*t-y*y),x=0;m===0&&o===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let _=0;_<=e;_++){let T=_/e,b=n+T*s;d.x=-M*Math.cos(b),d.y=y,d.z=M*Math.sin(b),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(T+x,1-w),E.push(c++)}h.push(E)}for(let m=0;m<i;m++)for(let E=0;E<e;E++){let w=h[m][E+1],S=h[m][E],y=h[m+1][E],M=h[m+1][E+1];(m!==0||o>0)&&f.push(w,S,M),(m!==i-1||l<Math.PI)&&f.push(S,y,M)}this.setIndex(f),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var On=class r extends fe{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new F,f=new F,p=new F;for(let v=0;v<=i;v++){let g=o+v/i*a;for(let m=0;m<=n;m++){let E=m/n*s;f.x=(t+e*Math.cos(g))*Math.cos(E),f.y=(t+e*Math.cos(g))*Math.sin(E),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/n),d.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=n;g++){let m=(n+1)*v+g-1,E=(n+1)*(v-1)+g-1,w=(n+1)*(v-1)+g,S=(n+1)*v+g;l.push(m,E,S),l.push(E,w,S)}this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Zs=class r extends fe{constructor(t=new Vr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new it,h=new F,d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(f,2));function v(){for(let w=0;w<e;w++)g(w);g(s===!1?e:0),E(),m()}function g(w){h=t.getPointAt(w/e,h);let S=o.normals[w],y=o.binormals[w];for(let M=0;M<=n;M++){let x=M/n*Math.PI*2,_=Math.sin(x),T=-Math.cos(x);l.x=T*S.x+_*y.x,l.y=T*S.y+_*y.y,l.z=T*S.z+_*y.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let S=1;S<=n;S++){let y=(n+1)*(w-1)+(S-1),M=(n+1)*w+(S-1),x=(n+1)*w+S,_=(n+1)*(w-1)+S;p.push(y,M,_),p.push(M,x,_)}}function E(){for(let w=0;w<=e;w++)for(let S=0;S<=n;S++)c.x=w/e,c.y=S/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new wa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(Su(n))n.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Su(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function vi(r){let t={};for(let e=0;e<r.length;e++){let i=fs(r[e]);for(let n in i)t[n]=i[n]}return t}function Su(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Mp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function sh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var ps={clone:fs,merge:vi},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new J().setHex(n.value);break;case"v2":this.uniforms[i].value=new it().fromArray(n.value);break;case"v3":this.uniforms[i].value=new F().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ae().fromArray(n.value);break;case"m3":this.uniforms[i].value=new te().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ta=class extends pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sn=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new J(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var je=class extends ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new J(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Aa=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Rs(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Qo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var zn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends zn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mc:s=t,a=2*e-i;break;case Sc:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:o=t,l=2*i-e;break;case Sc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,E=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,w=(-1-f)*g+(1.5+f)*v+.5*p,S=f*g-f*v;for(let y=0;y!==a;++y)s[y]=m*o[h+y]+E*o[c+y]+w*o[l+y]+S*o[d+y];return s}},Pa=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},Ia=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},La=class extends zn{interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(n-e),v=1-p;for(let g=0;g!==a;++g)s[g]=o[c+g]*v+o[l+g]*p;return s}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[c+p],g=o[l+p],m=f*u+p*2,E=d[m],w=d[m+1],S=t*u+p*2,y=h[S],M=h[S+1],x=Ep(i,e,E,y,n);s[p]=xd(x,v,w,M,g)}return s}};function xd(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function wp(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function Ep(r,t,e,i,n){let s=(r-t)/(n-t);for(let o=0;o<8;o++){let a=xd(s,t,e,i,n)-r;if(Math.abs(a)<1e-10)break;let l=wp(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Ri=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rs(e,this.TimeBufferType),this.values=Rs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Rs(t.times,Array),values:Rs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Qo(t.settings)&&(i.settings={inTangents:Rs(t.settings.inTangents,Array),outTangents:Rs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new La(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case da:e=this.InterpolantFactoryMethodLinear;break;case ia:e=this.InterpolantFactoryMethodSmooth;break;case _c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return ia;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Qo(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Qo(this.settings)&&(wu(this.settings.inTangents,t),wu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&ff(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ia,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Qo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function wu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=da;var Hn=class extends Ri{constructor(t,e,i){super(t,e,i)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Er;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};Da.prototype.ValueTypeName="color";var Na=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};Na.prototype.ValueTypeName="number";var Fa=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Je.slerpFlat(s,0,o,c-a,o,c,l);return s}},Jr=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends Ri{constructor(t,e,i){super(t,e,i)}};kn.prototype.ValueTypeName="string";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=Er;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};Ua.prototype.ValueTypeName="vector";var sa={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(Eu(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!Eu(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Eu(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ba=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_d=new Ba,$s=class{constructor(t){this.manager=t!==void 0?t:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$s.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cs=new WeakMap,Oa=class extends $s{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=sa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let d=Cs.get(o);d===void 0&&(d=[],Cs.set(o,d)),d.push({onLoad:e,onError:n})}return o}let a=Us("img");function l(){h(),e&&e(this);let d=Cs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Cs.delete(this),s.manager.itemEnd(t)}function c(d){h(),n&&n(d),sa.remove(`image:${t}`);let u=Cs.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Cs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),sa.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var rs=class extends $s{constructor(t){super(t)}load(t,e,i,n){let s=new mi,o=new Oa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},Js=class extends gi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new J(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},os=class extends Js{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xc=new Jt,Tu=new F,Au=new F,Kr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bn,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tu),Au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Au),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(xc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=n?n.z/s.x:1,a=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===Fs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jo=new F,ta=new Je,Qi=new F,Qr=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jo,ta,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,ta,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(jo,ta,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,ta,Qi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Fn=new F,Ru=new it,Cu=new it,si=class extends Qr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,Ru,Cu),e.subVectors(Cu,Ru)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ac=class extends Kr{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0}},as=class extends Js{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ac}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},bn=class extends Qr{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rc=class extends Kr{constructor(){super(new bn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new Rc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Di=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ps=-90,Is=1,Ks=class extends gi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new si(Ps,Is,t,e);n.layers=this.layers,this.add(n);let s=new si(Ps,Is,t,e);s.layers=this.layers,this.add(s);let o=new si(Ps,Is,t,e);o.layers=this.layers,this.add(o);let a=new si(Ps,Is,t,e);a.layers=this.layers,this.add(a);let l=new si(Ps,Is,t,e);l.layers=this.layers,this.add(l);let c=new si(Ps,Is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Li)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},za=class extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},jr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Tp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Tp(){this._document.hidden===!1&&this.reset()}var rh="\\[\\]\\.:\\/",Ap=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",Rp="[^"+rh.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",oh),Pp=/(WCOD+)?/.source.replace("WCOD",Rp),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Dp=new RegExp("^"+Cp+Pp+Ip+Lp+"$"),Np=["material","materials","bones","map"],ea=["__proto__","constructor","prototype"],Cc=class{constructor(t,e,i){let n=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(t){let e=Dp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Np.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ea.includes(i)||ea.includes(e.objectIndex)||ea.includes(n)||ea.includes(s)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Cc;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qx=new Float32Array(1);var dh=class dh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};dh.prototype.isMatrix2=!0;var Pc=dh;var vn=Fp();function Fp(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:o,offsetTable:a}}function Up(r){Math.abs(r)>65504&&Wt("DataUtils.toHalfFloat(): Value out of range."),r=ae(r,-65504,65504),vn.floatView[0]=r;let t=vn.uint32View[0],e=t>>23&511;return vn.baseTable[e]+((t&8388607)>>vn.shiftTable[e])}function Bp(r){let t=r>>10;return vn.uint32View[0]=vn.mantissaTable[vn.offsetTable[t]+(r&1023)]+vn.exponentTable[t],vn.floatView[0]}var to=class{static toHalfFloat(t){return Up(t)}static fromHalfFloat(t){return Bp(t)}};function ah(r,t,e,i){let n=Op(i);switch(e){case Zc:return r*t;case Za:return r*t/n.components*n.byteLength;case $a:return r*t/n.components*n.byteLength;case Xn:return r*t*2/n.components*n.byteLength;case Ja:return r*t*2/n.components*n.byteLength;case $c:return r*t*3/n.components*n.byteLength;case yi:return r*t*4/n.components*n.byteLength;case Ka:return r*t*4/n.components*n.byteLength;case ro:case oo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ao:case lo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ja:case el:return Math.max(r,16)*Math.max(t,8)/4;case Qa:case tl:return Math.max(r,8)*Math.max(t,8)/2;case il:case nl:case rl:case ol:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case sl:case co:case al:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Sl:case bl:case wl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case El:case Tl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ho:case Al:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Op(r){switch(r){case bi:case Wc:return{byteLength:1,components:1};case js:case Xc:case We:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case Wi:case Xa:case Ci:return{byteLength:4,components:1};case qc:case Yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kd(){let r=null,t=!1,e=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Hp(r){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,d);else{u.sort(n);let f=0;for(let p=1;p<u.length;p++){let v=u[f],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];r.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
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
#endif`,Zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Am=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lm=`#ifdef USE_ANISOTROPY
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
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,Om=`uniform sampler2D dfgLUT;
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
}`,zm=`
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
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
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`float getShadowMask() {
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform float backgroundBlurriness;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,Y0=`#if DEPTH_PACKING == 3200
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
}`,Z0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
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
}`,j0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,sg=`#define MATCAP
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
}`,rg=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,ag=`#define NORMAL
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
}`,lg=`#define PHONG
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
}`,cg=`#define PHONG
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
}`,hg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,fg=`#define TOON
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
}`,pg=`uniform float size;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,_g=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:kp,alphahash_pars_fragment:Gp,alphamap_fragment:Vp,alphamap_pars_fragment:Wp,alphatest_fragment:Xp,alphatest_pars_fragment:qp,aomap_fragment:Yp,aomap_pars_fragment:Zp,batching_pars_vertex:$p,batching_vertex:Jp,begin_vertex:Kp,beginnormal_vertex:Qp,bsdfs:jp,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:im,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:lm,color_vertex:cm,common:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:dm,displacementmap_vertex:fm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:vm,envmap_fragment:xm,envmap_common_pars_fragment:_m,envmap_pars_fragment:ym,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Lm,envmap_vertex:Sm,fog_vertex:bm,fog_pars_vertex:wm,fog_fragment:Em,fog_pars_fragment:Tm,gradientmap_pars_fragment:Am,lightmap_pars_fragment:Rm,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Im,lights_toon_fragment:Dm,lights_toon_pars_fragment:Nm,lights_phong_fragment:Fm,lights_phong_pars_fragment:Um,lights_physical_fragment:Bm,lights_physical_pars_fragment:Om,lights_fragment_begin:zm,lights_fragment_maps:Hm,lights_fragment_end:km,lightprobes_pars_fragment:Gm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:Ym,map_pars_fragment:Zm,map_particle_fragment:$m,map_particle_pars_fragment:Jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:Qm,morphinstance_vertex:jm,morphcolor_vertex:t0,morphnormal_vertex:e0,morphtarget_pars_vertex:i0,morphtarget_vertex:n0,normal_fragment_begin:s0,normal_fragment_maps:r0,normal_pars_fragment:o0,normal_pars_vertex:a0,normal_vertex:l0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:f0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:v0,dithering_fragment:x0,dithering_pars_fragment:_0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:M0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:b0,shadowmap_vertex:w0,shadowmask_pars_fragment:E0,skinbase_vertex:T0,skinning_pars_vertex:A0,skinning_vertex:R0,skinnormal_vertex:C0,specularmap_fragment:P0,specularmap_pars_fragment:I0,tonemapping_fragment:L0,tonemapping_pars_fragment:D0,transmission_fragment:N0,transmission_pars_fragment:F0,uv_pars_fragment:U0,uv_pars_vertex:B0,uv_vertex:O0,worldpos_vertex:z0,background_vert:H0,background_frag:k0,backgroundCube_vert:G0,backgroundCube_frag:V0,cube_vert:W0,cube_frag:X0,depth_vert:q0,depth_frag:Y0,distance_vert:Z0,distance_frag:$0,equirect_vert:J0,equirect_frag:K0,linedashed_vert:Q0,linedashed_frag:j0,meshbasic_vert:tg,meshbasic_frag:eg,meshlambert_vert:ig,meshlambert_frag:ng,meshmatcap_vert:sg,meshmatcap_frag:rg,meshnormal_vert:og,meshnormal_frag:ag,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:hg,meshphysical_frag:ug,meshtoon_vert:dg,meshtoon_frag:fg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:vg,sprite_vert:xg,sprite_frag:_g},go=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ur(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new kt(5,5,5),s=new pe({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:wn});s.uniforms.tEquirect.value=e;let o=new Xt(n,s),a=e.minFilter;return e.minFilter===Tn&&(e.minFilter=Qe),new Ks(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Pl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new Xt(new kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===En||t.mapping===Wn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Il(r,t,e){return new go(r,{minFilter:Tn,generateMipmaps:t,type:We,colorSpace:Tr,depthBuffer:e})}function nr(r,t,e){return new pe({name:r,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:hi,blending:wn,depthTest:!1,depthWrite:!1})}function yd(r){return nr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Md(r){return nr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yg=256,Sd=256,Mg=512,mh=class{constructor(t){this._cubeMapGenerator=new Pl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(fo(6/s),16),yg),a=Math.min(2*o,Sd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Il(o,!1,!1),i.texture.minFilter=Qe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Sg());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===En||t.mapping===Wn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(fo(n),Sd),Mg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Il(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Sg(){return nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new J(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new J(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},cn={basic:{uniforms:vi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:vi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:vi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:vi([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:vi([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new J(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:vi([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:vi([Tt.points,Tt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:vi([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:vi([Tt.common,Tt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:vi([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:vi([Tt.sprite,Tt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:vi([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:vi([Tt.lights,Tt.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};cn.physical={uniforms:vi([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Rl={r:0,b:0,g:0},bg=new Jt,Gd=new te;Gd.set(-1,0,0,0,1,0,0,0,1);function wg(r,t,e,i,n,s){let o=new J(0),a=n===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function v(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let x=M.mapping;(x===En||x===Wn||x===no||x===so)&&y.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(y):M=t.get(M)}return M}function g(y){let M=y.background,x=f.get(y);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(y,x));let _=y.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==_){let T=M.image;if(!(T&&(M.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new mh(r)),x.renderTarget=p.fromTexture(M,_,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=_}return x.renderTarget.texture}function m(y){let M=!1,x=v(y);x===null?w(o,a):x&&x.isColor&&(w(x,1),M=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function E(y,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new Xt(new kt(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:fs(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gd),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Te,(h!==x||d!==x.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Xt(new Ne(2,2),new pe({name:"BackgroundMaterial",uniforms:fs(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Te,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function w(y,M){y.getRGB(Rl,sh(r)),e.buffers.color.setClear(Rl.r,Rl.g,Rl.b,M,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,w(o,a)},render:m,addToRenderList:E,dispose:S}}function Eg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,o=!1;function a(A,P,C,L,N){let B=!1,U=d(A,L,C,P);s!==U&&(s=U,c(s.object)),B=f(A,L,C,N),B&&p(A,L,C,N),N!==null&&t.update(N,r.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,S(A,P,C,L),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return r.createVertexArray()}function c(A){return r.bindVertexArray(A)}function h(A){return r.deleteVertexArray(A)}function d(A,P,C,L){let N=L.wireframe===!0,B=i[P.id];B===void 0&&(B={},i[P.id]=B);let U=A.isInstancedMesh===!0?A.id:0,V=B[U];V===void 0&&(V={},B[U]=V);let G=V[C.id];G===void 0&&(G={},V[C.id]=G);let q=G[N];return q===void 0&&(q=u(l()),G[N]=q),q}function u(A){let P=[],C=[],L=[];for(let N=0;N<e;N++)P[N]=0,C[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:L,object:A,attributes:{},index:null}}function f(A,P,C,L){let N=s.attributes,B=P.attributes,U=0,V=C.getAttributes();for(let G in V)if(V[G].location>=0){let nt=N[G],at=B[G];if(at===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(at=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(at=A.instanceColor)),nt===void 0||nt.attribute!==at||at&&nt.data!==at.data)return!0;U++}return s.attributesNum!==U||s.index!==L}function p(A,P,C,L){let N={},B=P.attributes,U=0,V=C.getAttributes();for(let G in V)if(V[G].location>=0){let nt=B[G];nt===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(nt=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(nt=A.instanceColor));let at={};at.attribute=nt,nt&&nt.data&&(at.data=nt.data),N[G]=at,U++}s.attributes=N,s.attributesNum=U,s.index=L}function v(){let A=s.newAttributes;for(let P=0,C=A.length;P<C;P++)A[P]=0}function g(A){m(A,0)}function m(A,P){let C=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;C[A]=1,L[A]===0&&(r.enableVertexAttribArray(A),L[A]=1),N[A]!==P&&(r.vertexAttribDivisor(A,P),N[A]=P)}function E(){let A=s.newAttributes,P=s.enabledAttributes;for(let C=0,L=P.length;C<L;C++)P[C]!==A[C]&&(r.disableVertexAttribArray(C),P[C]=0)}function w(A,P,C,L,N,B,U){U===!0?r.vertexAttribIPointer(A,P,C,N,B):r.vertexAttribPointer(A,P,C,L,N,B)}function S(A,P,C,L){v();let N=L.attributes,B=C.getAttributes(),U=P.defaultAttributeValues;for(let V in B){let G=B[V];if(G.location>=0){let q=N[V];if(q===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),q!==void 0){let nt=q.normalized,at=q.itemSize,It=t.get(q);if(It===void 0)continue;let Z=It.buffer,lt=It.type,Et=It.bytesPerElement,Bt=lt===r.INT||lt===r.UNSIGNED_INT||q.gpuType===Xa;if(q.isInterleavedBufferAttribute){let ut=q.data,Ft=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Se=q.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Gt=0;Gt<G.locationSize;Gt++)m(G.location+Gt,ut.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Gt=0;Gt<G.locationSize;Gt++)g(G.location+Gt);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let Gt=0;Gt<G.locationSize;Gt++)w(G.location+Gt,at/G.locationSize,lt,nt,Ft*Et,(Se+at/G.locationSize*Gt)*Et,Bt)}else{if(q.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)m(G.location+ut,q.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ut=0;ut<G.locationSize;ut++)g(G.location+ut);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let ut=0;ut<G.locationSize;ut++)w(G.location+ut,at/G.locationSize,lt,nt,at*Et,at/G.locationSize*ut*Et,Bt)}}else if(U!==void 0){let nt=U[V];if(nt!==void 0)switch(nt.length){case 2:r.vertexAttrib2fv(G.location,nt);break;case 3:r.vertexAttrib3fv(G.location,nt);break;case 4:r.vertexAttrib4fv(G.location,nt);break;default:r.vertexAttrib1fv(G.location,nt)}}}}E()}function y(){T();for(let A in i){let P=i[A];for(let C in P){let L=P[C];for(let N in L){let B=L[N];for(let U in B)h(B[U].object),delete B[U];delete L[N]}}delete i[A]}}function M(A){if(i[A.id]===void 0)return;let P=i[A.id];for(let C in P){let L=P[C];for(let N in L){let B=L[N];for(let U in B)h(B[U].object),delete B[U];delete L[N]}}delete i[A.id]}function x(A){for(let P in i){let C=i[P];for(let L in C){let N=C[L];if(N[A.id]===void 0)continue;let B=N[A.id];for(let U in B)h(B[U].object),delete B[U];delete N[A.id]}}}function _(A){for(let P in i){let C=i[P],L=A.isInstancedMesh===!0?A.id:0,N=C[L];if(N!==void 0){for(let B in N){let U=N[B];for(let V in U)h(U[V].object),delete U[V];delete N[B]}delete C[L],Object.keys(C).length===0&&delete i[P]}}}function T(){b(),o=!0,s!==n&&(s=n,c(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:E}}function Tg(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Ag(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==yi&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let _=x===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==bi&&x!==Ci&&!_&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),E=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),y=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:S,maxSamples:y,samples:M}}function Rg(r){let t=this,e=null,i=0,n=!1,s=!1,o=new Hi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=r.get(d);if(!n||p===null||p.length===0||s&&!g)s?h(null):c();else{let E=s?0:i,w=E*4,S=m.clippingState||null;l.value=S,S=h(p,u,w,f);for(let y=0;y!==w;++y)S[y]=e[y];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,S=f;w!==v;++w,S+=4)o.copy(d[w]).applyMatrix4(E,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var bd=256,Cg=3,Pg=20,Vd=256,Wd=16,Ig=3,Lg=new F,Dg=new J,er=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:o=256,position:a=Lg}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Dg));let g=new Ks(i,n,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bd,fo(t))}_fromTexture(t,e){t.mapping===En||t.mapping===Wn?this._setSize(t.image.length===0?bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Il(t,!1,!1),i=Math.log2(t)-Cg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ng(),this._integrationMaterial=Fg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Wd);for(let o=0;o<=i;o++){let a=r.lodToRoughness(o,i);if(o>i-Ig)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Vd*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ug());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function Ng(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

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
	`)}function Fg(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wd}},`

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
	`)}function Ug(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pg}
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
	`)}function Bg(r){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?o(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===no||f===so)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new go(p.height);return v.fromEquirectangularTexture(r,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===no||f===so,v=f===En||f===Wn;if(p||v){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new er(r)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return p&&E&&E.height>0||v&&E&&l(E)?(i===null&&(i=new er(r)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===no?u.mapping=En:f===so&&(u.mapping=Wn),u}function l(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Og(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&tn("WebGLRenderer: "+i+" extension not supported."),n}}}function zg(r,t,e,i){let n={},s=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let v=s.get(p);v&&(t.remove(v),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",a),n[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],r.ARRAY_BUFFER)}function d(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let E=v!==null?v.count:g.count-1,w=g.count>=65535?Dr:Lr,S=new w(Math.ceil(E/3)*6,1),y=S.array;if(v!==null){let x=v.array;m=v.version;for(let _=0,T=0;_<E;_+=3){let b=x[_+0],A=x[_+1],P=x[_+2];y[T++]=b,y[T++]=A,y[T++]=A,y[T++]=P,y[T++]=P,y[T++]=b}}else{m=g.version;for(let x=0,_=0;x<E;x+=3){let T=x+0,b=x+1,A=x+2;y[_++]=T,y[_++]=b,y[_++]=b,y[_++]=A,y[_++]=A,y[_++]=T}}S.version=m;let M=s.get(p);M&&t.remove(M),s.set(p,S)}function u(p){let v=s.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in n){let v=n[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Hg(r,t,e){let i;function n(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){r.drawElements(i,u,s,d*o),e.update(u,i,1)}function c(d,u,f){f!==0&&(r.drawElementsInstanced(i,u,s,d*o,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function kg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Gg(r,t,e){let i=new WeakMap,n=new Ae;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let T=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let S=a.attributes.position.count*w,y=1;S>t.maxTextureSize&&(y=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*y*4*d),x=new Rr(M,S,y,d);x.type=Ci,x.needsUpdate=!0;let _=w*4;for(let b=0;b<d;b++){let A=g[b],P=m[b],C=E[b],L=S*y*4*b;for(let N=0;N<A.count;N++){let B=N*_;f===!0&&(n.fromBufferAttribute(A,N),M[L+B+0]=n.x,M[L+B+1]=n.y,M[L+B+2]=n.z,M[L+B+3]=0),p===!0&&(n.fromBufferAttribute(P,N),M[L+B+4]=n.x,M[L+B+5]=n.y,M[L+B+6]=n.z,M[L+B+7]=0),v===!0&&(n.fromBufferAttribute(C,N),M[L+B+8]=n.x,M[L+B+9]=n.y,M[L+B+10]=n.z,M[L+B+11]=C.itemSize===4?n.w:1)}}u={count:d,texture:x,size:new it(S,y)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Vg(r,t,e,i,n){let s=new WeakMap;function o(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Wg={[Fc]:"LINEAR_TONE_MAPPING",[Uc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[Oc]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function Xg(r,t,e,i,n,s){let o=new Ve(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new fe;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let d=new Ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xt(h,d),f=new bn(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,E=null,w=[],S=!1,y=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let _=0;_<w.length;_++){let T=w[_];T.setSize&&T.setSize(M,x)}},this.setEffects=function(M){w=M,S=w.length>0&&w[0].isRenderPass===!0;let x=o.width,_=o.height;w.length>0&&a===null&&(a=new Ve(x,_,{type:We,depthBuffer:!1,stencilBuffer:!1}),l=new Ve(x,_,{type:We,depthBuffer:!1,stencilBuffer:!1}));let T=n===!0&&w.some(b=>b.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Mn(x,_),s===!0&&(c.format=an,c.type=hs)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let b=0;b<w.length;b++){let A=w[b];A.setSize&&A.setSize(x,_),T&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(M,x){if(g||M.toneMapping===Si&&w.length===0)return!1;if(E=x,x!==null){let _=x.width,T=x.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return S===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Si,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),_=(x-y)/1e3;y=x;let T=o,b=a;for(let A=0;A<w.length;A++){let P=w[A];P.enabled!==!1&&(P.render(M,b,T,_),P.needsSwap!==!1&&(T=b,b=b===a?l:a))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,d.defines={},xe.getTransfer(p)===Te&&(d.defines.SRGB_TRANSFER="");let A=Wg[v];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,M.setRenderTarget(E),M.render(u,f),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Xd=new mi,qd=new Mn(1,1),Yd=new Br(1),Zd=new Rr,$d=new ma,Jd=new Ur,wd=[],Ed=[],Td=new Float32Array(16),Ad=new Float32Array(9),Rd=new Float32Array(4);function sr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=wd[n];if(s===void 0&&(s=new Float32Array(n),wd[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function ti(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ei(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Ll(r,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function qg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Yg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;r.uniform2fv(this.addr,t),ei(e,t)}}function Zg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;r.uniform3fv(this.addr,t),ei(e,t)}}function $g(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;r.uniform4fv(this.addr,t),ei(e,t)}}function Jg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Rd.set(i),r.uniformMatrix2fv(this.addr,!1,Rd),ei(e,i)}}function Kg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Ad.set(i),r.uniformMatrix3fv(this.addr,!1,Ad),ei(e,i)}}function Qg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Td.set(i),r.uniformMatrix4fv(this.addr,!1,Td),ei(e,i)}}function jg(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function tv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;r.uniform2iv(this.addr,t),ei(e,t)}}function ev(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;r.uniform3iv(this.addr,t),ei(e,t)}}function iv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;r.uniform4iv(this.addr,t),ei(e,t)}}function nv(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function sv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;r.uniform2uiv(this.addr,t),ei(e,t)}}function rv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;r.uniform3uiv(this.addr,t),ei(e,t)}}function ov(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;r.uniform4uiv(this.addr,t),ei(e,t)}}function Dl(r){return r.version===0&&(r.compareFunction=Qc,r.needsUpdate=!0),r}function av(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=Dl(qd):s=Xd,e.setTexture2D(t||s,n)}function lv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||$d,n)}function cv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Dl(Yd):s=Jd,e.setTextureCube(t||s,n)}function hv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Zd,n)}function uv(r){switch(r){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return $g;case 35674:return Jg;case 35675:return Kg;case 35676:return Qg;case 5124:case 35670:return jg;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return iv;case 5125:return nv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}function dv(r,t){r.uniform1fv(this.addr,t)}function fv(r,t){let e=sr(t,this.size,2);r.uniform2fv(this.addr,e)}function pv(r,t){let e=sr(t,this.size,3);r.uniform3fv(this.addr,e)}function mv(r,t){let e=sr(t,this.size,4);r.uniform4fv(this.addr,e)}function gv(r,t){let e=sr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function vv(r,t){let e=sr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function xv(r,t){let e=sr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function _v(r,t){r.uniform1iv(this.addr,t)}function yv(r,t){r.uniform2iv(this.addr,t)}function Mv(r,t){r.uniform3iv(this.addr,t)}function Sv(r,t){r.uniform4iv(this.addr,t)}function bv(r,t){r.uniform1uiv(this.addr,t)}function wv(r,t){r.uniform2uiv(this.addr,t)}function Ev(r,t){r.uniform3uiv(this.addr,t)}function Tv(r,t){r.uniform4uiv(this.addr,t)}function Av(r,t,e){let i=this.cache,n=t.length,s=Ll(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Dl(qd):o=Xd;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,s[a])}function Rv(r,t,e){let i=this.cache,n=t.length,s=Ll(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||$d,s[o])}function Cv(r,t,e){let i=this.cache,n=t.length,s=Ll(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Dl(Yd):o=Jd;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,s[a])}function Pv(r,t,e){let i=this.cache,n=t.length,s=Ll(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Zd,s[o])}function Iv(r){switch(r){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return vv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return bv;case 36294:return wv;case 36295:return Ev;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}var gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=uv(e.type)}},vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Iv(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},fh=/(\w+)(\])?(\[|\.)?/g;function Cd(r,t){r.seq.push(t),r.map[t.id]=t}function Lv(r,t,e){let i=r.name,n=i.length;for(fh.lastIndex=0;;){let s=fh.exec(i),o=fh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Cd(e,c===void 0?new gh(a,r,t):new vh(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new xh(a),Cd(e,d)),e=d}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Lv(a,l,this)}let n=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Pd(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Dv=37297,Nv=0;function Fv(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Id=new te;function Uv(r){xe._getMatrix(Id,xe.workingColorSpace,r);let t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(r)){case Ar:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Ld(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Fv(r.getShaderSource(t),a)}else return s}function Bv(r,t){let e=Uv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ov={[Fc]:"Linear",[Uc]:"Reinhard",[Bc]:"Cineon",[Oc]:"ACESFilmic",[Hc]:"AgX",[kc]:"Neutral",[zc]:"Custom"};function zv(r,t){let e=Ov[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cl=new F;function Hv(){xe.getLuminanceCoefficients(Cl);let r=Cl.x.toFixed(4),t=Cl.y.toFixed(4),e=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function Gv(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vv(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function mo(r){return r!==""}function Dd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(r){return r.replace(Wv,Xv)}function Xv(r,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _h(e)}var qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(r){return r.replace(qv,Yv)}function Yv(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Ud(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Zv={[Vi]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function $v(r){return Zv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jv={[Wn]:"ENVMAP_MODE_REFRACTION"};function Kv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Jv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qv={[Va]:"ENVMAP_BLENDING_MULTIPLY",[$u]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function jv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Qv[r.combine]||"ENVMAP_BLENDING_NONE"}function tx(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$v(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Kv(e),d=jv(e),u=kv(e),f=Gv(s),p=n.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(mo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(mo).join(`
`),g.length>0&&(g+=`
`)):(v=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),g=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?le.tonemapping_pars_fragment:"",e.toneMapping!==Si?zv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Bv("linearToOutputTexel",e.outputColorSpace),Hv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),o=_h(o),o=Dd(o,e),o=Nd(o,e),a=_h(a),a=Dd(a,e),a=Nd(a,e),o=Fd(o),a=Fd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=m+v+o,w=m+g+a,S=Pd(n,n.VERTEX_SHADER,E),y=Pd(n,n.FRAGMENT_SHADER,w);n.attachShader(p,S),n.attachShader(p,y),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(b){if(r.debug.checkShaderErrors){let A=n.getProgramInfoLog(p)||"",P=n.getShaderInfoLog(S)||"",C=n.getShaderInfoLog(y)||"",L=A.trim(),N=P.trim(),B=C.trim(),U=!0,V=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,S,y);else{let G=Ld(n,S,"vertex"),q=Ld(n,y,"fragment");Zt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+G+`
`+q)}else L!==""?Wt("WebGLProgram: Program Info Log:",L):(N===""||B==="")&&(V=!1);V&&(b.diagnostics={runnable:U,programLog:L,vertexShader:{log:N,prefix:v},fragmentShader:{log:B,prefix:g}})}n.deleteShader(S),n.deleteShader(y),x=new tr(n,p),_=Vv(n,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(p,Dv)),T},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=y,this}var ex=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mh(t),e.set(t,i)),i}},Mh=class{constructor(t){this.id=ex++,this.code=t,this.usedTimes=0}};function ix(r){return r===Xn||r===co||r===ho}function nx(r,t,e,i,n,s){let o=new Cr,a=new yh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,_,T,b,A,P){let C=b.fog,L=A.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=t.get(x.envMap||N,B),V=u[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=q!==void 0?q.length:0,at=0;L.morphAttributes.position!==void 0&&(at=1),L.morphAttributes.normal!==void 0&&(at=2),L.morphAttributes.color!==void 0&&(at=3);let It,Z,lt,Et;if(V){let wt=cn[V];It=wt.vertexShader,Z=wt.fragmentShader}else{It=x.vertexShader,Z=x.fragmentShader;let wt=a.getVertexShaderStage(x),oe=a.getFragmentShaderStage(x);a.update(x,wt,oe),lt=wt.id,Et=oe.id}let Bt=r.getRenderTarget(),ut=r.state.buffers.depth.getReversed(),Ft=A.isInstancedMesh===!0,Se=A.isBatchedMesh===!0,Gt=!!x.map,ne=!!x.matcap,me=!!U,et=me&&U.isPMREMTexture===!0,mt=!!x.aoMap,ht=!!x.lightMap,Ct=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,ee=!!x.displacementMap,Ht=!!x.emissiveMap,he=!!x.metalnessMap,ge=!!x.roughnessMap,be=x.anisotropy>0,k=x.clearcoat>0,qe=x.diffuseRoughness>0,ue=x.dispersion>0,Re=x.retroreflectivity>0,dt=x.iridescence>0,ze=x.sheen>0,qt=x.transmission>0,jt=be&&!!x.anisotropyMap,D=k&&!!x.clearcoatMap,R=k&&!!x.clearcoatNormalMap,W=k&&!!x.clearcoatRoughnessMap,st=qe&&!!x.diffuseRoughnessMap,tt=dt&&!!x.iridescenceMap,ft=dt&&!!x.iridescenceThicknessMap,xt=ze&&!!x.sheenColorMap,Q=ze&&!!x.sheenRoughnessMap,j=!!x.specularMap,gt=!!x.specularColorMap,Lt=!!x.specularIntensityMap,z=qt&&!!x.transmissionMap,K=qt&&!!x.thicknessMap,rt=!!x.gradientMap,ct=!!x.alphaMap,St=x.alphaTest>0,bt=!!x.alphaHash,$t=!!x.extensions,ot=Si;x.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(ot=r.toneMapping);let se=et?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,zt={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:It,fragmentShader:Z,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Se,batchingColor:Se&&A._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&A.instanceColor!==null,instancingMorph:Ft&&A.morphTexture!==null,outputColorSpace:Bt===null?r.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Gt,matcap:ne,envMap:me,envMapMode:me&&U.mapping,envMapPMREM:et,envMapMaxLod:et?se.length-1:null,envMapSize:et?se[0].width:null,aoMap:mt,lightMap:ht,bumpMap:Ct,normalMap:Mt,displacementMap:ee,emissiveMap:Ht,normalMapObjectSpace:Mt&&x.normalMapType===ju,normalMapTangentSpace:Mt&&x.normalMapType===uo,packedNormalMap:Mt&&x.normalMapType===uo&&ix(x.normalMap.format),metalnessMap:he,roughnessMap:ge,anisotropy:be,anisotropyMap:jt,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:W,diffuseRoughness:qe,diffuseRoughnessMap:st,dispersion:ue,retroreflection:Re,iridescence:dt,iridescenceMap:tt,iridescenceThicknessMap:ft,sheen:ze,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:gt,specularIntensityMap:Lt,transmission:qt,transmissionMap:z,thicknessMap:K,gradientMap:rt,opaque:x.transparent===!1&&x.blending===Vn&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:St,alphaHash:bt,combine:x.combine,mapUv:Gt&&f(x.map.channel),aoMapUv:mt&&f(x.aoMap.channel),lightMapUv:ht&&f(x.lightMap.channel),bumpMapUv:Ct&&f(x.bumpMap.channel),normalMapUv:Mt&&f(x.normalMap.channel),displacementMapUv:ee&&f(x.displacementMap.channel),emissiveMapUv:Ht&&f(x.emissiveMap.channel),metalnessMapUv:he&&f(x.metalnessMap.channel),roughnessMapUv:ge&&f(x.roughnessMap.channel),anisotropyMapUv:jt&&f(x.anisotropyMap.channel),clearcoatMapUv:D&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:j&&f(x.specularMap.channel),specularColorMapUv:gt&&f(x.specularColorMap.channel),specularIntensityMapUv:Lt&&f(x.specularIntensityMap.channel),transmissionMapUv:z&&f(x.transmissionMap.channel),thicknessMapUv:K&&f(x.thicknessMap.channel),alphaMapUv:ct&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Mt||be),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(Gt||ct),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:at,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(wt=>wt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&T.length>0,shadowMapType:r.shadowMap.type,toneMapping:ot,decodeVideoTexture:Gt&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Te,decodeVideoTextureEmissive:Ht&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===hi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function v(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)_.push(T),_.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(g(_,x),m(_,x)),_.push(x.customProgramCacheKey),_.join()}function g(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function m(x,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function E(x){let _=u[x.type],T;if(_){let b=cn[_];T=ps.clone(b.uniforms)}else T=x.uniforms;return T}function w(x,_){let T=h.get(_);return T!==void 0?++T.usedTimes:(T=new tx(r,_,x,n),c.push(T),h.set(_,T)),T}function S(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function y(x){a.remove(x)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:E,acquireProgram:w,releaseProgram:S,releaseShaderCache:y,programs:c,dispose:M}}function sx(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function rx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Bd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Od(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,v,g,m){let E=r[t];return E===void 0?(E={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},r[t]=E):(E.id=u.id,E.object=u,E.geometry=f,E.material=p,E.materialVariant=o(u),E.groupOrder=v,E.renderOrder=u.renderOrder,E.z=g,E.group=m),t++,E}function l(u,f,p,v,g,m,E){E.reversedDepth===!0&&(g=-g);let w=a(u,f,p,v,g,m);p.transmission>0?i.push(w):p.transparent===!0?n.push(w):e.push(w)}function c(u,f,p,v,g,m){let E=a(u,f,p,v,g,m);p.transmission>0?i.unshift(E):p.transparent===!0?n.unshift(E):e.unshift(E)}function h(u,f){e.length>1&&e.sort(u||rx),i.length>1&&i.sort(f||Bd),n.length>1&&n.sort(f||Bd)}function d(){for(let u=t,f=r.length;u<f;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:d,sort:h}}function ox(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new Od,r.set(i,[o])):n>=s.length?(o=new Od,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function ax(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new J};break;case"SpotLight":e={position:new F,direction:new F,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new J,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new J,groundColor:new J};break;case"RectAreaLight":e={color:new J,position:new F,halfWidth:new F,halfHeight:new F};break}return r[t.id]=e,e}}}function lx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var cx=0;function hx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function ux(r){let t=new ax,e=lx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new F,s=new Jt,o=new Jt;function a(c){let h=0,d=0,u=0,f=0,p=0,v=0,g=0,m=0,E=0,w=0,S=0,y=0,M=0,x=0,_=0,T=0;c.sort(hx);for(let A=0,P=c.length;A<P;A++){let C=c[A],L=C.color,N=C.intensity,B=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Xn?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=L.r*N,d+=L.g*N,u+=L.b*N;else if(C.isSunLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,q=e.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=U;let nt=G.getViewportCount();for(let at=0;at<nt;at++)i.sunShadowMatrix[v+at]=G.getMatrix(at),i.sunShadowCascade[v+at]=G._cascadeData[at];v+=nt,p++}i.sun[f]=V,f++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,q=e.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=U,i.directionalShadowMatrix[g]=C.shadow.matrix,y++}i.directional[g]=V,g++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(L).multiplyScalar(N),V.distance=B,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[E]=V;let G=C.shadow;if(C.map&&(i.spotLightMap[_]=C.map,_++,G.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[E]=G.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.spotShadow[E]=q,i.spotShadowMap[E]=U,x++}E++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(L).multiplyScalar(N),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[w]=V,w++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let G=C.shadow,q=e.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=V,m++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(N),V.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[S]=V,S++}}w>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let b=i.hash;(b.sunLength!==f||b.directionalLength!==g||b.pointLength!==m||b.spotLength!==E||b.rectAreaLength!==w||b.hemiLength!==S||b.numSunShadows!==p||b.numDirectionalShadows!==y||b.numPointShadows!==M||b.numSpotShadows!==x||b.numSpotMaps!==_)&&(i.sun.length=f,i.directional.length=g,i.spot.length=E,i.rectArea.length=w,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+_-T,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=T,b.sunLength=f,b.directionalLength=g,b.pointLength=m,b.spotLength=E,b.rectAreaLength=w,b.hemiLength=S,b.numSunShadows=p,b.numDirectionalShadows=y,b.numPointShadows=M,b.numSpotShadows=x,b.numSpotMaps=_,i.version=cx++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let E=0,w=c.length;E<w;E++){let S=c[E];if(S.isSunLight){let y=i.sun[d];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),u++}else if(S.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let y=i.rectArea[v];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function zd(r){let t=new ux(r),e=[],i=[],n=[];function s(d){h.camera=d,e.length=0,i.length=0,n.length=0}function o(d){d.isLightProbeGrid?n.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function dx(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new zd(r),t.set(n,[a])):s>=o.length?(a=new zd(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`,mx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],gx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Hd=new Jt,po=new F,ph=new F;function vx(r,t,e){let i=new Bn,n=new it,s=new it,o=new Ae,a=new Aa,l=new Ra,c={},h=e.maxTextureSize,d={[Gn]:hi,[hi]:Gn,[Ee]:Ee},u=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:fx,fragmentShader:px}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new fe;p.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vi;let m=this.type;this.render=function(M,x,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Lu&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vi);let T=r.getRenderTarget(),b=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),P=r.state;P.setBlending(wn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=m!==this.type;C&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=M.length;L<N;L++){let B=M[L],U=B.shadow;if(U===void 0){Wt("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let V=U.getFrameExtents();n.multiply(V),s.copy(U.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/V.x),n.x=s.x*V.x,U.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/V.y),n.y=s.y*V.y,U.mapSize.y=s.y));let G=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Qs){if(B.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ve(n.x,n.y,{format:Xn,type:We,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new Mn(n.x,n.y,Ci),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=en,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Be,U.map.depthTexture.magFilter=Be}else B.isPointLight?(U.map=new go(n.x),U.map.depthTexture=new Br(n.x,Wi)):(U.map=new Ve(n.x,n.y),U.map.depthTexture=new Mn(n.x,n.y,Wi)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=en,this.type===Vi?(U.map.depthTexture.compareFunction=G?Kc:Jc,U.map.depthTexture.minFilter=Qe,U.map.depthTexture.magFilter=Qe):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Be,U.map.depthTexture.magFilter=Be);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);let q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,_);let nt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:_.layers;for(let at=0;at<q;at++){let It=U.getCamera(at);if(B.isPointLight){let Z=U.camera,lt=U.matrix,Et=B.distance||Z.far;Et!==Z.far&&(Z.far=Et,Z.updateProjectionMatrix()),po.setFromMatrixPosition(B.matrixWorld),Z.position.copy(po),ph.copy(Z.position),ph.add(mx[at]),Z.up.copy(gx[at]),Z.lookAt(ph),Z.updateMatrixWorld(),lt.makeTranslation(-po.x,-po.y,-po.z),Hd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Hd,Z.coordinateSystem,Z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,at),r.clear();else{at===0&&(r.setRenderTarget(U.map),r.clear());let Z=U.getViewport(at);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),P.viewport(o)}i=U.getFrustum(at),S(x,_,It,B,nt,this.type)}U.isPointLightShadow!==!0&&this.type===Qs&&E(U,_),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(T,b,A)};function E(M,x){let _=t.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ve(n.x,n.y,{format:Xn,type:We}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(x,null,_,u,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(x,null,_,f,v,null)}function w(M,x,_,T){let b=null,A=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)b=A;else if(b=_.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=b.uuid,C=x.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let N=L[C];N===void 0&&(N=b.clone(),L[C]=N,x.addEventListener("dispose",y)),b=N}if(b.visible=x.visible,b.wireframe=x.wireframe,T===Qs?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:d[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,_.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=r.properties.get(b);P.light=_}return b}function S(M,x,_,T,b,A){if(M.visible===!1)return;if(M.layers.test(b)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===Qs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let L=t.update(M),N=M.material;if(Array.isArray(N)){let B=L.groups;for(let U=0,V=B.length;U<V;U++){let G=B[U],q=N[G.materialIndex];if(q&&q.visible){let nt=w(M,q,T,A);M.onBeforeShadow(r,M,x,_,L,nt,G),r.renderBufferDirect(_,null,L,nt,M,G),M.onAfterShadow(r,M,x,_,L,nt,G)}}}else if(N.visible){let B=w(M,N,T,A);M.onBeforeShadow(r,M,x,_,L,B,null),r.renderBufferDirect(_,null,L,B,M,null),M.onAfterShadow(r,M,x,_,L,B,null)}}let C=M.children;for(let L=0,N=C.length;L<N;L++)S(C[L],x,_,T,b,A)}function y(M){M.target.removeEventListener("dispose",y);for(let _ in c){let T=c[_],b=M.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}function xx(r,t){function e(){let z=!1,K=new Ae,rt=null,ct=new Ae(0,0,0,0);return{setMask:function(St){rt!==St&&!z&&(r.colorMask(St,St,St,St),rt=St)},setLocked:function(St){z=St},setClear:function(St,bt,$t,ot,se){se===!0&&(St*=ot,bt*=ot,$t*=ot),K.set(St,bt,$t,ot),ct.equals(K)===!1&&(r.clearColor(St,bt,$t,ot),ct.copy(K))},reset:function(){z=!1,rt=null,ct.set(-1,0,0,0)}}}function i(){let z=!1,K=!1,rt=null,ct=null,St=null;return{setReversed:function(bt){if(K!==bt){let $t=t.get("EXT_clip_control");bt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),K=bt;let ot=St;St=null,this.setClear(ot)}},getReversed:function(){return K},setTest:function(bt){bt?ut(r.DEPTH_TEST):Ft(r.DEPTH_TEST)},setMask:function(bt){rt!==bt&&!z&&(r.depthMask(bt),rt=bt)},setFunc:function(bt){if(K&&(bt=hd[bt]),ct!==bt){switch(bt){case ra:r.depthFunc(r.NEVER);break;case oa:r.depthFunc(r.ALWAYS);break;case aa:r.depthFunc(r.LESS);break;case Ds:r.depthFunc(r.LEQUAL);break;case la:r.depthFunc(r.EQUAL);break;case ca:r.depthFunc(r.GEQUAL);break;case Ns:r.depthFunc(r.GREATER);break;case ha:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ct=bt}},setLocked:function(bt){z=bt},setClear:function(bt){St!==bt&&(St=bt,K&&(bt=1-bt),r.clearDepth(bt))},reset:function(){z=!1,rt=null,ct=null,St=null,K=!1}}}function n(){let z=!1,K=null,rt=null,ct=null,St=null,bt=null,$t=null,ot=null,se=null;return{setTest:function(zt){z||(zt?ut(r.STENCIL_TEST):Ft(r.STENCIL_TEST))},setMask:function(zt){K!==zt&&!z&&(r.stencilMask(zt),K=zt)},setFunc:function(zt,wt,oe){(rt!==zt||ct!==wt||St!==oe)&&(r.stencilFunc(zt,wt,oe),rt=zt,ct=wt,St=oe)},setOp:function(zt,wt,oe){(bt!==zt||$t!==wt||ot!==oe)&&(r.stencilOp(zt,wt,oe),bt=zt,$t=wt,ot=oe)},setLocked:function(zt){z=zt},setClear:function(zt){se!==zt&&(r.clearStencil(zt),se=zt)},reset:function(){z=!1,K=null,rt=null,ct=null,St=null,bt=null,$t=null,ot=null,se=null}}}let s=new e,o=new i,a=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,g=!1,m=null,E=null,w=null,S=null,y=null,M=null,x=null,_=new J(0,0,0),T=0,b=!1,A=null,P=null,C=null,L=null,N=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=V>=2);let q=null,nt={},at=r.getParameter(r.SCISSOR_BOX),It=r.getParameter(r.VIEWPORT),Z=new Ae().fromArray(at),lt=new Ae().fromArray(It);function Et(z,K,rt,ct){let St=new Uint8Array(4),bt=r.createTexture();r.bindTexture(z,bt),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $t=0;$t<rt;$t++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(K,0,r.RGBA,1,1,ct,0,r.RGBA,r.UNSIGNED_BYTE,St):r.texImage2D(K+$t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,St);return bt}let Bt={};Bt[r.TEXTURE_2D]=Et(r.TEXTURE_2D,r.TEXTURE_2D,1),Bt[r.TEXTURE_CUBE_MAP]=Et(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[r.TEXTURE_2D_ARRAY]=Et(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Bt[r.TEXTURE_3D]=Et(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(r.DEPTH_TEST),o.setFunc(Ds),Mt(!1),ee(Ic),ut(r.CULL_FACE),ht(wn);function ut(z){h[z]!==!0&&(r.enable(z),h[z]=!0)}function Ft(z){h[z]!==!1&&(r.disable(z),h[z]=!1)}function Se(z,K){return z===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===K&&u[r.READ_FRAMEBUFFER]===K?!1:(r.bindFramebuffer(r.FRAMEBUFFER,K),u[r.DRAW_FRAMEBUFFER]=K,u[r.READ_FRAMEBUFFER]=K,!0):u[z]===K?!1:(r.bindFramebuffer(z,K),u[z]=K,!0)}function Gt(z){return z===r.FRAMEBUFFER&&(z=r.DRAW_FRAMEBUFFER),u[z]||null}function ne(z,K){let rt=p,ct=!1;if(z){rt=f.get(K),rt===void 0&&(rt=[],f.set(K,rt));let St=z.textures;if(rt.length!==St.length||rt[0]!==r.COLOR_ATTACHMENT0){for(let bt=0,$t=St.length;bt<$t;bt++)rt[bt]=r.COLOR_ATTACHMENT0+bt;rt.length=St.length,ct=!0}}else rt[0]!==r.BACK&&(rt[0]=r.BACK,ct=!0);ct&&r.drawBuffers(rt)}function me(z){return v!==z?(r.useProgram(z),v=z,!0):!1}let et={[cs]:r.FUNC_ADD,[Du]:r.FUNC_SUBTRACT,[Nu]:r.FUNC_REVERSE_SUBTRACT};et[Fu]=r.MIN,et[Uu]=r.MAX;let mt={[Bu]:r.ZERO,[Ga]:r.ONE,[Ou]:r.SRC_COLOR,[Nc]:r.SRC_ALPHA,[Wu]:r.SRC_ALPHA_SATURATE,[Gu]:r.DST_COLOR,[Hu]:r.DST_ALPHA,[zu]:r.ONE_MINUS_SRC_COLOR,[io]:r.ONE_MINUS_SRC_ALPHA,[Vu]:r.ONE_MINUS_DST_COLOR,[ku]:r.ONE_MINUS_DST_ALPHA,[Xu]:r.CONSTANT_COLOR,[qu]:r.ONE_MINUS_CONSTANT_COLOR,[Yu]:r.CONSTANT_ALPHA,[Zu]:r.ONE_MINUS_CONSTANT_ALPHA};function ht(z,K,rt,ct,St,bt,$t,ot,se,zt){if(z===wn){g===!0&&(Ft(r.BLEND),g=!1);return}if(g===!1&&(ut(r.BLEND),g=!0),z!==ka){if(z!==m||zt!==b){if((E!==cs||y!==cs)&&(r.blendEquation(r.FUNC_ADD),E=cs,y=cs),zt)switch(z){case Vn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case eo:r.blendFunc(r.ONE,r.ONE);break;case Lc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Dc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Zt("WebGLState: Invalid blending: ",z);break}else switch(z){case Vn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case eo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Lc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",z);break}w=null,S=null,M=null,x=null,_.set(0,0,0),T=0,m=z,b=zt}return}St=St||K,bt=bt||rt,$t=$t||ct,(K!==E||St!==y)&&(r.blendEquationSeparate(et[K],et[St]),E=K,y=St),(rt!==w||ct!==S||bt!==M||$t!==x)&&(r.blendFuncSeparate(mt[rt],mt[ct],mt[bt],mt[$t]),w=rt,S=ct,M=bt,x=$t),(ot.equals(_)===!1||se!==T)&&(r.blendColor(ot.r,ot.g,ot.b,se),_.copy(ot),T=se),m=z,b=!1}function Ct(z,K){z.side===Ee?Ft(r.CULL_FACE):ut(r.CULL_FACE);let rt=z.side===hi;K&&(rt=!rt),Mt(rt),z.blending===Vn&&z.transparent===!1?ht(wn):ht(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let ct=z.stencilWrite;a.setTest(ct),ct&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),he(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ut(r.SAMPLE_ALPHA_TO_COVERAGE):Ft(r.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(z){A!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),A=z)}function ee(z){z!==Pu?(ut(r.CULL_FACE),z!==P&&(z===Ic?r.cullFace(r.BACK):z===Iu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ft(r.CULL_FACE),P=z}function Ht(z){z!==C&&(U&&r.lineWidth(z),C=z)}function he(z,K,rt){z?(ut(r.POLYGON_OFFSET_FILL),(L!==K||N!==rt)&&(L=K,N=rt,o.getReversed()&&(K=-K,rt=-rt),r.polygonOffset(K,rt))):Ft(r.POLYGON_OFFSET_FILL)}function ge(z){z?ut(r.SCISSOR_TEST):Ft(r.SCISSOR_TEST)}function be(z){z===void 0&&(z=r.TEXTURE0+B-1),q!==z&&(r.activeTexture(z),q=z)}function k(z,K,rt){rt===void 0&&(q===null?rt=r.TEXTURE0+B-1:rt=q);let ct=nt[rt];ct===void 0&&(ct={type:void 0,texture:void 0},nt[rt]=ct),(ct.type!==z||ct.texture!==K)&&(q!==rt&&(r.activeTexture(rt),q=rt),r.bindTexture(z,K||Bt[z]),ct.type=z,ct.texture=K)}function qe(){let z=nt[q];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ue(){try{r.compressedTexImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function Re(){try{r.compressedTexImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function dt(){try{r.texSubImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function ze(){try{r.texSubImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function qt(){try{r.compressedTexSubImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function jt(){try{r.compressedTexSubImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function D(){try{r.texStorage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function R(){try{r.texStorage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function W(){try{r.texImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function st(){try{r.texImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function tt(z){return d[z]!==void 0?d[z]:r.getParameter(z)}function ft(z,K){d[z]!==K&&(r.pixelStorei(z,K),d[z]=K)}function xt(z){Z.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),Z.copy(z))}function Q(z){lt.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),lt.copy(z))}function j(z,K){let rt=c.get(K);rt===void 0&&(rt=new WeakMap,c.set(K,rt));let ct=rt.get(z);ct===void 0&&(ct=r.getUniformBlockIndex(K,z.name),r.uniformBlockBinding(K,ct,ct),rt.set(z,ct))}function gt(z,K,rt){let St=c.get(K).get(z);l[St]!==rt&&(r.bindBufferBase(r.UNIFORM_BUFFER,St,rt),l[St]=rt)}function Lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,nt={},u={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,E=null,w=null,S=null,y=null,M=null,x=null,_=new J(0,0,0),T=0,b=!1,A=null,P=null,C=null,L=null,N=null,Z.set(0,0,r.canvas.width,r.canvas.height),lt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ut,disable:Ft,bindFramebuffer:Se,getBoundFramebuffer:Gt,drawBuffers:ne,useProgram:me,setBlending:ht,setMaterial:Ct,setFlipSided:Mt,setCullFace:ee,setLineWidth:Ht,setPolygonOffset:he,setScissorTest:ge,activeTexture:be,bindTexture:k,unbindTexture:qe,compressedTexImage2D:ue,compressedTexImage3D:Re,texImage2D:W,texImage3D:st,pixelStorei:ft,getParameter:tt,updateUBOMapping:j,uniformBlockBinding:gt,texStorage2D:D,texStorage3D:R,texSubImage2D:dt,texSubImage3D:ze,compressedTexSubImage2D:qt,compressedTexSubImage3D:jt,scissor:xt,viewport:Q,reset:Lt}}function _x(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,R){return g?new OffscreenCanvas(D,R):Us("canvas")}function E(D,R,W){let st=1,tt=jt(D);if((tt.width>W||tt.height>W)&&(st=W/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ft=Math.floor(st*tt.width),xt=Math.floor(st*tt.height);u===void 0&&(u=m(ft,xt));let Q=R?m(ft,xt):u;return Q.width=ft,Q.height=xt,Q.getContext("2d").drawImage(D,0,0,ft,xt),Wt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ft+"x"+xt+")."),Q}else return"data"in D&&Wt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function w(D){return D.type===Ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function S(D){r.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(D,R,W,st,tt,ft=!1){if(D!==null){if(r[D]!==void 0)return r[D];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xt;st&&(xt=t.get("EXT_texture_norm16"),xt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=R;if(R===r.RED&&(W===r.FLOAT&&(Q=r.R32F),W===r.HALF_FLOAT&&(Q=r.R16F),W===r.UNSIGNED_BYTE&&(Q=r.R8),W===r.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),W===r.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),R===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.R8UI),W===r.UNSIGNED_SHORT&&(Q=r.R16UI),W===r.UNSIGNED_INT&&(Q=r.R32UI),W===r.BYTE&&(Q=r.R8I),W===r.SHORT&&(Q=r.R16I),W===r.INT&&(Q=r.R32I)),R===r.RG&&(W===r.FLOAT&&(Q=r.RG32F),W===r.HALF_FLOAT&&(Q=r.RG16F),W===r.UNSIGNED_BYTE&&(Q=r.RG8),W===r.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),W===r.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),R===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.RG8UI),W===r.UNSIGNED_SHORT&&(Q=r.RG16UI),W===r.UNSIGNED_INT&&(Q=r.RG32UI),W===r.BYTE&&(Q=r.RG8I),W===r.SHORT&&(Q=r.RG16I),W===r.INT&&(Q=r.RG32I)),R===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),W===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),W===r.UNSIGNED_INT&&(Q=r.RGB32UI),W===r.BYTE&&(Q=r.RGB8I),W===r.SHORT&&(Q=r.RGB16I),W===r.INT&&(Q=r.RGB32I)),R===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),W===r.UNSIGNED_INT&&(Q=r.RGBA32UI),W===r.BYTE&&(Q=r.RGBA8I),W===r.SHORT&&(Q=r.RGBA16I),W===r.INT&&(Q=r.RGBA32I)),R===r.RGB&&(W===r.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),W===r.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),W===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(Q=r.R11F_G11F_B10F)),R===r.RGBA){let j=ft?Ar:xe.getTransfer(tt);W===r.FLOAT&&(Q=r.RGBA32F),W===r.HALF_FLOAT&&(Q=r.RGBA16F),W===r.UNSIGNED_BYTE&&(Q=j===Te?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),W===r.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),W===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(D,R){let W;return D?R===null||R===Wi||R===hs?W=r.DEPTH24_STENCIL8:R===Ci?W=r.DEPTH32F_STENCIL8:R===js&&(W=r.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Wi||R===hs?W=r.DEPTH_COMPONENT24:R===Ci?W=r.DEPTH_COMPONENT32F:R===js&&(W=r.DEPTH_COMPONENT16),W}function _(D,R){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==Be&&D.minFilter!==Qe?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function T(D){let R=new WeakRef(D);i.get(D).__ref=R,p.add(R),v.register(D,R,R)}function b(D){let R=i.get(D).__ref;R!==void 0&&(p.delete(R),v.unregister(R))}function A(D){C(D.target)}function P(D){L(D.target)}function C(D){D.removeEventListener("dispose",A),b(D),B(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function L(D){D.removeEventListener("dispose",P),b(D),V(D)}function N(){for(let D of p){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):C(R))}p.clear(),d.clear()}function B(D){let R=i.get(D);if(R.__webglInit===void 0)return;let W=D.source,st=f.get(W);if(st){let tt=st[R.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&U(D),Object.keys(st).length===0&&f.delete(W)}i.remove(D)}function U(D){let R=i.get(D);r.deleteTexture(R.__webglTexture);let W=D.source,st=f.get(W);delete st[R.__cacheKey],o.memory.textures--}function V(D){let R=i.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let W=D.depthTexture;if(W&&W.renderTarget===D&&C(W),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let ft=0;ft<R.__webglFramebuffer[tt].length;ft++)r.deleteFramebuffer(R.__webglFramebuffer[tt][ft]);else r.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)r.deleteFramebuffer(R.__webglFramebuffer[tt]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let st=D.textures;for(let tt=0,ft=st.length;tt<ft;tt++){let xt=i.get(st[tt]);xt.__webglTexture&&(r.deleteTexture(xt.__webglTexture),o.memory.textures--),i.remove(st[tt])}i.remove(D)}let G=0;function q(){G=0}function nt(){return G}function at(D){G=D}function It(){let D=G;return D>=n.maxTextures&&Wt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,D}function Z(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function lt(D,R){let W=i.get(D);if(D.isVideoTexture&&ze(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let st=D.image;if(st===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(W,D,R);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+R)}function Et(D,R){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){ht(W,D,R);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+R)}function Bt(D,R){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){ht(W,D,R);return}e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+R)}function ut(D,R){let W=i.get(D);if(D.version>0&&W.__version!==D.version){Ct(W,D,R);return}e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+R)}let Ft={[Un]:r.REPEAT,[ji]:r.CLAMP_TO_EDGE,[ua]:r.MIRRORED_REPEAT},Se={[Be]:r.NEAREST,[Wa]:r.NEAREST_MIPMAP_NEAREST,[Vc]:r.NEAREST_MIPMAP_LINEAR,[Qe]:r.LINEAR,[Ku]:r.LINEAR_MIPMAP_NEAREST,[Tn]:r.LINEAR_MIPMAP_LINEAR},Gt={[ed]:r.NEVER,[Qc]:r.ALWAYS,[id]:r.LESS,[Jc]:r.LEQUAL,[nd]:r.EQUAL,[Kc]:r.GEQUAL,[sd]:r.GREATER,[rd]:r.NOTEQUAL};function ne(D,R){let W=R.magFilter,st=R.minFilter;if(R.type===Ci&&R.format!==en&&R.format!==an&&t.has("OES_texture_float_linear")===!1&&((W!==Be||st!==Be&&st!==Wa)&&tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Be,st=st!==Be&&st!==Qe&&R.mipmaps.length>0?Wa:Be),r.texParameteri(D,r.TEXTURE_WRAP_S,Ft[R.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,Ft[R.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,Ft[R.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,Se[W]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,Se[st]),R.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,Gt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Be||R.minFilter!==Vc&&R.minFilter!==Tn||R.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(D,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,n.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function me(D,R){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",A),T(R));let st=R.source,tt=f.get(st);tt===void 0&&(tt={},f.set(st,tt));let ft=Z(R);if(ft!==D.__cacheKey){tt[ft]===void 0&&(tt[ft]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),tt[ft].usedTimes++;let xt=tt[D.__cacheKey];xt!==void 0&&(tt[D.__cacheKey].usedTimes--,xt.usedTimes===0&&U(R)),D.__cacheKey=ft,D.__webglTexture=tt[ft].texture}return W}function et(D,R,W){return Math.floor(Math.floor(D/W)/R)}function mt(D,R,W,st){let ft=D.updateRanges;if(ft.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,W,st,R.data);else{ft.sort((Lt,z)=>Lt.start-z.start);let xt=0;for(let Lt=1;Lt<ft.length;Lt++){let z=ft[xt],K=ft[Lt],rt=z.start+z.count,ct=et(K.start,R.width,4),St=et(z.start,R.width,4);K.start<=rt+1&&ct===St&&et(K.start+K.count-1,R.width,4)===ct?z.count=Math.max(z.count,K.start+K.count-z.start):(++xt,ft[xt]=K)}ft.length=xt+1;let Q=e.getParameter(r.UNPACK_ROW_LENGTH),j=e.getParameter(r.UNPACK_SKIP_PIXELS),gt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,R.width);for(let Lt=0,z=ft.length;Lt<z;Lt++){let K=ft[Lt],rt=Math.floor(K.start/4),ct=Math.ceil(K.count/4),St=rt%R.width,bt=Math.floor(rt/R.width),$t=ct,ot=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,St),e.pixelStorei(r.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(r.TEXTURE_2D,0,St,bt,$t,ot,W,st,R.data)}D.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Q),e.pixelStorei(r.UNPACK_SKIP_PIXELS,j),e.pixelStorei(r.UNPACK_SKIP_ROWS,gt)}}function ht(D,R,W){let st=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(st=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(st=r.TEXTURE_3D);let tt=me(D,R),ft=R.source;e.bindTexture(st,D.__webglTexture,r.TEXTURE0+W);let xt=i.get(ft);if(ft.version!==xt.__version||tt===!0){if(e.activeTexture(r.TEXTURE0+W),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ot=xe.getPrimaries(xe.workingColorSpace),se=R.colorSpace===Xi?null:xe.getPrimaries(R.colorSpace),zt=R.colorSpace===Xi||ot===se?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment);let j=E(R.image,!1,n.maxTextureSize);j=qt(R,j);let gt=s.convert(R.format,R.colorSpace),Lt=s.convert(R.type),z=M(R.internalFormat,gt,Lt,R.normalized,R.colorSpace,R.isVideoTexture);ne(st,R);let K,rt=R.mipmaps,ct=R.isVideoTexture!==!0,St=xt.__version===void 0||tt===!0,bt=ft.dataReady,$t=_(R,j);if(R.isDepthTexture)z=x(R.format===an,R.type),St&&(ct?e.texStorage2D(r.TEXTURE_2D,1,z,j.width,j.height):e.texImage2D(r.TEXTURE_2D,0,z,j.width,j.height,0,gt,Lt,null));else if(R.isDataTexture)if(rt.length>0){ct&&St&&e.texStorage2D(r.TEXTURE_2D,$t,z,rt[0].width,rt[0].height);for(let ot=0,se=rt.length;ot<se;ot++)K=rt[ot],ct?bt&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,K.width,K.height,gt,Lt,K.data):e.texImage2D(r.TEXTURE_2D,ot,z,K.width,K.height,0,gt,Lt,K.data);R.generateMipmaps=!1}else ct?(St&&e.texStorage2D(r.TEXTURE_2D,$t,z,j.width,j.height),bt&&mt(R,j,gt,Lt)):e.texImage2D(r.TEXTURE_2D,0,z,j.width,j.height,0,gt,Lt,j.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ct&&St&&e.texStorage3D(r.TEXTURE_2D_ARRAY,$t,z,rt[0].width,rt[0].height,j.depth);for(let ot=0,se=rt.length;ot<se;ot++)if(K=rt[ot],R.format!==yi)if(gt!==null)if(ct){if(bt)if(R.layerUpdates.size>0){let zt=ah(K.width,K.height,R.format,R.type);for(let wt of R.layerUpdates){let oe=K.data.subarray(wt*zt/K.data.BYTES_PER_ELEMENT,(wt+1)*zt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,wt,K.width,K.height,1,gt,oe)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,j.depth,gt,K.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ot,z,K.width,K.height,j.depth,0,K.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?bt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,j.depth,gt,Lt,K.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ot,z,K.width,K.height,j.depth,0,gt,Lt,K.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{ct&&St&&e.texStorage2D(r.TEXTURE_2D,$t,z,rt[0].width,rt[0].height);for(let ot=0,se=rt.length;ot<se;ot++)K=rt[ot],R.format!==yi?gt!==null?ct?bt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ot,0,0,K.width,K.height,gt,K.data):e.compressedTexImage2D(r.TEXTURE_2D,ot,z,K.width,K.height,0,K.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?bt&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,K.width,K.height,gt,Lt,K.data):e.texImage2D(r.TEXTURE_2D,ot,z,K.width,K.height,0,gt,Lt,K.data)}else if(R.isDataArrayTexture)if(ct){if(St&&e.texStorage3D(r.TEXTURE_2D_ARRAY,$t,z,j.width,j.height,j.depth),bt)if(R.layerUpdates.size>0){let ot=ah(j.width,j.height,R.format,R.type);for(let se of R.layerUpdates){let zt=j.data.subarray(se*ot/j.data.BYTES_PER_ELEMENT,(se+1)*ot/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,se,j.width,j.height,1,gt,Lt,zt)}R.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,gt,Lt,j.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,z,j.width,j.height,j.depth,0,gt,Lt,j.data);else if(R.isData3DTexture)ct?(St&&e.texStorage3D(r.TEXTURE_3D,$t,z,j.width,j.height,j.depth),bt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,gt,Lt,j.data)):e.texImage3D(r.TEXTURE_3D,0,z,j.width,j.height,j.depth,0,gt,Lt,j.data);else if(R.isFramebufferTexture){if(St)if(ct)e.texStorage2D(r.TEXTURE_2D,$t,z,j.width,j.height);else{let ot=j.width,se=j.height;for(let zt=0;zt<$t;zt++)e.texImage2D(r.TEXTURE_2D,zt,z,ot,se,0,gt,Lt,null),ot>>=1,se>>=1}}else if(R.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ot=r.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ot){ot.appendChild(j),d.add(R),ot.onpaint=oe=>{let Ye=oe.changedElements;for(let Ni of d)Ye.includes(Ni.image)&&(Ni.needsUpdate=!0)},ot.requestPaint();return}let se;try{se=ot.getElementImageDefaultSize(j)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;ot.requestPaint();return}let zt=Math.ceil(se.width),wt=Math.ceil(se.height);if(zt===0||wt===0)return;(St||D.__width!==zt||D.__height!==wt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,zt,wt,0,r.RGBA,r.UNSIGNED_BYTE,null),D.__width=zt,D.__height=wt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,j,{width:zt,height:wt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ct&&St){let ot=jt(rt[0]);e.texStorage2D(r.TEXTURE_2D,$t,z,ot.width,ot.height)}for(let ot=0,se=rt.length;ot<se;ot++)K=rt[ot],ct?bt&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,gt,Lt,K):e.texImage2D(r.TEXTURE_2D,ot,z,gt,Lt,K);R.generateMipmaps=!1}else if(ct){if(St){let ot=jt(j);e.texStorage2D(r.TEXTURE_2D,$t,z,ot.width,ot.height)}bt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,gt,Lt,j)}else e.texImage2D(r.TEXTURE_2D,0,z,gt,Lt,j);w(R)&&R.mipmapsAutoUpdate===!0&&S(st),xt.__version=ft.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Ct(D,R,W){if(R.image.length!==6)return;let st=me(D,R),tt=R.source;e.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+W);let ft=i.get(tt);if(tt.version!==ft.__version||st===!0){e.activeTexture(r.TEXTURE0+W);let xt=xe.getPrimaries(xe.workingColorSpace),Q=R.colorSpace===Xi?null:xe.getPrimaries(R.colorSpace),j=R.colorSpace===Xi||xt===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let gt=R.isCompressedTexture||R.image[0].isCompressedTexture,Lt=R.image[0]&&R.image[0].isDataTexture,z=[];for(let wt=0;wt<6;wt++)!gt&&!Lt?z[wt]=E(R.image[wt],!0,n.maxCubemapSize):z[wt]=Lt?R.image[wt].image:R.image[wt],z[wt]=qt(R,z[wt]);let K=z[0],rt=s.convert(R.format,R.colorSpace),ct=s.convert(R.type),St=M(R.internalFormat,rt,ct,R.normalized,R.colorSpace),bt=R.isVideoTexture!==!0,$t=ft.__version===void 0||st===!0,ot=tt.dataReady,se=_(R,K);ne(r.TEXTURE_CUBE_MAP,R);let zt;if(R.isDepthTexture){if(St=x(R.format===an,R.type),$t)if(bt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,St,K.width,K.height);else for(let wt=0;wt<6;wt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,K.width,K.height,0,rt,ct,null)}else if(gt){bt&&$t&&e.texStorage2D(r.TEXTURE_CUBE_MAP,se,St,K.width,K.height);for(let wt=0;wt<6;wt++){zt=z[wt].mipmaps;for(let oe=0;oe<zt.length;oe++){let Ye=zt[oe];R.format!==yi?rt!==null?bt?ot&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe,0,0,Ye.width,Ye.height,rt,Ye.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe,St,Ye.width,Ye.height,0,Ye.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe,0,0,Ye.width,Ye.height,rt,ct,Ye.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe,St,Ye.width,Ye.height,0,rt,ct,Ye.data)}}}else{if(zt=R.mipmaps,bt&&$t){zt.length>0&&se++;let wt=jt(z[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,se,St,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Lt){bt?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,z[wt].width,z[wt].height,rt,ct,z[wt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,z[wt].width,z[wt].height,0,rt,ct,z[wt].data);for(let oe=0;oe<zt.length;oe++){let Ni=zt[oe].image[wt].image;bt?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe+1,0,0,Ni.width,Ni.height,rt,ct,Ni.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe+1,St,Ni.width,Ni.height,0,rt,ct,Ni.data)}}else{bt?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,rt,ct,z[wt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,rt,ct,z[wt]);for(let oe=0;oe<zt.length;oe++){let Ye=zt[oe];bt?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe+1,0,0,rt,ct,Ye.image[wt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe+1,St,rt,ct,Ye.image[wt])}}}w(R)&&R.mipmapsAutoUpdate===!0&&S(r.TEXTURE_CUBE_MAP),ft.__version=tt.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Mt(D,R,W,st,tt,ft){let xt=s.convert(W.format,W.colorSpace),Q=s.convert(W.type),j=M(W.internalFormat,xt,Q,W.normalized,W.colorSpace),gt=i.get(R),Lt=i.get(W);if(Lt.__renderTarget=R,!gt.__hasExternalTextures){let z=Math.max(1,R.width>>ft),K=Math.max(1,R.height>>ft);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,ft,j,z,K,R.depth,0,xt,Q,null):e.texImage2D(tt,ft,j,z,K,0,xt,Q,null)}e.bindFramebuffer(r.FRAMEBUFFER,D),dt(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,tt,Lt.__webglTexture,0,Re(R)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,st,tt,Lt.__webglTexture,ft),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ee(D,R,W){if(r.bindRenderbuffer(r.RENDERBUFFER,D),R.depthBuffer){let st=R.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ft=x(R.stencilBuffer,tt),xt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;dt(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Re(R),ft,R.width,R.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Re(R),ft,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,ft,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xt,r.RENDERBUFFER,D)}else{let st=R.textures;for(let tt=0;tt<st.length;tt++){let ft=st[tt],xt=s.convert(ft.format,ft.colorSpace),Q=s.convert(ft.type),j=M(ft.internalFormat,xt,Q,ft.normalized,ft.colorSpace);dt(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Re(R),j,R.width,R.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,Re(R),j,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,j,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ht(D,R,W){let st=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(R.depthTexture);tt.__renderTarget=R;let ft=st?R.depthTexture.image[0]:R.depthTexture.image;(!tt.__webglTexture||ft.width!==R.width||ft.height!==R.height)&&(ft.width=R.width,ft.height=R.height,R.depthTexture.needsUpdate=!0),st?ut(R.depthTexture,0):lt(R.depthTexture,0);let xt=tt.__webglTexture,Q=Re(R),j=st?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,gt=R.depthTexture.format===an?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(R.depthTexture.format===en)dt(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,gt,j,xt,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,gt,j,xt,0);else if(R.depthTexture.format===an)dt(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,gt,j,xt,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,gt,j,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(D){let R=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let st=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),st){let tt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),R.__depthDisposeCallback=tt}R.__boundDepthTexture=st}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)Ht(R.__webglFramebuffer[st],D,st);else D.texture.mipmaps.length>0?Ht(R.__webglFramebuffer[0],D,0):Ht(R.__webglFramebuffer,D,0);else if(W){R.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[st]),R.__webglDepthbuffer[st]===void 0)R.__webglDepthbuffer[st]=r.createRenderbuffer(),ee(R.__webglDepthbuffer[st],D,!1);else{let tt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=R.__webglDepthbuffer[st];r.bindRenderbuffer(r.RENDERBUFFER,ft),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,ft)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),ee(R.__webglDepthbuffer,D,!1);else{let tt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ft),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,ft)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ge(D,R,W){let st=i.get(D);R!==void 0&&Mt(st.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&he(D)}function be(D){let R=D.texture,W=i.get(D),st=i.get(R);D.addEventListener("dispose",P),T(D);let tt=D.textures,ft=D.isWebGLCubeRenderTarget===!0,xt=tt.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=r.createTexture()),st.__version=R.version,o.memory.textures++),ft){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(R.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let j=0;j<R.mipmaps.length;j++)W.__webglFramebuffer[Q][j]=r.createFramebuffer()}else W.__webglFramebuffer[Q]=r.createFramebuffer()}else{if(R.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<R.mipmaps.length;Q++)W.__webglFramebuffer[Q]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(xt)for(let Q=0,j=tt.length;Q<j;Q++){let gt=i.get(tt[Q]);gt.__webglTexture===void 0&&(gt.__webglTexture=r.createTexture(),o.memory.textures++)}if(D.samples>0&&dt(D)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<tt.length;Q++){let j=tt[Q];W.__webglColorRenderbuffer[Q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let gt=s.convert(j.format,j.colorSpace),Lt=s.convert(j.type),z=M(j.internalFormat,gt,Lt,j.normalized,j.colorSpace,D.isXRRenderTarget===!0),K=Re(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,z,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),ee(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ft){e.bindTexture(r.TEXTURE_CUBE_MAP,st.__webglTexture),ne(r.TEXTURE_CUBE_MAP,R);for(let Q=0;Q<6;Q++)if(R.mipmaps.length>0)for(let j=0;j<R.mipmaps.length;j++)Mt(W.__webglFramebuffer[Q][j],D,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else Mt(W.__webglFramebuffer[Q],D,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(R)?S(r.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Q=0,j=tt.length;Q<j;Q++){let gt=tt[Q],Lt=i.get(gt),z=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(z,Lt.__webglTexture),ne(z,gt),Mt(W.__webglFramebuffer,D,gt,r.COLOR_ATTACHMENT0+Q,z,0),w(gt)&&S(z)}e.unbindTexture()}else{let Q=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),ne(Q,R),R.mipmaps.length>0)for(let j=0;j<R.mipmaps.length;j++)Mt(W.__webglFramebuffer[j],D,R,r.COLOR_ATTACHMENT0,Q,j);else Mt(W.__webglFramebuffer,D,R,r.COLOR_ATTACHMENT0,Q,0);w(R)?S(Q):R.mipmaps.length>0&&r.texParameteri(Q,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&he(D)}function k(D){let R=D.textures;for(let W=0,st=R.length;W<st;W++){let tt=R[W];if(w(tt)&&tt.mipmapsAutoUpdate===!0){let ft=y(D),xt=i.get(tt).__webglTexture;e.bindTexture(ft,xt),S(ft),e.unbindTexture()}}}let qe=[];function ue(D){if(D.samples>0){if(dt(D)===!1){let R=D.textures,W=D.width,st=D.height,tt=r.COLOR_BUFFER_BIT,ft=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xt=i.get(D),Q=R.length>1;if(Q)for(let gt=0;gt<R.length;gt++)e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<R.length;gt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),Q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Lt=i.get(R[gt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Lt,0)}r.blitFramebuffer(0,0,W,st,0,0,W,st,tt,r.NEAREST),l===!0&&(qe.length=0,qe.push(r.COLOR_ATTACHMENT0+gt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&qe.push(ft),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Q)for(let gt=0;gt<R.length;gt++){e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Lt=i.get(R[gt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,Lt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let R=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function Re(D){return Math.min(n.maxSamples,D.samples)}function dt(D){let R=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ze(D){let R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function qt(D,R){let W=D.colorSpace,st=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Tr&&W!==Xi&&(xe.getTransfer(W)===Te?(st!==yi||tt!==bi)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",W)),R}function jt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=q,this.getTextureUnits=nt,this.setTextureUnits=at,this.setTexture2D=lt,this.setTexture2DArray=Et,this.setTexture3D=Bt,this.setTextureCube=ut,this.rebindTextures=ge,this.setupRenderTarget=be,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=dt,this.dispose=N}function yx(r,t){function e(i,n=Xi){let s,o=xe.getTransfer(n);if(i===bi)return r.UNSIGNED_BYTE;if(i===qa)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ya)return r.UNSIGNED_SHORT_5_5_5_1;if(i===qc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Yc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wc)return r.BYTE;if(i===Xc)return r.SHORT;if(i===js)return r.UNSIGNED_SHORT;if(i===Xa)return r.INT;if(i===Wi)return r.UNSIGNED_INT;if(i===Ci)return r.FLOAT;if(i===We)return r.HALF_FLOAT;if(i===Zc)return r.ALPHA;if(i===$c)return r.RGB;if(i===yi)return r.RGBA;if(i===en)return r.DEPTH_COMPONENT;if(i===an)return r.DEPTH_STENCIL;if(i===Za)return r.RED;if(i===$a)return r.RED_INTEGER;if(i===Xn)return r.RG;if(i===Ja)return r.RG_INTEGER;if(i===Ka)return r.RGBA_INTEGER;if(i===ro||i===oo||i===ao||i===lo)if(o===Te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ro)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ro)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ao)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===ja||i===tl||i===el)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===il||i===nl||i===sl||i===rl||i===ol||i===co||i===al)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===il||i===nl)return o===Te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===sl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===rl)return s.COMPRESSED_R11_EAC;if(i===ol)return s.COMPRESSED_SIGNED_R11_EAC;if(i===co)return s.COMPRESSED_RG11_EAC;if(i===al)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===vl||i===xl||i===_l||i===yl||i===Ml)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ll)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_l)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return o===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===bl||i===wl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Sl)return o===Te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===El||i===Tl||i===ho||i===Al)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===El)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ho)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sx=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pe({vertexShader:Mx,fragmentShader:Sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Ne(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends nn{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Sh,m={},E=e.getContextAttributes(),w=null,S=null,y=[],M=[],x=new it,_=null,T=null,b=new si;b.viewport=new Ae;let A=new si;A.viewport=new Ae;let P=[b,A],C=new za,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=y[Z];return lt===void 0&&(lt=new Hs,y[Z]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=y[Z];return lt===void 0&&(lt=new Hs,y[Z]=lt),lt.getGripSpace()},this.getHand=function(Z){let lt=y[Z];return lt===void 0&&(lt=new Hs,y[Z]=lt),lt.getHandSpace()};function B(Z){let lt=M.indexOf(Z.inputSource);if(lt===-1)return;let Et=y[lt];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,c||o),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",V);for(let Z=0;Z<y.length;Z++){let lt=M[Z];lt!==null&&(M[Z]=null,y[Z].disconnect(lt))}L=null,N=null,g.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(w),f=null,u=null,d=null,n=null,S=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(x.width,x.height,!1),T!==null){let Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",U),n.addEventListener("inputsourceschange",V),E.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Bt=null,ut=null;E.depth&&(ut=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=E.stencil?an:en,Bt=E.stencil?hs:Wi);let Ft={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ft),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Ve(u.textureWidth,u.textureHeight,{format:yi,type:bi,depthTexture:new Mn(u.textureWidth,u.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,Et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ve(f.framebufferWidth,f.framebufferHeight,{format:yi,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),It.setContext(n),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(Z){for(let lt=0;lt<Z.removed.length;lt++){let Et=Z.removed[lt],Bt=M.indexOf(Et);Bt>=0&&(M[Bt]=null,y[Bt].disconnect(Et))}for(let lt=0;lt<Z.added.length;lt++){let Et=Z.added[lt],Bt=M.indexOf(Et);if(Bt===-1){for(let Ft=0;Ft<y.length;Ft++)if(Ft>=M.length){M.push(Et),Bt=Ft;break}else if(M[Ft]===null){M[Ft]=Et,Bt=Ft;break}if(Bt===-1)break}let ut=y[Bt];ut&&ut.connect(Et)}}function G(Z,lt){lt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let lt=Z.near,Et=Z.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),C.near=A.near=b.near=lt,C.far=A.far=b.far=Et,(L!==C.near||N!==C.far)&&(n.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,N=C.far),C.layers.mask=Z.layers.mask|6,b.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let Bt=Z.parent,ut=C.cameras;G(C,Bt);for(let Ft=0;Ft<ut.length;Ft++)G(ut[Ft],Bt);C.projectionMatrix.copy(b.projectionMatrix),C.projectionMatrixInverse.copy(b.projectionMatrixInverse),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,C,Bt)};function q(Z,lt,Et){Et===null?Z.matrix.copy(lt.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Os*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(Z){return m[Z]};let nt=null;function at(Z,lt){if(h=lt.getViewerPose(c||o),p=lt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Bt=!1;Et.length!==C.cameras.length&&(C.cameras.length=0,Bt=!0);for(let Gt=0;Gt<Et.length;Gt++){let ne=Et[Gt],me=null;if(f!==null)me=f.getViewport(ne);else{let mt=d.getViewSubImage(u,ne);me=mt.viewport,Gt===0&&(t.setRenderTargetTextures(S,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(S))}let et=P[Gt];et===void 0&&(et=new si,et.layers.enable(Gt),et.viewport=new Ae,P[Gt]=et),et.matrix.fromArray(ne.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ne.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(me.x,me.y,me.width,me.height),Gt===0&&(C.matrix.copy(et.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Bt===!0&&C.cameras.push(et)}let ut=n.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Gt=d.getDepthInformation(Et[0]);Gt&&Gt.isValid&&Gt.texture&&g.init(Gt,n.renderState)}if(ut&&ut.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let Gt=0;Gt<Et.length;Gt++){let ne=Et[Gt].camera;if(ne){let me=m[ne];me||(me=new Or,m[ne]=me);let et=d.getCameraImage(ne);me.sourceTexture=et}}}}for(let Et=0;Et<y.length;Et++){let Bt=M[Et],ut=y[Et];Bt!==null&&ut!==void 0&&ut.update(Bt,lt,c||o)}nt&&nt(Z,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),p=null}let It=new kd;It.setAnimationLoop(at),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}},bx=new Jt,Kd=new te;Kd.set(-1,0,0,0,1,0,0,0,1);function wx(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,sh(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,E,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,E,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let E=t.get(m),w=E.envMap,S=E.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Kd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,E){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let E=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ex(r,t,e,i){let n={},s={};function o(E,w){let S=w.program;i.uniformBlockBinding(E,S,n[E.id])}function a(E,w){let S=n[E.id];S===void 0&&(p(E),S=l(E),n[E.id]=S,E.addEventListener("dispose",g));let y=w.program;i.updateUBOMapping(E,y);let M=t.render.frame;s[E.id]!==M&&(c(E),s[E.id]=M)}function l(E){let w=r.createBuffer(),S=E.__size,y=E.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,S,y),r.bindBuffer(r.UNIFORM_BUFFER,null),w}function c(E){let w=n[E.id],S=E.uniforms,y=E.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let M=0,x=S.length;M<x;M++){let _=S[M];if(Array.isArray(_))for(let T=0,b=_.length;T<b;T++)h(_[T],M,T,y);else h(_,M,0,y)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(E,w,S,y){if(u(E,w,S,y)===!0){let M=E.__offset,x=E.value;if(Array.isArray(x)){let _=0;for(let T=0;T<x.length;T++){let b=x[T],A=v(b,!0);d(b,E.__data,_),_+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,E.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,E.__data)}}function d(E,w,S){typeof E=="number"||typeof E=="boolean"?w[S]=E:E.isMatrix3?(w[S]=E.elements[0],w[S+1]=E.elements[1],w[S+2]=E.elements[2],w[S+3]=0,w[S+4]=E.elements[3],w[S+5]=E.elements[4],w[S+6]=E.elements[5],w[S+7]=0,w[S+8]=E.elements[6],w[S+9]=E.elements[7],w[S+10]=E.elements[8],w[S+11]=0):ArrayBuffer.isView(E)?w.set(E.subarray(0,w.length-S),S):E.toArray(w,S)}function u(E,w,S,y){let M=E.value,x=w+"_"+S;if(Array.isArray(M)){y[x]===void 0&&(y[x]=[]);let _=y[x],T=!1;for(let b=0;b<M.length;b++)f(M[b],_,b)===!0&&(T=!0);return T}return f(M,y,x)}function f(E,w,S){if(w[S]===void 0)return typeof E=="number"||typeof E=="boolean"?w[S]=E:ArrayBuffer.isView(E)?w[S]=E.slice():w[S]=E.clone(),!0;{let y=w[S];if(typeof E=="number"||typeof E=="boolean"){if(y!==E)return w[S]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(y.equals(E)===!1)return y.copy(E),!0}}return!1}function p(E){let w=E.uniforms,S=0,y=16;for(let x=0,_=w.length;x<_;x++){let T=Array.isArray(w[x])?w[x]:[w[x]];for(let b=0,A=T.length;b<A;b++){let P=T[b],C=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(w[x])||Array.isArray(P.value),N=S;for(let U=0,V=C.length;U<V;U++){let G=C[U],q=v(G,L),nt=S%y,at=nt%q.boundary,It=nt+at;S+=at,It!==0&&y-It<q.storage&&(S+=y-It),U===0&&(N=S),S+=q.storage}let B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((S-N)/Float32Array.BYTES_PER_ELEMENT),P.__offset=N}}let M=S%y;return M>0&&(S+=y-M),E.__size=S,E.__cache={},this}function v(E,w){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=16,S.storage=48):E.isMatrix4?(S.boundary=16,S.storage=64):E.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(S.boundary=16,S.storage=E.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",E),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(E){let w=E.target;w.removeEventListener("dispose",g),r.deleteBuffer(n[w.id]),delete n[w.id],delete s[w.id]}function m(){for(let E in n)r.deleteBuffer(n[E]);n={},s={}}return{bind:o,update:a,dispose:m}}var Tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ln=null;function Ax(){return ln===null&&(ln=new yn(Tx,16,16,Xn,We),ln.name="DFG_LUT",ln.minFilter=Qe,ln.magFilter=Qe,ln.wrapS=ji,ln.wrapT=ji,ln.generateMipmaps=!1,ln.needsUpdate=!0),ln}var ir=class{constructor(t={}){let{canvas:e=ad(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=bi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=f,g=new Set([Ka,Ja,$a]),m=new Set([bi,Wi,js,hs,qa,Ya]),E=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,M=null,x=[],_=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1,P=null,C=null,L=null,N=null;this._outputColorSpace=ke;let B=0,U=0,V=null,G=-1,q=null,nt=new Ae,at=new Ae,It=null,Z=new J(0),lt=0,Et=e.width,Bt=e.height,ut=1,Ft=null,Se=null,Gt=new Ae(0,0,Et,Bt),ne=new Ae(0,0,Et,Bt),me=!1,et=new Bn,mt=new ga,ht=!1,Ct=!1,Mt=new Jt,ee=new F,Ht=new Ae,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function be(){return V===null?ut:1}let k=i;function qe(I,H){return e.getContext(I,H)}let ue,Re,dt,ze,qt,jt,D,R,W,st,tt,ft,xt,Q,j,gt,Lt,z,K,rt,ct,St,bt;try{let I={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),k===null){let H="webgl2";if(k=qe(H,I),k===null)throw qe(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(I){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Zt("WebGLRenderer: "+I.message),I}function $t(){ue=new Og(k),ue.init(),ct=new yx(k,ue),Re=new Ag(k,ue,t,ct),dt=new xx(k,ue),Re.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),C=k.createFramebuffer(),L=k.createFramebuffer(),N=k.createFramebuffer(),ze=new kg(k),qt=new sx,jt=new _x(k,ue,dt,qt,Re,ct,ze),D=new Bg(b),R=new Hp(k),St=new Eg(k,R),W=new zg(k,R,ze,St),st=new Vg(k,W,R,St,ze),z=new Gg(k,Re,jt),j=new Rg(qt),tt=new nx(b,D,ue,Re,St,j),ft=new wx(b,qt),xt=new ox,Q=new dx(ue),Lt=new wg(b,D,dt,st,p,l),gt=new vx(b,st,Re),bt=new Ex(k,ze,Re,dt),K=new Tg(k,ue,ze),rt=new Hg(k,ue,ze),ze.programs=tt.programs,b.capabilities=Re,b.extensions=ue,b.properties=qt,b.renderLists=xt,b.shadowMap=gt,b.state=dt,b.info=ze}v!==bi&&(T=new Xg(v,e.width,e.height,a,n,s));let ot=new bh(b,k);this.xr=ot,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=ue.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ue.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(I){I===void 0||I===ut||(ut=I,this.setSize(Et,Bt,!1))},this.getSize=function(I){return I.set(Et,Bt)},this.setSize=function(I,H,$=!0){if(ot.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=I,Bt=H,e.width=Math.floor(I*ut),e.height=Math.floor(H*ut),$===!0&&(e.style.width=I+"px",e.style.height=H+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(Et*ut,Bt*ut).floor()},this.setDrawingBufferSize=function(I,H,$){Et=I,Bt=H,ut=$,e.width=Math.floor(I*$),e.height=Math.floor(H*$),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,I,H)},this.setEffects=function(I){if(v===bi){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let H=0;H<I.length;H++)if(I[H].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(nt)},this.getViewport=function(I){return I.copy(Gt)},this.setViewport=function(I,H,$,X){I.isVector4?Gt.set(I.x,I.y,I.z,I.w):Gt.set(I,H,$,X),dt.viewport(nt.copy(Gt).multiplyScalar(be()).round())},this.getScissor=function(I){return I.copy(ne)},this.setScissor=function(I,H,$,X){I.isVector4?ne.set(I.x,I.y,I.z,I.w):ne.set(I,H,$,X),dt.scissor(at.copy(ne).multiplyScalar(be()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(I){dt.setScissorTest(me=I)},this.setOpaqueSort=function(I){Ft=I},this.setTransparentSort=function(I){Se=I},this.getClearColor=function(I){return I.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,$=!0){let X=0;if(I){let Y=!1;if(V!==null){let _t=V.texture.format;Y=g.has(_t)}if(Y){let _t=V.texture.type,Dt=m.has(_t),yt=Lt.getClearColor(),At=Lt.getClearAlpha(),Vt=yt.r,Qt=yt.g,ve=yt.b;Dt?(E[0]=Vt,E[1]=Qt,E[2]=ve,E[3]=At,k.clearBufferuiv(k.COLOR,0,E)):(w[0]=Vt,w[1]=Qt,w[2]=ve,w[3]=At,k.clearBufferiv(k.COLOR,0,w))}else X|=k.COLOR_BUFFER_BIT}H&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),P=I},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),T!==null&&T.dispose(),Lt.dispose(),xt.dispose(),Q.dispose(),jt.dispose(),qt.dispose(),D.dispose(),st.dispose(),W.dispose(),St.dispose(),bt.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Lh),ot.removeEventListener("sessionend",Dh),Yn.stop()};function se(I){I.preventDefault(),th("WebGLRenderer: Context Lost."),A=!0}function zt(){th("WebGLRenderer: Context Restored."),A=!1;let I=ze.autoReset,H=gt.enabled,$=gt.autoUpdate,X=gt.needsUpdate,Y=gt.type;$t(),ze.autoReset=I,gt.enabled=H,gt.autoUpdate=$,gt.needsUpdate=X,gt.type=Y}function wt(I){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function oe(I){let H=I.target;H.removeEventListener("dispose",oe),Ye(H)}function Ye(I){Ni(I),qt.remove(I)}function Ni(I){let H=qt.get(I).programs;H!==void 0&&(H.forEach(function($){tt.releaseProgram($)}),(I.isShaderMaterial||I.isNodeMaterial)&&tt.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,$,X,Y,_t){H===null&&(H=he);let Dt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=lf(I,H,$,X,Y);dt.setMaterial(X,Dt);let At=$.index,Vt=1;if(X.wireframe===!0){if(At=W.getWireframeAttribute($),At===void 0)return;Vt=2}let Qt=$.drawRange,ve=$.attributes.position,Ot=Qt.start*Vt,de=(Qt.start+Qt.count)*Vt;_t!==null&&(Ot=Math.max(Ot,_t.start*Vt),de=Math.min(de,(_t.start+_t.count)*Vt)),At!==null?(Ot=Math.max(Ot,0),de=Math.min(de,At.count)):ve!=null&&(Ot=Math.max(Ot,0),de=Math.min(de,ve.count));let He=de-Ot;if(He<0||He===1/0)return;St.setup(Y,X,yt,$,At);let Pe,Ce=K;if(At!==null&&(Pe=R.get(At),Ce=rt,Ce.setIndex(Pe)),Y.isMesh)X.wireframe===!0?(dt.setLineWidth(X.wireframeLinewidth*be()),Ce.setMode(k.LINES)):Ce.setMode(k.TRIANGLES);else if(Y.isLine){let ui=X.linewidth;ui===void 0&&(ui=1),dt.setLineWidth(ui*be()),Y.isLineSegments?Ce.setMode(k.LINES):Y.isLineLoop?Ce.setMode(k.LINE_LOOP):Ce.setMode(k.LINE_STRIP)}else Y.isPoints?Ce.setMode(k.POINTS):Y.isSprite&&Ce.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ui=Y._multiDrawStarts,Nt=Y._multiDrawCounts,xi=Y._multiDrawCount,we=At?R.get(At).bytesPerElement:1,Zn=qt.get(X).currentProgram.getUniforms();for(let di=0;di<xi;di++)Zn.setValue(k,"_gl_DrawID",di),Ce.render(ui[di]/we,Nt[di])}else if(Y.isInstancedMesh)Ce.renderInstances(Ot,He,Y.count);else if($.isInstancedBufferGeometry){let ui=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Nt=Math.min($.instanceCount,ui);Ce.renderInstances(Ot,He,Nt)}else Ce.render(Ot,He)};function Ih(I,H,$,X){P!==null&&I.isNodeMaterial&&P.setObject(X,I),ht===!0&&j.setState(I,$,!1),I.transparent===!0&&I.side===Ee&&I.forceSinglePass===!1?(I.side=hi,I.needsUpdate=!0,dr(I,H,X),I.side=Gn,I.needsUpdate=!0,dr(I,H,X),I.side=Ee):dr(I,H,X)}this.compile=function(I,H,$=null){$===null&&($=I),P!==null&&P.renderStart(I,H,$),M=Q.get($),M.init(H),_.push(M),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),I!==$&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),Ct=this.localClippingEnabled,ht=j.init(this.clippingPlanes,Ct),ht===!0&&j.setGlobalState(this.clippingPlanes,H),P!==null&&gt.render(M.state.shadowsArray,$,H);let X=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _t=Y.material;if(_t)if(Array.isArray(_t))for(let Dt=0;Dt<_t.length;Dt++){let yt=_t[Dt];Ih(yt,$,H,Y),X.add(yt)}else Ih(_t,$,H,Y),X.add(_t)}),M=_.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(I,H,$=null){let X=this.compile(I,H,$);return new Promise(Y=>{function _t(){if(X.forEach(function(Dt){let At=qt.get(Dt).currentProgram;(At===void 0||At.isReady())&&X.delete(Dt)}),X.size===0){Y(I);return}setTimeout(_t,10)}ue.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Xl=null;function of(I){Xl&&Xl(I)}function Lh(){Yn.stop()}function Dh(){Yn.start()}let Yn=new kd;Yn.setAnimationLoop(of),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(I){Xl=I,ot.setAnimationLoop(I),I===null?Yn.stop():Yn.start()},ot.addEventListener("sessionstart",Lh),ot.addEventListener("sessionend",Dh),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(I,H);let $=ot.enabled===!0&&ot.isPresenting===!0,X=T!==null&&(V===null||$)&&T.begin(b,V);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(H),H=ot.getCamera()),I.isScene===!0&&I.onBeforeRender(b,I,H,V),M=Q.get(I,_.length),M.init(H),M.state.textureUnits=jt.getTextureUnits(),_.push(M),Mt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?mt.setFromArrayCamera(H):et.setFromProjectionMatrix(Mt,Li,H.reversedDepth),Ct=this.localClippingEnabled,ht=j.init(this.clippingPlanes,Ct),y=xt.get(I,x.length),y.init(),x.push(y),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Dt=b.xr.getDepthSensingMesh();Dt!==null&&ql(Dt,H,-1/0,b.sortObjects)}ql(I,H,0,b.sortObjects),y.finish(),P!==null&&P.updateLights(M.state.lightsArray),b.sortObjects===!0&&y.sort(Ft,Se),ge=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ge&&Lt.addToRenderList(y,I),this.info.autoReset===!0&&this.info.reset(),ht===!0&&j.beginShadows();let Y=M.state.shadowsArray;if(gt.render(Y,I,H),ht===!0&&j.endShadows(),(X&&T.hasRenderPass())===!1){let Dt=y.opaque,yt=y.transmissive;if(M.setupLights(),H.isArrayCamera){let At=H.cameras;if(yt.length>0)for(let Vt=0,Qt=At.length;Vt<Qt;Vt++){let ve=At[Vt];Fh(Dt,yt,I,ve)}ge&&Lt.render(I);for(let Vt=0,Qt=At.length;Vt<Qt;Vt++){let ve=At[Vt];Nh(y,I,ve,ve.viewport)}}else yt.length>0&&Fh(Dt,yt,I,H),ge&&Lt.render(I),Nh(y,I,H)}V!==null&&U===0&&(jt.updateMultisampleRenderTarget(V),jt.updateRenderTargetMipmap(V)),X&&T.end(b),I.isScene===!0&&I.onAfterRender(b,I,H),St.resetDefaultState(),G=-1,q=null,_.pop(),_.length>0?(M=_[_.length-1],jt.setTextureUnits(M.state.textureUnits),ht===!0&&j.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?y=x[x.length-1]:y=null,P!==null&&P.renderEnd()};function ql(I,H,$,X){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let Dt=H.isArrayCamera?mt:et;if(!I.frustumCulled||I.intersectsFrustum(Dt)){X&&Ht.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Mt);let yt=st.update(I),At=I.material;At.visible&&y.push(I,yt,At,$,Ht.z,null,H)}}else if(I.isMesh||I.isLine||I.isPoints){let Dt=H.isArrayCamera?mt:et;if(!I.frustumCulled||I.intersectsFrustum(Dt)){let yt=st.update(I),At=I.material;if(X&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ht.copy(I.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ht.copy(yt.boundingSphere.center)),Ht.applyMatrix4(I.matrixWorld).applyMatrix4(Mt)),Array.isArray(At)){let Vt=yt.groups;for(let Qt=0,ve=Vt.length;Qt<ve;Qt++){let Ot=Vt[Qt],de=At[Ot.materialIndex];de&&de.visible&&y.push(I,yt,de,$,Ht.z,Ot,H)}}else At.visible&&y.push(I,yt,At,$,Ht.z,null,H)}}}let _t=I.children;for(let Dt=0,yt=_t.length;Dt<yt;Dt++)ql(_t[Dt],H,$,X)}function Nh(I,H,$,X){let{opaque:Y,transmissive:_t,transparent:Dt}=I;M.setupLightsView($),ht===!0&&j.setGlobalState(b.clippingPlanes,$),X&&dt.viewport(nt.copy(X)),Y.length>0&&So(Y,H,$),_t.length>0&&So(_t,H,$),Dt.length>0&&So(Dt,H,$),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Fh(I,H,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Ot=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new Ve(1,1,{generateMipmaps:!0,type:Ot?We:bi,minFilter:Tn,samples:Math.max(4,Re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let _t=M.state.transmissionRenderTarget[X.id],Dt=X.viewport||nt;_t.setSize(Dt.z*b.transmissionResolutionScale,Dt.w*b.transmissionResolutionScale);let yt=b.getRenderTarget(),At=b.getActiveCubeFace(),Vt=b.getActiveMipmapLevel();b.setRenderTarget(_t),b.getClearColor(Z),lt=b.getClearAlpha(),lt<1&&b.setClearColor(16777215,.5),b.clear(),ge&&Lt.render($);let Qt=b.toneMapping;b.toneMapping=Si;let ve=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),ht===!0&&j.setGlobalState(b.clippingPlanes,X),So(I,$,X),jt.updateMultisampleRenderTarget(_t),jt.updateRenderTargetMipmap(_t),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let de=0,He=H.length;de<He;de++){let Pe=H[de],{object:Ce,geometry:ui,material:Nt,group:xi}=Pe;if(Nt.side===Ee&&Ce.layers.test(X.layers)){let we=Nt.side;Nt.side=hi,Nt.needsUpdate=!0,Uh(Ce,$,X,ui,Nt,xi),Nt.side=we,Nt.needsUpdate=!0,Ot=!0}}Ot===!0&&(jt.updateMultisampleRenderTarget(_t),jt.updateRenderTargetMipmap(_t))}b.setRenderTarget(yt,At,Vt),b.setClearColor(Z,lt),ve!==void 0&&(X.viewport=ve),b.toneMapping=Qt}function So(I,H,$){let X=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,_t=I.length;Y<_t;Y++){let Dt=I[Y],{object:yt,geometry:At,group:Vt}=Dt,Qt=Dt.material;Qt.allowOverride===!0&&X!==null&&(Qt=X),yt.layers.test($.layers)&&Uh(yt,H,$,At,Qt,Vt)}}function Uh(I,H,$,X,Y,_t){P!==null&&Y.isNodeMaterial&&P.setObject(I,Y),I.onBeforeRender(b,H,$,X,Y,_t),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(b,H,$,X,I,_t),Y.transparent===!0&&Y.side===Ee&&Y.forceSinglePass===!1?(Y.side=hi,Y.needsUpdate=!0,b.renderBufferDirect($,H,X,Y,I,_t),Y.side=Gn,Y.needsUpdate=!0,b.renderBufferDirect($,H,X,Y,I,_t),Y.side=Ee):b.renderBufferDirect($,H,X,Y,I,_t),I.onAfterRender(b,H,$,X,Y,_t)}function Bh(I){let H=0;for(let $ of I)$.texture!==null&&H++;return H}function dr(I,H,$){H.isScene!==!0&&(H=he);let X=qt.get(I),Y=M.state.lights,_t=M.state.shadowsArray,Dt=Y.state.version,yt=tt.getParameters(I,Y.state,_t,H,$,M.state.lightProbeGridArray),At=tt.getProgramCacheKey(yt),Vt=X.programs;X.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;let Qt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;X.envMap=D.get(I.envMap||X.environment,Qt),X.envMapRotation=X.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,Vt===void 0&&(I.addEventListener("dispose",oe),Vt=new Map,X.programs=Vt,X.programVariants=new Map);let ve=Vt.get(At);if(ve!==void 0){if(X.currentProgram===ve&&X.lightsStateVersion===Dt)return zh(I,yt),ve}else yt.uniforms=tt.getUniforms(I),P!==null&&I.isNodeMaterial&&P.build(I,$,yt),I.onBeforeCompile(yt,b),ve=tt.acquireProgram(yt,At),Vt.set(At,ve),X.uniforms=yt.uniforms;let Ot=X.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ot.clippingPlanes=j.uniform),zh(I,yt),X.needsLights=hf(I),X.lightsStateVersion=Dt,X.needsLights&&(Ot.ambientLightColor.value=Y.state.ambient,Ot.sunLights.value=Y.state.sun,Ot.sunLightShadows.value=Y.state.sunShadow,Ot.directionalLights.value=Y.state.directional,Ot.directionalLightShadows.value=Y.state.directionalShadow,Ot.spotLights.value=Y.state.spot,Ot.spotLightShadows.value=Y.state.spotShadow,Ot.rectAreaLights.value=Y.state.rectArea,Ot.ltc_1.value=Y.state.rectAreaLTC1,Ot.ltc_2.value=Y.state.rectAreaLTC2,Ot.pointLights.value=Y.state.point,Ot.pointLightShadows.value=Y.state.pointShadow,Ot.hemisphereLights.value=Y.state.hemi,Ot.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ot.sunShadowCascade.value=Y.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Y.state.spotLightMatrix,Ot.spotLightMap.value=Y.state.spotLightMap,Ot.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Bh(M.state.lightProbeGridArray),X.currentProgram=ve,X.uniformsList=null,ve}function af(I,H,$,X,Y){let _t=qt.get(I),Dt=_t.currentProgram.id+","+X+","+Y,yt=_t.programVariants.get(Dt);return yt===void 0?(yt=dr(I,H,$),_t.programVariants.set(Dt,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=X,_t.toneMapping=Y),yt}function Oh(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=tr.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function zh(I,H){let $=qt.get(I);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function lf(I,H,$,X,Y){H.isScene!==!0&&(H=he),jt.resetTextureUnits();let _t=H.fog,Dt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,yt=V===null?b.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:xe.workingColorSpace,At=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Vt=D.get(X.envMap||Dt,At),Qt=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ve=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!$.morphAttributes.position,de=!!$.morphAttributes.normal,He=!!$.morphAttributes.color,Pe=Si;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Pe=b.toneMapping);let Ce=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ui=Ce!==void 0?Ce.length:0,Nt=qt.get(X),xi=M.state.lights;if(ht===!0&&(Ct===!0||I!==q)){let Le=I===q&&X.id===G;j.setState(X,I,Le)}let we=!1,Zn=!1;X.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==xi.state.version||Y.isBatchedMesh&&Nt.batching===!1||!Y.isBatchedMesh&&Nt.batching===!0||Y.isBatchedMesh&&Nt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Nt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Nt.instancing===!1||!Y.isInstancedMesh&&Nt.instancing===!0||Y.isSkinnedMesh&&Nt.skinning===!1||!Y.isSkinnedMesh&&Nt.skinning===!0||Y.isInstancedMesh&&Nt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Nt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Nt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Nt.instancingMorph===!1&&Y.morphTexture!==null||Nt.envMap!==Vt||X.fog===!0&&Nt.fog!==_t||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==j.numPlanes||Nt.numIntersection!==j.numIntersection)||Nt.vertexAlphas!==Qt||Nt.vertexTangents!==ve||Nt.morphTargets!==Ot||Nt.morphNormals!==de||Nt.morphColors!==He||Nt.morphTargetsCount!==ui||Nt.numLightProbeGrids!==Bh(M.state.lightProbeGridArray)?we=!0:(Nt.outputColorSpace!==yt||Nt.toneMapping!==Pe)&&(Zn=!0):(we=!0,Nt.__version=X.version);let di=Nt.currentProgram;(we===!0||Zn===!0)&&(di=Zn===!0?af(X,H,Y,yt,Pe):dr(X,H,Y),P&&X.isNodeMaterial&&P.onUpdateProgram(X,di,Nt));let bo=!1,In=!1,$n=!1,Me=di.getUniforms(),ni=Nt.uniforms;if(dt.useProgram(di.program)&&(bo=!0,In=!0,$n=!0),X.id!==G&&(G=X.id,In=!0),bo||q!==I){dt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Me.setValue(k,"projectionMatrix",I.projectionMatrix),Me.setValue(k,"viewMatrix",I.matrixWorldInverse);let Ke=Me.map.cameraPosition;Ke!==void 0&&Ke.setValue(k,ee.setFromMatrixPosition(I.matrixWorld)),Re.logarithmicDepthBuffer&&Me.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Me.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),q!==I&&(q=I,In=!0,$n=!0)}if(Nt.needsLights&&(xi.state.sunShadowMap.length>0&&Me.setValue(k,"sunShadowMap",xi.state.sunShadowMap,jt),xi.state.directionalShadowMap.length>0&&Me.setValue(k,"directionalShadowMap",xi.state.directionalShadowMap,jt),xi.state.spotShadowMap.length>0&&Me.setValue(k,"spotShadowMap",xi.state.spotShadowMap,jt),xi.state.pointShadowMap.length>0&&Me.setValue(k,"pointShadowMap",xi.state.pointShadowMap,jt)),Y.isSkinnedMesh){Me.setOptional(k,Y,"bindMatrix"),Me.setOptional(k,Y,"bindMatrixInverse");let Le=Y.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Me.setValue(k,"boneTexture",Le.boneTexture,jt))}Y.isBatchedMesh&&(Me.setOptional(k,Y,"batchingTexture"),Me.setValue(k,"batchingTexture",Y._matricesTexture,jt),Me.setOptional(k,Y,"batchingIdTexture"),Me.setValue(k,"batchingIdTexture",Y._indirectTexture,jt),Me.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Me.setValue(k,"batchingColorTexture",Y._colorsTexture,jt));let Fi=$.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&z.update(Y,$,di),(In||Nt.receiveShadow!==Y.receiveShadow)&&(Nt.receiveShadow=Y.receiveShadow,Me.setValue(k,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null&&(ni.envMapIntensity.value=H.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=Ax()),In){if(Me.setValue(k,"toneMappingExposure",b.toneMappingExposure),Nt.needsLights&&cf(ni,$n),_t&&X.fog===!0&&ft.refreshFogUniforms(ni,_t),ft.refreshMaterialUniforms(ni,X,ut,Bt,M.state.transmissionRenderTarget[I.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Le=S,Ke=0;for(let Ji of M.state.lightProbeGridArray)Ji.texture!==null&&(Le.textures[Ke]=Ji.texture,Le.min[Ke]=Ji.boundingBox.min,Le.max[Ke]=Ji.boundingBox.max,Le.resolution[Ke]=Ji.resolution,Le.intensity[Ke]=Ji.intensity,Ke++);for(let Ji in Le)Le[Ji].length=Ke;ni.probesSH.value=Le.textures,ni.probesMin.value=Le.min,ni.probesMax.value=Le.max,ni.probesResolution.value=Le.resolution,ni.probesIntensity.value=Le.intensity}tr.upload(k,Oh(Nt),ni,jt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(tr.upload(k,Oh(Nt),ni,jt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Me.setValue(k,"center",Y.center),Me.setValue(k,"modelViewMatrix",Y.modelViewMatrix),Me.setValue(k,"normalMatrix",Y.normalMatrix),Me.setValue(k,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Le=X.uniformsGroups;for(let Ke=0,Ji=Le.length;Ke<Ji;Ke++){let kh=Le[Ke];bt.update(kh,di),bt.bind(kh,di)}}return di}function cf(I,H){I.ambientLightColor.needsUpdate=H,I.sunLights.needsUpdate=H,I.sunLightShadows.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function hf(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(I,H,$){let X=qt.get(I);X.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),qt.get(I.texture).__webglTexture=H,qt.get(I.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let $=qt.get(I);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(I,H=0,$=0){V=I,B=H,U=$;let X=null,Y=!1,_t=!1;if(I){let yt=qt.get(I);if(yt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(k.FRAMEBUFFER,yt.__webglFramebuffer),nt.copy(I.viewport),at.copy(I.scissor),It=I.scissorTest,dt.viewport(nt),dt.scissor(at),dt.setScissorTest(It),G=-1;return}else if(yt.__webglFramebuffer===void 0)jt.setupRenderTarget(I);else if(yt.__hasExternalTextures)jt.rebindTextures(I,qt.get(I.texture).__webglTexture,qt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Qt=I.depthTexture;if(yt.__boundDepthTexture!==Qt){if(Qt!==null&&qt.has(Qt)&&(I.width!==Qt.image.width||I.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(I)}}let At=I.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(_t=!0);let Vt=qt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Vt[H])?X=Vt[H][$]:X=Vt[H],Y=!0):I.samples>0&&jt.useMultisampledRTT(I)===!1?X=qt.get(I).__webglMultisampledFramebuffer:Array.isArray(Vt)?X=Vt[$]:X=Vt,nt.copy(I.viewport),at.copy(I.scissor),It=I.scissorTest}else nt.copy(Gt).multiplyScalar(ut).round(),at.copy(ne).multiplyScalar(ut).round(),It=me;if($!==0&&(X=C),dt.bindFramebuffer(k.FRAMEBUFFER,X)&&dt.drawBuffers(I,X),dt.viewport(nt),dt.scissor(at),dt.setScissorTest(It),Y){let yt=qt.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,yt.__webglTexture,$)}else if(_t){let yt=H;for(let At=0;At<I.textures.length;At++){let Vt=qt.get(I.textures[At]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+At,Vt.__webglTexture,$,yt)}}else if(I!==null&&$!==0){let yt=qt.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,$)}G=-1};function Hh(I){let H=qt.get(I);return(H.__readFormat!==I.format||H.__readType!==I.type)&&(H.__readFormat=I.format,H.__readType=I.type,H.__formatReadable=Re.textureFormatReadable(I.format),H.__typeReadable=Re.textureTypeReadable(I.type)),H}this.readRenderTargetPixels=function(I,H,$,X,Y,_t,Dt,yt=0){if(!(I&&I.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=qt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt]),Array.isArray(At)&&(At=At[0]),At){let Vt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,At);try{let Qt=I.textures[yt],ve=Qt.format,Ot=Qt.type;I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);let de=Hh(Qt);if(de.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-X&&$>=0&&$<=I.height-Y&&k.readPixels(H,$,X,Y,ct.convert(ve),ct.convert(Ot),_t)}finally{dt.bindFramebuffer(k.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(I,H,$,X,Y,_t,Dt,yt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=qt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt]),Array.isArray(At)&&(At=At[0]),At)if(H>=0&&H<=I.width-X&&$>=0&&$<=I.height-Y){let Vt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,At);let Qt=I.textures[yt],ve=Qt.format,Ot=Qt.type;I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);let de=Hh(Qt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,He),k.bufferData(k.PIXEL_PACK_BUFFER,_t.byteLength,k.STREAM_READ),k.readPixels(H,$,X,Y,ct.convert(ve),ct.convert(Ot),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(k.READ_FRAMEBUFFER,Vt);let Pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await cd(k,Pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,He),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_t),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(He),k.deleteSync(Pe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,$=0){let X=Math.pow(2,-$),Y=Math.floor(I.image.width*X),_t=Math.floor(I.image.height*X),Dt=H!==null?H.x:0,yt=H!==null?H.y:0;jt.setTexture2D(I,0),dt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Dt,yt,Y,_t),dt.unbindTexture()},this.copyTextureToTexture=function(I,H,$=null,X=null,Y=0,_t=0){let Dt,yt,At,Vt,Qt,ve,Ot,de,He,Pe=I.isCompressedTexture?I.mipmaps[_t]:I.image;if($!==null)Dt=$.max.x-$.min.x,yt=$.max.y-$.min.y,At=$.isBox3?$.max.z-$.min.z:1,Vt=$.min.x,Qt=$.min.y,ve=$.isBox3?$.min.z:0;else{let Me=Math.pow(2,-Y);Dt=Math.floor(I.width*Me),yt=Math.floor(I.height*Me),I.isDataArrayTexture?At=Pe.depth:I.isData3DTexture?At=Math.floor(Pe.depth*Me):At=1,Vt=0,Qt=0,ve=0}X!==null?(Ot=X.x,de=X.y,He=X.z):(Ot=0,de=0,He=0);let Ce=ct.convert(H.format),ui=ct.convert(H.type),Nt;H.isData3DTexture?(jt.setTexture3D(H,0),Nt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(jt.setTexture2DArray(H,0),Nt=k.TEXTURE_2D_ARRAY):(jt.setTexture2D(H,0),Nt=k.TEXTURE_2D),dt.activeTexture(k.TEXTURE0),dt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),dt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),dt.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let xi=dt.getParameter(k.UNPACK_ROW_LENGTH),we=dt.getParameter(k.UNPACK_IMAGE_HEIGHT),Zn=dt.getParameter(k.UNPACK_SKIP_PIXELS),di=dt.getParameter(k.UNPACK_SKIP_ROWS),bo=dt.getParameter(k.UNPACK_SKIP_IMAGES);dt.pixelStorei(k.UNPACK_ROW_LENGTH,Pe.width),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pe.height),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),dt.pixelStorei(k.UNPACK_SKIP_ROWS,Qt),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,ve);let In=I.isDataArrayTexture||I.isData3DTexture,$n=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let Me=qt.get(I),ni=qt.get(H),Fi=qt.get(Me.__renderTarget),Le=qt.get(ni.__renderTarget);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Fi.__webglFramebuffer),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ke=0;Ke<At;Ke++)In&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.get(I).__webglTexture,Y,ve+Ke),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.get(H).__webglTexture,_t,He+Ke)),k.blitFramebuffer(Vt,Qt,Vt+Dt,Qt+yt,Ot,de,Ot+Dt,de+yt,k.DEPTH_BUFFER_BIT,k.NEAREST);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||I.isRenderTargetTexture||qt.has(I)){let Me=qt.get(I),ni=qt.get(H);dt.bindFramebuffer(k.READ_FRAMEBUFFER,L),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let Fi=0;Fi<At;Fi++)In?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Me.__webglTexture,Y,ve+Fi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Me.__webglTexture,Y),$n?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ni.__webglTexture,_t,He+Fi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ni.__webglTexture,_t),Y!==0?k.blitFramebuffer(Vt,Qt,Vt+Dt,Qt+yt,Ot,de,Ot+Dt,de+yt,k.COLOR_BUFFER_BIT,k.NEAREST):$n?k.copyTexSubImage3D(Nt,_t,Ot,de,He+Fi,Vt,Qt,Dt,yt):k.copyTexSubImage2D(Nt,_t,Ot,de,Vt,Qt,Dt,yt);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else $n?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Nt,_t,Ot,de,He,Dt,yt,At,Ce,ui,Pe.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Nt,_t,Ot,de,He,Pe.width,Pe.height,At,Ce,Pe.data):k.texSubImage3D(Nt,_t,Ot,de,He,Dt,yt,At,Ce,ui,Pe):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_t,Ot,de,Dt,yt,Ce,ui,Pe.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_t,Ot,de,Pe.width,Pe.height,Ce,Pe.data):k.texSubImage2D(k.TEXTURE_2D,_t,Ot,de,Dt,yt,Ce,ui,Pe);dt.pixelStorei(k.UNPACK_ROW_LENGTH,xi),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,Zn),dt.pixelStorei(k.UNPACK_SKIP_ROWS,di),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,bo),_t===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(Nt),dt.unbindTexture()},this.initRenderTarget=function(I){qt.get(I).__webglFramebuffer===void 0&&jt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?jt.setTextureCube(I,0):I.isData3DTexture?jt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?jt.setTexture2DArray(I,0):jt.setTexture2D(I,0),dt.unbindTexture()},this.resetState=function(){B=0,U=0,V=null,dt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var wh={pine:[{w:4.004,h:4.805,ax:1.05,ay:.26},{w:3.995,h:4.793,ax:1.719,ay:.291},{w:4.607,h:5.528,ax:2.685,ay:.201}],pineS:[{w:4.004,h:4.805,ax:1.05,ay:.26},{w:3.995,h:4.793,ax:1.719,ay:.291},{w:4.607,h:5.528,ax:2.685,ay:.201}],green:[{w:5.318,h:6.381,ax:1.479,ay:1.445},{w:7.177,h:8.613,ax:3.001,ay:1.964},{w:6.467,h:7.76,ax:3.035,ay:1.597}],spring:[{w:5.354,h:6.425,ax:1.865,ay:2.157},{w:5.644,h:6.773,ax:1.993,ay:1.156},{w:6.467,h:7.76,ax:3.035,ay:1.597}],autumn:[{w:5.318,h:6.381,ax:1.479,ay:1.445},{w:7.177,h:8.613,ax:3.001,ay:1.964},{w:6.467,h:7.76,ax:3.035,ay:1.597}],winter:[{w:5.056,h:6.068,ax:1.323,ay:1.312},{w:6.918,h:8.302,ax:2.851,ay:1.862},{w:6.138,h:7.365,ax:2.869,ay:1.433}],grass:[{w:1.032,h:.688,ax:.58,ay:.185},{w:1.184,h:.789,ax:.648,ay:.302},{w:1.183,h:.789,ax:.634,ay:.131},{w:1.565,h:1.044,ax:.759,ay:.135}]};var Cx=["pine","pineS","green","spring","autumn","winter"],Eh={};function Pi(r,t=!0,e=!1){if(Eh[r])return Eh[r];let i=new rs().load(r,()=>{i.ready=!0,(i.cbs||[]).forEach(n=>n())});return i.colorSpace=t?ke:Xi,i.anisotropy=8,e&&(i.wrapS=i.wrapT=Un),Eh[r]=i}var Px=(r,t)=>{let e=Cx.indexOf(r),i=wh[r][t];return[t/3,1-(e+1)/6,1/3,1/6,i.w,i.h,i.ax,i.ay]},Ix=r=>{let t=wh.grass[r];return[r/4,0,1/4,1,t.w,t.h,t.ax,t.ay]},Qd=r=>`
attribute vec3 iPos; attribute vec4 iUv; attribute vec4 iBox; attribute vec4 iS; // iS: \uD06C\uAE30, \uB4A4\uC9D1\uAE30, \uBC1D\uAE30, \uD754\uB4E4\uB9BC
uniform vec3 uRt; uniform vec2 uEl; uniform float uTime; uniform vec2 uPos[10]; varying vec2 vUv; varying float vT; varying float vF; varying float vFd; varying float vH;
void main(){ float row=position.y; float y01=row<.5?0.:row<1.5?iBox.w/iBox.y:1.; vUv=iUv.xy+vec2(position.x,y01)*iUv.zw; float qx=(position.x*iBox.x-iBox.z)*iS.y*iS.x, qy=(y01*iBox.y-iBox.w)*iS.x; vH=y01;
 float sw=sin(uTime*1.5+iPos.x*1.3+iPos.z*.9)*.6+sin(uTime*2.9+iPos.x*2.7)*.4; qx+=sw*iS.w*max(qy,0.); 
 vec3 w=iPos+uRt*qx; if(qy>=0.) w.y+=qy/uEl.x; else { w.y+=.012; w.z-=qy/uEl.y; }
 vT=iS.z; vFd=0.; ${r?"":"for(int i=0;i<10;i++){ vec2 d=iPos.xz-uPos[i]; if(abs(d.x)<.8&&d.y>-.12&&d.y<1.35) vFd=1.; }"}
 vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Lx=`
uniform sampler2D map; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; varying vec2 vUv; varying float vT; varying float vF; varying float vFd; varying float vH;
void main(){ vec4 c=texture2D(map,vUv,-.8); float a=clamp((c.a-.38)/max(fwidth(c.a),.02)+.5,0.,1.); if(a<.05) discard; if(vFd>.5) discard;
 float f=smoothstep(uFr.x,uFr.y,vF); gl_FragColor=vec4(mix(c.rgb*uTint*vT,uFog,f),a);
 #include <colorspace_fragment>
}`,Dx=`#include <packing>
uniform sampler2D map; varying vec2 vUv; void main(){ if(texture2D(map,vUv).a<.42) discard; gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }`;function hn(r,t){let e=r.length,i=new Di;i.setAttribute("position",new Pt([0,0,0,1,0,0,0,1,0,1,1,0,0,2,0,1,2,0],3)),i.setIndex([0,1,3,0,3,2,2,3,5,2,5,4]);let n=new Float32Array(e*3),s=new Float32Array(e*4),o=new Float32Array(e*4),a=new Float32Array(e*4);r=r.slice().sort((f,p)=>p[2]-f[2]),r.forEach(([f,p,v,g,m,E,w,S],y)=>{let M=g==="grass"?Ix(m):Px(g,m);n.set([f,p,v],y*3),s.set(M.slice(0,4),y*4),o.set(M.slice(4),y*4),a.set([E,S?-1:1,w,t.sway||0],y*4)});let l=(f,p,v)=>i.setAttribute(f,new ci(p,v));l("iPos",n,3),l("iUv",s,4),l("iBox",o,4),l("iS",a,4),i.instanceCount=e;let c={value:t.map},h={map:c,uRt:t.uRt,uEl:{value:new it(Math.cos(t.el),Math.sin(t.el))},uTime:t.uTime,uPos:t.uPos||{value:Array.from({length:10},()=>new it(999,999))},uTint:t.uTint||{value:new F(1,1,1)},uFog:t.uFog||{value:new J("#000")},uFr:t.uFr||{value:new it(1e5,1e6)}},d=new pe({vertexShader:Qd(!1),fragmentShader:Lx,uniforms:h,side:Ee,alphaToCoverage:!0}),u=new Xt(i,d);if(u.frustumCulled=!1,t.sun){u.castShadow=!0;let f=new F(0,1,0).cross(t.sun).normalize();u.customDepthMaterial=new pe({vertexShader:Qd(!0),fragmentShader:Dx,uniforms:{...h,uRt:{value:f}},side:Ee})}return u}function Fl(r,t){let e=Pi("art/n_grass.webp",!0,!0),i=Pi("art/n_dirt.webp",!0,!0),n=new je({vertexColors:!0,map:i});return n.onBeforeCompile=s=>{s.uniforms.tG={value:e},s.uniforms.tD={value:i},s.uniforms.uRep={value:r},s.uniforms.uK={value:t??1},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tD; uniform float uRep; uniform float uK;`).replace("#include <map_fragment>",`
  { vec2 q=vMapUv*uRep; mat2 r=mat2(.8,.6,-.6,.8); vec3 g=texture2D(tG,q).rgb/vec3(0.2915,0.3208,0.1263), g2=texture2D(tG,r*q*.37).rgb/vec3(0.2915,0.3208,0.1263); vec3 d=texture2D(tD,q*.9).rgb/vec3(0.8659,0.8659,0.8659), d2=texture2D(tD,r*q*.31).rgb/vec3(0.8659,0.8659,0.8659);
   g=mix(vec3(dot(g,vec3(.333))),g,.45)*mix(vec3(1.),g2,.45); d=mix(vec3(1.),d,1.25)*mix(vec3(1.),d2,.6); vec3 vc=vColor.rgb; float gr=smoothstep(-.10,.035,vc.g-vc.r)*smoothstep(.0,.03,vc.g-vc.b); vec3 k=mix(d,g,gr); diffuseColor.rgb*=mix(vec3(1.),clamp(k,.15,2.4),uK); }`)},n}var qi=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float wv(vec2 p){ return n(p)*.55+n(p*2.13+7.)*.3+n(p*4.7+3.)*.15; }
vec2 gr(vec2 p){ float e=.12; float a=wv(p); return vec2(wv(p+vec2(e,0.))-a,wv(p+vec2(0.,e))-a)/e; }
vec2 flow(vec2 p,vec2 v,float t){ float a=fract(t),b=fract(t+.5); vec2 g=gr(p-v*(a-.5)), k=gr(p+17.3-v*(b-.5)); return mix(g,k,abs(a*2.-1.)); }`;function Ul(r,t,e,i=1){let n=l=>{let c=new Di;c.setAttribute("position",new Pt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),c.setIndex([0,1,2,0,2,3]);let h=new ci(new Float32Array(r*4),4),d=new ci(new Float32Array(r),1);h.setUsage(qn),c.setAttribute("iP",h),c.setAttribute("iT",d),c.instanceCount=0;let u=new pe({transparent:!0,depthWrite:!1,side:Ee,blending:l?Vn:ka,blendSrc:Ga,blendDst:io,uniforms:{uRt:t,uTime:e,uK:{value:i}},vertexShader:`attribute vec4 iP; attribute float iT; uniform vec3 uRt; uniform float uTime; varying vec2 vU; varying float vS; varying float vA; void main(){ vU=vec2(position.x+.5,position.y); vS=iP.x*7.3+iP.z*3.1; vA=clamp((uTime-iT)*1.4,0.,1.); float s=iP.w*vA; ${l?"vec3 w=iP.xyz+uRt*(position.x*s*(1.5+position.y*2.2)+position.y*position.y*s*.9)+vec3(0.,s*(.45+position.y*3.4),0.);":"vec3 w=iP.xyz+uRt*position.x*s*1.25+vec3(0.,position.y*s*1.45-.06*s,0.);"} gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform float uTime; uniform float uK; varying vec2 vU; varying float vS; varying float vA; ${qi}
   void main(){ float t=uTime+vS; vec2 u=vU; ${l?"float n1=wv(vec2(u.x*2.6+vS,u.y*3.4-t*.55)); float n2=wv(vec2(u.x*5.+vS,u.y*6.-t*.9)); float d=abs(u.x-.5)*2.; float a=smoothstep(.26,.66,n1*.7+n2*.35)*(1.-smoothstep(.35,1.,d))*smoothstep(0.,.12,u.y)*(1.-smoothstep(.45,1.,u.y)); vec3 c=mix(vec3(.10,.085,.075),vec3(.30,.28,.26),u.y+n2*.3); gl_FragColor=vec4(c,a*.88*vA*uK);":"float n1=wv(vec2(u.x*4.+vS,u.y*3.-t*1.9)); float n2=wv(vec2(u.x*9.-vS,u.y*6.-t*3.1)); float x=(u.x-.5)*2.+(n1-.5)*.55*u.y; float body=1.-smoothstep(.25,1.,abs(x)/max(.05,(1.-u.y*u.y)*.98)); float f=body*1.5-u.y*1.0+(n1*.8+n2*.8-.78)*1.25; f*=smoothstep(0.,.07,u.y); float a=smoothstep(.12,.42,f); vec3 c=mix(vec3(.55,.05,.0),vec3(1.,.36,.03),smoothstep(.15,.5,f)); c=mix(c,vec3(1.,.80,.30),smoothstep(.5,.95,f)); c=mix(c,vec3(1.,.97,.8),smoothstep(1.,1.5,f)); a*=vA; gl_FragColor=vec4(c*a*1.15,a*.72);"}
   #include <colorspace_fragment>
   }`}),f=new Xt(c,u);return f.frustumCulled=!1,f.renderOrder=l?7:6,f},s=n(!1),o=n(!0),a=0;return{fire:s,smoke:o,get n(){return a},clear(){a=0,s.geometry.instanceCount=o.geometry.instanceCount=0},add(l,c,h,d,u,f=1){if(!(a>=r)){s.geometry.attributes.iP.array.set([l,c,h,d],a*4),o.geometry.attributes.iP.array.set([l,c,h,d*f],a*4),s.geometry.attributes.iT.array[a]=o.geometry.attributes.iT.array[a]=u,a++;for(let p of[s,o])p.geometry.attributes.iP.needsUpdate=!0,p.geometry.attributes.iT.needsUpdate=!0,p.geometry.instanceCount=a}}}}var Bl=12,jd=8,tf=.866,ye=(r,t)=>[r+.5*(t&1),t*tf],ii=5.75,Xe=3.5*tf,ce=(r,t,e)=>r<t?t:r>e?e:r,Ut=(r,t,e)=>r+(t-r)*e,Rt=(r,t,e)=>{let i=ce((e-r)/(t-r),0,1);return i*i*(3-2*i)};function Ge(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ol(r,t){let e=Math.imul(r|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function oi(r,t){let e=Math.floor(r),i=Math.floor(t),n=r-e,s=t-i,o=n*n*(3-2*n),a=s*s*(3-2*s);return Ut(Ut(Ol(e,i),Ol(e+1,i),o),Ut(Ol(e,i+1),Ol(e+1,i+1),o),a)}function ri(r,t,e=4){let i=0,n=.5,s=1;for(let o=0;o<e;o++)i+=n*oi(r*s,t*s),n*=.5,s*=2.03;return i}var Th={plain:{sky:"#B8A987",fog:"#CBB994",sun:"#F4C98A",sunI:2.5,amb:1.25,dirt:"#CDB78B",grass:"#8E966A",rock:"#827C6C",gAmt:.5,fogN:15,fogF:34,drift:"dust",tint:[1.03,.98,.9]},forest:{sky:"#A3A48F",fog:"#B3B39B",sun:"#EFD3A0",sunI:2,amb:1.35,dirt:"#A6946C",grass:"#76825A",rock:"#77756A",gAmt:.75,fogN:12,fogF:28,drift:"leaf",tint:[.95,.99,.92]},hill:{sky:"#A5A79F",fog:"#B9B6A6",sun:"#EBCB98",sunI:2.3,amb:1.25,dirt:"#B9A478",grass:"#8A8E69",rock:"#7D776A",gAmt:.35,fogN:13,fogF:30,drift:"dust",tint:[.98,.98,.96]},marsh:{sky:"#A9A47F",fog:"#B5B08E",sun:"#E8CC94",sunI:1.7,amb:1.45,dirt:"#94885F",grass:"#737F55",rock:"#6C6C5E",gAmt:.8,fogN:9,fogF:25,drift:"mist",tint:[.94,.97,.88]},snow:{sky:"#B9C0C6",fog:"#CDD3D6",sun:"#F2E3CC",sunI:1.9,amb:1.6,dirt:"#DADDDB",grass:"#C3C6BB",rock:"#8B8C8A",gAmt:.3,fogN:11,fogF:27,drift:"snow",tint:[.95,.99,1.06]},waste:{sky:"#C79F6E",fog:"#D2AC7C",sun:"#FFC27A",sunI:2.7,amb:1.15,dirt:"#CFA873",grass:"#A79A64",rock:"#8A7458",gAmt:.15,fogN:13,fogF:30,drift:"dust",tint:[1.08,.97,.84]}};function ms(r,t,e,i){let n=document.createElement("canvas");n.width=r,n.height=t,e(n.getContext("2d"),r,t);let s=new on(n);return s.colorSpace=ke,i&&(s.wrapS=s.wrapT=Un,s.repeat.set(i,i)),s.anisotropy=4,s}function Nx(r,t,e,i){let n=document.createElement("canvas");n.width=r,n.height=t;let s=n.getContext("2d");e(s,r,t);let o=s.getImageData(0,0,r,t).data,a=new Uint8Array(r*t*4);for(let c=0;c<t;c++)for(let h=0;h<r;h++){let d=(c*r+h)*4,u=((t-1-c)*r+h)*4,f=o[d+3]>40?o[d]/200:.95;a[u]=Math.min(255,i[0]*f),a[u+1]=Math.min(255,i[1]*f),a[u+2]=Math.min(255,i[2]*f),a[u+3]=o[d+3]}let l=new yn(a,r,t,yi);return l.colorSpace=ke,l.magFilter=Qe,l.minFilter=Tn,l.generateMipmaps=!0,l.needsUpdate=!0,l}var rr={};function Fx(r,t,e){let i=r+t;if(rr[i])return rr[i];let n=document.createElement("canvas");n.width=2048,n.height=256;let s=n.getContext("2d"),o=new on(n);o.colorSpace=ke,o.generateMipmaps=!0,o.anisotropy=4,o.premultiplyAlpha=!1;for(let a=0;a<8;a++){let l=new Image;l.onload=()=>{s.clearRect(a*256,0,256,256),s.save(),s.beginPath(),s.rect(a*256+3,3,250,250),s.clip(),s.drawImage(l,a*256,0,256,256),s.restore(),o.needsUpdate=!0},l.src=e(r,t,a)}return rr[i]=o}var Ux=`
attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; // iA: frame, flip, size, tint / iB: rot, alpha, lean, 0
uniform vec3 uR; uniform vec3 uU; uniform vec3 uSh; uniform float uShadow;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
void main(){ float a=iB.x; vec2 p=vec2(position.x*iA.y,position.y); p.x+=p.y*iB.z; vec2 q=vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a))*iA.z; vec3 w;
 if(uShadow>.5) w=iPos+vec3(uR.x,0.,uR.z)*q.x*.9+uSh*q.y+vec3(0.,.018,0.); else w=iPos+uR*q.x+uU*q.y;
 vUv=vec2((uv.x+iA.x)/8.,uv.y); vT=iA.w; vAl=iB.y; vH=uv.y; vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Bx=`
uniform sampler2D map; uniform vec3 uTeam; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uShadow; uniform vec3 uShC; uniform vec3 uLine;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec4 c=texture2D(map,vUv); float f=smoothstep(uFr.x,uFr.y,vF)*.3; if(uShadow<.5&&vAl<.99&&dz(gl_FragCoord.xy)>vAl) discard;
 if(uShadow>.5){ if(c.a<.2) discard; gl_FragColor=vec4(uShC,.42*c.a*vAl*(1.-f)*(1.-vH*.45)); }
 else { if(c.a<.42){ vec2 e=vec2(clamp(fwidth(vUv.x)*1.05,.0006,.0022),clamp(fwidth(vUv.y)*1.05,.005,.018)); float cx=floor(vUv.x*8.); float m=0.; for(int i=0;i<8;i++){ float g=float(i)*.7854; vec2 q=vUv+vec2(cos(g),sin(g))*e; if(floor(q.x*8.)==cx&&q.y>0.&&q.y<1.) m=max(m,texture2D(map,q).a); } if(m<.42) discard; gl_FragColor=vec4(mix(uLine,uFog,f),1.); 
 #include <colorspace_fragment>
 return; } vec3 g=vec3(dot(c.rgb,vec3(.3,.59,.11))); vec3 k=mix(g,c.rgb,1.28); k=max(k,0.); k=k*mix(vec3(1.),uTint,.5)*vT*(.86+.34*vH)*1.08; k=k*k*.62+k*.56; gl_FragColor=vec4(mix(k,uFog,f),1.); }
 #include <colorspace_fragment>
}`,Ah=class{constructor(t,e,i){let n=o=>{let a=new Di;a.setAttribute("position",new _e(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),a.setAttribute("uv",new _e(new Float32Array([0,0,1,0,1,1,0,1]),2)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iPos",this.P),a.setAttribute("iA",this.A),a.setAttribute("iB",this.Bb);let l=new pe({vertexShader:Ux,fragmentShader:Bx,uniforms:{map:{value:t},uR:i.uR,uU:i.uU,uSh:i.uSh,uTint:i.uTint,uFog:i.uFog,uFr:i.uFr,uShC:i.uShC,uTeam:{value:i.team},uLine:{value:i.line},uShadow:{value:o?1:0}},transparent:o,depthWrite:!o,side:Ee});o&&(l.polygonOffset=!0,l.polygonOffsetFactor=-2,l.polygonOffsetUnits=-2);let c=new Xt(a,l);return c.frustumCulled=!1,c.renderOrder=o?3:4,c},s=o=>{let a=new ci(new Float32Array(e*o),o);return a.setUsage(qn),a};this.P=s(3),this.A=s(4),this.Bb=s(4),this.cap=e,this.body=n(!1),this.sh=n(!0),this.n=0}begin(){this.n=0}add(t,e,i,n,s,o,a,l,c,h){let d=this.n;d>=this.cap||(this.P.array.set([t,e,i],d*3),this.A.array.set([n,s,o,a],d*4),this.Bb.array.set([l,c,h||0,0],d*4),this.n++)}end(){this.P.needsUpdate=this.A.needsUpdate=this.Bb.needsUpdate=!0,this.body.geometry.instanceCount=this.sh.geometry.instanceCount=this.n}};function An(r){let t=0,e=[],i=[],n=[],s=[];for(let{g:a,c:l,m:c}of r){let h=(a.index?a.toNonIndexed():a).clone();c&&h.applyMatrix4(c),e.push(...h.attributes.position.array),i.push(...h.attributes.normal.array),h.attributes.uv?s.push(...h.attributes.uv.array):s.push(...new Array(h.attributes.position.count*2).fill(0));let d=new J(l);for(let u=0;u<h.attributes.position.count;u++)n.push(d.r,d.g,d.b)}let o=new fe;return o.setAttribute("position",new Pt(e,3)),o.setAttribute("normal",new Pt(i,3)),o.setAttribute("color",new Pt(n,3)),o.setAttribute("uv",new Pt(s,2)),o}var O=(r,t,e,i=0,n=0,s=0,o=1,a=1,l=1)=>new Jt().compose(new F(r,t,e),new Je().setFromEuler(new ai(i,n,s)),new F(o,a,l)),Ox=r=>r.mob,Rn=class{constructor(t,e){this.o=e,this.host=t;let i=this.mob=e.mobile,n=e.season||"\uC5EC\uB984",s=e.wx||{k:"clear",dir:1};this.wx=s;let o={...Th[e.mood]||Th.plain},a=(p,v,g)=>"#"+new J(p).lerp(new J(v),g).getHexString();if(n==="\uACA8\uC6B8"&&e.mood!=="waste"){let p=Th.snow;Object.assign(o,p,{fogN:Math.min(p.fogN,o.fogN),fogF:Math.min(p.fogF,o.fogF),drift:s.k==="snow"?"snow":"dust"}),e.mood="snow"}else n==="\uAC00\uC744"?(o.grass=a(o.grass,"#b08a45",.55),o.sun=a(o.sun,"#ffb36b",.35),o.tint=[o.tint[0]*1.03,o.tint[1]*.98,o.tint[2]*.93],o.drift="leaf"):n==="\uBD04"?(o.grass=a(o.grass,"#9db070",.5),o.gAmt=Math.min(1,o.gAmt+.15),o.drift="petal"):(o.grass=a(o.grass,"#6d8048",.45),o.gAmt=Math.min(1,o.gAmt+.22));s.k==="rain"&&(o.sunI*=.45,o.amb*=.88,o.sky=a(o.sky,"#6f7a7c",.65),o.fog=a(o.fog,"#7e8886",.6),o.fogN-=2,o.fogF-=5,o.dirt=a(o.dirt,"#6b5a3e",.35),o.tint=o.tint.map((p,v)=>p*[.84,.89,.94][v])),s.k==="fog"&&(o.sunI*=.6,o.fog=a(o.fog,"#d9d8cc",.5),o.fogN=12.5,o.fogF=28,o.drift="mist"),s.k==="snow"&&(o.sunI*=.75,o.fogF-=3,o.drift="snow"),this.sea=n,this.M=o,this.rnd=Ge(e.seed||7);let l=this.R=new ir({antialias:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(window.devicePixelRatio||1,i?1.75:2)),l.shadowMap.enabled=!0,l.shadowMap.type=Vi,l.toneMapping=Si,t.append(l.domElement),l.domElement.className="bt-canvas";let c=this.S=new _n,h=this.M;c.background=new J(h.sky),c.fog=new Pr(h.fog,h.fogN,h.fogF),this.cam=new si(35,1,.5,80),this.az=e.siege?-.1:.09,this.az0=this.az,this.el=ds.degToRad(i?52:47),this.zoom=1,this.tgt=new F(ii,0,Xe+.15),this.goal=null,this.shk=0,this.shT=0,c.add(new os(new J("#e9e6da").lerp(new J(h.sky),.3),"#8a7a5a",h.amb*1.75));let d=this.sun=new ls(new J(h.sun).lerp(new J("#ffffff"),.35),h.sunI*1.25),u=new F(-.75,.62,-.52).normalize();this.sd=u,d.position.set(ii+u.x*18,u.y*18,Xe+u.z*18),d.target.position.set(ii,0,Xe),d.castShadow=!0;let f=d.shadow;f.mapSize.set(i?1024:2048,i?1024:2048),Object.assign(f.camera,{left:-11,right:11,top:9,bottom:-9,near:2,far:40}),f.bias=-8e-4,f.normalBias=.03,f.radius=3,c.add(d,d.target),this.env={uR:{value:new F(1,0,0)},uU:{value:new F(0,1,0)},uSh:{value:new F(-u.x/u.y*.62,0,-u.z/u.y*.62)},uTint:{value:new F(...h.tint)},uFog:{value:new J(h.fog)},uFr:{value:new it(h.fogN,h.fogF)},uShC:{value:new J("#2c2318")},uTime:{value:0}},this.uPos={value:Array.from({length:10},()=>new it(99,99))},this.hills=[],this.pools=[];for(let p in e.cells){let[v,g]=p.split(",").map(Number),[m,E]=ye(v,g);e.cells[p]==="h"&&this.hills.push([m,E,p===e.hill?.56:.36]),e.cells[p]==="w"&&this.pools.push([m,E])}this.ground(),this.water(),this.flora(),this.props(),e.siege?this.castle():e.hill&&this.banner(e.hill),this.hexes(),this.fxInit(),this.fire=Ul(48,this.env.uR,this.env.uTime),this.S.add(this.fire.smoke,this.fire.fire),this.fireN=0,e.siege&&(this.fireSpots=[[10.6,.45,-1.4,.62],[12.9,.5,4.6,.7],[8,1,.35,.45],[13.5,.55,1.7,.8],[7.75,.72,5.3,.42],[12.8,.45,-.7,.7],[8.1,1.5,3.035-.75,.55],[8.1,1.5,3.035+.75,.55],[15.4,.75,3,1.1],[8.3,1.35,ye(8,1)[1]-.5,.6],[8.3,1.35,ye(8,6)[1]+.7,.6],[10.4,.45,7.8,.7],[12.6,.5,7.5,.8],[15.2,.5,-1.5,.8],[9.6,.02,1,.42],[9.9,.02,5.2,.42],[7.8,.75,1.3,.4],[15.6,.6,6.3,.9],[11.7,.5,-3,.8],[7.8,.75,6.6,.4],[8,1.75,3.035,.75],[11.2,.02,2.2,.4]],this.burn(1));for(let[p,v]of this.camp||[])this.fire.add(p,this.h(p,v)+.02,v,.2,0,.55);i&&(this.tgt.x=e.siege?3.2:3),this.units={},this.flocks={},this.dead=[],this.tweens=[],this.last=performance.now(),this.controls(),this.resize(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.loop=this.loop.bind(this),this.raf=requestAnimationFrame(this.loop)}h(t,e){let i=this.o,n=Math.max(-.6-t,0,t-12.1),s=Math.max(-.6-e,0,e-6.7),o=Math.hypot(n,s),a=(ri(t*.55+9,e*.55+3,3)-.44)*.2;if(i.siege&&t>7.2&&o<1&&(a*=.25),o>0){let d=e<-.6?1:0;a+=Rt(.3,5,o)*(ri(t*.28+2,e*.28+7)*1.5-.35)*(d?1.25:.55),a+=Rt(4,14,o)*(e<0?3.4:.7)*ri(t*.13+5,e*.13+1),i.siege&&t>12.1&&(a*=.4)}let c=0;for(let[d,u,f]of this.hills){let p=Math.hypot(t-d,e-u)+(oi(t*3,e*3)-.5)*.12,v=f*(1-Rt(.3,1.12,p));c=Math.max(c,v)+Math.min(c,v)*.35}let h=0;for(let[d,u]of this.pools){let f=Math.hypot(t-d,e-u)+(oi(t*2.6+4,e*2.6)-.5)*.3;h=Math.max(h,1-Rt(.34,.66,f))}return Ut(a+c,-.13,h)}ground(){let t=this.mob,e=44,i=34,n=t?200:310,s=t?150:240,o=new Ne(e,i,n,s);o.rotateX(-Math.PI/2),o.translate(ii,0,Xe-5);let a=o.attributes.position,l=new Float32Array(a.count*3),c=this.M,h=new J(c.dirt),d=new J(c.grass),u=new J(c.rock),f=new J,p=new J("#5f583d"),v=new J("#4d4a33"),g=new J("#B9A478").lerp(h,.35),m=this.o.mood==="snow",E=Object.keys(this.o.cells).filter(S=>this.o.cells[S]==="f").map(S=>ye(...S.split(",").map(Number)));for(let S=0;S<a.count;S++){let y=a.getX(S),M=a.getZ(S),x=this.h(y,M);a.setY(S,x);let _=.12,T=Math.hypot(this.h(y+_,M)-x,this.h(y,M+_)-x)/_,b=ri(y*.8+20,M*.8,4),A=ri(y*3.1,M*3.1+8,3);f.copy(h).lerp(d,Rt(.62-c.gAmt*.42,.78-c.gAmt*.3,b*.75+A*.3)*.92),f.lerp(g,ce(x*1.6,0,.5)*(m?0:1)),f.lerp(u,Rt(.62,1.25,T+(A-.5)*.35)*.8);for(let[L,N]of E){let B=Math.hypot(y-L,M-N);B<.8&&f.lerp(v,(1-Rt(.25,.8,B))*.42)}for(let[L,N]of this.pools){let B=Math.hypot(y-L,M-N);B<.95&&f.lerp(p,(1-Rt(.42,.9,B))*.5)}let P=Math.abs(M-(Xe+Math.sin(y*.5)*.5+(A-.5)*.35));P<.6&&!m&&f.lerp(new J("#b59b6c"),(1-Rt(.15,.6,P))*.45),this.o.siege&&y>8.6&&y<13.5&&M>-1&&M<7&&f.lerp(new J("#a99a79"),.6);let C=.86+A*.3;l[S*3]=f.r*C,l[S*3+1]=f.g*C,l[S*3+2]=f.b*C}o.setAttribute("color",new _e(l,3)),o.computeVertexNormals();let w=new Xt(o,Fl(22,this.o.mood==="snow"?.38:.85));w.receiveShadow=!0,this.S.add(w)}water(){if(!this.pools.length)return;let t=new Ne(1.9,1.9,1,1);t.rotateX(-Math.PI/2);let e=this.o.mood==="snow",i={uTime:this.env.uTime,uFog:this.env.uFog,uFr:this.env.uFr,uSky:{value:new J(this.M.sky).lerp(new J("#cfe0ea"),.55)},uL:{value:this.sd},uCam:{value:this.cam.position},uIce:{value:e?1:0},uRain:{value:this.wx.k==="rain"?1:0}},n=new pe({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 vW; varying float vF; varying vec2 vC; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vW=w.xyz; vC=position.xz; vec4 mv=viewMatrix*modelMatrix*w; vF=-mv.z; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform float uTime; uniform vec3 uFog; uniform vec2 uFr; uniform vec3 uSky; uniform vec3 uL; uniform vec3 uCam; uniform float uIce; uniform float uRain; varying vec3 vW; varying float vF; varying vec2 vC; ${qi}
   void main(){ vec2 p=vW.xz; float e=length(vC)+(n(p*2.6+vec2(4.,0.))-.5)*.22+(n(p*9.)-.5)*.05; float dep=1.-smoothstep(.12,.60,e); float a=smoothstep(.62,.55,e); if(a<.01) discard;
    vec2 g=gr(p*4.+vec2(uTime*.22,uTime*.1))*.6+gr(p*9.-vec2(uTime*.2,-uTime*.26))*.4; if(uRain>.5) g+=gr(p*22.+uTime*6.)*.5; g*=(1.-uIce)*.22; vec3 N=normalize(vec3(-g.x,1.,-g.y)), V=normalize(uCam-vW); vec3 R=reflect(-V,N); float fr=.06+.7*pow(1.-max(dot(N,V),0.),3.); vec3 sky=mix(uSky*.95,uSky*.5,clamp(R.y,0.,1.)); vec3 c=mix(vec3(.17,.17,.085),vec3(.028,.062,.05),dep); c=mix(c,sky,clamp(fr+.12,0.,.8)); float sp=pow(max(dot(normalize(uL*vec3(1.,1.,-1.)*vec3(1.,1.,1.)+V),N),0.),260.); c+=vec3(1.,.9,.7)*sp*.8;
    float ck=smoothstep(.035,.0,abs(n(p*6.)-.5)); c=mix(c,mix(vec3(.42,.56,.64)+.08*n(p*3.),vec3(.86,.93,.97),ck*.6),uIce*.9); c=mix(c,vec3(.62,.66,.6),smoothstep(.50,.57,e)*.22); float f=smoothstep(uFr.x,uFr.y,vF); gl_FragColor=vec4(mix(c,uFog,f),a*mix(.62,.96,dep));
   #include <colorspace_fragment>
   }`}),s=new _i(t,n,this.pools.length);this.pools.forEach(([o,a],l)=>s.setMatrixAt(l,O(o,-.05,a))),s.renderOrder=1,s.frustumCulled=!1,this.S.add(s)}sway(t,e){let i=this.env.uTime;return t.onBeforeCompile=n=>{n.uniforms.uTime=i,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip=vec3(instanceMatrix[3]); float sw=sin(uTime*1.7+ip.x*1.3+ip.z*.9)*.6+sin(uTime*3.1+ip.x*2.7)*.4; transformed.x+=sw*${e}*position.y*position.y; transformed.z+=sw*${e}*.4*position.y;
#endif`)},t}leafTex(t){let e=Ge(t+4);return Nx(128,128,(i,n,s)=>{let o=t?120:150;for(let a=0;a<o;a++){let l=e()*6.28,c=Math.sqrt(e())*(t?50:46),h=64+Math.cos(l)*c,d=64+Math.sin(l)*c*(t?.9:.72),u=120+e()*135|0;if(i.strokeStyle=i.fillStyle=`rgb(${u},0,0)`,t)i.beginPath(),i.ellipse(h,d,4+e()*5,2.4+e()*2.6,e()*3,0,7),i.fill();else{let f=6+e()*8;i.lineWidth=1.5+e()*1.6;for(let p=-2;p<=2;p++)i.beginPath(),i.moveTo(h,d),i.lineTo(h+Math.sin(p*.42)*f,d-Math.cos(p*.42)*f),i.stroke()}}},[255,255,255])}crown(t,e,i){let n=[],s=[],o=[],a=[],l=new Je,c=new ai,h=new F,d=new F,u=new J;for(let[p,v,g,m,E,w,S,y]of t)for(let M=0;M<S;M++){let x=i()*6.28,_=i()*1.7-.7,T=Math.sqrt(Math.max(0,1-_*_)),b=Math.cos(x)*T,A=_,P=Math.sin(x)*T,C=.72+i()*.3;c.set(-.75+(i()-.5)*1,(i()-.5)*1.2,(i()-.5)*1.2),l.setFromEuler(c),u.set(e[i()*e.length|0]).multiplyScalar(.72+.42*(A*.5+.5)+i()*.12),this.o.mood==="snow"&&A>-.15&&u.lerp(new J("#f4f7f8"),ce(.3+A*.6,0,.78));let L=y*(.8+i()*.45),N=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[B,U]of N)h.set(B*L,U*L,0).applyQuaternion(l),n.push(p+b*m*C+h.x,v+A*E*C+h.y,g+P*w*C+h.z),d.set(b,A*.9+.75,P).normalize(),s.push(d.x,d.y,d.z),o.push(u.r,u.g,u.b),a.push(B*.5+.5,U*.5+.5)}let f=new fe;return f.setAttribute("position",new Pt(n,3)),f.setAttribute("normal",new Pt(s,3)),f.setAttribute("color",new Pt(o,3)),f.setAttribute("uv",new Pt(a,2)),f}pine(t){let e=Ge(t),i=.24,n=[[0,0,0],[i*(e()-.5),.3,.03],[i*1.5*(e()-.5),.58,i*(e()-.5)],[i*1.2*(e()-.5),.92,0]].map(c=>new F(...c)),s=new Ws(n),o=[{g:new Zs(s,9,.028,6),c:"#6b553d"}],a=[],l=6;for(let c=0;c<l;c++){let h=.4+c/(l-1)*.6,d=s.getPoint(Math.min(1,h)),u=c*2.3+e(),f=(1-h*.8)*.34,p=d.x+Math.cos(u)*f,v=d.z+Math.sin(u)*f,g=d.y+.02,m=1.2-h*.6;if(a.push([p,g,v,.2*m,.05*m,.17*m,this.mob?9:15,.105*m]),f>.08){let E=new Xs(new F(d.x,d.y-.07,d.z),new F(p,g-.02,v));o.push({g:new Zs(E,1,.012,4),c:"#6b553d"})}}return[An(o),this.crown(a,["#6d7a57","#596448","#7c8660"],e),0]}broad(t){let e=Ge(t),i=[{g:new Fe(.02,.042,.46,6),c:"#735A3E",m:O(0,.22,0,0,0,.06)}],n=[];for(let s=0;s<6;s++){let o=s*2.4,a=s?.15:0;n.push([Math.cos(o)*a,.56+(e()-.4)*.17,Math.sin(o)*a,.15,.12,.15,this.mob?9:15,.085])}return[An(i),this.crown(n,this.sea==="\uAC00\uC744"?["#c0702f","#d19a3a","#a84f2a","#c98a35"]:this.sea==="\uBD04"?["#ecc3c8","#f3dcdb","#dfa7b0","#b7bd84"]:["#8d9760","#7b8752","#9a9f63"],e),1]}flora(){let t=this.rnd,e=this.o,i=this.S,n=e.mood,s=n==="snow",o=()=>{let b=this.sway(new je({vertexColors:!0}),.018);return s&&(b.color=new J("#dfe6ea")),b},a=[[],[],[],[]],l=(b,A,P,C)=>a[C].push([b,A,P]);this.cellTrees={};for(let b in e.cells)if(e.cells[b]==="f"){let[A,P]=ye(...b.split(",").map(Number)),C=3+(t()<.35?1:0);for(let L=0;L<C;L++){let N=Math.PI*(1+(L+.5)/C)+(t()-.5)*.3+(L===C-1?1.9:0),B=.3+t()*.16,U=t()<.68;l(A+Math.cos(N)*B,P+Math.sin(N)*B*.9,U?.72+t()*.28:.78+t()*.3,U?t()<.5?0:1:t()<.5?2:3)}}let c=this.mob?130:300,h=n==="waste"?.35:n==="forest"?1.5:1;for(let b=0,A=0;b<c*h&&A<4e3;A++){let P=ii+(t()-.5)*36,C=Xe+(t()-.62)*26,L=Math.max(-.9-P,0,P-12.5),N=Math.max(-1-C,0,C-7);if(Math.hypot(L,N)<=.15||C>7&&C<9.5&&Math.abs(P-ii)<5&&t()<.85||e.siege&&P>8&&C>-2.6&&C<9||ri(P*.35+3,C*.35)<.46&&t()<.8)continue;let U=t()<.72;l(P,C,(U?.85:.9)+t()*.55,U?t()<.5?0:1:t()<.5?2:3),b++}let d=this.sea,u=[],f=s?"pineS":"pine",p=s?"winter":d==="\uBD04"?"spring":d==="\uAC00\uC744"?"autumn":"green",v=this.wx.k==="rain"?.82:this.wx.k==="fog"?.92:1.06;a.forEach((b,A)=>b.forEach(([P,C,L])=>u.push([P,this.h(P,C)-.015,C,A<2?f:p,t()*3|0,L*(A<2?.158:.15),v*(s?.86:1)*(.86+t()*.26),t()<.5])));let g={el:this.el,uRt:this.env.uR,uTime:this.env.uTime,uTint:this.env.uTint,uFog:this.env.uFog,uFr:this.env.uFr,uPos:this.uPos};i.add(hn(u,{...g,map:Pi("art/n_trees.webp"),sun:this.sd,sway:.012*(this.wx.k==="wind"?3:1)}));let m=[],E=(this.mob?520:1250)*(.35+this.M.gAmt)|0;for(let b=0;b<E*8&&m.length<E;b++){let A=ii+(t()-.5)*24,P=Xe+(t()-.55)*17;if(ri(A*.9+20,P*.9,3)<.4+t()*.18||e.siege&&A>7.5&&A<13&&P>-1&&P<7)continue;let C=this.h(A,P);C<-.04||m.push([A,C-.01,P,"grass",t()<.8?t()<.5?0:1:2,.19+t()*.13,.52+t()*.28,t()<.5])}for(let[b,A]of this.pools)for(let P=0;P<13;P++){let C=t()*6.28,L=.52+t()*.16,N=b+Math.cos(C)*L,B=A+Math.sin(C)*L;m.push([N,Math.max(-.06,this.h(N,B))-.01,B,"grass",3,.24+t()*.14,.58+t()*.24,t()<.5])}let w=new J(this.M.grass).lerp(new J(s?"#a8935e":"#c9b98a"),s?.75:.3),S=1/Math.max(w.r,w.g,w.b);i.add(hn(m,{...g,map:Pi("art/n_grassclump.webp"),uTint:{value:new F(w.r*S,w.g*S,w.b*S).multiplyScalar(s?.95:v)},sway:.1}));let y=new Gi(1,1),M=y.attributes.position;for(let b=0;b<M.count;b++){let A=.7+.55*oi(M.getX(b)*1.8+4,M.getZ(b)*1.8+M.getY(b)*2);M.setXYZ(b,M.getX(b)*A,M.getY(b)*A*.7,M.getZ(b)*A)}y.computeVertexNormals();let x=this.mob?70:150,_=new _i(y,new je({color:this.M.rock,flatShading:!0}),x);for(let b=0;b<x;b++){let A,P,C;do A=ii+(t()-.5)*26,P=Xe+(t()-.58)*18;while(e.siege&&A>7.4&&A<13&&P>-1&&P<7);C=A>-.5&&A<12&&P>-.5&&P<6.6?.025+t()*.055:t()*t()*.34+.05,_.setMatrixAt(b,O(A,this.h(A,P)-C*.08,P,t(),t()*6,t(),C,C,C))}_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,i.add(_);function T(b){return b}}props(){let t=this.rnd,e="#5d4a34",i=[],n=(w,S)=>this.h(w,S),s=(w,S)=>{let y=n(w,S);i.push({g:new On(.13,.018,5,14),c:e,m:O(w,y+.05,S,1.25,t()*3,0)});for(let M=0;M<4;M++)i.push({g:new kt(.25,.014,.014),c:e,m:new Jt().multiplyMatrices(O(w,y+.05,S,1.25,.5,0),O(0,0,0,0,0,M*.785))})},o=(w,S)=>{let y=n(w,S),M=.35+t()*.25;i.push({g:new Fe(.007,.009,M,4),c:"#6a5238",m:O(w,y+M*.38,S,(t()-.5)*.9,0,(t()-.5)*.9)})},a=(w,S)=>i.push({g:new Fe(.09,.09,.018,10),c:t()<.5?"#6b3a30":"#4b4a3f",m:O(w,n(w,S)+.03,S,.25,0,.2)}),l=(w,S)=>{let y=n(w,S);i.push({g:new kt(.5,.04,.28),c:e,m:O(w,y+.13,S,.05,.6,.28)},{g:new kt(.5,.12,.02),c:"#4f3f2c",m:O(w+.07,y+.19,S+.1,.05,.6,.28)}),s(w+.3,S-.1)},c=()=>{let w,S;do w=-.8+t()*13.4,S=-.9+t()*8;while(this.o.siege&&w>7.3);return[w,S]};for(let w=0;w<14;w++)o(...c());for(let w=0;w<5;w++)a(...c());s(...c()),l(-.95,.2),this.o.siege||l(12.9,5.4),l(3.2,7.25);let h=this.o.color(this.o.aO??1),d=(w,S,y)=>i.push({g:w,c:S,m:y});this.camp=[];let u=(w,S,y,M)=>{let x=n(w,S),_=new Mi(.42*y,.52*y,4,1);_.rotateY(Math.PI/4),d(_,"#dccfae",O(w,x+.42*y,S,0,.15,0,1.2,.9,1)),d(new kt(.6*y,.24*y,.5*y),"#c4b591",O(w,x+.11*y,S,0,.15,0)),d(new kt(.61*y,.045*y,.51*y),M,O(w,x+.055*y,S,0,.15,0)),d(new kt(.16*y,.18*y,.02),"#3a2d22",O(w+.02,x+.08*y,S+.255*y,0,.15,0)),d(new Fe(.008,.01,.3*y,4),"#4a3a26",O(w,x+.74*y,S))},f=(w,S,y)=>{let M=n(w,S);d(new Fe(.012,.018,.42,5),"#6b5236",O(w,M+.13,S,y*.7,0,.75)),d(new Fe(.012,.018,.42,5),"#5d462d",O(w,M+.13,S,-y*.7,0,-.75))},p=(w,S,y,M)=>{let x=Math.ceil(Math.hypot(y-w,M-S)/.24);for(let T=0;T<=x;T++)f(Ut(w,y,T/x),Ut(S,M,T/x),(T%2?1:-1)*.4);let _=n((w+y)/2,(S+M)/2);d(new Fe(.014,.014,Math.hypot(y-w,M-S)+.2,5),"#6b5236",new Jt().multiplyMatrices(O((w+y)/2,_+.13,(S+M)/2,0,Math.atan2(-(M-S),y-w),0),O(0,0,0,0,0,Math.PI/2)))};for(let[w,S,y]of[[-1.6,1.5,1],[-2.3,2.7,1.15],[-1.7,4,1],[-2.7,.6,.9],[-2.9,4.6,.95],[-2,5.6,.9],[-3.3,1.9,1],[-3.4,3.4,1]])u(w,S,y,h);this.camp.push([-1.25,2.75],[-2,4.85],[-1.35,.75]),p(-1,-.5,-1,.9),p(-1.05,5,-.9,6.4);for(let w=0;w<4;w++)f(-1.2+w*.05,1.9+w*.5,.4);let v=(w,S,y,M,x)=>{let _=n(w,S);d(new kt(.52*y,.3*y,.4*y),"#a8926a",O(w,_+.13*y,S,0,M)),d(this.roof(.8*y,.66*y,.26*y,x).g,x,O(w,_+.28*y,S,0,M)),d(new kt(.11*y,.2*y,.02),"#4a3626",new Jt().multiplyMatrices(O(w,_+.1*y,S,0,M),O(0,0,.205*y)))},g=(w,S,y)=>d(new Mi(.13*y,.26*y,8),"#c9a555",O(w,n(w,S)+.11*y,S)),m=(w,S,y,M,x)=>{let _=this.sea==="\uACA8\uC6B8"?["#8d8470","#c9c6bb"]:this.sea==="\uAC00\uC744"?["#7d6238","#d3a63f"]:this.sea==="\uBD04"?["#6f5a3a","#8fae55"]:["#5f5233","#6f8f3e"],T=O(w,0,S,0,y),b=Math.round(x/.13);for(let A=0;A<b;A++){let P=(A+.5)/b*x-x/2,C=Math.max(2,Math.round(M/.5));for(let L=0;L<C;L++){let N=(L+.5)/C*M-M/2,B=new F(N,0,P).applyMatrix4(T),U=n(B.x,B.z);d(new kt(M/C+.02,.05,.115),_[0],O(B.x,U,B.z,0,y)),d(new kt(M/C-.03,.075,.05),_[1],O(B.x,U+.035,B.z,0,y))}}};if(this.o.siege){v(1.6,-1.8,1,.2,"#6b5b48"),v(2.6,-2.2,1.1,-.15,"#75634c"),v(3.5,-1.75,.9,.35,"#655646"),m(5.2,-2,.05,2,1.1),g(4.05,-1.5,1.2),g(1,-1.5,1);for(let[w,S]of[[-.65,1.2],[-.7,4.9]]){let y=n(w,S);d(new kt(.34,.05,.9),"#5d4a34",O(w,y+.12,S,0,1.4,0)),d(new kt(.03,.03,1.5),"#6b5236",O(w,y+.28,S,-.35,1.4,0))}}else{v(3.1,-1.9,1.1,.3,"#6b5b48"),v(4.2,-2.3,1,-.2,"#75634c"),v(5.1,-1.8,.9,.1,"#655646"),v(9.7,-2.1,1,.4,"#6b5b48"),m(6.9,-2.2,.1,2.2,1.1);for(let[w,S,y]of[[13.6,1.5,1],[14.3,2.7,1.1],[13.7,4,1],[14.9,1.1,.9],[15,4.3,.95]])u(w,S,y,this.o.color(this.o.dO));this.camp.push([13.2,2.7]),p(12.8,-.3,12.8,1),p(12.8,5,12.8,6.4)}m(1.8,7.7,.04,2.4,1),m(5.3,7.9,-.05,2.6,1.1),g(3.5,7.6,1.3),g(3.8,7.9,1),this.o.siege||(m(9.2,7.7,.05,2.3,1),v(11.4,7.6,1,.2,"#75634c"));let E=new Xt(An(i),new je({vertexColors:!0,side:Ee}));E.castShadow=E.receiveShadow=!0,this.S.add(E)}roof(t,e,i,n){let s=new fe,o=t/2,a=e/2,l=.07,c=[],h=6,d=f=>{let p=1-Math.pow(f,.62)*.92,v=i*f+(f===0?l*.4:0),g=1-(1-p)*.5;return[[-o*p,v,-a*g],[o*p,v,-a*g],[o*p,v,a*g],[-o*p,v,a*g]]};for(let f=0;f<h;f++){let p=d(f/h),v=d((f+1)/h);for(let g=0;g<4;g++){let m=(g+1)%4;c.push(...p[g],...v[g],...p[m],...p[m],...v[g],...v[m])}}let u=d(1);return c.push(...u[0],...u[3],...u[1],...u[1],...u[3],...u[2]),s.setAttribute("position",new Pt(c,3)),s.computeVertexNormals(),{g:s,c:n}}flagMesh(t,e,i){let n=ms(128,96,(u,f,p)=>{u.fillStyle=t,u.fillRect(0,0,f,p),u.strokeStyle="rgba(247,241,228,.75)",u.lineWidth=5,u.strokeRect(5,5,f-10,p-10),e&&(u.fillStyle="#f7f1e4",u.font="bold 62px 'Noto Serif KR',serif",u.textAlign="center",u.textBaseline="middle",u.fillText(e,f/2,p/2+4))}),s=new Ne(.42*i,.3*i,10,1);s.translate(.21*i,0,0);let o=new je({map:n,side:Ee}),a=this.env.uTime,l=Math.random()*6;o.onBeforeCompile=u=>{u.uniforms.uTime=a,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.z+=sin(position.x*11.-uTime*6.+${l.toFixed(2)})*.05*position.x/${(.42*i).toFixed(2)}; transformed.y+=sin(position.x*7.-uTime*4.)*.015;`)},o.customProgramCacheKey=()=>"flag"+l.toFixed(2)+i;let c=new $e,h=new Xt(s,o);h.position.y=.82*i,h.castShadow=!0;let d=new Xt(new Fe(.009*i,.012*i,1*i,5),new je({color:"#4a3a26"}));return d.position.y=.5*i,d.castShadow=!0,c.add(d,h),c.cloth=h,c}banner(t){let[e,i]=ye(...t.split(",").map(Number)),n=this.hillFlag=this.flagMesh("#8f8468","\u4E18",1.25);n.position.set(e+.36,this.h(e+.36,i-.22)-.03,i-.22),this.S.add(n)}setHill(t){if(!this.hillFlag||this._hc===t)return;this._hc=t;let e=this.hillFlag.position.clone();this.S.remove(this.hillFlag),this.hillFlag=this.flagMesh(t||"#8f8468","\u4E18",1.25),this.hillFlag.position.copy(e),this.S.add(this.hillFlag)}castle(){let t=this.S,e=Ge(5),i=ms(256,256,(_,T,b)=>{_.fillStyle="#7b705c",_.fillRect(0,0,T,b);for(let A=0;A<8;A++)for(let P=-1;P<5;P++){let C=.86+e()*.28;_.fillStyle=`rgb(${156*C|0},${143*C|0},${118*C|0})`,_.fillRect(P*64+A%2*32+2,A*32+2,60,28),_.fillStyle="rgba(247,235,205,.18)",_.fillRect(P*64+A%2*32+2,A*32+2,60,4)}for(let A=0;A<60;A++)_.fillStyle=`rgba(70,72,50,${e()*.22})`,_.beginPath(),_.ellipse(e()*T,e()*b,4+e()*16,3+e()*22,0,0,7),_.fill()},1),n=new je({map:i}),s=8.25,o=this.WH=.62,a=.72,l=(_,T,b,A,P,C)=>{let L=new kt(_,T,b),N=L.attributes.uv,B=L.attributes.normal;for(let V=0;V<N.count;V++){let G=Math.abs(B.getX(V))>.5?b:_,q=Math.abs(B.getY(V))>.5?b:T;N.setXY(V,N.getX(V)*G*1.1,N.getY(V)*q*1.1)}let U=new Xt(L,n);return U.position.set(A,P,C),U.castShadow=U.receiveShadow=!0,t.add(U),U},c=-5.5,h=11.5,d=2.15,u=3.92;l(a,o+.3,d-c,s,o/2-.15,(c+d)/2),l(a,o+.3,h-u,s,o/2-.15,(u+h)/2);for(let _=c;_<h;_+=.26)_>d-.1&&_<u-.1||l(.1,.15,.15,s-a/2+.05,o+.07,_);l(a+.22,.98,.3,s,.42,d-.02),l(a+.22,.98,.3,s,.42,u+.02),l(a+.22,.24,u-d+.3,s,.94,(d+u)/2);for(let _=d;_<=u;_+=.24)l(.09,.13,.14,s-a/2-.06,1.12,_);let f=[],p="#5a5148",v="#6e3a2c",g=(_,T,b)=>f.push({g:_,c:T,m:b}),m=(d+u)/2;g(new kt(.5,.36,1.25),"#8a7a5c",O(s,1.24,m));for(let _ of[-.6,-.2,.2,.6])g(new Fe(.03,.03,.38,6),v,O(s-.3,1.24,m+_));let E=this.roof(1.05,1.85,.34,p);g(E.g,p,O(s,1.42,m)),g(new kt(.05,.05,1.05),"#4d3d2e",O(s,1.77,m));for(let _ of[ye(8,1)[1]-.55,ye(8,6)[1]+.62])l(a+.3,1,.85,s,.4,_),g(new kt(.55,.3,.55),"#8a7a5c",O(s,1.05,_)),g(this.roof(1,1,.32,p).g,p,O(s,1.2,_));let w=[[10.6,-1.6,.9],[12.9,-.9,1.1],[13.6,1.6,1.2],[13.4,4.4,1],[12.6,7.6,1.1],[10.4,8,.9],[15.4,2.9,1.7],[15.2,-1.6,1.1],[15.6,6.4,1.2],[11.7,-3.1,1],[11.6,.2,.7],[11.9,6.1,.75],[14.4,-3.2,1.1],[17.2,.6,1.2],[17.4,4.9,1.3],[13.9,9.2,1.1],[9.7,-2.7,.7],[9.6,9,.75],[16.8,8.4,1.1]];for(let[_,T,b]of w){let A=this.h(_,T);g(new kt(.7*b,.42*b,1*b),"#a08e6c",O(_,A+.2*b,T)),g(new kt(.72*b,.05*b,1.02*b),v,O(_,A+.4*b,T)),g(this.roof(1.08*b,1.42*b,.34*b,p).g,(_*7|0)%2?"#5d554b":"#66594a",O(_,A+.42*b,T))}let S=new je({vertexColors:!0,side:Ee});S.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <color_fragment>",`#include <color_fragment>
 if(diffuseColor.r<.16&&diffuseColor.g>.06){ float w=.5+.5*sin((abs(vNormal.x)>abs(vNormal.z)?vWp.z:vWp.x)*95.); float hh=.5+.5*sin(vWp.y*120.); diffuseColor.rgb*=.62+.6*w*(.75+.25*hh); }`)};let y=new Xt(An(f),S);y.castShadow=y.receiveShadow=!0,t.add(y);let M=ms(128,128,(_,T,b)=>{_.fillStyle="#5a3a28",_.fillRect(0,0,T,b);for(let A=0;A<6;A++)_.fillStyle="rgba(0,0,0,.28)",_.fillRect(A*22,0,2,b);_.fillStyle="#3b3a34";for(let A of[18,60,102])_.fillRect(0,A,T,9);_.fillStyle="#c6a559";for(let A=10;A<T;A+=22)for(let P of[22,64,106])_.beginPath(),_.arc(A,P,3,0,7),_.fill()});this.doors=[-1,1].map(_=>{let T=new $e,b=(u-d-.28)/2,A=new Xt(new kt(.09,.8,b),new je({map:M}));return A.position.set(0,.4,-_*b/2),A.castShadow=A.receiveShadow=!0,T.add(A),T.position.set(s-.12,0,m+_*b),T.s=_,t.add(T),T});let x=_=>{let T=this.flagMesh(this.o.color(this.o.dO),"",1.1);T.position.set(s,1.72,m+_),t.add(T)};x(-.45),x(.45)}burn(t){if(!this.o.siege||!this.fire)return;let e=this.fireSpots,i=this.env.uTime.value;for(let n=0;n<t&&this.fireN<e.length;n++){let[s,o,a,l]=e[this.fireN++];this.fire.add(s,o,a,l,i+n*.16+Math.random()*.2)}this.glow||(this.glow=new as("#ff8a3a",0,9,1.4),this.glow.position.set(8.6,1.7,3),this.S.add(this.glow)),this.glowK=Math.min(1,this.fireN/12)}gateHit(){if(this.burn(2),!this.doors)return;let t=this.now;this.tweens.push(e=>{let i=(e-t)/420,n=i<1?Math.sin(i*28)*(1-i)*.05:0;return this.doors.forEach(s=>s.rotation.y=n*s.s),i<1})}gateBreak(){if(this.burn(8),!this.doors)return;let t=this.now;this.tweens.push(e=>{let i=ce((e-t)/650,0,1),n=i*i;return this.doors.forEach(s=>{s.rotation.y=-s.s*n*1,s.rotation.z=-n*1.42,s.position.y=.05*n}),i<1})}hexes(){let t=[],e=[],i=[];this.cellV=[];let n=l=>Math.PI/6+l*Math.PI/3,s=1/Math.sqrt(3),o=0;for(let l=0;l<jd;l++)for(let c=0;c<Bl;c++){let[h,d]=ye(c,l),u=this.o.siege&&this.o.cells[c+","+l]==="W",f=o,p=(w,S)=>(u?this.WHv():this.hxY?this.hxY(w,S):this.h(w,S))+.022,v=(w,S)=>(e.push(w,p(w,S),S),o++),g=v(h,d),m=[.45,.86,.86,.95].map(w=>{let S=[];for(let y=0;y<6;y++)for(let M=0;M<3;M++){let x=n(y),_=n(y+1),T=M/3;S.push(v(h+s*w*Ut(Math.cos(x),Math.cos(_),T),d+s*w*Ut(Math.sin(x),Math.sin(_),T)))}return S}),E=18;for(let w=0;w<E;w++){let S=(w+1)%E;i.push(g,m[0][S],m[0][w]);for(let[y,M]of[[0,1],[2,3]])i.push(m[y][w],m[y][S],m[M][w],m[y][S],m[M][S],m[M][w])}this.cellV.push({s:f,fill:37,all:o-f})}let a=new fe;a.setAttribute("position",new Pt(e,3)),this.hc=new _e(new Float32Array(o*4),4),this.hc.setUsage(qn),a.setAttribute("color",this.hc),a.setIndex(i),this.hm=new Xt(a,new li({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ee,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.hm.renderOrder=2,this.hm.frustumCulled=!1,this.S.add(this.hm)}WHv(){return .62}paint(t){let e=this.constructor.HL;this.cellV.forEach((i,n)=>{let s=n%Bl+","+Math.floor(n/Bl),o=this.hlS&&this.HLS[t[s]]||e[t[s]]||e._;for(let a=0;a<i.all;a++){let c=a<i.fill?o[0]:o[1];this.hc.array.set(c,(i.s+a)*4)}}),this.hc.needsUpdate=!0}addUnit(t){let e=this.mob,i=t.type==="cav",n=i?e?4:6:e?8:12,s=i?e?2:3:4,o=Math.ceil(n/s),a=Ge(t.id.charCodeAt(0)*31+t.id.charCodeAt(1)*7+3),l=[];for(let f=0;f<n;f++){let p=f%s,v=Math.floor(f/s),g=Math.min(s,n-v*s);l.push({a:(p-(g-1)/2)*(i?.34:.215)+(a()-.5)*.06,b:(v-(o-1)/2)*(i?.38:.26)*-1+(a()-.5)*.06,ph:a()*10,k:.95+a()*.1,d:a(),alive:!0})}let c=t.oid+t.type;if(!this.flocks[c]){let f=this.flocks[c]=new Ah(Fx(t.oid,t.type,this.o.imgUrl),170,{...this.env,team:new J(this.o.color(t.oid)).lerp(new J("#777777"),.3),line:new J(this.o.color(t.oid)).lerp(new J("#0d0a08"),.8)});this.S.add(f.sh,f.body)}let[h,d]=ye(t.x,t.y),u=this.units[t.id]={s:t,key:c,men:l,x:h,z:d,face:t.face,fa:t.face*Math.PI/3,mode:"idle",t0:0,off:[0,0],flag:null,cav:i,size:i?1.3:t.type==="bow"?.95:1.19,foot:i?.094:.05};u.flag=this.flagMesh(this.o.color(t.oid),t.hero?"\u5C07":"",t.hero?1.12:.8),this.S.add(u.flag);{let f=new zr(.5,32);f.rotateX(-Math.PI/2);let p=u.base=new Xt(f,new li({color:this.o.color(t.oid),transparent:!0,opacity:.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30}));p.renderOrder=2,this.S.add(p);let v=new $r(.455,.52,40);v.rotateX(-Math.PI/2);let g=new Xt(v,new li({color:new J(this.o.color(t.oid)).multiplyScalar(1.25),transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-34}));g.renderOrder=2,g.position.y=.004,p.add(g)}return u}ground0(t,e,i){return this.o.siege&&t>7.86&&t<8.64?Math.abs(e-3.035)>.9?this.WHv():.02:this.h(t,e)}sync(t,e,i){for(let n of t){let s=this.units[n.id];if(!s){if(n.n<=0)continue;s=this.addUnit(n)}if(!s.walking&&n.n>0){let[c,h]=ye(n.x,n.y);Math.hypot(c-s.x,h-s.z)>.01&&(s.rout0!==n.routed&&n.routed?this.glide(s,c,h,520):this.o.phase&&this.o.phase()==="deploy"?this.glide(s,c,h,260):this.glide(s,c,h,420))}s.rout0=n.routed,s.face=n.face;let o=n.n<=0?0:Math.max(1,Math.ceil(s.men.length*n.n/n.n0)),a=s.men.filter(c=>c.alive).length,l=s.men.filter(c=>c.alive).sort((c,h)=>h.b-c.b+(c.d-h.d)*.25);for(;a>o;){let c=l.shift();c.alive=!1,a--,this.fall(s,c)}n.n<=0&&!s.gone&&(s.gone=!0,this.S.remove(s.flag),this.S.remove(s.base)),s.cur=e===n,s.sel=i===n}}glide(t,e,i,n){let s=t.x,o=t.z,a=this.now;t.walking=!0,t.mode="walk",this.tweens.push(l=>{let c=ce((l-a)/n,0,1);return t.x=Ut(s,e,c),t.z=Ut(o,i,c),c>=1&&(t.walking=!1,t.mode==="walk"&&(t.mode="idle")),c<1})}walk(t,e,i,n){let s=this.units[t.id];if(!s)return n();let o=[[s.x,s.z],...e.map(h=>ye(...h.split(",").map(Number)))],a=this.now,l=i*e.length;s.walking=!0,s.mode="walk";let c=-1;this.tweens.push(h=>{let d=ce((h-a)/l,0,1)*(o.length-1),u=Math.min(o.length-2,Math.floor(d)),f=d-u;return s.x=Ut(o[u][0],o[u+1][0],f),s.z=Ut(o[u][1],o[u+1][1],f),s.face=(Math.round(Math.atan2(-(o[u+1][1]-o[u][1]),o[u+1][0]-o[u][0])/(Math.PI/3))%6+6)%6,Math.random()<(s.cav?.7:.3)&&this.puff(s.x+(Math.random()-.5)*.6,s.z+(Math.random()-.5)*.4,s.cav?2:1,this.M.dirt,.9),c!==u&&(c=u),d>=o.length-1?(s.walking=!1,s.mode="idle",n(),!1):!0})}fall(t,e){let i=this.manPos(t,e);this.dead.length>(this.mob?60:140)&&this.dead.shift(),this.dead.push({key:t.key,x:i[0]+(Math.random()-.5)*.3,y:i[1],z:i[2]+(Math.random()-.5)*.24,t0:this.now+e.d*260,dir:(t.lastHit||1)*(e.d<.8?1:-1),flip:i[3],size:t.size*e.k,foot:t.foot,fr:7})}clash(t,e,i,n,s){let o=this.units[t.id],a=this.units[e.id];if(!o||!a)return s();let l=Math.hypot(a.x-o.x,a.z-o.z)||1,c=[(a.x-o.x)/l,(a.z-o.z)/l],h=this.now;o.mode="fight",a.mode=a.s.routed?"flee":"fight",o.dir=c,a.dir=[-c[0],-c[1]],a.lastHit=c[0]>=0?-1:1,o.fT=a.fT=h,o.lead=!0,a.lead=!1;let d=o.cav?.62:.42,u=!1;this.tweens.push(f=>{let p=(f-h)/i,v;p<.12?v=-.06*(p/.12):p<.36?v=Ut(-.06,d,Rt(.12,.36,p)):p<.74?v=d+Math.sin(p*40)*.015:v=d*(1-Rt(.74,1,p)),o.off=[c[0]*v,c[1]*v];let g=p>.36?(n?.26:.14)*(1-Rt(.62,1,p))*Rt(.36,.44,p):0;if(a.off=[c[0]*g,c[1]*g],p>.34&&!u){u=!0;let m=Ut(o.x,a.x,.62),E=Ut(o.z,a.z,.62);this.puff(m,E,n?16:9,this.M.dirt,1.3),this.ink(m,E,c,n?16:9),this.shake(n?.09:.045,n?220:140),s()}if(u&&p<.74&&Math.random()<.25){let m=Ut(o.x,a.x,.6)+(Math.random()-.5)*.5,E=Ut(o.z,a.z,.6)+(Math.random()-.5)*.5;Math.random()<.5?this.spark(m,E):this.puff(m,E,1,this.M.dirt,.8)}return p>=1?(o.off=[0,0],a.off=[0,0],o.mode=a.mode="idle",!1):!0})}ram(t,e){let i=this.units[t.id];if(!i)return e();let n=this.now,s=!1;i.mode="fight",i.fT=n,i.dir=[1,0],i.lead=!0,this.tweens.push(o=>{let a=(o-n)/680;return i.off=[a<.25?-.12*a/.25:a<.45?Ut(-.12,.3,Rt(.25,.45,a)):.3*(1-Rt(.55,1,a)),0],a>.45&&!s&&(s=!0,e()),a>=1?(i.off=[0,0],i.mode="idle",!1):!0})}arrows(t,e,i,n){let s=this.units[t.id],o=this.units[e.id];if(!s||!o)return n();s.mode="shoot",s.fT=this.now;let a=s.men.filter(h=>h.alive),l=this.mob?14:this.C?60:28,c=this.now+(this.C?230:150);for(let h=0;h<l;h++){let d=a[h%a.length],u=this.manPos(s,d),f=o.x+(Math.random()-.5)*.85,p=o.z+(Math.random()-.5)*.7;this.arr.push({hot:this.o.siege&&s.s.side!=="R"&&h%3===0,x0:u[0],y0:u[1]+.42,z0:u[2],x1:f,z1:p,y1:this.ground0(f,p)+.02,h:.7+Math.random()*.5+Math.hypot(f-u[0],p-u[2])*.14,t0:c+Math.random()*(this.C?280:150),T:i,stuck:0})}this.arr.length>420&&this.arr.splice(0,this.arr.length-420),setTimeout(()=>{this.dis||(o.lastHit=o.x>=s.x?-1:1,o.off=[0,0],this.puff(o.x,o.z,5,this.M.dirt,.8),this.o.siege&&s.s.side!=="R"&&this.fireN<7&&this.burn(1),n())},(this.C?390:150)+i+110),setTimeout(()=>{s.mode==="shoot"&&(s.mode="idle")},(this.C?390:150)+i+200)}manPos(t,e){let i=t.fa,n=Math.cos(i),s=-Math.sin(i),o=e.b*n-e.a*s,a=e.b*s+e.a*n,l=t.x+o+t.off[0],c=t.z+a*.92+t.off[1],h=this.ground0(l,c);return this.o.siege&&t.s&&this.o.cells[t.s.x+","+t.s.y]==="W"&&!t.walking&&(h=this.WHv()),[l,h,c,Math.cos(t.fa)<-.08?-1:1]}fxInit(){let t=this.fxN=this.mob?260:900,e=ms(64,64,c=>{let h=c.createRadialGradient(32,32,2,32,32,31);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.5,"rgba(255,255,255,.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=h,c.fillRect(0,0,64,64)}),i=new fe;this.pp=new Float32Array(t*3),this.pc=new Float32Array(t*4),this.ps=new Float32Array(t),i.setAttribute("position",new _e(this.pp,3)),i.setAttribute("aC",new _e(this.pc,4)),i.setAttribute("aS",new _e(this.ps,1)),this.pg=i,this.uPx={value:800};let n=new pe({transparent:!0,depthWrite:!1,uniforms:{map:{value:e},uPx:this.uPx},vertexShader:"attribute vec4 aC; attribute float aS; varying vec4 vC; varying vec2 vS; uniform float uPx; void main(){ vC=aC; vS=vec2(aS,fract(sin(aC.r*91.7+aC.a*0.+float(gl_VertexID)*7.13)*4373.1)); vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=aS*uPx/-mv.z; gl_Position=projectionMatrix*mv; if(aS>.3){ vec4 q=projectionMatrix*vec4(mv.xy,mv.z+min(1.1,aS*1.2),1.); gl_Position.z=q.z/q.w*gl_Position.w; } }",fragmentShader:`uniform sampler2D map; varying vec4 vC; varying vec2 vS; float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y); } float fb(vec2 p){ return n2(p)*.52+n2(p*2.1+3.)*.28+n2(p*4.3+7.)*.20; } void main(){ float a=texture2D(map,gl_PointCoord).r*texture2D(map,gl_PointCoord).a; vec3 k=vC.rgb; float big=smoothstep(.12,.26,vS.x); if(big>0.){ vec2 q=gl_PointCoord*3.2+vS.y*57.; float d=fb(q), e=fb(q+vec2(-.35,-.35)); float r=length(gl_PointCoord-.5)*2.; float s=smoothstep(1.,.25,r+(d-.5)*1.5)*smoothstep(.22,.62,d+.25*(1.-r)); a=mix(a,s*.85*smoothstep(1.,.62,r),big); k*=mix(1.,clamp(.92+(d-e)*2.4+(.5-gl_PointCoord.y)*.35,.55,1.45),big); } gl_FragColor=vec4(k,vC.a*a);
#include <colorspace_fragment>
}`}),s=new Fr(i,n);if(s.frustumCulled=!1,s.renderOrder=6,this.S.add(s),this.pt=[],this.pi=0,this.wx.k==="rain"){let c=Ox(this)?350:800,h=new Float32Array(c*6),d=.12;for(let p=0;p<c;p++){let v=Math.random()*19-3.5,g=Math.random()*6,m=Math.random()*12-3;h.set([v,g,m,v+d*.35,g+.34,m],p*6)}let u=new fe;u.setAttribute("position",new _e(h,3));let f=new Gs({color:"#dfe6e6",transparent:!0,opacity:.34,depthWrite:!1,fog:!1});this.rain=[0,3,6].map(p=>{let v=new Nr(u,f);return v.position.y=p,v.frustumCulled=!1,this.S.add(v),v}).slice(0,2)}for(let c=0;c<t;c++)this.pt.push(null);let o=An([{g:new kt(.2,.009,.009),c:"#3a2f22"},{g:new kt(.045,.035,.004),c:"#d8cdb4",m:O(-.08,0,0)},{g:new kt(.045,.004,.035),c:"#d8cdb4",m:O(-.08,0,0)},{g:new Mi(.011,.04,4),c:"#55504a",m:O(.11,0,0,0,0,-Math.PI/2)}]);this.arrM=new _i(o,new je({vertexColors:!0}),440),this.arrM.count=0,this.arrM.frustumCulled=!1,this.S.add(this.arrM),this.arr=[];let a=this.mob?26:60;this.amb=[];let l={dust:["#d9c49a",.05],leaf:["#7a5f35",.07],mist:["#d3d0b4",1.5],snow:["#ffffff",.06],petal:["#f1c9cf",.06]}[this.M.drift];for(let c=0;c<(this.M.drift==="mist"?a*.5:this.M.drift==="snow"?a*3:a);c++)this.amb.push({x:Math.random()*18-3,y:Math.random()*2.6,z:Math.random()*11-2,c:new J(l[0]),s:l[1]*(.6+Math.random()*.8),v:(.25+Math.random()*.5)*(this.wx.k==="wind"?4.5*this.wx.dir:1),p:Math.random()*6})}emit(t){this.pt[this.pi]=t,this.pi=(this.pi+1)%(this.fxN-this.amb.length-2)}puff(t,e,i,n,s){let o=this.ground0(t,e),a=new J(n);for(let l=0;l<i;l++)this.emit({x:t+(Math.random()-.5)*.5,y:o+.05,z:e+(Math.random()-.5)*.35,vx:(Math.random()-.5)*.5,vy:.15+Math.random()*.35,vz:(Math.random()-.5)*.3,g:0,c:a,s:.18*s,gs:.55*s,a:.42,t0:this.now,T:650+Math.random()*450})}ink(t,e,i,n){let s=this.ground0(t,e)+.28;for(let o=0;o<n;o++){let a=new J(o%3?"#4a1f18":"#8c2f24");this.emit({x:t,y:s+(Math.random()-.5)*.25,z:e,vx:i[0]*(.4+Math.random()*1.4)+(Math.random()-.5)*.7,vy:.4+Math.random()*1.1,vz:i[1]*(.4+Math.random())+(Math.random()-.5)*.7,g:4.2,c:a,s:.05+Math.random()*.05,gs:0,a:.9,t0:this.now,T:480})}}spark(t,e){let i=this.ground0(t,e)+.4;for(let n=0;n<3;n++)this.emit({x:t,y:i,z:e,vx:(Math.random()-.5)*2,vy:Math.random()*1.4,vz:(Math.random()-.5)*2,g:5,c:new J("#ffe2a0"),s:.045,gs:0,a:1,t0:this.now,T:230})}shake(t,e){matchMedia("(prefers-reduced-motion:reduce)").matches||(this.shk=t,this.shT=this.now+e,this.shD=e)}resize(){let t=this.host.clientWidth||10,e=this.host.clientHeight||10;this.w=t,this.hh=e,this.R.setSize(t,e,!1),this.cam.aspect=t/e;let i=Math.tan(ds.degToRad(17.5)),n=this.mob&&t<e*1.2?7.4:13.7,s=6.6*Math.sin(this.el)+1.7;this.d0=Math.max(n/(2*i*this.cam.aspect),s/(2*i))+.9,this.cam.updateProjectionMatrix(),this.uPx.value=e*this.R.getPixelRatio()/(2*i),this.fxN&&this.flocks&&this.cam.matrixWorld&&this.draw()}focus(t,e){if(!this.mob&&!e&&this.zoom<1.15)return;let[i,n]=ye(t.x,t.y),s=[ce(i+(this.mob?t.side==="R"?-1.1:t.side==="L"?1.1:0:0),2.6,9.2),ce(n*.45+Xe*.55,2,4.2)];this._f=s,this.zg||(this.goal=s)}view(t,e,i,n){this.goal=[e,i],this.zg=n,clearTimeout(this._vz),this._vz=setTimeout(()=>{this.zg=null,this.mob?this._f&&(this.goal=this._f):this.goal=this.zoom<1.15?[ii,Xe+.15]:null},t)}controls(){let t=this.R.domElement;t.style.touchAction="none";let e=new Map,i=0,n=0,s=!1,o=l=>{let c=t.getBoundingClientRect();return[l.clientX-c.left,l.clientY-c.top]};t.addEventListener("pointerdown",l=>{e.set(l.pointerId,o(l)),e.size===1&&(i=0),s=l.button===2;try{t.setPointerCapture(l.pointerId)}catch{}if(e.size===2){let[c,h]=[...e.values()];n=Math.hypot(c[0]-h[0],c[1]-h[1]),i=99}}),t.addEventListener("pointermove",l=>{let c=o(l),h=e.get(l.pointerId);if(!h){if(l.pointerType==="mouse"){let p=this.pick(...c);p!==this.hk&&(this.hk=p,this.o.onHover(p))}return}let d=c[0]-h[0],u=c[1]-h[1];if(i+=Math.abs(d)+Math.abs(u),e.set(l.pointerId,c),i<8)return;if(e.size===2){let[p,v]=[...e.values()],g=Math.hypot(p[0]-v[0],p[1]-v[1]);n&&(this.zoom=ce(this.zoom*g/n,.54,2.2)),n=g;return}if(this.goal=null,s){this.az=ce(this.az+d*.003,this.az0-.18,this.az0+.18);return}let f=this.d0/this.zoom*Math.tan(ds.degToRad(17.5))*2/this.hh;this.tgt.x=ce(this.tgt.x-d*f,1,10.5),this.tgt.z=ce(this.tgt.z-u*f/Math.sin(this.el),.4,6)});let a=l=>{let c=e.get(l.pointerId);if(e.delete(l.pointerId),n=0,c&&i<8&&l.type==="pointerup"&&l.button!==2){let h=this.pick(...c);h&&this.o.onPick(...h.split(",").map(Number))}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("pointerleave",l=>{l.pointerType==="mouse"&&!e.size&&(this.hk=null,this.o.onHover(null))}),t.addEventListener("contextmenu",l=>l.preventDefault()),t.addEventListener("wheel",l=>{l.preventDefault(),this.zoom=ce(this.zoom*Math.exp(-l.deltaY*.0011),this.pl?1:.85,this.pl?2.4:1.9)},{passive:!1})}reset(){if(this.az=this.az0,this.mob&&this.w<this.hh*1.2){let t=this.zoom>.7;this.zoom=t?.56:1,this.goal=t?[ii,Xe+.15]:null,t||(this.tgt.x=this.o.siege?3.2:3)}else this.zoom=1,this.goal=[ii,Xe+.15]}pick(t,e){let i=new F(t/this.w*2-1,-(e/this.hh)*2+1,.5).unproject(this.cam).sub(this.cam.position).normalize(),n=this.cam.position,s=0,o,a;for(let f=0;f<6;f++){let p=(s-n.y)/i.y;o=n.x+i.x*p,a=n.z+i.z*p,s=this.ground0(o,a)}let l=null,c=.62;for(let f=0;f<jd;f++)for(let p=0;p<Bl;p++){let[v,g]=ye(p,f),m=Math.hypot(v-o,g-a);m<c&&(c=m,l=p+","+f)}if(l&&(f=>Object.values(this.units).some(p=>p.s.n>0&&p.s.x+","+p.s.y===f))(l))return l;let d=null,u=1e9;for(let f of Object.values(this.units)){if(f.s.n<=0)continue;let p=this.project(f.x,f.z,0),v=this.project(f.x,f.z,f.cav?.78:.6),g=this.pxHex*.36;t>p[0]-g&&t<p[0]+g&&e<p[1]&&e>v[1]&&-p[1]<u&&(u=-p[1],d=f)}return d&&!(l&&this.o.isOpen(l))?d.s.x+","+d.s.y:l}project(t,e,i){let n=new F(t,this.ground0(t,e)+(i||0),e).project(this.cam);return[(n.x+1)/2*this.w,(1-n.y)/2*this.hh]}cell(t,e,i){return this.project(...ye(t,e),i)}loop(t){this.dis||(this.raf=requestAnimationFrame(this.loop),this.step(t))}step(t){let e=t-this.last;!this.low&&!document.hidden&&(this.lag=(this.lag||16)*.93+Math.min(e,300)*.07,this.lagN=(this.lagN||0)+1,this.lagN>45&&this.lag>48&&(this.low=!0,this.R.setPixelRatio(1),this.resize(),this.sun.shadow.autoUpdate=!1));let i=Math.min(60,e)/1e3;this.last=t,this.now=t,this.env.uTime.value=t/1e3;let n=this.tweens;this.tweens=[];for(let y of n)y(t)&&this.tweens.push(y);this.goal&&(this.tgt.x+=(this.goal[0]-this.tgt.x)*Math.min(1,i*4),this.tgt.z+=(this.goal[1]-this.tgt.z)*Math.min(1,i*4)),this.zg?this.zv=(this.zv||1)+(this.zg-(this.zv||1))*Math.min(1,i*7):this.zv=(this.zv||1)+(1-(this.zv||1))*Math.min(1,i*4);let s=this.pl?this.d0:this.d0/(this.zoom*this.zv),o=0,a=0;if(t<this.shT){let y=(this.shT-t)/this.shD;o=Math.sin(t*.09)*this.shk*y,a=Math.cos(t*.12)*this.shk*y*.7}let l=Math.cos(this.el),c=Math.sin(this.el),h=this.pl?this.pl.x:this.tgt.x+o,d=this.pl?this.pl.z:this.tgt.z;this.pl&&(a=0),this.cam.position.set(h+Math.sin(this.az)*l*s,c*s+a,d+Math.cos(this.az)*l*s),this.cam.lookAt(h,.1+a*.5,d),this.cam.updateMatrixWorld(),this.pl&&this.lens(o);let u=this.cam.matrixWorld.elements;this.env.uR.value.set(u[0],0,u[2]).normalize();let f=new F(u[4],u[5],u[6]);this.env.uU.value.set(0,1,0).lerp(f,.62).normalize(),this.S.fog.near=s+(this.M.fogN-13)*.6+1.5,this.S.fog.far=s+(this.M.fogF-20)*.75+2,this.env.uFr.value.set(this.S.fog.near,this.S.fog.far),this.pxHex=this.uPx.value/this.R.getPixelRatio()/s;for(let y in this.flocks)this.flocks[y].begin();for(let y in this.units){let M=this.units[y];if(M.gone)continue;let x=M.face*Math.PI/3-M.fa;for(;x>Math.PI;)x-=2*Math.PI;for(;x<-Math.PI;)x+=2*Math.PI;M.fa+=x*Math.min(1,i*9);let _=this.flocks[M.key],T=M.s,b=M.cav;for(let P of M.men){if(!P.alive)continue;let[C,L,N,B]=this.manPos(M,P),U=4,V=0,G=M.s.acted&&!M.cur?.9:1,q=t*.001+P.ph,nt=M.size*P.k,at=0;if(T.stun&&T.stun>=this.o.round()&&(G=.7),M.mode==="walk")U=Math.floor(q*(b?11:8.5))%4,L+=Math.abs(Math.sin(q*(b?17:13)))*(b?.045:.02),at=b?.08:.03,T.routed&&(B=T.side==="L"?-1:1);else if(M.mode==="fight"){let It=t-M.fT,Z=P.d*160;M.dir&&(B=M.dir[0]>=-.05?1:-1);let lt=Math.sin((t+P.ph*300)*.018);U=M.lead&&It<260+Z?b?Math.floor(q*11)%4:Math.floor(q*9)%4:lt>-.1?5:b?6:4,C+=(M.dir?M.dir[0]:0)*lt*.05,N+=Math.sin(q*14)*.02}else if(M.mode==="shoot"){let It=t-M.fT-P.d*70;U=It<140?5:It<330?6:4}else V=Math.sin(q*1.5)*.012,T.defending&&(U=b||T.type==="spear"?4:5),T.mo<30&&(C+=Math.sin(q*9)*.012,G*=.93),T.routed&&(U=Math.floor(q*3)%4,G*=.85),b&&Math.sin(q*.7)>.985&&(U=6),M.cur&&T.mo>=80&&!b&&Math.sin(q*3)>.6&&(L+=.02);_.add(C,L-M.foot,N,U,B,nt,G*(.93+P.k*.07),V*B,1,at)}if(M.men.some(P=>P.alive)){let P=M.men.find(U=>U.alive),C=Math.cos(M.fa)<-.08?1:-1,L=M.x+C*.3+M.off[0],N=M.z-.2+M.off[1],B=this.o.cells[T.x+","+T.y]==="W"&&!M.walking&&this.o.siege?this.WHv():this.ground0(L,N);{let U=M.x+M.off[0],V=M.z+M.off[1],q=this.o.cells[T.x+","+T.y]==="W"&&!M.walking&&this.o.siege?this.WHv():Math.max(this.ground0(U,V),this.ground0(U-.3,V),this.ground0(U+.3,V),this.ground0(U,V-.3));M.base.position.set(U,q+.03,V),M.base.visible&&(M.base.material.opacity=M.cur?.55:.3)}M.flag.position.set(L,B-(T.routed?.25:0),N),M.flag.rotation.z=T.routed?.45:Math.sin(t*.0016+M.x)*.02,M.flag.cloth.rotation.y=this.wx.k==="wind"&&this.wx.dir<0?Math.PI+.25:-.25}}{let y=0;for(let M in this.units){let x=this.units[M];y<10&&this.uPos.value[y++].set(x.gone?99:x.x,x.gone?99:x.z)}for(;y<10;)this.uPos.value[y++].set(99,99)}this.dead=this.dead.filter(y=>t-y.t0<1700);for(let y of this.dead){let M=ce((t-y.t0)/380,0,1);if(t<y.t0){this.flocks[y.key].add(y.x,y.y-y.foot,y.z,y.fr,y.flip,y.size,.95,0,1,0);continue}let x=t-y.t0,_=M*M,T=1-Rt(800,1650,x);this.flocks[y.key].add(y.x+y.dir*_*.06,y.y-y.foot*(1-_)+.02,y.z,y.fr,y.flip,y.size*(1-.12*_),Ut(.95,.8,Math.min(1,x/1500)),-y.dir*_*1.5,T,0)}for(let y in this.flocks)this.flocks[y].end();let p=new Jt,v=new F,g=new Je,m=new F(1,0,0),E=new F(1.25,1.25,1.25),w=new F,S=0;this.arr=this.arr.filter(y=>!(y.stuck&&t-y.stuck>9e3));for(let y of this.arr){let M=ce((t-y.t0)/y.T,0,1);if(t<y.t0)continue;let x=A=>[Ut(y.x0,y.x1,A),Ut(y.y0,y.y1,A)+y.h*4*A*(1-A),Ut(y.z0,y.z1,A)],_=x(M),T=x(Math.max(0,Math.min(M,.985)-.015)),b=x(Math.min(M,.985));w.set(b[0]-T[0],b[1]-T[1],b[2]-T[2]).normalize(),g.setFromUnitVectors(m,w),M>=1&&!y.stuck&&(y.stuck=t),v.set(_[0]-w.x*.06*(M>=1?1:0),_[1]-w.y*.06*(M>=1?1:0),_[2]),p.compose(v,g,E),S<440&&this.arrM.setMatrixAt(S++,p),y.hot&&!y.stuck&&Math.random()<.6&&this.emit({x:_[0],y:_[1],z:_[2],vx:0,vy:.2,vz:0,g:0,c:new J(Math.random()<.5?"#ffb648":"#ff7a26"),s:.11,gs:-.05,a:.95,t0:this.now,T:260})}this.arrM.count=S,this.arrM.instanceMatrix.needsUpdate=!0;for(let y=0;y<this.fxN;y++){this.ps[y]=0;let M=this.pt[y];if(!M)continue;let x=(t-M.t0)/M.T;if(x>=1){this.pt[y]=null;continue}let _=(t-M.t0)/1e3;this.pp[y*3]=M.x+M.vx*_,this.pp[y*3+1]=Math.max(-.1,M.y+M.vy*_-.5*M.g*_*_),this.pp[y*3+2]=M.z+M.vz*_,this.pc.set([M.c.r,M.c.g,M.c.b,M.a*(1-x)],y*4),this.ps[y]=M.s+M.gs*x}if(this.amb.forEach((y,M)=>{let x=this.fxN-1-M;if(x<0)return;let _=t/1e3,T=this.M.drift==="mist",b=this.M.drift==="snow",A=((y.x+_*y.v*(T?.25:b?.6:1)+3)%18+18)%18-3,P=b?((y.y-_*.5)%2.6+2.6)%2.6:T?.18+y.y*.08:.2+y.y*.55+Math.sin(_*1.3+y.p)*.2;this.pp[x*3]=A,this.pp[x*3+1]=P,this.pp[x*3+2]=y.z+Math.sin(_*.7+y.p)*.3,this.pc.set([y.c.r,y.c.g,y.c.b,T?.13:b?.85:.55],x*4),this.ps[x]=y.s}),this.pg.attributes.position.needsUpdate=this.pg.attributes.aC.needsUpdate=this.pg.attributes.aS.needsUpdate=!0,this.glow&&(this.glow.intensity=this.glowK*(9+Math.sin(t*.013)*1.6+Math.sin(t*.031)*1.2)),this.fireN&&Math.random()<.5){let y=this.fireSpots[Math.random()*this.fireN|0];this.emit({x:y[0]+(Math.random()-.5)*y[3]*.6,y:y[1]+y[3]*.5,z:y[2],vx:.15+Math.random()*.3,vy:.7+Math.random()*.7,vz:(Math.random()-.5)*.2,g:0,c:new J("#ffae4a"),s:.03+Math.random()*.03,gs:0,a:1,t0:this.now,T:900+Math.random()*700})}this.rain&&this.rain.forEach((y,M)=>{y.position.y=((M*6-t*.011)%12+12)%12-6}),this.o.onFrame&&this.o.onFrame(this),this.draw()}draw(){this.R.render(this.S,this.cam)}dusk(){let t=this.now,e=this.sun.intensity,i=new J("#b0663c"),n=this.sun.color.clone(),s=this.S.fog.color.clone(),o=new J("#8a5a48");this.tweens.push(a=>{let l=ce((a-t)/1400,0,1);return this.sun.color.copy(n).lerp(i,l),this.sun.intensity=e*(1-.45*l),this.S.fog.color.copy(s).lerp(o,l*.7),this.env.uFog.value.copy(this.S.fog.color),this.env.uTint.value.set(...this.M.tint).multiply(new F(1-.1*l,1-.32*l,1-.38*l)),l<1})}dispose(){this.dis=!0,cancelAnimationFrame(this.raf),this.ro.disconnect(),this.S.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material;e.map&&!Object.values(rr).includes(e.map)&&e.map.dispose(),e.dispose()}});for(let t in rr)rr[t].dispose();this.R.dispose(),this.R.forceContextLoss(),this.R.domElement.remove()}},Kt=(r,t)=>{let e=new J(r);return[e.r,e.g,e.b,t]};Rn.HL={_:[Kt("#494330",0),Kt("#494330",.1)],move:[Kt("#6f9a56",.2),Kt("#e6edc4",.17)],path:[Kt("#d0af4f",.4),Kt("#ffe9a8",.95)],attack:[Kt("#b0392c",.3),Kt("#e0503c",.95)],current:[Kt("#e2bd5e",.28),Kt("#ffd873",1)],flank:[Kt("#d9a83a",.42),Kt("#ffd873",1)],rear:[Kt("#b0392c",.5),Kt("#ff7a5e",1)],facing:[Kt("#e2bd5e",.36),Kt("#ffe9a8",1)],threat:[Kt("#a8382c",.22),Kt("#b8483a",.2)],hill:[Kt("#c6a559",0),Kt("#c6a559",.55)],deploy:[Kt("#6f9a56",.17),Kt("#e6edc4",.38)]};window.Board3D=Rn;var ef=.9,Yt=Math.sin(ef),zl=Math.cos(ef),Hl={".":[.05,.05,"#b3ab6c"],s:[.05,.07,"#98a65f"],d:[.07,.12,"#d6b47a"],f:[.07,.08,"#6f7d47"],j:[.06,.07,"#55703f"],h:[.17,.26,"#a39a62"],m:[.62,.75,"#8b806a"],S:[.8,.85,"#a5a49e"],w:[-.005,.05,"#7d8355"],p:[.03,.01,"#a9b35c"],g:[.24,.36,"#94866a"],x:[.12,.1,"#a89670"],",":[.05,.05,"#aeaa6a"],C:[.04,0,"#b8a878"],b:[.03,.02,"#b0a468"],r:[.04,.04,"#97a35f"],R:[.03,.04,"#98a262"],"~":[-.42,.05,"#a89a6c"]},Rh=class{constructor(t,e){this.o=e,this.mob=e.mobile,this.U=e.SZ*Math.sqrt(3),this.sea=e.season,this.wx={k:"clear",dir:1};let i=this.R=new ir({antialias:!0,alpha:!1});i.setPixelRatio(Math.min(devicePixelRatio||1,this.mob?1.5:1.75)),i.shadowMap.enabled=!0,i.shadowMap.type=Vi,i.toneMapping=Si,t.prepend(i.domElement),i.domElement.id="map3",this.host=t,this.S=new _n,this.S.background=new J("#7f9a98"),this.cam=new bn(-5,5,5,-5,-60,120),this.env={uTime:{value:0}},this.uIce={value:0},this.hemi=new os("#f1eee2","#8a7a5a",2.1);let n=this.sd=new F(-.62,.66,-.42).normalize(),s=this.sun=new ls("#ffe9c4",2.9);s.castShadow=!0,s.shadow.mapSize.set(this.mob?1024:2048,this.mob?1024:2048),s.shadow.bias=-.0012,s.shadow.normalBias=.03,this.S.add(this.hemi,s,s.target);let o=this.T=e.tiles.map((a,l)=>({i:l,t:a.castle?"C":a.t,x:a.x/this.U,z:a.y/this.U,c:l%e.W,r:Math.floor(l/e.W)}));this.dy=e.SZ*1.5/this.U,this.z0=o[0].z,this.x0=o[0].x,this.links(),this.build(),this.view=[0,0,0,0],this.dirty=!0,this.last=0,this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}at(t,e){let{W:i,H:n}=this.o;return t<0||e<0||t>=i||e>=n?null:this.T[e*i+t]}nb(t){return(t.r&1?[[1,0],[1,-1],[0,-1],[-1,0],[0,1],[1,1]]:[[1,0],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1]]).map(([i,n])=>this.at(t.c+i,t.r+n)).filter(Boolean)}links(){this.seg={};let t=o=>"rRb".includes(o.t),e=o=>o.t==="~",i=new Map,n=this.T.filter(o=>t(o)&&this.nb(o).some(e));for(n.forEach(o=>i.set(o.i,1));n.length;){let o=[];for(let a of n)for(let l of this.nb(a))t(l)&&!i.has(l.i)&&(i.set(l.i,i.get(a.i)+1),o.push(l));n=o}let s=(o,a)=>e(a)||(i.get(a.i)??99)<(i.get(o.i)??99)?1:-1;for(let o of this.T){if(!t(o))continue;let a=this.nb(o),l=a.filter(t),c=l.slice();if(l.length<2){let f=a.filter(e);f.length&&c.push(f[0])}let h=o.t==="R"||o.t==="b"&&a.some(f=>f.t==="R"),d=h?.2:.11,u=[];for(let f of c){let p=f.t==="R"||f.t==="~"||f.t==="b"&&h;u.push([o.x,o.z,(o.x+f.x)/2,(o.z+f.z)/2,d,p?.2:.11,s(o,f)]),e(f)&&u.push([(o.x+f.x)/2,(o.z+f.z)/2,f.x,f.z,.2,.3,1])}c.length||u.push([o.x-.2,o.z,o.x+.2,o.z,d,d,1]),this.seg[o.i]=u}}near(t,e){let i=Math.round((e-this.z0)/this.dy),n=[];for(let s=i-1;s<=i+1;s++){let o=Math.round(t-this.x0-.5*((s%2+2)%2));for(let a=o-1;a<=o+1;a++){let l=this.at(ce(a,0,this.o.W-1),ce(s,0,this.o.H-1));if(!l)continue;let c=this.x0+a+.5*((s%2+2)%2),h=this.z0+s*this.dy,d=(t-c)**2+(e-h)**2;d<1.4&&n.push([l,d])}}return n}sample(t,e){let i=t+(oi(t*1.4+3,e*1.4)-.5)*.5+(oi(t*4.1,e*4.1+2)-.5)*.16,n=e+(oi(t*1.4,e*1.4+9)-.5)*.46+(oi(t*4.1+7,e*4.1)-.5)*.16,s=this.near(i,n),o=0,a=0,l=0,c=null,h=0,d={};for(let[y,M]of s){let x=Math.exp(-M*7.5);l+=x;let _=Hl[y.t]||Hl["."];o+=_[0]*x,a+=_[1]*x,d[y.t]=(d[y.t]||0)+x,x>h&&(h=x,c=y)}if(!l)return{h:-.42,mix:{"~":1},best:null,river:9};o/=l,a/=l;for(let y in d)d[y]/=l;let u=ri(t*2.3+5,e*2.3+1,4),f=1-Math.abs(ri(t*1.5+11,e*1.5+4,4)*2-1),p=o+(a>.3?(f*f-.42)*a*1.25+(u-.5)*a*.5:(u-.47)*a*1.3),v=1-(d["~"]||0);v<.98&&(p=Ut(-.42,Math.max(p,.02),Rt(.34,.62,v+(u-.5)*.16)));let g=9,m=0,E=0,w=new Set;for(let[y]of s){if(w.has(y.i))continue;w.add(y.i);let M=this.seg[y.i];if(M)for(let[x,_,T,b,A,P,C]of M){let L=T-x,N=b-_,B=ce(((i-x)*L+(n-_)*N)/(L*L+N*N||1),0,1),U=Math.hypot(i-x-L*B,n-_-N*B)-Ut(A,P,B)*(.85+u*.35);U<g&&(g=U);let V=Math.hypot(L,N)||1,G=Math.exp(-Math.max(0,U+.2)*9)*(C||1)/V;m+=L*G,E+=N*G}}g<.16&&(p=Ut(-.13,p,Rt(-.05,.16,g)));for(let[y,M]of s)if(y.t==="C"&&M<.3){let x=(t-y.x)**2+(e-y.z)**2;p=Ut(.05,p,Rt(.1,.3,x))}let S=Math.hypot(m,E)||1;return{h:p,mix:d,best:c,river:g,n:u,rd:f,fx:m/Math.max(S,.25),fz:E/Math.max(S,.25)}}build(){let{W:t,H:e}=this.o,i=2.2,n=this.x0-1.2-i,s=this.x0+t+.7+i,o=this.z0-1.2-i,a=this.z0+(e-1)*this.dy+1.2+i,l=this.mob?5.6:9.5,c=Math.round((s-n)*l),h=Math.round((a-o)*l);this.nx=c,this.nz=h,this.gb=[n,s,o,a];let d=new Float32Array((c+1)*(h+1)*3),u=[];this.info=[];let f=0;for(let m=0;m<=h;m++)for(let E=0;E<=c;E++){let w=Ut(n,s,E/c),S=Ut(o,a,m/h),y=this.sample(w,S);this.info.push(y),d[f++]=w,d[f++]=y.h,d[f++]=S/Yt}for(let m=0;m<h;m++)for(let E=0;E<c;E++){let w=m*(c+1)+E,S=w+1,y=w+c+1,M=y+1;u.push(w,y,S,S,y,M)}let p=this.g=new fe;p.setAttribute("position",new _e(d,3)),p.setIndex(u),p.computeVertexNormals(),p.setAttribute("color",new _e(new Float32Array(d.length),3));let v=new Float32Array(d.length/3*2);for(let m=0;m<v.length/2;m++)v[m*2]=d[m*3]*.55,v[m*2+1]=d[m*3+2]*.55;p.setAttribute("uv",new _e(v,2));let g=new Xt(p,Fl(2.1,.5));g.receiveShadow=g.castShadow=!0,g.frustumCulled=!1,this.S.add(g),this.water(n,s,o,a,c,h),this.castles(),this.paint(),this.trees(),this.life()}water(t,e,i,n,s,o){let a=s+1,l=o+1,c=new Uint16Array(a*l*4),h=to.toHalfFloat;this.info.forEach((v,g)=>{c[g*4]=h(-.045-v.h),c[g*4+1]=h(Math.min(v.river,3)),c[g*4+2]=h(v.fx||0),c[g*4+3]=h(v.fz||0)});let d=new yn(c,a,l,yi,We);d.magFilter=d.minFilter=Qe,d.needsUpdate=!0;let u=new Ne(e-t+30,(n-i)/Yt+30,1,1);u.rotateX(-Math.PI/2),u.translate((t+e)/2,-.045,(i+n)/2/Yt);let f=new pe({transparent:!0,uniforms:{uTime:this.env.uTime,uIce:this.uIce,uT:{value:d},uB:{value:new Ae(t,i,e-t,n-i)},uSun:{value:this.sd}},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uTime; uniform float uIce; uniform sampler2D uT; uniform vec4 uB; uniform vec3 uSun; varying vec2 vP; ${qi}
   void main(){ vec2 uv=vec2((vP.x-uB.x)/uB.z,(vP.y*${Yt.toFixed(5)}-uB.y)/uB.w); vec4 q=texture2D(uT,clamp(uv,0.,1.)); float dep=max(q.r,0.); float rv=1.-smoothstep(.02,.30,q.g); if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))){ dep=.37; rv=0.; } if(q.r<-.004&&dep<=0.) discard; vec2 f=q.ba; f*=min(1.,1./max(length(f),.001));
    float t=uTime; vec2 g1=flow(vP*7.,f*1.9,t*.42)*.75+flow(vP*15.,f*3.2,t*.6)*.45; vec2 g2=gr(vP*vec2(1.7,2.6)+vec2(t*.10,t*.16))*.8+gr(vP*vec2(4.6,6.)-vec2(t*.16,-t*.12))*.5+gr(vP*13.+vec2(-t*.3,t*.2))*.25; vec2 g=mix(g2,g1,rv)*(1.-uIce*rv); vec3 N=normalize(vec3(-g.x*.34,1.,-g.y*.34)); vec3 V=vec3(0.,${Yt.toFixed(4)},${zl.toFixed(4)});
    float d1=1.-exp(-dep*30.), d2=smoothstep(.04,.37,dep); vec3 c=mix(vec3(.19,.27,.19),vec3(.045,.145,.135),d1); c=mix(c,vec3(.022,.095,.135),d2); c+=.028*(wv(vP*.55)-.5)*vec3(.6,1.,1.1);
    vec3 R=reflect(-V,N); float fr=.10+.9*pow(1.-max(dot(N,V),0.),2.6); vec3 sky=mix(vec3(.62,.70,.72),vec3(.20,.36,.47),smoothstep(.35,1.,R.y)); c=mix(c,sky,clamp(fr*.85,0.,.62)); float sp=pow(max(dot(normalize(vec3(-.35,.9,.25)*1.+V),N),0.),180.); c+=vec3(1.,.93,.78)*sp*.30;
    float edge=1.-smoothstep(.0,.03,dep); float nz=wv(vP*9.-f*t*1.4+vec2(0.,t*.12)); float foam=edge*smoothstep(.50,.66,nz+.10*sin(dep*260.-t*1.6))*mix(.75,.42,rv); foam+=rv*smoothstep(.66,.80,wv((vP-f*t*.22)*vec2(13.)))*.22*d1; c=mix(c,vec3(.80,.86,.84),clamp(foam,0.,.8));
    float ic=uIce*rv; float ck=smoothstep(.03,.0,abs(n(vP*5.)-.5))+.5*smoothstep(.02,.0,abs(n(vP*11.)-.5)); c=mix(c,mix(vec3(.38,.52,.60)+.10*wv(vP*2.2),vec3(.88,.95,.98),clamp(ck,0.,1.)*.7),ic); gl_FragColor=vec4(c,mix(clamp(d1*1.05+.30+foam,0.,1.),1.,max(d2,ic)));
   #include <colorspace_fragment>
   }`}),p=new Xt(u,f);p.frustumCulled=!1,p.renderOrder=1,this.S.add(p)}paint(){let t=this.g.attributes.color.array,e=this.g.attributes.position.array,i=this.g.attributes.normal.array,n=this.sea,s={};for(let p in Hl)s[p]=new J(Hl[p][2]);let o=(p,v,g)=>s[p].lerp(new J(v),g),a=[".",",","s","h","f","j","r","R","b","p","w"];if(n==="\uBD04")for(let p of a)o(p,"#8fa75c",.38);if(n==="\uC5EC\uB984")for(let p of a)o(p,"#6f8a42",.4);if(n==="\uAC00\uC744"){for(let p of[".","s","h","r","R","b"])o(p,"#c29a4a",.5);o("p","#d9b03f",.75),o("f","#a8743a",.45)}if(n==="\uACA8\uC6B8")for(let p of a)o(p,"#a59c80",.5);let l=new J("#eef1f2"),c=new J("#6f6658"),h=new J("#d8c593"),d=new J("#7c7350"),u=new J,f=new J;for(let p=0;p<this.info.length;p++){let v=this.info[p];u.setRGB(0,0,0);for(let T in v.mix)f.copy(s[T]||s["."]),u.r+=f.r*v.mix[T],u.g+=f.g*v.mix[T],u.b+=f.b*v.mix[T];let g=e[p*3],m=v.h,E=e[p*3+2]*Yt,w=i[p*3+1],S=v.n??.5,y=1-w,M=(v.mix.m||0)+(v.mix.S||0)+(v.mix.g||0);if(u.lerp(c,ce(Rt(.1,.42,y)*(.35+M),0,.85)),v.mix["~"]>.02&&u.lerp(h,(1-Rt(.012,.05,m))*.85),v.river<.24&&u.lerp(d,(1-Rt(.04,.24,v.river))*.62),m<.022&&m>-.2&&u.multiplyScalar(Ut(.62,1,Rt(-.05,.022,m))),v.mix.p>.4){let T=Math.min(Math.abs((g*5.2%1+1)%1-.5),Math.abs((E*6.4%1+1)%1-.5));u.multiplyScalar(T<.07?.66:1.04)}v.mix.w>.4&&u.lerp(f.set("#4f6350"),Rt(.52,.62,S)*.6);let x=(v.mix.S||0)*Rt(.45,.95,m+(S-.5)*.5)*1.1+(v.mix.m||0)*Rt(.85,1.15,m)*.6;if(n==="\uACA8\uC6B8"&&m>-.01){let T=(v.mix.j||0)+(v.mix.d||0)*.6;x=Math.max(x,(.84-T*.62)*Rt(.18,.5,S+.12)*ce(1.25-y*1.6,0,1))}n==="\uBD04"&&(x*=.85),n==="\uC5EC\uB984"&&(x*=.7),u.lerp(l,ce(x,0,.95));let _=.74+S*.34;t[p*3]=u.r*_,t[p*3+1]=u.g*_,t[p*3+2]=u.b*_}this.g.attributes.color.needsUpdate=!0,this.uIce.value=n==="\uACA8\uC6B8"?1:0}trees(){this.tm&&this.tm.forEach(v=>{this.S.remove(v),v.dispose&&v.dispose()}),this.tm=[];let t=Ge(21),e=[[],[],[]],i={f:this.mob?7:11,j:this.mob?8:13,h:2.6,s:1.1,".":1.5,m:2.4,x:3,r:1.8,R:1.8,b:1.5,",":.5,p:.35,w:1.6,g:1.2};for(let v of this.T){let g=this.imp&&this.imp[v.i],m=(i[v.t]||0)*(g&&(g.imp||g.b)?g.imp==="farm"||g.b?0:.3:1);m=Math.floor(m)+(t()<m%1?1:0);for(let E=0,w=0;E<m&&w<40;w++){let S=t()*6.28,y=Math.sqrt(t())*(v.t==="f"||v.t==="j"?.52:.5),M=v.x+Math.cos(S)*y,x=v.z+Math.sin(S)*y*.9,_=this.sample(M,x);if(_.h<0||_.river<.05||_.h>.62||_.mix.C>.25){E+=.34;continue}let T=v.t==="j"?2:v.t==="m"||v.t==="x"||t()<(v.t==="f"?.62:.4)?0:1;e[T].push([M,_.h,x/Yt,(T===0?.36:.33)*(.75+t()*.5)]),E++}}let n=this.sea,s=n==="\uACA8\uC6B8",o=[],a=s?"winter":n==="\uBD04"?"spring":n==="\uAC00\uC744"?"autumn":"green";e.forEach((v,g)=>v.forEach(([m,E,w,S])=>o.push([m,E-.006,w,g===0?s&&t()<.6?"pineS":"pine":g===2||n==="\uBD04"&&t()<.45?"green":a,t()*3|0,S*(g===0?.205:.2),(g===2?.82:s?.78:1.04)*(.84+t()*.3),t()<.5]))),this.uRt||(this.uRt={value:new F(1,0,0)});let l=Pi("art/n_trees.webp");(l.cbs=l.cbs||[]).push(()=>this.dirty=!0);let c=hn(o,{map:l,el:Math.PI/2-Math.atan2(zl,Yt)*1,uRt:this.uRt,uTime:this.env.uTime,sun:this.sd,sway:.01});c.dispose=()=>{c.geometry.dispose(),c.material.dispose()},this.S.add(c),this.tm.push(c);let h=[],d={r:5,R:5,b:3,w:9,".":2.2,s:3.2,h:2,f:2,j:3,p:.6,",":1.4},u=this.mob?.5:1;for(let v of this.T){let g=(d[v.t]||0)*u;for(let m=0;m<g;m++){let E=t()*6.28,w=Math.sqrt(t())*.52,S=v.x+Math.cos(E)*w,y=v.z+Math.sin(E)*w*.9,M=this.sample(S,y);if(M.h<-.02||M.river<0||M.h>.5||M.mix.C>.3)continue;let x=M.river<.12||v.t==="w";h.push([S,M.h-.004,y/Yt,"grass",x?3:t()<.5?0:1,x?.13+t()*.06:.12+t()*.05,.55+t()*.28,t()<.5])}}let f={\uBD04:[.8,1,.52],\uC5EC\uB984:[.66,.86,.4],\uAC00\uC744:[1.05,.82,.42],\uACA8\uC6B8:[1.1,1.06,.95]}[n]||[1,1,1],p=hn(h,{map:Pi("art/n_grassclump.webp"),el:Math.PI/2-Math.atan2(zl,Yt)*1,uRt:this.uRt,uTime:this.env.uTime,uTint:{value:new F(...f)},sway:.1});this.S.add(p),this.tm.push(p)}castles(){let t=Object.create(Rn.prototype),e=[],i=(o,a,l)=>e.push({g:o,c:a,m:l}),n={n:["#b3a68d","#4d4640"],c:["#cfc4a8","#4f5a50"],w:["#a39b8b","#41474e"],s:["#c0a884","#5f4334"],cap:["#cdbb95","#7d5f2a"]};for(let o of this.o.castles){let a=o.x/this.U,l=o.y/this.U/Yt-.04,c=.05,[h,d]=n[o.cap?"cap":o.style]||n.c,u=o.cap?1.22:1,f=.42*u,p=.1*u;i(new kt(2*f,.02,2*f),"#b5a27a",O(a,c,l));for(let[g,m,E,w]of[[0,-f,2*f,.06],[0,f,2*f,.06],[-f,0,.06,2*f],[f,0,.06,2*f]])i(new kt(E,p,w),h,O(a+g,c+p/2,l+m));for(let g of[-1,1])for(let m of[-1,1])i(new kt(.1*u,p*1.45,.1*u),h,O(a+g*f,c+p*.75,l+m*f)),i(t.roof(.17*u,.17*u,.08*u,d).g,d,O(a+g*f,c+p*1.45,l+m*f));i(new kt(.24*u,p*1.7,.12*u),h,O(a,c+p*.85,l+f)),i(new kt(.09*u,p*.9,.13*u),"#3a2a20",O(a,c+p*.45,l+f+.002)),i(t.roof(.36*u,.24*u,.12*u,d).g,d,O(a,c+p*1.7,l+f));let v=c;for(let[g,m]of[[.3,.13],[.21,.1],...o.cap?[[.14,.1]]:[]])i(new kt(g*u,m*u,g*.8*u),"#9b4a35",O(a,v+m*u/2,l-.06*u)),v+=m*u,i(t.roof((g+.13)*u,(g*.8+.13)*u,.085*u,d).g,d,O(a,v,l-.06*u)),v+=.045*u;for(let[g,m]of[[-.27,.2],[.27,.2],[-.28,-.02],[.28,-.02],[-.27,-.26],[.27,-.26],[-.13,.25],[.13,.25]])i(new kt(.09*u,.06*u,.08*u),"#b59f7a",O(a+g*u,c+.04*u,l+m*u)),i(t.roof(.135*u,.125*u,.055*u,d).g,d,O(a+g*u,c+.065*u,l+m*u))}for(let o of this.T)if(o.t==="b"){let a=0,l=0;for(let[_,T,b,A]of this.seg[o.i]||[]){let P=Math.atan2(A-T,b-_)*2;a+=Math.cos(P),l+=Math.sin(P)}let c=Math.atan2(l,a)/2,h=c+Math.PI/2,d=Math.cos(h),u=Math.sin(h),f=o.x,p=o.z,v=_=>{let T=.14;for(;T<.95;){let b=this.sample(f+d*_*T,p+u*_*T);if(b.h>.028&&b.river>.05)break;T+=.03}return Math.min(.95,T)+.1},g=v(1),m=v(-1),E=m+g,w=12,S=Math.atan2(-u/Yt,d),y=Math.hypot(d,u/Yt),M=_=>{let T=Ut(-m,g,_);return[f+d*T,.045+.13*Math.sin(Math.PI*_),(p+u*T)/Yt]},x=[-(u/Yt)/y,d/y];for(let _=0;_<w;_++){let T=M(_/w),b=M((_+1)/w),A=Math.hypot(b[0]-T[0],b[2]-T[2]),P=Math.atan2(b[1]-T[1],A),C=new Jt().multiplyMatrices(O((T[0]+b[0])/2,(T[1]+b[1])/2,(T[2]+b[2])/2,0,S,0),O(0,0,0,0,0,P));i(new kt(A*1.06,.03,.26),_%2?"#b98d58":"#a87c49",C);for(let L of[-1,1])i(new kt(A*1.06,.02,.02),"#8e2f24",new Jt().multiplyMatrices(C,O(0,.085,L*.13))),i(new kt(.022,.1,.022),"#7a271e",new Jt().multiplyMatrices(C,O(0,.045,L*.13)))}for(let _ of[.3,.7]){let T=M(_);for(let b of[-1,1])i(new Fe(.02,.024,.34,6),"#5d4128",O(T[0]+x[0]*b*.1,T[1]-.17,T[2]+x[1]*b*.1))}for(let _ of[0,1]){let T=M(_);i(new kt(.11,.1,.32),"#bdb29a",O(T[0],T[1]-.03,T[2],0,S,0));for(let b of[-1,1])i(new kt(.05,.2,.05),"#cfc5ac",O(T[0]+x[0]*b*.155,T[1]+.05,T[2]+x[1]*b*.155))}}let s=new Xt(An(e),new je({vertexColors:!0,side:Ee}));s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,this.S.add(s)}life(){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,31);i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64);let n=new on(t);this.smoke=[];let s=this.mob?3:5;for(let g of this.o.castles)for(let m=0;m<s;m++)this.smoke.push([g.x/this.U+(m%2?.12:-.1),g.y/this.U/Yt-.1,m/s+Math.random()*.1]);let o=new Ne(1,1),a=new li({map:n,transparent:!0,depthWrite:!1,color:"#e9e4d8",opacity:.42});this.sm=new _i(o,a,this.smoke.length),this.sm.frustumCulled=!1,this.sm.renderOrder=5,this.S.add(this.sm);let l=An([{g:new kt(.2,.035,.07),c:"#5b3f28"},{g:new kt(.05,.05,.075),c:"#5b3f28",m:O(.1,.02,0,0,0,.4)},{g:new Ne(.13,.17),c:"#efe6cf",m:O(-.005,.13,0,0,.25,0)}]);this.bm=new _i(l,new je({vertexColors:!0,side:Ee}),14),this.bm.frustumCulled=!1,this.bm.castShadow=!0,this.S.add(this.bm),this.boats=[];let c=this.T.filter(g=>g.t==="R"),h=g=>this.nb(g).filter(m=>m.t==="R");c.forEach((g,m)=>{m%4===0&&this.boats.length<6&&h(g).length&&h(h(g)[0]).length>1&&this.boats.push({a:g,b:h(g)[0],q:0,p:null,v:.09+Math.random()*.05})}),this.way=h;let d=this.T.filter(g=>g.t==="~"&&this.nb(g).length===6&&this.nb(g).every(m=>m.t==="~"));for(let g=0;g<8&&d.length;g++){let m=d[(g*17+5)%d.length];this.boats.push({s:[m.x,m.z],ph:Math.random()*6,R:.8+Math.random()*.6})}let u=new pe({transparent:!0,depthWrite:!1,uniforms:{uTime:this.env.uTime},vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uTime; varying vec2 vP; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } void main(){ vec2 p=vP*.16+vec2(uTime*.02,uTime*.008); float a=n(p)*.6+n(p*2.3)*.3+n(p*5.)*.1; gl_FragColor=vec4(.05,.06,.07,smoothstep(.55,.75,a)*.17); }"}),f=new Ne(120,110);f.rotateX(-Math.PI/2),f.translate(24,1.6,22);let p=new Xt(f,u);p.renderOrder=6,p.material.depthTest=!1,this.S.add(p);let v=new fe;v.setAttribute("position",new Pt([0,0,0,-.09,.03,-.05,-.03,0,.02,0,0,0,.03,0,.02,.09,.03,-.05],3)),this.bd=new _i(v,new li({color:"#2b2a26",side:Ee}),22),this.bd.frustumCulled=!1,this.S.add(this.bd)}alive(t){let e=t/1e3,i=this.sea==="\uACA8\uC6B8",n=new Je,s=new ai,o=new F,a=new F,l=new Jt;n.copy(this.cam.quaternion),this.smoke.forEach(([u,f,p],v)=>{let g=(e*.16+p)%1,m=(.07+g*.26)*(g>.8?(1-g)*5:1);l.compose(o.set(u+g*.32+Math.sin(e+p*9)*.02,.3+g*.75,f),n,a.set(m,m,m)),this.sm.setMatrixAt(v,l)}),this.sm.instanceMatrix.needsUpdate=!0;let c=Math.min(.2,e-(this.lt||e));this.lt=e;let h=0;for(let u of this.boats){let f,p,v;if(u.s){let g=e*.05+u.ph;f=u.s[0]+Math.cos(g)*u.R,p=(u.s[1]+Math.sin(g)*u.R*.6)/Yt,v=-g-Math.PI/2}else{if(i)continue;if(u.q+=c*u.v,u.q>=1){let g=this.way(u.b).filter(E=>E!==u.a),m=u.a;u.a=u.b,u.b=g.length?g[Math.floor(Math.random()*g.length)]:m,u.q=0}f=Ut(u.a.x,u.b.x,u.q),p=Ut(u.a.z,u.b.z,u.q)/Yt,v=Math.atan2(-(u.b.z-u.a.z)/Yt,u.b.x-u.a.x)}u.r=u.r==null?v:u.r+Math.atan2(Math.sin(v-u.r),Math.cos(v-u.r))*Math.min(1,c*2),this.bm.setMatrixAt(h++,O(f,-.025+Math.sin(e*2+f*5)*.006,p,Math.sin(e*1.4+f)*.06,u.r,0,1.25,1.25,1.25))}this.bm.count=h,this.bm.instanceMatrix.needsUpdate=!0;let d=0;for(let u=0;u<2;u++){let f=(e*.55+u*31)%62-5,p=(u?25:9)+Math.sin(e*.1+u)*2.5;for(let v=0;v<11;v++){let g=v===0?0:(v%2?1:-1)*Math.ceil(v/2);l.compose(o.set(f-Math.abs(g)*.2,1.9,p+g*.17),n.setFromEuler(s.set(0,-Math.PI/2,0)),a.set(1.2,1.2*Math.sin(e*9+v),1.2)),this.bd.setMatrixAt(d++,l)}}this.bd.instanceMatrix.needsUpdate=!0}gy(t,e){let[i,n,s,o]=this.gb,a=this.g.attributes.position.array,l=this.nx+1,c=ce((t-i)/(n-i)*this.nx,0,this.nx-1.001),h=ce((e-s)/(o-s)*this.nz,0,this.nz-1.001),d=c|0,u=h|0,f=c-d,p=h-u,v=(g,m)=>a[(m*l+g)*3+1];return Ut(Ut(v(d,u),v(d+1,u),f),Ut(v(d,u+1),v(d+1,u+1),f),p)}works(t,e){let i=t.map(_=>(_.imp?_.imp[0]+(_.lv||1):"")+(_.b?"!":"")).join(",")+this.sea,n=e.map(_=>_.join()).join("|");if(this.bk!==n){this.bk=n,this.fire||(this.fire=Ul(60,this.uRt,this.env.uTime,.8),this.S.add(this.fire.smoke,this.fire.fire)),this.fire.clear();for(let[_,T]of e){let b=this.T[_];for(let[A,P,C]of[[-.2,-.1,.3],[.22,.06,.24],[.02,.24,.2],[.05,-.3,.26]].slice(0,T))this.fire.add(b.x+A,.14,b.z/Yt+P,C,0,1.1)}this.dirty=!0}if(this.wk===i)return;let s=!this.wk;this.wk=i,this.imp=t,this.wm&&(this.S.remove(this.wm),this.wm.geometry.dispose());let o=[],a=(_,T,b)=>o.push({g:_,c:T,m:b}),l=Object.create(Rn.prototype),c=this.sea==="\uACA8\uC6B8",h=this.sea==="\uAC00\uC744",d=this.sea==="\uBD04",u=(_,T)=>this.gy(_,T),f=(_,T,b,A,P,C,L,N=0)=>a(new kt(A,P,C),L,O(_,T,b/Yt,0,N)),p=["#6b5b48","#5f4f3f","#75634c"],v=(_,T,b,A,P)=>{let C=u(_,T);f(_,C+.045*b,T,.17*b,.12*b,.13*b,"#c0a97e",A),a(l.roof(.27*b,.23*b,.1*b,p[P%3]).g,c?"#dfe2e0":p[P%3],O(_,C+.1*b,T/Yt,0,A)),f(_+Math.sin(A)*.066*b,C+.04*b,T+Math.cos(A)*.066*b*Yt,.04*b,.08*b,.01,"#4a3626",A)},g=(_,T,b)=>a(new Mi(.05*b,.11*b,7),c?"#d9d6cc":"#d2ab55",O(_,u(_,T)+.045*b,T/Yt)),m=[],E=(_,T,b,A)=>m.push([_,T,b,A]),w=_=>!_._&&t[_.i].imp==="road";for(let _ of this.T)if(w(_)){let T=this.nb(_).filter(P=>w(P)||P.t==="C"||P.t==="b"),b=T.length?T:[{x:_.x+.4,z:_.z,_:1},{x:_.x-.4,z:_.z,_:1}];for(let P of b){let C=w(P)?.5:P.t==="C"?.62:P._?.9:.72,L=[],N=P.x-_.x,B=P.z-_.z,U=Math.hypot(N,B)||1;for(let V=0;V<=9;V++){let G=V/9*C,q=Math.sin(G*Math.PI*2)*.014*(w(P)?_.i<P.i?1:-1:1);L.push([_.x+N*G-B/U*q,_.z+B*G+N/U*q])}E(L,.115,c?"#8b8069":"#7d6140",.01),E(L,.078,c?"#c9c2b0":"#e3c78f",.02);for(let V of[-1,1])E(L.map(([G,q])=>[G-B/U*.022*V,q+N/U*.022*V]),.008,c?"#a59a84":"#b8986a",.028)}let A=u(_.x,_.z);a(new Fe(.085,.085,.004,14),c?"#c9c2b0":"#e3c78f",O(_.x,A+.026,_.z/Yt))}let S=c?"#8f8672":"#6b4f30",y=c?["#cfcabb",.012]:d?["#9bd14f",.022]:h?["#e8b52e",.055]:["#5fa83c",.042],M=[[-.17,-.14,.3,.24],[.19,-.17,.3,.22],[-.19,.17,.3,.24],[.17,.14,.32,.24],[0,.42,.36,.15],[-.02,-.42,.34,.14],[.44,0,.14,.26]];for(let _ of this.T){let T=t[_.i];if(T.imp==="farm"){let b=T.lv||1,A=[0,4,6,7][b];for(let P=0;P<A;P++){let[C,L,N,B]=M[P],U=_.x+C,V=_.z+L,G=Math.max(u(U,V),u(U-N/2,V-B/2),u(U+N/2,V+B/2),u(U+N/2,V-B/2),u(U-N/2,V+B/2));f(U,G,V,N+.03,.05,(B+.03)/Yt,c?"#a79d86":"#a8895a"),f(U,G+.012,V,N,.05,B/Yt,S);let q=Math.max(3,Math.round(B/.045));for(let nt=0;nt<q;nt++)f(U,G+.036+y[1]/2,V-B/2+(nt+.5)/q*B,N-.03,y[1],.029,y[0])}c||(g(_.x+.36,_.z+.33,1.1),h&&(g(_.x+.42,_.z+.26,1.2),g(_.x+.3,_.z+.38,1))),b>1&&v(_.x-.42,_.z-.04,.95,.3,1),b>2&&(a(new Fe(.06,.065,.13,10),"#c79b56",O(_.x-.4,u(_.x-.4,_.z+.36)+.06,(_.z+.36)/Yt)),a(new Mi(.085,.07,10),"#e0bf74",O(_.x-.4,u(_.x-.4,_.z+.36)+.16,(_.z+.36)/Yt)))}if(T.imp==="tower"){let b=_.x+.02,A=_.z-.02,P=u(b,A);for(let C of[-1,1])for(let L of[-1,1])a(new Fe(.013,.017,.44,5),"#6b4a2c",O(b+C*.075,P+.2,A/Yt+L*.075,L*-.08,0,C*.08));f(b,P+.4,A,.23,.022,.23,"#8a6239");for(let C of[-1,1])f(b+C*.11,P+.45,A,.014,.07,.23,"#7a271e"),a(new kt(.23,.07,.014),"#7a271e",O(b,P+.45,A/Yt+C*.11));for(let C of[-1,1])for(let L of[-1,1])a(new Fe(.009,.009,.16,4),"#6b4a2c",O(b+C*.09,P+.49,A/Yt+L*.09));a(l.roof(.32,.32,.13,"#4d4640").g,c?"#dfe2e0":"#4d4640",O(b,P+.56,A/Yt)),a(new Fe(.006,.006,.2,4),"#3a2d1f",O(b,P+.76,A/Yt)),f(b+.06,P+.8,A,.11,.07,.006,"#c02f24")}if(T.imp==="mine"){let b=_.x+.05,A=_.z+.1,P=u(b,A);f(b-.09,P+.08,A,.03,.18,.04,"#6b4a2c"),f(b+.09,P+.08,A,.03,.18,.04,"#6b4a2c"),f(b,P+.18,A,.25,.035,.05,"#7d5936"),f(b,P+.07,A-.012,.155,.16,.02,"#15110d");for(let C of[-.03,.03])a(new kt(.012,.01,.34),"#77716a",O(b+C,u(b,A+.15)+.02,(A+.15)/Yt));f(b,u(b,A+.2)+.06,A+.2,.1,.06,.12,"#5b4a36"),a(new Gi(.045,0),"#d8b14a",O(b,u(b,A+.2)+.1,(A+.2)/Yt)),a(new Gi(.05,0),"#a59b8b",O(b+.2,u(b+.2,A+.16)+.02,(A+.16)/Yt)),a(new Gi(.035,0),"#d8b14a",O(b+.25,u(b+.25,A+.22)+.02,(A+.22)/Yt))}if(T.b){let b=_.x,A=_.z,P=u(b,A);for(let C of[-1,1])for(let L of[-1,1])a(new Fe(.01,.012,.34,5),"#8a6239",O(b+C*.16,P+.15,A/Yt+L*.13));for(let C of[.12,.27])for(let L of[-1,1])a(new kt(.38,.014,.014),"#a87c49",O(b,P+C,A/Yt+L*.13)),a(new kt(.014,.014,.3),"#a87c49",O(b+L*.16,P+C,A/Yt));f(b+.32,u(b+.32,A+.1)+.03,A+.1,.2,.05,.09,"#c79b63",.4),f(b-.3,u(b-.3,A+.16)+.02,A+.16,.14,.05,.1,"#9a8f7c",-.3)}if(!T.imp&&!T.b&&_.t!=="C"){let b=(Math.imul(_.i+11,2654435761)>>>0)%1e3/1e3,A=_.t==="."||_.t==="s"||_.t===","||_.t==="p",P=this.nb(_).some(N=>N.t==="C"),C=this.nb(_).some(N=>"rRb~".includes(N.t)),L=Ge(_.i*7+3);if(A&&!P&&b<(C?.1:.15)){let N=3+(L()*3|0);for(let G=0;G<N;G++){let q=G/N*6.28+L()*.8,nt=.17+L()*.16,at=_.x+Math.cos(q)*nt,It=_.z+Math.sin(q)*nt*.8,Z=this.sample(at,It);Z.h>0&&Z.river>.12&&v(at,It,.85+L()*.35,(L()-.5)*1.2,G)}let B=_.x+(L()<.5?-1:1)*.36,U=_.z+.18,V=this.sample(B,U);if(V.h>.01&&V.river>.12){let G=u(B,U);f(B,G+.004,U,.22,.03,.17,S);for(let q=0;q<4;q++)f(B,G+.026,U-.055+q*.036,.19,.02,.014,y[0])}g(_.x+.02,_.z+.3,.9)}else if((_.t==="h"||_.t==="f")&&b<.045){let N=_.x,B=_.z,U=u(N,B);f(N,U+.02,B,.26,.07,.24,"#b9ae98");for(let[V,G]of[[.15,.1],[.12,.08],[.09,.07]])f(N,U+.05+G/2,B,V,G,V,"#9b4a35"),U+=G,a(l.roof(V+.1,V+.1,.05,"#4d4640").g,c?"#dfe2e0":"#4d4640",O(N,U+.05,B/Yt)),U+=.03}else if(_.t==="d"&&b<.09)for(let N=0;N<3;N++){let B=_.x-.2+N*.2,U=_.z+N%2*.12,V=new Mi(.085,.12,4,1);V.rotateY(.78),a(V,["#d8c9a4","#b5533c","#d8c9a4"][N],O(B,u(B,U)+.055,U/Yt))}}}o.length||a(new kt(.001,.001,.001),"#000",O(0,-5,0));let x=An(o);{let _=[],T=[],b=[],A=[];for(let[C,L,N,B]of m){let U=new J(N),V=C.map(([G,q],nt)=>{let at=C[Math.max(0,nt-1)],It=C[Math.min(C.length-1,nt+1)],Z=It[0]-at[0],lt=(It[1]-at[1])/Yt,Et=Math.hypot(Z,lt)||1,Bt=-lt/Et*L,ut=Z/Et*L,Ft=.12/L,Se=Math.max(u(G,q),u(G+Bt*Ft,q+ut*Ft*Yt),u(G-Bt*Ft,q-ut*Ft*Yt)),Gt=(ne,me)=>[ne,Se+B,me];return[Gt(G+Bt,q/Yt+ut),Gt(G-Bt,q/Yt-ut)]});for(let G=0;G<V.length-1;G++){let[q,nt]=V[G],[at,It]=V[G+1];for(let Z of[q,at,nt,nt,at,It])_.push(...Z),T.push(U.r,U.g,U.b),b.push(0,1,0),A.push(0,0)}}let P=(C,L,N)=>{let B=x.attributes[C].array,U=new Float32Array(B.length+L.length);U.set(B),U.set(L,B.length),x.setAttribute(C,new _e(U,N))};P("position",_,3),P("color",T,3),P("normal",b,3),P("uv",A,2)}this.wm=new Xt(x,this.wmat||(this.wmat=new je({vertexColors:!0,side:Ee}))),this.wm.castShadow=this.wm.receiveShadow=!0,this.wm.frustumCulled=!1,this.S.add(this.wm),this.trees(),this.dirty=!0}season(t){this.sea!==t&&(this.sea=t,this.paint(),this.trees(),this.dirty=!0)}slow(){this.low=!0,this.R.setPixelRatio(1),this.sw=0,this.sun.shadow.mapSize.set(512,512),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.dirty=!0}loop(t){if(this.dis)return;requestAnimationFrame(this.loop);let e=t-(this.pt||t);if(this.pt=t,!this.low&&this.drew&&!document.hidden&&(this.lag=(this.lag||0)*.8+Math.min(e,400)*.2,this.lc=(this.lc||0)+1,this.lc>8&&this.lag>70&&this.slow()),this.drew=!1,document.hidden||this.pause&&this.pause())return;let i=this.o.svg.viewBox.baseVal,n=this.host.clientWidth,s=this.host.clientHeight;if(!n||!s||!i||!i.width)return;let o=[i.x,i.y,i.width,i.height,n,s];o.some((a,l)=>a!==this.view[l])&&(this.view=o,this.dirty=!0,this.o.svg&&this.onView&&this.onView()),!(!this.dirty&&(this.low||t-this.last<(this.mob?90:40)))&&(this.drew=!0,this.last=t,this.dirty=!1,this.draw(t))}draw(t){let[e,i,n,s,o,a]=this.view;(this.sw!==o||this.sh!==a)&&(this.R.setSize(o,a,!1),this.sw=o,this.sh=a),this.env.uTime.value=t/1e3,this.alive(t);let l=Math.min(o/n,a/s),c=this.U,h=(e+n/2)/c,d=(i+s/2)/c/Yt,u=o/l/c/2,f=a/l/c/2,p=this.cam;p.left=-u,p.right=u,p.top=f,p.bottom=-f,p.position.set(h,40*Yt,d+40*zl),p.up.set(0,1,0),p.lookAt(h,0,d),p.updateProjectionMatrix();let v=this.sun,g=this.sd,m=this.zq=Math.max(u,f/Yt)*1.12+1.2;v.target.position.set(h,0,d),v.position.set(h+g.x*30,g.y*30,d+g.z*30);let E=v.shadow.camera;E.left=-m,E.right=m,E.top=m,E.bottom=-m,E.near=5,E.far=60,E.updateProjectionMatrix(),this.R.render(this.S,p)}};window.Map3D=Rh;var or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Yi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},zx=new bn(-1,1,1,-1,0,1),Ch=class extends fe{constructor(){super(),this.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pt([0,2,0,0,2,0],2))}},Hx=new Ch,ar=class{constructor(t){this._mesh=new Xt(Hx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,zx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var lr=class extends Yi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ps.clone(t.uniforms),this.material=new pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ar(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var vo=class extends Yi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},kl=class extends Yi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Gl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new it);this._width=i.width,this._height=i.height,e=new Ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:We}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lr(or),this.copyPass.material.blending=wn,this.timer=new jr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}vo!==void 0&&(o instanceof vo?i=!0:o instanceof kl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vl=class extends Yi{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new J}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var nf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new J(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var cr=class r extends Yi{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new J(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ve(s,o,{type:We,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Ve(s,o,{type:We,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ve(s,o,{type:We,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}let a=nf;this.highPassUniforms=ps.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new it(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ps.clone(or.uniforms),this.blendMaterial=new pe({uniforms:this.copyUniforms,vertexShader:or.vertexShader,fragmentShader:or.fragmentShader,premultipliedAlpha:!0,blending:eo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new J,this._oldClearAlpha=1,this._basic=new li,this._fsQuad=new ar(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new it(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],s=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),s.push(c)}return new pe({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};cr.BlurDirectionX=new it(1,0);cr.BlurDirectionY=new it(0,1);var wi=(r,t=!0,e=!0)=>{let i=Pi("art/hq/"+r+".webp",e,t);return i.anisotropy=8,i},Ie=8.36,Oe=1,Cn=1.75,hr=2.06,re=3.031,Pn=.7,Wl=.72,sf={plain:{sun:"#F6DDB4",sky:"#c9d3d6",gnd:"#5c5340",fog:"#B2BAB2",dirt:[1,1,1],grass:[1,1,.96],g:.92},forest:{sun:"#F0D6A4",sky:"#bccac4",gnd:"#4d4c38",fog:"#A9B4A6",dirt:[.92,.94,.9],grass:[.9,1,.92],g:1},hill:{sun:"#F4D8AC",sky:"#c6d0d4",gnd:"#5a5548",fog:"#B6BAB4",dirt:[1,.99,.98],grass:[1,1,1.02],g:.7},marsh:{sun:"#E8D8A8",sky:"#b7c4b4",gnd:"#454a36",fog:"#A9B29C",dirt:[.8,.84,.78],grass:[.92,.98,.86],g:.9},snow:{sun:"#F6E4CC",sky:"#cfdae6",gnd:"#8e96a0",fog:"#C9D2DA",dirt:[1.5,1.75,2.3],grass:[2,2.05,4.2],g:.34},waste:{sun:"#FFD08E",sky:"#d9ccb4",gnd:"#8a6a44",fog:"#D8C09A",dirt:[1.38,1.26,1.08],grass:[1.5,1.2,1.3],g:.12}},_o={},Ph=(r,t)=>{let e={spear:"f",bow:"b",cav:"c"}[t]+r;if(_o[e])return _o[e];let i=wi(e,!1);return i.generateMipmaps=!0,_o[e]=i},kx=`
attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; uniform vec3 uR; uniform vec3 uU; uniform vec3 uSh; uniform float uShadow; uniform float uFoot;
varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
void main(){ float a=iB.x; vec2 p=vec2(position.x,position.y-uFoot); p.x+=p.y*iB.z; vec2 q=vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a))*iA.z; vec3 w;
 if(uShadow>.5) w=iPos+vec3(uR.x,0.,uR.z)*q.x*.8+uSh*max(q.y,-.02)+vec3(0.,.022,0.); else w=iPos+uR*q.x+uU*q.y;
 float row=iA.y<0.?0.:1.; vUv=vec2((uv.x+iA.x)/8.,(uv.y+row)/2.); vT=iA.w; vAl=iB.y; vH=uv.y; vec4 mv=viewMatrix*vec4(w,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,Gx=`
uniform sampler2D map; uniform vec3 uTint; uniform vec3 uFog; uniform vec2 uFr; uniform float uShadow; varying vec2 vUv; varying float vT; varying float vAl; varying float vF; varying float vH;
float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec4 c=texture2D(map,vUv,-.6); float f=smoothstep(uFr.x,uFr.y,vF)*.75; if(uShadow<.5&&vAl<.99&&dz(gl_FragCoord.xy)>vAl) discard;
 if(uShadow>.5){ if(c.a<.1) discard; gl_FragColor=vec4(.022,.022,.018,.62*c.a*vAl*(1.-f)*(1.-vH*.45)); }
 else { float a=clamp((c.a-.45)/max(fwidth(c.a),.05)+.5,0.,1.); if(a<.04) discard; vec3 k=c.rgb; { float rd=clamp((k.r-max(k.g,k.b))*2.2,0.,1.); k=mix(k,k*vec3(.34,.42,.46),min(1.,rd*1.8)); } k=k*uTint*vT*(.40+.95*vH); k=mix(vec3(dot(k,vec3(.33))),k,1.12); gl_FragColor=vec4(mix(k,uFog,f),a); }
 #include <colorspace_fragment>
}`,un=0,Zi=(r,t)=>window.HIT15&&window.HIT15(r,t),yo=class{constructor(t,e,i,n){let s=a=>{let l=new ci(new Float32Array(e*a),a);return l.setUsage(qn),l};this.ft=n,this.P=s(3),this.A=s(4),this.Bb=s(4),this.cap=e,this.n=0;let o=a=>{let l=new Di;l.setAttribute("position",new _e(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),l.setAttribute("uv",new _e(new Float32Array([0,0,1,0,1,1,0,1]),2)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("iPos",this.P),l.setAttribute("iA",this.A),l.setAttribute("iB",this.Bb);let c=new pe({vertexShader:kx,fragmentShader:Gx,uniforms:{map:{value:t},uR:i.uR,uU:i.uU,uSh:i.uSh,uTint:i.uTint,uFog:i.uFog,uFr:i.uFr,uFoot:{value:n},uShadow:{value:a?1:0}},transparent:a,depthWrite:!a,side:Ee,alphaToCoverage:!a});a&&(c.polygonOffset=!0,c.polygonOffsetFactor=-3,c.polygonOffsetUnits=-3);let h=new Xt(l,c);return h.frustumCulled=!1,h.renderOrder=a?3:4,h};this.body=o(!1),this.sh=o(!0);{let a=this.body.material.clone();a.uniforms=this.body.material.uniforms,a.alphaToCoverage=!1,a.depthWrite=!1,a.depthFunc=Ns;let l=a.fragmentShader,c=l.lastIndexOf("}");a.fragmentShader=l.slice(0,c)+" if(mod(floor(gl_FragCoord.x*.5)+floor(gl_FragCoord.y*.5),2.)>.5) discard; gl_FragColor.rgb=gl_FragColor.rgb*.55+vec3(.42,.33,.20)*.55; }";let h=this.gh=new Xt(this.body.geometry,a);h.frustumCulled=!1,h.renderOrder=3.5,h.visible=!1,this.body.add(h)}{let a=new Di;a.setAttribute("position",new _e(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),a.setIndex([0,2,1,0,3,2]),a.setAttribute("iPos",this.P),a.setAttribute("iA",this.A),a.setAttribute("iB",this.Bb);let l=new pe({uniforms:{uFoot:{value:n}},transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iPos; attribute vec4 iA; attribute vec4 iB; uniform float uFoot; varying vec2 q; varying float a; void main(){ q=position.xz; a=iB.y; vec3 w=iPos+vec3(q.x*(uFoot>.12?.20:.115),uFoot*.0+.016,q.y*.075)*iA.z*1.15; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying vec2 q; varying float a; void main(){ float d=dot(q,q); if(d>1.) discard; gl_FragColor=vec4(.02,.02,.015,.46*(1.-d)*a); }",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),c=new Xt(a,l);c.frustumCulled=!1,c.renderOrder=3,this.con=c,this.sh.add(c)}}begin(){this.n=0,un=0}add(t,e,i,n,s,o,a,l,c,h){let d=this.n;d>=this.cap||(this.P.array.set([t,e,i],d*3),this.A.array.set([n,s,o,a],d*4),this.Bb.array.set([l,c,(h||0)*s+un*s,0],d*4),un=0,this.n++)}end(){this.P.needsUpdate=this.A.needsUpdate=this.Bb.needsUpdate=!0,this.body.geometry.instanceCount=this.sh.geometry.instanceCount=this.con.geometry.instanceCount=this.n}},$i=class{constructor(){this.b={}}add(t,e,i,n){let s=e.index?e.toNonIndexed():e.clone();return i&&s.applyMatrix4(i),(this.b[t]=this.b[t]||[]).push([s,n?new J(n):null]),this}build(t,e){for(let i in this.b){let n=0;for(let[u]of this.b[i])n+=u.attributes.position.count;let s=new Float32Array(n*3),o=new Float32Array(n*3),a=new Float32Array(n*2),l=new Float32Array(n*3).fill(1),c=0;for(let[u,f]of this.b[i]){let p=u.attributes.position.count;s.set(u.attributes.position.array,c*3),o.set(u.attributes.normal.array,c*3),u.attributes.uv&&a.set(u.attributes.uv.array,c*2);let v=u.attributes.color;for(let g=0;g<p;g++){let m=v?v.getX(g):1;l[(c+g)*3]=(f?f.r:1)*m,l[(c+g)*3+1]=(f?f.g:1)*m,l[(c+g)*3+2]=(f?f.b:1)*m}c+=p,u.dispose()}let h=new fe;h.setAttribute("position",new _e(s,3)),h.setAttribute("normal",new _e(o,3)),h.setAttribute("uv",new _e(a,2)),h.setAttribute("color",new _e(l,3));let d=new Xt(h,t[i]);d.castShadow=d.receiveShadow=!0,e.add(d)}this.b={}}},vt=(r,t,e,i=1,n=1)=>{let s=new kt(r,t,e),o=s.attributes.uv,a=s.attributes.normal;for(let l=0;l<o.count;l++){let c=Math.abs(a.getX(l))>.5?e:r,h=Math.abs(a.getY(l))>.5?e:t;o.setXY(l,o.getX(l)*c*i,o.getY(l)*h*n)}return s},ie=(r,t,e,i=8)=>new Fe(r,t,e,i),pt=(r,t)=>new Jt().multiplyMatrices(r,t);function Vx(r,t,e,i={}){let n=r/2,s=t/2,o=i.ridge??Math.max(.02,s-n*.75),a=i.p||.062,l=i.lift??.1*Math.min(1.6,r),c=[],h=[],d=[],u=i.rows||7,f=new F,p=new F,v=new F,g=[[-.5,0],[-.3,0],[-.22,.62],[0,1],[.22,.62],[.3,0]];for(let S=0;S<4;S++){let y=S<2?s:n,M=S%2?-1:1,x=Math.max(4,Math.round(2*y/a)),_=2*y/x,T=[];for(let A=0;A<x;A++)for(let[P,C]of g)T.push([(A+.5+P)*_-y,C*_*.3]);T.push([y,0]);let b=(A,P,C)=>{let[L,N]=T[A],B=S<2?s+(o-s)*P:n*(1-P);L=ce(L,-B,B);let U=Math.abs(T[A][0])/y,V=S<2?n*(1-P):s+(o-s)*P,G=e*(P*.66+.34*P*P)+l*Math.pow(Math.min(1,Math.abs(L)/y),4)*(1-P)*(1-P)+N+C;return S<2?[M*V,G,L*M*-1]:[L*M,G,M*V]};for(let A=0;A<u;A++){let P=A/u,C=(A+1)/u;for(let L=0;L<T.length-1;L++){let N=b(L,P,.014),B=b(L+1,P,.014),U=b(L+1,C,0),V=b(L,C,0);if(Math.abs(N[0]-B[0])+Math.abs(N[2]-B[2])<1e-5&&Math.abs(U[0]-V[0])+Math.abs(U[2]-V[2])<1e-5)continue;let G=.62+.38*T[L][1]/(_*.3)*1,q=.62+.38*T[L+1][1]/(_*.3);for(let nt of[[N,G],[B,q],[U,q*1.12],[N,G],[U,q*1.12],[V,G*1.12]]){c.push(...nt[0]);let at=nt[1]*(.92+.16*((A*7+L*3)%5)/5);d.push(at,at,at)}}}}let m=new fe;m.setAttribute("position",new Pt(c,3)),m.setAttribute("color",new Pt(d,3)),m.computeVertexNormals();let E=m.attributes.normal,w=m.attributes.position;for(let S=0;S<w.count;S+=3)if(E.getY(S)<0)for(let y=0;y<3;y++)E.setXYZ(S+y,-E.getX(S+y),-E.getY(S+y),-E.getZ(S+y));return{g:m,rl:o,lift:l}}function gs(r,t,e,i,n,s={}){let o=Vx(e,i,n,s);r.add("tile",o.g,t);let a=(l,c,h,d="tile")=>{let u=new F(...l),f=new F(...c),p=u.distanceTo(f),v=vt(h*1.5,h*2,p),g=new Jt().lookAt(u,f,new F(0,1,0));g.setPosition(u.clone().add(f).multiplyScalar(.5)),r.add(d,v,pt(t,g),"#d8dad6")};a([0,n+.02,-o.rl-.03],[0,n+.02,o.rl+.03],.036);for(let l of[-1,1]){r.add("tile",vt(.05,.1,.05),pt(t,O(0,n+.07,l*(o.rl+.03))),"#d8dad6");for(let c of[-1,1]){let d=null;for(let u=0;u<=5;u++){let f=u/5,p=[c*(e/2)*(1-f),n*(f*.66+.34*f*f)+o.lift*(1-f)**2+.03,l*(i/2+(o.rl-i/2)*f)];d&&a(d,p,.024),d=p}}}return r.add("wood",vt(e-.1,.035,i-.1),pt(t,O(0,-.012,0)),"#8a6a54"),o}function Wx(r,t,e){let i=[],n=[],s=[],l=(h,d)=>{let u=h/12,f=d/28*Math.PI*2,p=2.6,v=Math.cos(f),g=Math.sin(f),m=1/Math.pow(Math.pow(Math.abs(v),p)+Math.pow(Math.abs(g),p),1/p),E=Math.pow(1-u,.62),w=t*.5-r*.4,S=v*m*r/2*E,y=g*m*(w*Math.min(1,.55+E*.6)*0+t/2*(.36+.64*E)*1)*(u>=1?.36/.36:1);return[S,e*(1-Math.pow(1-u,1.35))+0,y]};for(let h=0;h<12;h++)for(let d=0;d<28;d++){let u=l(h,d),f=l(h,d+1),p=l(h+1,d+1),v=l(h+1,d),g=d/28*(r+t)*1.6,m=(d+1)/28*(r+t)*1.6,E=h/12*.9,w=(h+1)/12*.9;for(let[S,y,M]of[[u,g,E],[p,m,w],[f,m,E],[u,g,E],[v,g,w],[p,m,w]]){i.push(...S),n.push(y,M);let x=.62+.5*M;s.push(x,x,x)}}for(let h=0;h<28;h++){let d=l(0,h),u=l(0,h+1),f=-.055;[[d,0],[u,0],[u,f],[d,0],[u,f],[d,f]].forEach(([v,g],m)=>{i.push(v[0]*(g?.95:1),v[1]+g,v[2]*(g?.95:1)),n.push(m%2*.3+h*.3,g?0:.1),s.push(.55,.55,.55)})}let c=new fe;return c.setAttribute("position",new Pt(i,3)),c.setAttribute("uv",new Pt(n,2)),c.setAttribute("color",new Pt(s,3)),c.computeVertexNormals(),c}function ur(r,t,e,i,n,s,o){for(let[a,l,c]of[[s,e,O(0,i/2,n/2)],[s,e,O(0,i/2,-n/2,0,Math.PI)],[o,n,O(e/2,i/2,0,0,Math.PI/2)],[o,n,O(-e/2,i/2,0,0,-Math.PI/2)]])r.add(a,new Ne(l,i),pt(t,c))}function xo(r,t,e,i,n,s,o,a){let l=pt(O(t,e,i,0,n),O(0,0,0,0,0,0,s,s,s)),c=.92,h=.62,d=.44;r.add("stone",vt(c+.1,.1,h+.1,1.1,1.1),pt(l,O(0,0,0))),ur(r,pt(l,O(0,.03,0)),c,d,h,"hf","hs");let u=pt(l,O(0,d+.05,0,0,Math.PI/2));if(o==="flat"){r.add("stone",vt(c+.06,.07,h+.06,1.2,1.2),pt(l,O(0,d+.05,0)),"#e8cfa4");for(let f of[-1,1])r.add("stone",vt(.05,.09,h+.06,1.2,1.2),pt(l,O(f*(c/2+.01),d+.12,0)),"#e8cfa4");for(let f of[-1,1])r.add("stone",vt(c+.06,.09,.05,1.2,1.2),pt(l,O(0,d+.12,f*(h/2+.01))),"#e8cfa4")}else o==="thatch"?r.add("thatch",Wx(h+.4,c+.36,.36),u):gs(r,u,h+.36,c+.34,.31,{ridge:(c+.34)/2*.74});if(r.add("wood",vt(.3,.03,.12),pt(l,O(0,.03,h/2+.1)),"#a08a74"),a()<.7)for(let f=0;f<3;f++)r.add("wood",vt(.1,.09,.1),pt(l,O(c/2+.1+f%2*.11,.05+(f>1?.09:0),-.1+f*.05,0,a())),"#c9a37a");if(a()<.6)for(let f=0;f<2;f++)r.add("clay",new ss(.05,10,8),pt(l,O(-c/2-.09,.05,.12+f*.11,0,0,0,1,1.15,1)))}var rf={moat:{az:-.42,el:38,gate:2,B:[-17,-12.6,-8.4,-4.6,-1.25,7.2,11.2]},river:{az:-.18,el:40,gate:1,B:[-15,-10,-5.4,-1.4,7.4,12]},mount:{az:-.6,el:36,gate:0,B:[-14,-9.6,-6.2,-3.4,-1,7,9.4,12]},snow:{az:-.52,el:39,gate:1,B:[-13,-8,-3.2,7.6,11.6]},harbor:{az:-.3,el:42,gate:2,B:[-16,-11,-6.6,-1.8,7.6,11.6]},desert:{az:-.05,el:39,gate:3,B:[-15,-10.5,-6.2,-1.9,7.1,10.8]},plain:{az:-.7,el:37,gate:4,B:[-18,-12,-6.8,-1.6,7.6,12.6]}},Mo=class extends Rn{get arch(){return rf[this.o.mood==="snow"&&this.terr==="mount"?"snow":this.terr]||rf.plain}constructor(t,e){if(e.pmood&&(e={...e,mood:e.pmood,season:e.pseason,seed:7}),super(t,e),this.R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.siege){let i=this.arch;this.elH=i.el,this.fire.clear(),this.fireN=0,this.glowK=0,this.fireSpots=this.fs14;for(let[n,s]of this.camp)this.fire.add(n,this.h(n,s)+.02,s,.16,0,.55);this.az=this.az0=this.arch.az,this.tgt.x=ii-.05}else this.elH=31,this.az=this.az0=-.36,this.tgt.x=ii,this.tgt.z=Xe+.05;this.el=ds.degToRad(this.elH||38),this.resize(),e.plate&&this.setPlate(e.plate)}get terr(){return this.o.terr||"plain"}WHv(){return Cn}riverX(t){return this.terr==="moat"?6.83:5.45+Math.sin(t*.55+.6)*.1}fordK(t){let e=0;for(let i of this.fords||[])e=Math.max(e,1-Rt(.45,.95,Math.abs(t-i)));return e}wetAt(t,e){let i=0,n=this.terr;if(n==="moat"){let s=5.92+(oi(t*1.3+3,e*1.3)-.5)*.34+Math.sin(e*.7)*.05;i=Rt(0,.34,t-s)*(1-Rt(7.95,8.05,t))}if(n==="river"){let s=Math.abs(t-this.riverX(e))+(oi(t*2.2+3,e*2.2)-.5)*.22;i=1-Rt(.62,1.02,s),i=Math.min(i,1-this.fordK(e)*.62)}if(n==="harbor"){let s=e-(4.86+Math.sin(t*.8)*.12+(t<4.4?(4.4-t)*.55:0))+(oi(t*2,e*2)-.5)*.2;i=Math.max(i,Rt(0,.7,s)*(t>7.9?1-Rt(7.9,8,t):1))}return i}h(t,e){return this.h16(t,e)+(this.pit?this.crH(t,e):0)}h16(t,e){let i=super.h(t,e),n=this.terr;if(!this.o.siege&&this.H15){let s=0;for(let[a,l,c]of this.H15){let h=Math.hypot(t-a,(e-l)*1.08)+(oi(t*1.1+a,e*1.1)-.5)*.42,d=(c>.5?.74:.44)*(1-Rt(.32,c>.5?2.05:1.45,h));s=Math.max(s,d)+Math.min(s,d)*.25}i+=s;let o=Math.max(-2.2-t,t-13.8,-1.4-e,0);o>0&&(i+=Rt(0,7,o)*(1.1*ri(t*.16+3,e*.16+5)+.25*ri(t*.6,e*.6)))}if(this.o.siege&&(i=Ut(i,Wl+i*.35,Rt(8.75,9.55,t))),n==="river"||n==="harbor"||n==="moat"){let s=this.wetAt(t,e);i=Ut(i*(1-Rt(0,.5,s)*.8),-.4,s)}if(n==="mount"){i-=.5*(1-Rt(2.6,7.3,t));for(let o of[ye(6,1),ye(6,6)]){let a=Math.hypot(t-o[0],(e-o[1])*1.05)+(oi(t*2.6,e*2.6)-.5)*.18;i=Math.max(i,Ut(i,.62+o[1]*0,1-Rt(.55,1.12,a)))}let s=e<-.35?-.35-e:e>6.6?e-6.6:0;s>0&&(i+=Rt(2.4,4.6,t)*(1-Rt(7.3,7.9,t))*Rt(0,1.1,s)*(1.1+oi(t*1.2,e*1.2)*1.5)),t>13&&(i+=Rt(13,19,t)*2.6*ri(t*.3,e*.3))}if(n==="desert"&&(t<-1||e<-1.2||e>7.4)){let s=Math.max(-1-t,-1.2-e,e-7.4);i+=Rt(0,4,s)*(.55+.55*Math.sin(t*.7+e*.45+Math.sin(e*.4)*1.4))}return t>8.9||n!=="moat"||(i*=.6),i}deck(t,e){if(this.terr==="moat"){if(this.brK>.98&&Math.abs(e-re)<.92&&t>5.62&&t<7.95)return .075;if(this.pont&&Math.abs(e-this.pont[1])<.4&&t>5.7&&t<8)return .05;if(this.rub&&Math.abs(e-this.rub[1])<.52&&t>5.7&&t<9.2)return this.rubY(t)}return this.terr==="harbor"&&Math.abs(e-ye(5,6)[1])<.44&&t>4.4&&t<7.85?.09:null}rubY(t){return .06+.62*Rt(6.6,8.1,t)+.05*Math.sin(t*9)}ground0(t,e){let i=this.deck(t,e);return i??(this.o.siege&&t>Ie-Oe/2-.02&&t<Ie+Oe/2+.02?Math.abs(e-re)<Pn+.12||this.terr==="harbor"&&Math.abs(e-ye(8,6)[1])<.4?Math.max(.03,this.h(t,e)):Cn:this.h(t,e))}ground(){this.o.siege||(this.H15=this.hills.map(M=>[...M]),this.hills.length=0);let t=this.o,e=this.sea,i=this.wx.k,n=t.mood,s={...sf[n]||sf.plain};this.P=s;let o=n==="waste";this.wet=i==="rain"?1:i==="fog"?.5:i==="snow"||n==="snow"?.25:o?0:.34,this.terr==="river"&&(this.fords=[ye(6,1)[1],re,ye(6,6)[1]]),this.brK=0,e==="\uAC00\uC744"&&n!=="snow"&&(s.grass=[1.45,1.02,.75],s.sun="#F8CC90"),e==="\uBD04"&&n!=="snow"&&(s.grass=[1.06,1.1,1.02]),e==="\uACA8\uC6B8"&&n!=="snow"&&!o&&(s.grass=[1.3,1.12,1.5],s.g*=.7);let a=new J(s.sun),l=i==="rain"||i==="fog"||i==="snow",c=this.S,h=this.sun,d=this.sd=new F(-.8,l?.62:.5,-.4).normalize();h.position.set(ii+d.x*20,d.y*20,Xe+d.z*20),h.color.copy(a).lerp(new J("#dfe6ea"),l?.65:0),h.intensity=l?1.75:4.3;let u=h.shadow;u.mapSize.set(4096,4096),Object.assign(u.camera,{left:-14,right:14,top:11.5,bottom:-10.5,near:2,far:46}),u.bias=-4e-4,u.normalBias=.02,u.radius=2.2,this.R.shadowMap.type=Vi,c.children.filter(M=>M.isHemisphereLight).forEach(M=>{M.color.set(s.sky),M.groundColor.set(s.gnd),M.intensity=l?2.2:1.35});let f=new J(s.fog).lerp(new J("#8f9a9c"),l?.45:0);c.fog.color.copy(f),c.background=f.clone(),this.env.uFog.value.copy(f),this.env.uSh.value.set(-d.x/d.y*.74,0,-d.z/d.y*.74);let p=l?[.46,.5,.54]:[.56,.52,.46];this.env.uTint.value.set(...p);{let M=new _n,x=new ss(10,32,16),_=new pe({side:hi,uniforms:{a:{value:new J(s.sky)},b:{value:f},c:{value:new J(s.gnd)},s:{value:a},d:{value:d}},vertexShader:"varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 a,b,c,s,d; varying vec3 v; void main(){ vec3 n=normalize(v); vec3 k=n.y>0.?mix(b*1.15,a*.85,pow(n.y,.5)):mix(b*.8,c*.5,pow(-n.y,.4)); k+=s*pow(max(dot(n,d),0.),60.)*${l?"1.":"7."}+s*pow(max(dot(n,d),0.),6.)*${l?".12":".5"}; gl_FragColor=vec4(k,1.); }`});M.add(new Xt(x,_));let T=new er(this.R);this.envT=T.fromScene(M,.02).texture,c.environment=this.envT,c.environmentIntensity=l?.55:.42,T.dispose(),x.dispose(),_.dispose()}let v=M=>new Sn({vertexColors:!0,roughness:.9,metalness:0,...M}),g=this.wet,m=n==="snow",E=(M,x)=>(m&&(M.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vNw=normalize(mat3(modelMatrix)*objectNormal);`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.92),smoothstep(.35,.8,vNw.y)*${x});`)}),M),w=M=>{let x=M.onBeforeCompile;return M.onBeforeCompile=_=>{x&&x(_),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.)).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; `+qi.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")).replace("#include <map_fragment>",`#include <map_fragment>
 { float l=dot(diffuseColor.rgb,vec3(.33,.45,.22)); diffuseColor.rgb=mix(vec3(l)*vec3(1.05,1.02,.94),diffuseColor.rgb,.30)*1.05; vec2 q=vec2(vQ.z+vQ.x*.7,vQ.y); float st=nN(vec2(q.x*2.3,q.y*.5))*.6+nN(q*vec2(7.,1.6))*.4; diffuseColor.rgb*=.72+.46*st; float mo=smoothstep(.50,.78,nN(q*vec2(1.6,1.1)+4.)*.6+nN(q*6.)*.4+(.55-vQ.y)*.20); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.075,.022)*(.7+nN(q*30.)*.8),mo*${o||m?".1":".62"}); diffuseColor.rgb*=smoothstep(-.5,.5,vQ.y)*.35+.65; }`)},M.customProgramCacheKey=()=>"moss"+m+o,M},S=wi("stone");this.K=new $i;let y=o;this.mats={stone:E(v({map:S,bumpMap:S,bumpScale:3,roughness:.92-.3*g,color:y?"#e9c79a":"#cfd2cc"}),.85),tile:E(v({color:"#4b504e",roughness:.62-.22*g,metalness:.05,side:Ee}),.9),wood:E(v({map:ms(128,128,(M,x,_)=>{let T=Ge(3);M.fillStyle="#74614c",M.fillRect(0,0,x,_);for(let b=0;b<220;b++){let A=50+T()*90|0;M.fillStyle=`rgba(${A+18},${A+2},${A*.78|0},.30)`,M.fillRect(0,T()*_,x,1+T()*2)}},1),roughness:.86-.25*g}),.5),hf:v({map:wi("house_f",!1),roughness:.95}),hs:v({map:wi("house_s",!1),roughness:.95}),pav:v({map:wi("pavil",!1),roughness:.75}),gate:v({map:wi("gate",!1),roughness:.7}),thatch:E(v({map:wi("thatch"),bumpMap:wi("thatch"),bumpScale:2,roughness:1,color:"#e6dcc6"}),.9),cloth:v({roughness:1,side:Ee}),clay:v({color:"#6b4634",roughness:.5}),rock:E(v({map:wi("dirt"),bumpMap:wi("dirt"),bumpScale:3,color:y?"#c9a274":"#8f8d84",roughness:.95-.3*g}),.9)},this.mats.stone=w(this.mats.stone),this.terrain()}terrain(){let s=new Ne(52,40,400,300);s.rotateX(-Math.PI/2),s.translate(ii+1,0,Xe-6);let o=s.attributes.position,a=new Float32Array(o.count*4),l=this.o,c=this.terr,h=this.P,d=Object.keys(l.cells).filter(v=>l.cells[v]==="f").map(v=>ye(...v.split(",").map(Number)));for(let v=0;v<o.count;v++){let g=o.getX(v),m=o.getZ(v),E=this.h(g,m);o.setY(v,E);let w=.14,S=Math.hypot(this.h(g+w,m)-E,this.h(g,m+w)-E)/w,y=ri(g*.55+20,m*.55,4),M=ri(g*1.9,m*1.9+8,3),x=Rt(.66-h.g*.46,.8-h.g*.3,y*.8+M*.32),_=Math.abs(m-(Xe+Math.sin(g*.42)*.55+(M-.5)*.5)),T=(1-Rt(.1,.62,_))*.8;if(l.siege&&g>9.4){let L=1-Rt(.3,.95,Math.abs(g-11.55-Math.sin(m*.5)*.5+(M-.5)*.7));T=Math.max(T,L)}for(let[L,N]of d){let B=Math.hypot(g-L,m-N);B<1&&(x=Math.max(x,(1-Rt(.4,1,B))*.8))}x*=1-T*.85;let b=this.wetAt(g,m),A=Rt(0,.25,b);x*=1-A;let P=Rt(.75,1.5,S+(M-.5)*.5);c==="mount"&&(P=Math.max(P,Rt(.25,.5,E-.1)*.9*(g<8?1:0)));let C=g<-.4?1-Rt(.5,2.4,Math.abs(g+1.8)):0;x*=1-C*.55,l.siege&&g>8.6&&g<17&&(x*=.62);for(let[L,N]of this.pools){let B=Math.hypot(g-L,m-N);b=Math.max(b,(1-Rt(.36,.82,B))*.9)}a.set([x,b,T,P],v*4)}s.setAttribute("aS",new _e(a,4)),s.computeVertexNormals();let u=this.wet,f=new Sn({map:wi("dirt"),roughness:1,metalness:0});f.onBeforeCompile=v=>{Object.assign(v.uniforms,{tG:{value:wi("grass")},tR:{value:wi("stone")},cD:{value:new F(...h.dirt)},cG:{value:new F(...h.grass)},uWet:{value:u}}),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS; varying vec4 vS; varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=aS; vP=position;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG; uniform sampler2D tR; uniform vec3 cD; uniform vec3 cG; uniform float uWet; varying vec4 vS; varying vec3 vP; float gWet; ${qi.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")}`).replace("#include <map_fragment>",`vec2 q=vP.xz*.36; mat2 r=mat2(.8,.6,-.6,.8); vec3 d=texture2D(map,q).rgb, d2=texture2D(map,r*q*.31).rgb; d=d*(d2/vec3(.245,.153,.071)*.55+.45); d=mix(vec3(dot(d,vec3(.35,.5,.15))),d,.66)*cD*.92; vec3 gg=texture2D(tG,q*1.05).rgb, g2=texture2D(tG,r*q*.29).rgb; gg=gg*(g2/vec3(.109,.107,.026)*.5+.5)*cG; gg=mix(vec3(dot(gg,vec3(.33))),gg,.74)*vec3(1.02,.98,1.0);
    float lum=dot(gg,vec3(.33)); float nz=wvN(vP.xz*1.7)*.6+wvN(vP.xz*5.3)*.4; float ga=smoothstep(.36,.64,vS.x+(nz-.5)*.75+(lum-.09)*1.6); vec3 k=mix(d,gg,ga); k*=mix(1.,1.16,vS.z*(1.-ga)); vec3 rk=mix(vec3(dot(d,vec3(.4))),d,.35)*1.15; k=mix(k,rk,vS.w*smoothstep(.3,.6,nz+vS.w*.4));
    float pud=smoothstep(.62,.70,wvN(vP.xz*.83+11.)*.75+wvN(vP.xz*2.9)*.25+(uWet-.6)*.11+vS.z*.045-vS.w)*(1.-ga)*step(.2,uWet); float damp=clamp(uWet*.55*(1.-ga*.5)+smoothstep(.02,.35,vS.y)*.9,0.,1.); gWet=max(damp*.62,pud*.97); k*=mix(1.,.52,max(damp*.8,pud)); diffuseColor.rgb=k;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.97,.06,smoothstep(.55,.97,gWet)); roughnessFactor=min(roughnessFactor,1.-gWet*.45);").replace("#include <normal_fragment_maps>","{ float e=.02; float a=nN(vP.xz*26.)+nN(vP.xz*61.)*.5; float bx=nN((vP.xz+vec2(e,0.))*26.)+nN((vP.xz+vec2(e,0.))*61.)*.5-a, bz=nN((vP.xz+vec2(0.,e))*26.)+nN((vP.xz+vec2(0.,e))*61.)*.5-a; vec3 nw=vec3(-bx,0.,-bz)*.55*(1.-smoothstep(.6,.95,gWet)); normal=normalize(normal+(viewMatrix*vec4(nw,0.)).xyz); }")};let p=this.terM=new Xt(s,f);p.receiveShadow=!0,this.S.add(p)}water(){let t=this.terr,e=[];if(t==="river"||t==="moat"){let l=new Ne(t==="moat"?2.5:3,44,1,1);l.rotateX(-Math.PI/2),l.translate(t==="moat"?6.85:5.45,0,-5),e.push([l,-.13])}if(t==="harbor"){let l=new Ne(46,16,1,1);l.rotateX(-Math.PI/2),l.translate(6,0,12),e.push([l,-.1])}for(let[l,c]of this.pools){let h=new Ne(1.7,1.7);h.rotateX(-Math.PI/2),h.translate(l,0,c),e.push([h,-.045])}if(!e.length)return;let i=this.sea==="\uACA8\uC6B8"||this.o.mood==="snow",n=t==="river"||t==="moat"?1:0,s=new Sn({color:i?"#b9cdd6":t==="marsh"?"#39412c":"#2f4642",roughness:i?.28:.09,metalness:0,transparent:!0,opacity:i?.94:.84}),o=this.env.uTime,a=this.wx.k==="rain"?1:0;s.onBeforeCompile=l=>{l.uniforms.uTime=o,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vP; ${qi.replace(/\bh\(/g,"hN(").replace(/\bn\(/g,"nN(").replace(/\bwv\(/g,"wvN(")}`).replace("#include <normal_fragment_maps>",`{ vec2 q=vP.xz; vec2 f=vec2(${t==="moat"?"uTime*.03,-uTime*.10":n?"uTime*.05,-uTime*.55":"uTime*.12,uTime*.10"}); float e=.03; vec2 a=q*vec2(3.4,${n?"1.7":"3.4"})+f*2., b=q*8.5+f*4.; float h0=nN(a)+nN(b)*.4${a?"+nN(q*24.+uTime*7.)*.35":""}; float h1=nN(a+vec2(e*3.4,0.))+nN(b+vec2(e*8.5,0.))*.4${a?"+nN((q+vec2(e,0.))*24.+uTime*7.)*.35":""}; float h2=nN(a+vec2(0.,e*3.))+nN(b+vec2(0.,e*8.5))*.4${a?"+nN((q+vec2(0.,e))*24.+uTime*7.)*.35":""}; vec3 n=vec3(h0-h1,0.,h0-h2)*${i?".25":"1.35"}; normal=normalize(normal+(viewMatrix*vec4(n,0.)).xyz); }`).replace("#include <color_fragment>",`#include <color_fragment>
 { vec2 q=vP.xz; float fo=nN(q*vec2(5.,${n?"1.6":"5."})+vec2(0.,-uTime*${n?"1.5":".2"})); diffuseColor.rgb+=vec3(.22,.25,.24)*smoothstep(.86,.99,fo)*${i?"0.":t==="river"?".8":".12"}; ${i?"float ck=smoothstep(.03,.0,abs(nN(q*4.)-.5)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.93,.97),ck*.5);":""} }`)};for(let[l,c]of e){let h=new Xt(l,s);h.position.y=c,h.renderOrder=1,h.receiveShadow=!0,this.S.add(h)}}flora(){let t=this.rnd,e=this.o,i=e.mood,n=i==="snow",s=this.terr,o=this.sea,a=i==="waste",l=n?"pineS":"pine",c=n?"winter":o==="\uBD04"?"spring":o==="\uAC00\uC744"?"autumn":o==="\uACA8\uC6B8"?"winter":"green",h=[],d=this.wx.k==="rain"?.8:.98;this.cellTrees={};let u=(T,b,A,P)=>!e.siege&&T>-3.6&&T<16&&b>-2.6&&b<10||h.push([T,this.h(T,b)-.02,b,P?l:c,t()*3|0,A*(P?.185:.172),d*(.86+t()*.24),t()<.5]);for(let T in e.cells)if(e.cells[T]==="f"){let[b,A]=ye(...T.split(",").map(Number));if(e.siege)for(let P=0;P<3;P++){let C=P*2.1+t();u(b+Math.cos(C)*.27,A+Math.sin(C)*.25,.52+t()*.18,t()<.35)}else for(let P=0;P<5;P++){let C=Math.PI*(1.02+P*.24)+(t()-.5)*.12;u(b+Math.cos(C)*.46,A+Math.sin(C)*.44,.62+t()*.24,t()<.4)}}let f=a?60:i==="forest"?620:i==="hill"||s==="mount"?430:360;for(let T=0,b=0;T<f&&b<6e3;b++){let A=ii+(t()-.5)*42,P=Xe+(t()-.66)*32;Math.hypot(Math.max(-3.4-A,0,A-12.4),Math.max(-1-P,0,P-7.3))<.1||P>8.6&&t()<.75||e.siege&&A>7.4&&A<9.8||e.siege&&A>9.8&&A<21&&t()<.72||A>-5.4&&A<5.4&&P>-7.4&&P<0&&t()<.88||A<-.8&&A>-4.8&&P>-.8&&P<7.4||this.wetAt(A,P)>.1||ri(A*.33+3,P*.33)<.45&&t()<.86||(u(A,P,.62+t()*.38,t()<(i==="hill"||s==="mount"?.75:.3)),T++)}let p={el:this.el,uRt:this.env.uR,uTime:this.env.uTime,uFog:this.env.uFog,uFr:this.env.uFr,uPos:this.uPos},v=this.wx.k!=="clear"&&this.wx.k!=="wind",g=n?[.98,1.02,1.08]:v?[.8,.86,.86]:[1.04,.98,.84];this.S.add(hn(h,{...p,uTint:{value:new F(...g)},map:Pi("art/n_trees.webp"),sun:this.sd,sway:.012*(this.wx.k==="wind"?3:1)}));let m=[],E=[],w=a?160:n?700:3e3;for(let T=0;T<w*7&&E.length<w;T++){let b=ii+(t()-.45)*27,A=Xe+(t()-.55)*19;ri(b*.55+20,A*.55,4)<.52-this.P.g*.22+t()*.16||Math.abs(A-Xe-Math.sin(b*.42)*.55)<.5&&t()<.8||e.siege&&b>7.6&&b<8.95||this.deck(b,A)!=null||this.wetAt(b,A)>.12||E.push([b,this.h(b,A)-.012,A,"grass",t()<.85?t()<.5?0:1:2,.06+t()*.08,.42+t()*.3,t()<.5])}if(s==="river"||s==="marsh"||s==="harbor"||s==="moat")for(let T=0;T<900;T++){let b,A;if(s==="moat"){if(A=-16+t()*27,b=5.98+t()*.3-t()*t()*.5,Math.abs(A-re)<1)continue}else if(s==="river"){if(A=-9+t()*20,b=this.riverX(A)+(t()<.5?-1:1)*(.84+t()*.2),this.fordK(A)>.3)continue}else{let C=this.pools[t()*this.pools.length|0];if(!C||T>420)break;let L=t()*6.3;b=C[0]+Math.cos(L)*(.5+t()*.14),A=C[1]+Math.sin(L)*(.5+t()*.14)}let P=t()<.45;E.push([b,Math.max(-.12,this.h(b,A))-.02,A,"grass",P?3:t()<.5?0:1,(P?.15:.1)+t()*.12,.42+t()*.34,t()<.5])}if(s==="moat"||s==="river")for(let T=0;T<46;T++){let b=-15+t()*26;if(Math.abs(b-re)<1.3||this.fordK(b)>.1)continue;let A=(s==="moat"?5.62:this.riverX(b)-1.15)-t()*.35;b>-.4&&b<6.6&&t()<.7||m.push([A,this.h(A,b)-.03,b,"green",t()*3|0,(.24+t()*.22)*.172,d*(.8+t()*.2),t()<.5])}if(e.siege&&!a)for(let T=0;T<260;T++){let b=-6+t()*17;Math.abs(b-re)<Pn+.3||E.push([Ie-Oe/2-.06-t()*.08,s==="moat"?-.14:0,b,"grass",t()*3|0,.12+t()*.16,.44+t()*.25,t()<.5])}let S=n?[1.5,1.35,1.9]:o==="\uAC00\uC744"?[1.5,1.06,.75]:o==="\uACA8\uC6B8"?[1.45,1.2,1.05]:a?[1.5,1.2,.8]:[.74,.74,.5];this.S.add(hn(E,{...p,map:Pi("art/n_grassclump.webp"),uTint:{value:new F(...S).multiplyScalar(d*.92)},sway:.09})),m.length&&this.S.add(hn(m,{...p,uTint:{value:new F(...g)},map:Pi("art/n_trees.webp"),sun:this.sd,sway:.02}));let y=T=>{let b=new Gi(1,2),A=b.attributes.position;for(let C=0;C<A.count;C++){let L=A.getX(C),N=A.getY(C),B=A.getZ(C),U=.72+.5*oi(L*1.5+T,B*1.5+N*1.7)+.12*oi(L*5+T,B*5+N*4);A.setXYZ(C,L*U,N*U*.72,B*U)}b.computeVertexNormals();let P=b.attributes.uv;for(let C=0;C<P.count;C++)P.setXY(C,A.getX(C)*.5+A.getZ(C)*.3,A.getY(C)*.6+A.getZ(C)*.3);return b},M=[y(3),y(9),y(17)];this.rocks=M;let x=this.K,_=(T,b,A,P)=>x.add("rock",M[t()*3|0],O(T,this.h(T,b)+A*.12,b,0,t()*6,0,A,A*(P||1),A*(.8+t()*.4)));for(let T=0;T<110;T++){let b=ii+(t()-.5)*26,A=Xe+(t()-.6)*18,P=b>-.6&&b<12&&A>-.6&&A<6.6;this.deck(b,A)!=null||this.wetAt(b,A)>.1||e.siege&&b>5.5&&b<9.4&&s==="moat"||e.siege&&b>7.4&&b<9||_(b,A,P?.02+t()*.03:.03+t()*t()*.24)}if(s==="river")for(let T of this.fords)for(let b=0;b<13;b++)_(4.7+b*.125+(t()-.5)*.12,T+(t()-.5)*.6,.05+t()*.05,.7);if(s==="mount")for(let T=0;T<120;T++){let b=4.6+t()*3,A=-1.6+t()*9.6,P=Math.min(...[ye(6,1),ye(6,6)].map(C=>Math.hypot(b-C[0],A-C[1])));P<.68||A>1.75&&A<4.4||P>1.25&&A>-.3&&A<6.5||_(b,A,.09+t()*.16,1.1+t()*.8)}}props(){let t=this.K,e=this.rnd,i=this.o,n=(m,E)=>this.h(m,E),o="#"+new J(i.color(i.aO??1)).clone().lerp(new J("#5a4636"),.25).getHexString(),a="#"+new J(i.color(i.dO)).lerp(new J("#5a4636"),.3).getHexString();this.camp=[],this.cf=[];let l=(m,E,w,S)=>{let y=n(m,E),M=O(m,y,E,0,e()*.8-.4,0,w,w,w),x=16,_=(T,b,A,P,C)=>{let L=[],N=[],B=[];for(let V=0;V<x*2;V++){let G=V/(x*2)*6.2832,q=(V+1)/(x*2)*6.2832,nt=Z=>1+(Z%2?.035:-.015),at=(Z,lt,Et)=>[Math.cos(Z)*Ut(T,b,Et)*nt(lt),P+A*(Et-(C?Math.sin(Et*Math.PI)*.1:0)),Math.sin(Z)*Ut(T,b,Et)*nt(lt)],It=4;for(let Z=0;Z<It;Z++){let lt=at(G,V,Z/It),Et=at(q,V+1,Z/It),Bt=at(q,V+1,(Z+1)/It),ut=at(G,V,(Z+1)/It);for(let Se of[lt,Bt,Et,lt,ut,Bt])L.push(...Se);let Ft=V%2?.95:.8;for(let Se=0;Se<6;Se++)B.push(Ft,Ft,Ft)}}let U=new fe;return U.setAttribute("position",new Pt(L,3)),U.setAttribute("color",new Pt(B,3)),U.computeVertexNormals(),U};t.add("cloth",_(.4,.4,.22,0),M,"#c8b893"),t.add("cloth",_(.47,.03,.4,.2,1),M,"#dccfae"),t.add("cloth",_(.475,.455,.045,.185),M,S),t.add("cloth",_(.415,.405,.05,0),M,S),t.add("wood",ie(.012,.015,.8),pt(M,O(0,.4,0))),t.add("cloth",new Ne(.18,.21),pt(M,O(0,.105,.412)),"#2a211a");for(let T=0;T<8;T++){let b=T*.785+.3;t.add("wood",ie(.003,.003,.42,4),pt(M,O(Math.cos(b)*.53,.12,Math.sin(b)*.53,Math.sin(b)*-.9,0,Math.cos(b)*.9)),"#d8cbb0")}},c=(m,E,w)=>{let S=O(m,n(m,E),E,0,w,0,.72,.72,.72);t.add("wood",vt(.5,.02,.02),pt(S,O(0,.22,0)));for(let y of[-1,1])t.add("wood",ie(.013,.016,.3),pt(S,O(y*.23,.13,0)));for(let y=0;y<6;y++)t.add("wood",ie(.006,.007,.62,5),pt(S,O(-.2+y*.08,.3,.03,-.14,0,(e()-.5)*.08)),"#a5825c"),t.add("clay",new Mi(.013,.06,5),pt(S,O(-.2+y*.08,.62,-.015,-.14)),"#b9bdbb")},h=(m,E,w)=>t.add("wood",vt(.13*w,.12*w,.13*w),O(m,n(m,E)+.055*w,E,0,e()*2),"#b8906a"),d=(m,E)=>t.add("wood",ie(.05,.045,.13,12),O(m,n(m,E)+.06,E),"#8a674a"),u=(m,E,w,S)=>{let y=Math.ceil(Math.hypot(w-m,S-E)/.16),M=-Math.atan2(S-E,w-m);for(let x=0;x<=y;x++){let _=Ut(m,w,x/y),T=Ut(E,S,x/y);t.add("wood",ie(.013,.017,.3+e()*.05,6),O(_,n(_,T)+.12,T,(e()-.5)*.1,0,(e()-.5)*.1),"#9a785a")}for(let x of[.1,.21])t.add("wood",vt(Math.hypot(w-m,S-E),.018,.018),O((m+w)/2,n((m+w)/2,(E+S)/2)+x,(E+S)/2,0,M),"#8d6c50")},f=(m,E,w)=>{let S=O(m,n(m,E)+.13,E,0,w);t.add("wood",ie(.02,.02,.8,7),pt(S,O(0,0,0,0,0,Math.PI/2)),"#8a6a4e");for(let y=0;y<7;y++)for(let M of[-1,1])t.add("wood",ie(.004,.011,.42,6),pt(S,O(-.33+y*.11,0,0,M*.8)),"#a07c5a")},p=(m,E,w)=>{let S=O(m,n(m,E),E,0,w);for(let y of[-1,1]){t.add("wood",vt(.72,.04,.04),pt(S,O(0,.08,y*.17))),t.add("wood",vt(.04,.46,.04),pt(S,O(.12,.28,y*.17,0,0,.42))),t.add("wood",vt(.04,.46,.04),pt(S,O(-.06,.28,y*.17,0,0,-.42)));for(let M of[-.28,.28])t.add("wood",ie(.09,.09,.03,14),pt(S,O(M,.08,y*.21,Math.PI/2)))}t.add("wood",ie(.018,.018,.42,8),pt(S,O(.03,.47,0,Math.PI/2))),t.add("wood",vt(.95,.03,.03),pt(S,O(-.16,.4,0,0,0,.42)),"#a5815f"),t.add("rock",this.rocks[1],pt(S,O(.27,.5,0,0,0,0,.09,.09,.09)))},v=i.siege;if([[-3.6,.2,.72],[-4.5,1.2,.75],[-3.7,3,.72],[-4.6,3.9,.78],[-3.5,5.7,.75],[-4.4,6.4,.72],[-5.3,2.4,.7],[-5.6,.2,.7],[-5.5,5.1,.72],[-6.4,3.6,.72],[-5.2,-2,.7],[-6.2,-3.2,.7],[-5,-4.4,.68],[-6.6,-.9,.7]].forEach(([m,E,w])=>{v&&this.wetAt(m,E)<.1&&l(m,E,w,o)}),v&&(this.cf.push([-2.9,2],[-3,4.6]),c(-2.5,2.7,1.3),c(-2.6,5.4,1.4)),v)for(let m=0;m<22;m++)(e()<.6?h:d)(-2.6-e()*2.6,-1+e()*7,.55+e()*.4);v&&this.engines(t),this.flags=[[-2.7,1.2],[-2.8,4]],!v&&this.terr==="plain"&&(((E,w,S,y)=>{for(let M=0;M<y/.11;M++)for(let x=0;x<S/.5;x++){let _=E+(x+.5)*.5-S/2,T=w+M*.11-y/2;t.add("cloth",vt(.48,.05,.05),O(_,n(_,T)+.02,T),this.sea==="\uAC00\uC744"?"#b8923c":this.sea==="\uACA8\uC6B8"?"#8d846c":"#5f7038")}})(3.6,-2.9,2.6,1.1),xo(t,1.2,n(1.2,-3.3),-3.3,.3,.95,"thatch",e),xo(t,5.7,n(5.7,-3.5),-3.5,-.25,.7,"thatch",e));for(let[m,E]of this.cf){let w=n(m,E);for(let S=0;S<5;S++)t.add("wood",ie(.014,.018,.2,6),O(m+Math.cos(S*1.25)*.05,w+.05,E+Math.sin(S*1.25)*.05,Math.sin(S*1.25)*.9,0,-Math.cos(S*1.25)*.9),"#4a3626");for(let S=0;S<8;S++)t.add("rock",this.rocks[0],O(m+Math.cos(S*.785)*.13,w+.02,E+Math.sin(S*.785)*.13,0,S,0,.035,.03,.035));this.camp.push([m,E])}this.terr==="harbor"&&this.dock(),v&&this.spots(t,h,d,f),v||(this.K.build(this.mats,this.S),this.flagsUp(),this.crowdField())}spots(t,e,i,n){let s=this.terr,o=(a,l)=>this.h(a,l);if(s==="river"){xo(t,7.15,o(7.15,-.35),-.35,.1,.62,"thatch",()=>.9),xo(t,7.2,o(7.2,-1.25),-1.25,-.1,.62,"tile",()=>.9);for(let a=0;a<9;a++)(a%2?e:i)(6.75+a%3*.17,.18+(a/3|0)*.13,.8)}if(s==="desert")for(let[a,l]of[[5,1],[6,6]]){let[c,h]=ye(a,l),d=h-.44,u=o(c,d),f=14;for(let p=0;p<3;p++)for(let v=0;v<f;v++){let g=(v+p*.5)/f*6.283;t.add("stone",vt(.105,.07,.08,.9,.9),O(c+Math.cos(g)*.23,u+.03+p*.07,d+Math.sin(g)*.23,0,-g+Math.PI/2))}t.add("clay",ie(.19,.19,.02,16),O(c,u+.12,d),"#1c2c30");for(let p of[-1,1])t.add("wood",ie(.018,.02,.52,6),O(c+p*.24,u+.26,d));t.add("wood",ie(.02,.02,.56,8),O(c,u+.46,d,0,0,Math.PI/2)),t.add("wood",ie(.045,.036,.08,10),O(c+.06,u+.3,d))}if(s==="plain")for(let[a,l]of[[7,1],[7,4],[7,6]]){let[c,h]=ye(a,l);n(c-.52,h-.34,1.2),n(c-.52,h+.34,1.9)}}engines(t){let e=(s,o)=>this.h(s,o),i="wood",n=(s,o,a,l)=>{let c=O(s,e(s,o),o,0,a,0,l,l,l),h=2.3;for(let d of[-1,1])for(let u of[-1,1])t.add(i,ie(.035,.045,h,6),pt(c,O(d*.34,h/2+.12,u*.34,u*.055*-1,0,d*.055)),"#a07a58");for(let d=0;d<4;d++){let u=.24+d*.56,f=.8-d*.075;t.add(i,vt(f+.06,.05,f+.06),pt(c,O(0,u,0)),"#9a7554");for(let p of[-1,1])t.add(i,vt(.04,.4,f-.04),pt(c,O(p*(f/2-.02),u+.24,0)),"#7e5d42"),t.add(i,vt(f-.04,.4,.04),pt(c,O(0,u+.24,p*(f/2-.02))),"#74553c"),t.add(i,vt(f*1.12,.035,.02),pt(c,O(0,u+.26,p*(f/2+.02),0,0,.5*p)),"#b08a66"),t.add(i,vt(.02,.035,f*1.12),pt(c,O(p*(f/2+.02),u+.26,0,.5*p)),"#b08a66")}t.add("cloth",vt(.92,.03,.92),pt(c,O(0,h+.42,0)),"#6d5a40"),t.add(i,vt(.74,.05,.74),pt(c,O(0,h+.14,0)),"#9a7554");for(let d of[-1,1])for(let u of[-1,1])t.add(i,ie(.02,.02,.3,5),pt(c,O(d*.32,h+.28,u*.32)),"#80604a");for(let d of[-.3,0,.3])for(let u of[-1,1])t.add(i,ie(.13,.13,.06,16),pt(c,O(d,.12,u*.42,Math.PI/2)),"#6d4f38");t.add(i,vt(.5,.03,.5),pt(c,O(.52,h-.16,0,0,0,-.9)),"#8d6b4e")};n(-1.55,-1.7,.12,.8),n(1.1,-3.3,.18,.8),this.arms=[],this.treb(-.35,1.15,.05,.86),this.treb(-.45,4.65,-.05,.86),this.terr==="moat"&&(this.foeT=this.treb(12.9,2.7,Math.PI-.08,.74,1))}treb(t,e,i,n,s){let o="wood",a=this.h(t,e),l=new $e,c=new $i;for(let p of[-1,1])c.add(o,vt(1.5,.06,.07),O(0,.1,p*.26),"#d8bd9a"),c.add(o,vt(.06,1.02,.06),O(.21,.56,p*.24,0,0,.4),"#e0c7a4"),c.add(o,vt(.06,1.02,.06),O(-.21,.56,p*.24,0,0,-.4),"#e0c7a4"),c.add(o,vt(.6,.045,.04),O(0,.45,p*.26),"#c0a484");for(let p of[-.62,0,.62])c.add(o,vt(.06,.06,.62),O(p,.1,0),"#c0a484");c.add(o,ie(.03,.03,.62,8),O(0,1,0,Math.PI/2),"#8a6a4e"),c.add(o,ie(.07,.07,.44,12),O(-.55,.22,0,Math.PI/2),"#a5815f");for(let p of[-1,1])for(let v=0;v<4;v++)c.add(o,ie(.01,.01,.34,5),O(-.55,.22,p*.27,0,0,v*.785),"#8a6a4e");for(let p=0;p<8;p++)c.add("rock",this.rocks[p%3],O(-.98+p%3*.16,.07+(p>5?.11:0),.46+(p>>1)%3*.12,0,p,0,.085,.08,.085));c.build(this.mats,l);let h=new $e,d=new $i;d.add(o,ie(.028,.05,1.75,8),O(-.42,0,0,0,0,Math.PI/2),"#e8d0ae"),d.add(o,vt(.3,.34,.34),O(.46,-.26,0),"#a5866a"),d.add("clay",vt(.31,.04,.35),O(.46,-.2,0),"#565858"),d.add("clay",vt(.31,.04,.35),O(.46,-.34,0),"#565858"),d.add("cloth",vt(.18,.03,.14),O(-1.28,-.05,0),"#4a3a28"),d.build(this.mats,h);let u=new Xt(this.rocks[0],this.mats.rock.clone());u.material.vertexColors=!1,u.position.set(-1.28,.07,0),u.visible=!1,u.castShadow=!0,h.add(u),h.position.set(0,1,0),h.rotation.z=-1.15,l.add(h),l.position.set(t,a,e),l.rotation.y=i,l.scale.setScalar(n),this.S.add(l);let f={G:l,g:h,b:u,x:t,y:a,z:e,a:i,s:n,foe:s,l:0,t:null};return s||this.arms.push(f),(this.trebs=this.trebs||[]).push(f),f}setLoad(t,e){for(let i of this.trebs||[])if(!!i.foe==!!e&&i.l!==t){let n=i.g.rotation.z,s=[-1.15,-.18,.6,.66][t],o=this.now,a=t>i.l?2200:400;i.l=t;let l=i.t={};t<2&&(i.b.visible=!1),this.tweens.push(c=>{if(i.t!==l)return!1;let h=ce((c-o)/a,0,1),d=Math.floor(h*6)/6,u=Ut(d,h,.35);return i.g.rotation.z=Ut(n,s,u),h<1&&Math.random()<.1&&this.puff(i.x-.4*Math.cos(i.a),i.z,1,"#a5977c",.5),h>=1&&t>=2&&(i.b.visible=!0,i.b.scale.setScalar(t>=3?.185:.125),this.puff(i.x-1*Math.cos(i.a)*i.s,i.z,4,"#a5977c",.6)),h<1}),i.pull=[o,o+a]}}sling(t,e,i,n,s,o,a){let l=o?[this.foeT].filter(Boolean):this.arms||[],c=this.now;l.forEach((h,d)=>{let u=d*150,f=h.t={},p=h.g.rotation.z,v=u+330,g=1050,m=h.b.clone();m.material=h.b.material,m.visible=!1;let E=(a?.185:.125)*h.s;m.scale.setScalar(E);let w=!1,S=!1,y=new F;h.l=0,this.tweens.push(M=>{let x=M-c-u,_=ce(x/430,0,1);h.t===f&&(h.g.rotation.z=x<430?Ut(p,-1.62,_*_*_*(_*(6*_-15)+10)):-1.15-.47*Math.exp(-(x-430)/500)*Math.cos((x-430)/170));let T=ce((M-c-v)/g,0,1);if(M-c>v&&!w&&(w=!0,h.b.visible=!1,h.g.updateWorldMatrix(!0,!1),y.set(-1.28,.1,0).applyMatrix4(h.g.matrixWorld),this.S.add(m),m.visible=!0,this.puff(h.x,h.z,8,"#a5977c",1.1)),w&&!S){let b=d?Math.random()*0+.1:0;if(m.position.set(Ut(y.x,e+b,T),Ut(y.y,i,T)+7.2*T*(1-T),Ut(y.z,n+(d?.22:0),T)),m.rotation.set(x*.008,x*.006,0),Math.random()<.6&&this.emit({x:m.position.x,y:m.position.y,z:m.position.z,vx:0,vy:0,vz:0,g:0,c:new J("#8d8674"),s:.1,gs:.22,a:.32,t0:this.now,T:460}),T>=1){S=!0;let A=e+b,P=n+(d?.22:0);this.land(m,A,i,P,a)||this.S.remove(m),d===0&&s&&s()}}return x<2600})}),l.length||s&&s()}crH(t,e){let i=0;for(let n of this.pit){let s=Math.hypot(t-n.x,e-n.z);s<n.r*1.9&&(i+=this.crK(n,t,e,s))}return i}crK(t,e,i,n){let s=Math.atan2(i-t.z,e-t.x),o=n/(t.r*(1+.1*Math.sin(s*3+t.s)+.07*Math.sin(s*5+t.s*2.3)+.04*Math.sin(s*11+t.s))),a=-t.d*(1-Rt(.12,.98,o)),l=t.d*.42*Math.exp(-Math.pow((o-1.1)/.2,2))*(1+.35*Math.sin(s*7+t.s*1.7));return a+l}land(t,e,i,n,s){let o=this.h16(e,n),a=this.deck(e,n);if(i>o+.45||this.o.siege&&e>Ie-Oe/2-.15&&e<Ie+Oe/2+.15)return this.boom(e,i,n,s?44:24),this.cloud(Math.min(e,Ie-Oe/2),i,n,s?40:30,{k:s?1.25:1,w:.3,h:.6,d:.6,sp:1.35,T:1400,up:.45}),this.cloud(Ie-.25,Cn+.05,n,s?26:18,{k:s?1.2:.95,w:.5,h:.25,d:.6,sp:.35,T:2300,up:.8,t:160}),!1;if(a!=null)return this.boom(e,i,n,s?44:24),this.splinter(e,a+.05,n,24),!1;if(this.wetAt(e,n)>.3){this.stop(70),this.shake(6*.016,300),Zi("splash");for(let u=0;u<110;u++){let f=Math.random()*6.283,p=Math.random(),v=u%3,g=new J(["#c2d0cd","#93a9a6","#dbe5e2"][v]);this.emit({x:e+Math.cos(f)*.12,y:-.05,z:n+Math.sin(f)*.12,vx:Math.cos(f)*(.2+p*.9),vy:1.6+Math.random()*(v?2.2:3.2),vz:Math.sin(f)*(.2+p*.9),g:5.4,c:g,s:v?.12+Math.random()*.12:.03,gs:v?.32:.01,a:v?.36:.8,t0:this.now+Math.random()*50,T:750+Math.random()*450})}return!1}if((this.pit||[]).some(u=>Math.hypot(u.x-e,u.z-n)<u.r*.8))return this.boom(e,o+.05,n,s?52:30),this.burst(e,n,10,this.M.dirt,.9),t.position.set(e+.05,this.h(e,n)+t.scale.y*.4,n+.04),t.rotation.set(.4,1.9,.8),!0;let l={x:e,z:n,r:s?.4:.29,d:s?.17:.12,s:Math.random()*6.28};(this.pit=this.pit||[]).push(l),this.crDig(l),this.boom(e,o+.05,n,s?52:30);let c=new J(this.M.dirt).multiplyScalar(.62),h=new J(this.M.dirt).multiplyScalar(.9);for(let u=0;u<(s?90:55);u++){let f=Math.random()*6.283,p=.25+Math.random()*1.25;this.emit({x:e+Math.cos(f)*l.r*.5,y:o+.05,z:n+Math.sin(f)*l.r*.5,vx:Math.cos(f)*p,vy:1.5+Math.random()*(s?3.4:2.4),vz:Math.sin(f)*p,g:6.4,c:u%3?c:h,s:.035+Math.random()*.065,gs:0,a:1,t0:this.now,T:800+Math.random()*600})}this.burst(e,n,s?26:16,"#"+h.getHexString(),s?1.25:.95),t.position.set(e+.03,o-l.d*.72+t.scale.y*.42,n-.02),t.rotation.set(1.1,l.s,.6),t.castShadow=!0;let d=t.material;for(let u=0;u<(s?15:9);u++){let f=new Xt(t.geometry,d),p=Math.random()*6.283,v=l.r*(1+Math.random()*1.5),g=e+Math.cos(p)*v,m=n+Math.sin(p)*v;if(this.wetAt(g,m)>.2)continue;let E=t.scale.y*(.12+Math.random()*.24);f.scale.set(E,E*.8,E*1.1),f.position.set(g,this.h(g,m)+E*.3,m),f.rotation.set(p,p*2,p*3),f.castShadow=!0,this.S.add(f)}return this.rehex(),!0}crDig(t){let e=this.terM,i=t.r*2.6;if(e&&this.pl){let p=e.geometry.attributes.position;for(let v=0;v<p.count;v++){let g=Math.hypot(p.getX(v)-t.x,p.getZ(v)-t.z);g<t.r*1.75&&p.setY(v,p.getY(v)-(t.d*1.35+.05)*(1-Rt(t.r*1.15,t.r*1.75,g)))}p.needsUpdate=!0}let n=56,s=new Float32Array((n+1)*(n+1)*3),o=[];for(let p=0;p<=n;p++)for(let v=0;v<=n;v++){let g=t.x+(v/n*2-1)*i,m=t.z+(p/n*2-1)*i,E=(p*(n+1)+v)*3;if(s[E]=g,s[E+1]=this.h(g,m)+.012,s[E+2]=m,v<n&&p<n){let w=p*(n+1)+v;o.push(w,w+n+1,w+1,w+1,w+n+1,w+n+2)}}let a=new fe;a.setAttribute("position",new _e(s,3)),a.setIndex(o),a.computeVertexNormals();let l=this.env.uSh.value,c=new F(-l.x,.95,-l.z).normalize(),h=this.gp?this.gp.uniforms.uW.value:new F(1,1,1),d=this.pm0&&this.pm0.uniforms,u=new pe({transparent:!0,depthWrite:!0,uniforms:{C:{value:new Ae(t.x,t.z,t.r,t.s)},L:{value:c},W:{value:h},D:{value:new J(this.M.dirt)},map:{value:this.plT||null},VP:{value:d?d.VP.value:new Jt},wet:{value:this.wx.k==="rain"?.78:1},sn:{value:this.hlS?1:0}},vertexShader:"varying vec3 p; varying vec3 nn; void main(){ p=position; nn=normal; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }",fragmentShader:`uniform vec4 C; uniform vec3 L; uniform vec3 W; uniform vec3 D; uniform sampler2D map; uniform mat4 VP; uniform float wet; uniform float sn; varying vec3 p; varying vec3 nn; ${qi}
   void main(){ vec2 e=p.xz-C.xy; float r=length(e)/C.z, a=atan(e.y,e.x); float w=1.+.10*sin(a*3.+C.w)+.07*sin(a*5.+C.w*2.3)+.04*sin(a*11.+C.w); float q=r/w;
    float f1=n(p.xz*22.), f2=n(p.xz*58.+4.), f3=n(p.xz*9.+7.); vec3 N=normalize(nn+vec3(n(p.xz*30.+1.)-.5,0.,n(p.xz*30.+9.)-.5)*.75+vec3(n(p.xz*80.+3.)-.5,0.,n(p.xz*80.+5.)-.5)*.5);
    float li=max(dot(N,L),0.); vec4 v=VP*vec4(p,1.); vec3 base=texture2D(map,clamp(v.xy/v.w*.5+.5,vec2(.002),vec2(.998))).rgb; vec3 soil=mix(D*vec3(.62,.54,.46),D*vec3(.92,.84,.74),f1*.6+f2*.4)*wet; float in_=1.-smoothstep(.55,1.02,q); soil*=mix(1.,.62,in_); vec3 y=soil*(.34+1.25*li); y*=mix(1.,.72,1.-smoothstep(0.,.55,q));
    float ray=smoothstep(.42,.80,n(vec2(a*4.2+C.w*3.,r*.7))+.30*(f1-.5)); float al=1.-smoothstep(1.18,1.42,q+(f3-.5)*.5+(f1-.5)*.35); float ej=ray*(1.-smoothstep(1.2,2.45,r))*.72+smoothstep(.70,.80,f2+f1*.12)*(1.-smoothstep(1.3,2.4,r))*.75; al=max(al,clamp(ej,0.,.85)); if(al<.03) discard;
    float out_=smoothstep(1.0,1.5,q); y=mix(y,mix(y,base*.8,.25),out_); y=min(y,.94); vec3 A=2.51-2.43*y,B=.03-.59*y,E=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*E,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),al); }`}),f=new Xt(a,u);f.frustumCulled=!1,f.renderOrder=.6,this.S.add(f),(this.pitM=this.pitM||[]).push(f)}boom(t,e,i,n=26){this.stop(n>30?110:80),this.shake((n>30?9:6)*.016,350),Zi("stone",n>30?1:.7),this.dustRing(t,i,null,14);for(let s in this.units){let o=this.units[s],a=Math.hypot(o.x-t,o.z-i);if(!o.gone&&a<.7){let l=[(o.x-t)/(a||1)||1,(o.z-i)/(a||1)||0];this.hitAt(o,l,.25,420),o.hd=[l[0],l[1],.35],setTimeout(()=>{o.hd=null},900)}}for(let s=0;s<n;s++)this.emit({x:t+(Math.random()-.5)*.4,y:e+Math.random()*.2,z:i+(Math.random()-.5)*.4,vx:(Math.random()-.6)*2.6,vy:.8+Math.random()*2.6,vz:(Math.random()-.5)*2.4,g:6,c:new J(Math.random()<.5?"#6f695c":"#4d4840"),s:.04+Math.random()*.07,gs:0,a:1,t0:this.now,T:700+Math.random()*600});this.puff(t,i,14,"#877c66",1.7)}bridge(){let t=this.br=new $e,e=new $i,i=Ge(8),n=2.02,s=1.72;t.position.set(7.6,.02,re);for(let a=0;a<19;a++)e.add("wood",vt(n/19-.008,.07,s+(i()-.5)*.03),O(-n*(a+.5)/19,0,(i()-.5)*.02),["#e0c7a4","#cdb18e","#b89d7e","#d6bc98"][a*7%4]);for(let a of[-.72,-.25,.25,.72])e.add("wood",vt(n,.09,.09),O(-n/2,-.07,a),"#6b4e38");for(let a of[.12,.7,1.32,1.92])e.add("clay",vt(.07,.085,s+.05),O(-a,.004,0),"#5a5c5c");for(let a of[-1,1]){e.add("wood",vt(n,.1,.07),O(-n/2,.07,a*(s/2-.02)),"#b0957a");for(let l=0;l<9;l++)e.add("wood",ie(.022,.024,.17,6),O(-.12-l*.225,.1,a*(s/2-.02)),"#5f4632");e.add("clay",new On(.07,.018,6,14),O(-1.55,.13,a*(s/2-.02)),"#4c4f50")}e.build(this.mats,t),this.S.add(t);let o=new On(.036,.0125,5,8);o.scale(1.45,1,1),this.ch=new _i(o,new Sn({color:"#5d6162",roughness:.45,metalness:.6}),88),this.ch.castShadow=!0,this.ch.frustumCulled=!1,this.S.add(this.ch),this.setBr(0)}setBr(t){this.brK=t;let e=(1-t)*1.5;this.br.rotation.z=-e;let i=new Jt,n=new F(1,0,0),s=new Je,o=new Je,a=new F,l=new F(1,1,1),c=0;for(let h of[-1,1]){let d=re+h*.84,u=new F(7.64,1.88,d),f=new F(7.6-Math.cos(e)*1.55+Math.sin(e)*-.13,.02+Math.sin(e)*1.55+Math.cos(e)*.13,d),p=this.cut?1:0,v=44,g=u.distanceTo(f),m=Math.min(v,Math.max(4,Math.round(g/.078)));for(let E=0;E<m;E++){let w=y=>{let M=u.clone().lerp(f,y);return M.y-=Math.sin(y*Math.PI)*(.05+.1*t),M},S=w((E+.5)/m);a.copy(w((E+1)/m)).sub(w(E/m)).normalize(),s.setFromUnitVectors(n,a),o.setFromAxisAngle(n,E%2?0:Math.PI/2),s.multiply(o),i.compose(S,s,l),this.ch.setMatrixAt(c++,i)}}this.ch.count=c,this.ch.instanceMatrix.needsUpdate=!0}dropBr(t){if(!this.br||this.brK>.98)return t&&t();let e=this.now,i=!1,n=!1;this.punch(6.5,re,1.13,450,1250,700),this.tweens.push(s=>{let o=s-e;if(!n){n=!0,Zi("chain"),this.shake(2.4*.016,160);for(let l of[re-.84,re+.84])for(let c=0;c<4;c++)this.emit({x:7.55,y:1.75+Math.random()*.2,z:l,vx:-1.2*Math.random(),vy:Math.random()*1.4,vz:(Math.random()-.5)*1.6,g:6,c:new J("#ffd890"),s:.05,gs:0,a:1,t0:this.now,T:320})}let a;if(o<350)a=.05*Rt(0,350,o)+Math.sin(o*.07)*.006;else if(o<1100){let l=(o-350)/750;a=.05+.95*Math.pow(l,2.7)}else{let l=o-1100;if(a=1-.026*Math.exp(-l/130)*Math.abs(Math.sin(l*.0135)),!i){i=!0,a=1,this.stop(90),this.shake(9.5*.016,500),Zi("bridge"),this.dustRing(5.65,re,[-1,0],26);for(let c=0;c<12;c++)this.puff(5.5+Math.random()*.2,re+(Math.random()-.5)*1.8,1,"#8a7a5a",1.5);for(let c=0;c<150;c++){let h=Math.random()<.5?-1:1,d=c%3,u=new J(["#c2d0cd","#93a9a6","#dbe5e2"][c%3]);d?this.emit({x:5.95+Math.random()*1.7,y:-.05,z:re+h*(.86+Math.random()*.14),vx:(Math.random()-.5)*.4,vy:1.1+Math.random()*1.9,vz:h*(.25+Math.random()*.9),g:5.2,c:u,s:.09+Math.random()*.1,gs:.3,a:.34,t0:this.now+Math.random()*60,T:620+Math.random()*380}):this.emit({x:5.95+Math.random()*1.7,y:-.02,z:re+h*(.84+Math.random()*.1),vx:(Math.random()-.5)*.8,vy:1.6+Math.random()*2.2,vz:h*(.5+Math.random()*1.3),g:6,c:u,s:.022+Math.random()*.03,gs:.01,a:.8,t0:this.now,T:700+Math.random()*350})}this.burst(5.55,re,24,this.M.dirt,1.15);for(let c in this.units){let h=this.units[c];!h.gone&&Math.hypot(h.x-5.4,h.z-re)<1.6&&this.hitAt(h,[-1,0],.1,200)}this.rehex()}if(l>620)return this.setBr(1),t&&t(),!1}return this.setBr(Math.min(1,a)),!0})}raiseBr(t){if(!this.br||this.brK<.02)return t&&t();let e=this.now;this.tweens.push(i=>{let n=ce((i-e)/1500,0,1);return this.setBr(1-Rt(0,1,n)),n>=1&&(this.rehex(),t&&t()),n<1})}rehex(){let t=this.hm;t&&(this.S.remove(t),t.geometry.dispose(),t.material.dispose(),this.hexes(),this._pm&&this.paint(this._pm))}paint(t){this._pm=t,super.paint(t)}hxY(t,e){return this.deck(t,e)??this.h(t,e)}chunks(){if(this.ck)return this.ck;let t=this.wb.z,e=Ge(33),i=[],n=3,s=8,o=6;for(let d=0;d<n;d++)for(let u=0;u<s;u++)for(let f=0;f<o;f++){let p=Oe/n,v=(Cn+.26)/s,g=.88/o,m=u%2*.5*g;i.push({p:[Ie-Oe/2+(d+.5)*p,(u+.5)*v,t-.44+(f+.5)*g+(m-g*.25)*.6],s:[p*(.94+e()*.05),v*.95,g*(.93+e()*.05)],v:[0,0,0],r:[0,0,0],w:[0,0,0],i:d,j:u,k:f,on:!1,rest:!1,dl:0})}let a=vt(1,1,1,1,1);{let d=a.attributes.uv;for(let u=0;u<d.count;u++)d.setXY(u,d.getX(u)*.28,d.getY(u)*.2)}let l=this.mats.stone.clone();l.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 { float l=dot(diffuseColor.rgb,vec3(.33,.45,.22)); diffuseColor.rgb=mix(vec3(l)*vec3(1.16,1.0,.78),diffuseColor.rgb,.30)*.62; }`)},l.customProgramCacheKey=()=>"chunk",l.vertexColors=!1,l.bumpScale=1.2,l.color.set("#ffffff");let c=this.pl?this.ckPl(i):new _i(a,l,i.length);c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c.visible=!1,this.S.add(c);let h=new J;return i.forEach((d,u)=>c.setColorAt(u,h.setScalar(.62+e()*.5))),this.ck={L:i,M:c},this.ckDraw(),this.ck}ckPl(t){let e=new kt(1,1,1,3,3,3),i=t.length,n=new Float32Array(i*3),s=new Float32Array(i*3);t.forEach((c,h)=>{n.set(c.p,h*3),s.set(c.s,h*3)}),e.setAttribute("iP",new ci(n,3)),e.setAttribute("iS",new ci(s,3));let o=this.pm0.uniforms,a=this.env.uSh.value,l=new pe({uniforms:{map:o.map,VP:o.VP,W:o.W,st:{value:this.mats.stone.map},L:{value:new F(-a.x,.95,-a.z).normalize()}},vertexShader:`attribute vec3 iP; attribute vec3 iS; uniform mat4 VP; varying vec4 q; varying vec3 vP; varying vec3 vO; varying float mv;
   float h3(vec3 p){ return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55); }
   void main(){ vec3 r=iP+position*iS; q=VP*vec4(r,1.); vec3 c=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; mv=smoothstep(.02,.22,length(c-iP)); vec3 p=position; float e=step(.49,abs(p.x))+step(.49,abs(p.y))+step(.49,abs(p.z)); p*=mix(1.,(e>2.5?.66:e>1.5?.84:1.02)+.30*(h3(floor(p*3.1+.5)+iP*7.)-.5),mv); vO=p*iS+iP; vec4 w=instanceMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:"uniform sampler2D map; uniform sampler2D st; uniform vec3 W; uniform vec3 L; varying vec4 q; varying vec3 vP; varying vec3 vO; varying float mv; void main(){ vec3 y=texture2D(map,clamp(q.xy/q.w*.5+.5,vec2(.002),vec2(.998))).rgb; if(mv>.001){ vec3 N=normalize(cross(dFdx(vP),dFdy(vP))); float li=max(dot(N,L),0.); vec2 t=vO.xy*.9+vO.zz*vec2(.8,.3); vec3 s=texture2D(st,t).rgb; float l=dot(s,vec3(.33,.45,.22)); vec3 b0=texture2D(map,clamp(q.xy/q.w*.5+.5,vec2(.002),vec2(.998)),4.5).rgb; vec3 k=mix(vec3(.20,.145,.085),b0,.55)*(.40+1.5*l)*(.42+1.1*li); y=mix(y,k,mv); } y=min(y,.95); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),1.); }"});return new _i(e,l,i)}ckDraw(){let{L:t,M:e}=this.ck,i=new Jt,n=new Je,s=new ai,o=new F,a=new F;t.forEach((l,c)=>{s.set(...l.r),n.setFromEuler(s),o.set(...l.p),a.set(...l.s),l.hide&&a.setScalar(0),i.compose(o,n,a),e.setMatrixAt(c,i)}),e.instanceMatrix.needsUpdate=!0}ckRun(t,e){let{L:i}=this.ck,n=this.now,s=n,o=this.ckT={};this.tweens.push(a=>{let l=Math.min(.04,(a-s)/1e3);s=a;let c=a-n;for(let h of i){if(!h.on||h.rest||c<h.dl)continue;h.go||(h.go=1),h.v[1]-=9.5*l;for(let f=0;f<3;f++)h.p[f]+=h.v[f]*l,h.r[f]+=h.w[f]*l;let d=h.p[0],u=this.wallDown?d>5.7&&d<9.2?Math.max(this.rubY(d)-.1,-.1):this.h(d,h.p[2]):-.13;if(h.p[1]<u+h.s[1]*.4){if(!this.wallDown||d<6){if(!h.sp){h.sp=1;for(let f=0;f<5;f++)this.emit({x:d,y:-.05,z:h.p[2],vx:(Math.random()-.5)*.8,vy:.8+Math.random()*1.4,vz:(Math.random()-.5)*.8,g:5,c:new J("#c9d6d4"),s:.05+Math.random()*.05,gs:0,a:.8,t0:this.now,T:560})}h.p[1]<-.55&&(h.rest=!0,h.hide=!0);continue}h.p[1]=u+h.s[1]*.4,Math.abs(h.v[1])<.7?h.rest=!0:(h.v[1]*=-.22,h.v[0]*=.5,h.v[2]*=.5,h.w=h.w.map(f=>f*.4),Math.random()<.4&&this.puff(d,h.p[2],1,"#a59b86",.9))}}return this.ckDraw(),c>=t?(e&&e(),!1):!0})}crack(){if(!this.wb)return;let t=this.chunks(),e=this.wb.z;if(this.wallDown=!1,t.M.visible=!0,!this.crk){let o=ms(256,384,(l,c,h)=>{let d=Ge(12);l.clearRect(0,0,c,h);let u=(f,p,v,g,m)=>{let E=f,w=p;for(let S=0;S<g;S++){let y=E+Math.cos(v)*13,M=w+Math.sin(v)*13;l.strokeStyle=`rgba(24,18,12,${.72-.45*S/g})`,l.lineWidth=m*(1-S/g*.7),l.lineCap="round",l.beginPath(),l.moveTo(E,w),l.lineTo(y,M),l.stroke(),E=y,w=M,v+=(d()-.5)*1.1,d()<.2&&m>3&&u(E,w,v+(d()<.5?-1:1)*.9,g*.45|0,m*.6)}};for(let f=0;f<11;f++)u(c*.5+(d()-.5)*70,h*.42+(d()-.5)*130,f*.698+d()*.7,11+d()*13|0,1.6+d()*3)}),a=new Xt(new Ne(1,1.62),new li({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));a.rotation.y=-Math.PI/2,a.position.set(Ie-Oe/2-.02,.98,e),a.renderOrder=2,this.S.add(a),this.crk=a}let i=0;for(let o of t.L)o.hide=!0,o.i===0&&o.j>=4&&o.j<=7&&Math.abs(o.k-2.5)<2&&i<9&&(o.j*5+o.k*3)%3===0&&(i++,o.hide=!1,o.on=!0,o.p[0]-=.18,o.v=[-1.2-Math.random()*1.4,.6+Math.random()*1.3,(Math.random()-.5)*1.4],o.w=[Math.random()*8-4,Math.random()*8-4,Math.random()*8-4],o.s=o.s.map(a=>a*.72));this.puff(Ie-.7,e,16,"#877c66",1.4);let n=this.now,s=this.wb.g;this.tweens.push(o=>{let a=(o-n)/600;return s.position.z=a<1?Math.sin(a*46)*.02*(1-a):0,a<1}),this.ckRun(1700)}cloud(t,e,i,n,s={}){let o=s.k||1,a=s.sp||1;for(let l=0;l<n;l++){let c=Math.random()*6.283,h=Math.random(),d=.4+Math.random()*.34,u=new J("#6e604a").lerp(new J("#a3937a"),d);this.emit({x:t+(Math.random()-.5)*(s.w||.4)-.12,y:e+(Math.random()-.5)*(s.h||.4),z:i+(Math.random()-.5)*(s.d||.5),vx:(-.35-h*.75)*a+Math.cos(c)*.25,vy:(.12+Math.random()*.55)*a+(s.up||0)*(.55+Math.random()*.75),vz:Math.sin(c)*.62*a,g:-.05,c:u,s:(.34+Math.random()*.3)*o,gs:(.55+Math.random()*.55)*o,a:s.a||.86,t0:this.now+(s.t?Math.random()*s.t:0),T:(s.T||1500)*(.7+Math.random()*.6)})}}breach(t){if(!this.wb)return t&&t();let e=this.wb.z,i=Ie-Oe/2,n=this.now;Zi("wall"),this.shake(10.5*.016,1100),this.punch(7.6,e,1.07,200,1700,700),this.cloud(i,.95,e,46,{k:1.05,w:.35,h:1.5,d:.9,sp:.8,T:1500,up:.35}),this.cloud(Ie-.1,Cn+.1,e,44,{k:1.45,w:.8,h:.3,d:.95,sp:.35,T:3e3,up:.95,t:420});let s=!1;this.tweens.push(o=>{let a=o-n;return!s&&a>300&&(s=!0,this.breach2(t)),a<1250&&Math.random()<.75&&this.cloud(i+.1+Math.random()*.5,.3+Math.random()*1.2,e,2,{k:1.15,w:.6,h:.8,d:.95,sp:.55,T:1900,up:.5}),a<1500&&Math.random()<.6&&this.cloud(Ie-.1,1.5,e,2,{k:1.5,w:.9,h:.6,d:1,sp:.3,T:2900,up:.85}),a<1500})}breach2(t){let e=this.wb.z;this.ck&&this.S.remove(this.ck.M),this.ck=null;let i=this.chunks();this.wb.g.visible=!1,this.uBk&&(this.uBk.value=1),this.crk&&(this.crk.visible=!1),this.wallDown=!0,i.M.visible=!0;for(let s of i.L){s.on=!0;let o=s.j/8;s.dl=60+Math.abs(s.j-4)*70+s.i*90+Math.random()*120,s.v=[-(1+Math.random()*1.5)*(.35+o)-(s.i===0?.7:0),(s.j<5?.1:.5)*Math.random(),(Math.random()-.5)*.9],s.w=[Math.random()*6-3,Math.random()*4-2,Math.random()*7-1]}this.wbR.visible=!0,this.wbR.position.y=-.95;let n=this.now;this.tweens.push(s=>{let o=ce((s-n-350)/1100,0,1);return this.wbR.position.y=-.95*(1-Rt(0,1,o)),s-n<1500&&Math.random()<.55&&this.puff(Ie-.9+Math.random()*1.2-o*.8,e+(Math.random()-.5)*1.1,2,Math.random()<.5?"#8f836b":"#6f6653",2.3),o<1});for(let[s,o]of[[0,.9],[260,1.4],[620,.5]])setTimeout(()=>!this.dis&&this.dustRing(Ie-.6,e,[-1,0],10),s);this.ckRun(2100,()=>{this.rub=[Ie,e],this.rehex(),t&&t()})}pontoon(t,e){let i=new $e,n=new $i,s=Ge(4);for(let a=0;a<5;a++){let l=new ss(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2);n.add("wood",l,O(6.05+a*.4,.05,t,0,0,0,.15,.15,.52),"#6b4e38")}for(let a=0;a<21;a++)n.add("wood",vt(.098,.035,.62+(s()-.5)*.05),O(5.78+a*.103,.045,t+(s()-.5)*.02),["#b48c68","#9a7656"][a%2]);n.build(this.mats,i),this.S.add(i);let o=this.now;this.tweens.push(a=>{let l=ce((a-o)/800,0,1);return i.position.x=-1.9*(1-Rt(0,1,l)),l>=1&&(this.pont=[6.8,t],this.rehex(),e&&e()),l<1})}ladders(t){if(this.lad)return;this.lad=1;let e=new $i,i=new $e;for(let n of[-.24,0,.24]){for(let a of[-.05,.05])e.add("wood",ie(.014,.016,2,6),O(7.6,.98,t+n+a,0,0,-.24),"#b48c68");for(let a=0;a<11;a++){let l=(a+.5)/11-.5;e.add("wood",ie(.008,.008,.11,5),O(7.6+Math.sin(.24)*l*2,.98+Math.cos(.24)*l*2,t+n,Math.PI/2),"#8d6b4e")}}e.build(this.mats,i),this.S.add(i)}dock(){let t=this.K,e=ye(5,6)[1],i=this.rnd;for(let s=0;s<32;s++)t.add("wood",vt(.1,.035,.88),O(4.42+s*.108,.07,e,0,(i()-.5)*.03),s%3?"#a88663":"#8d6e54");for(let s=0;s<8;s++)for(let o of[-.42,.42])t.add("wood",ie(.03,.035,.62,8),O(4.5+s*.46,-.1,e+o),"#6b5240");let n=(s,o,a,l)=>{let c=O(s,-.08,o,0,a,0,l,l,l),h=[],d=10,u=(p,v)=>{let g=p/d*2-1,m=.24*(1-Math.pow(Math.abs(g),2.6)*.85),E=.2+.2*g*g*(g>0?1.1:.8),w=[[0,-.1],[.62,-.02],[1,E]][v];return[g*.95,w[1],m*w[0]]};for(let p of[1,-1])for(let v=0;v<d;v++)for(let g=0;g<2;g++){let m=M=>[M[0],M[1],M[2]*p],E=m(u(v,g)),w=m(u(v+1,g)),S=m(u(v+1,g+1)),y=m(u(v,g+1));for(let M of[E,w,S,E,S,y])h.push(...M)}let f=new fe;f.setAttribute("position",new Pt(h,3)),f.computeVertexNormals(),t.add("cloth",f,c,"#5e4330"),t.add("wood",vt(1.5,.02,.36),pt(c,O(0,.12,0)),"#a98560"),t.add("wood",ie(.018,.024,1.15,8),pt(c,O(.05,.66,0)),"#7c5f45"),t.add("cloth",vt(.018,.72,.7),pt(c,O(.09,.72,0)),"#cdbb94");for(let p=0;p<5;p++)t.add("wood",ie(.008,.008,.74,5),pt(c,O(.105,.42+p*.15,0,Math.PI/2)),"#6b5240");t.add("wood",vt(.34,.16,.26),pt(c,O(-.55,.2,0)),"#8a5a42"),t.add("thatch",vt(.42,.05,.34),pt(c,O(-.55,.3,0)))};n(3.4,6.9,.25,1.2),n(6.6,6.85,-.12,1.1),n(1.2,8.6,.5,1.3)}castle(){let t=this.K,e=Ge(5),i=this.terr,n=this.o,s=this.S,o=Ie,a=Cn,l=.92,c="stone";this.men0=[];let h=i==="harbor"?ye(8,6)[1]:null,d=i==="moat"?ye(8,6)[1]:null,u=this.arch,f=(y,M,x,_)=>{let T=x-M,b=(M+x)/2;y.add(c,vt(Oe,a+.75,T,l,l),O(o,a/2-.375,b)),y.add(c,vt(Oe+.14,.3,T,l,l),O(o,-.05,b)),y.add(c,vt(.09,.14,T,l,l),O(o-Oe/2+.045,a+.07,b)),y.add(c,vt(.07,.08,T,l,l),O(o+Oe/2-.035,a+.04,b));let A=Math.max(1,Math.round(T/.21));for(let P=0;P<A;P++)y.add(c,vt(.1,.11,.125,l,l),O(o-Oe/2+.05,a+.195,M+T*(P+.5)/A));if(!_)for(let P=M+.2;P<x-.1;P+=.17)this.men0.push([o-.22+(e()-.5)*.06,a,P+(e()-.5)*.05])},p=y=>{let M=a+.24,x=Oe+.42,_=1;t.add(c,vt(x,M+.75,_,l,l),O(o-.06,M/2-.375,y)),t.add(c,vt(x+.14,.34,_+.14,l,l),O(o-.06,-.04,y));let T=O(o,M,y);if(u.gate===3){t.add(c,vt(.86,.62,.8,l,l),pt(T,O(0,.31,0)));for(let b=0;b<4;b++)for(let A of[-1,1])t.add(c,vt(.12,.12,.12,l,l),pt(T,O(-.36+b*.24,.68,A*.34))),t.add(c,vt(.12,.12,.12,l,l),pt(T,O(A*.37,.68,-.34+b*.227)));return}if(u.gate===4){for(let b=0;b<5;b++)for(let A of[-1,1])t.add(c,vt(.12,.12,.13,l,l),pt(T,O(-.56+b*.28,.06,A*.43)));t.add("wood",ie(.03,.035,.9,8),pt(T,O(.2,.45,0)),"#7a5a40"),t.add("clay",ie(.1,.07,.12,10),pt(T,O(.2,.92,0)),"#4c4f50");return}for(let b of[-1,1])for(let A of[-1,1])t.add("wood",ie(.026,.028,.4,8),pt(T,O(b*.36,.2,A*.36)),"#8d3f34");ur(t,T,.54,.4,.54,"hs","hs");for(let b of[-1,1])t.add("wood",vt(.76,.03,.025),pt(T,O(0,.13,b*.36)),"#7a3a30"),t.add("wood",vt(.025,.03,.76),pt(T,O(b*.36,.13,0)),"#7a3a30");gs(t,pt(T,O(0,.44,0)),1.02,1.02,.34,{ridge:.12,lift:.1,p:.075,rows:5})},v=u.B,g=re-1.05,m=re+1.05,E=[[-22,-22]];for(let y of v)E.push([y-.5,y+.5]);E.push([g,m],[15,15]),E.sort((y,M)=>y[0]-M[0]);for(let y of v)p(y);for(let y=0;y<E.length-1;y++){let M=E[y][1],x=E[y+1][0],_=d??h;if(_!=null&&M<_&&x>_)if(f(t,M,_-.44),x-(_+.44)>.05&&f(t,_+.44,x),d!=null){let b=new $e,A=new $i;f(A,_-.44,_+.44,1),A.build(this.mats,b),s.add(b),this.wb={g:b,z:_};let P=new $e,C=new $i,L=Ge(21);for(let N=0;N<210;N++){let B=5.75+L()*3.3,U=_+(L()+L()-1)*.62,V=.07+L()*.13;C.add(L()<.55?"rock":c,L()<.55?this.rocks[N%3]:vt(1.5,1,1.3,.3,.3),O(B,this.rubY(B)-.1-Math.abs(U-_)*.25+L()*.05,U,L()*3,L()*3,L()*3,V,V*.85,V))}for(let N=0;N<60;N++){let B=5.8+L()*3.1;C.add(c,vt(1.6,1,1.3,.3,.3),O(B,this.rubY(B)-.055,_+(L()-.5)*.8,L()*.3,L()*3,L()*.3,.17,.1,.15))}C.build(this.mats,P),P.visible=!1,s.add(P),this.wbR=P}else t.add(c,vt(Oe,a-.7,.88,l,l),O(o,(a+.7)/2,_)),t.add("gate",new Ne(.8,.74),O(o-.12,.35,_,0,-Math.PI/2)),t.add(c,vt(.09,.14,.88,l,l),O(o-Oe/2+.045,a+.07,_));else f(t,M,x)}{let y=new qs,M=1.05;y.moveTo(-M,-.6),y.lineTo(M,-.6),y.lineTo(M,hr),y.lineTo(-M,hr),y.closePath();let x=new is;x.moveTo(-Pn,-.5),x.lineTo(-Pn,.52),x.absarc(0,.52,Pn,Math.PI,0,!0),x.lineTo(Pn,-.5),x.closePath(),y.holes.push(x);let _=Oe+.36,T=new Zr(y,{depth:_,bevelEnabled:!1,curveSegments:18}),b=T.attributes.uv;for(let N=0;N<b.count;N++)b.setXY(N,b.getX(N)*l,b.getY(N)*l);t.add(c,T,O(o-_/2,0,re,0,Math.PI/2));let A=o-_/2;for(let N=0;N<13;N++){let B=Math.PI*(N+.5)/13;t.add(c,vt(.07,.15,.155,1.1,1.1),new Jt().multiplyMatrices(O(A-.015,.52+Math.sin(B)*(Pn+.06),re+Math.cos(B)*(Pn+.06)),O(0,0,0,Math.PI/2-B)),"#e6e2d8")}t.add(c,vt(.1,.1,2.1,l,l),O(A,hr-.12,re));for(let N of[-1,1])t.add("clay",vt(.12,.12,.1),O(A-.03,1.88,re+N*.84),"#3f4243");let P=hr,C=O(o,P,re),L=u.gate;if(L===3){for(let N of[-1,1]){t.add(c,vt(1.2,1,.62,l,l),pt(C,O(0,.5,N*.74)));for(let B=0;B<4;B++)for(let U of[-1,1])t.add(c,vt(.14,.14,.12,l,l),pt(C,O(-.48+B*.32,1.06,N*.74+U*.25)))}t.add(c,vt(1.1,.34,.9,l,l),pt(C,O(0,.17,0)));for(let N=0;N<4;N++)t.add(c,vt(.12,.13,.13,l,l),pt(C,O(-.48,.4,-.33+N*.22)))}else if(L===0){for(let N=0;N<9;N++)t.add(c,vt(.12,.15,.15,l,l),pt(C,O(-.6,.075,-.94+N*.235)));t.add("wood",vt(.9,.05,1.5),pt(C,O(.05,.03,0)),"#8a6a54");for(let N of[-1,1])for(let B=0;B<4;B++)t.add("wood",ie(.035,.04,.62,8),pt(C,O(.05+N*.38,.31,-.66+B*.44)),"#7c5b42");for(let N of[-1,1])t.add("wood",vt(.05,.24,1.4),pt(C,O(.05+N*.4,.16,0)),"#9a7656");gs(t,pt(C,O(.05,.62,0)),1.16,1.86,.42,{ridge:.62,lift:.09})}else if(L===1){t.add("wood",vt(_-.04,.05,2.06),pt(C,O(0,.02,0)),"#8a6a54"),ur(t,pt(C,O(.05,.04,0)),.7,.5,1.56,"hs","pav");for(let N of[-1,1])for(let B=0;B<6;B++)t.add("wood",ie(.028,.03,.54,9),pt(C,O(N*.56,.3,-.93+B*.372)),"#a8453a");gs(t,pt(C,O(0,.58,0)),1.52,2.34,.52,{ridge:.78,lift:.16,rows:8})}else if(L===4){t.add("wood",vt(_-.04,.05,2.06),pt(C,O(0,.02,0)),"#8a6a54");for(let[N,B,U,V]of[[.74,1.62,.04,.36],[.58,1.26,.6,.28],[.42,.9,1.08,.26]]){ur(t,pt(C,O(.02,U,0)),N,V,B,"hs","pav");for(let G of[-1,1])for(let q=0;q<5;q++)t.add("wood",ie(.02,.022,V,8),pt(C,O(.02+G*(N/2+.06),U+V/2,-B/2+q*B/4)),"#a8453a");gs(t,pt(C,O(.02,U+V+.02,0)),N+.52,B+.52,U>1?.36:.18,{ridge:(B+.52)*.3,rows:U>1?7:4,lift:.12})}}else{t.add("wood",vt(_-.04,.05,2.06),pt(C,O(0,.02,0)),"#8a6a54"),ur(t,pt(C,O(.12,.04,0)),.62,.44,1.5,"hs","pav");for(let N of[-1,1])for(let B=0;B<6;B++)t.add("wood",ie(.026,.028,.46,9),pt(C,O(N*.56,.26,-.93+B*.372)),"#a8453a");for(let N of[-1,1])t.add("wood",vt(.025,.1,1.9),pt(C,O(N*.57,.12,0)),"#8d3f34");t.add("wood",ie(.11,.11,.72,14),pt(C,O(-.4,.19,0,Math.PI/2)),"#a5815f");for(let N of[-.25,-.1,.1,.25])t.add("clay",ie(.125,.125,.05,14),pt(C,O(-.4,.19,N,Math.PI/2)),"#4c4f50");gs(t,pt(C,O(0,.49,0)),1.52,2.34,.2,{ridge:.8,rows:4,lift:.13}),ur(t,pt(C,O(0,.58,0)),.56,.34,1.28,"hs","pav");for(let N of[-1,1])for(let B=0;B<5;B++)t.add("wood",ie(.02,.022,.34,8),pt(C,O(N*.36,.75,-.68+B*.34)),"#a8453a");gs(t,pt(C,O(0,.93,0)),1.14,1.86,.4,{ridge:.56,lift:.14})}}for(let y=0;y<9;y++)t.add(c,vt(.13,(a-Wl)*(1-y/9),.4,l,l),O(o+Oe/2+.06+y*.125,Wl+(a-Wl)*(1-y/9)/2-.02,-.35));let w=0,S=[];for(let y=0;y<900&&w<64;y++){let M=10+e()*13,x=-17+e()*26,_=.6+e()*.26;M<12.3&&x>-.6&&x<6.7||i==="harbor"&&x>5||S.some(b=>Math.hypot(b[0]-M,b[1]-x)<.8*(_+b[2]))||(S.push([M,x,_]),xo(t,M,this.h(M,x),x,(e()-.5)*.4+(e()<.3?1.57:0),_,i==="desert"?"flat":e()<(i==="plain"?.55:.3)?"thatch":"tile",e),w++)}for(let y=0;y<14;y++){let M=12.4+e()*8,x=-6+e()*14;for(let _=0;_<5;_++)t.add("wood",ie(.008,.01,.17,5),O(M+_*.09,this.h(M,x)+.07,x,(e()-.5)*.12),"#8d6c50");t.add("wood",vt(.42,.012,.012),O(M+.18,this.h(M,x)+.11,x),"#8d6c50")}i==="moat"&&this.bridge(),t.build(this.mats,s),this.doors=[-1,1].map(y=>{let M=new $e,x=Pn,_=this.mats.gate.clone();_.vertexColors=!1;let T=new kt(.07,1.2,x);{let A=T.attributes.uv;for(let P=0;P<A.count;P++)A.setX(P,A.getX(P)*.5+(y<0?0:.5))}let b=new Xt(T,_);return b.position.set(0,.6,-y*x/2),b.castShadow=b.receiveShadow=!0,M.add(b),M.position.set(o-.18,0,re+y*x),M.s=y,s.add(M),M});for(let y of[-10.4,-6.4,-2.9,.55,5.75,9.2])this.flags.push([o+.3,y,a,1]);this.flagsUp(),this.crowd(),this.fs14=[[11.6,1.35,-2.2,.5],[13.5,1.3,.8,.6],[12.9,1.3,4.6,.5],[o,hr+.6,re+.7,.42],[14.6,1.3,-3.4,.6],[o,hr+.6,re-.7,.42],[13.2,1.3,7.4,.55],[15.6,1.3,2.8,.7],[12.6,1.3,-5.2,.5],[o,a+.4,7.2,.4],[o,a+.4,-1.25,.4],[16.4,1.3,5.6,.6]]}crowd(){let t=this.o.aO??1,e=this.o.dO,i=Ge(77),n=(c,h,d,u)=>{let f=new yo(Ph(c,h),d,this.env,u);return this.S.add(f.sh,f.body),f};this.cr=[];let s=[n(t,"spear",1300,.0746),n(t,"bow",700,.0957),n(t,"cav",200,.1486)],o=n(e,"bow",420,.0957),a=n(e,"spear",300,.0746),l=(c,h,d,u,f)=>{if(this.wetAt(c+.4,h)>.05||Math.abs(this.h(c+.4,h)-this.h(c-.4,h))+Math.abs(this.h(c,h+.4)-this.h(c,h-.4))>.3)return;for(let v=0;v<u;v++)for(let g=0;g<f;g++){let m=d===2,E=c+(g-(f-1)/2)*(m?.27:.135)+(i()-.5)*.04,w=h+(v-(u-1)/2)*(m?.17:.1)+(i()-.5)*.02;this.cr.push([s[d],E,this.h(E,w),w,m?.92:d===1?.6:.76,1,i()*10,i()])}let p=this.flagMesh(this.o.color(t),"",.62);p.position.set(c-.1,this.h(c,h),h-u/2*(d===2?.17:.1)-.05),this.S.add(p)};for(let c of this.trebs||[])for(let h=0;h<8;h++){let d=h%2?-1:1,u=-.72-(h>>1)*.13,f=d*(.4+h%3*.05),p=Math.cos(c.a),v=Math.sin(c.a),g=c.x+(u*p+f*v)*c.s,m=c.z+(-u*v+f*p)*c.s,E=[c.foe?a:s[0],g,this.h(g,m),m,.76,c.foe?-1:1,i()*10,i()];E.R=c,this.cr.push(E)}this.terr,[-1.15,-2.15,-3.2,-4.3,-5.5,-6.8].forEach((h,d)=>{for(let u=0;u<5;u++){let f=-.6+u*1.28+d%2*.5;f>5||d<4&&Math.abs(f+1.55)<.9&&Math.abs(h+1.7)<.8||Math.abs(f-1.1)<.9&&Math.abs(h+3.3)<.8||l(f,h,(u+d)%4===3?2:(u+d)%3===1?1:0,(u+d)%4===3?4:8,(u+d)%4===3?4:6)}});for(let[h,d,u]of[[-1.9,2.3,0],[-1.95,3.4,1],[-1.9,6,0]])l(h,d,u,u===2?4:8,u===2?4:6);this.wm=[];for(let[c,h,d]of this.men0){let u=[i()<.62?o:a,c,h,d,0,-1,i()*10,i()];u[4]=u[0]===o?.6:.76,this.cr.push(u),this.wm.push(u)}this.crF=[...s,o,a]}crowdField(){let t=this.o.aO??1,e=this.o.dO,i=Ge(77),n=(c,h,d,u)=>{let f=new yo(Ph(c,h),d,this.env,u);return this.S.add(f.sh,f.body),f};this.cr=[];let s=c=>[n(c,"spear",900,.0746),n(c,"bow",600,.0957),n(c,"cav",160,.1486)],o=s(t),a=s(e),l=(c,h,d,u,f,p)=>{let v=p===2,g=v?4:8,m=v?4:6;for(let w=0;w<g;w++)for(let S=0;S<m;S++){let y=u+(S-(m-1)/2)*(v?.27:.135)+(i()-.5)*.03,M=f+(w-(g-1)/2)*(v?.17:.1)+(i()-.5)*.02;this.cr.push([c[p],y,this.h(y,M),M,v?.92:p===1?.6:.76,d===1?1:-1,i()*10,i(),0,0,1])}let E=this.flagMesh(this.o.color(h),"",.62);E.position.set(u,this.h(u,f),f-g/2*(v?.17:.1)-.05),this.S.add(E)};for(let c=0;c<7;c++)for(let h=0;h<2;h++){let d=-1.6+c*1.22,u=(h+c)%4===3?2:(h+c)%3===1?1:0;l(o,t,1,-1.15-h*1.35-c%2*.3,d,u),l(a,e,-1,12.75+h*1.35+c%2*.3,d,u)}this.crF=[...o,...a]}hitAt(t,e,i,n){(t.kb=(t.kb||[]).filter(s=>this.now-s.t0<1500)).push({t0:this.now,dir:e,a:i,h:n||360})}after15(){if(this.ramO&&this.ramO.fade){let t=ce((this.now-this.ramO.fade)/500,0,1);this.ramO.G.position.y=-t*.9,t>=1&&(this.ramO.G.visible=!1,this.ramO.fade=0)}}fall(t,e){let i=this.dead.length,n=this.manPos(t,e);un=0,super.fall(t,e);let s=this.dead[this.dead.length-1];if(!s||!t.hd)return;let[o,a,l]=t.hd,c=e.d<(l>.2?.16:.05);s.t0=this.now+e.d*(l>.2?240:620),s.f={x:n[0],y:n[1],z:n[2],dx:o*(c?.45+e.k*.35:.1+l*.5)+(e.d-.5)*.18,dz:a*(c?.45+e.k*.35:.1+l*.5)+(e.ph%1-.5)*.18,h:c?.26+l*.4:.02,T:c?520:300}}clash(t,e,i,n,s){let o=this.units[t.id],a=this.units[e.id];if(!o||!a)return s();let l=Math.hypot(a.x-o.x,a.z-o.z)||1,c=[(a.x-o.x)/l,(a.z-o.z)/l],h=o.cav,d=h?400:220,u=h?300:200,f=d+u,p=h?.35:n?.24:.12,v=this.now;o.mode="fight",o.lead=!0,o.fT=v+f-300,o.dir=c,a.dir=[-c[0],-c[1]],o.off=[0,0],a.off=[0,0],a.lastHit=c[0]>=0?-1:1,o.cl={t0:v,W:d,R:u,T:i,dir:c,reach:(h?.72:.5)*Math.min(1.15,l)};let g=Ut(o.x,a.x,.6),m=Ut(o.z,a.z,.6);this.punch(g,m,h||n?1.17:1.09,f,i-f-200,420),h&&Zi("gallop");let E=!1,w=0,S=[f+300,f+560];this.tweens.push(y=>{let M=y-v;if(h&&M<f&&Math.random()<.6&&this.puff(o.x+c[0]*.4*M/f-c[0]*.3,o.z+(Math.random()-.5)*.5,1,this.M.dirt,.9),M>=f&&!E){E=!0,a.mode=a.s.routed?"flee":"fight",a.fT=y,a.lead=!1,this.stop(h||n?100:65),this.shake((h||n?5:2.4)*.016,h||n?280:150),Zi(h?"cav":n?"heavy":"melee"),this.hitAt(a,c,p,h?520:380),a.hd=[c[0],c[1],p],this.dustRing(g,m,c,h?20:n?14:8);for(let x=0;x<(h||n?5:3);x++)this.spark(g+(Math.random()-.5)*.3,m+(Math.random()-.5)*.5);this.ink(g,m,c,h||n?14:7),s()}return E&&w<2&&M>S[w]&&i-S[w]>380&&(w++,this.hitAt(a,c,p*.45,220),this.hitAt(o,[-c[0],-c[1]],.05,160),this.shake(1.6*.016,120),Zi("melee",.5),this.spark(g+(Math.random()-.5)*.4,m+(Math.random()-.5)*.5),this.puff(g,m,3,this.M.dirt,.9)),M>=i?(o.cl=null,o.mode=a.mode="idle",a.hd=null,!1):!0})}dustRing(t,e,i,n){let s=new J(this.M.dirt).lerp(new J("#8a6f52"),.5),o=this.ground0(t,e);for(let a=0;a<n;a++){let l=Math.random()*6.283,c=.5+Math.random()*.9;this.emit({x:t+(Math.random()-.5)*.35,y:o+.04+Math.random()*.1,z:e+(Math.random()-.5)*.35,vx:Math.cos(l)*c*.8+(i?i[0]*.5:0),vy:.1+Math.random()*.3,vz:Math.sin(l)*c*.55+(i?i[1]*.4:0),g:0,c:s,s:.16+Math.random()*.12,gs:.55+Math.random()*.35,a:.3,t0:this.now,T:700+Math.random()*600})}}mkRam(){if(this.ramO)return this.ramO;let t=new $e,e=new $i,i="wood";e.add(i,ie(.085,.095,1.05,12),O(-.05,.3,0,0,0,Math.PI/2),"#d8b890");for(let n of[-.4,-.05,.28])e.add("clay",ie(.1,.1,.05,12),O(n,.3,0,0,0,Math.PI/2),"#55595a");e.add("clay",new Mi(.115,.2,10),O(.56,.3,0,0,0,-Math.PI/2),"#4a4e50"),e.add("clay",ie(.115,.115,.08,12),O(.44,.3,0,0,0,Math.PI/2),"#5d6162");for(let n of[-.42,.22])for(let s of[-1,1])e.add(i,vt(.045,.66,.045),O(n,.36,s*.13,s*-.18),"#a5815f"),e.add(i,ie(.1,.1,.04,14),O(n,.1,s*.19,Math.PI/2),"#8a6a4e");e.add(i,vt(.86,.05,.05),O(-.1,.68,0),"#a5815f");for(let n of[-1,1])e.add("cloth",vt(.92,.025,.24),O(-.1,.62,n*.105,n*.62),"#7a6548");e.build(this.mats,t);{let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),o=Ge(9);s.fillStyle="#5b4432",s.fillRect(0,0,256,256);for(let c=0;c<70;c++)s.fillStyle=["rgba(38,26,18,.35)","rgba(122,94,66,.28)","rgba(84,60,42,.4)"][c%3],s.beginPath(),s.ellipse(o()*256,o()*256,14+o()*40,10+o()*26,o()*3,0,7),s.fill();s.strokeStyle="rgba(20,12,8,.75)",s.lineWidth=3;for(let c of[64,128,192]){s.beginPath(),s.moveTo(c+o()*8,0);for(let h=0;h<=256;h+=32)s.lineTo(c+(o()-.5)*14,h);s.stroke()}s.fillStyle="#1d1510";for(let c=0;c<9;c++)for(let h of[12,244])s.beginPath(),s.arc(14+c*28,h,4,0,7),s.fill();let a=new on(n);a.colorSpace=ke;let l=new Sn({map:a,roughness:.62,envMapIntensity:.5});for(let c of[-1,1]){let h=new Xt(new kt(.96,.035,.27),l);h.position.set(-.1,.635,c*.108),h.rotation.x=c*.62,h.castShadow=!0,t.add(h)}}return t.visible=!1,this.S.add(t),this.ramO={G:t,x:6.8}}ram(t,e){let i=this.units[t.id];if(!i)return e();if(Math.abs(i.x-7.25)>.9)return super.ram(t,e);let n=this.mkRam(),s=this.now,o=7.56;n.fade=0,n.G.position.set(0,0,0),n.G.visible=!0;let a=c=>{n.x=c,n.G.position.set(c,Math.max(0,this.ground0(c,re)),re)};a(6.75),i.rm={k:0,ln:0},i.mode="walk",this.punch(7.2,re,1.2,560,1150,520);let l=!1;Zi("creak"),this.tweens.push(c=>{let h=c-s;if(h<380)i.rm.k=Rt(0,380,h),a(6.75),n.G.position.y-=.5*(1-i.rm.k);else if(h<1030){let d=Rt(0,1,(h-380)/650);i.rm.k=1,i.rm.ln=-.16*d,a(Ut(6.75,6.42,d))}else if(h<1190){let d=(h-1030)/160;i.rm.ln=.3,a(Ut(6.42,o,d*d))}else{if(!l){l=!0,i.mode="fight",i.dir=[1,0],i.fT=c-9999,this.stop(130),this.shake(9*.016,380),Zi("ram"),this.splinter(8.02,.42,re,26),this.burst(7.55,re,16,"#8a6f52",1);for(let u=0;u<16;u++)this.emit({x:7.72-Math.random()*.1,y:1.1+Math.random()*.9,z:re+(Math.random()-.5)*1.7,vx:-.1-Math.random()*.2,vy:-.1,vz:0,g:3.2,c:new J("#9b907a"),s:.03+Math.random()*.03,gs:.03,a:.8,t0:this.now+Math.random()*180,T:800});e()}let d=h-1190;if(a(o-.15*(1-Math.exp(-d/70))*(1-.4*Rt(200,600,d))-.5*Rt(620,900,d)),i.rm.ln=-.2*Math.exp(-d/140),i.rm.k=1-Rt(560,900,d),d>900)return i.rm=null,i.mode="idle",n.fade=c,!1}return!0})}burst(t,e,i,n,s){let o=Math.max(this.ground0(t,e),0),a=new J(n);for(let l=0;l<i;l++){let c=Math.random()*6.283,h=.3+Math.random()*1.1;this.emit({x:t+(Math.random()-.5)*.3,y:o+.05+Math.random()*.4,z:e+(Math.random()-.5)*.9,vx:Math.cos(c)*h-.45,vy:.35+Math.random()*.85,vz:Math.sin(c)*h,g:.5,c:a,s:(.22+Math.random()*.2)*s,gs:(.8+Math.random()*.6)*s,a:.5,t0:this.now+Math.random()*50,T:900+Math.random()*700})}}splinter(t,e,i,n){t=Math.min(t,7.66);for(let s=0;s<n*1.5;s++)this.emit({x:t+(Math.random()-.5)*.1,y:e+(Math.random()-.5)*.6,z:i+(Math.random()-.5)*1,vx:-.9-Math.random()*2.6,vy:.7+Math.random()*2.3,vz:(Math.random()-.5)*2.8,g:6.5,c:new J(["#8a6442","#5a3f2a","#b08a5e"][s%3]),s:.045+Math.random()*.075,gs:0,a:1,t0:this.now,T:600+Math.random()*500})}gateHit(){if(this.burn(1),!this.doors)return;let t=this.now;this.splinter(8,.6,re,14),this.tweens.push(e=>{let i=e-t,n=i/620,s=n<1?Math.exp(-i/110)*.17*Math.cos(i*.045):0;return this.doors.forEach(o=>{o.rotation.y=-s*o.s,o.position.x=(o.x0??(o.x0=o.position.x))+(n<1?.05*Math.exp(-i/90):0)}),n<1})}arrowRain(){}drawCrowd(t){if(!this.cr)return;for(let n of this.crF)n.begin();let e=t*.001,i=[];for(let n in this.units){let s=this.units[n];!s.gone&&this.o.cells[s.s.x+","+s.s.y]==="W"&&i.push(s.z)}for(let n of this.cr){let[s,o,a,l,c,h,d,u]=n;if(n[9])continue;if(n.R){let p=n.R.pull,v=p&&t<p[1],g=e*3+d;s.add(o-(v?(.03+Math.sin(t*.008+u)*.03)*h:0),a-c*s.ft,l,v?Math.floor(t*.005+u*4)%4:4,v?-h:h,c,.95,v?.1*h:Math.sin(g*.4)*.01,1,0);continue}if(h<0&&!n[10]&&(i.some(p=>Math.abs(p-l)<.52)||this.rub&&Math.abs(this.rub[1]-l)<.5))continue;let f=e+d;s.add(o+Math.sin(f*.8)*.006,a-c*s.ft,l,4,h,c*(.95+u*.1),.92+u*.12,Math.sin(f*1.3)*.012*h,1,0)}for(let n of this.crF)n.end()}flagsUp(){for(let[t,e,i,n]of this.flags||[]){let s=this.flagMesh(n?"#"+new J(this.o.color(this.o.dO)).getHexString():this.o.color(this.o.aO??1),"",n?.9:.95);s.position.set(t,i??this.h(t,e),e),this.S.add(s)}this.lights14()}lights14(){for(let[t,e]of this.camp){let i=new as("#ff9a4a",1.6,3.2,1.6);i.position.set(t,this.h(t,e)+.28,e),this.S.add(i),(this.fl14=this.fl14||[]).push(i)}this.comp()}comp(){let t=this.R,e=new Ve(4,4,{type:We,samples:4}),i=this.C=new Gl(t,e);i.addPass(new Vl(this.S,this.cam)),this.bl=new cr(new it(256,256),.16,.6,.92),i.addPass(this.bl);let n=this.wx.k==="clear"||this.wx.k==="wind";this.gp=new lr({uniforms:{tDiffuse:{value:null},uR:{value:new it(1,1)},uPl:{value:0},uW:{value:new F(...n?[1.03,1,.955]:[.97,1,1.02])}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uR; uniform vec3 uW; uniform float uPl; varying vec2 v; vec3 tm(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
   void main(){ vec3 c=texture2D(tDiffuse,v).rgb; vec2 e=1./uR; vec3 b=(texture2D(tDiffuse,v+vec2(e.x,0.)).rgb+texture2D(tDiffuse,v-vec2(e.x,0.)).rgb+texture2D(tDiffuse,v+vec2(0.,e.y)).rgb+texture2D(tDiffuse,v-vec2(0.,e.y)).rgb)*.25; c=max(c+clamp((c-b)*.55*(1.-uPl),-.12,.12),0.); c=tm(c*.92*uW); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,mix(1.10,1.,uPl)); vec2 q=v-.5; c*=1.-dot(q,q)*mix(.55,.15,uPl); gl_FragColor=vec4(c,1.); 
   #include <colorspace_fragment>
   }`}),i.addPass(this.gp)}resize(){if(super.resize(),this.d0*=this.o.siege?1.16:1.05,this.pl){let t=this.w/this.hh,e=Math.tan(17.5*Math.PI/180);this.cam.fov=2*Math.atan(t>this.pl.A?e*this.pl.A/t:e)*180/Math.PI,this.d0=this.pl.d,this.cam.updateProjectionMatrix()}if(this.C){let t=this.R.getPixelRatio();this.C.setPixelRatio(t),this.C.setSize(this.w,this.hh),this.bl.resolution.set(this.w/2,this.hh/2),this.gp.uniforms.uR.value.set(this.w*t,this.hh*t)}}draw(){this.haze(),this.drawCrowd(this.now||0),this.C&&!this.plain?this.C.render():this.R.render(this.S,this.cam)}addUnit(t){let e=t.oid+t.type,i=t.type==="cav";if(!this.flocks[e]){let c=this.flocks[e]=new yo(Ph(t.oid,t.type),620,this.env,i?.1486:t.type==="bow"?.0957:.0746);this.S.add(c.sh,c.body)}let n=super.addUnit(t),s=Ge(t.id.charCodeAt(0)*31+t.id.charCodeAt(1)*7+3),o=i?16:42,a=i?5:7,l=Math.ceil(o/a);n.men.length=0;for(let c=0;c<o;c++){let h=c%a,d=Math.floor(c/a),u=Math.min(a,o-d*a);n.men.push({a:(h-(u-1)/2)*(i?.125:.088)+(s()-.5)*.012,b:(d-(l-1)/2)*(i?-.165:-.102)+(s()-.5)*.02,ph:s()*10,k:.96+s()*.08,d:s(),alive:!0})}return n.size=i?.8:t.type==="bow"?.56:.71,n.foot=0,n.flag.visible=!1,n.base.material.opacity=0,n.base.visible=!1,n}manPos(t,e){if(t.s&&this.o.siege&&this.o.cells[t.s.x+","+t.s.y]==="W"&&!t.walking){let[s,o]=ye(t.s.x,t.s.y),a=Math.round(e.b*9.5),l=o<re?-1:1;return[Ie-.26+-e.b*.55+.04,Cn,o+l*.1+e.a*.8,-1]}let i=super.manPos(t,e);i[2]+=.11;let n=this.now;if(un=0,t.cl){let s=t.cl,o=n-s.t0-e.d*70,a=ce(e.b/.3,-1,1),l;if(o<s.W){let c=Rt(0,s.W,o);l=-(t.cav?.17:.11)*c,un=-.13*c}else if(o<s.W+s.R){let c=(o-s.W)/s.R;l=Ut(t.cav?-.17:-.11,s.reach+a*.07+(e.d-.5)*.2,c*c),un=.1+.24*c}else{let c=1-Rt(s.T-420,s.T-40,o);l=(s.reach+a*.07+(e.d-.5)*.2+Math.sin(n*.015+e.ph*5)*.035)*c,un=(.1+Math.sin(n*.015+e.ph*5)*.12)*c}i[0]+=s.dir[0]*l,i[2]+=s.dir[1]*l}if(t.kb)for(let s of t.kb){let o=ce(.5-e.b/.6,0,1),a=n-s.t0-o*130;if(a<0)continue;let l=s.a*(1-Math.exp(-a/65))*(1-Rt(s.h,s.h+520,a))*(1.15-o*.45+(e.d-.5)*.5);i[0]+=s.dir[0]*l+s.dir[1]*l*(e.d-.5)*.5,i[2]+=s.dir[1]*l-s.dir[0]*l*(e.d-.5)*.5,un-=.42*Math.exp(-a/170)*(s.a>.2?1:.6)}if(t.rm){let s=this.ramO,o=t.men.indexOf(e),a=o%2?-1:1,l=(o>>1)%2,c=t.rm.k,h=s.x-.62+(o>>2)%10*.115,d=re+a*(.15+l*.105);i[0]=Ut(i[0],h,c),i[2]=Ut(i[2],d,c),i[1]=this.ground0(i[0],i[2]),i[3]=1,un=t.rm.ln*c}return t.lift&&(i[1]=Math.max(i[1],0)+(i[0]<Ie-Oe/2?t.lift:0)),i}trees15(){let t=this.o.mood,e={plain:[0,1,0,2,1],forest:[4,5,2,4,4],hill:[2,6,2,1],marsh:[3,7,3,1],snow:[2,2,7,2],waste:[7]}[t]||[0,1],i=Ge(41),n=[],s=[.484,.486,.499,.5,.499,.461,.426,.402],o=.352,a=-.936,l=.936,c=.352,h=(m,E,w,S)=>n.push([m,this.h(m,E)-.03,E,w,S,i()<.45?-1:1,.88+i()*.2]),d=()=>e[i()*e.length|0];for(let m in this.o.cells)if(this.o.cells[m]==="f"){let[E,w]=ye(...m.split(",").map(Number)),S=d();for(let y=0;y<3;y++){let M=(y-1)*.4+(i()-.5)*.1,x=.34+(y===1?.12:0)+i()*.08;h(E+l*M+o*x,w+c*M+a*x,(y===1?1.22:.92)+i()*.34,y===1?S:d())}}if(t!=="waste")for(let m=0,E=0;m<900&&E<(t==="forest"?34:t==="snow"||t==="hill"?14:15);m++){let w=-4+i()*20,S=-2.7+i()*13;w>-3.4&&w<15.4&&S>-1&&S<7.6||S>7.4&&w>1.2&&w<12&&i()<.9||n.some(y=>Math.hypot(y[0]-w,y[2]-S)<.55)||S<0&&this.wetAt(w,S)>.1||(h(w,S,(S>7?1.5:1.15)+i()*.6,d()),E++)}let u=n.length,f=new Float32Array(u*4),p=new Float32Array(u*4);n.sort((m,E)=>m[0]*o+m[2]*a-(E[0]*o+E[2]*a)),n.forEach((m,E)=>{f.set([m[0],m[1],m[2],m[3]],E*4),p.set([m[4],m[5],m[6],s[m[4]]],E*4)});let v=wi("trees",!1),g=m=>{let E=new Di;E.setAttribute("position",new _e(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),E.setIndex([0,1,2,0,2,3]),E.setAttribute("iP",new ci(f,4)),E.setAttribute("iQ",new ci(p,4)),E.instanceCount=u;let w=new pe({uniforms:{map:{value:v},uR:this.env.uR,uU:this.env.uU,uSh:this.env.uSh,uTime:this.env.uTime,uPos:this.uPos,W:{value:this.gp?this.gp.uniforms.uW.value:new F(1,1,1)},uSn:{value:t==="snow"?1:0},uD:{value:this.wx.k==="rain"||this.wx.k==="fog"?.78:1}},transparent:m,depthWrite:!m,side:Ee,alphaToCoverage:!m,vertexShader:`attribute vec4 iP; attribute vec4 iQ; uniform vec3 uR,uU,uSh; uniform float uTime; uniform vec2 uPos[10]; varying vec2 u; varying float d; varying float fa; varying float yy; void main(){ float X=(position.x-iQ.w)*iQ.y*iP.w, Y=position.y*iP.w; X+=sin(uTime*1.1+iP.x*2.)*.012*Y; vec3 w=${m?"iP.xyz+vec3(uR.x,0.,uR.z)*X*.85+uSh*Y*.92+vec3(0.,.03,0.)":"iP.xyz+uR*X+normalize(mix(vec3(0.,1.,0.),uU,.35))*Y"}; fa=1.; ${m?"":"for(int i=0;i<10;i++){ vec2 e=uPos[i]-iP.xz; float s=dot(e,vec2(.352,-.936)), q=abs(dot(e,vec2(.936,.352))); if(s>.05&&s<1.5&&q<.80) fa=min(fa,.36); }"} u=vec2((position.x+mod(iQ.x,4.))/4.,(position.y+1.-floor(iQ.x/4.))/2.); d=iQ.z; yy=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform sampler2D map; uniform vec3 W; uniform float uSn; uniform float uD; varying vec2 u; varying float d; varying float fa; varying float yy; float dz(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); } void main(){ vec4 c=texture2D(map,u,-.4); ${m?"if(c.a<.08) discard; gl_FragColor=vec4(.018,.02,.014,.50*c.a*(1.-yy*.35));":"float a=clamp((c.a-.45)/max(fwidth(c.a),.06)+.5,0.,1.); if(a<.05) discard; a*=fa; vec3 y=c.rgb/max(c.a,.6); float l=dot(y,vec3(.3,.6,.1)); y=mix(y,vec3(.42,.48,.56)*(.5+l*3.),uSn*smoothstep(.03,.16,l)*.75); { float w=smoothstep(1.2,1.7,y.r/max(y.g,.02)); y*=mix(vec3(1.),vec3(.80,.84,.62),w); } y=min(y*d*uD*(.66+.34*yy),.94); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W),a);"} }`});m&&(w.polygonOffset=!0,w.polygonOffsetFactor=-2,w.polygonOffsetUnits=-2);let S=new Xt(E,w);return S.frustumCulled=!1,S.renderOrder=m?1.5:2.5,this.S.add(S),S};this.tr15=[g(!0),g(!1)]}setPlate(t){let e=1.7768331562167907,i=Math.tan(17.5*Math.PI/180),n=Math.max(13.7/(2*i*e),(6.6*Math.sin(this.el)+1.7)/(2*i))+.9;this.pl={x:this.tgt.x,z:this.tgt.z,A:e,d:n*(this.o.siege?1.16:1.05)};let s=Math.cos(this.el),o=Math.sin(this.el),a=new si(35,e,.5,80);a.position.set(this.pl.x+Math.sin(this.az0)*s*this.pl.d,o*this.pl.d,this.pl.z+Math.cos(this.az0)*s*this.pl.d),a.lookAt(this.pl.x,.1,this.pl.z),a.updateMatrixWorld(),a.updateProjectionMatrix();let l=new Jt().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);/snow/.test(t)&&(this.hlS=1),this.M=Object.assign({},this.M,{dirt:/snow/.test(t)?"#aab4c0":/desert|waste/.test(t)?"#94765a":"#6d5740"});let c=new rs().load(t);c.colorSpace=ke,c.anisotropy=8,this.plT=c;let h=this.gp.uniforms.uW.value,d=v=>new pe({uniforms:{map:{value:c},VP:{value:l},W:{value:h},uTime:this.env.uTime,uBk:this.uBk=this.uBk||{value:0},uC:{value:a.position.clone()}},side:Ee,vertexShader:"uniform mat4 VP; varying vec4 q; varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; q=VP*p; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`uniform sampler2D map; uniform vec3 W; uniform float uTime; uniform float uBk; uniform vec3 uC; uniform mat4 VP; varying vec4 q; varying vec3 vP; ${qi}
   vec2 pj(vec3 p){ vec4 a=VP*vec4(p,1.); return a.xy/a.w*.5+.5; }
   void main(){ vec2 u=q.xy/q.w*.5+.5; float sh=1.; if(uBk>.5){ vec3 lo=vec3(${(Ie-Oe/2-.1).toFixed(2)},-.6,${(this.wb?this.wb.z-.35:0).toFixed(3)}), hi=vec3(${(Ie+Oe/2+.05).toFixed(2)},${(Cn+.34).toFixed(2)},${(this.wb?this.wb.z+.43:0).toFixed(3)}); vec3 d=vP-uC, a=(lo-uC)/d, b=(hi-uC)/d; vec3 mn=min(a,b), mx=max(a,b); float t0=max(max(mn.x,mn.y),mn.z), t1=min(min(mx.x,mx.y),mx.z); if(t0<t1&&t0<.995){ if(vP.x<hi.x+.02&&vP.y>.05){ u=pj(vec3(lo.x+.1,vP.y,${(this.wb?this.wb.z+.95:0).toFixed(3)}+(vP.x-${Ie.toFixed(2)})*.7)); sh=.62; } else { u=pj(vec3(10.9+(vP.x-8.8)*.45,.72,5.3+(vP.z-5.2)*.5)); sh=.9; } } } ${v?"{ float a=n(vP.xz*vec2(5.,3.)+vec2(0.,uTime*.5))-.5, b=n(vP.xz*vec2(9.,6.)-vec2(uTime*.4,uTime*.3))-.5; u+=vec2(a*.5+b*.5,a+b*.6)*vec2(.0022,.0058); }":""} vec3 y=min(texture2D(map,clamp(u,vec2(.002,.006),vec2(.998,.996))).rgb,.96); vec3 A=2.51-2.43*y,B=.03-.59*y,C=.14*y; vec3 x=(-B+sqrt(max(B*B+4.*A*C,0.)))/(2.*A); gl_FragColor=vec4(x/(.92*W)*sh,1.); }`}),u=this.pm0=d(!1),f=d(!0),p=new Set([...this.tr15||[],this.br,this.ch,this.hm,this.arrM,this.fire.fire,this.fire.smoke,this.wbR,...(this.trebs||[]).map(v=>v.G),...this.doors||[]].filter(Boolean));this.S.children.forEach(v=>{if(!(p.has(v)||v.cloth||v.isPoints||v.isLight||v.isLineSegments)&&!(v.material&&v.material.uniforms&&v.material.uniforms.uShadow)){if(v.isMesh&&v.material&&v.material.isShaderMaterial||!this.o.siege&&v!==this.terM&&v.renderOrder!==1){v.visible=!1;return}v.traverse(g=>{g.isMesh&&(g._m=g.material,g.material=g.renderOrder===1&&g.material.transparent?f:u,g.castShadow=!1,g.matrixAutoUpdate=!1,g.updateMatrix())})}});{let v=this.sun.shadow;v.mapSize.set(2048,2048),v.map&&v.map.dispose(),v.map=null}(this.doors||[]).forEach(v=>v.traverse(g=>{g.isMesh&&(g._m=g.material,g.material=u)})),this.gp.uniforms.uPl.value=1,this.o.siege||this.fire.clear();{let v=this.fire.fire.material;v.fragmentShader=v.fragmentShader.replace("c*a*1.15,a*.72","c*c*a*.62,a*.66"),v.needsUpdate=!0;let g=this.fire.smoke.material;g.fragmentShader=g.fragmentShader.replace("vec4(c,","vec4(c*c*1.3,"),g.needsUpdate=!0,this.arrM.material.color.set("#6b6152"),this.wbR&&this.wbR.traverse(m=>{m.isMesh&&(m.material=m.material.clone(),m.material.color.set("#787164"),m.material.envMapIntensity=.4)})}this.env.uTint.value.set(.52,.42,.31),this.o.siege?this.env.uSh.value.set(1.05,0,.16):this.env.uSh.value.set(1.04,0,.68),this.o.siege||this.trees15(),this.sun.intensity=5.2,this.sun.color.set("#ffd9a0"),this.S.environmentIntensity=.95,this.S.children.forEach(v=>{v.isHemisphereLight&&(v.intensity=2.3)}),this.az=this.az0,this.resize()}stop(t){this.stopU=Math.max(this.stopU||0,(this.rl||performance.now())+t)}shake(t,e){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;let i=Math.min(11,t/.016),n=this.rl||performance.now(),s=this.sk,o=s&&n<s.t0+s.ms?s.px*(1-(n-s.t0)/s.ms):0;i<o||(this.sk={px:i,ms:Math.max(120,e),t0:n})}punch(t,e,i,n,s,o){this.pn={x:t,z:e,k:i-1,t0:this.rl||performance.now(),a:n,b:s,c:o}}lens(t){let e=this.rl||0,i=0,n=0,s=0;if(this.pn){let p=this.pn,v=e-p.t0;i=v<p.a?Rt(0,p.a,v):v<p.a+p.b?1:1-Rt(0,p.c,v-p.a-p.b),v>p.a+p.b+p.c&&(this.pn=null)}if(this.sk){let p=this.sk,v=e-p.t0;if(v>p.ms)this.sk=null;else{let g=Math.pow(1-v/p.ms,1.6)*p.px*this.hh/1080*1.25;n=(Math.sin(v*.115)*.7+Math.sin(v*.071+2)*.5)*g*.6,s=Math.cos(v*.098)*g}}t=0;let o=this.cam,a=Math.max(1,this.zoom*(this.zv||1)*(this.pn?1+this.pn.k*i:1));o.clearViewOffset();let l=new F(this.pn?Ut(this.tgt.x,this.pn.x,i*.8):this.tgt.x,0,this.pn?Ut(this.tgt.z,this.pn.z,i*.8):this.tgt.z).project(o),c=1-1/a,h=ce(l.x,-c,c)+t*.02,d=ce(l.y,-c,c)+t*.02,u=this.w,f=this.hh;o.setViewOffset(u*a,f*a,(u*a-u)/2+h*u*a/2,(f*a-f)/2-d*f*a/2,u,f),(n||s)&&(o.view.offsetX+=n,o.view.offsetY+=s,o.updateProjectionMatrix()),this.uPx.value=f*this.R.getPixelRatio()/(2*Math.tan(o.fov*Math.PI/360))*a}at15(t,e){let[i,n]=ye(t,e);return[i,this.ground0(i,n)+.12,n]}oil(t){let e=this.units[t.id];if(e){for(let i=0;i<70;i++)this.emit({x:7.72-Math.random()*.25,y:1.9+Math.random()*.2,z:re+(Math.random()-.5)*1.4,vx:-.2-Math.random()*.5,vy:-.3-Math.random()*.6,vz:(Math.random()-.5)*.2,g:5,c:new J(["#ffb347","#ff7a1f","#3a2413"][i%3]),s:.07+Math.random()*.08,gs:.05,a:.95,t0:this.now+Math.random()*350,T:700});setTimeout(()=>!this.dis&&this.puff(e.x,e.z,14,"#4a4038",1.6),500)}}arrowsTo(t,e,i,n){let s=this.units[t.id];if(!s)return n();s.mode="shoot",s.fT=this.now;let o=s.men.filter(l=>l.alive),a=this.now+150;for(let l=0;l<34;l++){let c=this.manPos(s,o[l%o.length]),h=e[l%e.length];this.arr.push({hot:l%4===0,x0:c[0],y0:c[1]+.3,z0:c[2],x1:h[0]+(Math.random()-.5)*.25,y1:h[1]+(Math.random()-.5)*.5,z1:h[2]+(Math.random()-.5)*.25,h:.9+Math.random()*.5,t0:a+Math.random()*180,T:i+120,stuck:0})}setTimeout(()=>{this.dis||n()},150+i+260),setTimeout(()=>{s.mode==="shoot"&&(s.mode="idle")},500+i)}climb(t,e,i){let n=this.units[t.id];if(!n)return i();let[s,o]=ye(...e),a=n.x,l=n.z,c=this.now;n.walking=!0,n.mode="walk";let h=this.manPos.bind(this);n.lift=0,this.tweens.push(d=>{let u=ce((d-c)/1900,0,1);return u<.55?(n.x=Ut(a,Ie-.35,u/.55),n.lift=Rt(.05,.5,u)*Cn):(n.x=Ut(Ie-.35,s,(u-.55)/.45),n.z=Ut(l,o,(u-.55)/.45),n.lift=0),u>=1&&(n.lift=0,n.walking=!1,n.mode="idle",i()),u<1})}objFlags(){this.o.objs&&(this.of=this.o.objs.map(([t,e,i])=>{let[n,s]=ye(...t.split(",").map(Number));return{k:t,mk:a=>{let l=this.flagMesh(a,i,1.35);return l.position.set(n+.3,this.ground0(n+.3,s-.3),s-.3),this.S.add(l),l},f:null,h:-1}}))}setObjs(t){this.of||this.objFlags(),(this.of||[]).forEach((e,i)=>{e.h!==t[i]&&(e.h=t[i],e.f&&this.S.remove(e.f),e.f=e.mk(t[i]==="L"?this.o.color(this.o.aO??1):t[i]==="R"?this.o.color(this.o.dO):"#8f8468"),this.now&&t[i]==="L"&&this.puff(e.f.position.x,e.f.position.z,10,"#d9c79a",1.2))})}haze(){if(this.pl){this.S.fog.near=60,this.S.fog.far=120,this.env.uFr.value.set(22,46);return}let t=this.d0/(this.zoom*(this.zv||1));this.S.fog.near=t+1.5,this.S.fog.far=t+19,this.env.uFr.value.set(this.S.fog.near,this.S.fog.far+3)}step(t){let e=this.rl?t-this.rl:0;this.rl&&this.stopU>this.rl&&(this.lost=(this.lost||0)+Math.min(e,this.stopU-this.rl)),this.rl=t;let i=t-(this.lost||0);for(let n of this.dead)if(n.f){let s=ce((i-n.t0)/n.f.T,0,1);if(i>n.t0){let o=1-(1-s)*(1-s);n.x=n.f.x+n.f.dx*o,n.z=n.f.z+n.f.dz*o,n.y=Math.max(n.f.y+n.f.h*4*s*(1-s),s>=1?this.ground0(n.x,n.z):-9)}}super.step(i),this.after15(i),this.fl14&&this.fl14.forEach((n,s)=>n.intensity=1.5+Math.sin(t*.011+s*2)*.35+Math.sin(t*.027+s)*.25)}openNow(t){this.setBr(1),this.rehex(),t&&this.doors&&(this.doors.forEach(e=>{e.rotation.y=-e.s,e.rotation.z=-1.42,e.position.y=.05,e.traverse(i=>{i._m&&(i.material=i._m)})}),this.pl&&!this.dk&&(this.dk=new Xt(new Ne(1.36,1.2),new li({color:"#0b0a08"})),this.dk.rotation.y=-Math.PI/2,this.dk.position.set(Ie+.1,.6,re),this.S.add(this.dk)))}gateBreak(){if(super.gateBreak(),!!this.doors){this.stop(150),this.shake(10*.016,520),Zi("gate"),this.splinter(8,.6,re,70),this.burst(7.55,re,34,"#84694d",1.35),this.doors.forEach(t=>t.traverse(e=>{e._m&&(e.material=e._m)})),this.pl&&!this.dk&&(this.dk=new Xt(new Ne(1.36,1.2),new li({color:"#0b0a08"})),this.dk.rotation.y=-Math.PI/2,this.dk.position.set(Ie+.1,.6,re),this.S.add(this.dk));for(let t=0;t<26;t++)this.emit({x:7.75,y:.2+Math.random()*.6,z:3+(Math.random()-.5)*1.2,vx:-.4-Math.random()*1.8,vy:.8+Math.random()*1.8,vz:(Math.random()-.5)*1.6,g:5,c:new J(Math.random()<.5?"#6b4a34":"#3a2a20"),s:.05+Math.random()*.06,gs:0,a:1,t0:this.now,T:700+Math.random()*500})}}dispose(){super.dispose(),this.C&&this.C.dispose&&this.C.dispose(),this.envT&&this.envT.dispose();for(let t in _o)_o[t].dispose()}},Xx={move:[Kt("#5a6f86",.05),Kt("#3d5166",.34)],deploy:[Kt("#5a6f86",.1),Kt("#3d5166",.42)]};Mo.HL={_:[Kt("#000",0),Kt("#efe6c8",0)],move:[Kt("#e6e2b4",.012),Kt("#f6f0d0",.085)],path:[Kt("#e2c266",.34),Kt("#ffe9a8",.95)],attack:[Kt("#b0392c",.26),Kt("#ff6a50",.95)],current:[Kt("#ffd873",.18),Kt("#ffe08a",.95)],flank:[Kt("#d9a83a",.4),Kt("#ffd873",1)],rear:[Kt("#b0392c",.48),Kt("#ff7a5e",1)],facing:[Kt("#e2bd5e",.34),Kt("#ffe9a8",1)],threat:[Kt("#a8382c",.2),Kt("#b8483a",.22)],hill:[Kt("#c6a559",.06),Kt("#ffe19a",.55)],deploy:[Kt("#e6e2b4",.07),Kt("#f6f0d0",.16)]};Mo.prototype.HLS=Xx;window.BoardHQ=Mo;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
